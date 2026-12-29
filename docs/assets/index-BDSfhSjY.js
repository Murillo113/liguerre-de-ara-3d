(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const na="174",Gl=0,Ea=1,kl=2,Qc=1,tl=2,zn=3,ei=0,un=1,an=2,jn=0,Gi=1,Ta=2,Aa=3,Ca=4,Vl=5,di=100,Wl=101,Xl=102,Yl=103,ql=104,$l=200,Zl=201,Jl=202,Kl=203,dr=204,fr=205,jl=206,Ql=207,tu=208,eu=209,nu=210,iu=211,su=212,ou=213,ru=214,pr=0,mr=1,gr=2,Xi=3,xr=4,_r=5,vr=6,Mr=7,el=0,au=1,cu=2,Qn=0,lu=1,uu=2,hu=3,nl=4,du=5,fu=6,pu=7,il=300,Yi=301,qi=302,yr=303,Sr=304,yo=306,xs=1e3,mi=1001,wr=1002,xn=1003,mu=1004,Ps=1005,Cn=1006,Eo=1007,gi=1008,Gn=1009,sl=1010,ol=1011,_s=1012,ia=1013,xi=1014,Rn=1015,As=1016,sa=1017,oa=1018,$i=1020,rl=35902,al=1021,cl=1022,En=1023,ll=1024,ul=1025,ki=1026,Zi=1027,ra=1028,aa=1029,hl=1030,ca=1031,la=1033,co=33776,lo=33777,uo=33778,ho=33779,br=35840,Er=35841,Tr=35842,Ar=35843,Cr=36196,Rr=37492,Pr=37496,Lr=37808,Dr=37809,Ir=37810,Ur=37811,Nr=37812,Fr=37813,Or=37814,zr=37815,Br=37816,Hr=37817,Gr=37818,kr=37819,Vr=37820,Wr=37821,fo=36492,Xr=36494,Yr=36495,dl=36283,qr=36284,$r=36285,Zr=36286,gu=3200,xu=3201,fl=0,_u=1,Kn="",Ie="srgb",Ji="srgb-linear",go="linear",Le="srgb",Si=7680,Ra=519,vu=512,Mu=513,yu=514,pl=515,Su=516,wu=517,bu=518,Eu=519,Pa=35044,La="300 es",Bn=2e3,xo=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],po=Math.PI/180,Jr=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Tu(i,t){return(i%t+t)%t}function To(i,t,e){return(1-e)*i+e*t}function ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,o,r,a,l,u){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,u)}set(t,e,n,s,o,r,a,l,u){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],u=n[1],h=n[4],d=n[7],c=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],A=s[2],w=s[5],b=s[8];return o[0]=r*x+a*y+l*A,o[3]=r*m+a*M+l*w,o[6]=r*p+a*_+l*b,o[1]=u*x+h*y+d*A,o[4]=u*m+h*M+d*w,o[7]=u*p+h*_+d*b,o[2]=c*x+f*y+g*A,o[5]=c*m+f*M+g*w,o[8]=c*p+f*_+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*r*h-e*a*u-n*o*h+n*a*l+s*o*u-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],h=t[8],d=h*r-a*u,c=a*l-h*o,f=u*o-r*l,g=e*d+n*c+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*u-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=c*x,t[4]=(h*e-s*l)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*l-u*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),u=Math.sin(o);return this.set(n*l,n*u,-n*(l*r+u*a)+r+t,-s*u,s*l,-s*(-u*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ao=new me;function ml(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){const i=vs("canvas");return i.style.display="block",i}const Da={};function li(i){i in Da||(Da[i]=!0,console.warn(i))}function Cu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Ru(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ia=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ua=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){const i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Le&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Le&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?go:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Ia,fromXYZ:Ua,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Ia,fromXYZ:Ua,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}const Ee=Lu();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class Du{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=vs("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Hn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Iu=0;class ua{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Co(s[r].image)):o.push(Co(s[r]))}else o=Co(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Du.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class sn extends ji{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=mi,s=mi,o=Cn,r=gi,a=En,l=Gn,u=sn.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Qi(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=il;sn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,u=l[0],h=l[4],d=l[8],c=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-c)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+c)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,_=(f+1)/2,A=(p+1)/2,w=(h+c)/4,b=(d+x)/4,R=(g+m)/4;return M>_&&M>A?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=w/n,o=b/n):_>A?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=w/s,o=R/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=b/o,s=R/o),this.set(n,s,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(c-h)*(c-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(c-h)/y,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gl extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],u=n[s+1],h=n[s+2],d=n[s+3];const c=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==c||u!==f||h!==g){let m=1-a;const p=l*c+u*f+h*g+d*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),w=Math.atan2(A,p*y);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const _=a*y;if(l=l*m+c*_,u=u*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){const A=1/Math.sqrt(l*l+u*u+h*h+d*d);l*=A,u*=A,h*=A,d*=A}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],u=n[s+2],h=n[s+3],d=o[r],c=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*f-u*c,t[e+1]=l*g+h*c+u*d-a*f,t[e+2]=u*g+h*f+a*c-l*d,t[e+3]=h*g-a*d-l*c-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,u=a(n/2),h=a(s/2),d=a(o/2),c=l(n/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=c*h*d+u*f*g,this._y=u*f*d-c*h*g,this._z=u*h*g+c*f*d,this._w=u*h*d-c*f*g;break;case"YXZ":this._x=c*h*d+u*f*g,this._y=u*f*d-c*h*g,this._z=u*h*g-c*f*d,this._w=u*h*d+c*f*g;break;case"ZXY":this._x=c*h*d-u*f*g,this._y=u*f*d+c*h*g,this._z=u*h*g+c*f*d,this._w=u*h*d-c*f*g;break;case"ZYX":this._x=c*h*d-u*f*g,this._y=u*f*d+c*h*g,this._z=u*h*g-c*f*d,this._w=u*h*d+c*f*g;break;case"YZX":this._x=c*h*d+u*f*g,this._y=u*f*d+c*h*g,this._z=u*h*g-c*f*d,this._w=u*h*d-c*f*g;break;case"XZY":this._x=c*h*d-u*f*g,this._y=u*f*d-c*h*g,this._z=u*h*g+c*f*d,this._w=u*h*d+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],u=e[2],h=e[6],d=e[10],c=n+a+d;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-u)*f,this._z=(r-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+u)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(o-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-s)/f,this._x=(o+u)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=n*h+r*a+s*u-o*l,this._y=s*h+r*l+o*a-n*u,this._z=o*h+r*u+n*l-s*a,this._w=r*h-n*a-s*l-o*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const u=Math.sqrt(l),h=Math.atan2(u,a),d=Math.sin((1-e)*h)/u,c=Math.sin(e*h)/u;return this._w=r*d+this._w*c,this._x=n*d+this._x*c,this._y=s*d+this._y*c,this._z=o*d+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Na.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Na.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,u=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*u+r*d-a*h,this.y=n+l*h+a*u-o*d,this.z=s+l*d+o*h-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ro=new W,Na=new ts;class ni{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,yn):yn.fromBufferAttribute(o,r),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Ds.subVectors(this.max,os),bi.subVectors(t.a,os),Ei.subVectors(t.b,os),Ti.subVectors(t.c,os),Xn.subVectors(Ei,bi),Yn.subVectors(Ti,Ei),ii.subVectors(bi,Ti);let e=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-ii.z,ii.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,ii.z,0,-ii.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-ii.y,ii.x,0];return!Po(e,bi,Ei,Ti,Ds)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,bi,Ei,Ti,Ds))?!1:(Is.crossVectors(Xn,Yn),e=[Is.x,Is.y,Is.z],Po(e,bi,Ei,Ti,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new W,new W,new W,new W,new W,new W,new W,new W],yn=new W,Ls=new ni,bi=new W,Ei=new W,Ti=new W,Xn=new W,Yn=new W,ii=new W,os=new W,Ds=new W,Is=new W,si=new W;function Po(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){si.fromArray(i,o);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),u=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}const Ou=new ni,rs=new W,Lo=new W;class es{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);const e=rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Lo)),this.expandByPoint(rs.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new W,Do=new W,Us=new W,qn=new W,Io=new W,Ns=new W,Uo=new W;class ha{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Do.copy(t).add(e).multiplyScalar(.5),Us.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(Do);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Us),a=qn.dot(this.direction),l=-qn.dot(Us),u=qn.lengthSq(),h=Math.abs(1-r*r);let d,c,f,g;if(h>0)if(d=r*l-a,c=r*a-l,g=o*h,d>=0)if(c>=-g)if(c<=g){const x=1/h;d*=x,c*=x,f=d*(d+r*c+2*a)+c*(r*d+c+2*l)+u}else c=o,d=Math.max(0,-(r*c+a)),f=-d*d+c*(c+2*l)+u;else c=-o,d=Math.max(0,-(r*c+a)),f=-d*d+c*(c+2*l)+u;else c<=-g?(d=Math.max(0,-(-r*o+a)),c=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+c*(c+2*l)+u):c<=g?(d=0,c=Math.min(Math.max(-o,-l),o),f=c*(c+2*l)+u):(d=Math.max(0,-(r*o+a)),c=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+c*(c+2*l)+u);else c=r>0?-o:o,d=Math.max(0,-(r*c+a)),f=-d*d+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Do).addScaledVector(Us,c),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,c=this.origin;return u>=0?(n=(t.min.x-c.x)*u,s=(t.max.x-c.x)*u):(n=(t.max.x-c.x)*u,s=(t.min.x-c.x)*u),h>=0?(o=(t.min.y-c.y)*h,r=(t.max.y-c.y)*h):(o=(t.max.y-c.y)*h,r=(t.min.y-c.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(a=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,o){Io.subVectors(e,t),Ns.subVectors(n,t),Uo.crossVectors(Io,Ns);let r=this.direction.dot(Uo),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;qn.subVectors(this.origin,t);const l=a*this.direction.dot(Ns.crossVectors(qn,Ns));if(l<0)return null;const u=a*this.direction.dot(Io.cross(qn));if(u<0||l+u>r)return null;const h=-a*qn.dot(Uo);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,n,s,o,r,a,l,u,h,d,c,f,g,x,m){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,u,h,d,c,f,g,x,m)}set(t,e,n,s,o,r,a,l,u,h,d,c,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=u,p[6]=h,p[10]=d,p[14]=c,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),o=1/Ai.setFromMatrixColumn(t,1).length(),r=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const c=r*h,f=r*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=u,e[1]=f+g*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=g+f*u,e[10]=r*l}else if(t.order==="YXZ"){const c=l*h,f=l*d,g=u*h,x=u*d;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*u,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*h,f=l*d,g=u*h,x=u*d;e[0]=c-x*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-c*a,e[2]=-r*u,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*h,f=r*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*u-f,e[8]=c*u+x,e[1]=l*d,e[5]=x*u+c,e[9]=f*u-g,e[2]=-u,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*h,e[4]=x-c*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-u*h,e[6]=f*d+g,e[10]=c-x*d}else if(t.order==="XZY"){const c=r*l,f=r*u,g=a*l,x=a*u;e[0]=l*h,e[4]=-d,e[8]=u*h,e[1]=c*d+x,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Bu)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),$n.crossVectors(n,pn),$n.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),$n.crossVectors(n,pn)),$n.normalize(),Fs.crossVectors(pn,$n),s[0]=$n.x,s[4]=Fs.x,s[8]=pn.x,s[1]=$n.y,s[5]=Fs.y,s[9]=pn.y,s[2]=$n.z,s[6]=Fs.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],u=n[12],h=n[1],d=n[5],c=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],A=n[15],w=s[0],b=s[4],R=s[8],S=s[12],v=s[1],E=s[5],D=s[9],N=s[13],z=s[2],k=s[6],B=s[10],U=s[14],F=s[3],J=s[7],Y=s[11],H=s[15];return o[0]=r*w+a*v+l*z+u*F,o[4]=r*b+a*E+l*k+u*J,o[8]=r*R+a*D+l*B+u*Y,o[12]=r*S+a*N+l*U+u*H,o[1]=h*w+d*v+c*z+f*F,o[5]=h*b+d*E+c*k+f*J,o[9]=h*R+d*D+c*B+f*Y,o[13]=h*S+d*N+c*U+f*H,o[2]=g*w+x*v+m*z+p*F,o[6]=g*b+x*E+m*k+p*J,o[10]=g*R+x*D+m*B+p*Y,o[14]=g*S+x*N+m*U+p*H,o[3]=y*w+M*v+_*z+A*F,o[7]=y*b+M*E+_*k+A*J,o[11]=y*R+M*D+_*B+A*Y,o[15]=y*S+M*N+_*U+A*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],u=t[13],h=t[2],d=t[6],c=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*l*d-s*u*d-o*a*c+n*u*c+s*a*f-n*l*f)+x*(+e*l*f-e*u*c+o*r*c-s*r*f+s*u*h-o*l*h)+m*(+e*u*d-e*a*f-o*r*d+n*r*f+o*a*h-n*u*h)+p*(-s*a*h-e*l*d+e*a*c+s*r*d-n*r*c+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],u=t[7],h=t[8],d=t[9],c=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=d*m*u-x*c*u+x*l*f-a*m*f-d*l*p+a*c*p,M=g*c*u-h*m*u-g*l*f+r*m*f+h*l*p-r*c*p,_=h*x*u-g*d*u+g*a*f-r*x*f-h*a*p+r*d*p,A=g*d*l-h*x*l-g*a*c+r*x*c+h*a*m-r*d*m,w=e*y+n*M+s*_+o*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=y*b,t[1]=(x*c*o-d*m*o-x*s*f+n*m*f+d*s*p-n*c*p)*b,t[2]=(a*m*o-x*l*o+x*s*u-n*m*u-a*s*p+n*l*p)*b,t[3]=(d*l*o-a*c*o-d*s*u+n*c*u+a*s*f-n*l*f)*b,t[4]=M*b,t[5]=(h*m*o-g*c*o+g*s*f-e*m*f-h*s*p+e*c*p)*b,t[6]=(g*l*o-r*m*o-g*s*u+e*m*u+r*s*p-e*l*p)*b,t[7]=(r*c*o-h*l*o+h*s*u-e*c*u-r*s*f+e*l*f)*b,t[8]=_*b,t[9]=(g*d*o-h*x*o-g*n*f+e*x*f+h*n*p-e*d*p)*b,t[10]=(r*x*o-g*a*o+g*n*u-e*x*u-r*n*p+e*a*p)*b,t[11]=(h*a*o-r*d*o-h*n*u+e*d*u+r*n*f-e*a*f)*b,t[12]=A*b,t[13]=(h*x*s-g*d*s+g*n*c-e*x*c-h*n*m+e*d*m)*b,t[14]=(g*a*s-r*x*s-g*n*l+e*x*l+r*n*m-e*a*m)*b,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*c+e*a*c)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,u=o*r,h=o*a;return this.set(u*r+n,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+n,h*l-s*r,0,u*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,u=o+o,h=r+r,d=a+a,c=o*u,f=o*h,g=o*d,x=r*h,m=r*d,p=a*d,y=l*u,M=l*h,_=l*d,A=n.x,w=n.y,b=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+_)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(c+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*b,s[9]=(m-y)*b,s[10]=(1-(c+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ai.set(s[0],s[1],s[2]).length();const r=Ai.set(s[4],s[5],s[6]).length(),a=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const u=1/o,h=1/r,d=1/a;return Sn.elements[0]*=u,Sn.elements[1]*=u,Sn.elements[2]*=u,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Bn){const l=this.elements,u=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),c=(n+s)/(n-s);let f,g;if(a===Bn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===xo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Bn){const l=this.elements,u=1/(e-t),h=1/(n-s),d=1/(r-o),c=(e+t)*u,f=(n+s)*h;let g,x;if(a===Bn)g=(r+o)*d,x=-2*d;else if(a===xo)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ai=new W,Sn=new Pe,zu=new W(0,0,0),Bu=new W(1,1,1),$n=new W,Fs=new W,pn=new W,Fa=new Pe,Oa=new ts;class Ln{constructor(t=0,e=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],u=s[5],h=s[9],d=s[2],c=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oa.setFromEuler(this),this.setFromQuaternion(Oa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class da{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hu=0;const za=new W,Ci=new ts,Nn=new Pe,Os=new W,as=new W,Gu=new W,ku=new ts,Ba=new W(1,0,0),Ha=new W(0,1,0),Ga=new W(0,0,1),ka={type:"added"},Vu={type:"removed"},Ri={type:"childadded",child:null},No={type:"childremoved",child:null};class Ze extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new W,e=new Ln,n=new ts,s=new W(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new me}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Ba,t)}rotateY(t){return this.rotateOnAxis(Ha,t)}rotateZ(t){return this.rotateOnAxis(Ga,t)}translateOnAxis(t,e){return za.copy(t).applyQuaternion(this.quaternion),this.position.add(za.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ba,t)}translateY(t){return this.translateOnAxis(Ha,t)}translateZ(t){return this.translateOnAxis(Ga,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Os.copy(t):Os.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(as,Os,this.up):Nn.lookAt(Os,as,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ka),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vu),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ka),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const d=l[u];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),u=r(t.textures),h=r(t.images),d=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const u in a){const h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ze.DEFAULT_UP=new W(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new W,Fn=new W,Fo=new W,On=new W,Pi=new W,Li=new W,Va=new W,Oo=new W,zo=new W,Bo=new W,Ho=new De,Go=new De,ko=new De;class Mn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){wn.subVectors(s,e),Fn.subVectors(n,e),Fo.subVectors(t,e);const r=wn.dot(wn),a=wn.dot(Fn),l=wn.dot(Fo),u=Fn.dot(Fn),h=Fn.dot(Fo),d=r*u-a*a;if(d===0)return o.set(0,0,0),null;const c=1/d,f=(u*l-a*h)*c,g=(r*h-a*l)*c;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,On.x),l.addScaledVector(r,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ho.setScalar(0),Go.setScalar(0),ko.setScalar(0),Ho.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ho,o.x),r.addScaledVector(Go,o.y),r.addScaledVector(ko,o.z),r}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Fn.subVectors(t,e),wn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),wn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Pi.subVectors(s,n),Li.subVectors(o,n),Oo.subVectors(t,n);const l=Pi.dot(Oo),u=Li.dot(Oo);if(l<=0&&u<=0)return e.copy(n);zo.subVectors(t,s);const h=Pi.dot(zo),d=Li.dot(zo);if(h>=0&&d<=h)return e.copy(s);const c=l*d-h*u;if(c<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Pi,r);Bo.subVectors(t,o);const f=Pi.dot(Bo),g=Li.dot(Bo);if(g>=0&&f<=g)return e.copy(o);const x=f*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(Li,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Va.subVectors(o,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Va,a);const p=1/(m+x+c);return r=x*p,a=c*p,e.copy(n).addScaledVector(Pi,r).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class xe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Tu(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Vo(r,o,t+1/3),this.g=Vo(r,o,t),this.b=Vo(r,o,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Ee.fromWorkingColorSpace(rn.copy(this),t),Math.round(ve(rn.r*255,0,255))*65536+Math.round(ve(rn.g*255,0,255))*256+Math.round(ve(rn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,s=rn.g,o=rn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,u;const h=(a+r)/2;if(a===r)l=0,u=0;else{const d=r-a;switch(u=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ie){Ee.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,s=rn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(zs);const n=To(Zn.h,zs.h,e),s=To(Zn.s,zs.s,e),o=To(Zn.l,zs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new xe;xe.NAMES=xl;let Wu=0;class ns extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Gi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dr,this.blendDst=fr,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ra,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dr&&(n.blendSrc=this.blendSrc),this.blendDst!==fr&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ra&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fa extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new W,Bs=new Ft;let Xu=0;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),o=hn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class _l extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vl extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class we extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yu=0;const vn=new Pe,Wo=new Ze,Di=new W,mn=new ni,cs=new ni,tn=new W;class Ne extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ml(t)?vl:_l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new me().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];mn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(mn.min,cs.min),mn.expandByPoint(tn),tn.addVectors(mn.max,cs.max),mn.expandByPoint(tn)):(mn.expandByPoint(cs.min),mn.expandByPoint(cs.max))}mn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)tn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)tn.fromBufferAttribute(a,u),l&&(Di.fromBufferAttribute(t,u),tn.add(Di)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;const u=new W,h=new W,d=new W,c=new Ft,f=new Ft,g=new Ft,x=new W,m=new W;function p(R,S,v){u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),c.fromBufferAttribute(o,R),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,v),h.sub(u),d.sub(u),f.sub(c),g.sub(c);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(E),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[R].add(x),a[S].add(x),a[v].add(x),l[R].add(m),l[S].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){const v=y[R],E=v.start,D=v.count;for(let N=E,z=E+D;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new W,_=new W,A=new W,w=new W;function b(R){A.fromBufferAttribute(s,R),w.copy(A);const S=a[R];M.copy(S),M.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(w,S);const E=_.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,S=y.length;R<S;++R){const v=y[R],E=v.start,D=v.count;for(let N=E,z=E+D;N<z;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const s=new W,o=new W,r=new W,a=new W,l=new W,u=new W,h=new W,d=new W;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,m),a.add(h),l.add(h),u.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let c=0,f=e.count;c<f;c+=3)s.fromBufferAttribute(e,c+0),o.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(c+0,h.x,h.y,h.z),n.setXYZ(c+1,h.x,h.y,h.z),n.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const u=a.array,h=a.itemSize,d=a.normalized,c=new u.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)c[g++]=u[f++]}return new Re(c,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],u=t(l,n);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const l=[],u=o[a];for(let h=0,d=u.length;h<d;h++){const c=u[h],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let d=0,c=u.length;d<c;d++){const f=u[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const u in s){const h=s[u];this.setAttribute(u,h.clone(e))}const o=t.morphAttributes;for(const u in o){const h=[],d=o[u];for(let c=0,f=d.length;c<f;c++)h.push(d[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,h=r.length;u<h;u++){const d=r[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wa=new Pe,oi=new ha,Hs=new es,Xa=new W,Gs=new W,ks=new W,Vs=new W,Xo=new W,Ws=new W,Ya=new W,Xs=new W;class Z extends Ze{constructor(t=new Ne,e=new fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ws.set(0,0,0);for(let l=0,u=o.length;l<u;l++){const h=a[l],d=o[l];h!==0&&(Xo.fromBufferAttribute(d,t),r?Ws.addScaledVector(Xo,h):Ws.addScaledVector(Xo.sub(e),h))}e.add(Ws)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(o),oi.copy(t.ray).recast(t.near),!(Hs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Hs,Xa)===null||oi.origin.distanceToSquared(Xa)>(t.far-t.near)**2))&&(Wa.copy(o).invert(),oi.copy(t.ray).applyMatrix4(Wa),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,u=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,c=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){const w=a.getX(_),b=a.getX(_+1),R=a.getX(_+2);s=Ys(this,p,t,n,u,h,d,w,b,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Ys(this,r,t,n,u,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const m=c[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){const w=_,b=_+1,R=_+2;s=Ys(this,p,t,n,u,h,d,w,b,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,M=m+1,_=m+2;s=Ys(this,r,t,n,u,h,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function qu(i,t,e,n,s,o,r,a){let l;if(t.side===un?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===ei,a),l===null)return null;Xs.copy(a),Xs.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Xs);return u<e.near||u>e.far?null:{distance:u,point:Xs.clone(),object:i}}function Ys(i,t,e,n,s,o,r,a,l,u){i.getVertexPosition(a,Gs),i.getVertexPosition(l,ks),i.getVertexPosition(u,Vs);const h=qu(i,t,e,n,Gs,ks,Vs,Ya);if(h){const d=new W;Mn.getBarycoord(Ya,Gs,ks,Vs,d),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,l,u,d,new Ft)),o&&(h.uv1=Mn.getInterpolatedAttribute(o,a,l,u,d,new Ft)),r&&(h.normal=Mn.getInterpolatedAttribute(r,a,l,u,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new W,materialIndex:0};Mn.getNormal(Gs,ks,Vs,c.normal),h.face=c,h.barycoord=d}return h}class ee extends Ne{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],u=[],h=[],d=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function g(x,m,p,y,M,_,A,w,b,R,S){const v=_/b,E=A/R,D=_/2,N=A/2,z=w/2,k=b+1,B=R+1;let U=0,F=0;const J=new W;for(let Y=0;Y<B;Y++){const H=Y*E-N;for(let q=0;q<k;q++){const at=q*v-D;J[x]=at*y,J[m]=H*M,J[p]=z,u.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=w>0?1:-1,h.push(J.x,J.y,J.z),d.push(q/b),d.push(1-Y/R),U+=1}}for(let Y=0;Y<R;Y++)for(let H=0;H<b;H++){const q=c+H+k*Y,at=c+H+k*(Y+1),V=c+(H+1)+k*(Y+1),et=c+(H+1)+k*Y;l.push(q,at,et),l.push(at,V,et),F+=6}a.addGroup(f,F,S),f+=F,c+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const s in n)t[s]=n[s]}return t}function $u(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ml(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Zu={clone:Ki,merge:ln};var Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yl extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new W,qa=new Ft,$a=new Ft;class gn extends yl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,qa,$a),e.subVectors($a,qa)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/u,s*=r.width/l,n*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Ui=1;class ju extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(Ii,Ui,t,e);s.layers=this.layers,this.add(s);const o=new gn(Ii,Ui,t,e);o.layers=this.layers,this.add(o);const r=new gn(Ii,Ui,t,e);r.layers=this.layers,this.add(r);const a=new gn(Ii,Ui,t,e);a.layers=this.layers,this.add(a);const l=new gn(Ii,Ui,t,e);l.layers=this.layers,this.add(l);const u=new gn(Ii,Ui,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const u of e)this.remove(u);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,u,h]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sl extends sn{constructor(t,e,n,s,o,r,a,l,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,o,r,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qu extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),o=new kn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:jn});o.uniforms.tEquirect.value=e;const r=new Z(s,o),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Cn),new ju(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class le extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const th={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(u,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],c=h.position.distanceTo(d.position),f=.02,g=.005;u.inputState.pinching&&c>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(th)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class pa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(t),this.density=e}clone(){return new pa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class eh extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nh extends sn{constructor(t=null,e=1,n=1,s,o,r,a,l,u=xn,h=xn,d,c){super(null,r,a,l,u,h,s,o,d,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Za extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ni=new Pe,Ja=new Pe,qs=[],Ka=new ni,ih=new Pe,ls=new Z,us=new es;class $s extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ih)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),Ka.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Ka)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),us.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ni),Ja.multiplyMatrices(n,Ni),ls.matrixWorld=Ja,ls.raycast(t,qs);for(let r=0,a=qs.length;r<a;r++){const l=qs[r];l.instanceId=o,l.object=this,e.push(l)}qs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nh(new Float32Array(s*this.count),s,this.count,ra,Rn));const o=this.morphTexture.source.data.data;let r=0;for(let u=0;u<n.length;u++)r+=n[u];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qo=new W,sh=new W,oh=new me;class ui{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qo.subVectors(n,e).cross(sh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||oh.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new es,Zs=new W;class ma{constructor(t=new ui,e=new ui,n=new ui,s=new ui,o=new ui,r=new ui){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],u=s[4],h=s[5],d=s[6],c=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-o,c-u,m-f,_-p).normalize(),n[1].setComponents(l+o,c+u,m+f,_+p).normalize(),n[2].setComponents(l+r,c+h,m+g,_+y).normalize(),n[3].setComponents(l-r,c-h,m-g,_-y).normalize(),n[4].setComponents(l-a,c-d,m-x,_-M).normalize(),e===Bn)n[5].setComponents(l+a,c+d,m+x,_+M).normalize();else if(e===xo)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zs.x=s.normal.x>0?t.max.x:t.min.x,Zs.y=s.normal.y>0?t.max.y:t.min.y,Zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wl extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _o=new W,vo=new W,ja=new Pe,hs=new ha,Js=new es,$o=new W,Qa=new W;class rh extends Ze{constructor(t=new Ne,e=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)_o.fromBufferAttribute(e,s-1),vo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_o.distanceTo(vo);t.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=o,t.ray.intersectsSphere(Js)===!1)return;ja.copy(s).invert(),hs.copy(t.ray).applyMatrix4(ja);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=n.index,c=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=h.getX(x),y=h.getX(x+1),M=Ks(this,t,hs,l,p,y,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=Ks(this,t,hs,l,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=u){const p=Ks(this,t,hs,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Ks(this,t,hs,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ks(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(_o.fromBufferAttribute(a,s),vo.fromBufferAttribute(a,o),e.distanceSqToSegment(_o,vo,$o,Qa)>n)return;$o.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo($o);if(!(u<t.near||u>t.far))return{distance:u,point:Qa.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const tc=new W,ec=new W;class ah extends rh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)tc.fromBufferAttribute(e,s),ec.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tc.distanceTo(ec);t.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _e extends sn{constructor(t,e,n,s,o,r,a,l,u){super(t,e,n,s,o,r,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bl extends sn{constructor(t,e,n,s,o,r,a,l,u,h=ki){if(h!==ki&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=xi),n===void 0&&h===Zi&&(n=$i),super(null,s,o,r,a,l,h,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=n[s]-r,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],c=n[s+1]-h,f=(r-h)/c;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Ft:new W);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,s=[],o=[],r=[],a=new W,l=new Pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new W)}o[0]=new W,r[0]=new W;let u=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),c<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ve(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ve(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ga extends Dn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=l-this.aX,f=u-this.aY;l=c*h-f*d+this.aX,u=c*d+f*h+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ch extends ga{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function xa(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,u){s(r,a,u*(a-o),u*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,u,h,d){let c=(r-o)/u-(a-o)/(u+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;c*=h,f*=h,s(r,a,c,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const js=new W,Zo=new xa,Jo=new xa,Ko=new xa;class lh extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%o]:(js.subVectors(s[0],s[1]).add(s[0]),u=js);const d=s[a%o],c=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(js.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zo.initNonuniformCatmullRom(u.x,d.x,c.x,h.x,g,x,m),Jo.initNonuniformCatmullRom(u.y,d.y,c.y,h.y,g,x,m),Ko.initNonuniformCatmullRom(u.z,d.z,c.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(u.x,d.x,c.x,h.x,this.tension),Jo.initCatmullRom(u.y,d.y,c.y,h.y,this.tension),Ko.initCatmullRom(u.z,d.z,c.z,h.z,this.tension));return n.set(Zo.calc(l),Jo.calc(l),Ko.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function uh(i,t){const e=1-i;return e*e*t}function hh(i,t){return 2*(1-i)*i*t}function dh(i,t){return i*i*t}function ms(i,t,e,n){return uh(i,t)+hh(i,e)+dh(i,n)}function fh(i,t){const e=1-i;return e*e*e*t}function ph(i,t){const e=1-i;return 3*e*e*i*t}function mh(i,t){return 3*(1-i)*i*i*t}function gh(i,t){return i*i*i*t}function gs(i,t,e,n,s){return fh(i,t)+ph(i,e)+mh(i,n)+gh(i,s)}class El extends Dn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gs(t,s.x,o.x,r.x,a.x),gs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xh extends Dn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gs(t,s.x,o.x,r.x,a.x),gs(t,s.y,o.y,r.y,a.y),gs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tl extends Dn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends Dn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Al extends Dn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ms(t,s.x,o.x,r.x),ms(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Dn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ms(t,s.x,o.x,r.x),ms(t,s.y,o.y,r.y),ms(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],u=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(nc(a,l.x,u.x,h.x,d.x),nc(a,l.y,u.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Kr=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:lh,CubicBezierCurve:El,CubicBezierCurve3:xh,EllipseCurve:ga,LineCurve:Tl,LineCurve3:_h,QuadraticBezierCurve:Al,QuadraticBezierCurve3:vh,SplineCurve:Cl});class Mh extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),u=l===0?0:1-r/l;return a.getPointAt(u,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let u=0;u<l.length;u++){const h=l[u];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Kr[s.type]().fromJSON(s))}return this}}class Mo extends Mh{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Tl(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Al(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new El(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Cl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const u=new ga(t,e,n,s,o,r,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _a extends Ne{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],u=[],h=1/e,d=new W,c=new Ft,f=new W,g=new W,x=new W;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){const M=n+y*h*s,_=Math.sin(M),A=Math.cos(M);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*_,d.y=t[w].y,d.z=t[w].x*A,r.push(d.x,d.y,d.z),c.x=y/e,c.y=w/(t.length-1),a.push(c.x,c.y);const b=l[3*w+0]*_,R=l[3*w+1],S=l[3*w+0]*A;u.push(b,R,S)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const _=M+y*t.length,A=_,w=_+t.length,b=_+t.length+1,R=_+1;o.push(A,w,R),o.push(b,R,w)}this.setIndex(o),this.setAttribute("position",new we(r,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _a(t.points,t.segments,t.phiStart,t.phiLength)}}class fi extends _a{constructor(t=1,e=1,n=4,s=8){const o=new Mo;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new fi(t.radius,t.length,t.capSegments,t.radialSegments)}}class va extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],u=new W,h=new Ft;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=e;d++,c+=3){const f=n+d/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),a.push(0,0,1),h.x=(r[c]/t+1)/2,h.y=(r[c+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class se extends Ne{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const u=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],c=[],f=[];let g=0;const x=[],m=n/2;let p=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(f,2));function y(){const _=new W,A=new W;let w=0;const b=(e-t)/n;for(let R=0;R<=o;R++){const S=[],v=R/o,E=v*(e-t)+t;for(let D=0;D<=s;D++){const N=D/s,z=N*l+a,k=Math.sin(z),B=Math.cos(z);A.x=E*k,A.y=-v*n+m,A.z=E*B,d.push(A.x,A.y,A.z),_.set(k,b,B).normalize(),c.push(_.x,_.y,_.z),f.push(N,1-v),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<o;S++){const v=x[S][R],E=x[S+1][R],D=x[S+1][R+1],N=x[S][R+1];(t>0||S!==0)&&(h.push(v,E,N),w+=3),(e>0||S!==o-1)&&(h.push(E,D,N),w+=3)}u.addGroup(p,w,0),p+=w}function M(_){const A=g,w=new Ft,b=new W;let R=0;const S=_===!0?t:e,v=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*v,0),c.push(0,v,0),f.push(.5,.5),g++;const E=g;for(let D=0;D<=s;D++){const z=D/s*l+a,k=Math.cos(z),B=Math.sin(z);b.x=S*B,b.y=m*v,b.z=S*k,d.push(b.x,b.y,b.z),c.push(0,v,0),w.x=k*.5+.5,w.y=B*.5*v+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){const N=A+D,z=E+D;_===!0?h.push(z,z+1,N):h.push(z+1,z,N),R+=3}u.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nn extends se{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ma extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),u(n),h(),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(o.slice(),3)),this.setAttribute("uv",new we(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new W,_=new W,A=new W;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],_),f(e[w+2],A),l(M,_,A,y)}function l(y,M,_,A){const w=A+1,b=[];for(let R=0;R<=w;R++){b[R]=[];const S=y.clone().lerp(_,R/w),v=M.clone().lerp(_,R/w),E=w-R;for(let D=0;D<=E;D++)D===0&&R===w?b[R][D]=S:b[R][D]=S.clone().lerp(v,D/E)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const v=Math.floor(S/2);S%2===0?(c(b[R][v+1]),c(b[R+1][v]),c(b[R][v])):(c(b[R][v+1]),c(b[R+1][v+1]),c(b[R+1][v]))}}function u(y){const M=new W;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(y),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const y=new W;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const _=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;r.push(_,1-A)}g(),d()}function d(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],A=r[y+4],w=Math.max(M,_,A),b=Math.min(M,_,A);w>.9&&b<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function c(y){o.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const y=new W,M=new W,_=new W,A=new W,w=new Ft,b=new Ft,R=new Ft;for(let S=0,v=0;S<o.length;S+=9,v+=6){y.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),w.set(r[v+0],r[v+1]),b.set(r[v+2],r[v+3]),R.set(r[v+4],r[v+5]),A.copy(y).add(M).add(_).divideScalar(3);const E=m(A);x(w,v+0,y,E),x(b,v+2,M,E),x(R,v+4,_,E)}}function x(y,M,_,A){A<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.vertices,t.indices,t.radius,t.details)}}class Wi extends Ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wi(t.radius,t.detail)}}const Qs=new W,to=new W,jo=new W,eo=new Mn;class yh extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(po*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,u=[0,0,0],h=["a","b","c"],d=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(u[0]=r.getX(g),u[1]=r.getX(g+1),u[2]=r.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:m,c:p}=eo;if(x.fromBufferAttribute(a,u[0]),m.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),eo.getNormal(jo),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){const M=(y+1)%3,_=d[y],A=d[M],w=eo[h[y]],b=eo[h[M]],R=`${_}_${A}`,S=`${A}_${_}`;S in c&&c[S]?(jo.dot(c[S].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),c[S]=null):R in c||(c[R]={index0:u[y],index1:u[M],normal:jo.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:m}=c[g];Qs.fromBufferAttribute(a,x),to.fromBufferAttribute(a,m),f.push(Qs.x,Qs.y,Qs.z),f.push(to.x,to.y,to.z)}this.setAttribute("position",new we(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ke extends Mo{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}}class Sh{static triangulate(t,e,n=2){const s=e&&e.length,o=s?e[0]*n:t.length;let r=Rl(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,u,h,d,c,f,g;if(s&&(r=Ah(t,e,r,n)),t.length>80*n){l=h=t[0],u=d=t[1];for(let x=n;x<o;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<u&&(u=f),c>h&&(h=c),f>d&&(d=f);g=Math.max(h-l,d-u),g=g!==0?32767/g:0}return Ms(r,a,n,l,u,g,0),a}}function Rl(i,t,e,n,s){let o,r;if(s===zh(i,t,e,n)>0)for(o=t;o<e;o+=n)r=ic(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=ic(o,i[o],i[o+1],r);return r&&So(r,r.next)&&(Ss(r),r=r.next),r}function vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(So(e,e.next)||He(e.prev,e,e.next)===0)){if(Ss(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ms(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Dh(i,n,s,o);let a=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,o?bh(i,n,s,o):wh(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Ss(i),i=u.next,a=u.next;continue}if(i=u,i===a){r?r===1?(i=Eh(vi(i),t,e),Ms(i,t,e,n,s,o,2)):r===2&&Th(i,t,e,n,s,o):Ms(vi(i),t,e,n,s,o,1);break}}}function wh(i){const t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,u=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<u?a:u:l<u?l:u,c=s>o?s>r?s:r:o>r?o:r,f=a>l?a>u?a:u:l>u?l:u;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=c&&g.y>=d&&g.y<=f&&Bi(s,a,o,l,r,u,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bh(i,t,e,n){const s=i.prev,o=i,r=i.next;if(He(s,o,r)>=0)return!1;const a=s.x,l=o.x,u=r.x,h=s.y,d=o.y,c=r.y,f=a<l?a<u?a:u:l<u?l:u,g=h<d?h<c?h:c:d<c?d:c,x=a>l?a>u?a:u:l>u?l:u,m=h>d?h>c?h:c:d>c?d:c,p=jr(f,g,t,e,n),y=jr(x,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Bi(a,h,l,d,u,c,M.x,M.y)&&He(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Bi(a,h,l,d,u,c,_.x,_.y)&&He(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Bi(a,h,l,d,u,c,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Bi(a,h,l,d,u,c,_.x,_.y)&&He(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Eh(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!So(s,o)&&Pl(s,n,n.next,o)&&ys(s,o)&&ys(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ss(n),Ss(n.next),n=i=o),n=n.next}while(n!==i);return vi(n)}function Th(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Nh(r,a)){let l=Ll(r,a);r=vi(r,r.next),l=vi(l,l.next),Ms(r,t,e,n,s,o,0),Ms(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Ah(i,t,e,n){const s=[];let o,r,a,l,u;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,u=Rl(i,a,l,n,!1),u===u.next&&(u.steiner=!0),s.push(Uh(u));for(s.sort(Ch),o=0;o<s.length;o++)e=Rh(s[o],e);return e}function Ch(i,t){return i.x-t.x}function Rh(i,t){const e=Ph(i,t);if(!e)return t;const n=Ll(e,i);return vi(n,n.next),vi(e,e.next)}function Ph(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=o&&c>n&&(n=c,s=e.x<e.next.x?e:e.next,c===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,u=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Bi(r<u?o:n,r,l,u,r<u?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),ys(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Lh(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Lh(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function Dh(i,t,e,n){let s=i;do s.z===0&&(s.z=jr(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ih(s)}function Ih(i){let t,e,n,s,o,r,a,l,u=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<u&&(a++,n=n.nextZ,!!n);t++);for(l=u;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,u*=2}while(r>1);return i}function jr(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Uh(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bi(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Nh(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fh(i,t)&&(ys(i,t)&&ys(t,i)&&Oh(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||So(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function Pl(i,t,e,n){const s=io(He(i,t,e)),o=io(He(i,t,n)),r=io(He(e,n,i)),a=io(He(e,n,t));return!!(s!==o&&r!==a||s===0&&no(i,e,t)||o===0&&no(i,n,t)||r===0&&no(e,i,n)||a===0&&no(e,t,n))}function no(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function io(i){return i>0?1:i<0?-1:0}function Fh(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ys(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function Oh(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ll(i,t){const e=new Qr(i.i,i.x,i.y),n=new Qr(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function ic(i,t,e,n){const s=new Qr(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ss(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qr(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zh(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class ti{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return ti.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];sc(t),oc(n,t);let r=t.length;e.forEach(sc);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,oc(n,e[l]);const a=Sh.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function sc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function oc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class _n extends Ne{constructor(t=new Ke([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const u=t[a];r(u)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(o,2)),this.computeVertexNormals();function r(a){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Bh;let M,_=!1,A,w,b,R;p&&(M=p.getSpacedPoints(h),_=!0,c=!1,A=p.computeFrenetFrames(h,!1),w=new W,b=new W,R=new W),c||(m=0,f=0,g=0,x=0);const S=a.extractPoints(u);let v=S.shape;const E=S.holes;if(!ti.isClockWise(v)){v=v.reverse();for(let ot=0,$=E.length;ot<$;ot++){const P=E[ot];ti.isClockWise(P)&&(E[ot]=P.reverse())}}const N=ti.triangulateShape(v,E),z=v;for(let ot=0,$=E.length;ot<$;ot++){const P=E[ot];v=v.concat(P)}function k(ot,$,P){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector($,P)}const B=v.length,U=N.length;function F(ot,$,P){let dt,lt,gt;const vt=ot.x-$.x,zt=ot.y-$.y,bt=P.x-ot.x,L=P.y-ot.y,T=vt*vt+zt*zt,j=vt*L-zt*bt;if(Math.abs(j)>Number.EPSILON){const ct=Math.sqrt(T),pt=Math.sqrt(bt*bt+L*L),ut=$.x-zt/ct,Nt=$.y+vt/ct,Et=P.x-L/pt,It=P.y+bt/pt,Jt=((Et-ut)*L-(It-Nt)*bt)/(vt*L-zt*bt);dt=ut+vt*Jt-ot.x,lt=Nt+zt*Jt-ot.y;const xt=dt*dt+lt*lt;if(xt<=2)return new Ft(dt,lt);gt=Math.sqrt(xt/2)}else{let ct=!1;vt>Number.EPSILON?bt>Number.EPSILON&&(ct=!0):vt<-Number.EPSILON?bt<-Number.EPSILON&&(ct=!0):Math.sign(zt)===Math.sign(L)&&(ct=!0),ct?(dt=-zt,lt=vt,gt=Math.sqrt(T)):(dt=vt,lt=zt,gt=Math.sqrt(T/2))}return new Ft(dt/gt,lt/gt)}const J=[];for(let ot=0,$=z.length,P=$-1,dt=ot+1;ot<$;ot++,P++,dt++)P===$&&(P=0),dt===$&&(dt=0),J[ot]=F(z[ot],z[P],z[dt]);const Y=[];let H,q=J.concat();for(let ot=0,$=E.length;ot<$;ot++){const P=E[ot];H=[];for(let dt=0,lt=P.length,gt=lt-1,vt=dt+1;dt<lt;dt++,gt++,vt++)gt===lt&&(gt=0),vt===lt&&(vt=0),H[dt]=F(P[dt],P[gt],P[vt]);Y.push(H),q=q.concat(H)}for(let ot=0;ot<m;ot++){const $=ot/m,P=f*Math.cos($*Math.PI/2),dt=g*Math.sin($*Math.PI/2)+x;for(let lt=0,gt=z.length;lt<gt;lt++){const vt=k(z[lt],J[lt],dt);it(vt.x,vt.y,-P)}for(let lt=0,gt=E.length;lt<gt;lt++){const vt=E[lt];H=Y[lt];for(let zt=0,bt=vt.length;zt<bt;zt++){const L=k(vt[zt],H[zt],dt);it(L.x,L.y,-P)}}}const at=g+x;for(let ot=0;ot<B;ot++){const $=c?k(v[ot],q[ot],at):v[ot];_?(b.copy(A.normals[0]).multiplyScalar($.x),w.copy(A.binormals[0]).multiplyScalar($.y),R.copy(M[0]).add(b).add(w),it(R.x,R.y,R.z)):it($.x,$.y,0)}for(let ot=1;ot<=h;ot++)for(let $=0;$<B;$++){const P=c?k(v[$],q[$],at):v[$];_?(b.copy(A.normals[ot]).multiplyScalar(P.x),w.copy(A.binormals[ot]).multiplyScalar(P.y),R.copy(M[ot]).add(b).add(w),it(R.x,R.y,R.z)):it(P.x,P.y,d/h*ot)}for(let ot=m-1;ot>=0;ot--){const $=ot/m,P=f*Math.cos($*Math.PI/2),dt=g*Math.sin($*Math.PI/2)+x;for(let lt=0,gt=z.length;lt<gt;lt++){const vt=k(z[lt],J[lt],dt);it(vt.x,vt.y,d+P)}for(let lt=0,gt=E.length;lt<gt;lt++){const vt=E[lt];H=Y[lt];for(let zt=0,bt=vt.length;zt<bt;zt++){const L=k(vt[zt],H[zt],dt);_?it(L.x,L.y+M[h-1].y,M[h-1].x+P):it(L.x,L.y,d+P)}}}V(),et();function V(){const ot=s.length/3;if(c){let $=0,P=B*$;for(let dt=0;dt<U;dt++){const lt=N[dt];ft(lt[2]+P,lt[1]+P,lt[0]+P)}$=h+m*2,P=B*$;for(let dt=0;dt<U;dt++){const lt=N[dt];ft(lt[0]+P,lt[1]+P,lt[2]+P)}}else{for(let $=0;$<U;$++){const P=N[$];ft(P[2],P[1],P[0])}for(let $=0;$<U;$++){const P=N[$];ft(P[0]+B*h,P[1]+B*h,P[2]+B*h)}}n.addGroup(ot,s.length/3-ot,0)}function et(){const ot=s.length/3;let $=0;Q(z,$),$+=z.length;for(let P=0,dt=E.length;P<dt;P++){const lt=E[P];Q(lt,$),$+=lt.length}n.addGroup(ot,s.length/3-ot,1)}function Q(ot,$){let P=ot.length;for(;--P>=0;){const dt=P;let lt=P-1;lt<0&&(lt=ot.length-1);for(let gt=0,vt=h+m*2;gt<vt;gt++){const zt=B*gt,bt=B*(gt+1),L=$+dt+zt,T=$+lt+zt,j=$+lt+bt,ct=$+dt+bt;Mt(L,T,j,ct)}}}function it(ot,$,P){l.push(ot),l.push($),l.push(P)}function ft(ot,$,P){mt(ot),mt($),mt(P);const dt=s.length/3,lt=y.generateTopUV(n,s,dt-3,dt-2,dt-1);Ut(lt[0]),Ut(lt[1]),Ut(lt[2])}function Mt(ot,$,P,dt){mt(ot),mt($),mt(dt),mt($),mt(P),mt(dt);const lt=s.length/3,gt=y.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Ut(gt[0]),Ut(gt[1]),Ut(gt[3]),Ut(gt[1]),Ut(gt[2]),Ut(gt[3])}function mt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Ut(ot){o.push(ot.x),o.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hh(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kr[s.type]().fromJSON(s)),new _n(n,t.options)}}const Bh={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],u=t[s*3],h=t[s*3+1];return[new Ft(o,r),new Ft(a,l),new Ft(u,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[n*3],h=t[n*3+1],d=t[n*3+2],c=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-u)?[new Ft(r,1-l),new Ft(u,1-d),new Ft(c,1-g),new Ft(x,1-p)]:[new Ft(a,1-l),new Ft(h,1-d),new Ft(f,1-g),new Ft(m,1-p)]}};function Hh(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tn extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),u=a+1,h=l+1,d=t/a,c=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*c-r;for(let M=0;M<u;M++){const _=M*d-o;g.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const M=y+u*p,_=y+u*(p+1),A=y+1+u*(p+1),w=y+1+u*p;f.push(M,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vn extends Ne{constructor(t=new Ke([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let h=0;h<t.length;h++)u(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(r,2));function u(h){const d=s.length/3,c=h.extractPoints(e);let f=c.shape;const g=c.holes;ti.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];ti.isClockWise(y)===!0&&(g[m]=y.reverse())}const x=ti.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){const y=x[m],M=y[0]+d,_=y[1]+d,A=y[2]+d;n.push(M,_,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Gh(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Vn(n,t.curveSegments)}}function Gh(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class $e extends Ne{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let u=0;const h=[],d=new W,c=new W,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const w=A/e;d.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),c.copy(d).normalize(),x.push(c.x,c.y,c.z),m.push(w+_,1-M),y.push(u++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=h[p][y+1],_=h[p][y],A=h[p+1][y],w=h[p+1][y+1];(p!==0||r>0)&&f.push(M,_,w),(p!==n-1||l<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ws extends Ne{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],u=[],h=new W,d=new W,c=new W;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),c.subVectors(d,h).normalize(),l.push(c.x,c.y,c.z),u.push(g/s),u.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(x,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rt extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kh extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vh extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Wh{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){const d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,c=u.length;d<c;d+=2){const f=u[d],g=u[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Xh=new Wh;class ya{constructor(t){this.manager=t!==void 0?t:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ya.DEFAULT_MATERIAL_NAME="__DEFAULT";class Yh extends ya{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=rc.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=vs("img");function l(){h(),rc.add(t,this),e&&e(this),o.manager.itemEnd(t)}function u(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class qh extends ya{constructor(t){super(t)}load(t,e,n,s){const o=new sn,r=new Yh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Sa extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $h extends Sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qo=new Pe,ac=new W,cc=new W;class Dl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cc),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const lc=new Pe,ds=new W,tr=new W;class Zh extends Dl{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(ds),tr.copy(n.position),tr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(tr),n.updateMatrixWorld(),s.makeTranslation(-ds.x,-ds.y,-ds.z),lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc)}}class Cs extends Sa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Il extends yl{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Jh extends Dl{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kh extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Jh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jh extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const uc=new Pe;class Qh{constructor(t,e,n=0,s=1/0){this.ray=new ha(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(t,e=!0,n=[]){return ta(t,this,n,e),n.sort(hc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)ta(t[s],this,n,e);return n.sort(hc),n}}function hc(i,t){return i.distance-t.distance}function ta(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)ta(o[r],t,e,!0)}}function dc(i,t,e,n){const s=td(n);switch(e){case al:return i*t;case ll:return i*t;case ul:return i*t*2;case ra:return i*t/s.components*s.byteLength;case aa:return i*t/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case cl:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Er:case Ar:return Math.max(i,16)*Math.max(t,8)/4;case br:case Tr:return Math.max(i,8)*Math.max(t,8)/2;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ir:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Or:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Br:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fo:case Xr:case Yr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case qr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case Zr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function td(i){switch(i){case Gn:case sl:return{byteLength:1,components:1};case _s:case ol:case As:return{byteLength:2,components:1};case sa:case oa:return{byteLength:2,components:4};case xi:case ia:case Rn:return{byteLength:4,components:1};case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=na);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ul(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function ed(i){const t=new WeakMap;function e(a,l){const u=a.array,h=a.usage,d=u.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,u,h),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){const h=l.array,d=l.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<d.length;f++){const g=d[c],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,d[c]=x)}d.length=c+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:r}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ed=`#define PI 3.141592653589793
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
} // validated`,Td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,ef=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,R0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:od,alphatest_fragment:rd,alphatest_pars_fragment:ad,aomap_fragment:cd,aomap_pars_fragment:ld,batching_pars_vertex:ud,batching_vertex:hd,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:vd,clipping_planes_vertex:Md,color_fragment:yd,color_pars_fragment:Sd,color_pars_vertex:wd,color_vertex:bd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Cd,displacementmap_vertex:Rd,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Id,envmap_fragment:Ud,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:$d,envmap_vertex:zd,fog_vertex:Bd,fog_pars_vertex:Hd,fog_fragment:Gd,fog_pars_fragment:kd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:Yd,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Kd,lights_phong_pars_fragment:jd,lights_physical_fragment:Qd,lights_physical_pars_fragment:tf,lights_fragment_begin:ef,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:cf,map_fragment:lf,map_pars_fragment:uf,map_particle_fragment:hf,map_particle_pars_fragment:df,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:xf,morphtarget_pars_vertex:_f,morphtarget_vertex:vf,normal_fragment_begin:Mf,normal_fragment_maps:yf,normal_pars_fragment:Sf,normal_pars_vertex:wf,normal_vertex:bf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Rf,opaque_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:If,dithering_fragment:Uf,dithering_pars_fragment:Nf,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:Of,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Bf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Gf,skinbase_vertex:kf,skinning_pars_vertex:Vf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:Yf,specularmap_pars_fragment:qf,tonemapping_fragment:$f,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:Kf,uv_pars_fragment:jf,uv_pars_vertex:Qf,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:o0,cube_vert:r0,cube_frag:a0,depth_vert:c0,depth_frag:l0,distanceRGBA_vert:u0,distanceRGBA_frag:h0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:_0,meshlambert_frag:v0,meshmatcap_vert:M0,meshmatcap_frag:y0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:b0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:C0,meshtoon_frag:R0,points_vert:P0,points_frag:L0,shadow_vert:D0,shadow_frag:I0,sprite_vert:U0,sprite_frag:N0},Gt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},An={basic:{uniforms:ln([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:ln([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:ln([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:ln([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:ln([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new xe(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:ln([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:ln([Gt.points,Gt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:ln([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:ln([Gt.common,Gt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:ln([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:ln([Gt.sprite,Gt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:ln([Gt.common,Gt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:ln([Gt.lights,Gt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};An.physical={uniforms:ln([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const so={r:0,b:0,g:0},ai=new Ln,F0=new Pe;function O0(i,t,e,n,s,o,r){const a=new xe(0);let l=o===!0?0:1,u,h,d=null,c=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const A=g(M);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===yo)?(h===void 0&&(h=new Z(new ee(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ki(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(_.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(ai)),h.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Le,(d!==A||c!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=A,c=A.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(u===void 0&&(u=new Z(new Tn(2,2),new kn({name:"BackgroundMaterial",uniforms:Ki(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=A,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Ee.getTransfer(A.colorSpace)!==Le,A.matrixAutoUpdate===!0&&A.updateMatrix(),u.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||c!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,c=A.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function p(M,_){M.getRGB(so,Ml(i)),n.buffers.color.setClear(so.r,so.g,so.b,_,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:y}}function z0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null);let o=s,r=!1;function a(v,E,D,N,z){let k=!1;const B=d(N,D,E);o!==B&&(o=B,u(o.object)),k=f(v,N,D,z),k&&g(v,N,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,_(v,E,D,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function u(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,E,D){const N=D.wireframe===!0;let z=n[v.id];z===void 0&&(z={},n[v.id]=z);let k=z[E.id];k===void 0&&(k={},z[E.id]=k);let B=k[N];return B===void 0&&(B=c(l()),k[N]=B),B}function c(v){const E=[],D=[],N=[];for(let z=0;z<e;z++)E[z]=0,D[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,E,D,N){const z=o.attributes,k=E.attributes;let B=0;const U=D.getAttributes();for(const F in U)if(U[F].location>=0){const Y=z[F];let H=k[F];if(H===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(H=v.instanceColor)),Y===void 0||Y.attribute!==H||H&&Y.data!==H.data)return!0;B++}return o.attributesNum!==B||o.index!==N}function g(v,E,D,N){const z={},k=E.attributes;let B=0;const U=D.getAttributes();for(const F in U)if(U[F].location>=0){let Y=k[F];Y===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor));const H={};H.attribute=Y,Y&&Y.data&&(H.data=Y.data),z[F]=H,B++}o.attributes=z,o.attributesNum=B,o.index=N}function x(){const v=o.newAttributes;for(let E=0,D=v.length;E<D;E++)v[E]=0}function m(v){p(v,0)}function p(v,E){const D=o.newAttributes,N=o.enabledAttributes,z=o.attributeDivisors;D[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),z[v]!==E&&(i.vertexAttribDivisor(v,E),z[v]=E)}function y(){const v=o.newAttributes,E=o.enabledAttributes;for(let D=0,N=E.length;D<N;D++)E[D]!==v[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function M(v,E,D,N,z,k,B){B===!0?i.vertexAttribIPointer(v,E,D,z,k):i.vertexAttribPointer(v,E,D,N,z,k)}function _(v,E,D,N){x();const z=N.attributes,k=D.getAttributes(),B=E.defaultAttributeValues;for(const U in k){const F=k[U];if(F.location>=0){let J=z[U];if(J===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){const Y=J.normalized,H=J.itemSize,q=t.get(J);if(q===void 0)continue;const at=q.buffer,V=q.type,et=q.bytesPerElement,Q=V===i.INT||V===i.UNSIGNED_INT||J.gpuType===ia;if(J.isInterleavedBufferAttribute){const it=J.data,ft=it.stride,Mt=J.offset;if(it.isInstancedInterleavedBuffer){for(let mt=0;mt<F.locationSize;mt++)p(F.location+mt,it.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let mt=0;mt<F.locationSize;mt++)m(F.location+mt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let mt=0;mt<F.locationSize;mt++)M(F.location+mt,H/F.locationSize,V,Y,ft*et,(Mt+H/F.locationSize*mt)*et,Q)}else{if(J.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)p(F.location+it,J.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<F.locationSize;it++)m(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,at);for(let it=0;it<F.locationSize;it++)M(F.location+it,H/F.locationSize,V,Y,H*et,H/F.locationSize*it*et,Q)}}else if(B!==void 0){const Y=B[U];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}y()}function A(){R();for(const v in n){const E=n[v];for(const D in E){const N=E[D];for(const z in N)h(N[z].object),delete N[z];delete E[D]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const E=n[v.id];for(const D in E){const N=E[D];for(const z in N)h(N[z].object),delete N[z];delete E[D]}delete n[v.id]}function b(v){for(const E in n){const D=n[E];if(D[v.id]===void 0)continue;const N=D[v.id];for(const z in N)h(N[z].object),delete N[z];delete D[v.id]}}function R(){S(),r=!0,o!==s&&(o=s,u(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function B0(i,t,e){let n;function s(u){n=u}function o(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function r(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),e.update(h,n,d))}function a(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(u,h,d,c){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)r(u[g],h[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,c,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*c[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function H0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==En&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Gn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Rn&&!R)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const d=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function G0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ui,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const f=d.length!==0||c||n!==0||s;return s=c,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,c){e=h(d,c,0)},this.setState=function(d,c,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):u();else{const y=o?0:n,M=y*4;let _=p.clippingState||null;l.value=_,_=h(g,c,M,f);for(let A=0;A!==M;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,c,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)r.copy(d[M]).applyMatrix4(y,a),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function k0(i){let t=new WeakMap;function e(r,a){return a===yr?r.mapping=Yi:a===Sr&&(r.mapping=qi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===yr||a===Sr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const u=new Qu(l.height);return u.fromEquirectangularTexture(i,r),t.set(r,u),r.addEventListener("dispose",s),e(u.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Hi=4,fc=[.125,.215,.35,.446,.526,.582],pi=20,er=new Il,pc=new xe;let nr=null,ir=0,sr=0,or=!1;const hi=(1+Math.sqrt(5))/2,Fi=1/hi,mc=[new W(-hi,Fi,0),new W(hi,Fi,0),new W(-Fi,0,hi),new W(Fi,0,hi),new W(0,hi,-Fi),new W(0,hi,Fi),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],V0=new W;class gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=V0}=o;nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,ir,sr),this._renderer.xr.enabled=or,t.scissorTest=!1,oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:As,format:En,colorSpace:Ji,depthBuffer:!1},s=xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(o)),this._blurMaterial=X0(o,t,e)}return s}_compileMaterial(t){const e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,er)}_sceneToCubeUV(t,e,n,s,o){const l=new gn(90,1,e,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,f=d.toneMapping;d.getClearColor(pc),d.toneMapping=Qn,d.autoClear=!1;const g=new fa({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Z(new ee,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(pc),m=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,u[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[y],o.y,o.z)):M===1?(l.up.set(0,0,u[y]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[y],o.z)):(l.up.set(0,u[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[y]));const _=this._cubeSize;oo(s,M*_,y>2?_:0,_,_),d.setRenderTarget(s),m&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=f,d.autoClear=c,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Z(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;oo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=mc[(s-o-1)%mc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Z(this._lodPlanes[s],u),c=u.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*pi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):pi;m>pi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let y=0;for(let b=0;b<pi;++b){const R=b/x,S=Math.exp(-R*R/2);p.push(S),b===0?y+=S:b<m&&(y+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:M}=this;c.dTheta.value=g,c.mipInt.value=M-n;const _=this._sizeLods[s],A=3*_*(s>M-Hi?s-M+Hi:0),w=4*(this._cubeSize-_);oo(e,A,w,3*_,2*_),l.setRenderTarget(e),l.render(d,er)}}function W0(i){const t=[],e=[],n=[];let s=i;const o=i-Hi+1+fc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Hi?l=fc[r-i+Hi-1]:r===0&&(l=0),n.push(l);const u=1/(a-2),h=-u,d=1+u,c=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,R=w>2?0:-1,S=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];y.set(S,x*g*w),M.set(c,m*g*w);const v=[w,w,w,w,w,w];_.set(v,p*g*w)}const A=new Ne;A.setAttribute("position",new Re(y,x)),A.setAttribute("uv",new Re(M,m)),A.setAttribute("faceIndex",new Re(_,p)),t.push(A),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xc(i,t,e){const n=new _i(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function X0(i,t,e){const n=new Float32Array(pi),s=new W(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function _c(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function vc(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wa(){return`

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
	`}function Y0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,u=l===yr||l===Sr,h=l===Yi||l===qi;if(u||h){let d=t.get(a);const c=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new gc(i)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return u&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new gc(i)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function o(a){const l=a.target;l.removeEventListener("dispose",o);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function q0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&li("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $0(i,t,e,n){const s={},o=new WeakMap;function r(d){const c=d.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete s[c.id];const f=o.get(c);f&&(t.remove(f),o.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(d,c){return s[c.id]===!0||(c.addEventListener("dispose",r),s[c.id]=!0,e.memory.geometries++),c}function l(d){const c=d.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function u(d){const c=[],f=d.index,g=d.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let M=0,_=y.length;M<_;M+=3){const A=y[M+0],w=y[M+1],b=y[M+2];c.push(A,w,w,b,b,A)}}else if(g!==void 0){const y=g.array;x=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const A=M+0,w=M+1,b=M+2;c.push(A,w,w,b,b,A)}}else return;const m=new(ml(c)?vl:_l)(c,1);m.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const c=o.get(d);if(c){const f=d.index;f!==null&&c.version<f.version&&u(d)}else u(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Z0(i,t,e){let n;function s(c){n=c}let o,r;function a(c){o=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,o,c*r),e.update(f,n,1)}function u(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,c*r,g),e.update(f,n,g))}function h(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,c,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(c,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)u(c[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,c,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function J0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K0(i,t,e){const n=new WeakMap,s=new De;function o(r,a,l){const u=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let c=n.get(a);if(c===void 0||c.count!==d){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const b=new Float32Array(A*w*4*d),R=new gl(b,A,w,d);R.type=Rn,R.needsUpdate=!0;const S=_*4;for(let E=0;E<d;E++){const D=p[E],N=y[E],z=M[E],k=A*w*4*E;for(let B=0;B<D.count;B++){const U=B*S;g===!0&&(s.fromBufferAttribute(D,B),b[k+U+0]=s.x,b[k+U+1]=s.y,b[k+U+2]=s.z,b[k+U+3]=0),x===!0&&(s.fromBufferAttribute(N,B),b[k+U+4]=s.x,b[k+U+5]=s.y,b[k+U+6]=s.z,b[k+U+7]=0),m===!0&&(s.fromBufferAttribute(z,B),b[k+U+8]=s.x,b[k+U+9]=s.y,b[k+U+10]=s.z,b[k+U+11]=z.itemSize===4?s.w:1)}}c={count:d,texture:R,size:new Ft(A,w)},n.set(a,c),a.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:o}}function j0(i,t,e,n){let s=new WeakMap;function o(l){const u=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const c=l.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return d}function r(){s=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:r}}const Nl=new sn,Mc=new bl(1,1),Fl=new gl,Ol=new Fu,zl=new Sl,yc=[],Sc=[],wc=new Float32Array(16),bc=new Float32Array(9),Ec=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=yc[s];if(o===void 0&&(o=new Float32Array(s),yc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wo(i,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function ip(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Ec.set(n),i.uniformMatrix2fv(this.addr,!1,Ec),Qe(e,n)}}function sp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;bc.set(n),i.uniformMatrix3fv(this.addr,!1,bc),Qe(e,n)}}function op(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;wc.set(n),i.uniformMatrix4fv(this.addr,!1,wc),Qe(e,n)}}function rp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function up(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function pp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Mc.compareFunction=pl,o=Mc):o=Nl,e.setTexture2D(t||o,s)}function mp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ol,s)}function gp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zl,s)}function xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fl,s)}function _p(i){switch(i){case 5126:return Q0;case 35664:return tp;case 35665:return ep;case 35666:return np;case 35674:return ip;case 35675:return sp;case 35676:return op;case 5124:case 35670:return rp;case 35667:case 35671:return ap;case 35668:case 35672:return cp;case 35669:case 35673:return lp;case 5125:return up;case 36294:return hp;case 36295:return dp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return xp}}function vp(i,t){i.uniform1fv(this.addr,t)}function Mp(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function yp(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function Sp(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function wp(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bp(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ep(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tp(i,t){i.uniform1iv(this.addr,t)}function Ap(i,t){i.uniform2iv(this.addr,t)}function Cp(i,t){i.uniform3iv(this.addr,t)}function Rp(i,t){i.uniform4iv(this.addr,t)}function Pp(i,t){i.uniform1uiv(this.addr,t)}function Lp(i,t){i.uniform2uiv(this.addr,t)}function Dp(i,t){i.uniform3uiv(this.addr,t)}function Ip(i,t){i.uniform4uiv(this.addr,t)}function Up(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Nl,o[r])}function Np(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ol,o[r])}function Fp(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||zl,o[r])}function Op(i,t,e){const n=this.cache,s=t.length,o=wo(e,s);je(n,o)||(i.uniform1iv(this.addr,o),Qe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Fl,o[r])}function zp(i){switch(i){case 5126:return vp;case 35664:return Mp;case 35665:return yp;case 35666:return Sp;case 35674:return wp;case 35675:return bp;case 35676:return Ep;case 5124:case 35670:return Tp;case 35667:case 35671:return Ap;case 35668:case 35672:return Cp;case 35669:case 35673:return Rp;case 5125:return Pp;case 36294:return Lp;case 36295:return Dp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Op}}class Bp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_p(e.type)}}class Hp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zp(e.type)}}class Gp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function Tc(i,t){i.seq.push(t),i.map[t.id]=t}function kp(i,t,e){const n=i.name,s=n.length;for(rr.lastIndex=0;;){const o=rr.exec(n),r=rr.lastIndex;let a=o[1];const l=o[2]==="]",u=o[3];if(l&&(a=a|0),u===void 0||u==="["&&r+2===s){Tc(e,u===void 0?new Bp(a,i,t):new Hp(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Gp(a),Tc(e,d)),e=d}}}class mo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);kp(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ac(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vp=37297;let Wp=0;function Xp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Cc=new me;function Yp(i){Ee._getMatrix(Cc,Ee.workingColorSpace,i);const t=`mat3( ${Cc.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Xp(i.getShaderSource(t),r)}else return s}function qp(i,t){const e=Yp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $p(i,t){let e;switch(t){case lu:e="Linear";break;case uu:e="Reinhard";break;case hu:e="Cineon";break;case nl:e="ACESFilmic";break;case fu:e="AgX";break;case pu:e="Neutral";break;case du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ro=new W;function Zp(){Ee.getLuminanceCoefficients(ro);const i=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function Kp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ps(i){return i!==""}function Pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ea(i){return i.replace(Qp,em)}const tm=new Map;function em(i,t){let e=ge[t];if(e===void 0){const n=tm.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ea(e)}const nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(nm,im)}function im(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function om(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case qi:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function am(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case el:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case cu:t="ENVMAP_BLENDING_ADD";break}return t}function cm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=sm(e),u=om(e),h=rm(e),d=am(e),c=cm(e),f=Jp(e),g=Kp(o),x=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),p.length>0&&(p+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),p=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?ge.tonemapping_pars_fragment:"",e.toneMapping!==Qn?$p("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,qp("linearToOutputTexel",e.outputColorSpace),Zp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),r=ea(r),r=Pc(r,e),r=Lc(r,e),a=ea(a),a=Pc(a,e),a=Lc(a,e),r=Dc(r),a=Dc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===La?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===La?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+r,_=y+p+a,A=Ac(s,s.VERTEX_SHADER,M),w=Ac(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(A).trim(),z=s.getShaderInfoLog(w).trim();let k=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{const U=Rc(s,A,"vertex"),F=Rc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+U+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||z==="")&&(B=!1);B&&(E.diagnostics={runnable:k,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(A),s.deleteShader(w),R=new mo(s,x),S=jp(s,x)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Vp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wp++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}let um=0;class hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dm(t),e.set(t,n)),n}}class dm{constructor(t){this.id=um++,this.code=t,this.usedTimes=0}}function fm(i,t,e,n,s,o,r){const a=new da,l=new hm,u=new Set,h=[],d=s.logarithmicDepthBuffer,c=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function m(S,v,E,D,N){const z=D.fog,k=N.geometry,B=S.isMeshStandardMaterial?D.environment:null,U=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),F=U&&U.mapping===yo?U.image.height:null,J=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const Y=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,H=Y!==void 0?Y.length:0;let q=0;k.morphAttributes.position!==void 0&&(q=1),k.morphAttributes.normal!==void 0&&(q=2),k.morphAttributes.color!==void 0&&(q=3);let at,V,et,Q;if(J){const Kt=An[J];at=Kt.vertexShader,V=Kt.fragmentShader}else at=S.vertexShader,V=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);const it=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Mt=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,Ut=!!S.map,ot=!!S.matcap,$=!!U,P=!!S.aoMap,dt=!!S.lightMap,lt=!!S.bumpMap,gt=!!S.normalMap,vt=!!S.displacementMap,zt=!!S.emissiveMap,bt=!!S.metalnessMap,L=!!S.roughnessMap,T=S.anisotropy>0,j=S.clearcoat>0,ct=S.dispersion>0,pt=S.iridescence>0,ut=S.sheen>0,Nt=S.transmission>0,Et=T&&!!S.anisotropyMap,It=j&&!!S.clearcoatMap,Jt=j&&!!S.clearcoatNormalMap,xt=j&&!!S.clearcoatRoughnessMap,Ot=pt&&!!S.iridescenceMap,qt=pt&&!!S.iridescenceThicknessMap,Zt=ut&&!!S.sheenColorMap,Pt=ut&&!!S.sheenRoughnessMap,Qt=!!S.specularMap,Xt=!!S.specularColorMap,Vt=!!S.specularIntensityMap,G=Nt&&!!S.transmissionMap,yt=Nt&&!!S.thicknessMap,nt=!!S.gradientMap,rt=!!S.alphaMap,ht=S.alphaTest>0,Tt=!!S.alphaHash,Lt=!!S.extensions;let ne=Qn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ne=i.toneMapping);const re={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:V,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&N.instanceColor!==null,instancingMorph:Mt&&N.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ji,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:ot,envMap:$,envMapMode:$&&U.mapping,envMapCubeUVHeight:F,aoMap:P,lightMap:dt,bumpMap:lt,normalMap:gt,displacementMap:c&&vt,emissiveMap:zt,normalMapObjectSpace:gt&&S.normalMapType===_u,normalMapTangentSpace:gt&&S.normalMapType===fl,metalnessMap:bt,roughnessMap:L,anisotropy:T,anisotropyMap:Et,clearcoat:j,clearcoatMap:It,clearcoatNormalMap:Jt,clearcoatRoughnessMap:xt,dispersion:ct,iridescence:pt,iridescenceMap:Ot,iridescenceThicknessMap:qt,sheen:ut,sheenColorMap:Zt,sheenRoughnessMap:Pt,specularMap:Qt,specularColorMap:Xt,specularIntensityMap:Vt,transmission:Nt,transmissionMap:G,thicknessMap:yt,gradientMap:nt,opaque:S.transparent===!1&&S.blending===Gi&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:ht,alphaHash:Tt,combine:S.combine,mapUv:Ut&&x(S.map.channel),aoMapUv:P&&x(S.aoMap.channel),lightMapUv:dt&&x(S.lightMap.channel),bumpMapUv:lt&&x(S.bumpMap.channel),normalMapUv:gt&&x(S.normalMap.channel),displacementMapUv:vt&&x(S.displacementMap.channel),emissiveMapUv:zt&&x(S.emissiveMap.channel),metalnessMapUv:bt&&x(S.metalnessMap.channel),roughnessMapUv:L&&x(S.roughnessMap.channel),anisotropyMapUv:Et&&x(S.anisotropyMap.channel),clearcoatMapUv:It&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(S.sheenRoughnessMap.channel),specularMapUv:Qt&&x(S.specularMap.channel),specularColorMapUv:Xt&&x(S.specularColorMap.channel),specularIntensityMapUv:Vt&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:yt&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(gt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Ut||rt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&Ee.getTransfer(S.map.colorSpace)===Le,decodeVideoTextureEmissive:zt&&S.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(S.emissiveMap.colorSpace)===Le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===an,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return re.vertexUv1s=u.has(1),re.vertexUv2s=u.has(2),re.vertexUv3s=u.has(3),u.clear(),re}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)v.push(E),v.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(y(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function y(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const v=g[S.type];let E;if(v){const D=An[v];E=Zu.clone(D.uniforms)}else E=S.uniforms;return E}function A(S,v){let E;for(let D=0,N=h.length;D<N;D++){const z=h[D];if(z.cacheKey===v){E=z,++E.usedTimes;break}}return E===void 0&&(E=new lm(i,v,S,o),h.push(E)),E}function w(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:R}}function pm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,c,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:c,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=c,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,c,f,g,x,m){const p=r(d,c,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,c,f,g,x,m){const p=r(d,c,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function u(d,c){e.length>1&&e.sort(d||mm),n.length>1&&n.sort(c||Uc),s.length>1&&s.sort(c||Uc)}function h(){for(let d=t,c=i.length;d<c;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:u}}function gm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Nc,i.set(n,[r])):s>=o.length?(r=new Nc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function xm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new xe};break;case"SpotLight":e={position:new W,direction:new W,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function _m(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let vm=0;function Mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ym(i){const t=new xm,e=_m(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new W);const s=new W,o=new Pe,r=new Pe;function a(u){let h=0,d=0,c=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,M=0,_=0,A=0,w=0,b=0;u.sort(Mm);for(let S=0,v=u.length;S<v;S++){const E=u[S],D=E.color,N=E.intensity,z=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*N,d+=D.g*N,c+=D.b*N;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],N);b++}else if(E.isDirectionalLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const U=E.shadow,F=e.get(E);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=B,f++}else if(E.isSpotLight){const B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(D).multiplyScalar(N),B.distance=z,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;const U=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,U.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[x]=U.matrix,E.castShadow){const F=e.get(E);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=k,_++}x++}else if(E.isRectAreaLight){const B=t.get(E);B.color.copy(D).multiplyScalar(N),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=B,m++}else if(E.isPointLight){const B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const U=E.shadow,F=e.get(E);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=B,g++}else if(E.isHemisphereLight){const B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(N),B.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=c;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==A||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=A,R.numLightProbes=b,n.version=vm++)}function l(u,h){let d=0,c=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=u.length;p<y;p++){const M=u[p];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[c];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),c++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Fc(i){const t=new ym(i),e=[],n=[];function s(h){u.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Sm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Fc(i),t.set(s,[a])):o>=r.length?(a=new Fc(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bm=`uniform sampler2D shadow_pass;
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
}`;function Em(i,t,e){let n=new ma;const s=new Ft,o=new Ft,r=new De,a=new kh({depthPacking:xu}),l=new Vh,u={},h=e.maxTextureSize,d={[ei]:un,[un]:ei,[an]:an},c=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:wm,fragmentShader:bm}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Z(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let p=this.type;this.render=function(w,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(jn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=p!==zn&&this.type===zn,z=p===zn&&this.type!==zn;for(let k=0,B=w.length;k<B;k++){const U=w[k],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const J=F.getFrameExtents();if(s.multiply(J),o.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/J.x),s.x=o.x*J.x,F.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/J.y),s.y=o.y*J.y,F.mapSize.y=o.y)),F.map===null||N===!0||z===!0){const H=this.type!==zn?{minFilter:xn,magFilter:xn}:{};F.map!==null&&F.map.dispose(),F.map=new _i(s.x,s.y,H),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const Y=F.getViewportCount();for(let H=0;H<Y;H++){const q=F.getViewport(H);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),D.viewport(r),F.updateMatrices(U,H),n=F.getFrustum(),_(b,R,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===zn&&y(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,E)};function y(w,b){const R=t.update(x);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _i(s.x,s.y)),c.uniforms.shadow_pass.value=w.map.texture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,R,c,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,R,f,x,null)}function M(w,b,R,S){let v=null;const E=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)v=E;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const D=v.uuid,N=b.uuid;let z=u[D];z===void 0&&(z={},u[D]=z);let k=z[N];k===void 0&&(k=v.clone(),z[N]=k,b.addEventListener("dispose",A)),v=k}if(v.visible=b.visible,v.wireframe=b.wireframe,S===zn?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:d[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=i.properties.get(v);D.light=R}return v}function _(w,b,R,S,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const N=t.update(w),z=w.material;if(Array.isArray(z)){const k=N.groups;for(let B=0,U=k.length;B<U;B++){const F=k[B],J=z[F.materialIndex];if(J&&J.visible){const Y=M(w,J,S,v);w.onBeforeShadow(i,w,b,R,N,Y,F),i.renderBufferDirect(R,null,N,Y,w,F),w.onAfterShadow(i,w,b,R,N,Y,F)}}}else if(z.visible){const k=M(w,z,S,v);w.onBeforeShadow(i,w,b,R,N,k,null),i.renderBufferDirect(R,null,N,k,w,null),w.onAfterShadow(i,w,b,R,N,k,null)}}const D=w.children;for(let N=0,z=D.length;N<z;N++)_(D[N],b,R,S,v)}function A(w){w.target.removeEventListener("dispose",A);for(const R in u){const S=u[R],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const Tm={[pr]:mr,[gr]:vr,[xr]:Mr,[Xi]:_r,[mr]:pr,[vr]:gr,[Mr]:xr,[_r]:Xi};function Am(i,t){function e(){let G=!1;const yt=new De;let nt=null;const rt=new De(0,0,0,0);return{setMask:function(ht){nt!==ht&&!G&&(i.colorMask(ht,ht,ht,ht),nt=ht)},setLocked:function(ht){G=ht},setClear:function(ht,Tt,Lt,ne,re){re===!0&&(ht*=ne,Tt*=ne,Lt*=ne),yt.set(ht,Tt,Lt,ne),rt.equals(yt)===!1&&(i.clearColor(ht,Tt,Lt,ne),rt.copy(yt))},reset:function(){G=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let G=!1,yt=!1,nt=null,rt=null,ht=null;return{setReversed:function(Tt){if(yt!==Tt){const Lt=t.get("EXT_clip_control");yt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const ne=ht;ht=null,this.setClear(ne)}yt=Tt},getReversed:function(){return yt},setTest:function(Tt){Tt?it(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Tt){nt!==Tt&&!G&&(i.depthMask(Tt),nt=Tt)},setFunc:function(Tt){if(yt&&(Tt=Tm[Tt]),rt!==Tt){switch(Tt){case pr:i.depthFunc(i.NEVER);break;case mr:i.depthFunc(i.ALWAYS);break;case gr:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case xr:i.depthFunc(i.EQUAL);break;case _r:i.depthFunc(i.GEQUAL);break;case vr:i.depthFunc(i.GREATER);break;case Mr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Tt}},setLocked:function(Tt){G=Tt},setClear:function(Tt){ht!==Tt&&(yt&&(Tt=1-Tt),i.clearDepth(Tt),ht=Tt)},reset:function(){G=!1,nt=null,rt=null,ht=null,yt=!1}}}function s(){let G=!1,yt=null,nt=null,rt=null,ht=null,Tt=null,Lt=null,ne=null,re=null;return{setTest:function(Kt){G||(Kt?it(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Kt){yt!==Kt&&!G&&(i.stencilMask(Kt),yt=Kt)},setFunc:function(Kt,ce,Te){(nt!==Kt||rt!==ce||ht!==Te)&&(i.stencilFunc(Kt,ce,Te),nt=Kt,rt=ce,ht=Te)},setOp:function(Kt,ce,Te){(Tt!==Kt||Lt!==ce||ne!==Te)&&(i.stencilOp(Kt,ce,Te),Tt=Kt,Lt=ce,ne=Te)},setLocked:function(Kt){G=Kt},setClear:function(Kt){re!==Kt&&(i.clearStencil(Kt),re=Kt)},reset:function(){G=!1,yt=null,nt=null,rt=null,ht=null,Tt=null,Lt=null,ne=null,re=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,u=new WeakMap;let h={},d={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,A=null,w=null,b=new xe(0,0,0),R=0,S=!1,v=null,E=null,D=null,N=null,z=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,U=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=U>=2);let J=null,Y={};const H=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),at=new De().fromArray(H),V=new De().fromArray(q);function et(G,yt,nt,rt){const ht=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(G,Tt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<nt;Lt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(yt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return Tt}const Q={};Q[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),it(i.DEPTH_TEST),r.setFunc(Xi),lt(!1),gt(Ea),it(i.CULL_FACE),P(jn);function it(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ft(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Mt(G,yt){return d[G]!==yt?(i.bindFramebuffer(G,yt),d[G]=yt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function mt(G,yt){let nt=f,rt=!1;if(G){nt=c.get(yt),nt===void 0&&(nt=[],c.set(yt,nt));const ht=G.textures;if(nt.length!==ht.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Lt=ht.length;Tt<Lt;Tt++)nt[Tt]=i.COLOR_ATTACHMENT0+Tt;nt.length=ht.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function Ut(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const ot={[di]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[Xl]:i.FUNC_REVERSE_SUBTRACT};ot[Yl]=i.MIN,ot[ql]=i.MAX;const $={[$l]:i.ZERO,[Zl]:i.ONE,[Jl]:i.SRC_COLOR,[dr]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[tu]:i.DST_COLOR,[jl]:i.DST_ALPHA,[Kl]:i.ONE_MINUS_SRC_COLOR,[fr]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ou]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function P(G,yt,nt,rt,ht,Tt,Lt,ne,re,Kt){if(G===jn){x===!0&&(ft(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),G!==Vl){if(G!==m||Kt!==S){if((p!==di||_!==di)&&(i.blendEquation(i.FUNC_ADD),p=di,_=di),Kt)switch(G){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFunc(i.ONE,i.ONE);break;case Aa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ta:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Aa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ca:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,M=null,A=null,w=null,b.set(0,0,0),R=0,m=G,S=Kt}return}ht=ht||yt,Tt=Tt||nt,Lt=Lt||rt,(yt!==p||ht!==_)&&(i.blendEquationSeparate(ot[yt],ot[ht]),p=yt,_=ht),(nt!==y||rt!==M||Tt!==A||Lt!==w)&&(i.blendFuncSeparate($[nt],$[rt],$[Tt],$[Lt]),y=nt,M=rt,A=Tt,w=Lt),(ne.equals(b)===!1||re!==R)&&(i.blendColor(ne.r,ne.g,ne.b,re),b.copy(ne),R=re),m=G,S=!1}function dt(G,yt){G.side===an?ft(i.CULL_FACE):it(i.CULL_FACE);let nt=G.side===un;yt&&(nt=!nt),lt(nt),G.blending===Gi&&G.transparent===!1?P(jn):P(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);const rt=G.stencilWrite;a.setTest(rt),rt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(G){v!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),v=G)}function gt(G){G!==Gl?(it(i.CULL_FACE),G!==E&&(G===Ea?i.cullFace(i.BACK):G===kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),E=G}function vt(G){G!==D&&(B&&i.lineWidth(G),D=G)}function zt(G,yt,nt){G?(it(i.POLYGON_OFFSET_FILL),(N!==yt||z!==nt)&&(i.polygonOffset(yt,nt),N=yt,z=nt)):ft(i.POLYGON_OFFSET_FILL)}function bt(G){G?it(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function L(G){G===void 0&&(G=i.TEXTURE0+k-1),J!==G&&(i.activeTexture(G),J=G)}function T(G,yt,nt){nt===void 0&&(J===null?nt=i.TEXTURE0+k-1:nt=J);let rt=Y[nt];rt===void 0&&(rt={type:void 0,texture:void 0},Y[nt]=rt),(rt.type!==G||rt.texture!==yt)&&(J!==nt&&(i.activeTexture(nt),J=nt),i.bindTexture(G,yt||Q[G]),rt.type=G,rt.texture=yt)}function j(){const G=Y[J];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(G){at.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),at.copy(G))}function Pt(G){V.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),V.copy(G))}function Qt(G,yt){let nt=u.get(yt);nt===void 0&&(nt=new WeakMap,u.set(yt,nt));let rt=nt.get(G);rt===void 0&&(rt=i.getUniformBlockIndex(yt,G.name),nt.set(G,rt))}function Xt(G,yt){const rt=u.get(yt).get(G);l.get(yt)!==rt&&(i.uniformBlockBinding(yt,rt,G.__bindingPointIndex),l.set(yt,rt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,Y={},d={},c=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,A=null,w=null,b=new xe(0,0,0),R=0,S=!1,v=null,E=null,D=null,N=null,z=null,at.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:it,disable:ft,bindFramebuffer:Mt,drawBuffers:mt,useProgram:Ut,setBlending:P,setMaterial:dt,setFlipSided:lt,setCullFace:gt,setLineWidth:vt,setPolygonOffset:zt,setScissorTest:bt,activeTexture:L,bindTexture:T,unbindTexture:j,compressedTexImage2D:ct,compressedTexImage3D:pt,texImage2D:Ot,texImage3D:qt,updateUBOMapping:Qt,uniformBlockBinding:Xt,texStorage2D:Jt,texStorage3D:xt,texSubImage2D:ut,texSubImage3D:Nt,compressedTexSubImage2D:Et,compressedTexSubImage3D:It,scissor:Zt,viewport:Pt,reset:Vt}}function Cm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ft,h=new WeakMap;let d;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):vs("canvas")}function x(L,T,j){let ct=1;const pt=bt(L);if((pt.width>j||pt.height>j)&&(ct=j/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ut=Math.floor(ct*pt.width),Nt=Math.floor(ct*pt.height);d===void 0&&(d=g(ut,Nt));const Et=T?g(ut,Nt):d;return Et.width=ut,Et.height=Nt,Et.getContext("2d").drawImage(L,0,0,ut,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ut+"x"+Nt+")."),Et}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,T,j,ct,pt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut=T;if(T===i.RED&&(j===i.FLOAT&&(ut=i.R32F),j===i.HALF_FLOAT&&(ut=i.R16F),j===i.UNSIGNED_BYTE&&(ut=i.R8)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.R8UI),j===i.UNSIGNED_SHORT&&(ut=i.R16UI),j===i.UNSIGNED_INT&&(ut=i.R32UI),j===i.BYTE&&(ut=i.R8I),j===i.SHORT&&(ut=i.R16I),j===i.INT&&(ut=i.R32I)),T===i.RG&&(j===i.FLOAT&&(ut=i.RG32F),j===i.HALF_FLOAT&&(ut=i.RG16F),j===i.UNSIGNED_BYTE&&(ut=i.RG8)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.RG8UI),j===i.UNSIGNED_SHORT&&(ut=i.RG16UI),j===i.UNSIGNED_INT&&(ut=i.RG32UI),j===i.BYTE&&(ut=i.RG8I),j===i.SHORT&&(ut=i.RG16I),j===i.INT&&(ut=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),j===i.UNSIGNED_INT&&(ut=i.RGB32UI),j===i.BYTE&&(ut=i.RGB8I),j===i.SHORT&&(ut=i.RGB16I),j===i.INT&&(ut=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),j===i.UNSIGNED_INT&&(ut=i.RGBA32UI),j===i.BYTE&&(ut=i.RGBA8I),j===i.SHORT&&(ut=i.RGBA16I),j===i.INT&&(ut=i.RGBA32I)),T===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),T===i.RGBA){const Nt=pt?go:Ee.getTransfer(ct);j===i.FLOAT&&(ut=i.RGBA32F),j===i.HALF_FLOAT&&(ut=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ut=Nt===Le?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(L,T){let j;return L?T===null||T===xi||T===$i?j=i.DEPTH24_STENCIL8:T===Rn?j=i.DEPTH32F_STENCIL8:T===_s&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xi||T===$i?j=i.DEPTH_COMPONENT24:T===Rn?j=i.DEPTH_COMPONENT32F:T===_s&&(j=i.DEPTH_COMPONENT16),j}function A(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){const T=L.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&h.delete(T)}function b(L){const T=L.target;T.removeEventListener("dispose",b),v(T)}function R(L){const T=n.get(L);if(T.__webglInit===void 0)return;const j=L.source,ct=c.get(j);if(ct){const pt=ct[T.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&S(L),Object.keys(ct).length===0&&c.delete(j)}n.remove(L)}function S(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const j=L.source,ct=c.get(j);delete ct[T.__cacheKey],r.memory.textures--}function v(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let pt=0;pt<T.__webglFramebuffer[ct].length;pt++)i.deleteFramebuffer(T.__webglFramebuffer[ct][pt]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const j=L.textures;for(let ct=0,pt=j.length;ct<pt;ct++){const ut=n.get(j[ct]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),r.memory.textures--),n.remove(j[ct])}n.remove(L)}let E=0;function D(){E=0}function N(){const L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function z(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function k(L,T){const j=n.get(L);if(L.isVideoTexture&&vt(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){const ct=L.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(j,L,T);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function B(L,T){const j=n.get(L);if(L.version>0&&j.__version!==L.version){V(j,L,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function U(L,T){const j=n.get(L);if(L.version>0&&j.__version!==L.version){V(j,L,T);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function F(L,T){const j=n.get(L);if(L.version>0&&j.__version!==L.version){et(j,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}const J={[xs]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},Y={[xn]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},H={[vu]:i.NEVER,[Eu]:i.ALWAYS,[Mu]:i.LESS,[pl]:i.LEQUAL,[yu]:i.EQUAL,[bu]:i.GEQUAL,[Su]:i.GREATER,[wu]:i.NOTEQUAL};function q(L,T){if(T.type===Rn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===Eo||T.magFilter===Ps||T.magFilter===gi||T.minFilter===Cn||T.minFilter===Eo||T.minFilter===Ps||T.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,J[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,J[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,J[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Y[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Ps&&T.minFilter!==gi||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function at(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));const ct=T.source;let pt=c.get(ct);pt===void 0&&(pt={},c.set(ct,pt));const ut=z(T);if(ut!==L.__cacheKey){pt[ut]===void 0&&(pt[ut]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),pt[ut].usedTimes++;const Nt=pt[L.__cacheKey];Nt!==void 0&&(pt[L.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(T)),L.__cacheKey=ut,L.__webglTexture=pt[ut].texture}return j}function V(L,T,j){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);const pt=at(L,T),ut=T.source;e.bindTexture(ct,L.__webglTexture,i.TEXTURE0+j);const Nt=n.get(ut);if(ut.version!==Nt.__version||pt===!0){e.activeTexture(i.TEXTURE0+j);const Et=Ee.getPrimaries(Ee.workingColorSpace),It=T.colorSpace===Kn?null:Ee.getPrimaries(T.colorSpace),Jt=T.colorSpace===Kn||Et===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let xt=x(T.image,!1,s.maxTextureSize);xt=zt(T,xt);const Ot=o.convert(T.format,T.colorSpace),qt=o.convert(T.type);let Zt=M(T.internalFormat,Ot,qt,T.colorSpace,T.isVideoTexture);q(ct,T);let Pt;const Qt=T.mipmaps,Xt=T.isVideoTexture!==!0,Vt=Nt.__version===void 0||pt===!0,G=ut.dataReady,yt=A(T,xt);if(T.isDepthTexture)Zt=_(T.format===Zi,T.type),Vt&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Zt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Ot,qt,null));else if(T.isDataTexture)if(Qt.length>0){Xt&&Vt&&e.texStorage2D(i.TEXTURE_2D,yt,Zt,Qt[0].width,Qt[0].height);for(let nt=0,rt=Qt.length;nt<rt;nt++)Pt=Qt[nt],Xt?G&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Pt.width,Pt.height,Ot,qt,Pt.data):e.texImage2D(i.TEXTURE_2D,nt,Zt,Pt.width,Pt.height,0,Ot,qt,Pt.data);T.generateMipmaps=!1}else Xt?(Vt&&e.texStorage2D(i.TEXTURE_2D,yt,Zt,xt.width,xt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Ot,qt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,xt.width,xt.height,0,Ot,qt,xt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Zt,Qt[0].width,Qt[0].height,xt.depth);for(let nt=0,rt=Qt.length;nt<rt;nt++)if(Pt=Qt[nt],T.format!==En)if(Ot!==null)if(Xt){if(G)if(T.layerUpdates.size>0){const ht=dc(Pt.width,Pt.height,T.format,T.type);for(const Tt of T.layerUpdates){const Lt=Pt.data.subarray(Tt*ht/Pt.data.BYTES_PER_ELEMENT,(Tt+1)*ht/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Tt,Pt.width,Pt.height,1,Ot,Lt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Pt.width,Pt.height,xt.depth,Ot,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Zt,Pt.width,Pt.height,xt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Pt.width,Pt.height,xt.depth,Ot,qt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Zt,Pt.width,Pt.height,xt.depth,0,Ot,qt,Pt.data)}else{Xt&&Vt&&e.texStorage2D(i.TEXTURE_2D,yt,Zt,Qt[0].width,Qt[0].height);for(let nt=0,rt=Qt.length;nt<rt;nt++)Pt=Qt[nt],T.format!==En?Ot!==null?Xt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Pt.width,Pt.height,Ot,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?G&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Pt.width,Pt.height,Ot,qt,Pt.data):e.texImage2D(i.TEXTURE_2D,nt,Zt,Pt.width,Pt.height,0,Ot,qt,Pt.data)}else if(T.isDataArrayTexture)if(Xt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Zt,xt.width,xt.height,xt.depth),G)if(T.layerUpdates.size>0){const nt=dc(xt.width,xt.height,T.format,T.type);for(const rt of T.layerUpdates){const ht=xt.data.subarray(rt*nt/xt.data.BYTES_PER_ELEMENT,(rt+1)*nt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,xt.width,xt.height,1,Ot,qt,ht)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ot,qt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,xt.width,xt.height,xt.depth,0,Ot,qt,xt.data);else if(T.isData3DTexture)Xt?(Vt&&e.texStorage3D(i.TEXTURE_3D,yt,Zt,xt.width,xt.height,xt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ot,qt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,xt.width,xt.height,xt.depth,0,Ot,qt,xt.data);else if(T.isFramebufferTexture){if(Vt)if(Xt)e.texStorage2D(i.TEXTURE_2D,yt,Zt,xt.width,xt.height);else{let nt=xt.width,rt=xt.height;for(let ht=0;ht<yt;ht++)e.texImage2D(i.TEXTURE_2D,ht,Zt,nt,rt,0,Ot,qt,null),nt>>=1,rt>>=1}}else if(Qt.length>0){if(Xt&&Vt){const nt=bt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Zt,nt.width,nt.height)}for(let nt=0,rt=Qt.length;nt<rt;nt++)Pt=Qt[nt],Xt?G&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ot,qt,Pt):e.texImage2D(i.TEXTURE_2D,nt,Zt,Ot,qt,Pt);T.generateMipmaps=!1}else if(Xt){if(Vt){const nt=bt(xt);e.texStorage2D(i.TEXTURE_2D,yt,Zt,nt.width,nt.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,qt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Ot,qt,xt);m(T)&&p(ct),Nt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function et(L,T,j){if(T.image.length!==6)return;const ct=at(L,T),pt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);const ut=n.get(pt);if(pt.version!==ut.__version||ct===!0){e.activeTexture(i.TEXTURE0+j);const Nt=Ee.getPrimaries(Ee.workingColorSpace),Et=T.colorSpace===Kn?null:Ee.getPrimaries(T.colorSpace),It=T.colorSpace===Kn||Nt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Jt=T.isCompressedTexture||T.image[0].isCompressedTexture,xt=T.image[0]&&T.image[0].isDataTexture,Ot=[];for(let rt=0;rt<6;rt++)!Jt&&!xt?Ot[rt]=x(T.image[rt],!0,s.maxCubemapSize):Ot[rt]=xt?T.image[rt].image:T.image[rt],Ot[rt]=zt(T,Ot[rt]);const qt=Ot[0],Zt=o.convert(T.format,T.colorSpace),Pt=o.convert(T.type),Qt=M(T.internalFormat,Zt,Pt,T.colorSpace),Xt=T.isVideoTexture!==!0,Vt=ut.__version===void 0||ct===!0,G=pt.dataReady;let yt=A(T,qt);q(i.TEXTURE_CUBE_MAP,T);let nt;if(Jt){Xt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Qt,qt.width,qt.height);for(let rt=0;rt<6;rt++){nt=Ot[rt].mipmaps;for(let ht=0;ht<nt.length;ht++){const Tt=nt[ht];T.format!==En?Zt!==null?Xt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht,0,0,Tt.width,Tt.height,Zt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht,Qt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht,0,0,Tt.width,Tt.height,Zt,Pt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht,Qt,Tt.width,Tt.height,0,Zt,Pt,Tt.data)}}}else{if(nt=T.mipmaps,Xt&&Vt){nt.length>0&&yt++;const rt=bt(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(xt){Xt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ot[rt].width,Ot[rt].height,Zt,Pt,Ot[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Qt,Ot[rt].width,Ot[rt].height,0,Zt,Pt,Ot[rt].data);for(let ht=0;ht<nt.length;ht++){const Lt=nt[ht].image[rt].image;Xt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht+1,0,0,Lt.width,Lt.height,Zt,Pt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht+1,Qt,Lt.width,Lt.height,0,Zt,Pt,Lt.data)}}else{Xt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Zt,Pt,Ot[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Qt,Zt,Pt,Ot[rt]);for(let ht=0;ht<nt.length;ht++){const Tt=nt[ht];Xt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht+1,0,0,Zt,Pt,Tt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht+1,Qt,Zt,Pt,Tt.image[rt])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),ut.__version=pt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Q(L,T,j,ct,pt,ut){const Nt=o.convert(j.format,j.colorSpace),Et=o.convert(j.type),It=M(j.internalFormat,Nt,Et,j.colorSpace),Jt=n.get(T),xt=n.get(j);if(xt.__renderTarget=T,!Jt.__hasExternalTextures){const Ot=Math.max(1,T.width>>ut),qt=Math.max(1,T.height>>ut);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ut,It,Ot,qt,T.depth,0,Nt,Et,null):e.texImage2D(pt,ut,It,Ot,qt,0,Nt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,pt,xt.__webglTexture,0,lt(T)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,pt,xt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const ct=T.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,ut=_(T.stencilBuffer,pt),Nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=lt(T);gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ut,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,L)}else{const ct=T.textures;for(let pt=0;pt<ct.length;pt++){const ut=ct[pt],Nt=o.convert(ut.format,ut.colorSpace),Et=o.convert(ut.type),It=M(ut.internalFormat,Nt,Et,ut.colorSpace),Jt=lt(T);j&&gt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,It,T.width,T.height):gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,It,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,It,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(T.depthTexture);ct.__renderTarget=T,(!ct.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const pt=ct.__webglTexture,ut=lt(T);if(T.depthTexture.format===ki)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(T.depthTexture.format===Zi)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function Mt(L){const T=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ct=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){const pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),T.__depthDisposeCallback=pt}T.__boundDepthTexture=ct}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");ft(T.__webglFramebuffer,L)}else if(j){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),it(T.__webglDepthbuffer[ct],L,!1);else{const pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),it(T.__webglDepthbuffer,L,!1);else{const ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(L,T,j){const ct=n.get(L);T!==void 0&&Q(ct.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Mt(L)}function Ut(L){const T=L.texture,j=n.get(L),ct=n.get(T);L.addEventListener("dispose",b);const pt=L.textures,ut=L.isWebGLCubeRenderTarget===!0,Nt=pt.length>1;if(Nt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,r.memory.textures++),ut){j.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Et]=[];for(let It=0;It<T.mipmaps.length;It++)j.__webglFramebuffer[Et][It]=i.createFramebuffer()}else j.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Et=0;Et<T.mipmaps.length;Et++)j.__webglFramebuffer[Et]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Et=0,It=pt.length;Et<It;Et++){const Jt=n.get(pt[Et]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&gt(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Et=0;Et<pt.length;Et++){const It=pt[Et];j.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Et]);const Jt=o.convert(It.format,It.colorSpace),xt=o.convert(It.type),Ot=M(It.internalFormat,Jt,xt,It.colorSpace,L.isXRRenderTarget===!0),qt=lt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Ot,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,j.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),it(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),q(i.TEXTURE_CUBE_MAP,T);for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)Q(j.__webglFramebuffer[Et][It],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,It);else Q(j.__webglFramebuffer[Et],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Et=0,It=pt.length;Et<It;Et++){const Jt=pt[Et],xt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),q(i.TEXTURE_2D,Jt),Q(j.__webglFramebuffer,L,Jt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ct.__webglTexture),q(Et,T),T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)Q(j.__webglFramebuffer[It],L,T,i.COLOR_ATTACHMENT0,Et,It);else Q(j.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,Et,0);m(T)&&p(Et),e.unbindTexture()}L.depthBuffer&&Mt(L)}function ot(L){const T=L.textures;for(let j=0,ct=T.length;j<ct;j++){const pt=T[j];if(m(pt)){const ut=y(L),Nt=n.get(pt).__webglTexture;e.bindTexture(ut,Nt),p(ut),e.unbindTexture()}}}const $=[],P=[];function dt(L){if(L.samples>0){if(gt(L)===!1){const T=L.textures,j=L.width,ct=L.height;let pt=i.COLOR_BUFFER_BIT;const ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(L),Et=T.length>1;if(Et)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const Jt=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,j,ct,0,0,j,ct,pt,i.NEAREST),l===!0&&($.length=0,P.length=0,$.push(i.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&($.push(ut),P.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[It]);const Jt=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function lt(L){return Math.min(s.maxSamples,L.samples)}function gt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(L){const T=r.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function zt(L,T){const j=L.colorSpace,ct=L.format,pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Ji&&j!==Kn&&(Ee.getTransfer(j)===Le?(ct!==En||pt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function bt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=mt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=gt}function Rm(i,t){function e(n,s=Kn){let o;const r=Ee.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sl)return i.BYTE;if(n===ol)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===ia)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===al)return i.ALPHA;if(n===cl)return i.RGB;if(n===En)return i.RGBA;if(n===ll)return i.LUMINANCE;if(n===ul)return i.LUMINANCE_ALPHA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===hl)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===co||n===lo||n===uo||n===ho)if(r===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===co)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===co)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===br||n===Er||n===Tr||n===Ar)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===br)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Er)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ar)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cr||n===Rr||n===Pr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Cr||n===Rr)return r===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Pr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lr||n===Dr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or||n===zr||n===Br||n===Hr||n===Gr||n===kr||n===Vr||n===Wr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Lr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ir)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ur)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Or)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Br)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wr)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===Xr||n===Yr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===fo)return r===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===qr||n===$r||n===Zr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===fo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===qr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`;class Dm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new sn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:Pm,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Im extends ji{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,u=null,h=null,d=null,c=null,f=null,g=null;const x=new Dm,m=e.getContextAttributes();let p=null,y=null;const M=[],_=[],A=new Ft;let w=null;const b=new gn;b.viewport=new De;const R=new gn;R.viewport=new De;const S=[b,R],v=new jh;let E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let et=M[V];return et===void 0&&(et=new Yo,M[V]=et),et.getTargetRaySpace()},this.getControllerGrip=function(V){let et=M[V];return et===void 0&&(et=new Yo,M[V]=et),et.getGripSpace()},this.getHand=function(V){let et=M[V];return et===void 0&&(et=new Yo,M[V]=et),et.getHandSpace()};function N(V){const et=_.indexOf(V.inputSource);if(et===-1)return;const Q=M[et];Q!==void 0&&(Q.update(V.inputSource,V.frame,u||r),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let V=0;V<M.length;V++){const et=_[V];et!==null&&(_[V]=null,M[V].disconnect(et))}E=null,D=null,x.reset(),t.setRenderTarget(p),f=null,c=null,d=null,s=null,y=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,it=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?Zi:ki,it=m.stencil?$i:xi);const Mt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:o};d=new XRWebGLBinding(s,e),c=d.createProjectionLayer(Mt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new _i(c.textureWidth,c.textureHeight,{format:En,type:Gn,depthTexture:new bl(c.textureWidth,c.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _i(f.framebufferWidth,f.framebufferHeight,{format:En,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(V){for(let et=0;et<V.removed.length;et++){const Q=V.removed[et],it=_.indexOf(Q);it>=0&&(_[it]=null,M[it].disconnect(Q))}for(let et=0;et<V.added.length;et++){const Q=V.added[et];let it=_.indexOf(Q);if(it===-1){for(let Mt=0;Mt<M.length;Mt++)if(Mt>=_.length){_.push(Q),it=Mt;break}else if(_[Mt]===null){_[Mt]=Q,it=Mt;break}if(it===-1)break}const ft=M[it];ft&&ft.connect(Q)}}const B=new W,U=new W;function F(V,et,Q){B.setFromMatrixPosition(et.matrixWorld),U.setFromMatrixPosition(Q.matrixWorld);const it=B.distanceTo(U),ft=et.projectionMatrix.elements,Mt=Q.projectionMatrix.elements,mt=ft[14]/(ft[10]-1),Ut=ft[14]/(ft[10]+1),ot=(ft[9]+1)/ft[5],$=(ft[9]-1)/ft[5],P=(ft[8]-1)/ft[0],dt=(Mt[8]+1)/Mt[0],lt=mt*P,gt=mt*dt,vt=it/(-P+dt),zt=vt*-P;if(et.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(zt),V.translateZ(vt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ft[10]===-1)V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const bt=mt+vt,L=Ut+vt,T=lt-zt,j=gt+(it-zt),ct=ot*Ut/L*bt,pt=$*Ut/L*bt;V.projectionMatrix.makePerspective(T,j,ct,pt,bt,L),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function J(V,et){et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let et=V.near,Q=V.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),v.near=R.near=b.near=et,v.far=R.far=b.far=Q,(E!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,D=v.far),b.layers.mask=V.layers.mask|2,R.layers.mask=V.layers.mask|4,v.layers.mask=b.layers.mask|R.layers.mask;const it=V.parent,ft=v.cameras;J(v,it);for(let Mt=0;Mt<ft.length;Mt++)J(ft[Mt],it);ft.length===2?F(v,b,R):v.projectionMatrix.copy(b.projectionMatrix),Y(V,v,it)};function Y(V,et,Q){Q===null?V.matrix.copy(et.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Jr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(V){l=V,c!==null&&(c.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let H=null;function q(V,et){if(h=et.getViewerPose(u||r),g=et,h!==null){const Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let it=!1;Q.length!==v.cameras.length&&(v.cameras.length=0,it=!0);for(let mt=0;mt<Q.length;mt++){const Ut=Q[mt];let ot=null;if(f!==null)ot=f.getViewport(Ut);else{const P=d.getViewSubImage(c,Ut);ot=P.viewport,mt===0&&(t.setRenderTargetTextures(y,P.colorTexture,c.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(y))}let $=S[mt];$===void 0&&($=new gn,$.layers.enable(mt),$.viewport=new De,S[mt]=$),$.matrix.fromArray(Ut.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Ut.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ot.x,ot.y,ot.width,ot.height),mt===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),it===!0&&v.cameras.push($)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const mt=d.getDepthInformation(Q[0]);mt&&mt.isValid&&mt.texture&&x.init(t,mt,s.renderState)}}for(let Q=0;Q<M.length;Q++){const it=_[Q],ft=M[Q];it!==null&&ft!==void 0&&ft.update(it,et,u||r)}H&&H(V,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const at=new Ul;at.setAnimationLoop(q),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}}const ci=new Ln,Um=new Pe;function Nm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ml(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,ci.copy(_),ci.x*=-1,ci.y*=-1,ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Um.makeRotationFromEuler(ci)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fm(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const _=M.program;n.uniformBlockBinding(y,_)}function u(y,M){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(y,A);const w=t.render.frame;o[y.id]!==w&&(c(y),o[y.id]=w)}function h(y){const M=d();y.__bindingPointIndex=M;const _=i.createBuffer(),A=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(y){const M=s[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,b=_.length;w<b;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,v=R.length;S<v;S++){const E=R[S];if(f(E,w,S,A)===!0){const D=E.__offset,N=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let k=0;k<N.length;k++){const B=N[k],U=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+z,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,z),z+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,_,A){const w=y.value,b=M+"_"+_;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{const R=A[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[b]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const M=y.uniforms;let _=0;const A=16;for(let b=0,R=M.length;b<R;b++){const S=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,E=S.length;v<E;v++){const D=S[v],N=Array.isArray(D.value)?D.value:[D.value];for(let z=0,k=N.length;z<k;z++){const B=N[z],U=x(B),F=_%A,J=F%U.boundary,Y=F+J;_+=J,Y!==0&&A-Y<U.storage&&(_+=A-Y),D.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=U.storage}}}const w=_%A;return w>0&&(_+=A-w),y.__size=_,y.__cache={},this}function x(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:u,dispose:p}}class Om{constructor(t={}){const{canvas:e=Au(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Qn,this.toneMappingExposure=1;const _=this;let A=!1,w=0,b=0,R=null,S=-1,v=null;const E=new De,D=new De;let N=null;const z=new xe(0);let k=0,B=e.width,U=e.height,F=1,J=null,Y=null;const H=new De(0,0,B,U),q=new De(0,0,B,U);let at=!1;const V=new ma;let et=!1,Q=!1;this.transmissionResolutionScale=1;const it=new Pe,ft=new Pe,Mt=new W,mt=new De,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function $(){return R===null?F:1}let P=n;function dt(C,X){return e.getContext(C,X)}try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${na}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){const X="webgl2";if(P=dt(X,C),P===null)throw dt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let lt,gt,vt,zt,bt,L,T,j,ct,pt,ut,Nt,Et,It,Jt,xt,Ot,qt,Zt,Pt,Qt,Xt,Vt,G;function yt(){lt=new q0(P),lt.init(),Xt=new Rm(P,lt),gt=new H0(P,lt,t,Xt),vt=new Am(P,lt),gt.reverseDepthBuffer&&c&&vt.buffers.depth.setReversed(!0),zt=new J0(P),bt=new pm,L=new Cm(P,lt,vt,bt,gt,Xt,zt),T=new k0(_),j=new Y0(_),ct=new ed(P),Vt=new z0(P,ct),pt=new $0(P,ct,zt,Vt),ut=new j0(P,pt,ct,zt),Zt=new K0(P,gt,L),xt=new G0(bt),Nt=new fm(_,T,j,lt,gt,Vt,xt),Et=new Nm(_,bt),It=new gm,Jt=new Sm(lt),qt=new O0(_,T,j,vt,ut,f,l),Ot=new Em(_,ut,gt),G=new Fm(P,zt,gt,vt),Pt=new B0(P,lt,zt),Qt=new Z0(P,lt,zt),zt.programs=Nt.programs,_.capabilities=gt,_.extensions=lt,_.properties=bt,_.renderLists=It,_.shadowMap=Ot,_.state=vt,_.info=zt}yt();const nt=new Im(_,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const C=lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(B,U,!1))},this.getSize=function(C){return C.set(B,U)},this.setSize=function(C,X,K=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,U=X,e.width=Math.floor(C*F),e.height=Math.floor(X*F),K===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(B*F,U*F).floor()},this.setDrawingBufferSize=function(C,X,K){B=C,U=X,F=K,e.width=Math.floor(C*K),e.height=Math.floor(X*K),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,X,K,tt){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,X,K,tt),vt.viewport(E.copy(H).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(q)},this.setScissor=function(C,X,K,tt){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,X,K,tt),vt.scissor(D.copy(q).multiplyScalar(F).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(C){vt.setScissorTest(at=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,K=!0){let tt=0;if(C){let I=!1;if(R!==null){const st=R.texture.format;I=st===la||st===ca||st===aa}if(I){const st=R.texture.type,_t=st===Gn||st===xi||st===_s||st===$i||st===sa||st===oa,St=qt.getClearColor(),wt=qt.getClearAlpha(),Bt=St.r,Dt=St.g,At=St.b;_t?(g[0]=Bt,g[1]=Dt,g[2]=At,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Bt,x[1]=Dt,x[2]=At,x[3]=wt,P.clearBufferiv(P.COLOR,0,x))}else tt|=P.COLOR_BUFFER_BIT}X&&(tt|=P.DEPTH_BUFFER_BIT),K&&(tt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),qt.dispose(),It.dispose(),Jt.dispose(),bt.dispose(),T.dispose(),j.dispose(),ut.dispose(),Vt.dispose(),G.dispose(),Nt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Fe),nt.removeEventListener("sessionend",be),Ce.stop()};function rt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=zt.autoReset,X=Ot.enabled,K=Ot.autoUpdate,tt=Ot.needsUpdate,I=Ot.type;yt(),zt.autoReset=C,Ot.enabled=X,Ot.autoUpdate=K,Ot.needsUpdate=tt,Ot.type=I}function Tt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){const X=C.target;X.removeEventListener("dispose",Lt),ne(X)}function ne(C){re(C),bt.remove(C)}function re(C){const X=bt.get(C).programs;X!==void 0&&(X.forEach(function(K){Nt.releaseProgram(K)}),C.isShaderMaterial&&Nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,K,tt,I,st){X===null&&(X=Ut);const _t=I.isMesh&&I.matrixWorld.determinant()<0,St=Ct(C,X,K,tt,I);vt.setMaterial(tt,_t);let wt=K.index,Bt=1;if(tt.wireframe===!0){if(wt=pt.getWireframeAttribute(K),wt===void 0)return;Bt=2}const Dt=K.drawRange,At=K.attributes.position;let Ht=Dt.start*Bt,jt=(Dt.start+Dt.count)*Bt;st!==null&&(Ht=Math.max(Ht,st.start*Bt),jt=Math.min(jt,(st.start+st.count)*Bt)),wt!==null?(Ht=Math.max(Ht,0),jt=Math.min(jt,wt.count)):At!=null&&(Ht=Math.max(Ht,0),jt=Math.min(jt,At.count));const ie=jt-Ht;if(ie<0||ie===1/0)return;Vt.setup(I,tt,St,K,wt);let ae,te=Pt;if(wt!==null&&(ae=ct.get(wt),te=Qt,te.setIndex(ae)),I.isMesh)tt.wireframe===!0?(vt.setLineWidth(tt.wireframeLinewidth*$()),te.setMode(P.LINES)):te.setMode(P.TRIANGLES);else if(I.isLine){let kt=tt.linewidth;kt===void 0&&(kt=1),vt.setLineWidth(kt*$()),I.isLineSegments?te.setMode(P.LINES):I.isLineLoop?te.setMode(P.LINE_LOOP):te.setMode(P.LINE_STRIP)}else I.isPoints?te.setMode(P.POINTS):I.isSprite&&te.setMode(P.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))te.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const kt=I._multiDrawStarts,Se=I._multiDrawCounts,he=I._multiDrawCount,Ue=wt?ct.get(wt).bytesPerElement:1,fn=bt.get(tt).currentProgram.getUniforms();for(let Ve=0;Ve<he;Ve++)fn.setValue(P,"_gl_DrawID",Ve),te.render(kt[Ve]/Ue,Se[Ve])}else if(I.isInstancedMesh)te.renderInstances(Ht,ie,I.count);else if(K.isInstancedBufferGeometry){const kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Se=Math.min(K.instanceCount,kt);te.renderInstances(Ht,ie,Se)}else te.render(Ht,ie)};function Kt(C,X,K){C.transparent===!0&&C.side===an&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,Wt(C,X,K),C.side=ei,C.needsUpdate=!0,Wt(C,X,K),C.side=an):Wt(C,X,K)}this.compile=function(C,X,K=null){K===null&&(K=C),p=Jt.get(K),p.init(X),M.push(p),K.traverseVisible(function(I){I.isLight&&I.layers.test(X.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),C!==K&&C.traverseVisible(function(I){I.isLight&&I.layers.test(X.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();const tt=new Set;return C.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const st=I.material;if(st)if(Array.isArray(st))for(let _t=0;_t<st.length;_t++){const St=st[_t];Kt(St,K,I),tt.add(St)}else Kt(st,K,I),tt.add(st)}),p=M.pop(),tt},this.compileAsync=function(C,X,K=null){const tt=this.compile(C,X,K);return new Promise(I=>{function st(){if(tt.forEach(function(_t){bt.get(_t).currentProgram.isReady()&&tt.delete(_t)}),tt.size===0){I(C);return}setTimeout(st,10)}lt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ce=null;function Te(C){ce&&ce(C)}function Fe(){Ce.stop()}function be(){Ce.start()}const Ce=new Ul;Ce.setAnimationLoop(Te),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(C){ce=C,nt.setAnimationLoop(C),C===null?Ce.stop():Ce.start()},nt.addEventListener("sessionstart",Fe),nt.addEventListener("sessionend",be),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(X),X=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,X,R),p=Jt.get(C,M.length),p.init(X),M.push(p),ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V.setFromProjectionMatrix(ft),Q=this.localClippingEnabled,et=xt.init(this.clippingPlanes,Q),m=It.get(C,y.length),m.init(),y.push(m),nt.enabled===!0&&nt.isPresenting===!0){const st=_.xr.getDepthSensingMesh();st!==null&&Ge(st,X,-1/0,_.sortObjects)}Ge(C,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,Y),ot=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ot&&qt.addToRenderList(m,C),this.info.render.frame++,et===!0&&xt.beginShadows();const K=p.state.shadowsArray;Ot.render(K,C,X),et===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,I=m.transmissive;if(p.setupLights(),X.isArrayCamera){const st=X.cameras;if(I.length>0)for(let _t=0,St=st.length;_t<St;_t++){const wt=st[_t];Ye(tt,I,C,wt)}ot&&qt.render(C);for(let _t=0,St=st.length;_t<St;_t++){const wt=st[_t];Xe(m,C,wt,wt.viewport)}}else I.length>0&&Ye(tt,I,C,X),ot&&qt.render(C),Xe(m,C,X);R!==null&&b===0&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,X),Vt.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&xt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ge(C,X,K,tt){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||V.intersectsSprite(C)){tt&&mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ft);const _t=ut.update(C),St=C.material;St.visible&&m.push(C,_t,St,K,mt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||V.intersectsObject(C))){const _t=ut.update(C),St=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),mt.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),mt.copy(_t.boundingSphere.center)),mt.applyMatrix4(C.matrixWorld).applyMatrix4(ft)),Array.isArray(St)){const wt=_t.groups;for(let Bt=0,Dt=wt.length;Bt<Dt;Bt++){const At=wt[Bt],Ht=St[At.materialIndex];Ht&&Ht.visible&&m.push(C,_t,Ht,K,mt.z,At)}}else St.visible&&m.push(C,_t,St,K,mt.z,null)}}const st=C.children;for(let _t=0,St=st.length;_t<St;_t++)Ge(st[_t],X,K,tt)}function Xe(C,X,K,tt){const I=C.opaque,st=C.transmissive,_t=C.transparent;p.setupLightsView(K),et===!0&&xt.setGlobalState(_.clippingPlanes,K),tt&&vt.viewport(E.copy(tt)),I.length>0&&ke(I,X,K),st.length>0&&ke(st,X,K),_t.length>0&&ke(_t,X,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ye(C,X,K,tt){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new _i(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?As:Gn,minFilter:gi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const st=p.state.transmissionRenderTarget[tt.id],_t=tt.viewport||E;st.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const St=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(z),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),ot&&qt.render(K);const wt=_.toneMapping;_.toneMapping=Qn;const Bt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),et===!0&&xt.setGlobalState(_.clippingPlanes,tt),ke(C,K,tt),L.updateMultisampleRenderTarget(st),L.updateRenderTargetMipmap(st),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let At=0,Ht=X.length;At<Ht;At++){const jt=X[At],ie=jt.object,ae=jt.geometry,te=jt.material,kt=jt.group;if(te.side===an&&ie.layers.test(tt.layers)){const Se=te.side;te.side=un,te.needsUpdate=!0,ze(ie,K,tt,ae,te,kt),te.side=Se,te.needsUpdate=!0,Dt=!0}}Dt===!0&&(L.updateMultisampleRenderTarget(st),L.updateRenderTargetMipmap(st))}_.setRenderTarget(St),_.setClearColor(z,k),Bt!==void 0&&(tt.viewport=Bt),_.toneMapping=wt}function ke(C,X,K){const tt=X.isScene===!0?X.overrideMaterial:null;for(let I=0,st=C.length;I<st;I++){const _t=C[I],St=_t.object,wt=_t.geometry,Bt=tt===null?_t.material:tt,Dt=_t.group;St.layers.test(K.layers)&&ze(St,X,K,wt,Bt,Dt)}}function ze(C,X,K,tt,I,st){C.onBeforeRender(_,X,K,tt,I,st),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),I.onBeforeRender(_,X,K,tt,C,st),I.transparent===!0&&I.side===an&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,_.renderBufferDirect(K,X,tt,I,C,st),I.side=ei,I.needsUpdate=!0,_.renderBufferDirect(K,X,tt,I,C,st),I.side=an):_.renderBufferDirect(K,X,tt,I,C,st),C.onAfterRender(_,X,K,tt,I,st)}function Wt(C,X,K){X.isScene!==!0&&(X=Ut);const tt=bt.get(C),I=p.state.lights,st=p.state.shadowsArray,_t=I.state.version,St=Nt.getParameters(C,I.state,st,X,K),wt=Nt.getProgramCacheKey(St);let Bt=tt.programs;tt.environment=C.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(C.isMeshStandardMaterial?j:T).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Bt===void 0&&(C.addEventListener("dispose",Lt),Bt=new Map,tt.programs=Bt);let Dt=Bt.get(wt);if(Dt!==void 0){if(tt.currentProgram===Dt&&tt.lightsStateVersion===_t)return ye(C,St),Dt}else St.uniforms=Nt.getUniforms(C),C.onBeforeCompile(St,_),Dt=Nt.acquireProgram(St,wt),Bt.set(wt,Dt),tt.uniforms=St.uniforms;const At=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(At.clippingPlanes=xt.uniform),ye(C,St),tt.needsLights=Yt(C),tt.lightsStateVersion=_t,tt.needsLights&&(At.ambientLightColor.value=I.state.ambient,At.lightProbe.value=I.state.probe,At.directionalLights.value=I.state.directional,At.directionalLightShadows.value=I.state.directionalShadow,At.spotLights.value=I.state.spot,At.spotLightShadows.value=I.state.spotShadow,At.rectAreaLights.value=I.state.rectArea,At.ltc_1.value=I.state.rectAreaLTC1,At.ltc_2.value=I.state.rectAreaLTC2,At.pointLights.value=I.state.point,At.pointLightShadows.value=I.state.pointShadow,At.hemisphereLights.value=I.state.hemi,At.directionalShadowMap.value=I.state.directionalShadowMap,At.directionalShadowMatrix.value=I.state.directionalShadowMatrix,At.spotShadowMap.value=I.state.spotShadowMap,At.spotLightMatrix.value=I.state.spotLightMatrix,At.spotLightMap.value=I.state.spotLightMap,At.pointShadowMap.value=I.state.pointShadowMap,At.pointShadowMatrix.value=I.state.pointShadowMatrix),tt.currentProgram=Dt,tt.uniformsList=null,Dt}function ue(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=mo.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function ye(C,X){const K=bt.get(C);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function Ct(C,X,K,tt,I){X.isScene!==!0&&(X=Ut),L.resetTextureUnits();const st=X.fog,_t=tt.isMeshStandardMaterial?X.environment:null,St=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ji,wt=(tt.isMeshStandardMaterial?j:T).get(tt.envMap||_t),Bt=tt.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Dt=!!K.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),At=!!K.morphAttributes.position,Ht=!!K.morphAttributes.normal,jt=!!K.morphAttributes.color;let ie=Qn;tt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ie=_.toneMapping);const ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,te=ae!==void 0?ae.length:0,kt=bt.get(tt),Se=p.state.lights;if(et===!0&&(Q===!0||C!==v)){const We=C===v&&tt.id===S;xt.setState(tt,C,We)}let he=!1;tt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Se.state.version||kt.outputColorSpace!==St||I.isBatchedMesh&&kt.batching===!1||!I.isBatchedMesh&&kt.batching===!0||I.isBatchedMesh&&kt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&kt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&kt.instancing===!1||!I.isInstancedMesh&&kt.instancing===!0||I.isSkinnedMesh&&kt.skinning===!1||!I.isSkinnedMesh&&kt.skinning===!0||I.isInstancedMesh&&kt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&kt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&kt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&kt.instancingMorph===!1&&I.morphTexture!==null||kt.envMap!==wt||tt.fog===!0&&kt.fog!==st||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==xt.numPlanes||kt.numIntersection!==xt.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==Dt||kt.morphTargets!==At||kt.morphNormals!==Ht||kt.morphColors!==jt||kt.toneMapping!==ie||kt.morphTargetsCount!==te)&&(he=!0):(he=!0,kt.__version=tt.version);let Ue=kt.currentProgram;he===!0&&(Ue=Wt(tt,X,I));let fn=!1,Ve=!1,cn=!1;const Ae=Ue.getUniforms(),Oe=kt.uniforms;if(vt.useProgram(Ue.program)&&(fn=!0,Ve=!0,cn=!0),tt.id!==S&&(S=tt.id,Ve=!0),fn||v!==C){vt.buffers.depth.getReversed()?(it.copy(C.projectionMatrix),Ru(it),Pu(it),Ae.setValue(P,"projectionMatrix",it)):Ae.setValue(P,"projectionMatrix",C.projectionMatrix),Ae.setValue(P,"viewMatrix",C.matrixWorldInverse);const Je=Ae.map.cameraPosition;Je!==void 0&&Je.setValue(P,Mt.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Ae.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ae.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Ve=!0,cn=!0)}if(I.isSkinnedMesh){Ae.setOptional(P,I,"bindMatrix"),Ae.setOptional(P,I,"bindMatrixInverse");const We=I.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ae.setValue(P,"boneTexture",We.boneTexture,L))}I.isBatchedMesh&&(Ae.setOptional(P,I,"batchingTexture"),Ae.setValue(P,"batchingTexture",I._matricesTexture,L),Ae.setOptional(P,I,"batchingIdTexture"),Ae.setValue(P,"batchingIdTexture",I._indirectTexture,L),Ae.setOptional(P,I,"batchingColorTexture"),I._colorsTexture!==null&&Ae.setValue(P,"batchingColorTexture",I._colorsTexture,L));const en=K.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Zt.update(I,K,Ue),(Ve||kt.receiveShadow!==I.receiveShadow)&&(kt.receiveShadow=I.receiveShadow,Ae.setValue(P,"receiveShadow",I.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Oe.envMap.value=wt,Oe.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(Oe.envMapIntensity.value=X.environmentIntensity),Ve&&(Ae.setValue(P,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&$t(Oe,cn),st&&tt.fog===!0&&Et.refreshFogUniforms(Oe,st),Et.refreshMaterialUniforms(Oe,tt,F,U,p.state.transmissionRenderTarget[C.id]),mo.upload(P,ue(kt),Oe,L)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(mo.upload(P,ue(kt),Oe,L),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ae.setValue(P,"center",I.center),Ae.setValue(P,"modelViewMatrix",I.modelViewMatrix),Ae.setValue(P,"normalMatrix",I.normalMatrix),Ae.setValue(P,"modelMatrix",I.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const We=tt.uniformsGroups;for(let Je=0,Rs=We.length;Je<Rs;Je++){const Wn=We[Je];G.update(Wn,Ue),G.bind(Wn,Ue)}}return Ue}function $t(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Yt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,X,K){bt.get(C.texture).__webglTexture=X,bt.get(C.depthTexture).__webglTexture=K;const tt=bt.get(C);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=K===void 0,tt.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){const K=bt.get(C);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};const oe=P.createFramebuffer();this.setRenderTarget=function(C,X=0,K=0){R=C,w=X,b=K;let tt=!0,I=null,st=!1,_t=!1;if(C){const wt=bt.get(C);if(wt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(P.FRAMEBUFFER,null),tt=!1;else if(wt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(wt.__hasExternalTextures)L.rebindTextures(C,bt.get(C.texture).__webglTexture,bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const At=C.depthTexture;if(wt.__boundDepthTexture!==At){if(At!==null&&bt.has(At)&&(C.width!==At.image.width||C.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(_t=!0);const Dt=bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Dt[X])?I=Dt[X][K]:I=Dt[X],st=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?I=bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Dt)?I=Dt[K]:I=Dt,E.copy(C.viewport),D.copy(C.scissor),N=C.scissorTest}else E.copy(H).multiplyScalar(F).floor(),D.copy(q).multiplyScalar(F).floor(),N=at;if(K!==0&&(I=oe),vt.bindFramebuffer(P.FRAMEBUFFER,I)&&tt&&vt.drawBuffers(C,I),vt.viewport(E),vt.scissor(D),vt.setScissorTest(N),st){const wt=bt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,K)}else if(_t){const wt=bt.get(C.texture),Bt=X;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.__webglTexture,K,Bt)}else if(C!==null&&K!==0){const wt=bt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(C,X,K,tt,I,st,_t){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){vt.bindFramebuffer(P.FRAMEBUFFER,St);try{const wt=C.texture,Bt=wt.format,Dt=wt.type;if(!gt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-tt&&K>=0&&K<=C.height-I&&P.readPixels(X,K,tt,I,Xt.convert(Bt),Xt.convert(Dt),st)}finally{const wt=R!==null?bt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(C,X,K,tt,I,st,_t){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(St=St[_t]),St){const wt=C.texture,Bt=wt.format,Dt=wt.type;if(!gt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-tt&&K>=0&&K<=C.height-I){vt.bindFramebuffer(P.FRAMEBUFFER,St);const At=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),P.readPixels(X,K,tt,I,Xt.convert(Bt),Xt.convert(Dt),0);const Ht=R!==null?bt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,Ht);const jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cu(P,jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(At),P.deleteSync(jt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,K=0){C.isTexture!==!0&&(li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);const tt=Math.pow(2,-K),I=Math.floor(C.image.width*tt),st=Math.floor(C.image.height*tt),_t=X!==null?X.x:0,St=X!==null?X.y:0;L.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,_t,St,I,st),vt.unbindTexture()};const fe=P.createFramebuffer(),pe=P.createFramebuffer();this.copyTextureToTexture=function(C,X,K=null,tt=null,I=0,st=null){C.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,C=arguments[1],X=arguments[2],st=arguments[3]||0,K=null),st===null&&(I!==0?(li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=I,I=0):st=0);let _t,St,wt,Bt,Dt,At,Ht,jt,ie;const ae=C.isCompressedTexture?C.mipmaps[st]:C.image;if(K!==null)_t=K.max.x-K.min.x,St=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Bt=K.min.x,Dt=K.min.y,At=K.isBox3?K.min.z:0;else{const en=Math.pow(2,-I);_t=Math.floor(ae.width*en),St=Math.floor(ae.height*en),C.isDataArrayTexture?wt=ae.depth:C.isData3DTexture?wt=Math.floor(ae.depth*en):wt=1,Bt=0,Dt=0,At=0}tt!==null?(Ht=tt.x,jt=tt.y,ie=tt.z):(Ht=0,jt=0,ie=0);const te=Xt.convert(X.format),kt=Xt.convert(X.type);let Se;X.isData3DTexture?(L.setTexture3D(X,0),Se=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),Se=P.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),Se=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);const he=P.getParameter(P.UNPACK_ROW_LENGTH),Ue=P.getParameter(P.UNPACK_IMAGE_HEIGHT),fn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ve=P.getParameter(P.UNPACK_SKIP_ROWS),cn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ae.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Dt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,At);const Ae=C.isDataArrayTexture||C.isData3DTexture,Oe=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const en=bt.get(C),We=bt.get(X),Je=bt.get(en.__renderTarget),Rs=bt.get(We.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,Je.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Rs.__webglFramebuffer);for(let Wn=0;Wn<wt;Wn++)Ae&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(C).__webglTexture,I,At+Wn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(X).__webglTexture,st,ie+Wn)),P.blitFramebuffer(Bt,Dt,_t,St,Ht,jt,_t,St,P.DEPTH_BUFFER_BIT,P.NEAREST);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(I!==0||C.isRenderTargetTexture||bt.has(C)){const en=bt.get(C),We=bt.get(X);vt.bindFramebuffer(P.READ_FRAMEBUFFER,fe),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,pe);for(let Je=0;Je<wt;Je++)Ae?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,en.__webglTexture,I,At+Je):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,en.__webglTexture,I),Oe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,We.__webglTexture,st,ie+Je):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,We.__webglTexture,st),I!==0?P.blitFramebuffer(Bt,Dt,_t,St,Ht,jt,_t,St,P.COLOR_BUFFER_BIT,P.NEAREST):Oe?P.copyTexSubImage3D(Se,st,Ht,jt,ie+Je,Bt,Dt,_t,St):P.copyTexSubImage2D(Se,st,Ht,jt,Bt,Dt,_t,St);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Oe?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Se,st,Ht,jt,ie,_t,St,wt,te,kt,ae.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(Se,st,Ht,jt,ie,_t,St,wt,te,ae.data):P.texSubImage3D(Se,st,Ht,jt,ie,_t,St,wt,te,kt,ae):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,Ht,jt,_t,St,te,kt,ae.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,Ht,jt,ae.width,ae.height,te,ae.data):P.texSubImage2D(P.TEXTURE_2D,st,Ht,jt,_t,St,te,kt,ae);P.pixelStorei(P.UNPACK_ROW_LENGTH,he),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ue),P.pixelStorei(P.UNPACK_SKIP_PIXELS,fn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,cn),st===0&&X.generateMipmaps&&P.generateMipmap(Se),vt.unbindTexture()},this.copyTextureToTexture3D=function(C,X,K=null,tt=null,I=0){return C.isTexture!==!0&&(li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,tt=arguments[1]||null,C=arguments[2],X=arguments[3],I=arguments[4]||0),li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,K,tt,I)},this.initRenderTarget=function(C){bt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){w=0,b=0,R=null,vt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}function yi(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function Me(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Be(i,t=!0){return i.wrapS=xs,i.wrapT=xs,i.anisotropy=8,t&&(i.colorSpace=Ie),i.needsUpdate=!0,i}function Oc(i,t,e={}){const s=yi(i),o=Me(512,512),r=Me(512,512),a=o.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const u=e.rows||14,h=512/u,d=e.gap||3.5;for(let c=0;c<u;c++){const f=c*h,g=h-d;let x=-s()*48;for(;x<560;){const m=e.ashlar?58+s()*54:38+s()*64,p=m-d,y=e.ashlar?(s()-.5)*1.6:(s()-.5)*4.5,M=e.ashlar?(s()-.5)*1.5:(s()-.5)*5,_=t.stones[Math.floor(s()*t.stones.length)],A=.86+s()*.28,w=Math.min(255,Math.max(0,Math.round(_[0]*A))),b=Math.min(255,Math.max(0,Math.round(_[1]*A))),R=Math.min(255,Math.max(0,Math.round(_[2]*A))),S=v=>{const E=x+v,D=f+y+d*.5,N=Math.max(8,g+M),z=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(E,D,p,N,z),a.fillStyle=`rgb(${w},${b},${R})`,a.fill();const k=a.createLinearGradient(E,D,E,D+N);k.addColorStop(0,"rgba(255,248,236,0.12)"),k.addColorStop(.75,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=k,a.fill();for(let U=0;U<5;U++){const F=E+s()*p,J=D+s()*N,Y=1+s()*3;a.fillStyle=s()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(F,J,Y,Y)}const B=Math.round(145+s()*90);l.beginPath(),l.roundRect(E,D,p,N,z),l.fillStyle=`rgb(${B},${B},${B})`,l.fill()};S(0),x<0&&S(512),x+p>512&&S(-512),x+=m}}for(let c=0;c<3600;c++){const f=s()*512,g=s()*512,x=.04+s()*.07;a.fillStyle=s()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:Be(new _e(o),!0),bumpMap:Be(new _e(r),!1)}}function zc(i,t="slate"){const n=yi(i),s=Me(512,512),o=Me(512,512),r=s.getContext("2d"),a=o.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,u=512/l;for(let h=0;h<l;h++){const d=h*u;let c=-30+h%2*18;for(;c<542;){const f=34+n()*26,g=u-2,x=66+Math.floor(n()*34),m=Math.floor(n()*10),p=Math.floor(n()*12),y=x+m,M=x+3+Math.floor(m*.5),_=x+p;r.fillStyle=`rgb(${y},${M},${_})`,r.fillRect(c,d,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,d+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,d+g-3,f-2,3);const A=Math.round(130+n()*90);a.fillStyle=`rgb(${A},${A},${A})`,a.fillRect(c,d,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,u=10,h=512/l,d=512/u;for(let c=0;c<u;c++)for(let f=0;f<l;f++){const g=f*h,x=c*d,m=n(),p=Math.round(145+m*38),y=Math.round(86+m*26),M=Math.round(56+m*18),_=r.createLinearGradient(g,x,g+h,x);_.addColorStop(0,`rgb(${p-32},${y-20},${M-14})`),_.addColorStop(.45,`rgb(${p+12},${y+8},${M+5})`),_.addColorStop(1,`rgb(${p-40},${y-26},${M-18})`),r.fillStyle=_,r.fillRect(g,x,h,d-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+d-4,h,4);const A=a.createLinearGradient(g,x,g+h,x);A.addColorStop(0,"#3a3a3a"),A.addColorStop(.5,"#eaeaea"),A.addColorStop(1,"#3a3a3a"),a.fillStyle=A,a.fillRect(g,x,h,d-2)}}return{map:Be(new _e(s),!0),bumpMap:Be(new _e(o),!1)}}function zm(){const t=yi(99123),e=Me(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let o=0;o<6e3;o++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const s=Be(new _e(e),!1);return s.repeat.set(90,90),s}function Bm(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:u}=Oc(1e3+a*137,r,r.opts);return{map:l,bumpMap:u,createMaterial(h=1,d=1){const c=l.clone(),f=u.clone();return c.repeat.set(h,d),f.repeat.set(h,d),c.needsUpdate=!0,f.needsUpdate=!0,new Rt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=zc(3001,"slate"),n=zc(3009,"tile"),s=[e,n],o=Oc(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:s,churchStone:o,groundDetailBump:zm(),darkTimber:new Rt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new Rt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new Rt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new Rt({color:1778730,roughness:.25,metalness:.35}),iron:new Rt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new Rt({color:3492666,roughness:.82}),new Rt({color:6044712,roughness:.82}),new Rt({color:3819862,roughness:.82})],belfryDark:new Rt({color:1381394,roughness:.95}),highlightLineMat:new wl({color:15052138,transparent:!0,opacity:.9}),...Hm(),...km(),...Vm(),...Wm()}}function Hm(){const i=yi(220194),t=512,e=Me(t,t),n=Me(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#904847",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let v=0;v<65;v++){const E=i()*t,D=i()*t,N=36+i()*68,z=s.createRadialGradient(E,D,4,E,D,N),k=i()>.45;z.addColorStop(0,k?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),z.addColorStop(1,"rgba(144, 72, 71, 0)"),s.fillStyle=z,s.fillRect(E-N,D-N,N*2,N*2)}for(let v=0;v<18e3;v++){const E=i()*t,D=i()*t,N=1.2+i()*3.1,z=i();z>.62?(s.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,o.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):z<.34?(s.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,o.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(s.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,o.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),s.fillRect(E,D,N,N),o.fillRect(E,D,N,N)}const r=Be(new _e(e),!0),a=Be(new _e(n),!1),l=Me(512,64),u=l.getContext("2d");u.fillStyle="#eee9dd",u.fillRect(0,0,512,64),u.fillStyle="#b9b09e",u.fillRect(0,0,512,5),u.fillRect(0,59,512,5);for(let v=16;v<512;v+=32)u.fillStyle="#6f645d",u.beginPath(),u.arc(v,32,6.5,0,Math.PI*2),u.fill(),u.fillStyle="#dfd8ca",u.beginPath(),u.arc(v,32,2.8,0,Math.PI*2),u.fill(),u.fillStyle="#7e736b",u.beginPath(),u.moveTo(v+16,22),u.lineTo(v+21,32),u.lineTo(v+16,42),u.lineTo(v+11,32),u.closePath(),u.fill();const h=Be(new _e(l),!0);h.repeat.set(9,1);const d=Me(256,64),c=d.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let v=0;v<256;v+=16)c.fillRect(v+2,36,9,19);const f=Be(new _e(d),!0);f.repeat.set(16,1);const g=Me(512,384),x=Me(512,384),m=g.getContext("2d"),p=x.getContext("2d");m.fillStyle="#6f472c",m.fillRect(0,0,512,384),p.fillStyle="#707070",p.fillRect(0,0,512,384);const y=32,M=512/y;for(let v=0;v<y;v++){const E=v*M,D=.88+i()*.24,N=Math.min(255,Math.round(126*D)),z=Math.min(255,Math.round(82*D)),k=Math.min(255,Math.round(52*D));m.fillStyle=`rgb(${N},${z},${k})`,m.fillRect(E+1,0,M-2.5,384),m.fillStyle="rgba(28, 16, 8, 0.55)",m.fillRect(E+M-2,0,2,384),p.fillStyle="#c8c8c8",p.fillRect(E+1,0,M-2.5,384),p.fillStyle="#242424",p.fillRect(E+M-2,0,2,384)}m.fillStyle="#26170d",m.fillRect(253,0,6,384);const _=m.createLinearGradient(0,310,0,384);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(20,14,10,0.38)"),m.fillStyle=_,m.fillRect(0,310,512,74),m.fillStyle="#737679";for(const v of[76,300])m.fillRect(0,v,130,12),m.fillRect(382,v,130,12),m.fillStyle="#404244",m.fillRect(0,v+10,130,3),m.fillRect(382,v+10,130,3),m.fillStyle="#737679";const A=new _e(g);A.colorSpace=Ie,A.anisotropy=8;const w=new _e(x),b=Me(256,160),R=b.getContext("2d");R.clearRect(0,0,256,160),R.fillStyle="#9b9a94",R.beginPath(),R.moveTo(18,160),R.lineTo(14,108),R.quadraticCurveTo(40,74,82,82),R.quadraticCurveTo(118,52,162,66),R.quadraticCurveTo(212,58,224,106),R.quadraticCurveTo(240,132,236,160),R.closePath(),R.fill();for(let v=0;v<900;v++){const E=20+i()*210,D=65+i()*94;R.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",R.fillRect(E,D,2.5,2.5)}const S=new _e(b);return S.colorSpace=Ie,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new Rt({map:h,roughness:.88,metalness:0}),c01DentilMat:new Rt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new Rt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new Rt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new Rt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new Rt({map:A,bumpMap:w,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new Rt({map:S,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:Gm()}}function Gm(){const i=Me(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new _e(i);return e.colorSpace=Ie,new Rt({map:e,roughness:.55,metalness:.05})}function km(){const i=yi(2101894),t=512,e=Me(t,t),n=Me(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#aba69a",s.fillRect(0,0,t,t),o.fillStyle="#3c3c3c",o.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const k=18+Math.floor(i()*19),B=2.6+i()*1.4;let U=-i()*44;for(;U<t+44;){const F=22+i()*54,J=(i()-.5)*4.5,Y=(i()-.5)*2.5,H=r[Math.floor(i()*r.length)],q=.88+i()*.22,at=Math.min(255,Math.max(0,Math.round(H[0]*q))),V=Math.min(255,Math.max(0,Math.round(H[1]*q))),et=Math.min(255,Math.max(0,Math.round(H[2]*q))),Q=Math.round(148+i()*92),it=ft=>{const Mt=U+ft+B*.5,mt=a+Y+B*.5,Ut=Math.max(10,F-B),ot=Math.max(10,k-B+J),$=2.5+i()*3.5;s.beginPath(),s.roundRect(Mt,mt,Ut,ot,$),s.fillStyle=`rgb(${at},${V},${et})`,s.fill();const P=s.createLinearGradient(Mt,mt,Mt,mt+ot);P.addColorStop(0,"rgba(255,252,242,0.14)"),P.addColorStop(.68,"rgba(0,0,0,0)"),P.addColorStop(1,"rgba(22,22,20,0.24)"),s.fillStyle=P,s.fill(),o.beginPath(),o.roundRect(Mt,mt,Ut,ot,$),o.fillStyle=`rgb(${Q},${Q},${Q})`,o.fill()};it(0),U<0&&it(t),U+F>t&&it(-t),U+=F}a+=k}for(let k=0;k<4200;k++){const B=i()*t,U=i()*t,F=.04+i()*.07;s.fillStyle=i()>.5?`rgba(255,250,238,${F})`:`rgba(26,26,24,${F})`,s.fillRect(B,U,1.6,1.6)}const l=Be(new _e(e),!0),u=Be(new _e(n),!1),h=Me(512,512),d=Me(512,512),c=h.getContext("2d"),f=d.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,m=512/g,p=512/x;for(let k=0;k<x;k++)for(let B=0;B<g;B++){const U=B*m,F=k*p,J=.88+i()*.24,Y=Math.round(62*J),H=Math.round(72*J),q=Math.round(80*J),at=c.createLinearGradient(U,F,U+m,F);at.addColorStop(0,`rgb(${Y-14},${H-15},${q-16})`),at.addColorStop(.5,`rgb(${Y+12},${H+14},${q+16})`),at.addColorStop(1,`rgb(${Y-16},${H-17},${q-18})`),c.fillStyle=at,c.fillRect(U,F,m,p-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect(U,F+p-3,m,3);const V=f.createLinearGradient(U,F,U+m,F);V.addColorStop(0,"#363636"),V.addColorStop(.5,"#e8e8e8"),V.addColorStop(1,"#363636"),f.fillStyle=V,f.fillRect(U,F,m,p-2)}const y=Be(new _e(h),!0),M=Be(new _e(d),!1),_=Me(256,256),A=Me(256,256),w=_.getContext("2d"),b=A.getContext("2d");w.fillStyle="#703d24",w.fillRect(0,0,256,256),b.fillStyle="#404040",b.fillRect(0,0,256,256);const R=28,S=256/R;for(let k=0;k<R;k++){const B=k*S,U=.9+i()*.2;w.fillStyle=`rgb(${Math.round(145*U)},${Math.round(82*U)},${Math.round(52*U)})`,w.fillRect(0,B+1,256,S-2.2),w.fillStyle="rgba(32,14,8,0.55)",w.fillRect(0,B+S-1.8,256,1.8),b.fillStyle="#d4d4d4",b.fillRect(0,B+1,256,S-2.2)}const v=new _e(_);v.colorSpace=Ie;const E=new _e(A),D=Me(256,128),N=D.getContext("2d");N.fillStyle="#788e71",N.fillRect(0,0,256,128);for(let k=0;k<20;k++){const B=k*6.4,U=.92+i()*.16;N.fillStyle=`rgb(${Math.round(142*U)},${Math.round(166*U)},${Math.round(134*U)})`,N.fillRect(0,B+.8,256,4.4),N.fillStyle="rgba(42,56,38,0.45)",N.fillRect(0,B+5.2,256,1.2)}N.fillStyle="#5c6b56",N.fillRect(52,0,5,128),N.fillRect(199,0,5,128);const z=new _e(D);return z.colorSpace=Ie,{c14Stone:{map:l,bumpMap:u},c14DarkRoof:{map:y,bumpMap:M},c14CutStone:new Rt({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new Rt({map:v,bumpMap:E,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new Rt({map:z,roughness:.84,metalness:0}),c14SteelFlue:new Rt({color:14476266,metalness:.85,roughness:.22})}}function Vm(){const i=yi(1101894),t=512,e=Me(t,t),n=Me(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#dec18d",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let B=0;B<60;B++){const U=i()*t,F=i()*t,J=42+i()*78,Y=s.createRadialGradient(U,F,4,U,F,J),H=i()>.45;Y.addColorStop(0,H?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),Y.addColorStop(1,"rgba(222, 193, 141, 0)"),s.fillStyle=Y,s.fillRect(U-J,F-J,J*2,J*2)}for(let B=0;B<6e3;B++){const U=i()*t,F=i()*t,J=1+i()*1.8,Y=.04+i()*.07;s.fillStyle=i()>.5?`rgba(244, 228, 192, ${Y})`:`rgba(176, 144, 96, ${Y})`,s.fillRect(U,F,J,J);const H=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);o.fillStyle=`rgb(${H},${H},${H})`,o.fillRect(U,F,J,J)}const r=Be(new _e(e),!0),a=Be(new _e(n),!1),l=512,u=Me(l,l),h=Me(l,l),d=u.getContext("2d"),c=h.getContext("2d");d.fillStyle="#9f8f74",d.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const B=17+Math.floor(i()*19),U=2.4+i()*1.4;let F=-i()*44;for(;F<l+44;){const J=20+i()*52,Y=(i()-.5)*4.2,H=(i()-.5)*2.4,q=f[Math.floor(i()*f.length)],at=.88+i()*.22,V=Math.min(255,Math.max(0,Math.round(q[0]*at))),et=Math.min(255,Math.max(0,Math.round(q[1]*at))),Q=Math.min(255,Math.max(0,Math.round(q[2]*at))),it=Math.round(145+i()*95),ft=Mt=>{const mt=F+Mt+U*.5,Ut=g+H+U*.5,ot=Math.max(10,J-U),$=Math.max(10,B-U+Y),P=2.2+i()*3.2;d.beginPath(),d.roundRect(mt,Ut,ot,$,P),d.fillStyle=`rgb(${V},${et},${Q})`,d.fill();const dt=d.createLinearGradient(mt,Ut,mt,Ut+$);dt.addColorStop(0,"rgba(255,248,228,0.16)"),dt.addColorStop(.68,"rgba(0,0,0,0)"),dt.addColorStop(1,"rgba(38,28,16,0.24)"),d.fillStyle=dt,d.fill(),c.beginPath(),c.roundRect(mt,Ut,ot,$,P),c.fillStyle=`rgb(${it},${it},${it})`,c.fill()};ft(0),F<0&&ft(l),F+J>l&&ft(-l),F+=J}g+=B}for(let B=0;B<4200;B++){const U=i()*l,F=i()*l,J=.04+i()*.07;d.fillStyle=i()>.5?`rgba(255,248,228,${J})`:`rgba(42,32,18,${J})`,d.fillRect(U,F,1.6,1.6)}const x=Be(new _e(u),!0),m=Be(new _e(h),!1),p=Me(512,64),y=p.getContext("2d");y.fillStyle="#f1eee6",y.fillRect(0,0,512,64),y.fillStyle="#cbc5b8",y.fillRect(0,0,512,5),y.fillRect(0,59,512,5);for(let B=0;B<512;B+=32)y.fillStyle="#d5cfc2",y.beginPath(),y.moveTo(B+16,14),y.lineTo(B+28,32),y.lineTo(B+16,50),y.lineTo(B+4,32),y.closePath(),y.fill(),y.fillStyle="#f1eee6",y.beginPath(),y.arc(B+16,32,5,0,Math.PI*2),y.fill();const M=Be(new _e(p),!0);M.repeat.set(10,1);const _=Me(256,64),A=_.getContext("2d");A.clearRect(0,0,256,64),A.fillStyle="#f1eee6",A.fillRect(0,0,256,30),A.fillStyle="#cbc5b8",A.fillRect(0,26,256,4);for(let B=0;B<256;B+=14)A.fillStyle="#f1eee6",A.fillRect(B+2,30,8,24),A.fillStyle="#b9b2a4",A.fillRect(B+2,52,8,4);const w=Be(new _e(_),!0);w.repeat.set(20,1);const b=Me(512,384),R=b.getContext("2d"),S=R.createLinearGradient(0,0,0,384);S.addColorStop(0,"#475662"),S.addColorStop(.28,"#627380"),S.addColorStop(.65,"#8495a1"),S.addColorStop(1,"#7a8b96"),R.fillStyle=S,R.fillRect(0,0,512,384);const v=R.createLinearGradient(0,0,88,0);v.addColorStop(0,"#8c9da9"),v.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=v,R.fillRect(0,0,88,384);const E=R.createLinearGradient(512,0,424,0);E.addColorStop(0,"#8c9da9"),E.addColorStop(1,"rgba(71, 86, 98, 0)"),R.fillStyle=E,R.fillRect(424,0,88,384),R.fillStyle="rgba(22, 30, 36, 0.35)",R.fillRect(72,118,368,266);for(const B of[104,294]){R.fillStyle="#2a1d15",R.fillRect(B,128,114,256),R.fillStyle="#172028",R.fillRect(B+12,146,41,148),R.fillRect(B+61,146,41,148);const U=R.createLinearGradient(B+12,146,B+53,294);U.addColorStop(0,"rgba(160,185,205,0.16)"),U.addColorStop(.5,"rgba(255,255,255,0.03)"),U.addColorStop(1,"rgba(10,16,22,0)"),R.fillStyle=U,R.fillRect(B+12,146,41,148),R.fillRect(B+61,146,41,148),R.fillStyle="#2a1d15",R.fillRect(B+12,222,90,6),R.fillStyle="#221710",R.fillRect(B+14,308,86,62)}R.fillStyle="#53626d",R.fillRect(218,118,76,266);const D=new _e(b);D.colorSpace=Ie,D.anisotropy=8;const N=Me(128,64),z=N.getContext("2d");z.fillStyle="#e2d7c2",z.fillRect(0,0,128,64),z.strokeStyle="#9c9282",z.lineWidth=4,z.strokeRect(3,3,122,58),z.fillStyle="#2c241d",z.font="bold 38px Georgia, serif",z.textAlign="center",z.textBaseline="middle",z.fillText("11A",64,34);const k=new _e(N);return k.colorSpace=Ie,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:m},c12WhiteTrim:new Rt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new Rt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new Rt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new Rt({map:M,roughness:.84,metalness:.01}),c12DentilMat:new Rt({map:w,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new Rt({map:D,roughness:.78,metalness:.04}),c12Plaque11A:new Rt({map:k,roughness:.65,metalness:.02}),c12GutterMetal:new Rt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new Rt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new Rt({color:11314326,roughness:.88,metalness:.02})}}function Wm(){const i=yi(401894),t=512,e=Me(t,t),n=Me(t,t),s=e.getContext("2d"),o=n.getContext("2d");s.fillStyle="#f1ede1",s.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t);for(let z=0;z<55;z++){const k=i()*t,B=i()*t,U=44+i()*82,F=s.createRadialGradient(k,B,4,k,B,U),J=i()>.45;F.addColorStop(0,J?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),F.addColorStop(1,"rgba(241, 237, 225, 0)"),s.fillStyle=F,s.fillRect(k-U,B-U,U*2,U*2)}for(let z=0;z<4500;z++){const k=i()*t,B=i()*t,U=1+i()*1.6,F=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,253,248,${F})`:`rgba(196,188,172,${F})`,s.fillRect(k,B,U,U);const J=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);o.fillStyle=`rgb(${J},${J},${J})`,o.fillRect(k,B,U,U)}const r=Be(new _e(e),!0),a=Be(new _e(n),!1),l=Me(t,t),u=Me(t,t),h=l.getContext("2d"),d=u.getContext("2d");h.fillStyle="#b77c69",h.fillRect(0,0,t,t),d.fillStyle="#808080",d.fillRect(0,0,t,t);for(let z=0;z<70;z++){const k=i()*t,B=i()*t,U=32+i()*64,F=h.createRadialGradient(k,B,4,k,B,U),J=i()>.45;F.addColorStop(0,J?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),F.addColorStop(1,"rgba(183, 124, 105, 0)"),h.fillStyle=F,h.fillRect(k-U,B-U,U*2,U*2)}for(let z=0;z<14e3;z++){const k=i()*t,B=i()*t,U=1.2+i()*2.8,F=i();F>.62?(h.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,d.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):F<.35?(h.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,d.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(h.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,d.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),h.fillRect(k,B,U,U),d.fillRect(k,B,U,U)}const c=Be(new _e(l),!0),f=Be(new _e(u),!1),g=Me(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const m=26,p=256/m;for(let z=0;z<m;z++){const k=z*p,B=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*B)},${Math.round(115*B)},${Math.round(88*B)})`,x.fillRect(0,k+1,256,p-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,k+p-1.6,256,1.6)}const y=new _e(g);y.colorSpace=Ie;const M=Me(256,384),_=M.getContext("2d");_.fillStyle="#cfc8bc",_.fillRect(0,0,256,384);const A=8,w=256/A;for(let z=0;z<A;z++){const k=.95+i()*.1;_.fillStyle=`rgb(${Math.round(207*k)},${Math.round(200*k)},${Math.round(188*k)})`,_.fillRect(z*w+1,0,w-2,384),_.fillStyle="rgba(85, 78, 68, 0.35)",_.fillRect(z*w+w-2,0,2,384)}_.fillStyle="rgba(55, 48, 40, 0.55)",_.fillRect(126,0,4,384),_.fillStyle="#33302d",_.fillRect(108,188,10,32),_.fillRect(138,188,10,32);const b=new _e(M);b.colorSpace=Ie;const R=Me(256,128),S=R.getContext("2d");S.fillStyle="#efe6d4",S.fillRect(0,0,256,128),S.strokeStyle="#8a5f42",S.lineWidth=10,S.strokeRect(5,5,246,118),S.strokeStyle="#b98f6d",S.lineWidth=3,S.strokeRect(14,14,228,100),S.fillStyle="#5b3a24",S.font="italic bold 36px Georgia, serif",S.textAlign="center",S.textBaseline="middle",S.fillText("Casa",128,46),S.font="italic bold 42px Georgia, serif",S.fillText("Tomás",128,86);const v=new _e(R);v.colorSpace=Ie;const E=Me(96,64),D=E.getContext("2d");D.fillStyle="#2d2a26",D.fillRect(0,0,96,64),D.strokeStyle="#dfd8ca",D.lineWidth=4,D.strokeRect(4,4,88,56),D.fillStyle="#f5f0e6",D.font="bold 40px Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("4",48,34);const N=new _e(E);return N.colorSpace=Ie,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new Rt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new Rt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new Rt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new Rt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new Rt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new Rt({map:y,roughness:.82,metalness:.02}),c15PaleDoor:new Rt({map:b,roughness:.76,metalness:.02}),c15NamePlaque:new Rt({map:v,roughness:.52,metalness:.04}),c15NumberPlaque:new Rt({map:N,roughness:.6,metalness:.08}),c15Foliage:new Rt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new Rt({color:11556924,roughness:.85,metalness:.01})}}function Xm(i,t,e){const s=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),o=Me(1024,s),r=o.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,s);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/s;let u=0,h=0,d=i.naturalWidth,c=i.naturalHeight;a>l?(d=i.naturalHeight*l,u=(i.naturalWidth-d)*.5):(c=i.naturalWidth/l,h=(i.naturalHeight-c)*.5),r.drawImage(i,u,h,d,c,0,0,1024,s);const f=r.createLinearGradient(0,s*.82,0,s);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,s*.82,1024,s*.18);const g=new _e(o);return g.colorSpace=Ie,g.anisotropy=8,g.needsUpdate=!0,new Rt({map:g,roughness:.88,metalness:.02})}function Mi(i,t,e){const n=i.map.clone(),s=i.bumpMap.clone();return n.repeat.set(t,e),s.repeat.set(t,e),n.needsUpdate=!0,s.needsUpdate=!0,new Rt({map:n,bumpMap:s,bumpScale:.09,roughness:.86,metalness:.04})}function Ym(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function Bc(i){const t=Ym(i.data),e=new Float32Array(t.length),{minY:n,scale:s,cols:o,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*s-a;const{minX:l,maxX:u,minZ:h,maxZ:d}=i.bboxLocal;return{cols:o,rows:r,minX:l,maxX:u,minZ:h,maxZ:d,width:u-l,depth:d-h,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(u-l)*(o-1),x=(f-h)/(d-h)*(r-1),m=Math.max(0,Math.min(o-1.0001,g)),p=Math.max(0,Math.min(r-1.0001,x)),y=Math.floor(m),M=Math.floor(p),_=Math.min(o-1,y+1),A=Math.min(r-1,M+1),w=m-y,b=p-M,R=e[M*o+y],S=e[M*o+_],v=e[A*o+y],E=e[A*o+_],D=R+(S-R)*w,N=v+(E-v)*w;return D+(N-D)*b}}}function Hc(i,t){return new Promise((e,n)=>{i.load(t,s=>{s.colorSpace=Ie,s.anisotropy=8,e(s)},void 0,n)})}function Gc(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function qm(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(w=>w.json()),fetch("./data/elev_outer.json").then(w=>w.json())]),s=Bc(e),o=Bc(n),r=new qh,[a,l]=await Promise.all([Hc(r,"./data/ortho_inner.jpg"),Hc(r,"./data/ortho_outer.jpg")]),u=s.width*.5,h=s.depth*.5,d=Math.min(u,h)-35,c=Math.min(u,h);function f(w,b){const R=Math.max(Math.abs(w),Math.abs(b));if(R<=d)return s.sample(w,b);if(R>=c)return o.sample(w,b);const S=Gc(d,c,R),v=s.sample(w,b),E=o.sample(w,b);return v+(E-v)*S}const g=new Tn(s.width,s.depth,s.cols-1,s.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let w=0;w<x.count;w++){const b=x.getX(w),R=x.getZ(w);x.setY(w,f(b,R))}g.computeVertexNormals();const m=new Rt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),p=new Z(g,m);p.receiveShadow=!0,p.name="terrain_inner",i.add(p);const y=new Tn(o.width,o.depth,o.cols-1,o.rows-1);y.rotateX(-Math.PI/2);const M=y.attributes.position;for(let w=0;w<M.count;w++){const b=M.getX(w),R=M.getZ(w);let S=o.sample(b,R);const v=Math.max(Math.abs(b),Math.abs(R));if(v<c+20){const E=(1-Gc(d-20,c+20,v))*4;S-=E}M.setY(w,S)}y.computeVertexNormals();const _=new Rt({map:l,roughness:.98,metalness:0}),A=new Z(y,_);return A.receiveShadow=!1,A.name="terrain_outer",i.add(A),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:p,outerMesh:A}}function O(i,t,e,n,s,o,r,a,l=!1,u=!0){const h=new Z(new ee(t,e,n),s);return h.position.set(o,r,a),h.castShadow=l,h.receiveShadow=u,i.add(h),h}function Pn(i,t,e,n,s=3.5,o=!1){const[r,a]=i,[l,u]=t,h=Math.hypot(l-r,u-a),d=n-e,c=new Ne,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=o?1:h/s,x=o?1:d/s,m=o?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Re(f,3)),c.setAttribute("uv",new Re(m,2)),c.computeVertexNormals(),c}function bs(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Es(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(s=>s[0])),maxX:Math.max(...n.map(s=>s[0])),minZ:Math.min(...n.map(s=>s[1])),maxZ:Math.max(...n.map(s=>s[1]))})}function bn(i,t,e,n,s){const o=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:o,placeOnFacade:(u,h,d=0)=>{const c=t[0]+(i[0]-t[0])*u+e*d,f=t[1]+(i[1]-t[1])*u+n*d,g=new le;return g.position.set(c,h,f),g.rotation.y=r,g},groundAtS:u=>{const h=t[0]+(i[0]-t[0])*u,d=t[1]+(i[1]-t[1])*u;return s(h,d)}}}function Ts(i,t,e,n,s,o,r,a,l=!1){const h=t.lenU*.5+.48,d=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(it,ft,Mt)=>[t.cx+it*t.ux+ft*t.vx,Mt,t.cz+it*t.uz+ft*t.vz],g=f(-h,0,e+c),x=f(+h,0,e+c),m=f(-h,-d,e-.14),p=f(+h,-d,e-.14),y=f(-h,+d,e-.14),M=f(+h,+d,e-.14),_=Math.hypot(d,c+.14),A=h*2/3.2,w=_/2.5,b=new Ne,R=new Float32Array([...m,...p,...x,...m,...x,...g,...M,...y,...g,...M,...g,...x]),S=new Float32Array([0,0,A,0,A,w,0,0,A,w,0,w,0,0,A,0,A,w,0,0,A,w,0,w]);b.setAttribute("position",new Re(R,3)),b.setAttribute("uv",new Re(S,2)),b.computeVertexNormals();const v=s.clone();v.side=an;const E=new Z(b,v);E.castShadow=!0,E.receiveShadow=!0,i.add(E);const D=new se(.12,.12,h*2+.1,6);D.rotateZ(Math.PI/2);const N=new Z(D,r.darkTimber);N.position.set(t.cx,e+c+.05,t.cz),N.rotation.y=Math.atan2(-t.uz,t.ux),i.add(N);const z=t.lenU*.5-.03,k=t.lenV*.5,B=f(-z,-k,e),U=f(-z,+k,e),F=f(-z,0,e+c),J=f(+z,+k,e),Y=f(+z,-k,e),H=f(+z,0,e+c),q=new Ne,at=new Float32Array([...U,...B,...F,...Y,...J,...H]),V=new Float32Array([0,0,k*2/3.5,0,k/3.5,c/3.5,0,0,k*2/3.5,0,k/3.5,c/3.5]);q.setAttribute("position",new Re(at,3)),q.setAttribute("uv",new Re(V,2)),q.computeVertexNormals();const et=o.clone();et.side=an;const Q=new Z(q,et);if(Q.castShadow=!0,Q.receiveShadow=!0,i.add(Q),l){const it=f(0,a*(d-.02),e-.16),ft=new Z(new se(.06,.06,h*2,8),r.iron);ft.rotation.z=Math.PI/2,ft.position.set(it[0],it[1],it[2]),ft.rotation.y=Math.atan2(-t.uz,t.ux),i.add(ft);const Mt=f(t.lenU*.34,a*.85,e+c*.72),mt=new le;mt.position.set(Mt[0],Mt[1],Mt[2]);const Ut=new Z(new se(.38,.44,2,10),r.c01CreamPlaster);Ut.position.y=.85,Ut.castShadow=!0,mt.add(Ut);const ot=new Z(new nn(.56,.65,10),v);ot.position.y=2.05,ot.castShadow=!0,mt.add(ot);const $=new Z(new $e(.09,7,7),r.lintelStone);$.position.y=2.4,mt.add($),i.add(mt)}}function bo(i,t,e,n,s=3.2){const o=new Ke;t.forEach(([h,d],c)=>{c===0?o.moveTo(h,-d):o.lineTo(h,-d)}),o.closePath();const r=new _n(o,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let h=0;h<a.count;h++)l.setXY(h,a.getX(h)/s,a.getZ(h)/s);l.needsUpdate=!0;const u=new Z(r,n);u.position.y=e-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function $m(i,t){O(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),O(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),O(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),O(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),O(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const o=1.24-.16*2,r=1.76-.16*2;O(i,o,r,.04,t.c01WarmWood,0,0,.025);const a=(o-.14)*.5,l=r-.24;O(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),O(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),O(i,o-.04,.06,.05,t.c01WarmWood,0,.26,.05),O(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),O(i,o,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const u=-r*.5+.44;O(i,o+.08,.04,.04,t.iron,0,u,.11),O(i,o+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let h=-2;h<=2;h++)O(i,.024,.42,.024,t.iron,h*.18,-r*.5+.24,.11)}function Zm(i,t){O(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),O(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),O(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),O(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),O(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const o=1.24-.16*2,r=1.88-.16*2;O(i,o,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;O(i,o,a,.045,t.c01WarmWood,0,l,.03),O(i,o-.16,a-.18,.035,t.darkGlass,0,l,.046),O(i,o+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function Jm(i,t){O(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),O(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),O(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;O(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),O(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),O(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),O(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const u=1.12,h=a-.12;O(i,u,h,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const d=(u-.16)*.5,c=h*.56;O(i,d,c,.04,t.darkGlass,-d*.5-.025,.16,.068),O(i,d,c,.04,t.darkGlass,d*.5+.025,.16,.068),O(i,u-.04,.06,.06,t.c01WarmWood,0,.16,.072),O(i,.055,h,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;O(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,m=-2.18*.5+.02,p=g-.07;O(i,f-.06,.045,.045,t.iron,0,m+x,p),O(i,f-.06,.04,.04,t.iron,0,m+.12,p),O(i,f-.06,.04,.04,t.iron,0,m+x-.14,p);const y=11;for(let M=0;M<y;M++){const _=M/(y-1),A=(_-.5)*(f-.16),w=Math.sin(_*Math.PI)*.06,b=new Z(new ee(.026,x,.026),t.iron);b.position.set(A,m+x*.5,p+w),i.add(b)}for(const M of[-1.03,f*.5-.04])O(i,.04,.045,g-.06,t.iron,M,m+x,g*.5),O(i,.035,.035,g-.06,t.iron,M,m+.12,g*.5),O(i,.026,x,.026,t.iron,M,m+x*.5,g*.5)}function Km(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.7;if(!(M+1>s))for(let _=0;_<p;_++){const A=(_+1)/(p+1),w=new le;w.position.set(a+d*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,O(w,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),O(w,.78,1.08,.05,r.c01WarmWood,0,0,.06),O(w,.62,.9,.04,r.darkGlass,0,0,.075),i.add(w)}}}function jm(i,t,e,n,s,o){const r=new Map;let a=null,l=null,u=-1/0;const h=t.parts.find(ht=>ht.id.endsWith("_part2"))||t.parts[0],d=t.parts.find(ht=>ht.id.endsWith("_part4"));let c=-1,f=-1;for(let ht=0;ht<h.exterior.length;ht++){const Tt=h.exterior[ht],Lt=h.exterior[(ht+1)%h.exterior.length],ne=Lt[0]-Tt[0],re=Lt[1]-Tt[1],Kt=Math.hypot(ne,re);-ne/(Kt||1)<-.7&&Kt>f&&(f=Kt,c=ht)}const g=h.exterior[c],x=h.exterior[(c+1)%h.exterior.length],m=x[0]-g[0],p=x[1]-g[1],y=Math.hypot(m,p),M=p/y,_=-m/y,A=e(x[0],x[1]),w=e(g[0],g[1]),b=Math.max(A,w)+9.45,R=new Rt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),S=Mi(n.roofs[1],1,1);for(const ht of t.parts){const Tt=ht.exterior;if(!Tt||Tt.length<3)continue;const Lt=Tt.map(([Te,Fe])=>e(Te,Fe)),ne=Math.min(...Lt),re=Math.max(...Lt),Kt=ne-3.6;let ce;ht===h||ht===d?ce=b:ht.floors<=2?ce=Math.min(b-.6,re+.35+ht.floors*2.8):ce=Math.min(b-.15,re+.35+ht.floors*2.85),ce>u&&(u=ce),Es(o,t.id,ht);for(let Te=0;Te<Tt.length;Te++){const Fe=Tt[Te],be=Tt[(Te+1)%Tt.length],Ce=Math.hypot(be[0]-Fe[0],be[1]-Fe[1]);if(Ce<.05)continue;const Ge=ht===h&&Te===c,Xe=`${ht.id}_e${Te}`,Ye=(be[1]-Fe[1])/Ce,ke=-(be[0]-Fe[0])/Ce,ze=(Fe[0]+be[0])*.5,Wt=(Fe[1]+be[1])*.5,ue=e(ze,Wt),ye=Pn(Fe,be,Kt,ce,3.2,!1),Ct=new Z(ye,R);Ct.castShadow=!0,Ct.receiveShadow=!0,Ct.userData={buildingId:t.id,wallKey:Xe,isMainFacade:Ge},i.add(Ct),s.push(Ct);const $t=Pn(Fe,be,ue-.15,ce,3.2,!0),Yt=new Z($t,new Rt({visible:!1}));Yt.position.set(Ye*.04,0,ke*.04),Yt.visible=!1,Yt.userData={buildingId:t.id,wallKey:Xe,isPhotoOverlay:!0},i.add(Yt);const oe=new le;if(oe.userData={buildingId:t.id,wallKey:Xe,isFacadeDetail:!0,isMainDetail:Ge},!Ge&&Ce>=3.6&&!(ht===h&&Te===1||ht===d&&Te===2)){const C=(e(Fe[0],Fe[1])+e(be[0],be[1]))*.5;Km(oe,Fe,be,C,ce,Math.min(ht.floors,3),n)}i.add(oe);const fe={wallKey:Xe,label:Ge?`Fachada principal (Norte) · ${Ce.toFixed(1).replace(".",",")} m`:bs(Ye,ke,Ce),mesh:Ct,overlayMesh:Yt,decGroup:oe,width:Ce,height:ce-(ue-.15),midX:ze,midZ:Wt,midGroundY:ue,nx:Ye,nz:ke,hasPhoto:!1,photoDataUrl:null};r.set(Xe,fe),Ge&&(a=fe)}}const v=a.decGroup,{placeOnFacade:E,groundAtS:D}=bn(g,x,M,_,e),N=(b+Math.min(A,w)-1.2)*.5,z=b-(Math.min(A,w)-1.2),k=E(.013,N,.04);O(k,.44,z,.1,n.c01CreamPlaster,0,0,0,!0),v.add(k);const B=E(.987,N,.04);O(B,.44,z,.1,n.c01CreamPlaster,0,0,0,!0),v.add(B);const U=E(.026,N,.11),F=new Z(new se(.042,.042,z,8),n.lintelStone);U.add(F),v.add(U);const J=E(.5,b-.24,.05);O(J,y+.06,.48,.12,n.c01CreamPlaster,0,0,0),v.add(J);const Y=E(.5,b-.56,.055),H=new Z(new Tn(y-.1,.26),n.c01DentilMat);Y.add(H),v.add(Y);const q=E(.5,b-3.3,.055);O(q,y-.2,.22,.06,n.c01FriezeMat,0,0,0),v.add(q);const at=D(.11),V=E(.11,at+.72,.045),et=new Z(new Tn(2.35,1.45),n.c01WeatheredPatchMat);V.add(et),v.add(V);const Q=b-4.72,it=b-1.92,ft=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const ht of ft)for(const Tt of[Q,it]){const Lt=E(ht.s,Tt,.02);ht.kind==="std"?$m(Lt,n):ht.kind==="half"?Zm(Lt,n):Jm(Lt,n),v.add(Lt)}const Mt=E(.34,b-4.45,.04);O(Mt,.05,.28,.05,n.iron,0,-.05,.04),O(Mt,.045,.045,.42,n.iron,0,.04,.23);const mt=new Z(new nn(.16,.14,4),n.iron);mt.rotation.y=Math.PI/4,mt.position.set(0,-.02,.42),Mt.add(mt);const Ut=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),ot=new Z(new ee(.16,.22,.16),Ut);ot.position.set(0,-.18,.42),Mt.add(ot);const $=new Cs(16758880,0,18,1.7);$.position.set(0,-.22,.55),Mt.add($),v.add(Mt),l={glassMat:Ut,light:$};const P=D(.23),dt=E(.23,P+1.48,.03);O(dt,.36,.44,.06,n.belfryDark,0,0,.01),v.add(dt);const lt=D(.32),gt=E(.32,lt+1.24,.06);O(gt,.24,.34,.14,n.iron,0,0,.06,!0),v.add(gt);const vt=D(.425),zt=1.38,bt=2.22,L=E(.425,vt,.03);O(L,zt+.46,bt+.14,.2,n.lintelStone,0,(bt+.14)*.5-.14,.04,!0);const T=(zt+.46)*.5,j=new Ke;j.moveTo(-T,0),j.quadraticCurveTo(0,.42,T,0),j.closePath();const ct=new Z(new _n(j,{depth:.2,bevelEnabled:!1}),n.lintelStone);ct.position.set(0,bt-.02,-.06),ct.castShadow=!0,L.add(ct),O(L,.18,.24,.23,n.lintelStone,0,bt+.14,.045),O(L,zt+.08,bt-.04,.08,n.c01BlueTrim,0,(bt-.04)*.5-.1,.13),O(L,zt-.12,bt-.12,.08,n.oakDoor,0,(bt-.12)*.5-.1,.16),O(L,zt+.55,.22,.48,n.lintelStone,0,.04,.22,!0),v.add(L);const pt=D(.505),ut=E(.505,pt+2.28,.05);O(ut,.44,.3,.04,n.c01PlaqueMat,0,0,.01),v.add(ut);const Nt=D(.555),Et=E(.555,Nt,.26);O(Et,2.05,.54,.42,n.lintelStone,0,.2,0,!0),O(Et,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),v.add(Et);const It=D(.725),Jt=3.25,xt=2.38,Ot=E(.725,It,.04);O(Ot,Jt+.18,xt+.12,.14,n.lintelStone,0,xt*.5-.12,.01),O(Ot,Jt,xt,.08,n.c01GarageGateMat,0,xt*.5-.14,.06,!0),v.add(Ot);const qt=(g[0]-x[0])/y,Zt=(g[1]-x[1])/y,Pt=-M,Qt=-_,Xt=[...h.exterior,...d?d.exterior:[]];let Vt=1/0,G=-1/0,yt=1/0,nt=-1/0;for(const[ht,Tt]of Xt){const Lt=ht*qt+Tt*Zt,ne=ht*Pt+Tt*Qt;Lt<Vt&&(Vt=Lt),Lt>G&&(G=Lt),ne<yt&&(yt=ne),ne>nt&&(nt=ne)}const rt={cx:(Vt+G)*.5*qt+(yt+nt)*.5*Pt,cz:(Vt+G)*.5*Zt+(yt+nt)*.5*Qt,ux:qt,uz:Zt,vx:Pt,vz:Qt,lenU:G-Vt,lenV:nt-yt};Ts(i,rt,b,.42,S,R,n,-1,!0);for(const ht of t.parts){if(ht===h||ht===d)continue;const Tt=ht.exterior.map(([re,Kt])=>e(re,Kt)),Lt=Math.max(...Tt),ne=ht.floors<=2?Math.min(b-.6,Lt+.35+ht.floors*2.8):Math.min(b-.15,Lt+.35+ht.floors*2.85);bo(i,ht.exterior,ne,S,3.2)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function Qm(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.6;if(!(M+.95>s))for(let _=0;_<p;_++){const A=(_+1)/(p+1),w=new le;w.position.set(a+d*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,O(w,1,1.38,.08,r.c12DoorStone,0,0,.03),O(w,.74,1.12,.05,r.c12DarkTimber,0,0,.06),O(w,.58,.92,.04,r.darkGlass,0,0,.078),i.add(w)}}}function ar(i,t,e,n,s){const a=t*.5,l=e*.5,u=t-.14*2,h=e-.14*2;O(i,.14,e-.14,.09,s.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),O(i,.14,e-.14,.09,s.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),O(i,t+.04,.14,.11,s.c12WhiteTrim,0,-l+.14*.5,.065,!0);const d=new Ke;d.moveTo(-a,0),d.quadraticCurveTo(0,.11,a,0),d.lineTo(a,.14+.02),d.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),d.closePath();const c=new Z(new _n(d,{depth:.09,bevelEnabled:!1,curveSegments:14}),s.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new Ke;f.moveTo(-u*.5,-h*.5),f.lineTo(u*.5,-h*.5),f.lineTo(u*.5,h*.5),f.quadraticCurveTo(0,h*.5+.11,-u*.5,h*.5),f.closePath();const g=new Z(new Vn(f,12),s.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),O(i,.11,h,.065,s.c12RevealBlueGrey,-u*.5+.055,0,.058),O(i,.11,h,.065,s.c12RevealBlueGrey,u*.5-.055,0,.058),O(i,u,.09,.065,s.c12RevealBlueGrey,0,-h*.5+.045,.058);const x=u-.18,m=h-.14;O(i,x,m,.035,s.c12DarkTimber,0,-.02,.048);const p=(x-.11)*.5,y=m-.14;if(O(i,p,y,.028,s.darkGlass,-p*.5-.018,-.02,.06),O(i,p,y,.028,s.darkGlass,p*.5+.018,-.02,.06),O(i,.04,m-.04,.042,s.c12DarkTimber,0,-.02,.068),O(i,x-.04,.04,.04,s.c12DarkTimber,0,m*.22,.068),n){const M=Math.min(.56,m*.34),_=-h*.5+.04,A=.115;O(i,u-.02,.032,.032,s.iron,0,_+M,A),O(i,u-.02,.026,.026,s.iron,0,_+.04,A);const w=Math.max(5,Math.round(u*6.5));for(let b=0;b<w;b++){const S=(b/(w-1)-.5)*(u-.14);O(i,.02,M,.02,s.iron,S,_+M*.5,A)}}}function tg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,u=e-.14;O(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),O(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const h=new Ke;h.moveTo(-r,0),h.quadraticCurveTo(0,.14,r,0),h.lineTo(r,.14+.03),h.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),h.closePath();const d=new Z(new _n(h,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);d.position.set(0,a-.14,.01),d.castShadow=!0,i.add(d);const c=new Ke;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new Z(new Vn(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),O(i,.14,u,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),O(i,.14,u,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=u-.12;O(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const m=(g-.12)*.5;O(i,m,x*.62,.03,n.darkGlass,-m*.5-.018,.14,.062),O(i,m,x*.62,.03,n.darkGlass,m*.5+.018,.14,.062),O(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const p=t+.14,y=.36;O(i,p,.11,y,n.c12DoorStone,0,-a-.04,y*.5+.02,!0);const M=1,_=-a+.02,A=y-.03;O(i,p-.04,.038,.038,n.iron,0,_+M,A),O(i,p-.04,.03,.03,n.iron,0,_+.09,A);const w=11;for(let b=0;b<w;b++){const R=(b/(w-1)-.5)*(p-.14);O(i,.022,M,.022,n.iron,R,_+M*.5,A)}for(const b of[-.77,p*.5-.03])O(i,.032,.038,y-.05,n.iron,b,_+M,y*.5+.01),O(i,.028,.028,y-.05,n.iron,b,_+.09,y*.5+.01)}function eg(i,t){const u=.41999999999999993,h=1.14-.16,d=new Ke;d.moveTo(-1.52,-1.14),d.lineTo(-1.52,u+.04),d.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),d.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,u+.04),d.lineTo(1.52,-1.14),d.lineTo(1.36,-1.14),d.lineTo(1.36,u),d.bezierCurveTo(1.36,h-.02,1.36*.44,h+.12,0,h+.12),d.bezierCurveTo(-1.36*.44,h+.12,-1.36,h-.02,-1.36,u),d.lineTo(-1.36,-1.14),d.closePath();const c=new Z(new _n(d,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new Ke;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,u),f.bezierCurveTo(1.36,h-.02,1.36*.44,h+.12,0,h+.12),f.bezierCurveTo(-1.36*.44,h+.12,-1.36,h-.02,-1.36,u),f.closePath();const g=new Vn(f,22),x=g.attributes.position,m=g.attributes.uv,p=h+.12- -1.14;for(let E=0;E<x.count;E++){const D=(x.getX(E)+1.36)/2.72,N=(x.getY(E)+1.14)/p;m.setXY(E,D,N)}m.needsUpdate=!0;const y=new Z(g,t.c12LoggiaVaultMat);y.position.set(0,0,.036),i.add(y),O(i,.09,u+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+u)*.5,.068),O(i,.09,u+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+u)*.5,.068);const M=3.14,_=.62;O(i,M,.14,_,t.c12DoorStone,0,-1.14-.05,_*.5+.02,!0),O(i,M+.06,.06,_+.04,t.c12DoorStone,0,-1.14-.02,_*.5+.02,!0);const A=7;for(let E=0;E<A;E++){const N=-1.36+E/(A-1)*2.72;O(i,.16,.16,.46,t.c12DoorStone,N,-1.14-.18,.25,!0),O(i,.14,.16,.28,t.c12DoorStone,N,-1.14-.3,.16,!0)}const w=.96,b=-1.14+.02,R=_-.05;O(i,M-.06,.042,.042,t.iron,0,b+w,R),O(i,M-.06,.032,.032,t.iron,0,b+w-.15,R),O(i,M-.06,.032,.032,t.iron,0,b+.12,R);const S=17;for(let E=0;E<S;E++){const D=E/(S-1),N=(D-.5)*(M-.16),z=Math.sin(D*Math.PI)*.065;if(O(i,.024,w,.024,t.iron,N,b+w*.5,R+z),E%2===1&&E<S-1){const k=new Z(new ws(.068,.012,6,12),t.iron);k.position.set(N,b+w-.075,R+z),i.add(k)}}const v=new Z(new ws(.22,.016,6,16),t.iron);v.position.set(0,b+w*.52,R+.075),i.add(v);for(const E of[-1.53,M*.5-.04])O(i,.038,.042,_-.06,t.iron,E,b+w,_*.5+.01),O(i,.032,.032,_-.06,t.iron,E,b+.12,_*.5+.01),O(i,.024,w,.024,t.iron,E,b+w*.5,_*.5+.01)}function kc(i,t,e,n,s,o,r,a,l){const u=-t.lenV*.5+.92,h=-.35,d=h-u,c=(u+h)*.5,f=1.56,g=n+.05,x=n+1.88,m=n+Math.min(s-.55,2.78),p=x-g,y=new le;y.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),y.rotation.y=l;const M=d*.5;O(y,f,p,d,o,0,g+p*.5,0,!0,!0);const _=1.24,A=1.06,w=n+1.28;O(y,_+.16,A+.16,.1,a.c12DarkTimber,0,w,M+.04,!0),O(y,_,A,.06,a.darkGlass,0,w,M+.08),O(y,.05,A,.075,a.c12DarkTimber,0,w,M+.095),O(y,_+.22,.1,.14,a.c12DarkTimber,0,w-A*.5-.05,M+.08);const b=f*.5+.04,R=new Vn((()=>{const Q=new Ke;return Q.moveTo(-b,x-.04),Q.lineTo(b,x-.04),Q.lineTo(0,m),Q.closePath(),Q})()),S=a.c12DarkTimber.clone();S.side=an;const v=new Z(R,S);v.position.z=M+.05,v.castShadow=!0,y.add(v);const E=v.clone();E.position.z=-d*.5,y.add(E);const D=.62,N=1.18,z=x-.12,k=M+D,B=-d*.5-.18,U=new Ne,F=new Float32Array([-N,z,B,-N,z,k,0,m+.08,k,-N,z,B,0,m+.08,k,0,m+.08,B,N,z,k,N,z,B,0,m+.08,B,N,z,k,0,m+.08,B,0,m+.08,k]),J=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);U.setAttribute("position",new Re(F,3)),U.setAttribute("uv",new Re(J,2)),U.computeVertexNormals();const Y=r.clone();Y.side=an;const H=new Z(U,Y);H.castShadow=!0,H.receiveShadow=!0,y.add(H);const q=k-B,at=new Z(new se(.075,.075,q+.14,6),a.c12DarkTimber);at.rotation.x=Math.PI/2,at.position.set(0,m+.12,(k+B)*.5),y.add(at);const V=Math.hypot(N,m+.08-z),et=Math.atan2(m+.08-z,N);for(const Q of[-1,1]){const it=new Z(new ee(V+.08,.14,.08),a.c12DarkTimber);it.position.set(Q*N*.5,(z+m+.08)*.5-.04,k+.01),it.rotation.z=-Q*et,it.castShadow=!0,y.add(it);const ft=new Z(new ee(.14,.16,.58),a.c12DarkTimber);ft.position.set(Q*(f*.5+.12),x-.18,M+.28),ft.castShadow=!0,y.add(ft);const Mt=new Z(new ee(.11,.42,.11),a.c12DarkTimber);Mt.position.set(Q*(f*.5+.08),x-.42,M+.18),Mt.rotation.x=-.58,y.add(Mt)}i.add(y)}function Vc(i,t,e,n,s,o,r){const a=new le;a.position.set(t,s,o),O(a,.05,.26,.05,r.iron,0,-.04,.03),O(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new Z(new ee(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const u=e*.06,h=n-.04,d=new Z(new nn(.17,.14,4),r.iron);d.rotation.y=Math.PI/4,d.position.set(u,0,h),a.add(d);const c=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new Z(new ee(.16,.21,.16),c);f.position.set(u,-.15,h),a.add(f);const g=new Cs(16758880,0,18,1.7);return g.position.set(u,-.19,h+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function ng(i,t,e,n,s,o){const r=new Map;let a=null;const l=[];let u=-1/0;const h=t.parts.find(I=>I.id.endsWith("_part1")),d=t.parts.find(I=>I.id.endsWith("_part2")),c=t.parts.find(I=>I.id.endsWith("_part3")),f=t.parts.find(I=>I.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(I=>I.id.endsWith("_part5")),x=t.parts.find(I=>I.id.endsWith("_part6")),m=new Set([f,g,x].filter(Boolean));let p=-1,y=-1;for(let I=0;I<f.exterior.length;I++){const st=f.exterior[I],_t=f.exterior[(I+1)%f.exterior.length],St=_t[0]-st[0],wt=_t[1]-st[1],Bt=Math.hypot(St,wt);-St/(Bt||1)>.7&&Bt>y&&(y=Bt,p=I)}const M=f.exterior[p],_=f.exterior[(p+1)%f.exterior.length],A=_[0]-M[0],w=_[1]-M[1],b=Math.hypot(A,w),R=w/b,S=-A/b,v=e(_[0],_[1]),E=e(M[0],M[1]),D=Math.max(v,E)+9.55,z=Math.min(...[...m].flatMap(I=>I.exterior.map(([st,_t])=>e(st,_t))))-3.6,B=(d?Math.max(...d.exterior.map(([I,st])=>e(I,st))):8.73)+5.75,F=(c?Math.max(...c.exterior.map(([I,st])=>e(I,st))):8.89)+1.55,Y=(h?Math.max(...h.exterior.map(([I,st])=>e(I,st))):7.99)+4.9,H=new Rt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),q=new Rt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),at=Mi(n.roofs[1],1,1);for(const I of t.parts){const st=I.exterior;if(!st||st.length<3)continue;const _t=st.map(([At,Ht])=>e(At,Ht)),St=Math.min(..._t),wt=m.has(I),Bt=wt?z:St-3.6;let Dt;wt?Dt=D:I===d?Dt=B:I===c?Dt=F:I===h?Dt=Y:Dt=St+4.5,Dt>u&&(u=Dt),Es(o,t.id,I);for(let At=0;At<st.length;At++){const Ht=st[At],jt=st[(At+1)%st.length],ie=Math.hypot(jt[0]-Ht[0],jt[1]-Ht[1]);if(ie<.05)continue;const ae=I===f&&At===p,te=`${I.id}_e${At}`,kt=(jt[1]-Ht[1])/ie,Se=-(jt[0]-Ht[0])/ie,he=(Ht[0]+jt[0])*.5,Ue=(Ht[1]+jt[1])*.5,fn=e(he,Ue),Ve=ae?3.2:3.6,cn=ae?H:q,Ae=Pn(Ht,jt,Bt,Dt,Ve,!1),Oe=new Z(Ae,cn);Oe.castShadow=!0,Oe.receiveShadow=!0,Oe.userData={buildingId:t.id,wallKey:te,isMainFacade:ae},i.add(Oe),s.push(Oe);const en=Pn(Ht,jt,fn-.15,Dt,Ve,!0),We=new Z(en,new Rt({visible:!1}));We.position.set(kt*.04,0,Se*.04),We.visible=!1,We.userData={buildingId:t.id,wallKey:te,isPhotoOverlay:!0},i.add(We);const Je=new le;if(Je.userData={buildingId:t.id,wallKey:te,isFacadeDetail:!0,isMainDetail:ae},!ae&&!(I===f&&At===3||I===g&&(At===0||At===2)||I===x&&At===0||I===c&&(At===1||At===2||At===3)||I===d&&(At===4||At===5)||I===h&&(At===1||At===2||At===3))&&!(I===f&&At===0||I===g&&At===3||I===x&&At===3)&&!(I===d&&At===1)&&!(I===c&&At===0)&&!(I===f&&At===2)&&ie>=3.8&&I!==c){const Hl=(e(Ht[0],Ht[1])+e(jt[0],jt[1]))*.5;Qm(Je,Ht,jt,Hl,Dt,Math.min(I.floors,3),n)}i.add(Je);const ba={wallKey:te,label:ae?`Fachada principal (Sur) · ${ie.toFixed(1).replace(".",",")} m`:bs(kt,Se,ie),mesh:Oe,overlayMesh:We,decGroup:Je,width:ie,height:Dt-(fn-.15),midX:he,midZ:Ue,midGroundY:fn,nx:kt,nz:Se,hasPhoto:!1,photoDataUrl:null};r.set(te,ba),ae&&(a=ba)}}const V=a.decGroup,{fYaw:et,placeOnFacade:Q,groundAtS:it}=bn(M,_,R,S,e),ft=Math.min(v,E)-.55,Mt=D-.36,mt=24,Ut=(Mt-ft)/mt;for(let I=0;I<mt;I++){const st=I%2===0?n.c12QuoinRed:n.c12WhiteTrim,_t=ft+(I+.5)*Ut,St=Ut*.99,wt=Q(0,_t,0);O(wt,.62,St,.09,st,.31,0,.04,!0),O(wt,.09,St,.3,st,-.02,0,-.1,!0),V.add(wt);const Bt=Q(1,_t,0);O(Bt,.62,St,.09,st,-.31,0,.04,!0),O(Bt,.09,St,.3,st,.02,0,-.1,!0),V.add(Bt)}const ot=D-6.32,$=D-3.22,P=Q(.5,ot,.035);O(P,b-1.2,.22,.06,n.c12ImpostaMat,0,0,0),V.add(P);const dt=Q(.5,$,.035);O(dt,b-1.2,.22,.06,n.c12ImpostaMat,0,0,0),V.add(dt);const lt=Q(.5,D-.14,.24);O(lt,b+.88,.16,.56,n.c12WhiteTrim,0,0,0),V.add(lt);const gt=Q(.5,D-.42,.06),vt=new Z(new Tn(b-.1,.3),n.c12DentilMat);gt.add(vt),V.add(gt);const zt=Q(.5,D-.18,.48),bt=new Z(new se(.055,.055,b+.96,8),n.c12GutterMetal);bt.rotation.z=Math.PI/2,zt.add(bt),V.add(zt);const L=it(.946),T=D-.36,j=T-(L-.1),ct=Q(.946,(T+L-.1)*.5,.11);ct.add(new Z(new se(.045,.045,j,8),n.c12GutterMetal)),V.add(ct);const pt=Q(.946,D-.27,.29),ut=new Z(new se(.042,.042,.42,8),n.c12GutterMetal);ut.rotation.x=1.12,pt.add(ut),V.add(pt);const Nt=it(.015),Et=T-(Nt-.1),It=Q(.015,(T+Nt-.1)*.5,.1);It.add(new Z(new se(.036,.036,Et,8),n.c12GutterMetal)),V.add(It);const Jt=D-4.76,xt=D-1.78,Ot=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const I of Ot){const st=Q(I.s,it(I.s)+1.48,.02);ar(st,I.gw,I.gh,!1,n),V.add(st);const _t=Q(I.s,Jt,.02);ar(_t,I.uw,I.uh,!0,n),V.add(_t);const St=Q(I.s,xt,.02);ar(St,I.uw,I.uh,!0,n),V.add(St)}const qt=.475,Zt=it(qt),Pt=Q(qt,Zt,.02),Qt=1.22,Xt=2.34;O(Pt,.2,Xt+.14,.14,n.c12DoorStone,-Qt*.5-.1,(Xt+.14)*.5-.12,.06,!0),O(Pt,.2,Xt+.14,.14,n.c12DoorStone,Qt*.5+.1,(Xt+.14)*.5-.12,.06,!0),O(Pt,Qt+.4,.22,.15,n.c12DoorStone,0,Xt+.02,.065,!0),O(Pt,Qt,Xt,.05,n.belfryDark,0,Xt*.5-.1,.032),O(Pt,Qt-.1,Xt-.08,.05,n.c12DarkTimber,0,Xt*.5-.1,.045),O(Pt,Qt*.5-.12,Xt*.42,.03,n.belfryDark,-Qt*.24,Xt*.65,.062),O(Pt,Qt*.5-.12,Xt*.42,.03,n.belfryDark,Qt*.24,Xt*.65,.062),O(Pt,Qt+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),O(Pt,.36,.18,.04,n.c12Plaque11A,0,Xt+.28,.055),V.add(Pt);const Vt=Q(qt,ot+1.38,.02);tg(Vt,1.46,2.46,n),V.add(Vt);const G=Q(qt,$+1.32,.02);eg(G,n),V.add(G);const yt=(M[0]-_[0])/b,nt=(M[1]-_[1])/b,rt=-R,ht=-S,Tt=[...m].flatMap(I=>I.exterior);let Lt=1/0,ne=-1/0,re=1/0,Kt=-1/0;for(const[I,st]of Tt){const _t=I*yt+st*nt,St=I*rt+st*ht;_t<Lt&&(Lt=_t),_t>ne&&(ne=_t),St<re&&(re=St),St>Kt&&(Kt=St)}const ce={cx:(Lt+ne)*.5*yt+(re+Kt)*.5*rt,cz:(Lt+ne)*.5*nt+(re+Kt)*.5*ht,ux:yt,uz:nt,vx:rt,vz:ht,lenU:ne-Lt,lenV:Kt-re},Te=Math.min(3.5,Math.max(1.5,ce.lenV*.5*.64));Ts(i,ce,D,.64,at,q,n,-1,!1),kc(i,ce,(.24-.5)*ce.lenU,D,Te,q,at,n,et),kc(i,ce,(.77-.5)*ce.lenU,D,Te,q,at,n,et);const be=(g&&r.get(`${g.id}_e3`)||a).decGroup,Ce=[33.54,-37.32],Ge=[31.21,-27.17],Xe=Math.hypot(Ge[0]-Ce[0],Ge[1]-Ce[1]),Ye=(Ge[1]-Ce[1])/Xe,ke=-(Ge[0]-Ce[0])/Xe,ze=bn(Ce,Ge,Ye,ke,e),Wt=ze.groundAtS(.42),ue=D+2.45,ye=ze.placeOnFacade(.42,(ue+Wt-.1)*.5,.1);ye.add(new Z(new se(.045,.045,ue-(Wt-.1),8),n.c12GutterMetal)),be.add(ye);const Ct=.62,$t=ze.groundAtS(Ct),Yt=ze.placeOnFacade(Ct,$t,.03);O(Yt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),O(Yt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),O(Yt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),be.add(Yt);const oe=ze.groundAtS(.77),fe=ze.placeOnFacade(.77,oe+1.35,.03);O(fe,.4,.9,.08,n.c12DoorStone,0,0,.02),O(fe,.26,.78,.08,n.belfryDark,0,0,.035),be.add(fe);const pe=ze.placeOnFacade(Ct,Jt,.03);O(pe,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),O(pe,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),O(pe,.88,1.66,.07,n.belfryDark,0,0,.025),O(pe,.78,1.56,.04,n.darkGlass,0,0,.04),O(pe,.92,.03,.03,n.iron,0,-.45,.1),be.add(pe);const C=ze.placeOnFacade(Ct,xt-.1,.03);O(C,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),O(C,1.1,2.04,.07,n.belfryDark,0,0,.025),O(C,1,1.94,.04,n.c12DarkTimber,0,0,.042),O(C,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),O(C,1.26,.036,.036,n.iron,0,-.06,.36),O(C,1.26,.03,.03,n.iron,0,-.92,.36);for(let I=0;I<9;I++){const st=(I/8-.5)*1.18;O(C,.022,.94,.022,n.iron,st,-.52,.36)}for(const I of[-.61,.61])O(C,.03,.036,.36,n.iron,I,-.06,.18);be.add(C);const X=ze.placeOnFacade(.56,D+1.25,.03);O(X,.78,.14,.12,n.c12DoorStone,0,.55,.04),O(X,.6,.98,.07,n.belfryDark,0,0,.03),be.add(X);const K=ze.placeOnFacade(.96,ze.groundAtS(.96)+3.45,.04);l.push(Vc(K,0,1,.58,0,0,n)),be.add(K);const tt=r.get(`${f.id}_e2`);if(tt){const I=f.exterior[2],st=f.exterior[3],_t=Math.hypot(st[0]-I[0],st[1]-I[1]),St=bn(I,st,(st[1]-I[1])/_t,-(st[0]-I[0])/_t,e),wt=St.placeOnFacade(.75,St.groundAtS(.75)+3.85,.04);l.push(Vc(wt,0,-1,.56,0,0,n)),tt.decGroup.add(wt)}if(d){const I=d.exterior[5],st=d.exterior[0],_t=Math.hypot(st[0]-I[0],st[1]-I[1]),St=(st[0]-I[0])/_t,wt=(st[1]-I[1])/_t,Bt=-wt,Dt=St;let At=1/0,Ht=-1/0,jt=1/0,ie=-1/0;for(const[kt,Se]of d.exterior){const he=kt*St+Se*wt,Ue=kt*Bt+Se*Dt;he<At&&(At=he),he>Ht&&(Ht=he),Ue<jt&&(jt=Ue),Ue>ie&&(ie=Ue)}const ae={cx:(At+Ht)*.5*St+(jt+ie)*.5*Bt,cz:(At+Ht)*.5*wt+(jt+ie)*.5*Dt,ux:St,uz:wt,vx:Bt,vz:Dt,lenU:Ht-At,lenV:ie-jt};Ts(i,ae,B,.62,at,q,n,-1,!1);const te=r.get(`${d.id}_e1`);if(te){const kt=d.exterior[1],Se=d.exterior[2],he=Math.hypot(Se[0]-kt[0],Se[1]-kt[1]),Ue=bn(kt,Se,(Se[1]-kt[1])/he,-(Se[0]-kt[0])/he,e);for(const cn of[.28,.72]){const Ae=Ue.groundAtS(cn),Oe=Ue.placeOnFacade(cn,Ae+3.05,.03);O(Oe,1.06,.16,.12,n.c12DoorStone,0,1,.04),O(Oe,.94,1.85,.07,n.belfryDark,0,0,.03),O(Oe,.88,1.78,.05,n.c12DarkTimber,0,0,.045),te.decGroup.add(Oe);const en=Ue.placeOnFacade(cn,Ae+.9,.03);O(en,.94,1.45,.07,n.belfryDark,0,0,.03),te.decGroup.add(en)}const fn=Ue.placeOnFacade(.5,B+.85,.03);O(fn,.28,.72,.07,n.belfryDark,0,0,.03),te.decGroup.add(fn);const Ve=Ue.placeOnFacade(.5,Ue.groundAtS(.5)+.65,.35);O(Ve,he*.82,.04,.04,n.iron,0,.5,0),O(Ve,he*.82,.035,.035,n.iron,0,-.35,0);for(let cn=0;cn<19;cn++){const Ae=(cn/18-.5)*(he*.8);O(Ve,.022,.88,.022,n.iron,Ae,.08,0)}te.decGroup.add(Ve)}}if(c){const I=new Ke;c.exterior.forEach(([wt,Bt],Dt)=>{Dt===0?I.moveTo(wt,-Bt):I.lineTo(wt,-Bt)}),I.closePath();const st=new Vn(I);st.rotateX(-Math.PI/2);const _t=new Z(st,n.c12DoorStone);_t.position.y=F+.02,_t.receiveShadow=!0,i.add(_t);const St=r.get(`${c.id}_e0`);if(St){const wt=c.exterior[0],Bt=c.exterior[1],Dt=Math.hypot(Bt[0]-wt[0],Bt[1]-wt[1]),Ht=bn(wt,Bt,(Bt[1]-wt[1])/Dt,-(Bt[0]-wt[0])/Dt,e).placeOnFacade(.5,F+.56,.08);O(Ht,Dt-.14,.04,.04,n.iron,0,.52,0),O(Ht,Dt-.14,.035,.035,n.iron,0,-.46,0);const jt=15;for(let ie=0;ie<jt;ie++){const ae=(ie/(jt-1)-.5)*(Dt-.24);O(Ht,.024,1.06,.024,n.iron,ae,.02,0)}St.decGroup.add(Ht)}}return h&&bo(i,h.exterior,Y,at,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(u,D+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function ig(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let y=1;y<Math.min(o,3);y++){const M=n+y*2.95+.65;if(!(M+.95>s))for(let _=0;_<p;_++){const A=(_+1)/(p+1),w=new le;w.position.set(a+d*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,O(w,1.02,1.32,.08,r.c14CutStone,0,0,.03),O(w,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(w)}}}function sg(i,t,e,n,s,o){const r=new le;r.position.set(t,e,n);const a=new Z(new se(.48,.72,3.2,14),s);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new Z(new se(.42,.44,.44,12),o);l.position.y=2.86,r.add(l);const u=new Z(new se(.56,.5,.14,14),s);u.position.y=2.64,r.add(u);for(let m=0;m<6;m++){const p=m/6*Math.PI*2,y=Math.cos(p)*.47,M=Math.sin(p)*.47;for(const _ of[-.42,.42]){const A=new Z(new ee(.08,.48,.08),s);A.position.set(y,2.86,M),A.rotation.y=-p,A.rotation.x=_,r.add(A)}}const h=new Z(new se(.78,.84,.18,14),s);h.position.y=3.16,h.castShadow=!0,r.add(h);const d=new Z(new se(.42,.78,.22,14),s);d.position.y=3.34,d.castShadow=!0,r.add(d);const c=new Z(new se(.14,.18,.24,10),s);c.position.y=3.55,r.add(c);const f=new Z(new se(.075,.12,.26,10),s);f.position.y=3.78,r.add(f);const g=new Z(new nn(.13,.36,10),s);g.position.y=4.06,r.add(g);const x=new Z(new $e(.08,8,8),s);x.position.y=4.24,r.add(x),i.add(r)}function og(i,t,e,n,s,o){const r=new Map;let a=null,l=null,u=-1/0;const h=t.parts.find(Wt=>Wt.id.endsWith("_part1"))||t.parts[0],d=t.parts.find(Wt=>Wt.id.endsWith("_part2")),c=t.parts.find(Wt=>Wt.id.endsWith("_part3")),f=new Set([h,d,c].filter(Boolean));let g=-1,x=-1;for(let Wt=0;Wt<h.exterior.length;Wt++){const ue=h.exterior[Wt],ye=h.exterior[(Wt+1)%h.exterior.length],Ct=ye[0]-ue[0],$t=ye[1]-ue[1],Yt=Math.hypot(Ct,$t);$t/(Yt||1)<-.7&&Yt>x&&(x=Yt,g=Wt)}const m=h.exterior[g],p=h.exterior[(g+1)%h.exterior.length],y=p[0]-m[0],M=p[1]-m[1],_=Math.hypot(y,M),A=M/_,w=-y/_,b=e(p[0],p[1]),R=e(m[0],m[1]),S=Math.max(b,R)+9.15,v=new Rt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),E=Mi(n.c14DarkRoof,1,1);for(const Wt of t.parts){const ue=Wt.exterior;if(!ue||ue.length<3)continue;const ye=ue.map(([fe,pe])=>e(fe,pe)),Ct=Math.min(...ye),$t=Math.max(...ye),Yt=Ct-3.6;let oe;f.has(Wt)?oe=S:oe=Math.min(S-.55,$t+.35+Math.max(1,Wt.floors)*2.65),oe>u&&(u=oe),Es(o,t.id,Wt);for(let fe=0;fe<ue.length;fe++){const pe=ue[fe],C=ue[(fe+1)%ue.length],X=Math.hypot(C[0]-pe[0],C[1]-pe[1]);if(X<.05)continue;const K=Wt===h&&fe===g,tt=`${Wt.id}_e${fe}`,I=(C[1]-pe[1])/X,st=-(C[0]-pe[0])/X,_t=(pe[0]+C[0])*.5,St=(pe[1]+C[1])*.5,wt=e(_t,St),Bt=Pn(pe,C,Yt,oe,3.6,!1),Dt=new Z(Bt,v);Dt.castShadow=!0,Dt.receiveShadow=!0,Dt.userData={buildingId:t.id,wallKey:tt,isMainFacade:K},i.add(Dt),s.push(Dt);const At=Pn(pe,C,wt-.15,oe,3.6,!0),Ht=new Z(At,new Rt({visible:!1}));Ht.position.set(I*.04,0,st*.04),Ht.visible=!1,Ht.userData={buildingId:t.id,wallKey:tt,isPhotoOverlay:!0},i.add(Ht);const jt=new le;if(jt.userData={buildingId:t.id,wallKey:tt,isFacadeDetail:!0,isMainDetail:K},!K&&X>=3.6&&!(Wt===h&&fe===4||Wt===d&&(fe===1||fe===3)||Wt===c&&fe===2)){const te=(e(pe[0],pe[1])+e(C[0],C[1]))*.5;ig(jt,pe,C,te,oe,Math.min(Wt.floors,3),n)}i.add(jt);const ie={wallKey:tt,label:K?`Fachada principal (Oeste) · ${X.toFixed(1).replace(".",",")} m`:bs(I,st,X),mesh:Dt,overlayMesh:Ht,decGroup:jt,width:X,height:oe-(wt-.15),midX:_t,midZ:St,midGroundY:wt,nx:I,nz:st,hasPhoto:!1,photoDataUrl:null};r.set(tt,ie),K&&(a=ie)}}const D=a.decGroup,{placeOnFacade:N,groundAtS:z}=bn(m,p,A,w,e),k=b-.3,B=S-.35,U=13,F=(B-k)/U;for(let Wt=0;Wt<U;Wt++){const ue=Wt%2===0?.44:.28,ye=k+(Wt+.5)*F,Ct=N(.018,ye,.035);O(Ct,ue,F*.86,.08,n.c14CutStone,0,0,0,!0),D.add(Ct)}const J=B-k,Y=N(.015,(k+B)*.5,.12),H=new Z(new se(.044,.044,J,8),n.iron);Y.add(H),D.add(Y);const q=N(.03,S-3.55,.05);O(q,.05,.24,.05,n.iron,0,-.04,.04),O(q,.04,.04,.56,n.iron,-.08,.06,.28);const at=new Z(new nn(.18,.14,4),n.iron);at.rotation.y=Math.PI/4,at.position.set(-.08,0,.52),q.add(at);const V=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),et=new Z(new ee(.16,.2,.16),V);et.position.set(-.08,-.14,.52),q.add(et);const Q=new Cs(16758880,0,18,1.7);Q.position.set(-.08,-.18,.65),q.add(Q),D.add(q),l={glassMat:V,light:Q};for(let Wt=0;Wt<18;Wt++){const ue=.04+Wt/17*.92,ye=N(ue,S-.28,.18);O(ye,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),O(ye,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),D.add(ye)}const it=S-4.7,ft=S-1.85,Mt=z(.19),mt=N(.19,Mt+1.15,.03);O(mt,.22,.62,.08,n.c14CutStone,0,0,.01),O(mt,.12,.5,.09,n.belfryDark,0,0,.02),D.add(mt);const Ut=N(.14,it,.02);O(Ut,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),O(Ut,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),O(Ut,.88,1.58,.06,n.c14WarmSlats,0,0,.03),D.add(Ut);const ot=z(.4),$=N(.4,ot,.03);O($,1.52,2.24,.08,n.belfryDark,0,1.02,.02),O($,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),O($,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),O($,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),O($,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const P=new Ke;P.absarc(0,0,1.06,0,Math.PI,!1),P.lineTo(-.74,0),P.absarc(0,0,.74,Math.PI,0,!0),P.closePath();const dt=new _n(P,{depth:.26,bevelEnabled:!1,curveSegments:20}),lt=new Z(dt,n.c14CutStone);lt.position.set(0,1.52,-.05),lt.castShadow=!0,lt.receiveShadow=!0,$.add(lt),O($,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const Wt of[-.9,.9]){O($,.32,.16,.28,n.c14CutStone,Wt,2.82,.09,!0);const ue=new Z(new nn(.18,.62,4),n.c14CutStone);ue.rotation.y=Math.PI/4,ue.position.set(Wt,3.2,.09),ue.castShadow=!0,$.add(ue);const ye=new Z(new $e(.055,7,7),n.c14CutStone);ye.position.set(Wt,3.53,.09),$.add(ye)}O($,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),D.add($);const gt=N(.4,it,.02);O(gt,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),O(gt,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),O(gt,1.22,1.66,.05,n.c01WarmWood,0,0,.025),O(gt,.48,.96,.04,n.darkGlass,-.28,-.26,.042),O(gt,.48,.96,.04,n.darkGlass,.28,-.26,.042),O(gt,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),O(gt,1.2,.56,.065,n.c14SageBlind,0,.5,.06),O(gt,1.22,.032,.032,n.iron,0,-.58,.11),D.add(gt);const vt=N(.4,ft,.02),zt=1.26,bt=1.2,L=.24;O(vt,zt,L,.14,n.c14CutStone,0,bt*.5-L*.5,.05,!0),O(vt,zt,L,.16,n.c14CutStone,0,-bt*.5+L*.5,.06,!0),O(vt,L,bt-L*2,.14,n.c14CutStone,-zt*.5+L*.5,0,.05,!0),O(vt,L,bt-L*2,.14,n.c14CutStone,zt*.5-L*.5,0,.05,!0),O(vt,.78,.72,.04,n.darkGlass,0,0,.03),O(vt,.05,.72,.055,n.c01WarmWood,0,0,.048),O(vt,.78,.05,.055,n.c01WarmWood,0,0,.048),O(vt,.58,.16,.09,n.c14CutStone,0,-.92,.04),D.add(vt);const T=4,j=.5,ct=.98,pt=(ct-j)/T*_;for(let Wt=0;Wt<T;Wt++){const ue=j+(Wt+.5)/T*(ct-j),ye=z(ue),Ct=N(ue,ye,.25);O(Ct,pt+.06,.62,.46,v,0,.16,0,!0),O(Ct,pt+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),D.add(Ct)}const ut=N(.77,it,.02);O(ut,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),O(ut,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),O(ut,.96,1.58,.06,n.c14WarmSlats,0,0,.03),O(ut,.98,.032,.032,n.iron,0,-.58,.11),D.add(ut);const Nt=N(.77,ft-.05,.02),Et=1.52,It=2.18;O(Nt,.16,It-.25,.14,n.c14CutStone,-Et*.5-.04,-.1,.05,!0),O(Nt,.16,It-.25,.14,n.c14CutStone,Et*.5+.04,-.1,.05,!0);const Jt=new Ke;Jt.moveTo(-.88,0),Jt.quadraticCurveTo(0,.34,Et*.5+.12,0),Jt.lineTo(Et*.5+.12,.22),Jt.quadraticCurveTo(0,.56,-.88,.22),Jt.closePath();const xt=new Z(new _n(Jt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);xt.position.set(0,It*.5-.24,-.02),xt.castShadow=!0,Nt.add(xt),O(Nt,Et-.08,It-.12,.06,n.c14WarmSlats,0,-.06,.03),O(Nt,Et+.24,.12,.24,n.c14CutStone,0,-It*.5,.09,!0);const Ot=1.02,qt=-It*.5+.06;O(Nt,Et+.04,.04,.04,n.iron,0,qt+Ot,.12),O(Nt,Et+.04,.035,.035,n.iron,0,qt+.08,.12);for(let Wt=0;Wt<11;Wt++){const ue=(Wt/10-.5)*(Et-.08);O(Nt,.024,Ot,.024,n.iron,ue,qt+Ot*.5,.12)}D.add(Nt);const Zt=(m[0]-p[0])/_,Pt=(m[1]-p[1])/_,Qt=-A,Xt=-w,Vt=[...f].flatMap(Wt=>Wt.exterior);let G=1/0,yt=-1/0,nt=1/0,rt=-1/0;for(const[Wt,ue]of Vt){const ye=Wt*Zt+ue*Pt,Ct=Wt*Qt+ue*Xt;ye<G&&(G=ye),ye>yt&&(yt=ye),Ct<nt&&(nt=Ct),Ct>rt&&(rt=Ct)}const ht={cx:(G+yt)*.5*Zt+(nt+rt)*.5*Qt,cz:(G+yt)*.5*Pt+(nt+rt)*.5*Xt,ux:Zt,uz:Pt,vx:Qt,vz:Xt,lenU:yt-G,lenV:rt-nt};Ts(i,ht,S,.44,E,v,n,-1,!1);const Tt=ht.lenV*.5+.48,Lt=ht.lenU*.5+.48,ne=Math.min(3.5,Math.max(1.5,ht.lenV*.5*.44)),re=(Wt,ue,ye)=>[ht.cx+Wt*Zt+ue*Qt,ye,ht.cz+Wt*Pt+ue*Xt],Kt=re(0,-Tt+.02,S-.14),ce=new Z(new se(.06,.06,Lt*2,8),n.iron);ce.rotation.z=Math.PI/2,ce.rotation.y=Math.atan2(-Pt,Zt),ce.position.set(Kt[0],Kt[1],Kt[2]),i.add(ce);const Te=-ht.lenU*.29,Fe=-ht.lenV*.24,be=re(Te,Fe,S+ne*.46);sg(i,be[0],be[1],be[2],n.c14CutStone,n.belfryDark);const Ce=ht.lenU*.17,Ge=-ht.lenV*.22,Xe=re(Ce,Ge,S+ne*.5),Ye=new le;Ye.position.set(Xe[0],Xe[1],Xe[2]);const ke=new Z(new se(.1,.1,2.85,10),n.c14SteelFlue);ke.position.y=1.1,ke.castShadow=!0,Ye.add(ke);const ze=new Z(new nn(.22,.16,10),n.c14SteelFlue);ze.position.y=2.66,Ye.add(ze),i.add(Ye);for(const Wt of t.parts){if(f.has(Wt))continue;const ue=Wt.exterior.map(([$t,Yt])=>e($t,Yt)),ye=Math.max(...ue),Ct=Math.min(S-.55,ye+.35+Math.max(1,Wt.floors)*2.65);bo(i,Wt.exterior,Ct,E,3.4)}return{walls:r,mainFacade:a,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (portada de piedra y espantabrujas)"}}function rg(i,t,e,n,s,o,r){const[a,l]=t,[u,h]=e,d=u-a,c=h-l,f=Math.hypot(d,c);if(f<3.6||o<1)return;const g=c/f,x=-d/f,m=Math.atan2(g,x),p=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let y=1;y<Math.min(o,2);y++){const M=n+y*2.85+.55;if(!(M+.9>s))for(let _=0;_<p;_++){const A=(_+1)/(p+1),w=new le;w.position.set(a+d*A+g*.03,M,l+c*A+x*.03),w.rotation.y=m,O(w,1,1.32,.08,r.lintelStone,0,0,.03),O(w,.76,1.06,.05,r.darkTimber,0,0,.055),O(w,.6,.88,.04,r.darkGlass,0,0,.072),i.add(w)}}}function ag(i,t,e,n,s,o){const[r,a]=t,[l,u]=e,h=l-r,d=u-a,c=Math.hypot(h,d);if(c<4.5)return;const f=d/c,g=-h/c,x=Math.atan2(f,g),m=c>11?3:2;for(const p of[n+2.1,n+4.85])if(!(p+1.1>s))for(let y=0;y<m;y++){const M=(y+1)/(m+1),_=new le;_.position.set(r+h*M+f*.03,p,a+d*M+g*.03),_.rotation.y=x,O(_,.94,1.5,.06,o.c15LightWood,0,0,.03),O(_,.76,1.32,.05,o.darkGlass,0,0,.048),O(_,.04,1.32,.06,o.c15LightWood,0,0,.06),O(_,1.08,.12,.22,o.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(_)}}function ao(i,t,e,n,s,o){const r=new le;r.position.set(t,e,n);const a=new Z(new se(.19*s,.13*s,.28*s,8),o.c15PotClay);a.position.y=.14*s,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[u,h,d,c]of l){const f=new Z(new Wi(c*s,0),o.c15Foliage);f.position.set(u*s,h*s,d*s),f.castShadow=!0,r.add(f)}i.add(r)}function Wc(i,t,e,n){const s=new le;O(s,.05,.28,.05,n.iron,0,-.04,.03),O(s,.04,.04,e,n.iron,t*.08,.06,e*.5);const o=new Z(new ee(.03,.26,.03),n.iron);o.position.set(t*.05,-.03,e*.38),o.rotation.x=.72,s.add(o);const r=t*.08,a=e-.04,l=new Z(new nn(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),s.add(l);const u=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new Z(new ee(.17,.23,.17),u);h.position.set(r,-.16,a),s.add(h);const d=new Cs(16758880,0,18,1.7);return d.position.set(r,-.2,a+.16),s.add(d),i.add(s),{glassMat:u,light:d}}function cg(i,t,e,n,s,o){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,u=Math.max(.8,a-l),h=(k,B,U)=>[t.cx+k*t.ux+B*t.vx,U,t.cz+k*t.uz+B*t.vz],d=h(-u,0,e+n),c=h(+u,0,e+n),f=h(-a,-l,e-.16),g=h(+a,-l,e-.16),x=h(-a,+l,e-.16),m=h(+a,+l,e-.16),p=Math.hypot(l,n+.16),y=a*2/3.2,M=u*2/3.2,_=l*2/3.2,A=p/2.6,w=(y-M)*.5,b=new Ne,R=new Float32Array([...f,...g,...c,...f,...c,...d,...m,...x,...d,...m,...d,...c,...x,...f,...d,...g,...m,...c]),S=new Float32Array([0,0,y,0,w+M,A,0,0,w+M,A,w,A,0,0,y,0,w+M,A,0,0,w+M,A,w,A,0,0,_,0,_*.5,A,0,0,_,0,_*.5,A]);b.setAttribute("position",new Re(R,3)),b.setAttribute("uv",new Re(S,2)),b.computeVertexNormals();const v=s.clone();v.side=an;const E=new Z(b,v);E.castShadow=!0,E.receiveShadow=!0,i.add(E);const D=(k,B,U)=>{const F=new W(...k),J=new W(...B),Y=new W().subVectors(J,F),H=Y.length(),q=new Z(new se(U,U,H+.08,6),o.iron);q.position.copy(F).add(J).multiplyScalar(.5),q.quaternion.setFromUnitVectors(new W(0,1,0),Y.normalize()),i.add(q)};D(d,c,.11),D(d,f,.075),D(d,x,.075),D(c,g,.075),D(c,m,.075),D(f,g,.065),D(x,m,.065),D(f,x,.065),D(g,m,.065);const N=new le;N.position.set(t.cx,0,t.cz),N.rotation.y=Math.atan2(-t.uz,t.ux),O(N,t.lenU+1.24,.14,t.lenV+1.24,o.c15EaveSoffit,0,e-.1,0,!1,!0);const z=(k,B,U,F)=>{for(let J=0;J<k;J++){const H=((J+.5)/k-.5)*(B-.5),q=new le;U==="u"?(q.position.set(H,e-.24,F*(t.lenV*.5+.26)),O(q,.13,.15,.62,o.c15CorbelWood,0,.04,F*.04,!0),O(q,.12,.14,.38,o.c15CorbelWood,0,-.09,-F*.08,!0)):(q.position.set(F*(t.lenU*.5+.26),e-.24,H),O(q,.62,.15,.13,o.c15CorbelWood,F*.04,.04,0,!0),O(q,.38,.14,.12,o.c15CorbelWood,-F*.08,-.09,0,!0)),N.add(q)}};z(15,t.lenU,"u",-1),z(15,t.lenU,"u",1),z(10,t.lenV,"v",-1),z(10,t.lenV,"v",1);for(const k of[-u+.25,u-.25]){const B=new le;B.position.set(k,e+n-.25,0),O(B,.72,1.75,.62,o.darkTimber,0,.65,0,!0),O(B,.78,.28,.68,o.belfryDark,0,1.38,0);const U=new Z(new nn(.62,.36,4),o.iron);U.rotation.y=Math.PI/4,U.scale.set(1.15,1,.95),U.position.y=1.66,U.castShadow=!0,B.add(U),N.add(B)}i.add(N)}function Oi(i,t,e,n,s,o=!0){O(i,t,e,.04,s.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(O(i,r,a,.032,s.darkGlass,0,0,.042),O(i,.04,a,.04,s.c15LightWood,0,0,.056),O(i,r,.035,.04,s.c15LightWood,0,-.05,.056),n>0){const l=a*n;O(i,r+.02,l,.045,s.c15RolledBlind,0,a*.5-l*.5,.062)}o&&O(i,t+.12,.1,.16,s.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function lg(i,t,e,n,s,o){const r=new Map;let a=null;const l=[];let u=-1/0;const h=t.parts.find(Ct=>Ct.id.endsWith("_part1"))||t.parts[0];t.parts.find(Ct=>Ct.id.endsWith("_part2"));const d=t.parts.find(Ct=>Ct.id.endsWith("_part3")),c=t.parts.find(Ct=>Ct.id.endsWith("_part4")),f=t.parts.find(Ct=>Ct.id.endsWith("_part5")),g=t.parts.find(Ct=>Ct.id.endsWith("_part6")),x=new Rt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),m={...n,c15SalmonPlinthMat:x},p=new Rt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),y=Mi(n.c14DarkRoof,1,1),M=n.stones[1],_=new Rt({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),A=Mi(n.roofs[0],1,1);let w=-1,b=-1,R=-1,S=-1;for(let Ct=0;Ct<h.exterior.length;Ct++){const $t=h.exterior[Ct],Yt=h.exterior[(Ct+1)%h.exterior.length],oe=Yt[0]-$t[0],fe=Yt[1]-$t[1],pe=Math.hypot(oe,fe),C=fe/(pe||1),X=-oe/(pe||1);C>.7&&pe>b&&(b=pe,w=Ct),X<-.7&&pe>S&&(S=pe,R=Ct)}const v=h.exterior[w],E=h.exterior[(w+1)%h.exterior.length],D=(E[1]-v[1])/b,N=-(E[0]-v[0])/b,z=h.exterior[R],k=h.exterior[(R+1)%h.exterior.length],B=(k[1]-z[1])/S,U=-(k[0]-z[0])/S,F=e(E[0],E[1]),J=e(v[0],v[1]),Y=Math.max(F,J)+.36,H=Y+6.35,q=Y+3.16,V=Math.min(...h.exterior.map(([Ct,$t])=>e(Ct,$t)))-3.6;{const Ct=h.exterior;u=Math.max(u,H),Es(o,t.id,{exterior:Ct,holes:[]});for(let $t=0;$t<Ct.length;$t++){const Yt=Ct[$t],oe=Ct[($t+1)%Ct.length],fe=Math.hypot(oe[0]-Yt[0],oe[1]-Yt[1]);if(fe<.05)continue;const pe=$t===w,C=$t===R,X=`${h.id}_e${$t}`,K=(oe[1]-Yt[1])/fe,tt=-(oe[0]-Yt[0])/fe,I=(Yt[0]+oe[0])*.5,st=(Yt[1]+oe[1])*.5,_t=e(I,st),St=Pn(Yt,oe,V,H,3.6,!1),wt=new Z(St,p);wt.castShadow=!0,wt.receiveShadow=!0,wt.userData={buildingId:t.id,wallKey:X,isMainFacade:pe},i.add(wt),s.push(wt);const Bt=Pn(Yt,oe,_t-.15,H,3.6,!0),Dt=new Z(Bt,new Rt({visible:!1}));Dt.position.set(K*.04,0,tt*.04),Dt.visible=!1,Dt.userData={buildingId:t.id,wallKey:X,isPhotoOverlay:!0},i.add(Dt);const At=new le;if(At.userData={buildingId:t.id,wallKey:X,isFacadeDetail:!0,isMainDetail:pe},!pe&&!C&&fe>=4.5){const jt=bn(Yt,oe,K,tt,e),ie=15.22,ae=Math.min(e(Yt[0],Yt[1]),e(oe[0],oe[1]))-.5,te=jt.placeOnFacade(.5,(ie+ae)*.5,.055);O(te,fe+.08,ie-ae,.09,x,0,0,0),At.add(te);const kt=(e(Yt[0],Yt[1])+e(oe[0],oe[1]))*.5;ag(At,Yt,oe,kt,H,m)}i.add(At);const Ht={wallKey:X,label:pe?`Fachada principal (Este) · ${fe.toFixed(1).replace(".",",")} m`:C?`Cara Norte · ${fe.toFixed(1).replace(".",",")} m`:bs(K,tt,fe),mesh:wt,overlayMesh:Dt,decGroup:At,width:fe,height:H-(_t-.15),midX:I,midZ:st,midGroundY:_t,nx:K,nz:tt,hasPhoto:!1,photoDataUrl:null};r.set(X,Ht),pe&&(a=Ht)}}const et=(k[0]-z[0])/S,Q=(k[1]-z[1])/S,it=-B,ft=-U;let Mt=1/0,mt=-1/0,Ut=1/0,ot=-1/0;for(const[Ct,$t]of h.exterior){const Yt=Ct*et+$t*Q,oe=Ct*it+$t*ft;Yt<Mt&&(Mt=Yt),Yt>mt&&(mt=Yt),oe<Ut&&(Ut=oe),oe>ot&&(ot=oe)}const $={cx:(Mt+mt)*.5*et+(Ut+ot)*.5*it,cz:(Mt+mt)*.5*Q+(Ut+ot)*.5*ft,ux:et,uz:Q,vx:it,vz:ft,lenU:mt-Mt,lenV:ot-Ut};cg(i,$,H,3.25,y,m);const P=a.decGroup,dt=bn(v,E,D,N,e),lt=b*.96,gt=1.9,vt=2.4,zt=dt.placeOnFacade(.48,Y-vt*.5,gt*.5);O(zt,lt,vt,gt,n.c15PorchConcrete,0,0,0,!0,!0),O(zt,lt+.08,.1,gt+.08,n.lintelStone,0,vt*.5-.04,0,!0,!0),P.add(zt);const bt=dt.placeOnFacade(.23,Y,gt);for(let Ct=0;Ct<3;Ct++){const $t=-(Ct+1)*.17+.08,Yt=.22+Ct*.32;O(bt,2.05,.24,.36,n.c15PorchConcrete,0,$t,Yt,!0,!0)}P.add(bt);const L=dt.placeOnFacade(.925,Y-.25,gt*.65);O(L,.98,.72,.98,_,0,0,0,!0,!0),ao(L,0,.3,0,1.35,m),P.add(L);for(const[Ct,$t,Yt]of[[.13,gt-.25,1],[.33,gt-.25,1.08],[.83,gt-.3,1.15]]){const oe=dt.placeOnFacade(Ct,Y,$t);ao(oe,0,0,0,Yt,m),P.add(oe)}const T=dt.placeOnFacade(.59,Y,.42);O(T,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),O(T,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const Ct of[-.56,.56])O(T,.06,.48,.4,n.iron,Ct,.24,0,!0),O(T,.05,.38,.05,n.iron,Ct,.62,-.17);P.add(T);const j=q-.22-Y,ct=.94,pt=j-ct-.22;for(const Ct of[.06,.4]){const $t=dt.placeOnFacade(Ct,Y,1.56);O($t,.44,ct,.44,x,0,ct*.5,0,!0,!0),O($t,.5,.08,.5,x,0,ct-.04,0,!0),O($t,.38,.08,.38,n.c15ColumnWhite,0,ct+.04,0,!0);const Yt=new Z(new se(.145,.165,pt,16),n.c15ColumnWhite);Yt.position.y=ct+.08+pt*.5,Yt.castShadow=!0,Yt.receiveShadow=!0,$t.add(Yt),O($t,.36,.08,.36,n.c15ColumnWhite,0,ct+.08+pt+.04,0,!0),O($t,.42,.09,.42,n.c15ColumnWhite,0,ct+.08+pt+.11,0,!0),P.add($t)}const ut=b*.94,Nt=1.72,Et=dt.placeOnFacade(.48,q-.12,Nt*.5);O(Et,ut,.24,Nt,x,0,0,0,!0,!0),O(Et,ut-.08,.05,Nt-.08,n.c15ColumnWhite,0,-.13,0);const It=.98,Jt=.12+It,xt=.2,Ot=Nt*.5-.06;O(Et,ut-.04,.042,.042,n.iron,0,Jt,Ot),O(Et,ut-.04,.032,.032,n.iron,0,xt,Ot),O(Et,ut-.04,.025,.025,n.iron,0,Jt-.14,Ot);const qt=42;for(let Ct=0;Ct<qt;Ct++){const $t=(Ct/(qt-1)-.5)*(ut-.12);O(Et,.022,It,.022,n.iron,$t,.12+It*.5,Ot)}for(const Ct of[-(ut*.5-.04),ut*.5-.04]){O(Et,.04,.042,Nt-.08,n.iron,Ct,Jt,0),O(Et,.032,.032,Nt-.08,n.iron,Ct,xt,0);for(let $t=0;$t<7;$t++){const Yt=($t/6-.5)*(Nt-.14);O(Et,.022,It,.022,n.iron,Ct,.12+It*.5,Yt)}}P.add(Et);const Zt=dt.placeOnFacade(.18,Y+1.58,.02);Oi(Zt,.94,1.66,0,m,!0),ao(Zt,-.22,-.82,.16,.52,m),P.add(Zt);const Pt=1.22,Qt=1.82,Xt=dt.placeOnFacade(.46,Y,.02),Vt=new Ke;Vt.moveTo(-Pt*.5,0),Vt.lineTo(-Pt*.5,Qt),Vt.absarc(0,Qt,Pt*.5,Math.PI,0,!0),Vt.lineTo(Pt*.5,0),Vt.closePath();const G=new Z(new _n(Vt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);G.position.z=.01,Xt.add(G);const yt=new Ke;yt.moveTo(-Pt*.44,Qt+.04),yt.absarc(0,Qt+.04,Pt*.44,Math.PI,0,!0),yt.closePath();const nt=new Z(new Vn(yt,14),n.darkGlass);nt.position.z=.075,Xt.add(nt),O(Xt,Pt+.3,.09,.24,n.lintelStone,0,.04,.1,!0),P.add(Xt);const rt=dt.placeOnFacade(.56,Y+1.48,.04);O(rt,.24,.32,.12,n.iron,0,0,.05,!0),O(rt,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),P.add(rt);const ht=dt.placeOnFacade(.72,Y+1.58,.02);Oi(ht,1.04,1.72,0,m,!0),ao(ht,.2,-.84,.16,.54,m),P.add(ht);const Tt=dt.placeOnFacade(.91,Y+2.22,.04);O(Tt,.68,.34,.04,n.c15NamePlaque,0,0,.015),P.add(Tt);const Lt=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const Ct of Lt){const $t=dt.placeOnFacade(Ct.s,q+Ct.h*.5,.02);Oi($t,Ct.w,Ct.h,Ct.blind,m,!1),P.add($t)}const re=r.get(`${h.id}_e4`).decGroup,Kt=bn(z,k,B,U,e),ce=14.08,Te=15.22,Fe=Math.min(e(z[0],z[1]),e(k[0],k[1]))-.6,be=Kt.placeOnFacade(.5,(ce+Fe)*.5,.065);O(be,S+.12,ce-Fe,.13,_,0,0,0,!1,!0),re.add(be);const Ce=Kt.placeOnFacade(.5,(Te+ce)*.5,.035);O(Ce,S+.08,Te-ce,.07,x,0,0,0,!1,!0),O(Ce,S+.1,.06,.095,x,0,(Te-ce)*.5+.02,.01),re.add(Ce);for(const Ct of[.25,.75]){const $t=Kt.placeOnFacade(Ct,16.35,.02);Oi($t,.84,1.66,0,m,!1),re.add($t);const Yt=Kt.placeOnFacade(Ct,18.72,.02);Oi(Yt,1.04,2.02,.35,m,!1),O(Yt,1.26,.15,.36,x,0,-1.06,.18,!0);const oe=.96,fe=-.98,pe=.32;O(Yt,1.2,.038,.038,n.iron,0,fe+oe,pe),O(Yt,1.2,.03,.03,n.iron,0,fe+.08,pe);for(let C=0;C<9;C++){const X=(C/8-.5)*1.1;if(O(Yt,.022,oe,.022,n.iron,X,fe+oe*.5,pe),C%2===1&&C<8){const K=new Z(new ws(.065,.011,6,10),n.iron);K.position.set(X,fe+oe*.5,pe),Yt.add(K)}}for(const C of[-.58,.58])O(Yt,.03,.036,.32,n.iron,C,fe+oe,.16),O(Yt,.028,.028,.32,n.iron,C,fe+.08,.16);re.add(Yt)}const Ge=Kt.placeOnFacade(.5,17.55,.02),Xe=.66,Ye=.88,ke=new Ke;ke.moveTo(-Xe*.5,-Ye*.5),ke.lineTo(-Xe*.5,Ye*.5),ke.absarc(0,Ye*.5,Xe*.5,Math.PI,0,!0),ke.lineTo(Xe*.5,-Ye*.5),ke.closePath();const ze=new Z(new _n(ke,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);ze.position.z=.02,Ge.add(ze),O(Ge,.86,.24,.3,x,0,-Ye*.5-.14,.14,!0),O(Ge,.92,.06,.34,x,0,-Ye*.5-.04,.15,!0),re.add(Ge);const Wt=Kt.placeOnFacade(.5,19.65,.02);Oi(Wt,.66,.86,.25,m,!1),O(Wt,.84,.22,.28,x,0,-.54,.13,!0),O(Wt,.9,.06,.32,x,0,-.44,.14,!0),re.add(Wt);const ue=Kt.placeOnFacade(.025,H-2.3,.04);l.push(Wc(ue,-1,.62,m)),re.add(ue);const ye=Kt.placeOnFacade(.97,H-2.5,.04);l.push(Wc(ye,1,.58,m)),re.add(ye);for(const Ct of[d,c,f,g].filter(Boolean)){const $t=Ct.exterior;if(!$t||$t.length<3)continue;const Yt=$t.map(([X,K])=>e(X,K)),oe=Math.min(...Yt),fe=Math.max(...Yt),pe=oe-3.6,C=fe+.4+Math.max(1,Ct.floors)*2.8;C>u&&(u=C),Es(o,t.id,Ct);for(let X=0;X<$t.length;X++){const K=$t[X],tt=$t[(X+1)%$t.length],I=Math.hypot(tt[0]-K[0],tt[1]-K[1]);if(I<.05)continue;const st=`${Ct.id}_e${X}`,_t=(tt[1]-K[1])/I,St=-(tt[0]-K[0])/I,wt=(K[0]+tt[0])*.5,Bt=(K[1]+tt[1])*.5,Dt=e(wt,Bt),At=Pn(K,tt,pe,C,3.5,!1),Ht=new Z(At,_);Ht.castShadow=!0,Ht.receiveShadow=!0,Ht.userData={buildingId:t.id,wallKey:st,isMainFacade:!1},i.add(Ht),s.push(Ht);const jt=Pn(K,tt,Dt-.15,C,3.5,!0),ie=new Z(jt,new Rt({visible:!1}));ie.position.set(_t*.035,0,St*.035),ie.visible=!1,ie.userData={buildingId:t.id,wallKey:st,isPhotoOverlay:!0},i.add(ie);const ae=new le;if(ae.userData={buildingId:t.id,wallKey:st,isFacadeDetail:!0,isMainDetail:!1},Ct===c&&I>=3.8){const te=(e(K[0],K[1])+e(tt[0],tt[1]))*.5;rg(ae,K,tt,te,C,Ct.floors,m)}if(Ct===g&&X===2){const te=bn(K,tt,_t,St,e),kt=te.groundAtS(.5),Se=te.placeOnFacade(.5,kt,.03);O(Se,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),O(Se,2.25,2.85,.09,n.belfryDark,0,1.35,.03),ae.add(Se)}i.add(ae),r.set(st,{wallKey:st,label:bs(_t,St,I),mesh:Ht,overlayMesh:ie,decGroup:ae,width:I,height:C-(Dt-.15),midX:wt,midZ:Bt,midGroundY:Dt,nx:_t,nz:St,hasPhoto:!1,photoDataUrl:null})}if(Ct===c||Ct===g){const X=Ct===c?[$t[3],$t[4]]:[$t[1],$t[2]],K=X[1][0]-X[0][0],tt=X[1][1]-X[0][1],I=Math.hypot(K,tt)||1,st=K/I,_t=tt/I,St=-_t,wt=st;let Bt=1/0,Dt=-1/0,At=1/0,Ht=-1/0;for(const[ie,ae]of $t){const te=ie*st+ae*_t,kt=ie*St+ae*wt;te<Bt&&(Bt=te),te>Dt&&(Dt=te),kt<At&&(At=kt),kt>Ht&&(Ht=kt)}const jt={cx:(Bt+Dt)*.5*st+(At+Ht)*.5*St,cz:(Bt+Dt)*.5*_t+(At+Ht)*.5*wt,ux:st,uz:_t,vx:St,vz:wt,lenU:Dt-Bt,lenV:Ht-At};Ts(i,jt,C,.44,A,_,n,-1,!1)}else bo(i,$t,C,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(u,H+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const Bl={"C-01":jm,"C-12":ng,"C-14":og,"C-15":lg};function ug(i){return!!(i&&Bl[i.id])}function hg(i,t,e,n,s,o){return Bl[t.id](i,t,e,n,s,o)}function dg(i){let t=0;for(let e=0;e<i.length;e++){const[n,s]=i[e],[o,r]=i[(e+1)%i.length];t+=n*r-o*s}return Math.abs(t)*.5}function Xc(i,t,e){let n=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const[r,a]=e[s],[l,u]=e[o];a>t!=u>t&&i<(l-r)*(t-a)/(u-a||1e-12)+r&&(n=!n)}return n}function Yc(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const u=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+u*r),t-(n+u*a))}function fg(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,m]=i[g],[p,y]=i[(g+1)%i.length],M=p-x,_=y-m,A=Math.hypot(M,_);A>t&&(t=A,e=M/A,n=_/A)}const s=-n,o=e;let r=1/0,a=-1/0,l=1/0,u=-1/0;for(const[g,x]of i){const m=g*e+x*n,p=g*s+x*o;m<r&&(r=m),m>a&&(a=m),p<l&&(l=p),p>u&&(u=p)}const h=a-r,d=u-l,c=(r+a)*.5*e+(l+u)*.5*s,f=(r+a)*.5*n+(l+u)*.5*o;return d>h?{cx:c,cz:f,ux:s,uz:o,vx:-e,vz:-n,lenU:d,lenV:h,area:h*d}:{cx:c,cz:f,ux:e,uz:n,vx:s,vz:o,lenU:h,lenV:d,area:h*d}}function cr(i,t,e,n,s=3.5,o=!1){const[r,a]=i,[l,u]=t,h=Math.hypot(l-r,u-a),d=n-e,c=new Ne,f=new Float32Array([r,e,a,r,n,a,l,n,u,r,e,a,l,n,u,l,e,u]),g=o?1:h/s,x=o?1:d/s,m=o?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Re(f,3)),c.setAttribute("uv",new Re(m,2)),c.computeVertexNormals(),c}function qc(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function pg(i,t,e,n,s,o,r,a){const u=t.lenU*.5+.42,h=t.lenV*.5+.42,d=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(et,Q,it)=>[t.cx+et*t.ux+Q*t.vx,it,t.cz+et*t.uz+Q*t.vz],f=c(-u,0,e+d),g=c(+u,0,e+d),x=c(-u,-h,e-.16),m=c(+u,-h,e-.16),p=c(-u,+h,e-.16),y=c(+u,+h,e-.16),M=Math.hypot(h,d+.16),_=u*2/3.2,A=M/2.6,w=new Ne,b=new Float32Array([...x,...m,...g,...x,...g,...f,...y,...p,...f,...y,...f,...g]),R=new Float32Array([0,0,_,0,_,A,0,0,_,A,0,A,0,0,_,0,_,A,0,0,_,A,0,A]);w.setAttribute("position",new Re(b,3)),w.setAttribute("uv",new Re(R,2)),w.computeVertexNormals();const S=new Z(w,s);S.material.side=an,S.castShadow=!0,S.receiveShadow=!0,i.add(S);const v=new se(.11,.11,u*2+.12,6);v.rotateZ(Math.PI/2);const E=new Z(v,r.darkTimber);E.position.set(t.cx,e+d+.04,t.cz),E.rotation.y=Math.atan2(-t.uz,t.ux),i.add(E);const D=t.lenU*.5-.02,N=t.lenV*.5,z=c(-D,-N,e),k=c(-D,+N,e),B=c(-D,0,e+d),U=c(+D,+N,e),F=c(+D,-N,e),J=c(+D,0,e+d),Y=new Ne,H=new Float32Array([...k,...z,...B,...F,...U,...J]),q=new Float32Array([0,0,N*2/3.5,0,N/3.5,d/3.5,0,0,N*2/3.5,0,N/3.5,d/3.5]);Y.setAttribute("position",new Re(H,3)),Y.setAttribute("uv",new Re(q,2)),Y.computeVertexNormals();const at=o.clone();at.side=an;const V=new Z(Y,at);if(V.castShadow=!0,V.receiveShadow=!0,i.add(V),a){const et=c(t.lenU*.22,t.lenV*.16,e+d*.65),Q=new le;Q.position.set(et[0],et[1],et[2]);const it=new Z(new se(.42,.48,2.25,10),r.lintelStone);it.position.y=.9,it.castShadow=!0,Q.add(it);const ft=new Z(new nn(.62,.72,10),s);ft.position.y=2.3,ft.castShadow=!0,Q.add(ft);const Mt=new Z(new $e(.11,7,7),r.lintelStone);Mt.position.y=2.7,Q.add(Mt),i.add(Q)}}function mg(i,t,e,n,s,o){const r=new Ke;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new Mo;f.forEach(([x,m],p)=>{p===0?g.moveTo(x,-m):g.lineTo(x,-m)}),g.closePath(),r.holes.push(g)}const a=new _n(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,u=a.attributes.uv;for(let f=0;f<l.count;f++)u.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);u.needsUpdate=!0;const h=new Z(a,s);h.position.y=n-.04,h.castShadow=!0,h.receiveShadow=!0,i.add(h);const d=new _n(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});d.rotateX(-Math.PI/2);const c=new Z(d,o.darkTimber);c.position.y=n-.14,i.add(c)}function gg(i,t,e,n,s,o,r,a,l,u){const[h,d]=t,[c,f]=e,g=c-h,x=f-d,m=Math.hypot(g,x);if(m<3.4)return;const p=x/m,y=-g/m,M=Math.atan2(p,y),_=(b,R,S=.05)=>{const v=h+g*b+p*S,E=d+x*b+y*S,D=new le;return D.position.set(v,R,E),D.rotation.y=M,D};if(r){const b=_(.5,n,.04),R=u?1.85:1.15,S=u?2.75:2.15,v=R+.44,E=new Z(new ee(v,S+.18,.24),a.lintelStone);E.position.set(0,(S+.18)*.5-.15,.04),b.add(E);const D=new Z(new se(v*.5,v*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/2,D.position.set(0,S-.02,.04),b.add(D);const N=new Z(new ee(R,S-.05,.08),a.oakDoor);N.position.set(0,(S-.05)*.5-.15,.15),b.add(N);const z=new Z(new se(R*.5,R*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);z.rotation.z=Math.PI/2,z.rotation.x=Math.PI/2,z.position.set(0,S-.16,.15),b.add(z),i.add(b)}if(u||o<1)return;const A=Math.max(1,Math.min(4,Math.floor((m-1.4)/3.4))),w=Math.min(o,4);for(let b=1;b<w;b++){const R=n+b*2.85+.55;if(!(R+.85>s))for(let S=0;S<A;S++){const v=(S+1)/(A+1),E=_(v,R,.04),D=.82,N=1.18,z=new Z(new ee(D+.24,.12,.24),a.lintelStone);z.position.set(0,-N*.5-.04,.08),E.add(z);const k=new Z(new ee(D+.28,.16,.2),a.lintelStone);k.position.set(0,N*.5+.06,.05),E.add(k);const B=new Z(new ee(D,N,.06),a.darkGlass);B.position.set(0,0,.03),E.add(B);const U=new Z(new ee(.05,N,.09),a.darkTimber);U.position.set(0,0,.05),E.add(U);const F=new Z(new ee(D,.05,.09),a.darkTimber);F.position.set(0,.12,.05),E.add(F);const J=.32,Y=new Z(new ee(J,N-.04,.05),l);Y.position.set(-D*.5-J*.5-.02,0,.07),E.add(Y);const H=new Z(new ee(J,N-.04,.05),l);if(H.position.set(D*.5+J*.5+.02,0,.07),E.add(H),r&&b===1&&S===Math.floor(A/2)){const q=new Z(new ee(1.7,.1,.65),a.lintelStone);q.position.set(0,-N*.5-.08,.32),E.add(q);const at=new Z(new ee(1.7,.05,.05),a.iron);at.position.set(0,-N*.5+.78,.6),E.add(at);for(let Q=-3;Q<=3;Q++){const it=new Z(new ee(.035,.86,.035),a.iron);it.position.set(Q*.25,-N*.5+.35,.6),E.add(it)}const V=new Z(new ee(.04,.05,.6),a.iron);V.position.set(-.83,-N*.5+.78,.32),E.add(V);const et=V.clone();et.position.x=.83,E.add(et)}i.add(E)}}}function xg(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new le;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const u=n.churchStone.map.clone(),h=n.churchStone.bumpMap.clone();u.repeat.set(1.3,4),h.repeat.set(1.3,4),u.needsUpdate=!0,h.needsUpdate=!0;const d=new Rt({map:u,bumpMap:h,bumpScale:.09,roughness:.9}),c=new Z(new ee(4.3,13.8+2,4.3),d);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new Z(new ee(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const _=new le;_.rotation.y=M*Math.PI/2;for(const A of[-.82,.82]){const w=new Z(new ee(.92,1.55,.14),n.belfryDark);w.position.set(A,g,4.3*.5+.02),_.add(w);const b=new Z(new se(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);b.rotation.z=Math.PI/2,b.rotation.x=Math.PI/2,b.position.set(A,g+.77,4.3*.5+.02),_.add(b)}l.add(_)}const x=Mi(n.roofs[0],2,2),m=new Z(new nn(4.3*.79,4.4,4),x);m.rotation.y=Math.PI/4,m.position.y=13.8+2+2.2-.12,m.castShadow=!0,l.add(m);const p=new Z(new ee(.11,1.65,.11),n.iron);p.position.y=13.8+2+4.4+.45,l.add(p);const y=new Z(new ee(.95,.11,.11),n.iron);y.position.y=13.8+2+4.4+.8,l.add(y),i.add(l)}function _g(i,t,e,n){const s=new le;s.name="village_buildings",i.add(s);const o=new Map,r=[],a=[],l=[];for(const u of t.buildings){const h=new le;h.name=`building_${u.id}`,h.userData={buildingId:u.id};let d=null,c=new Map,f=-1/0,g=null,x=null;if(ug(u)){const A=hg(h,u,e,n,r,a);c=A.walls,d=A.mainFacade,f=A.buildingMaxY,g=A.customStyleLabel,x=A.customFocus||null,A.lanternRef&&l.push(A.lanternRef),A.lanternRefs&&l.push(...A.lanternRefs)}else{const A=u.isChurch?n.churchStone:n.stones[u.stoneVariant%n.stones.length],w=n.roofs[u.roofVariant%n.roofs.length],b=n.shutterColors[u.stoneVariant%n.shutterColors.length],R=[...u.parts].sort((S,v)=>{if(u.isChurch)return v.area-S.area;const E=S.floors*100+S.area;return v.floors*100+v.area-E})[0];for(const S of u.parts){const v=S.exterior;if(!v||v.length<3)continue;const E=v.map(([Y,H])=>e(Y,H)),D=Math.min(...E),N=Math.max(...E),z=E.reduce((Y,H)=>Y+H,0)/E.length,k=D-3.6;let B,U=!0;if(u.isChurch)B=z+6.8;else if(S.floors===0)B=N+1.35,U=!1;else if(u.condition==="declined")B=z+Math.max(2.1,S.floors*2.05),U=!1;else{const Y=u.use==="2_agriculture"||u.use==="3_industrial"?2.65:2.95;B=N+.4+S.floors*Y}B>f&&(f=B),a.push({buildingId:u.id,exterior:v,holes:S.holes||[],minX:Math.min(...v.map(Y=>Y[0])),maxX:Math.max(...v.map(Y=>Y[0])),minZ:Math.min(...v.map(Y=>Y[1])),maxZ:Math.max(...v.map(Y=>Y[1]))});let F=-1;if(S===R&&S.floors>=1&&u.condition!=="declined"){if(u.entrance){let Y=1/0;for(let H=0;H<v.length;H++){const q=v[H],at=v[(H+1)%v.length];if(Math.hypot(at[0]-q[0],at[1]-q[1])<2.2)continue;const et=Yc(u.entrance[0],u.entrance[1],q[0],q[1],at[0],at[1]);et<Y&&(Y=et,F=H)}}if(F===-1){let Y=-1;for(let H=0;H<v.length;H++){const q=v[H],at=v[(H+1)%v.length],V=Math.hypot(at[0]-q[0],at[1]-q[1]);V>Y&&(Y=V,F=H)}}}const J=new Rt({map:A.map,bumpMap:A.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let Y=0;Y<v.length;Y++){const H=v[Y],q=v[(Y+1)%v.length],at=Math.hypot(q[0]-H[0],q[1]-H[1]);if(at<.05)continue;const V=Y===F,et=`${S.id}_e${Y}`,Q=(q[1]-H[1])/at,it=-(q[0]-H[0])/at,ft=(H[0]+q[0])*.5,Mt=(H[1]+q[1])*.5,mt=e(ft,Mt),Ut=cr(H,q,k,B,3.5,!1),ot=new Z(Ut,J);ot.castShadow=!0,ot.receiveShadow=!0,ot.userData={buildingId:u.id,wallKey:et,isMainFacade:V},h.add(ot),r.push(ot);const $=cr(H,q,mt-.15,B,3.5,!0),P=new Z($,new Rt({visible:!1}));P.position.set(Q*.035,0,it*.035),P.visible=!1,P.userData={buildingId:u.id,wallKey:et,isPhotoOverlay:!0},h.add(P);const dt=new le;if(dt.userData={buildingId:u.id,wallKey:et,isFacadeDetail:!0,isMainDetail:V},S.floors>=1&&u.condition!=="declined"&&at>=3.4){const gt=(e(H[0],H[1])+e(q[0],q[1]))*.5;gg(dt,H,q,gt,B,S.floors,V,n,b,u.isChurch)}h.add(dt);const lt={wallKey:et,label:V?`Fachada principal · ${qc(Q,it,at)}`:qc(Q,it,at),mesh:ot,overlayMesh:P,decGroup:dt,width:at,height:B-(mt-.15),midX:ft,midZ:Mt,midGroundY:mt,nx:Q,nz:it,hasPhoto:!1,photoDataUrl:null};c.set(et,lt),V&&(d=lt)}for(const Y of S.holes||[])for(let H=0;H<Y.length;H++){const q=Y[H],at=Y[(H+1)%Y.length];if(Math.hypot(at[0]-q[0],at[1]-q[1])<.05)continue;const V=cr(q,at,k,B,3.5,!1),et=new Z(V,J);et.castShadow=!0,et.receiveShadow=!0,et.userData={buildingId:u.id},h.add(et),r.push(et)}if(U){const Y=fg(v),H=dg(v),q=Y.area>0?H/Y.area:0,at=Mi(w,1,1);if((!S.holes||S.holes.length===0)&&q>.72){const V=u.isChurch?.62:.44,et=!u.isChurch&&S===R&&u.use==="1_residential";pg(h,Y,B,V,at,J,n,et)}else mg(h,v,S.holes||[],B,at,n);u.isChurch&&S===R&&xg(h,Y,z,n)}else{const Y=new Ke;v.forEach(([at,V],et)=>{et===0?Y.moveTo(at,-V):Y.lineTo(at,-V)}),Y.closePath();const H=new Vn(Y);H.rotateX(-Math.PI/2);const q=new Z(H,n.lintelStone);q.position.y=B+.02,q.receiveShadow=!0,h.add(q)}}}const m=new ni().setFromObject(h),p=new W,y=new W;m.getSize(p),m.getCenter(y);const M=new yh(new ee(p.x+.65,p.y+.65,p.z+.65)),_=new ah(M,n.highlightLineMat);_.position.copy(y),_.visible=!1,i.add(_),s.add(h),o.set(u.id,{data:u,group:h,highlightMesh:_,walls:c,mainFacade:d,customStyleLabel:g,customFocus:x,centerX:y.x,centerZ:y.z,topY:f})}return{buildingsGroup:s,buildingsMap:o,clickableMeshes:r,collisionPolys:a,setLanternGlow(u){for(const h of l)h.glassMat.emissiveIntensity=.18+u*2.4,h.light.intensity=u*12},isBlocked(u,h,d=.65){for(const c of a)if(!(u<c.minX-d||u>c.maxX+d||h<c.minZ-d||h>c.maxZ+d)){if(Xc(u,h,c.exterior)){let f=!1;for(const g of c.holes)if(Xc(u,h,g)){f=!0;break}if(!f)return!0}for(let f=0;f<c.exterior.length;f++){const g=c.exterior[f],x=c.exterior[(f+1)%c.exterior.length];if(Yc(u,h,g[0],g[1],x[0],x[1])<d)return!0}}return!1}}}function $c(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let s=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,u=a.attributes.normal.array;e.set(l,s),n.set(u,s),s+=l.length}const o=new Ne;return o.setAttribute("position",new Re(e,3)),o.setAttribute("normal",new Re(n,3)),o}function vg(i,t,e,n){const s=new le;s.name="vegetation_and_props",i.add(s);const o=t.trees||[],r=o.filter(m=>m.t===0),a=o.filter(m=>m.t!==0);if(r.length>0){const m=new se(.16,.34,4.2,6);m.translate(0,2.1,0);const p=new Rt({color:6045228,roughness:.95}),y=new nn(2.3,3.6,7);y.translate(0,4.2,0);const M=new nn(1.85,3.3,7);M.translate(0,6.2,0);const _=new nn(1.25,2.8,7);_.translate(0,8,0);const A=$c([y,M,_]),w=new Rt({color:3099442,roughness:.9,flatShading:!0}),b=new $s(m,p,r.length),R=new $s(A,w,r.length);b.castShadow=!1,R.castShadow=!0,R.receiveShadow=!0;const S=new Ze,v=new xe;r.forEach((E,D)=>{const N=e(E.x,E.z)-.35;S.position.set(E.x,N,E.z),S.rotation.set(0,E.r||0,0),S.scale.set(E.s*.95,E.s*1.12,E.s*.95),S.updateMatrix(),b.setMatrixAt(D,S.matrix),R.setMatrixAt(D,S.matrix);const z=.85+D*37%100/300;v.setRGB(.18*z,.3*z,.19*z),R.setColorAt(D,v)}),b.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(b),s.add(R)}if(a.length>0){const m=new se(.18,.32,3,6);m.translate(0,1.5,0);const p=new Rt({color:5193262,roughness:.96}),y=new Wi(2.2,0);y.translate(0,4.2,0);const M=new Wi(1.55,0);M.translate(1.1,3.8,.4);const _=new Wi(1.45,0);_.translate(-1,3.7,-.5);const A=$c([y,M,_]),w=new Rt({color:16777215,roughness:.92,flatShading:!0}),b=new $s(m,p,a.length),R=new $s(A,w,a.length);R.castShadow=!0,R.receiveShadow=!0;const S=new Ze,v=new xe;a.forEach((E,D)=>{const N=e(E.x,E.z)-.35;S.position.set(E.x,N,E.z),S.rotation.set(0,E.r||0,0),S.scale.set(E.s*.92,E.s*.88,E.s*.92),S.updateMatrix(),b.setMatrixAt(D,S.matrix),R.setMatrixAt(D,S.matrix);const z=D*53%100/100;v.setRGB(.27+z*.14,.38+z*.1,.18+z*.04),R.setColorAt(D,v)}),b.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(b),s.add(R)}const l=new Rt({color:2369064,roughness:.55,metalness:.7}),u=new Rt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),h=[],d=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[m,p]of d){let y=m,M=p;if(n(y,M,1.3)){let v=!1;for(let E=2;E<=12&&!v;E+=2)for(let D=0;D<8;D++){const N=D/8*Math.PI*2,z=m+Math.cos(N)*E,k=p+Math.sin(N)*E;if(!n(z,k,1.3)){y=z,M=k,v=!0;break}}if(!v)continue}const _=e(y,M),A=new le;A.position.set(y,_,M);const w=new Z(new se(.055,.085,3.6,8),l);w.position.y=1.8,w.castShadow=!0,A.add(w);const b=new Z(new ee(.55,.06,.06),l);b.position.set(.25,3.55,0),A.add(b);const R=new Z(new nn(.24,.18,4),l);R.rotation.y=Math.PI/4,R.position.set(.48,3.5,0),A.add(R);const S=new Z(new ee(.22,.28,.22),u);if(S.position.set(.48,3.28,0),A.add(S),c.length<4){const v=new Cs(16758880,0,22,1.6);v.position.set(.48,3.25,0),A.add(v),h.push(v)}s.add(A),c.push([y,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[m,p]of g){const y=f.x+m,M=f.z+p;if(!n(y,M,1.2)){x=[y,M];break}}if(x){const[m,p]=x,y=e(m,p),M=new le;M.position.set(m,y,p),M.rotation.y=f.yaw+Math.PI*.12;const _=new Rt({color:4928804,roughness:.9}),A=new Z(new se(.06,.075,2,8),_);A.position.y=1,A.castShadow=!0,M.add(A);const w=document.createElement("canvas");w.width=512,w.height=192;const b=w.getContext("2d");b.fillStyle="#3d2c1e",b.fillRect(0,0,w.width,w.height),b.strokeStyle="#c8a97a",b.lineWidth=8,b.strokeRect(12,12,w.width-24,w.height-24),b.fillStyle="#f5ebd6",b.font="bold 46px Georgia, serif",b.textAlign="center",b.fillText("LIGÜERRE DE ARA",256,88),b.fillStyle="#d9b578",b.font="600 26px system-ui, sans-serif",b.fillText("FISCAL · SOBRARBE · 723 m",256,138);const R=new _e(w);R.colorSpace=Ie;const S=new Rt({map:R,roughness:.78}),v=new Z(new ee(1.55,.58,.08),_);v.position.y=1.75,v.castShadow=!0,M.add(v);const E=new Z(new Tn(1.5,.54),S);E.position.set(0,1.75,.045),M.add(E);const D=new Z(new Tn(1.5,.54),S);D.position.set(0,1.75,-.045),D.rotation.y=Math.PI,M.add(D),s.add(M)}return{setLanternGlow(m){u.emissiveIntensity=.15+m*2.2;for(const p of h)p.intensity=m*14}}}const zi=1.68,lr=1.5,ur=4.4,Zc=2.2,Mg=9.5,hr=-.2,Jc=.42,Kc=18,jc=.65,yg=.85;function Sg(i,t,e,n,s,o,r={}){const a=r.character||null,l=r.onModeChange||null,u=s.x,h=s.z,d=e(u,h),c={mode:"third",lastWalkMode:"third",pos:new W(u,d+zi,h),groundPos:{x:u,z:h},yaw:s.yaw||0,charYaw:s.yaw||0,pitch:hr,cameraDist:ur,currentCamDist:ur,camPos:new W,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new W(0,1,0),g={pos:new W,safeDist:ur};function x(H,q=c.mode){return q==="third"?Math.max(-1.15,Math.min(.55,H)):Math.max(-1.42,Math.min(1.42,H))}function m(H){return H==="walk"?c.lastWalkMode||"third":H==="third"||H==="first"||H==="drone"?H:c.lastWalkMode||"third"}function p(H,q){let at=(q-H+Math.PI)%(Math.PI*2)-Math.PI;return at<-Math.PI&&(at+=Math.PI*2),at}function y(H,q,at){const et=e(H-.35,q),Q=e(H+.35,q),it=e(H,q-.35),ft=e(H,q+.35);return at.set(et-Q,2*.35,it-ft).normalize()}function M(H,q){const at=Math.cos(q);return{x:-Math.sin(H)*at,y:Math.sin(q),z:-Math.cos(H)*at}}function _(H,q,at,V,et,Q){const it=M(V,et);let ft=0;for(let Mt=1;Mt<=Kc;Mt++){const mt=.08+.92*Mt/Kc,Ut=Q*mt,ot=H-it.x*Ut,$=q-it.y*Ut,P=at-it.z*Ut;if(n(ot,P,Jc)||$<e(ot,P)+Jc)return Math.max(jc,ft||jc);ft=Ut}return Q}function A(H,q,at,V,et,Q){const ft=e(H,q)+lr,Mt=_(H,ft,q,at,V,et),mt=M(at,V),Ut=H-mt.x*Mt,ot=q-mt.z*Mt,$=Math.max(ft-mt.y*Mt,e(Ut,ot)+.35);return Q.pos.set(Ut,$,ot),Q.safeDist=Mt,Q}function w(H,q,at=.85){let V=Math.max(-460,Math.min(460,H)),et=Math.max(-460,Math.min(460,q));if(!n(V,et,at))return{x:V,z:et};for(let Q=2;Q<=24;Q+=2)for(let it=0;it<12;it++){const ft=it/12*Math.PI*2,Mt=Math.max(-460,Math.min(460,V+Math.cos(ft)*Q)),mt=Math.max(-460,Math.min(460,et+Math.sin(ft)*Q));if(!n(Mt,mt,at))return{x:Mt,z:mt}}return{x:s.x,z:s.z}}function b(){const H=document.getElementById("crosshair");H&&H.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function R(H,q,at){if(!a)return;const V=c.mode==="drone"?c.groundPos.x:c.pos.x,et=c.mode==="drone"?c.groundPos.z:c.pos.z,Q=e(V,et);y(V,et,f),a.setPose(V,Q,et,c.charYaw,f),a.update(H,{speed:q,maxWalkSpeed:5.6,isSprinting:at});const it=c.mode==="first"||c.mode==="third"&&c.currentCamDist<yg;a.setVisible(!it)}function S(H){const q=m(H);if(c.mode===q)return;const at=c.mode;if(c.mode=q,(q==="third"||q==="first")&&(c.lastWalkMode=q),c.transition=null,b(),q==="drone"){const V=at==="drone"?c.groundPos.x:c.pos.x,et=at==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=V,c.groundPos.z=et;const Q=new W(V-45,Math.max(e(V,et)+58,75),et+65),it=0,ft=-10,Mt=it-Q.x,mt=ft-Q.z,Ut=Math.atan2(-Mt,-mt),ot=Math.hypot(Mt,mt),$=e(it,ft)-Q.y,P=x(Math.atan2($,ot),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:Q,fromYaw:c.yaw,toYaw:Ut,fromPitch:c.pitch,toPitch:P,t:0,dur:.9};return}if(at==="drone"){const V=Math.max(-440,Math.min(440,c.pos.x)),et=Math.max(-440,Math.min(440,c.pos.z)),Q=w(V,et,.9),it=e(Q.x,Q.z),ft=q==="third"?hr:-.02;c.groundPos.x=Q.x,c.groundPos.z=Q.z,c.charYaw=c.yaw;const Mt=new W(Q.x,it+zi,Q.z),mt=q==="third"?A(Q.x,Q.z,c.yaw,ft,c.cameraDist,g).pos.clone():Mt.clone();c.pos.copy(Mt),c.currentCamDist=q==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:mt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:ft,t:0,dur:.75};return}if(q==="third"){c.charYaw=c.yaw;const V=c.pitch>-.08&&c.pitch<.14?hr:x(c.pitch,"third");Math.abs(V-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:V,t:0,dur:.3})}else{const V=Math.max(-.5,x(c.pitch,"first"));Math.abs(V-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:V,t:0,dur:.25})}}function v(H,q,at=null,V=null,et=!1){const Q=c.mode;et&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",b(),l&&l(c.mode,!1));const it=Math.max(-460,Math.min(460,H)),ft=Math.max(-460,Math.min(460,q)),Mt=c.mode==="drone"?{x:it,z:ft}:w(it,ft,.85),mt=e(Mt.x,Mt.z),Ut=at!==null?at:c.yaw;let ot=c.pitch;if(V!==null&&(ot=c.mode==="third"?Math.max(-.65,Math.min(.25,V-.14)):V),ot=x(ot,c.mode),c.mode==="drone"){const dt=Math.max(mt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new W(Mt.x,dt,Mt.z),fromYaw:c.yaw,toYaw:Ut,fromPitch:c.pitch,toPitch:ot,t:0,dur:.6};return}c.groundPos.x=Mt.x,c.groundPos.z=Mt.z;const $=c.charYaw;at!==null&&Q==="drone"&&(c.charYaw=Ut);const P=new W(Mt.x,mt+zi,Mt.z);if(Q==="drone"){const dt=c.mode==="third"?A(Mt.x,Mt.z,Ut,ot,c.cameraDist,g).pos.clone():P.clone();c.pos.copy(P),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:dt,fromYaw:c.yaw,toYaw:Ut,fromPitch:c.pitch,toPitch:ot,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:P,fromYaw:c.yaw,toYaw:Ut,fromCharYaw:$,toCharYaw:Ut,fromPitch:c.pitch,toPitch:ot,t:0,dur:.6}}function E(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const D=H=>{if(H.target&&(H.target.tagName==="INPUT"||H.target.tagName==="TEXTAREA"))return;if((H.code==="KeyV"||!H.ctrlKey&&!H.metaKey&&!H.altKey&&H.key&&H.key.toLowerCase()==="v")&&!H.repeat){c.mode==="drone"?S("third"):S(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(H.code)&&H.preventDefault(),c.keys.add(H.code)},N=H=>c.keys.delete(H.code);window.addEventListener("keydown",D),window.addEventListener("keyup",N),window.addEventListener("blur",()=>c.keys.clear());const z=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),b()};document.addEventListener("pointerlockchange",z);const k=H=>{H.button!==0&&H.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=H.clientX,c.lastY=H.clientY)},B=H=>{if(c.pointerLocked){c.yaw-=H.movementX*.0024,c.pitch=x(c.pitch-H.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const q=H.clientX-c.lastX,at=H.clientY-c.lastY;c.lastX=H.clientX,c.lastY=H.clientY,c.dragMoved+=Math.hypot(q,at),c.dragMoved>3&&(c.yaw-=q*.0042,c.pitch=x(c.pitch-at*.0042),c.transition=null)},U=H=>{const q=c.dragging&&c.dragMoved<6;c.dragging=!1,q&&o&&o(H.clientX,H.clientY)};t.addEventListener("pointerdown",k),window.addEventListener("pointermove",B),window.addEventListener("pointerup",U),t.addEventListener("dblclick",()=>E());const F=H=>{if(c.mode==="third"){H.preventDefault(),c.cameraDist=Math.max(Zc,Math.min(Mg,c.cameraDist+Math.sign(H.deltaY)*.55));return}if(c.mode!=="drone")return;H.preventDefault();const q=new W(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),at=-Math.sign(H.deltaY)*10;c.pos.addScaledVector(q,at*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z)+4,Math.min(900,c.pos.y+Math.sign(H.deltaY)*4))};t.addEventListener("wheel",F,{passive:!1});function J(H){const q=Math.max(0,Math.min(.05,H)),at=c.pos.x,V=c.pos.z;let et=null;if(c.transition){c.transition.t+=q;const lt=Math.min(1,c.transition.t/c.transition.dur),gt=1-Math.pow(1-lt,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*gt:c.transition.kind==="cam-to-ground"?(et=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,gt),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*gt):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,gt),c.yaw=c.transition.fromYaw+p(c.transition.fromYaw,c.transition.toYaw)*gt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*gt,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+p(c.transition.fromCharYaw,c.transition.toCharYaw)*gt)),lt>=1&&(c.transition=null)}const Q=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),it=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),ft=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),Mt=-Math.sin(c.yaw),mt=-Math.cos(c.yaw),Ut=Math.cos(c.yaw),ot=-Math.sin(c.yaw),$=c.mode==="third"||c.mode==="first",P=Q!==0||it!==0;if(P){c.transition=null,et=null;const lt=Math.hypot(Q,it)||1,gt=(Mt*Q+Ut*it)/lt,vt=(mt*Q+ot*it)/lt,zt=$?ft?12.5:5.6:ft?95:38,bt=gt*zt*q,L=vt*zt*q;if($){const T=Math.max(-465,Math.min(465,c.pos.x+bt)),j=Math.max(-465,Math.min(465,c.pos.z+L));if(n(T,j,.7)?n(T,c.pos.z,.7)?n(c.pos.x,j,.7)||(c.pos.z=j):c.pos.x=T:(c.pos.x=T,c.pos.z=j),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.bobPhase+=q*(ft?12:7.5),c.mode==="third"){const ct=Math.atan2(-gt,-vt),pt=1-Math.exp(-12*q);c.charYaw+=p(c.charYaw,ct)*pt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+bt)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+L))}let dt=0;if($){const lt=e(c.pos.x,c.pos.z),gt=c.mode==="first"&&P?Math.sin(c.bobPhase)*.045:0;if(c.pos.y=lt+zi+gt,(!c.transition||c.transition.kind==="pitch")&&(dt=Math.hypot(c.pos.x-at,c.pos.z-V)/Math.max(q,1e-4)),et)i.position.copy(et);else if(c.mode==="third"){const vt=lt+lr,zt=_(c.pos.x,vt,c.pos.z,c.yaw,c.pitch,c.cameraDist),bt=zt<c.currentCamDist?22:7;c.currentCamDist+=(zt-c.currentCamDist)*(1-Math.exp(-bt*q)),Math.abs(zt-c.currentCamDist)<.005&&(c.currentCamDist=zt);const L=M(c.yaw,c.pitch),T=c.pos.x-L.x*c.currentCamDist,j=c.pos.z-L.z*c.currentCamDist,ct=Math.max(vt-L.y*c.currentCamDist,e(T,j)+.35);i.position.set(T,ct,j)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*q)),c.currentCamDist<.02&&(c.currentCamDist=0);const vt=Math.min(1,c.currentCamDist/Math.max(Zc,.1)),zt=lt+zi+(lr-zi)*vt,bt=M(c.yaw,c.pitch),L=c.pos.x-bt.x*c.currentCamDist,T=c.pos.z-bt.z*c.currentCamDist,j=Math.max(zt-bt.y*c.currentCamDist,e(L,T)+.35);i.position.set(L,j,T)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const lt=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);lt!==0&&(c.transition=null,c.pos.y+=lt*(ft?75:32)*q);const gt=e(c.pos.x,c.pos.z)+4;c.pos.y<gt&&(c.pos.y=gt),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,R(q,dt,ft&&dt>7)}const Y=A(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g);return c.currentCamDist=Y.safeDist,i.position.copy(Y.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,R(0,0,!1),{state:c,update:J,setMode:S,teleport:v,requestPointerLock:E,setVirtualKey(H,q){q?c.keys.add(H):c.keys.delete(H)},getHeadingDegrees(){let H=-c.yaw*180/Math.PI;return H=(H%360+360)%360,Math.round(H)}}}const wg=new W(0,1,0);function fs(i,t,e){return i+(t-i)*e}function bg(i,t,e){return Math.max(t,Math.min(e,i))}function Eg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new _e(t);return s.needsUpdate=!0,s}function de(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Tg(){const i=new le;i.name="pyrenean_hiker";const t=new le;t.position.set(0,.04,0);const e=new fa({map:Eg(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new Z(new va(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const s=new le;s.name="hiker_body",i.add(s);const o=new Rt({color:12868150,roughness:.82,metalness:.02}),r=new Rt({color:2896952,roughness:.86,metalness:.04}),a=new Rt({color:15261387,roughness:.9}),l=new Rt({color:6055512,roughness:.88,metalness:.02}),u=new Rt({color:4739396,roughness:.92}),h=new Rt({color:3877406,roughness:.84}),d=new Rt({color:13146962,roughness:.38,metalness:.65}),c=new Rt({color:14659725,roughness:.72}),f=new Rt({color:4665635,roughness:.9}),g=new Rt({color:1972760,roughness:.35}),x=new Rt({color:5135431,roughness:.86}),m=new Rt({color:12748102,roughness:.8}),p=new Rt({color:4613707,roughness:.86}),y=new Rt({color:3691068,roughness:.88}),M=new Rt({color:13736018,roughness:.78}),_=new Rt({color:8886679,roughness:.9}),A=new Rt({color:5145512,roughness:.35,metalness:.45}),w=new Rt({color:6505003,roughness:.82}),b=new Rt({color:10054983,roughness:.84}),R=new Rt({color:2039067,roughness:.96}),S=.89,v=new le;v.position.set(0,S,0),s.add(v);const E=de(new Z(new se(.155,.165,.15,14),l));E.scale.set(1.16,1,.78),E.position.set(0,-.02,0),v.add(E);const D=de(new Z(new se(.162,.162,.042,16),h));D.scale.set(1.18,1,.8),D.position.set(0,.035,0),v.add(D);const N=de(new Z(new ee(.056,.048,.022),d));N.position.set(0,.035,-.132),v.add(N);const z=new le;z.position.set(0,.04,0),v.add(z);const k=de(new Z(new se(.185,.155,.44,14),o));k.scale.set(1.18,1,.72),k.position.set(0,.22,0),z.add(k);const B=de(new Z(new se(.162,.164,.055,14),o));B.scale.set(1.18,1,.74),B.position.set(0,.015,0),z.add(B);const U=de(new Z(new se(.182,.19,.135,14),r));U.scale.set(1.19,1,.74),U.position.set(0,.375,0),z.add(U);const F=de(new Z(new fi(.088,.3,6,12),r));F.rotation.z=Math.PI/2,F.scale.set(1,1,.92),F.position.set(0,.4,.004),z.add(F);const J=de(new Z(new se(.098,.118,.08,14),r));J.position.set(0,.465,.005),z.add(J);const Y=de(new Z(new se(.082,.092,.045,14),a));Y.position.set(0,.495,.002),z.add(Y);const H=new Z(new ee(.016,.42,.014),r);H.position.set(0,.22,-.125),H.rotation.x=.048,z.add(H);const q=new Z(new ee(.075,.014,.012),h);q.position.set(.095,.295,-.13),z.add(q);for(const Vt of[-1,1]){const G=de(new Z(new ee(.044,.36,.022),M));G.position.set(Vt*.112,.255,-.133),G.rotation.x=.045,z.add(G);const yt=de(new Z(new ee(.046,.026,.22),M));yt.position.set(Vt*.112,.456,.01),yt.rotation.x=-.12,z.add(yt);const nt=new Z(new ee(.048,.024,.028),h);nt.position.set(Vt*.112,.155,-.131),z.add(nt)}const at=new Z(new ee(.22,.02,.018),h);at.position.set(0,.31,-.143),z.add(at);const V=new le;V.name="backpack",V.position.set(0,.255,.205),z.add(V);const et=de(new Z(new ee(.3,.38,.175),p));V.add(et);for(const Vt of[-1,1]){const G=de(new Z(new se(.084,.084,.36,10),p));G.scale.set(.42,1,1),G.position.set(Vt*.138,0,0),V.add(G)}const Q=de(new Z(new se(.095,.095,.32,12),y));Q.rotation.z=Math.PI/2,Q.scale.set(.85,1,1.05),Q.position.set(0,.185,.006),V.add(Q);const it=de(new Z(new ee(.22,.19,.055),y));it.position.set(0,-.04,.102),V.add(it);for(const Vt of[-1,1]){const G=de(new Z(new ee(.028,.29,.016),M));G.position.set(Vt*.082,.06,.13),V.add(G);const yt=new Z(new ee(.036,.028,.022),d);yt.position.set(Vt*.082,-.02,.134),V.add(yt);const nt=de(new Z(new ee(.028,.018,.13),M));nt.position.set(Vt*.082,.242,.045),nt.rotation.x=.22,V.add(nt)}const ft=de(new Z(new se(.056,.056,.34,12),_));ft.rotation.z=Math.PI/2,ft.position.set(0,-.225,.032),V.add(ft);for(const Vt of[-1,1]){const G=de(new Z(new se(.061,.061,.022,12),M));G.rotation.z=Math.PI/2,G.position.set(Vt*.085,-.225,.032),V.add(G)}const Mt=de(new Z(new ee(.045,.13,.115),r));Mt.position.set(.17,-.09,.005),V.add(Mt);const mt=de(new Z(new se(.036,.036,.135,12),A));mt.position.set(.174,-.015,.005),V.add(mt);const Ut=new Z(new se(.021,.024,.028,10),h);Ut.position.set(.174,.064,.005),V.add(Ut);const ot=new Z(new ee(.085,.018,.018),h);ot.position.set(0,.258,-.03),V.add(ot);const $=new le;$.position.set(0,.5,0),z.add($);const P=de(new Z(new se(.056,.064,.11,12),c));P.position.set(0,.04,0),$.add(P);const dt=de(new Z(new $e(.125,16,14),c));dt.scale.set(.94,1.06,.98),dt.position.set(0,.16,-.005),$.add(dt);for(const Vt of[-1,1]){const G=de(new Z(new $e(.026,8,8),c));G.scale.set(.6,1.1,.85),G.position.set(Vt*.114,.155,.005),$.add(G)}const lt=de(new Z(new $e(.022,8,8),c));lt.scale.set(.85,1.05,1.2),lt.position.set(0,.152,-.122),$.add(lt);for(const Vt of[-1,1]){const G=new Z(new $e(.013,8,8),g);G.position.set(Vt*.042,.175,-.112),$.add(G);const yt=new Z(new ee(.032,.01,.012),f);yt.position.set(Vt*.042,.201,-.112),yt.rotation.z=Vt*-.08,$.add(yt)}const gt=new Z(new ee(.038,.009,.01),new Rt({color:10775638,roughness:.78}));gt.position.set(0,.116,-.114),$.add(gt);const vt=de(new Z(new $e(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));vt.scale.set(.96,.96,.96),vt.rotation.x=1.06,vt.position.set(0,.154,.008),$.add(vt);const zt=de(new Z(new $e(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));zt.scale.set(.99,.92,1.06),zt.position.set(0,.207,.004),zt.rotation.x=.02,$.add(zt);const bt=de(new Z(new se(.138,.139,.028,16),m));bt.scale.set(.99,1,1.06),bt.position.set(0,.209,.004),bt.rotation.x=.02,$.add(bt);const L=de(new Z(new se(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));L.scale.set(1.02,1,1.48),L.position.set(0,.199,-.02),L.rotation.x=.08,$.add(L);const T=new Z(new $e(.016,8,6),m);T.position.set(0,.333,.006),$.add(T);function j(Vt){const G=new le;G.position.set(Vt*.235,.4,0),z.add(G);const yt=de(new Z(new $e(.058,12,10),r));G.add(yt);const nt=de(new Z(new fi(.056,.21,6,10),o));nt.position.set(0,-.14,0),G.add(nt);const rt=new le;rt.position.set(0,-.26,0),G.add(rt);const ht=de(new Z(new $e(.054,12,10),o));rt.add(ht);const Tt=de(new Z(new fi(.05,.18,6,10),o));Tt.position.set(0,-.095,0),rt.add(Tt);const Lt=de(new Z(new se(.05,.045,.036,10),r));Lt.position.set(0,-.192,0),rt.add(Lt);const ne=de(new Z(new $e(.045,10,8),c));return ne.scale.set(.84,1.12,.94),ne.position.set(0,-.24,-.004),rt.add(ne),{shoulder:G,elbow:rt}}const ct=j(-1),pt=j(1);function ut(Vt){const G=new le;G.position.set(Vt*.105,-.02,0),v.add(G);const yt=de(new Z(new $e(.074,12,10),l));G.add(yt);const nt=de(new Z(new fi(.074,.3,6,10),l));nt.position.set(0,-.21,0),G.add(nt);const rt=new le;rt.position.set(0,-.41,0),G.add(rt);const ht=de(new Z(new $e(.068,12,10),l));rt.add(ht);const Tt=de(new Z(new ee(.092,.08,.036),u));Tt.position.set(0,.012,-.056),rt.add(Tt);const Lt=de(new Z(new fi(.062,.28,6,10),l));Lt.position.set(0,-.16,0),rt.add(Lt);const ne=de(new Z(new se(.066,.068,.048,12),b));ne.position.set(0,-.322,.002),rt.add(ne);const re=de(new Z(new ee(.116,.1,.145),w));re.position.set(0,-.378,-.008),rt.add(re);const Kt=de(new Z(new $e(.064,10,8),w));Kt.scale.set(.92,.72,1.38),Kt.position.set(0,-.398,-.092),rt.add(Kt);const ce=de(new Z(new ee(.126,.04,.248),R));return ce.position.set(0,-.44,-.05),rt.add(ce),{hip:G,knee:rt}}const Nt=ut(-1),Et=ut(1);let It=0,Jt=0,xt=0,Ot=0;const qt=new ts,Zt=new W(0,1,0);function Pt(Vt,G,yt,nt,rt){i.position.set(Vt,G,yt),s.rotation.y=nt,rt?(Zt.copy(rt).normalize(),qt.setFromUnitVectors(wg,Zt),t.quaternion.copy(qt)):t.quaternion.identity()}function Qt(Vt,{speed:G=0,maxWalkSpeed:yt=5.6,isSprinting:nt=!1}={}){const rt=Math.max(0,Math.min(.1,Vt)),ht=1-Math.exp(-10*rt);It+=(G-It)*ht;const Tt=nt||It>yt*1.15?1:0;Jt+=(Tt-Jt)*(1-Math.exp(-8*rt));const Lt=bg(It/1.2,0,1);xt+=It*rt*1.48,Ot+=rt;const ne=fs(.56,.92,Jt)*Lt,re=fs(.58,1.05,Jt)*Lt;Nt.hip.rotation.x=Math.sin(xt)*ne,Et.hip.rotation.x=Math.sin(xt+Math.PI)*ne,Nt.knee.rotation.x=-(Math.max(0,Math.cos(xt))*re+.06*Lt),Et.knee.rotation.x=-(Math.max(0,Math.cos(xt+Math.PI))*re+.06*Lt);const Kt=fs(.44,.8,Jt)*Lt;ct.shoulder.rotation.x=Math.sin(xt+Math.PI)*Kt,pt.shoulder.rotation.x=Math.sin(xt)*Kt,ct.shoulder.rotation.z=-.075-.03*Jt*Lt,pt.shoulder.rotation.z=.075+.03*Jt*Lt;const ce=fs(.32,.68,Jt);ct.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(xt+Math.PI))*ce)*Lt,pt.elbow.rotation.x=.14+(.14+Math.max(0,Math.sin(xt))*ce)*Lt;const Te=(Math.abs(Math.cos(xt))*.032-.018)*Lt,Fe=Math.sin(Ot*2.1)*.008*(1-Lt);v.position.y=S+Te,v.rotation.z=Math.cos(xt)*.032*Lt;const be=-fs(.06,.16,Jt)*Lt;z.position.y=.04+Fe,z.rotation.x=be,z.rotation.y=Math.sin(xt)*.09*Lt;const Ce=Math.sin(Ot*.65)*.06*(1-Lt);$.rotation.x=-be*.72+Math.sin(Ot*1.1)*.015*(1-Lt),$.rotation.y=-z.rotation.y*.65+Ce}function Xt(Vt){i.visible=Vt}return{group:i,setPose:Pt,update:Qt,setVisible:Xt}}function Ag(i,t,e){const n=i.getContext("2d"),s=t.minimapBbox,o=new Image;let r=!1;o.onload=()=>{r=!0},o.src="./data/ortho_minimap.jpg";function a(h,d){const c=(h-s.minX)/(s.maxX-s.minX),f=(d-s.minZ)/(s.maxZ-s.minZ);return[c*i.width,f*i.height]}function l(h,d){const c=i.getBoundingClientRect(),f=h/c.width,g=d/c.height;return[s.minX+f*(s.maxX-s.minX),s.minZ+g*(s.maxZ-s.minZ)]}i.addEventListener("click",h=>{const d=i.getBoundingClientRect(),[c,f]=l(h.clientX-d.left,h.clientY-d.top);e(c,f)});function u(h,d,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(o,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const b of t.buildings){const R=b.id===f;for(const S of b.parts)!S.exterior||S.exterior.length<3||(n.beginPath(),S.exterior.forEach(([v,E],D)=>{const[N,z]=a(v,E);D===0?n.moveTo(N,z):n.lineTo(N,z)}),n.closePath(),R?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):b.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[m,p]=a(h,d),y=Math.max(8,Math.min(g-8,m)),M=Math.max(8,Math.min(x-8,p)),_=-Math.sin(c),A=-Math.cos(c),w=Math.atan2(A,_);n.save(),n.translate(y,M),n.rotate(w),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(y,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:u}}const Cg=["N","NE","E","SE","S","SO","O","NO"];function Rg(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),s=document.getElementById("hud-header"),o=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),u=document.getElementById("hud-alt"),h=document.getElementById("hud-compass"),d=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),m=document.getElementById("mode-first-btn"),p=document.getElementById("mode-drone-btn"),y=[...document.querySelectorAll(".time-btn")],M=document.getElementById("inspect-toggle-btn"),_=document.getElementById("immersive-btn"),A=document.getElementById("house-inspector"),w=document.getElementById("insp-close-btn"),b=document.getElementById("insp-id"),R=document.getElementById("insp-id-inline"),S=document.getElementById("insp-label"),v=document.getElementById("insp-ref"),E=document.getElementById("insp-use"),D=document.getElementById("insp-floors"),N=document.getElementById("insp-year"),z=document.getElementById("insp-wall"),k=document.getElementById("insp-style"),B=document.getElementById("insp-photo-input"),U=document.getElementById("insp-reset-photo-btn"),F=document.getElementById("insp-focus-btn"),J=document.getElementById("insp-photo-preview-wrap"),Y=document.getElementById("insp-photo-preview"),H=document.getElementById("toast");let q=null,at=null,V=null;function et($,P=2800){H.textContent=$,H.classList.remove("hidden"),clearTimeout(q),q=setTimeout(()=>H.classList.add("hidden"),P)}function Q($,P){n.style.width=`${$}%`,P&&(e.textContent=P)}function it($){g.innerHTML="";for(const P of $){const dt=document.createElement("button");dt.type="button",dt.className="poi-btn",dt.textContent=P.name,dt.addEventListener("click",()=>i.onTeleportPoi(P)),g.appendChild(dt)}s.classList.remove("hidden"),o.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function ft($,P,dt,lt){u.textContent=`${Math.round($)} m`;const gt=Math.round(P/45)%8;h.textContent=Cg[gt],d.textContent=`${P}°`,c.textContent=dt==="drone"?"Vista aérea":lt}function Mt($){x.classList.toggle("active",$==="third"),m.classList.toggle("active",$==="first"),p.classList.toggle("active",$==="drone")}function mt($){M.setAttribute("aria-pressed",$?"true":"false")}function Ut($,P=null){const dt=P||$.mainFacade;at=$.data.id,V=dt?dt.wallKey:null;const lt=$.data;b.textContent=lt.id,R.textContent=lt.id,S.textContent=lt.label,v.textContent=lt.ref,E.textContent=lt.useLabel,D.textContent=lt.maxFloors===0?"Patio / muro":`${lt.maxFloors} ${lt.maxFloors===1?"planta":"plantas"}`,N.textContent=lt.year?`${lt.year}`:"—",z.textContent=dt?dt.label:"Sin pared editable";const gt=!!(dt&&dt.hasPhoto);k.textContent=gt?"Foto de prueba aplicada en esta pared":$.customStyleLabel?$.customStyleLabel:lt.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",U.disabled=!gt,dt&&dt.photoDataUrl?(Y.src=dt.photoDataUrl,J.classList.remove("hidden")):J.classList.add("hidden"),A.classList.remove("hidden"),window.innerWidth<=900&&(o.classList.add("collapsed"),f.textContent="+")}function ot(){at=null,V=null,A.classList.add("hidden")}f.addEventListener("click",()=>{const $=o.classList.toggle("collapsed");f.textContent=$?"+":"−"}),x.addEventListener("click",()=>{Mt("third"),i.onModeChange("third")}),m.addEventListener("click",()=>{Mt("first"),i.onModeChange("first")}),p.addEventListener("click",()=>{Mt("drone"),i.onModeChange("drone")});for(const $ of y)$.addEventListener("click",()=>{y.forEach(P=>P.classList.remove("active")),$.classList.add("active"),i.onTimeChange($.dataset.time)});M.addEventListener("click",()=>{i.onToggleInspect()}),_.addEventListener("click",()=>{i.onRequestImmersive(),et("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),w.addEventListener("click",()=>{ot(),i.onCloseInspector()}),B.addEventListener("change",$=>{const P=$.target.files&&$.target.files[0];!P||!at||(i.onApplyPhoto(at,V,P),B.value="")}),U.addEventListener("click",()=>{at&&i.onResetPhoto(at,V)}),F.addEventListener("click",()=>{at&&i.onFocusBuilding(at)});for(const $ of l.querySelectorAll(".touch-btn")){const P=$.dataset.key;$.addEventListener("pointerdown",lt=>{lt.preventDefault(),i.onVirtualKey(P,!0)});const dt=()=>i.onVirtualKey(P,!1);$.addEventListener("pointerup",dt),$.addEventListener("pointercancel",dt),$.addEventListener("pointerleave",dt)}return{setProgress:Q,finishLoading:it,updateTelemetry:ft,setModeActive:Mt,setInspectMode:mt,openInspector:Ut,closeInspector:ot,showToast:et}}const dn={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function Pg(){const i=new kn({side:un,depthWrite:!1,uniforms:{topColor:{value:new xe(dn.morning.zenith)},bottomColor:{value:new xe(dn.morning.horizon)},sunDir:{value:new W(.6,.5,.3).normalize()},sunColor:{value:new xe(16773590)}},vertexShader:`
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
    `}),t=new Z(new $e(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function Lg(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,s=null,o=!1;const r=Rg({onModeChange:U=>{t&&t.setMode(U)},onTimeChange:U=>m(U),onTeleportPoi:U=>{t&&(t.teleport(U.x,U.z,U.yaw,U.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${U.name}`))},onToggleInspect:()=>{if(o=!o,r.setInspectMode(o),e)for(const[U,F]of e.buildingsMap.entries())F.highlightMesh.visible=o||U===s;r.showToast(o?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(s=null,e)for(const U of e.buildingsMap.values())U.highlightMesh.visible=o},onApplyPhoto:(U,F,J)=>R(U,F,J),onResetPhoto:(U,F)=>S(U,F),onFocusBuilding:U=>v(U),onVirtualKey:(U,F)=>{t&&t.setVirtualKey(U,F)}}),a=new Om({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=tl,a.toneMapping=nl,a.toneMappingExposure=dn.morning.exposure;const l=new eh;l.background=new xe(dn.morning.horizon);const u=new pa(dn.morning.fog,dn.morning.fogDensity);l.fog=u;const h=new gn(62,window.innerWidth/window.innerHeight,.3,16e3),d=Pg();l.add(d.mesh);const c=new $h(dn.morning.hemiSky,dn.morning.hemiGround,dn.morning.hemiIntensity);l.add(c);const f=new Kh(dn.morning.sunColor,dn.morning.sunIntensity);f.position.set(...dn.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function m(U){const F=dn[U]||dn.morning;d.mat.uniforms.topColor.value.setHex(F.zenith),d.mat.uniforms.bottomColor.value.setHex(F.horizon),d.mat.uniforms.sunDir.value.set(...F.sunPos).normalize(),d.mat.uniforms.sunColor.value.setHex(F.sunColor),l.background.setHex(F.horizon),u.color.setHex(F.fog),u.density=F.fogDensity,f.color.setHex(F.sunColor),f.intensity=F.sunIntensity,f.position.set(...F.sunPos),c.color.setHex(F.hemiSky),c.groundColor.setHex(F.hemiGround),c.intensity=F.hemiIntensity,a.toneMappingExposure=F.exposure,x&&x.setLanternGlow(F.lantern),e&&e.setLanternGlow&&e.setLanternGlow(F.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const p=Bm();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const y=await qm(l,p);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(U=>U.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=_g(l,M,y.getElevation,p),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=vg(l,M,y.getElevation,e.isBlocked),m("morning");const _=new Qh,A=new Ft;function w(U,F=null){const J=e.buildingsMap.get(U);if(!J)return;s=U;for(const[H,q]of e.buildingsMap.entries())q.highlightMesh.visible=o||H===U;const Y=F&&J.walls&&J.walls.get(F)||J.mainFacade;r.openInspector(J,Y)}function b(U,F){const J=i.getBoundingClientRect();A.x=(U-J.left)/J.width*2-1,A.y=-((F-J.top)/J.height)*2+1,_.setFromCamera(A,h);const Y=_.intersectObjects(e.clickableMeshes,!1);if(Y.length>0){const H=Y[0];if(H.distance<280){const q=H.object.userData&&H.object.userData.buildingId,at=H.object.userData&&H.object.userData.wallKey;q&&w(q,at||null)}}}function R(U,F,J){const Y=e.buildingsMap.get(U),H=Y&&F&&Y.walls&&Y.walls.get(F)||Y&&Y.mainFacade;if(!Y||!H){r.showToast("Esta pared no admite foto de vista previa");return}const q=new FileReader;q.onload=()=>{const at=q.result,V=new Image;V.onload=()=>{const et=Xm(V,H.width,H.height);H.overlayMesh.material=et,H.overlayMesh.visible=!0,H.decGroup&&(H.decGroup.visible=!1),H.hasPhoto=!0,H.photoDataUrl=at,r.openInspector(Y,H),r.showToast(`Foto aplicada en ${Y.data.id} (${H.label})`)},V.src=at},q.readAsDataURL(J)}function S(U,F){const J=e.buildingsMap.get(U),Y=J&&F&&J.walls&&J.walls.get(F)||J&&J.mainFacade;!J||!Y||(Y.overlayMesh.visible=!1,Y.decGroup&&(Y.decGroup.visible=!0),Y.hasPhoto=!1,Y.photoDataUrl=null,r.openInspector(J,Y),r.showToast(`Restaurado acabado original en ${J.data.id}`))}function v(U){const F=e.buildingsMap.get(U);if(!(!F||!t)){if(F.customFocus){const J=F.customFocus,Y=Math.atan2(-(J.lookX-J.x),-(J.lookZ-J.z));t.teleport(J.x,J.z,Y,J.pitch??.16,!0)}else if(F.mainFacade){const J=F.mainFacade,Y=Math.max(10,Math.min(20,J.width*1.12)),H=J.midX+J.nx*Y,q=J.midZ+J.nz*Y,at=Math.atan2(-(J.midX-H),-(J.midZ-q));t.teleport(H,q,at,.08,!0)}else t.teleport(F.centerX+12,F.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const E=Tg();l.add(E.group),t=Sg(h,i,y.getElevation,e.isBlocked,M.spawn,b,{character:E,onModeChange:(U,F)=>{r.setModeActive(U),F&&r.showToast(U==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const D=document.getElementById("minimap-canvas");n=Ag(D,M,(U,F)=>{t.teleport(U,F,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{h.aspect=window.innerWidth/window.innerHeight,h.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function N(U,F){let J="Ligüerre de Ara",Y=1/0;for(const H of M.pois){const q=Math.hypot(U-H.x,F-H.z);q<Y&&(Y=q,J=H.name)}return Y>180?"Entorno del valle":J}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(U,F=null){w(U,F)},focusBuilding(U){w(U,null),v(U)},selectFirstResidential(){const U=M.buildings.find(F=>F.use==="1_residential")||M.buildings[0];return U&&w(U.id),U?U.id:null},setMode(U){t.setMode(U),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+y.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,characterVisible:E.group.visible,selectedBuildingId:s}}};let z=performance.now(),k=0;function B(U){requestAnimationFrame(B);const F=Math.min(.05,(U-z)*.001);if(z=U,t.update(F),d.mesh.position.copy(h.position),k+=F,k>.08){k=0;const J=t.state.pos.x,Y=t.state.pos.z,H=t.state.pos.y+y.originY;r.updateTelemetry(H,t.getHeadingDegrees(),t.state.mode,N(J,Y)),n.render(J,Y,t.state.yaw,s)}a.render(l,h)}requestAnimationFrame(B)}Lg().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
