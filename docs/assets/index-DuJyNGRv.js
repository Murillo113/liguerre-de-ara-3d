(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ba="174",P0=0,cc=1,I0=2,Gl=1,Hl=2,mi=3,Li=0,Un=1,on=2,Ri=0,Mo=1,lc=2,uc=3,dc=4,D0=5,Xi=100,L0=101,U0=102,F0=103,N0=104,O0=200,z0=201,B0=202,G0=203,qr=204,Zr=205,H0=206,k0=207,V0=208,W0=209,X0=210,Y0=211,$0=212,q0=213,Z0=214,Jr=0,Kr=1,jr=2,wo=3,Qr=4,ta=5,ea=6,na=7,kl=0,J0=1,K0=2,Pi=0,j0=1,Q0=2,tu=3,Vl=4,eu=5,nu=6,iu=7,Wl=300,bo=301,To=302,ia=303,oa=304,Js=306,Zo=1e3,qi=1001,sa=1002,Hn=1003,ou=1004,rs=1005,ii=1006,or=1007,Zi=1008,vi=1009,Xl=1010,Yl=1011,Jo=1012,Ga=1013,Ki=1014,oi=1015,ns=1016,Ha=1017,ka=1018,Eo=1020,$l=35902,ql=1021,Zl=1022,Qn=1023,Jl=1024,Kl=1025,So=1026,Ao=1027,Va=1028,Wa=1029,jl=1030,Xa=1031,Ya=1033,zs=33776,Bs=33777,Gs=33778,Hs=33779,ra=35840,aa=35841,ca=35842,la=35843,ua=36196,da=37492,ha=37496,fa=37808,pa=37809,ma=37810,ga=37811,xa=37812,_a=37813,va=37814,Ma=37815,Sa=37816,ya=37817,wa=37818,ba=37819,Ta=37820,Ea=37821,ks=36492,Aa=36494,Ca=36495,Ql=36283,Ra=36284,Pa=36285,Ia=36286,su=3200,ru=3201,t0=0,au=1,Ci="",$e="srgb",Co="srgb-linear",Xs="linear",tn="srgb",to=7680,hc=519,cu=512,lu=513,uu=514,e0=515,du=516,hu=517,fu=518,pu=519,fc=35044,pc="300 es",gi=2e3,Ys=2001;class Po{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vs=Math.PI/180,Da=180/Math.PI;function Io(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function mu(i,t){return(i%t+t)%t}function sr(i,t,e){return(1-e)*i+e*t}function Oo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class jt{constructor(t=0,e=0){jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(t,e,n,o,s,r,c,l,u){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,c,l,u)}set(t,e,n,o,s,r,c,l,u){const d=this.elements;return d[0]=t,d[1]=o,d[2]=c,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],c=n[3],l=n[6],u=n[1],d=n[4],h=n[7],a=n[2],f=n[5],g=n[8],x=o[0],p=o[3],m=o[6],S=o[1],M=o[4],v=o[7],C=o[2],b=o[5],E=o[8];return s[0]=r*x+c*S+l*C,s[3]=r*p+c*M+l*b,s[6]=r*m+c*v+l*E,s[1]=u*x+d*S+h*C,s[4]=u*p+d*M+h*b,s[7]=u*m+d*v+h*E,s[2]=a*x+f*S+g*C,s[5]=a*p+f*M+g*b,s[8]=a*m+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],c=t[5],l=t[6],u=t[7],d=t[8];return e*r*d-e*c*u-n*s*d+n*c*l+o*s*u-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],c=t[5],l=t[6],u=t[7],d=t[8],h=d*r-c*u,a=c*l-d*s,f=u*s-r*l,g=e*h+n*a+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=h*x,t[1]=(o*u-d*n)*x,t[2]=(c*n-o*r)*x,t[3]=a*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-c*e)*x,t[6]=f*x,t[7]=(n*l-u*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,c){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*c)+r+t,-o*u,o*l,-o*(-u*r+l*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(rr.makeScale(t,e)),this}rotate(t){return this.premultiply(rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const rr=new Be;function n0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){const i=Ko("canvas");return i.style.display="block",i}const mc={};function ki(i){i in mc||(mc[i]=!0,console.warn(i))}function xu(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function _u(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const gc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mu(){const i={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===tn&&(o.r=xi(o.r),o.g=xi(o.g),o.b=xi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tn&&(o.r=yo(o.r),o.g=yo(o.g),o.b=yo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ci?Xs:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Co]:{primaries:t,whitePoint:n,transfer:Xs,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:tn,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const Je=Mu();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let eo;class Su{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{eo===void 0&&(eo=Ko("canvas")),eo.width=t.width,eo.height=t.height;const n=eo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=eo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=xi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yu=0;class $a{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Io(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,c=o.length;r<c;r++)o[r].isDataTexture?s.push(ar(o[r].image)):s.push(ar(o[r]))}else s=ar(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Su.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wu=0;class An extends Po{constructor(t=An.DEFAULT_IMAGE,e=An.DEFAULT_MAPPING,n=qi,o=qi,s=ii,r=Zi,c=Qn,l=vi,u=An.DEFAULT_ANISOTROPY,d=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Io(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zo:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zo:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Wl;An.DEFAULT_ANISOTROPY=1;class en{constructor(t=0,e=0,n=0,o=1){en.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,u=l[0],d=l[4],h=l[8],a=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-a)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+a)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,v=(f+1)/2,C=(m+1)/2,b=(d+a)/4,E=(h+x)/4,P=(g+p)/4;return M>v&&M>C?M<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(M),o=b/n,s=E/n):v>C?v<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(v),n=b/o,s=P/o):C<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(C),n=E/s,o=P/s),this.set(n,o,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(a-d)*(a-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(a-d)/S,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this.w=Ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this.w=Ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bu extends Po{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new An(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let c=0;c<r;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new $a(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends bu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class i0 extends An{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tu extends An{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Do{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,c){let l=n[o+0],u=n[o+1],d=n[o+2],h=n[o+3];const a=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(c===0){t[e+0]=l,t[e+1]=u,t[e+2]=d,t[e+3]=h;return}if(c===1){t[e+0]=a,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==a||u!==f||d!==g){let p=1-c;const m=l*a+u*f+d*g+h*x,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,m*S);p=Math.sin(p*b)/C,c=Math.sin(c*b)/C}const v=c*S;if(l=l*p+a*v,u=u*p+f*v,d=d*p+g*v,h=h*p+x*v,p===1-c){const C=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=C,u*=C,d*=C,h*=C}}t[e]=l,t[e+1]=u,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const c=n[o],l=n[o+1],u=n[o+2],d=n[o+3],h=s[r],a=s[r+1],f=s[r+2],g=s[r+3];return t[e]=c*g+d*h+l*f-u*a,t[e+1]=l*g+d*a+u*h-c*f,t[e+2]=u*g+d*f+c*a-l*h,t[e+3]=d*g-c*h-l*a-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,c=Math.cos,l=Math.sin,u=c(n/2),d=c(o/2),h=c(s/2),a=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=a*d*h+u*f*g,this._y=u*f*h-a*d*g,this._z=u*d*g+a*f*h,this._w=u*d*h-a*f*g;break;case"YXZ":this._x=a*d*h+u*f*g,this._y=u*f*h-a*d*g,this._z=u*d*g-a*f*h,this._w=u*d*h+a*f*g;break;case"ZXY":this._x=a*d*h-u*f*g,this._y=u*f*h+a*d*g,this._z=u*d*g+a*f*h,this._w=u*d*h-a*f*g;break;case"ZYX":this._x=a*d*h-u*f*g,this._y=u*f*h+a*d*g,this._z=u*d*g-a*f*h,this._w=u*d*h+a*f*g;break;case"YZX":this._x=a*d*h+u*f*g,this._y=u*f*h+a*d*g,this._z=u*d*g-a*f*h,this._w=u*d*h-a*f*g;break;case"XZY":this._x=a*d*h-u*f*g,this._y=u*f*h-a*d*g,this._z=u*d*g+a*f*h,this._w=u*d*h+a*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],c=e[5],l=e[9],u=e[2],d=e[6],h=e[10],a=n+c+h;if(a>0){const f=.5/Math.sqrt(a+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-u)*f,this._z=(r-o)*f}else if(n>c&&n>h){const f=2*Math.sqrt(1+n-c-h);this._w=(d-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+u)/f}else if(c>h){const f=2*Math.sqrt(1+c-n-h);this._w=(s-u)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-c);this._w=(r-o)/f,this._x=(s+u)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,c=e._x,l=e._y,u=e._z,d=e._w;return this._x=n*d+r*c+o*u-s*l,this._y=o*d+r*l+s*c-n*u,this._z=s*d+r*u+n*l-o*c,this._w=r*d-n*c-o*l-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let c=r*t._w+n*t._x+o*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-c*c;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const u=Math.sqrt(l),d=Math.atan2(u,c),h=Math.sin((1-e)*d)/u,a=Math.sin(e*d)/u;return this._w=r*h+this._w*a,this._x=n*h+this._x*a,this._y=o*h+this._y*a,this._z=s*h+this._z*a,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,n=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,c=t.z,l=t.w,u=2*(r*o-c*n),d=2*(c*e-s*o),h=2*(s*n-r*e);return this.x=e+l*u+r*h-c*d,this.y=n+l*d+c*u-s*h,this.z=o+l*h+s*d-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,c=e.y,l=e.z;return this.x=o*l-s*c,this.y=s*r-n*l,this.z=n*c-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cr=new q,_c=new Do;class Ui{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,c=s.count;r<c;r++)t.isMesh===!0?t.getVertexPosition(r,Jn):Jn.fromBufferAttribute(s,r),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),as.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(t.matrixWorld),this.union(as)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),cs.subVectors(this.max,zo),no.subVectors(t.a,zo),io.subVectors(t.b,zo),oo.subVectors(t.c,zo),Si.subVectors(io,no),yi.subVectors(oo,io),Fi.subVectors(no,oo);let e=[0,-Si.z,Si.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,Si.z,0,-Si.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-Si.y,Si.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!lr(e,no,io,oo,cs)||(e=[1,0,0,0,1,0,0,0,1],!lr(e,no,io,oo,cs))?!1:(ls.crossVectors(Si,yi),e=[ls.x,ls.y,ls.z],lr(e,no,io,oo,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ui=[new q,new q,new q,new q,new q,new q,new q,new q],Jn=new q,as=new Ui,no=new q,io=new q,oo=new q,Si=new q,yi=new q,Fi=new q,zo=new q,cs=new q,ls=new q,Ni=new q;function lr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Ni.fromArray(i,s);const c=o.x*Math.abs(Ni.x)+o.y*Math.abs(Ni.y)+o.z*Math.abs(Ni.z),l=t.dot(Ni),u=e.dot(Ni),d=n.dot(Ni);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>c)return!1}return!0}const Eu=new Ui,Bo=new q,ur=new q;class Lo{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Eu.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bo.subVectors(t,this.center);const e=Bo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Bo,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bo.copy(t.center).add(ur)),this.expandByPoint(Bo.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new q,dr=new q,us=new q,wi=new q,hr=new q,ds=new q,fr=new q;class qa{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){dr.copy(t).add(e).multiplyScalar(.5),us.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(dr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(us),c=wi.dot(this.direction),l=-wi.dot(us),u=wi.lengthSq(),d=Math.abs(1-r*r);let h,a,f,g;if(d>0)if(h=r*l-c,a=r*c-l,g=s*d,h>=0)if(a>=-g)if(a<=g){const x=1/d;h*=x,a*=x,f=h*(h+r*a+2*c)+a*(r*h+a+2*l)+u}else a=s,h=Math.max(0,-(r*a+c)),f=-h*h+a*(a+2*l)+u;else a=-s,h=Math.max(0,-(r*a+c)),f=-h*h+a*(a+2*l)+u;else a<=-g?(h=Math.max(0,-(-r*s+c)),a=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+a*(a+2*l)+u):a<=g?(h=0,a=Math.min(Math.max(-s,-l),s),f=a*(a+2*l)+u):(h=Math.max(0,-(r*s+c)),a=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+a*(a+2*l)+u);else a=r>0?-s:s,h=Math.max(0,-(r*a+c)),f=-h*h+a*(a+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(dr).addScaledVector(us,a),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),o=di.dot(di)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),c=n-r,l=n+r;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,c,l;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,a=this.origin;return u>=0?(n=(t.min.x-a.x)*u,o=(t.max.x-a.x)*u):(n=(t.max.x-a.x)*u,o=(t.min.x-a.x)*u),d>=0?(s=(t.min.y-a.y)*d,r=(t.max.y-a.y)*d):(s=(t.max.y-a.y)*d,r=(t.min.y-a.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(c=(t.min.z-a.z)*h,l=(t.max.z-a.z)*h):(c=(t.max.z-a.z)*h,l=(t.min.z-a.z)*h),n>l||c>o)||((c>n||n!==n)&&(n=c),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,o,s){hr.subVectors(e,t),ds.subVectors(n,t),fr.crossVectors(hr,ds);let r=this.direction.dot(fr),c;if(r>0){if(o)return null;c=1}else if(r<0)c=-1,r=-r;else return null;wi.subVectors(this.origin,t);const l=c*this.direction.dot(ds.crossVectors(wi,ds));if(l<0)return null;const u=c*this.direction.dot(hr.cross(wi));if(u<0||l+u>r)return null;const d=-c*wi.dot(fr);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(t,e,n,o,s,r,c,l,u,d,h,a,f,g,x,p){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,c,l,u,d,h,a,f,g,x,p)}set(t,e,n,o,s,r,c,l,u,d,h,a,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=c,m[13]=l,m[2]=u,m[6]=d,m[10]=h,m[14]=a,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/so.setFromMatrixColumn(t,0).length(),s=1/so.setFromMatrixColumn(t,1).length(),r=1/so.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),c=Math.sin(n),l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const a=r*d,f=r*h,g=c*d,x=c*h;e[0]=l*d,e[4]=-l*h,e[8]=u,e[1]=f+g*u,e[5]=a-x*u,e[9]=-c*l,e[2]=x-a*u,e[6]=g+f*u,e[10]=r*l}else if(t.order==="YXZ"){const a=l*d,f=l*h,g=u*d,x=u*h;e[0]=a+x*c,e[4]=g*c-f,e[8]=r*u,e[1]=r*h,e[5]=r*d,e[9]=-c,e[2]=f*c-g,e[6]=x+a*c,e[10]=r*l}else if(t.order==="ZXY"){const a=l*d,f=l*h,g=u*d,x=u*h;e[0]=a-x*c,e[4]=-r*h,e[8]=g+f*c,e[1]=f+g*c,e[5]=r*d,e[9]=x-a*c,e[2]=-r*u,e[6]=c,e[10]=r*l}else if(t.order==="ZYX"){const a=r*d,f=r*h,g=c*d,x=c*h;e[0]=l*d,e[4]=g*u-f,e[8]=a*u+x,e[1]=l*h,e[5]=x*u+a,e[9]=f*u-g,e[2]=-u,e[6]=c*l,e[10]=r*l}else if(t.order==="YZX"){const a=r*l,f=r*u,g=c*l,x=c*u;e[0]=l*d,e[4]=x-a*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-c*d,e[2]=-u*d,e[6]=f*h+g,e[10]=a-x*h}else if(t.order==="XZY"){const a=r*l,f=r*u,g=c*l,x=c*u;e[0]=l*d,e[4]=-h,e[8]=u*d,e[1]=a*h+x,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=c*d,e[10]=x*h+a}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Au,t,Cu)}lookAt(t,e,n){const o=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),bi.crossVectors(n,zn),bi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),bi.crossVectors(n,zn)),bi.normalize(),hs.crossVectors(zn,bi),o[0]=bi.x,o[4]=hs.x,o[8]=zn.x,o[1]=bi.y,o[5]=hs.y,o[9]=zn.y,o[2]=bi.z,o[6]=hs.z,o[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],c=n[4],l=n[8],u=n[12],d=n[1],h=n[5],a=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],M=n[7],v=n[11],C=n[15],b=o[0],E=o[4],P=o[8],w=o[12],_=o[1],T=o[5],D=o[9],U=o[13],F=o[2],W=o[6],H=o[10],N=o[14],z=o[3],Y=o[7],V=o[11],J=o[15];return s[0]=r*b+c*_+l*F+u*z,s[4]=r*E+c*T+l*W+u*Y,s[8]=r*P+c*D+l*H+u*V,s[12]=r*w+c*U+l*N+u*J,s[1]=d*b+h*_+a*F+f*z,s[5]=d*E+h*T+a*W+f*Y,s[9]=d*P+h*D+a*H+f*V,s[13]=d*w+h*U+a*N+f*J,s[2]=g*b+x*_+p*F+m*z,s[6]=g*E+x*T+p*W+m*Y,s[10]=g*P+x*D+p*H+m*V,s[14]=g*w+x*U+p*N+m*J,s[3]=S*b+M*_+v*F+C*z,s[7]=S*E+M*T+v*W+C*Y,s[11]=S*P+M*D+v*H+C*V,s[15]=S*w+M*U+v*N+C*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],c=t[5],l=t[9],u=t[13],d=t[2],h=t[6],a=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*h-o*u*h-s*c*a+n*u*a+o*c*f-n*l*f)+x*(+e*l*f-e*u*a+s*r*a-o*r*f+o*u*d-s*l*d)+p*(+e*u*h-e*c*f-s*r*h+n*r*f+s*c*d-n*u*d)+m*(-o*c*d-e*l*h+e*c*a+o*r*h-n*r*a+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],c=t[5],l=t[6],u=t[7],d=t[8],h=t[9],a=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],S=h*p*u-x*a*u+x*l*f-c*p*f-h*l*m+c*a*m,M=g*a*u-d*p*u-g*l*f+r*p*f+d*l*m-r*a*m,v=d*x*u-g*h*u+g*c*f-r*x*f-d*c*m+r*h*m,C=g*h*l-d*x*l-g*c*a+r*x*a+d*c*p-r*h*p,b=e*S+n*M+o*v+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=S*E,t[1]=(x*a*s-h*p*s-x*o*f+n*p*f+h*o*m-n*a*m)*E,t[2]=(c*p*s-x*l*s+x*o*u-n*p*u-c*o*m+n*l*m)*E,t[3]=(h*l*s-c*a*s-h*o*u+n*a*u+c*o*f-n*l*f)*E,t[4]=M*E,t[5]=(d*p*s-g*a*s+g*o*f-e*p*f-d*o*m+e*a*m)*E,t[6]=(g*l*s-r*p*s-g*o*u+e*p*u+r*o*m-e*l*m)*E,t[7]=(r*a*s-d*l*s+d*o*u-e*a*u-r*o*f+e*l*f)*E,t[8]=v*E,t[9]=(g*h*s-d*x*s-g*n*f+e*x*f+d*n*m-e*h*m)*E,t[10]=(r*x*s-g*c*s+g*n*u-e*x*u-r*n*m+e*c*m)*E,t[11]=(d*c*s-r*h*s-d*n*u+e*h*u+r*n*f-e*c*f)*E,t[12]=C*E,t[13]=(d*x*o-g*h*o+g*n*a-e*x*a-d*n*p+e*h*p)*E,t[14]=(g*c*o-r*x*o-g*n*l+e*x*l+r*n*p-e*c*p)*E,t[15]=(r*h*o-d*c*o+d*n*l-e*h*l-r*n*a+e*c*a)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,c=t.y,l=t.z,u=s*r,d=s*c;return this.set(u*r+n,u*c-o*l,u*l+o*c,0,u*c+o*l,d*c+n,d*l-o*r,0,u*l-o*c,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,c=e._z,l=e._w,u=s+s,d=r+r,h=c+c,a=s*u,f=s*d,g=s*h,x=r*d,p=r*h,m=c*h,S=l*u,M=l*d,v=l*h,C=n.x,b=n.y,E=n.z;return o[0]=(1-(x+m))*C,o[1]=(f+v)*C,o[2]=(g-M)*C,o[3]=0,o[4]=(f-v)*b,o[5]=(1-(a+m))*b,o[6]=(p+S)*b,o[7]=0,o[8]=(g+M)*E,o[9]=(p-S)*E,o[10]=(1-(a+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=so.set(o[0],o[1],o[2]).length();const r=so.set(o[4],o[5],o[6]).length(),c=so.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Kn.copy(this);const u=1/s,d=1/r,h=1/c;return Kn.elements[0]*=u,Kn.elements[1]*=u,Kn.elements[2]*=u,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=s,n.y=r,n.z=c,this}makePerspective(t,e,n,o,s,r,c=gi){const l=this.elements,u=2*s/(e-t),d=2*s/(n-o),h=(e+t)/(e-t),a=(n+o)/(n-o);let f,g;if(c===gi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(c===Ys)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=a,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,c=gi){const l=this.elements,u=1/(e-t),d=1/(n-o),h=1/(r-s),a=(e+t)*u,f=(n+o)*d;let g,x;if(c===gi)g=(r+s)*h,x=-2*h;else if(c===Ys)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-a,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const so=new q,Kn=new je,Au=new q(0,0,0),Cu=new q(1,1,1),bi=new q,hs=new q,zn=new q,vc=new je,Mc=new Do;class si{constructor(t=0,e=0,n=0,o=si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],c=o[8],l=o[1],u=o[5],d=o[9],h=o[2],a=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(a,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(a,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(a,u),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ru=0;const Sc=new q,ro=new Do,hi=new je,fs=new q,Go=new q,Pu=new q,Iu=new Do,yc=new q(1,0,0),wc=new q(0,1,0),bc=new q(0,0,1),Tc={type:"added"},Du={type:"removed"},ao={type:"childadded",child:null},pr={type:"childremoved",child:null};class _n extends Po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new q,e=new si,n=new Do,o=new q(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new je},normalMatrix:{value:new Be}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(wc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return Sc.copy(t).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(wc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fs.copy(t):fs.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Go,fs,this.up):hi.lookAt(fs,Go,this.up),this.quaternion.setFromRotationMatrix(hi),o&&(hi.extractRotation(o.matrixWorld),ro.setFromRotationMatrix(hi),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),ao.child=t,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),pr.child=t,this.dispatchEvent(pr),pr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,Iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,u=this.material.length;l<u;l++)c.push(s(t.materials,this.material[l]));o.material=c}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];o.animations.push(s(t.animations,l))}}if(e){const c=r(t.geometries),l=r(t.materials),u=r(t.textures),d=r(t.images),h=r(t.shapes),a=r(t.skeletons),f=r(t.animations),g=r(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),a.length>0&&(n.skeletons=a),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(c){const l=[];for(const u in c){const d=c[u];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}_n.DEFAULT_UP=new q(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new q,fi=new q,mr=new q,pi=new q,co=new q,lo=new q,Ec=new q,gr=new q,xr=new q,_r=new q,vr=new en,Mr=new en,Sr=new en;class Xn{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),jn.subVectors(t,e),o.cross(jn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){jn.subVectors(o,e),fi.subVectors(n,e),mr.subVectors(t,e);const r=jn.dot(jn),c=jn.dot(fi),l=jn.dot(mr),u=fi.dot(fi),d=fi.dot(mr),h=r*u-c*c;if(h===0)return s.set(0,0,0),null;const a=1/h,f=(u*l-c*d)*a,g=(r*d-c*l)*a;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,o,s,r,c,l){return this.getBarycoord(t,e,n,o,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(r,pi.y),l.addScaledVector(c,pi.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return vr.setScalar(0),Mr.setScalar(0),Sr.setScalar(0),vr.fromBufferAttribute(t,e),Mr.fromBufferAttribute(t,n),Sr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(vr,s.x),r.addScaledVector(Mr,s.y),r.addScaledVector(Sr,s.z),r}static isFrontFacing(t,e,n,o){return jn.subVectors(n,e),fi.subVectors(t,e),jn.cross(fi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),jn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return Xn.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,c;co.subVectors(o,n),lo.subVectors(s,n),gr.subVectors(t,n);const l=co.dot(gr),u=lo.dot(gr);if(l<=0&&u<=0)return e.copy(n);xr.subVectors(t,o);const d=co.dot(xr),h=lo.dot(xr);if(d>=0&&h<=d)return e.copy(o);const a=l*h-d*u;if(a<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(co,r);_r.subVectors(t,s);const f=co.dot(_r),g=lo.dot(_r);if(g>=0&&f<=g)return e.copy(s);const x=f*u-l*g;if(x<=0&&u>=0&&g<=0)return c=u/(u-g),e.copy(n).addScaledVector(lo,c);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Ec.subVectors(s,o),c=(h-d)/(h-d+(f-g)),e.copy(o).addScaledVector(Ec,c);const m=1/(p+x+a);return r=x*m,c=a*m,e.copy(n).addScaledVector(co,r).addScaledVector(lo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ps={h:0,s:0,l:0};function yr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ke{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Je.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Je.workingColorSpace){return this.r=t,this.g=e,this.b=n,Je.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Je.workingColorSpace){if(t=mu(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=yr(r,s,t+1/3),this.g=yr(r,s,t),this.b=yr(r,s,t-1/3)}return Je.toWorkingColorSpace(this,o),this}setStyle(t,e=$e){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],c=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=o0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Je.fromWorkingColorSpace(Pn.copy(this),t),Math.round(Ve(Pn.r*255,0,255))*65536+Math.round(Ve(Pn.g*255,0,255))*256+Math.round(Ve(Pn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Je.workingColorSpace){Je.fromWorkingColorSpace(Pn.copy(this),e);const n=Pn.r,o=Pn.g,s=Pn.b,r=Math.max(n,o,s),c=Math.min(n,o,s);let l,u;const d=(c+r)/2;if(c===r)l=0,u=0;else{const h=r-c;switch(u=d<=.5?h/(r+c):h/(2-r-c),r){case n:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-n)/h+2;break;case s:l=(n-o)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=d,t}getRGB(t,e=Je.workingColorSpace){return Je.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=$e){Je.fromWorkingColorSpace(Pn.copy(this),t);const e=Pn.r,n=Pn.g,o=Pn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(ps);const n=sr(Ti.h,ps.h,e),o=sr(Ti.s,ps.s,e),s=sr(Ti.l,ps.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new ke;ke.NAMES=o0;let Lu=0;class Uo extends Po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=Mo,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=Zr,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mo&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Zr&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==to&&(n.stencilFail=this.stencilFail),this.stencilZFail!==to&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==to&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const c in s){const l=s[c];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ja extends Uo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gn=new q,ms=new jt;let Uu=0;class Ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array),o=Fn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array),o=Fn(o,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}}class s0 extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class r0 extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ze extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fu=0;const Wn=new je,wr=new _n,uo=new q,Bn=new Ui,Ho=new Ui,En=new q;class qe extends Po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n0(t)?r0:s0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Be().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return wr.lookAt(t),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const c=e[s];Ho.setFromBufferAttribute(c),this.morphTargetsRelative?(En.addVectors(Bn.min,Ho.min),Bn.expandByPoint(En),En.addVectors(Bn.max,Ho.max),Bn.expandByPoint(En)):(Bn.expandByPoint(Ho.min),Bn.expandByPoint(Ho.max))}Bn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)En.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(En));if(e)for(let s=0,r=e.length;s<r;s++){const c=e[s],l=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++)En.fromBufferAttribute(c,u),l&&(uo.fromBufferAttribute(t,u),En.add(uo)),o=Math.max(o,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),c=[],l=[];for(let P=0;P<n.count;P++)c[P]=new q,l[P]=new q;const u=new q,d=new q,h=new q,a=new jt,f=new jt,g=new jt,x=new q,p=new q;function m(P,w,_){u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),a.fromBufferAttribute(s,P),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),d.sub(u),h.sub(u),f.sub(a),g.sub(a);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),c[P].add(x),c[w].add(x),c[_].add(x),l[P].add(p),l[w].add(p),l[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,w=S.length;P<w;++P){const _=S[P],T=_.start,D=_.count;for(let U=T,F=T+D;U<F;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new q,v=new q,C=new q,b=new q;function E(P){C.fromBufferAttribute(o,P),b.copy(C);const w=c[P];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(b,w);const T=v.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,T)}for(let P=0,w=S.length;P<w;++P){const _=S[P],T=_.start,D=_.count;for(let U=T,F=T+D;U<F;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let a=0,f=n.count;a<f;a++)n.setXYZ(a,0,0,0);const o=new q,s=new q,r=new q,c=new q,l=new q,u=new q,d=new q,h=new q;if(t)for(let a=0,f=t.count;a<f;a+=3){const g=t.getX(a+0),x=t.getX(a+1),p=t.getX(a+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,p),c.add(d),l.add(d),u.add(d),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let a=0,f=e.count;a<f;a+=3)o.fromBufferAttribute(e,a+0),s.fromBufferAttribute(e,a+1),r.fromBufferAttribute(e,a+2),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),n.setXYZ(a+0,d.x,d.y,d.z),n.setXYZ(a+1,d.x,d.y,d.z),n.setXYZ(a+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(c,l){const u=c.array,d=c.itemSize,h=c.normalized,a=new u.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){c.isInterleavedBufferAttribute?f=l[x]*c.data.stride+c.offset:f=l[x]*d;for(let m=0;m<d;m++)a[g++]=u[f++]}return new Ue(a,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new qe,n=this.index.array,o=this.attributes;for(const c in o){const l=o[c],u=t(l,n);e.setAttribute(c,u)}const s=this.morphAttributes;for(const c in s){const l=[],u=s[c];for(let d=0,h=u.length;d<h;d++){const a=u[d],f=t(a,n);l.push(f)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let c=0,l=r.length;c<l;c++){const u=r[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let h=0,a=u.length;h<a;h++){const f=u[h];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const u in o){const d=o[u];this.setAttribute(u,d.clone(e))}const s=t.morphAttributes;for(const u in s){const d=[],h=s[u];for(let a=0,f=h.length;a<f;a++)d.push(h[a].clone(e));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,d=r.length;u<d;u++){const h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new je,Oi=new qa,gs=new Lo,Cc=new q,xs=new q,_s=new q,vs=new q,br=new q,Ms=new q,Rc=new q,Ss=new q;class G extends _n{constructor(t=new qe,e=new Ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const c=this.morphTargetInfluences;if(s&&c){Ms.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=c[l],h=s[l];d!==0&&(br.fromBufferAttribute(h,t),r?Ms.addScaledVector(br,d):Ms.addScaledVector(br.sub(e),d))}e.add(Ms)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(s),Oi.copy(t.ray).recast(t.near),!(gs.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(gs,Cc)===null||Oi.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Ac.copy(s).invert(),Oi.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,c=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,a=s.groups,f=s.drawRange;if(c!==null)if(Array.isArray(r))for(let g=0,x=a.length;g<x;g++){const p=a[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=M;v<C;v+=3){const b=c.getX(v),E=c.getX(v+1),P=c.getX(v+2);o=ys(this,m,t,n,u,d,h,b,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=c.getX(p),M=c.getX(p+1),v=c.getX(p+2);o=ys(this,r,t,n,u,d,h,S,M,v),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=a.length;g<x;g++){const p=a[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,C=M;v<C;v+=3){const b=v,E=v+1,P=v+2;o=ys(this,m,t,n,u,d,h,b,E,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,M=p+1,v=p+2;o=ys(this,r,t,n,u,d,h,S,M,v),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function Nu(i,t,e,n,o,s,r,c){let l;if(t.side===Un?l=n.intersectTriangle(r,s,o,!0,c):l=n.intersectTriangle(o,s,r,t.side===Li,c),l===null)return null;Ss.copy(c),Ss.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Ss);return u<e.near||u>e.far?null:{distance:u,point:Ss.clone(),object:i}}function ys(i,t,e,n,o,s,r,c,l,u){i.getVertexPosition(c,xs),i.getVertexPosition(l,_s),i.getVertexPosition(u,vs);const d=Nu(i,t,e,n,xs,_s,vs,Rc);if(d){const h=new q;Xn.getBarycoord(Rc,xs,_s,vs,h),o&&(d.uv=Xn.getInterpolatedAttribute(o,c,l,u,h,new jt)),s&&(d.uv1=Xn.getInterpolatedAttribute(s,c,l,u,h,new jt)),r&&(d.normal=Xn.getInterpolatedAttribute(r,c,l,u,h,new q),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const a={a:c,b:l,c:u,normal:new q,materialIndex:0};Xn.getNormal(xs,_s,vs,a.normal),d.face=a,d.barycoord=h}return d}class he extends qe{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const c=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],u=[],d=[],h=[];let a=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(h,2));function g(x,p,m,S,M,v,C,b,E,P,w){const _=v/E,T=C/P,D=v/2,U=C/2,F=b/2,W=E+1,H=P+1;let N=0,z=0;const Y=new q;for(let V=0;V<H;V++){const J=V*T-U;for(let et=0;et<W;et++){const $=et*_-D;Y[x]=$*S,Y[p]=J*M,Y[m]=F,u.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=b>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(et/E),h.push(1-V/P),N+=1}}for(let V=0;V<P;V++)for(let J=0;J<E;J++){const et=a+J+W*V,$=a+J+W*(V+1),k=a+(J+1)+W*(V+1),st=a+(J+1)+W*V;l.push(et,$,st),l.push($,k,st),z+=6}c.addGroup(f,z,w),f+=z,a+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ro(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=Ro(i[e]);for(const o in n)t[o]=n[o]}return t}function Ou(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function a0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Je.workingColorSpace}const zu={clone:Ro,merge:Dn};var Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Uo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ro(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class c0 extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new q,Pc=new jt,Ic=new jt;class Gn extends c0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Pc,Ic),e.subVectors(Ic,Pc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/u,o*=r.width/l,n*=r.height/u}const c=this.filmOffset;c!==0&&(s+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ho=-90,fo=1;class Hu extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Gn(ho,fo,t,e);o.layers=this.layers,this.add(o);const s=new Gn(ho,fo,t,e);s.layers=this.layers,this.add(s);const r=new Gn(ho,fo,t,e);r.layers=this.layers,this.add(r);const c=new Gn(ho,fo,t,e);c.layers=this.layers,this.add(c);const l=new Gn(ho,fo,t,e);l.layers=this.layers,this.add(l);const u=new Gn(ho,fo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,c,l]=e;for(const u of e)this.remove(u);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,c,l,u,d]=this.children,h=t.getRenderTarget(),a=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,c),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,u),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(h,a,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class l0 extends An{constructor(t,e,n,o,s,r,c,l,u,d){t=t!==void 0?t:[],e=e!==void 0?e:bo,super(t,e,n,o,s,r,c,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ku extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new l0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new he(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:Ro(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Ri});s.uniforms.tEquirect.value=e;const r=new G(o,s),c=e.minFilter;return e.minFilter===Zi&&(e.minFilter=ii),new Hu(1,10,this).update(t,r),e.minFilter=c,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class me extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vu={type:"move"};class Tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const c=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(u,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],a=d.position.distanceTo(h.position),f=.02,g=.005;u.inputState.pinching&&a>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&a<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(t),this.density=e}clone(){return new Ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wu extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xu extends An{constructor(t=null,e=1,n=1,o,s,r,c,l,u=Hn,d=Hn,h,a){super(null,r,c,l,u,d,o,s,h,a),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dc extends Ue{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const po=new je,Lc=new je,ws=[],Uc=new Ui,Yu=new je,ko=new G,Vo=new Lo;class bs extends G{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,Yu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,po),Uc.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,po),Vo.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let c=0;c<n.length;c++)n[c]=o[r+c]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,po),Lc.multiplyMatrices(n,po),ko.matrixWorld=Lc,ko.raycast(t,ws);for(let r=0,c=ws.length;r<c;r++){const l=ws[r];l.instanceId=s,l.object=this,e.push(l)}ws.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xu(new Float32Array(o*this.count),o,this.count,Va,oi));const s=this.morphTexture.source.data.data;let r=0;for(let u=0;u<n.length;u++)r+=n[u];const c=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=c,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Er=new q,$u=new q,qu=new Be;class Vi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Er.subVectors(n,e).cross($u.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Er),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qu.getNormalMatrix(t),o=this.coplanarPoint(Er).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Lo,Ts=new q;class ja{constructor(t=new Vi,e=new Vi,n=new Vi,o=new Vi,s=new Vi,r=new Vi){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(o),c[4].copy(s),c[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){const n=this.planes,o=t.elements,s=o[0],r=o[1],c=o[2],l=o[3],u=o[4],d=o[5],h=o[6],a=o[7],f=o[8],g=o[9],x=o[10],p=o[11],m=o[12],S=o[13],M=o[14],v=o[15];if(n[0].setComponents(l-s,a-u,p-f,v-m).normalize(),n[1].setComponents(l+s,a+u,p+f,v+m).normalize(),n[2].setComponents(l+r,a+d,p+g,v+S).normalize(),n[3].setComponents(l-r,a-d,p-g,v-S).normalize(),n[4].setComponents(l-c,a-h,p-x,v-M).normalize(),e===gi)n[5].setComponents(l+c,a+h,p+x,v+M).normalize();else if(e===Ys)n[5].setComponents(c,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(Ts.x=o.normal.x>0?t.max.x:t.min.x,Ts.y=o.normal.y>0?t.max.y:t.min.y,Ts.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class u0 extends Uo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $s=new q,qs=new q,Fc=new je,Wo=new qa,Es=new Lo,Ar=new q,Nc=new q;class Zu extends _n{constructor(t=new qe,e=new u0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)$s.fromBufferAttribute(e,o-1),qs.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=$s.distanceTo(qs);t.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(o),Es.radius+=s,t.ray.intersectsSphere(Es)===!1)return;Fc.copy(o).invert(),Wo.copy(t.ray).applyMatrix4(Fc);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,u=this.isLineSegments?2:1,d=n.index,a=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=u){const m=d.getX(x),S=d.getX(x+1),M=As(this,t,Wo,l,m,S,x);M&&e.push(M)}if(this.isLineLoop){const x=d.getX(g-1),p=d.getX(f),m=As(this,t,Wo,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(a.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=u){const m=As(this,t,Wo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=As(this,t,Wo,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function As(i,t,e,n,o,s,r){const c=i.geometry.attributes.position;if($s.fromBufferAttribute(c,o),qs.fromBufferAttribute(c,s),e.distanceSqToSegment($s,qs,Ar,Nc)>n)return;Ar.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Ar);if(!(u<t.near||u>t.far))return{distance:u,point:Nc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Oc=new q,zc=new q;class Ju extends Zu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)Oc.fromBufferAttribute(e,o),zc.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Oc.distanceTo(zc);t.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Se extends An{constructor(t,e,n,o,s,r,c,l,u){super(t,e,n,o,s,r,c,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class d0 extends An{constructor(t,e,n,o,s,r,c,l,u,d=So){if(d!==So&&d!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===So&&(n=Ki),n===void 0&&d===Ao&&(n=Eo),super(null,o,s,r,c,l,d,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=c!==void 0?c:Hn,this.minFilter=l!==void 0?l:Hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let c=0,l=s-1,u;for(;c<=l;)if(o=Math.floor(c+(l-c)/2),u=n[o]-r,u<0)c=o+1;else if(u>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],a=n[o+1]-d,f=(r-d)/a;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),c=this.getPoint(s),l=e||(r.isVector2?new jt:new q);return l.copy(c).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new q,o=[],s=[],r=[],c=new q,l=new je;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new q)}s[0]=new q,r[0]=new q;let u=Number.MAX_VALUE;const d=Math.abs(o[0].x),h=Math.abs(o[0].y),a=Math.abs(o[0].z);d<=u&&(u=d,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),a<=u&&n.set(0,0,1),c.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],c),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),c.crossVectors(o[f-1],o[f]),c.length()>Number.EPSILON){c.normalize();const g=Math.acos(Ve(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(c,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(Ve(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(c.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qa extends ci{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=c,this.aRotation=l}getPoint(t,e=new jt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const c=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),a=l-this.aX,f=u-this.aY;l=a*d-f*h+this.aX,u=a*h+f*d+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ku extends Qa{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function tc(){let i=0,t=0,e=0,n=0;function o(s,r,c,l){i=s,t=c,e=-3*s+3*r-2*c-l,n=2*s-2*r+c+l}return{initCatmullRom:function(s,r,c,l,u){o(r,c,u*(c-s),u*(l-r))},initNonuniformCatmullRom:function(s,r,c,l,u,d,h){let a=(r-s)/u-(c-s)/(u+d)+(c-r)/d,f=(c-r)/d-(l-r)/(d+h)+(l-c)/h;a*=d,f*=d,o(r,c,a,f)},calc:function(s){const r=s*s,c=r*s;return i+t*s+e*r+n*c}}}const Cs=new q,Cr=new tc,Rr=new tc,Pr=new tc;class ju extends ci{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new q){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let c=Math.floor(r),l=r-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:l===0&&c===s-1&&(c=s-2,l=1);let u,d;this.closed||c>0?u=o[(c-1)%s]:(Cs.subVectors(o[0],o[1]).add(o[0]),u=Cs);const h=o[c%s],a=o[(c+1)%s];if(this.closed||c+2<s?d=o[(c+2)%s]:(Cs.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=Cs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(a),f),p=Math.pow(a.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Cr.initNonuniformCatmullRom(u.x,h.x,a.x,d.x,g,x,p),Rr.initNonuniformCatmullRom(u.y,h.y,a.y,d.y,g,x,p),Pr.initNonuniformCatmullRom(u.z,h.z,a.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(Cr.initCatmullRom(u.x,h.x,a.x,d.x,this.tension),Rr.initCatmullRom(u.y,h.y,a.y,d.y,this.tension),Pr.initCatmullRom(u.z,h.z,a.z,d.z,this.tension));return n.set(Cr.calc(l),Rr.calc(l),Pr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new q().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,c=i*i,l=i*c;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*c+s*i+e}function Qu(i,t){const e=1-i;return e*e*t}function td(i,t){return 2*(1-i)*i*t}function ed(i,t){return i*i*t}function $o(i,t,e,n){return Qu(i,t)+td(i,e)+ed(i,n)}function nd(i,t){const e=1-i;return e*e*e*t}function id(i,t){const e=1-i;return 3*e*e*i*t}function od(i,t){return 3*(1-i)*i*i*t}function sd(i,t){return i*i*i*t}function qo(i,t,e,n,o){return nd(i,t)+id(i,e)+od(i,n)+sd(i,o)}class h0 extends ci{constructor(t=new jt,e=new jt,n=new jt,o=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new jt){const n=e,o=this.v0,s=this.v1,r=this.v2,c=this.v3;return n.set(qo(t,o.x,s.x,r.x,c.x),qo(t,o.y,s.y,r.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rd extends ci{constructor(t=new q,e=new q,n=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new q){const n=e,o=this.v0,s=this.v1,r=this.v2,c=this.v3;return n.set(qo(t,o.x,s.x,r.x,c.x),qo(t,o.y,s.y,r.y,c.y),qo(t,o.z,s.z,r.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class f0 extends ci{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends ci{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class p0 extends ci{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set($o(t,o.x,s.x,r.x),$o(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends ci{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set($o(t,o.x,s.x,r.x),$o(t,o.y,s.y,r.y),$o(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class m0 extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),c=s-r,l=o[r===0?r:r-1],u=o[r],d=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(Bc(c,l.x,u.x,d.x,h.x),Bc(c,l.y,u.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new jt().fromArray(o))}return this}}var La=Object.freeze({__proto__:null,ArcCurve:Ku,CatmullRomCurve3:ju,CubicBezierCurve:h0,CubicBezierCurve3:rd,EllipseCurve:Qa,LineCurve:f0,LineCurve3:ad,QuadraticBezierCurve:p0,QuadraticBezierCurve3:cd,SplineCurve:m0});class ld extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,c=this.curves[s],l=c.getLength(),u=l===0?0:1-r/l;return c.getPointAt(u,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],c=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(c);for(let u=0;u<l.length;u++){const d=l[u];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new La[o.type]().fromJSON(o))}return this}}class Zs extends ld{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new f0(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new p0(this.currentPoint.clone(),new jt(t,e),new jt(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const c=new h0(this.currentPoint.clone(),new jt(t,e),new jt(n,o),new jt(s,r));return this.curves.push(c),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new m0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,c,l){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,e+d,n,o,s,r,c,l),this}absellipse(t,e,n,o,s,r,c,l){const u=new Qa(t,e,n,o,s,r,c,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ec extends qe{constructor(t=[new jt(0,-.5),new jt(.5,0),new jt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=Ve(o,0,Math.PI*2);const s=[],r=[],c=[],l=[],u=[],d=1/e,h=new q,a=new jt,f=new q,g=new q,x=new q;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const M=n+S*d*o,v=Math.sin(M),C=Math.cos(M);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*C,r.push(h.x,h.y,h.z),a.x=S/e,a.y=b/(t.length-1),c.push(a.x,a.y);const E=l[3*b+0]*v,P=l[3*b+1],w=l[3*b+0]*C;u.push(E,P,w)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const v=M+S*t.length,C=v,b=v+t.length,E=v+t.length+1,P=v+1;s.push(C,b,P),s.push(E,P,b)}this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(c,2)),this.setAttribute("normal",new Ze(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.points,t.segments,t.phiStart,t.phiLength)}}class Yi extends ec{constructor(t=1,e=1,n=4,o=8){const s=new Zs;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new Yi(t.radius,t.length,t.capSegments,t.radialSegments)}}class nc extends qe{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],c=[],l=[],u=new q,d=new jt;r.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let h=0,a=3;h<=e;h++,a+=3){const f=n+h/e*o;u.x=t*Math.cos(f),u.y=t*Math.sin(f),r.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(r[a]/t+1)/2,d.y=(r[a+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class te extends qe{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:l};const u=this;o=Math.floor(o),s=Math.floor(s);const d=[],h=[],a=[],f=[];let g=0;const x=[],p=n/2;let m=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(f,2));function S(){const v=new q,C=new q;let b=0;const E=(e-t)/n;for(let P=0;P<=s;P++){const w=[],_=P/s,T=_*(e-t)+t;for(let D=0;D<=o;D++){const U=D/o,F=U*l+c,W=Math.sin(F),H=Math.cos(F);C.x=T*W,C.y=-_*n+p,C.z=T*H,h.push(C.x,C.y,C.z),v.set(W,E,H).normalize(),a.push(v.x,v.y,v.z),f.push(U,1-_),w.push(g++)}x.push(w)}for(let P=0;P<o;P++)for(let w=0;w<s;w++){const _=x[w][P],T=x[w+1][P],D=x[w+1][P+1],U=x[w][P+1];(t>0||w!==0)&&(d.push(_,T,U),b+=3),(e>0||w!==s-1)&&(d.push(T,D,U),b+=3)}u.addGroup(m,b,0),m+=b}function M(v){const C=g,b=new jt,E=new q;let P=0;const w=v===!0?t:e,_=v===!0?1:-1;for(let D=1;D<=o;D++)h.push(0,p*_,0),a.push(0,_,0),f.push(.5,.5),g++;const T=g;for(let D=0;D<=o;D++){const F=D/o*l+c,W=Math.cos(F),H=Math.sin(F);E.x=w*H,E.y=p*_,E.z=w*W,h.push(E.x,E.y,E.z),a.push(0,_,0),b.x=W*.5+.5,b.y=H*.5*_+.5,f.push(b.x,b.y),g++}for(let D=0;D<o;D++){const U=C+D,F=T+D;v===!0?d.push(F,F+1,U):d.push(F+1,F,U),P+=3}u.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nn extends te{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,c=Math.PI*2){super(0,t,e,n,o,s,r,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:c}}static fromJSON(t){return new nn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends qe{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];c(o),u(n),d(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function c(S){const M=new q,v=new q,C=new q;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],v),f(e[b+2],C),l(M,v,C,S)}function l(S,M,v,C){const b=C+1,E=[];for(let P=0;P<=b;P++){E[P]=[];const w=S.clone().lerp(v,P/b),_=M.clone().lerp(v,P/b),T=b-P;for(let D=0;D<=T;D++)D===0&&P===b?E[P][D]=w:E[P][D]=w.clone().lerp(_,D/T)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){const _=Math.floor(w/2);w%2===0?(a(E[P][_+1]),a(E[P+1][_]),a(E[P][_])):(a(E[P][_+1]),a(E[P+1][_+1]),a(E[P+1][_]))}}function u(S){const M=new q;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(S),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function d(){const S=new q;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];const v=p(S)/2/Math.PI+.5,C=m(S)/Math.PI+.5;r.push(v,1-C)}g(),h()}function h(){for(let S=0;S<r.length;S+=6){const M=r[S+0],v=r[S+2],C=r[S+4],b=Math.max(M,v,C),E=Math.min(M,v,C);b>.9&&E<.1&&(M<.2&&(r[S+0]+=1),v<.2&&(r[S+2]+=1),C<.2&&(r[S+4]+=1))}}function a(S){s.push(S.x,S.y,S.z)}function f(S,M){const v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const S=new q,M=new q,v=new q,C=new q,b=new jt,E=new jt,P=new jt;for(let w=0,_=0;w<s.length;w+=9,_+=6){S.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),b.set(r[_+0],r[_+1]),E.set(r[_+2],r[_+3]),P.set(r[_+4],r[_+5]),C.copy(S).add(M).add(v).divideScalar(3);const T=p(C);x(b,_+0,S,T),x(E,_+2,M,T),x(P,_+4,v,T)}}function x(S,M,v,C){C<0&&S.x===1&&(r[M]=S.x-1),v.x===0&&v.z===0&&(r[M]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.vertices,t.indices,t.radius,t.details)}}class Ii extends Ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ii(t.radius,t.detail)}}const Rs=new q,Ps=new q,Ir=new q,Is=new Xn;class ud extends qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(Vs*e),r=t.getIndex(),c=t.getAttribute("position"),l=r?r.count:c.count,u=[0,0,0],d=["a","b","c"],h=new Array(3),a={},f=[];for(let g=0;g<l;g+=3){r?(u[0]=r.getX(g),u[1]=r.getX(g+1),u[2]=r.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:x,b:p,c:m}=Is;if(x.fromBufferAttribute(c,u[0]),p.fromBufferAttribute(c,u[1]),m.fromBufferAttribute(c,u[2]),Is.getNormal(Ir),h[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,h[1]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,h[2]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const M=(S+1)%3,v=h[S],C=h[M],b=Is[d[S]],E=Is[d[M]],P=`${v}_${C}`,w=`${C}_${v}`;w in a&&a[w]?(Ir.dot(a[w].normal)<=s&&(f.push(b.x,b.y,b.z),f.push(E.x,E.y,E.z)),a[w]=null):P in a||(a[P]={index0:u[S],index1:u[M],normal:Ir.clone()})}}for(const g in a)if(a[g]){const{index0:x,index1:p}=a[g];Rs.fromBufferAttribute(c,x),Ps.fromBufferAttribute(c,p),f.push(Rs.x,Rs.y,Rs.z),f.push(Ps.x,Ps.y,Ps.z)}this.setAttribute("position",new Ze(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ln extends Zs{constructor(t){super(t),this.uuid=Io(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new Zs().fromJSON(o))}return this}}class dd{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=g0(t,0,s,n,!0);const c=[];if(!r||r.next===r.prev)return c;let l,u,d,h,a,f,g;if(o&&(r=gd(t,e,r,n)),t.length>80*n){l=d=t[0],u=h=t[1];for(let x=n;x<s;x+=n)a=t[x],f=t[x+1],a<l&&(l=a),f<u&&(u=f),a>d&&(d=a),f>h&&(h=f);g=Math.max(d-l,h-u),g=g!==0?32767/g:0}return jo(r,c,n,l,u,g,0),c}}function g0(i,t,e,n,o){let s,r;if(o===Ad(i,t,e,n)>0)for(s=t;s<e;s+=n)r=Gc(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=Gc(s,i[s],i[s+1],r);return r&&js(r,r.next)&&(ts(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(js(e,e.next)||hn(e.prev,e,e.next)===0)){if(ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jo(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Sd(i,n,o,s);let c=i,l,u;for(;i.prev!==i.next;){if(l=i.prev,u=i.next,s?fd(i,n,o,s):hd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),ts(i),i=u.next,c=u.next;continue}if(i=u,i===c){r?r===1?(i=pd(Qi(i),t,e),jo(i,t,e,n,o,s,2)):r===2&&md(i,t,e,n,o,s):jo(Qi(i),t,e,n,o,s,1);break}}}function hd(i){const t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,c=t.y,l=e.y,u=n.y,d=o<s?o<r?o:r:s<r?s:r,h=c<l?c<u?c:u:l<u?l:u,a=o>s?o>r?o:r:s>r?s:r,f=c>l?c>u?c:u:l>u?l:u;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=a&&g.y>=h&&g.y<=f&&_o(o,c,s,l,r,u,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fd(i,t,e,n){const o=i.prev,s=i,r=i.next;if(hn(o,s,r)>=0)return!1;const c=o.x,l=s.x,u=r.x,d=o.y,h=s.y,a=r.y,f=c<l?c<u?c:u:l<u?l:u,g=d<h?d<a?d:a:h<a?h:a,x=c>l?c>u?c:u:l>u?l:u,p=d>h?d>a?d:a:h>a?h:a,m=Ua(f,g,t,e,n),S=Ua(x,p,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==o&&M!==r&&_o(c,d,l,h,u,a,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&_o(c,d,l,h,u,a,v.x,v.y)&&hn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==o&&M!==r&&_o(c,d,l,h,u,a,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&_o(c,d,l,h,u,a,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function pd(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!js(o,s)&&x0(o,n,n.next,s)&&Qo(o,s)&&Qo(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ts(n),ts(n.next),n=i=s),n=n.next}while(n!==i);return Qi(n)}function md(i,t,e,n,o,s){let r=i;do{let c=r.next.next;for(;c!==r.prev;){if(r.i!==c.i&&bd(r,c)){let l=_0(r,c);r=Qi(r,r.next),l=Qi(l,l.next),jo(r,t,e,n,o,s,0),jo(l,t,e,n,o,s,0);return}c=c.next}r=r.next}while(r!==i)}function gd(i,t,e,n){const o=[];let s,r,c,l,u;for(s=0,r=t.length;s<r;s++)c=t[s]*n,l=s<r-1?t[s+1]*n:i.length,u=g0(i,c,l,n,!1),u===u.next&&(u.steiner=!0),o.push(wd(u));for(o.sort(xd),s=0;s<o.length;s++)e=_d(o[s],e);return e}function xd(i,t){return i.x-t.x}function _d(i,t){const e=vd(i,t);if(!e)return t;const n=_0(e,i);return Qi(n,n.next),Qi(e,e.next)}function vd(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const a=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(a<=s&&a>n&&(n=a,o=e.x<e.next.x?e:e.next,a===s))return o}e=e.next}while(e!==t);if(!o)return null;const c=o,l=o.x,u=o.y;let d=1/0,h;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&_o(r<u?s:n,r,l,u,r<u?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),Qo(e,i)&&(h<d||h===d&&(e.x>o.x||e.x===o.x&&Md(o,e)))&&(o=e,d=h)),e=e.next;while(e!==c);return o}function Md(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function Sd(i,t,e,n){let o=i;do o.z===0&&(o.z=Ua(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,yd(o)}function yd(i){let t,e,n,o,s,r,c,l,u=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,c=0,t=0;t<u&&(c++,n=n.nextZ,!!n);t++);for(l=u;c>0||l>0&&n;)c!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,c--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,u*=2}while(r>1);return i}function Ua(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _o(i,t,e,n,o,s,r,c){return(o-r)*(t-c)>=(i-r)*(s-c)&&(i-r)*(n-c)>=(e-r)*(t-c)&&(e-r)*(s-c)>=(o-r)*(n-c)}function bd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Td(i,t)&&(Qo(i,t)&&Qo(t,i)&&Ed(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||js(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function js(i,t){return i.x===t.x&&i.y===t.y}function x0(i,t,e,n){const o=Ls(hn(i,t,e)),s=Ls(hn(i,t,n)),r=Ls(hn(e,n,i)),c=Ls(hn(e,n,t));return!!(o!==s&&r!==c||o===0&&Ds(i,e,t)||s===0&&Ds(i,n,t)||r===0&&Ds(e,i,n)||c===0&&Ds(e,t,n))}function Ds(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ls(i){return i>0?1:i<0?-1:0}function Td(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&x0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qo(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function Ed(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _0(i,t){const e=new Fa(i.i,i.x,i.y),n=new Fa(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Gc(i,t,e,n){const o=new Fa(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ad(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class Di{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return Di.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];Hc(t),kc(n,t);let r=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,kc(n,e[l]);const c=dd.triangulate(n,o);for(let l=0;l<c.length;l+=3)s.push(c.slice(l,l+3));return s}}function Hc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Cn extends qe{constructor(t=new ln([new jt(.5,.5),new jt(-.5,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let c=0,l=t.length;c<l;c++){const u=t[c];r(u)}this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function r(c){const l=[],u=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let a=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Cd;let M,v=!1,C,b,E,P;m&&(M=m.getSpacedPoints(d),v=!0,a=!1,C=m.computeFrenetFrames(d,!1),b=new q,E=new q,P=new q),a||(p=0,f=0,g=0,x=0);const w=c.extractPoints(u);let _=w.shape;const T=w.holes;if(!Di.isClockWise(_)){_=_.reverse();for(let dt=0,Z=T.length;dt<Z;dt++){const I=T[dt];Di.isClockWise(I)&&(T[dt]=I.reverse())}}const U=Di.triangulateShape(_,T),F=_;for(let dt=0,Z=T.length;dt<Z;dt++){const I=T[dt];_=_.concat(I)}function W(dt,Z,I){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Z,I)}const H=_.length,N=U.length;function z(dt,Z,I){let ht,rt,yt;const wt=dt.x-Z.x,Ht=dt.y-Z.y,zt=I.x-dt.x,L=I.y-dt.y,R=wt*wt+Ht*Ht,it=wt*L-Ht*zt;if(Math.abs(it)>Number.EPSILON){const pt=Math.sqrt(R),xt=Math.sqrt(zt*zt+L*L),ft=Z.x-Ht/pt,Xt=Z.y+wt/pt,Ot=I.x-L/xt,Bt=I.y+zt/xt,se=((Ot-ft)*L-(Bt-Xt)*zt)/(wt*L-Ht*zt);ht=ft+wt*se-dt.x,rt=Xt+Ht*se-dt.y;const Tt=ht*ht+rt*rt;if(Tt<=2)return new jt(ht,rt);yt=Math.sqrt(Tt/2)}else{let pt=!1;wt>Number.EPSILON?zt>Number.EPSILON&&(pt=!0):wt<-Number.EPSILON?zt<-Number.EPSILON&&(pt=!0):Math.sign(Ht)===Math.sign(L)&&(pt=!0),pt?(ht=-Ht,rt=wt,yt=Math.sqrt(R)):(ht=wt,rt=Ht,yt=Math.sqrt(R/2))}return new jt(ht/yt,rt/yt)}const Y=[];for(let dt=0,Z=F.length,I=Z-1,ht=dt+1;dt<Z;dt++,I++,ht++)I===Z&&(I=0),ht===Z&&(ht=0),Y[dt]=z(F[dt],F[I],F[ht]);const V=[];let J,et=Y.concat();for(let dt=0,Z=T.length;dt<Z;dt++){const I=T[dt];J=[];for(let ht=0,rt=I.length,yt=rt-1,wt=ht+1;ht<rt;ht++,yt++,wt++)yt===rt&&(yt=0),wt===rt&&(wt=0),J[ht]=z(I[ht],I[yt],I[wt]);V.push(J),et=et.concat(J)}for(let dt=0;dt<p;dt++){const Z=dt/p,I=f*Math.cos(Z*Math.PI/2),ht=g*Math.sin(Z*Math.PI/2)+x;for(let rt=0,yt=F.length;rt<yt;rt++){const wt=W(F[rt],Y[rt],ht);at(wt.x,wt.y,-I)}for(let rt=0,yt=T.length;rt<yt;rt++){const wt=T[rt];J=V[rt];for(let Ht=0,zt=wt.length;Ht<zt;Ht++){const L=W(wt[Ht],J[Ht],ht);at(L.x,L.y,-I)}}}const $=g+x;for(let dt=0;dt<H;dt++){const Z=a?W(_[dt],et[dt],$):_[dt];v?(E.copy(C.normals[0]).multiplyScalar(Z.x),b.copy(C.binormals[0]).multiplyScalar(Z.y),P.copy(M[0]).add(E).add(b),at(P.x,P.y,P.z)):at(Z.x,Z.y,0)}for(let dt=1;dt<=d;dt++)for(let Z=0;Z<H;Z++){const I=a?W(_[Z],et[Z],$):_[Z];v?(E.copy(C.normals[dt]).multiplyScalar(I.x),b.copy(C.binormals[dt]).multiplyScalar(I.y),P.copy(M[dt]).add(E).add(b),at(P.x,P.y,P.z)):at(I.x,I.y,h/d*dt)}for(let dt=p-1;dt>=0;dt--){const Z=dt/p,I=f*Math.cos(Z*Math.PI/2),ht=g*Math.sin(Z*Math.PI/2)+x;for(let rt=0,yt=F.length;rt<yt;rt++){const wt=W(F[rt],Y[rt],ht);at(wt.x,wt.y,h+I)}for(let rt=0,yt=T.length;rt<yt;rt++){const wt=T[rt];J=V[rt];for(let Ht=0,zt=wt.length;Ht<zt;Ht++){const L=W(wt[Ht],J[Ht],ht);v?at(L.x,L.y+M[d-1].y,M[d-1].x+I):at(L.x,L.y,h+I)}}}k(),st();function k(){const dt=o.length/3;if(a){let Z=0,I=H*Z;for(let ht=0;ht<N;ht++){const rt=U[ht];gt(rt[2]+I,rt[1]+I,rt[0]+I)}Z=d+p*2,I=H*Z;for(let ht=0;ht<N;ht++){const rt=U[ht];gt(rt[0]+I,rt[1]+I,rt[2]+I)}}else{for(let Z=0;Z<N;Z++){const I=U[Z];gt(I[2],I[1],I[0])}for(let Z=0;Z<N;Z++){const I=U[Z];gt(I[0]+H*d,I[1]+H*d,I[2]+H*d)}}n.addGroup(dt,o.length/3-dt,0)}function st(){const dt=o.length/3;let Z=0;tt(F,Z),Z+=F.length;for(let I=0,ht=T.length;I<ht;I++){const rt=T[I];tt(rt,Z),Z+=rt.length}n.addGroup(dt,o.length/3-dt,1)}function tt(dt,Z){let I=dt.length;for(;--I>=0;){const ht=I;let rt=I-1;rt<0&&(rt=dt.length-1);for(let yt=0,wt=d+p*2;yt<wt;yt++){const Ht=H*yt,zt=H*(yt+1),L=Z+ht+Ht,R=Z+rt+Ht,it=Z+rt+zt,pt=Z+ht+zt;Pt(L,R,it,pt)}}}function at(dt,Z,I){l.push(dt),l.push(Z),l.push(I)}function gt(dt,Z,I){Mt(dt),Mt(Z),Mt(I);const ht=o.length/3,rt=S.generateTopUV(n,o,ht-3,ht-2,ht-1);Et(rt[0]),Et(rt[1]),Et(rt[2])}function Pt(dt,Z,I,ht){Mt(dt),Mt(Z),Mt(ht),Mt(Z),Mt(I),Mt(ht);const rt=o.length/3,yt=S.generateSideWallUV(n,o,rt-6,rt-3,rt-2,rt-1);Et(yt[0]),Et(yt[1]),Et(yt[3]),Et(yt[1]),Et(yt[2]),Et(yt[3])}function Mt(dt){o.push(l[dt*3+0]),o.push(l[dt*3+1]),o.push(l[dt*3+2])}function Et(dt){s.push(dt.x),s.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const c=e[t.shapes[s]];n.push(c)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new La[o.type]().fromJSON(o)),new Cn(n,t.options)}}const Cd={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],c=t[n*3],l=t[n*3+1],u=t[o*3],d=t[o*3+1];return[new jt(s,r),new jt(c,l),new jt(u,d)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],c=t[e*3+1],l=t[e*3+2],u=t[n*3],d=t[n*3+1],h=t[n*3+2],a=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(c-d)<Math.abs(r-u)?[new jt(r,1-l),new jt(u,1-h),new jt(a,1-g),new jt(x,1-m)]:[new jt(c,1-l),new jt(d,1-h),new jt(f,1-g),new jt(p,1-m)]}};function Rd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ji extends Ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ji(t.radius,t.detail)}}class Ln extends qe{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,c=Math.floor(n),l=Math.floor(o),u=c+1,d=l+1,h=t/c,a=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const S=m*a-r;for(let M=0;M<u;M++){const v=M*h-s;g.push(v,-S,0),x.push(0,0,1),p.push(M/c),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<c;S++){const M=S+u*m,v=S+u*(m+1),C=S+1+u*(m+1),b=S+1+u*m;f.push(M,v,b),f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class qn extends qe{constructor(t=new ln([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let c=0,l=0;if(Array.isArray(t)===!1)u(t);else for(let d=0;d<t.length;d++)u(t[d]),this.addGroup(c,l,d),c+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2));function u(d){const h=o.length/3,a=d.extractPoints(e);let f=a.shape;const g=a.holes;Di.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];Di.isClockWise(S)===!0&&(g[p]=S.reverse())}const x=Di.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];o.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let p=0,m=x.length;p<m;p++){const S=x[p],M=S[0]+h,v=S[1]+h,C=S[2]+h;n.push(M,v,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Pd(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new qn(n,t.curveSegments)}}function Pd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class xn extends qe{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+c,Math.PI);let u=0;const d=[],h=new q,a=new q,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const S=[],M=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const b=C/e;h.x=-t*Math.cos(o+b*s)*Math.sin(r+M*c),h.y=t*Math.cos(r+M*c),h.z=t*Math.sin(o+b*s)*Math.sin(r+M*c),g.push(h.x,h.y,h.z),a.copy(h).normalize(),x.push(a.x,a.y,a.z),p.push(b+v,1-M),S.push(u++)}d.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const M=d[m][S+1],v=d[m][S],C=d[m+1][S],b=d[m+1][S+1];(m!==0||r>0)&&f.push(M,v,b),(m!==n-1||l<Math.PI)&&f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends qe{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],c=[],l=[],u=[],d=new q,h=new q,a=new q;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(x),h.y=(t+e*Math.cos(p))*Math.sin(x),h.z=e*Math.sin(p),c.push(h.x,h.y,h.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),a.subVectors(h,d).normalize(),l.push(a.x,a.y,a.z),u.push(g/o),u.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,p=(o+1)*(f-1)+g-1,m=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(x,p,S),r.push(p,m,S)}this.setIndex(r),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class St extends Uo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=t0,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Id extends Uo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dd extends Uo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ld{constructor(t,e,n){const o=this;let s=!1,r=0,c=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){c++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,c),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,c),r===c&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return u.push(d,h),this},this.removeHandler=function(d){const h=u.indexOf(d);return h!==-1&&u.splice(h,2),this},this.getHandler=function(d){for(let h=0,a=u.length;h<a;h+=2){const f=u[h],g=u[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Ud=new Ld;class ic{constructor(t){this.manager=t!==void 0?t:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ic.DEFAULT_MATERIAL_NAME="__DEFAULT";class Fd extends ic{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Vc.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const c=Ko("img");function l(){d(),Vc.add(t,this),e&&e(this),s.manager.itemEnd(t)}function u(h){d(),o&&o(h),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){c.removeEventListener("load",l,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),s.manager.itemStart(t),c.src=t,c}}class Nd extends ic{constructor(t){super(t)}load(t,e,n,o){const s=new An,r=new Fd(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(c){s.image=c,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class oc extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Od extends oc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dr=new je,Wc=new q,Xc=new q;class v0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),Dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yc=new je,Xo=new q,Lr=new q;class zd extends v0{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new en(2,1,1,1),new en(0,1,1,1),new en(3,1,1,1),new en(1,1,1,1),new en(3,0,1,1),new en(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xo),Lr.copy(n.position),Lr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Lr),n.updateMatrixWorld(),o.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc)}}class ai extends oc{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class M0 extends c0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,c=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,c-=d*this.view.offsetY,l=c-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,c,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bd extends v0{constructor(){super(new M0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gd extends oc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Bd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hd extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const $c=new je;class kd{constructor(t,e,n=0,o=1/0){this.ray=new qa(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(t,e=!0,n=[]){return Na(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)Na(t[o],this,n,e);return n.sort(qc),n}}function qc(i,t){return i.distance-t.distance}function Na(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,c=s.length;r<c;r++)Na(s[r],t,e,!0)}}function Zc(i,t,e,n){const o=Vd(n);switch(e){case ql:return i*t;case Jl:return i*t;case Kl:return i*t*2;case Va:return i*t/o.components*o.byteLength;case Wa:return i*t/o.components*o.byteLength;case jl:return i*t*2/o.components*o.byteLength;case Xa:return i*t*2/o.components*o.byteLength;case Zl:return i*t*3/o.components*o.byteLength;case Qn:return i*t*4/o.components*o.byteLength;case Ya:return i*t*4/o.components*o.byteLength;case zs:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case la:return Math.max(i,16)*Math.max(t,8)/4;case ra:case ca:return Math.max(i,8)*Math.max(t,8)/2;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ks:case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vd(i){switch(i){case vi:case Xl:return{byteLength:1,components:1};case Jo:case Yl:case ns:return{byteLength:2,components:1};case Ha:case ka:return{byteLength:2,components:4};case Ki:case Ga:case oi:return{byteLength:4,components:1};case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function S0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Wd(i){const t=new WeakMap;function e(c,l){const u=c.array,d=c.usage,h=u.byteLength,a=i.createBuffer();i.bindBuffer(l,a),i.bufferData(l,u,d),c.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)c.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:a,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){const d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort((f,g)=>f.start-g.start);let a=0;for(let f=1;f<h.length;f++){const g=h[a],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++a,h[a]=x)}h.length=a+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];i.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function r(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:o,remove:s,update:r}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,th=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ih=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oh=`#ifdef USE_IRIDESCENCE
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
#endif`,sh=`#ifdef USE_BUMPMAP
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
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ph=`#define PI 3.141592653589793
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
} // validated`,mh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gh=`vec3 transformedNormal = objectNormal;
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
#endif`,xh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_h=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sh="gl_FragColor = linearToOutputTexel( gl_FragColor );",yh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,Eh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ah=`#ifdef USE_ENVMAP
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
#endif`,Ch=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ph=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ih=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dh=`#ifdef USE_GRADIENTMAP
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
}`,Lh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nh=`uniform bool receiveShadow;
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
#endif`,Oh=`#ifdef USE_ENVMAP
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
#endif`,zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kh=`PhysicalMaterial material;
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
#endif`,Vh=`struct PhysicalMaterial {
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
}`,Wh=`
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
#endif`,Xh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$h=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tf=`#if defined( USE_POINTS_UV )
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
#endif`,ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,of=`#ifdef USE_INSTANCING_MORPH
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
#endif`,rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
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
#endif`,cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,df=`#ifndef FLAT_SHADED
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
#endif`,ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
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
#endif`,mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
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
#endif`,vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pf=`float getShadowMask() {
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
}`,If=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zf=`#ifndef saturate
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
#endif`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`#include <common>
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
}`,jf=`#if DEPTH_PACKING == 3200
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
}`,Qf=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,lp=`#define MATCAP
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
}`,up=`#define MATCAP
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
}`,dp=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,vp=`uniform float size;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,yp=`uniform vec3 color;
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
}`,wp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Xd,alphahash_pars_fragment:Yd,alphamap_fragment:$d,alphamap_pars_fragment:qd,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:th,begin_vertex:eh,beginnormal_vertex:nh,bsdfs:ih,iridescence_fragment:oh,bumpmap_pars_fragment:sh,clipping_planes_fragment:rh,clipping_planes_pars_fragment:ah,clipping_planes_pars_vertex:ch,clipping_planes_vertex:lh,color_fragment:uh,color_pars_fragment:dh,color_pars_vertex:hh,color_vertex:fh,common:ph,cube_uv_reflection_fragment:mh,defaultnormal_vertex:gh,displacementmap_pars_vertex:xh,displacementmap_vertex:_h,emissivemap_fragment:vh,emissivemap_pars_fragment:Mh,colorspace_fragment:Sh,colorspace_pars_fragment:yh,envmap_fragment:wh,envmap_common_pars_fragment:bh,envmap_pars_fragment:Th,envmap_pars_vertex:Eh,envmap_physical_pars_fragment:Oh,envmap_vertex:Ah,fog_vertex:Ch,fog_pars_vertex:Rh,fog_fragment:Ph,fog_pars_fragment:Ih,gradientmap_pars_fragment:Dh,lightmap_pars_fragment:Lh,lights_lambert_fragment:Uh,lights_lambert_pars_fragment:Fh,lights_pars_begin:Nh,lights_toon_fragment:zh,lights_toon_pars_fragment:Bh,lights_phong_fragment:Gh,lights_phong_pars_fragment:Hh,lights_physical_fragment:kh,lights_physical_pars_fragment:Vh,lights_fragment_begin:Wh,lights_fragment_maps:Xh,lights_fragment_end:Yh,logdepthbuf_fragment:$h,logdepthbuf_pars_fragment:qh,logdepthbuf_pars_vertex:Zh,logdepthbuf_vertex:Jh,map_fragment:Kh,map_pars_fragment:jh,map_particle_fragment:Qh,map_particle_pars_fragment:tf,metalnessmap_fragment:ef,metalnessmap_pars_fragment:nf,morphinstance_vertex:of,morphcolor_vertex:sf,morphnormal_vertex:rf,morphtarget_pars_vertex:af,morphtarget_vertex:cf,normal_fragment_begin:lf,normal_fragment_maps:uf,normal_pars_fragment:df,normal_pars_vertex:hf,normal_vertex:ff,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:mf,clearcoat_normal_fragment_maps:gf,clearcoat_pars_fragment:xf,iridescence_pars_fragment:_f,opaque_fragment:vf,packing:Mf,premultiplied_alpha_fragment:Sf,project_vertex:yf,dithering_fragment:wf,dithering_pars_fragment:bf,roughnessmap_fragment:Tf,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:Af,shadowmap_pars_vertex:Cf,shadowmap_vertex:Rf,shadowmask_pars_fragment:Pf,skinbase_vertex:If,skinning_pars_vertex:Df,skinning_vertex:Lf,skinnormal_vertex:Uf,specularmap_fragment:Ff,specularmap_pars_fragment:Nf,tonemapping_fragment:Of,tonemapping_pars_fragment:zf,transmission_fragment:Bf,transmission_pars_fragment:Gf,uv_pars_fragment:Hf,uv_pars_vertex:kf,uv_vertex:Vf,worldpos_vertex:Wf,background_vert:Xf,background_frag:Yf,backgroundCube_vert:$f,backgroundCube_frag:qf,cube_vert:Zf,cube_frag:Jf,depth_vert:Kf,depth_frag:jf,distanceRGBA_vert:Qf,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:np,linedashed_vert:ip,linedashed_frag:op,meshbasic_vert:sp,meshbasic_frag:rp,meshlambert_vert:ap,meshlambert_frag:cp,meshmatcap_vert:lp,meshmatcap_frag:up,meshnormal_vert:dp,meshnormal_frag:hp,meshphong_vert:fp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:xp,meshtoon_frag:_p,points_vert:vp,points_frag:Mp,shadow_vert:Sp,shadow_frag:yp,sprite_vert:wp,sprite_frag:bp},ue={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ni={basic:{uniforms:Dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Dn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Dn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Dn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Dn([ue.points,ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Dn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Dn([ue.common,ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Dn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Dn([ue.sprite,ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Dn([ue.common,ue.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Dn([ue.lights,ue.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ni.physical={uniforms:Dn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Us={r:0,b:0,g:0},Bi=new si,Tp=new je;function Ep(i,t,e,n,o,s,r){const c=new ke(0);let l=s===!0?0:1,u,d,h=null,a=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const C=g(M);C===null?m(c,l):C&&C.isColor&&(m(C,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===Js)?(d===void 0&&(d=new G(new he(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Ro(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),Bi.copy(v.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Bi)),d.material.toneMapped=Je.getTransfer(C.colorSpace)!==tn,(h!==C||a!==C.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=C,a=C.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new G(new Ln(2,2),new Mi({name:"BackgroundMaterial",uniforms:Ro(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=Je.getTransfer(C.colorSpace)!==tn,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||a!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,a=C.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function m(M,v){M.getRGB(Us,a0(i)),n.buffers.color.setClear(Us.r,Us.g,Us.b,v,r)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return c},setClearColor:function(M,v=1){c.set(M),l=v,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(c,l)},render:x,addToRenderList:p,dispose:S}}function Ap(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=a(null);let s=o,r=!1;function c(_,T,D,U,F){let W=!1;const H=h(U,D,T);s!==H&&(s=H,u(s.object)),W=f(_,U,D,F),W&&g(_,U,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(_,T,D,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function u(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,T,D){const U=D.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let W=F[T.id];W===void 0&&(W={},F[T.id]=W);let H=W[U];return H===void 0&&(H=a(l()),W[U]=H),H}function a(_){const T=[],D=[],U=[];for(let F=0;F<e;F++)T[F]=0,D[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,T,D,U){const F=s.attributes,W=T.attributes;let H=0;const N=D.getAttributes();for(const z in N)if(N[z].location>=0){const V=F[z];let J=W[z];if(J===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function g(_,T,D,U){const F={},W=T.attributes;let H=0;const N=D.getAttributes();for(const z in N)if(N[z].location>=0){let V=W[z];V===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));const J={};J.attribute=V,V&&V.data&&(J.data=V.data),F[z]=J,H++}s.attributes=F,s.attributesNum=H,s.index=U}function x(){const _=s.newAttributes;for(let T=0,D=_.length;T<D;T++)_[T]=0}function p(_){m(_,0)}function m(_,T){const D=s.newAttributes,U=s.enabledAttributes,F=s.attributeDivisors;D[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),F[_]!==T&&(i.vertexAttribDivisor(_,T),F[_]=T)}function S(){const _=s.newAttributes,T=s.enabledAttributes;for(let D=0,U=T.length;D<U;D++)T[D]!==_[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function M(_,T,D,U,F,W,H){H===!0?i.vertexAttribIPointer(_,T,D,F,W):i.vertexAttribPointer(_,T,D,U,F,W)}function v(_,T,D,U){x();const F=U.attributes,W=D.getAttributes(),H=T.defaultAttributeValues;for(const N in W){const z=W[N];if(z.location>=0){let Y=F[N];if(Y===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor)),Y!==void 0){const V=Y.normalized,J=Y.itemSize,et=t.get(Y);if(et===void 0)continue;const $=et.buffer,k=et.type,st=et.bytesPerElement,tt=k===i.INT||k===i.UNSIGNED_INT||Y.gpuType===Ga;if(Y.isInterleavedBufferAttribute){const at=Y.data,gt=at.stride,Pt=Y.offset;if(at.isInstancedInterleavedBuffer){for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt,at.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)p(z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Mt=0;Mt<z.locationSize;Mt++)M(z.location+Mt,J/z.locationSize,k,V,gt*st,(Pt+J/z.locationSize*Mt)*st,tt)}else{if(Y.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)m(z.location+at,Y.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let at=0;at<z.locationSize;at++)p(z.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<z.locationSize;at++)M(z.location+at,J/z.locationSize,k,V,J*st,J/z.locationSize*at*st,tt)}}else if(H!==void 0){const V=H[N];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(z.location,V);break;case 3:i.vertexAttrib3fv(z.location,V);break;case 4:i.vertexAttrib4fv(z.location,V);break;default:i.vertexAttrib1fv(z.location,V)}}}}S()}function C(){P();for(const _ in n){const T=n[_];for(const D in T){const U=T[D];for(const F in U)d(U[F].object),delete U[F];delete T[D]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;const T=n[_.id];for(const D in T){const U=T[D];for(const F in U)d(U[F].object),delete U[F];delete T[D]}delete n[_.id]}function E(_){for(const T in n){const D=n[T];if(D[_.id]===void 0)continue;const U=D[_.id];for(const F in U)d(U[F].object),delete U[F];delete D[_.id]}}function P(){w(),r=!0,s!==o&&(s=o,u(s.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function Cp(i,t,e){let n;function o(u){n=u}function s(u,d){i.drawArrays(n,u,d),e.update(d,n,1)}function r(u,d,h){h!==0&&(i.drawArraysInstanced(n,u,d,h),e.update(d,n,h))}function c(u,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function l(u,d,h,a){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)r(u[g],d[g],a[g]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,d,0,a,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*a[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function Rp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const P=E===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==vi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==oi&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=e.logarithmicDepthBuffer===!0,a=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:a,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function Pp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new Vi,c=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,a){const f=h.length!==0||a||n!==0||o;return o=a,n=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,a){e=d(h,a,0)},this.setState=function(h,a,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!o||g===null||g.length===0||s&&!p)s?d(null):u();else{const S=s?0:n,M=S*4;let v=m.clippingState||null;l.value=v,v=d(g,a,M,f);for(let C=0;C!==M;++C)v[C]=e[C];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,a,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,S=a.matrixWorldInverse;c.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)r.copy(h[M]).applyMatrix4(S,c),r.normal.toArray(p,v),p[v+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Ip(i){let t=new WeakMap;function e(r,c){return c===ia?r.mapping=bo:c===oa&&(r.mapping=To),r}function n(r){if(r&&r.isTexture){const c=r.mapping;if(c===ia||c===oa)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const u=new ku(l.height);return u.fromEquirectangularTexture(i,r),t.set(r,u),r.addEventListener("dispose",o),e(u.texture,r.mapping)}else return null}}return r}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const vo=4,Jc=[.125,.215,.35,.446,.526,.582],$i=20,Ur=new M0,Kc=new ke;let Fr=null,Nr=0,Or=0,zr=!1;const Wi=(1+Math.sqrt(5))/2,mo=1/Wi,jc=[new q(-Wi,mo,0),new q(Wi,mo,0),new q(-mo,0,Wi),new q(mo,0,Wi),new q(0,Wi,-mo),new q(0,Wi,mo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Dp=new q;class Qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:c=Dp}=s;Fr=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Or=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,c),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fr,Nr,Or),this._renderer.xr.enabled=zr,t.scissorTest=!1,Fs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bo||t.mapping===To?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fr=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Or=this._renderer.getActiveMipmapLevel(),zr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:ns,format:Qn,colorSpace:Co,depthBuffer:!1},o=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(s)),this._blurMaterial=Up(s,t,e)}return o}_compileMaterial(t){const e=new G(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,o,s){const l=new Gn(90,1,e,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,a=h.autoClear,f=h.toneMapping;h.getClearColor(Kc),h.toneMapping=Pi,h.autoClear=!1;const g=new Ja({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),x=new G(new he,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(Kc),p=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(l.up.set(0,u[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[S],s.y,s.z)):M===1?(l.up.set(0,0,u[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[S],s.z)):(l.up.set(0,u[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[S]));const v=this._cubeSize;Fs(o,M*v,S>2?v:0,v,v),h.setRenderTarget(o),p&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=a,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===bo||t.mapping===To;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new G(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=t;const l=this._cubeSize;Fs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=jc[(o-s-1)%jc.length];this._blur(t,s-1,s,r,c)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,c){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new G(this._lodPlanes[o],u),a=u.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*$i-1),x=s/g,p=isFinite(s)?1+Math.floor(d*x):$i;p>$i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$i}`);const m=[];let S=0;for(let E=0;E<$i;++E){const P=E/x,w=Math.exp(-P*P/2);m.push(w),E===0?S+=w:E<p&&(S+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;a.envMap.value=t.texture,a.samples.value=p,a.weights.value=m,a.latitudinal.value=r==="latitudinal",c&&(a.poleAxis.value=c);const{_lodMax:M}=this;a.dTheta.value=g,a.mipInt.value=M-n;const v=this._sizeLods[o],C=3*v*(o>M-vo?o-M+vo:0),b=4*(this._cubeSize-v);Fs(e,C,b,3*v,2*v),l.setRenderTarget(e),l.render(h,Ur)}}function Lp(i){const t=[],e=[],n=[];let o=i;const s=i-vo+1+Jc.length;for(let r=0;r<s;r++){const c=Math.pow(2,o);e.push(c);let l=1/c;r>i-vo?l=Jc[r-i+vo-1]:r===0&&(l=0),n.push(l);const u=1/(c-2),d=-u,h=1+u,a=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,P=b>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(w,x*g*b),M.set(a,p*g*b);const _=[b,b,b,b,b,b];v.set(_,m*g*b)}const C=new qe;C.setAttribute("position",new Ue(S,x)),C.setAttribute("uv",new Ue(M,p)),C.setAttribute("faceIndex",new Ue(v,m)),t.push(C),o>vo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(i,t,e){const n=new ji(i,t,e);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fs(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Up(i,t,e){const n=new Float32Array($i),o=new q(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function el(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function nl(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function Fp(i){let t=new WeakMap,e=null;function n(c){if(c&&c.isTexture){const l=c.mapping,u=l===ia||l===oa,d=l===bo||l===To;if(u||d){let h=t.get(c);const a=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==a)return e===null&&(e=new Qc(i)),h=u?e.fromEquirectangular(c,h):e.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),h.texture;if(h!==void 0)return h.texture;{const f=c.image;return u&&f&&f.height>0||d&&f&&o(f)?(e===null&&(e=new Qc(i)),h=u?e.fromEquirectangular(c):e.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),c.addEventListener("dispose",s),h.texture):null}}}return c}function o(c){let l=0;const u=6;for(let d=0;d<u;d++)c[d]!==void 0&&l++;return l===u}function s(c){const l=c.target;l.removeEventListener("dispose",s);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Np(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Op(i,t,e,n){const o={},s=new WeakMap;function r(h){const a=h.target;a.index!==null&&t.remove(a.index);for(const g in a.attributes)t.remove(a.attributes[g]);a.removeEventListener("dispose",r),delete o[a.id];const f=s.get(a);f&&(t.remove(f),s.delete(a)),n.releaseStatesOfGeometry(a),a.isInstancedBufferGeometry===!0&&delete a._maxInstanceCount,e.memory.geometries--}function c(h,a){return o[a.id]===!0||(a.addEventListener("dispose",r),o[a.id]=!0,e.memory.geometries++),a}function l(h){const a=h.attributes;for(const f in a)t.update(a[f],i.ARRAY_BUFFER)}function u(h){const a=[],f=h.index,g=h.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let M=0,v=S.length;M<v;M+=3){const C=S[M+0],b=S[M+1],E=S[M+2];a.push(C,b,b,E,E,C)}}else if(g!==void 0){const S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){const C=M+0,b=M+1,E=M+2;a.push(C,b,b,E,E,C)}}else return;const p=new(n0(a)?r0:s0)(a,1);p.version=x;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function d(h){const a=s.get(h);if(a){const f=h.index;f!==null&&a.version<f.version&&u(h)}else u(h);return s.get(h)}return{get:c,update:l,getWireframeAttribute:d}}function zp(i,t,e){let n;function o(a){n=a}let s,r;function c(a){s=a.type,r=a.bytesPerElement}function l(a,f){i.drawElements(n,f,s,a*r),e.update(f,n,1)}function u(a,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,a*r,g),e.update(f,n,g))}function d(a,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,a,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(a,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<a.length;m++)u(a[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,a,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=o,this.setIndex=c,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,c){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=c*(s/3);break;case i.LINES:e.lines+=c*(s/2);break;case i.LINE_STRIP:e.lines+=c*(s-1);break;case i.LINE_LOOP:e.lines+=c*s;break;case i.POINTS:e.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Gp(i,t,e){const n=new WeakMap,o=new en;function s(r,c,l){const u=r.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=d!==void 0?d.length:0;let a=n.get(c);if(a===void 0||a.count!==h){let _=function(){P.dispose(),n.delete(c),c.removeEventListener("dispose",_)};var f=_;a!==void 0&&a.texture.dispose();const g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,p=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],M=c.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let C=c.attributes.position.count*v,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*b*4*h),P=new i0(E,C,b,h);P.type=oi,P.needsUpdate=!0;const w=v*4;for(let T=0;T<h;T++){const D=m[T],U=S[T],F=M[T],W=C*b*4*T;for(let H=0;H<D.count;H++){const N=H*w;g===!0&&(o.fromBufferAttribute(D,H),E[W+N+0]=o.x,E[W+N+1]=o.y,E[W+N+2]=o.z,E[W+N+3]=0),x===!0&&(o.fromBufferAttribute(U,H),E[W+N+4]=o.x,E[W+N+5]=o.y,E[W+N+6]=o.z,E[W+N+7]=0),p===!0&&(o.fromBufferAttribute(F,H),E[W+N+8]=o.x,E[W+N+9]=o.y,E[W+N+10]=o.z,E[W+N+11]=F.itemSize===4?o.w:1)}}a={count:h,texture:P,size:new jt(C,b)},n.set(c,a),c.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<u.length;p++)g+=u[p];const x=c.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",a.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:s}}function Hp(i,t,e,n){let o=new WeakMap;function s(l){const u=n.render.frame,d=l.geometry,h=t.get(l,d);if(o.get(h)!==u&&(t.update(h),o.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){const a=l.skeleton;o.get(a)!==u&&(a.update(),o.set(a,u))}return h}function r(){o=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:r}}const y0=new An,il=new d0(1,1),w0=new i0,b0=new Tu,T0=new l0,ol=[],sl=[],rl=new Float32Array(16),al=new Float32Array(9),cl=new Float32Array(4);function Fo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=ol[o];if(s===void 0&&(s=new Float32Array(o),ol[o]=s),t!==0){n.toArray(s,0);for(let r=1,c=0;r!==t;++r)c+=e,i[r].toArray(s,c)}return s}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qs(i,t){let e=sl[t];e===void 0&&(e=new Int32Array(t),sl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(Sn(e,n))return;cl.set(n),i.uniformMatrix2fv(this.addr,!1,cl),yn(e,n)}}function $p(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(Sn(e,n))return;al.set(n),i.uniformMatrix3fv(this.addr,!1,al),yn(e,n)}}function qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(Sn(e,n))return;rl.set(n),i.uniformMatrix4fv(this.addr,!1,rl),yn(e,n)}}function Zp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function Qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function im(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(il.compareFunction=e0,s=il):s=y0,e.setTexture2D(t||s,o)}function om(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||b0,o)}function sm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||T0,o)}function rm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||w0,o)}function am(i){switch(i){case 5126:return kp;case 35664:return Vp;case 35665:return Wp;case 35666:return Xp;case 35674:return Yp;case 35675:return $p;case 35676:return qp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return Kp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function cm(i,t){i.uniform1fv(this.addr,t)}function lm(i,t){const e=Fo(t,this.size,2);i.uniform2fv(this.addr,e)}function um(i,t){const e=Fo(t,this.size,3);i.uniform3fv(this.addr,e)}function dm(i,t){const e=Fo(t,this.size,4);i.uniform4fv(this.addr,e)}function hm(i,t){const e=Fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){const e=Fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pm(i,t){const e=Fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mm(i,t){i.uniform1iv(this.addr,t)}function gm(i,t){i.uniform2iv(this.addr,t)}function xm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function vm(i,t){i.uniform1uiv(this.addr,t)}function Mm(i,t){i.uniform2uiv(this.addr,t)}function Sm(i,t){i.uniform3uiv(this.addr,t)}function ym(i,t){i.uniform4uiv(this.addr,t)}function wm(i,t,e){const n=this.cache,o=t.length,s=Qs(e,o);Sn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||y0,s[r])}function bm(i,t,e){const n=this.cache,o=t.length,s=Qs(e,o);Sn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||b0,s[r])}function Tm(i,t,e){const n=this.cache,o=t.length,s=Qs(e,o);Sn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||T0,s[r])}function Em(i,t,e){const n=this.cache,o=t.length,s=Qs(e,o);Sn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||w0,s[r])}function Am(i){switch(i){case 5126:return cm;case 35664:return lm;case 35665:return um;case 35666:return dm;case 35674:return hm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return Mm;case 36295:return Sm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}}class Pm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const c=o[s];c.setValue(t,e[c.id],n)}}}const Br=/(\w+)(\])?(\[|\.)?/g;function ll(i,t){i.seq.push(t),i.map[t.id]=t}function Im(i,t,e){const n=i.name,o=n.length;for(Br.lastIndex=0;;){const s=Br.exec(n),r=Br.lastIndex;let c=s[1];const l=s[2]==="]",u=s[3];if(l&&(c=c|0),u===void 0||u==="["&&r+2===o){ll(e,u===void 0?new Cm(c,i,t):new Rm(c,i,t));break}else{let h=e.map[c];h===void 0&&(h=new Pm(c),ll(e,h)),e=h}}}class Ws{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Im(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const c=e[s],l=n[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function ul(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Dm=37297;let Lm=0;function Um(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const c=r+1;n.push(`${c===t?">":" "} ${c}: ${e[r]}`)}return n.join(`
`)}const dl=new Be;function Fm(i){Je._getMatrix(dl,Je.workingColorSpace,i);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(Je.getTransfer(i)){case Xs:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Um(i.getShaderSource(t),r)}else return o}function Nm(i,t){const e=Fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case j0:e="Linear";break;case Q0:e="Reinhard";break;case tu:e="Cineon";break;case Vl:e="ACESFilmic";break;case nu:e="AgX";break;case iu:e="Neutral";break;case eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ns=new q;function zm(){Je.getLuminanceCoefficients(Ns);const i=Ns.x.toFixed(4),t=Ns.y.toFixed(4),e=Ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Gm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:c}}return e}function Yo(i){return i!==""}function fl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const km=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oa(i){return i.replace(km,Wm)}const Vm=new Map;function Wm(i,t){let e=He[t];if(e===void 0){const n=Vm.get(t);if(n!==void 0)e=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oa(e)}const Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(i){return i.replace(Xm,Ym)}function Ym(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function gl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $m(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function qm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bo:case To:t="ENVMAP_TYPE_CUBE";break;case Js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case To:t="ENVMAP_MODE_REFRACTION";break}return t}function Jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kl:t="ENVMAP_BLENDING_MULTIPLY";break;case J0:t="ENVMAP_BLENDING_MIX";break;case K0:t="ENVMAP_BLENDING_ADD";break}return t}function Km(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jm(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,c=e.fragmentShader;const l=$m(e),u=qm(e),d=Zm(e),h=Jm(e),a=Km(e),f=Bm(e),g=Gm(s),x=o.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(p=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",a?"#define CUBEUV_TEXEL_WIDTH "+a.texelWidth:"",a?"#define CUBEUV_TEXEL_HEIGHT "+a.texelHeight:"",a?"#define CUBEUV_MAX_MIP "+a.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?He.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Nm("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),r=Oa(r),r=fl(r,e),r=pl(r,e),c=Oa(c),c=fl(c,e),c=pl(c,e),r=ml(r),c=ml(c),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=S+p+r,v=S+m+c,C=ul(o,o.VERTEX_SHADER,M),b=ul(o,o.FRAGMENT_SHADER,v);o.attachShader(x,C),o.attachShader(x,b),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(T){if(i.debug.checkShaderErrors){const D=o.getProgramInfoLog(x).trim(),U=o.getShaderInfoLog(C).trim(),F=o.getShaderInfoLog(b).trim();let W=!0,H=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,C,b);else{const N=hl(o,C,"vertex"),z=hl(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+N+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||F==="")&&(H=!1);H&&(T.diagnostics={runnable:W,programLog:D,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:m}})}o.deleteShader(C),o.deleteShader(b),P=new Ws(o,x),w=Hm(o,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(x,Dm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=b,this}let Qm=0;class t1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e1(t),e.set(t,n)),n}}class e1{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}}function n1(i,t,e,n,o,s,r){const c=new Za,l=new t1,u=new Set,d=[],h=o.logarithmicDepthBuffer,a=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function p(w,_,T,D,U){const F=D.fog,W=U.geometry,H=w.isMeshStandardMaterial?D.environment:null,N=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),z=N&&N.mapping===Js?N.image.height:null,Y=g[w.type];w.precision!==null&&(f=o.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const V=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,J=V!==void 0?V.length:0;let et=0;W.morphAttributes.position!==void 0&&(et=1),W.morphAttributes.normal!==void 0&&(et=2),W.morphAttributes.color!==void 0&&(et=3);let $,k,st,tt;if(Y){const Yt=ni[Y];$=Yt.vertexShader,k=Yt.fragmentShader}else $=w.vertexShader,k=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),tt=l.getFragmentShaderID(w);const at=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Pt=U.isInstancedMesh===!0,Mt=U.isBatchedMesh===!0,Et=!!w.map,dt=!!w.matcap,Z=!!N,I=!!w.aoMap,ht=!!w.lightMap,rt=!!w.bumpMap,yt=!!w.normalMap,wt=!!w.displacementMap,Ht=!!w.emissiveMap,zt=!!w.metalnessMap,L=!!w.roughnessMap,R=w.anisotropy>0,it=w.clearcoat>0,pt=w.dispersion>0,xt=w.iridescence>0,ft=w.sheen>0,Xt=w.transmission>0,Ot=R&&!!w.anisotropyMap,Bt=it&&!!w.clearcoatMap,se=it&&!!w.clearcoatNormalMap,Tt=it&&!!w.clearcoatRoughnessMap,Vt=xt&&!!w.iridescenceMap,kt=xt&&!!w.iridescenceThicknessMap,ie=ft&&!!w.sheenColorMap,Ft=ft&&!!w.sheenRoughnessMap,lt=!!w.specularMap,It=!!w.specularColorMap,Nt=!!w.specularIntensityMap,B=Xt&&!!w.transmissionMap,ot=Xt&&!!w.thicknessMap,K=!!w.gradientMap,nt=!!w.alphaMap,Q=w.alphaTest>0,mt=!!w.alphaHash,Ct=!!w.extensions;let Jt=Pi;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const Wt={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:$,fragmentShader:k,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&U._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&U.instanceColor!==null,instancingMorph:Pt&&U.morphTexture!==null,supportsVertexTextures:a,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Co,alphaToCoverage:!!w.alphaToCoverage,map:Et,matcap:dt,envMap:Z,envMapMode:Z&&N.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:ht,bumpMap:rt,normalMap:yt,displacementMap:a&&wt,emissiveMap:Ht,normalMapObjectSpace:yt&&w.normalMapType===au,normalMapTangentSpace:yt&&w.normalMapType===t0,metalnessMap:zt,roughnessMap:L,anisotropy:R,anisotropyMap:Ot,clearcoat:it,clearcoatMap:Bt,clearcoatNormalMap:se,clearcoatRoughnessMap:Tt,dispersion:pt,iridescence:xt,iridescenceMap:Vt,iridescenceThicknessMap:kt,sheen:ft,sheenColorMap:ie,sheenRoughnessMap:Ft,specularMap:lt,specularColorMap:It,specularIntensityMap:Nt,transmission:Xt,transmissionMap:B,thicknessMap:ot,gradientMap:K,opaque:w.transparent===!1&&w.blending===Mo&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:Q,alphaHash:mt,combine:w.combine,mapUv:Et&&x(w.map.channel),aoMapUv:I&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:rt&&x(w.bumpMap.channel),normalMapUv:yt&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:Ht&&x(w.emissiveMap.channel),metalnessMapUv:zt&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:Ot&&x(w.anisotropyMap.channel),clearcoatMapUv:Bt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(w.sheenRoughnessMap.channel),specularMapUv:lt&&x(w.specularMap.channel),specularColorMapUv:It&&x(w.specularColorMap.channel),specularIntensityMapUv:Nt&&x(w.specularIntensityMap.channel),transmissionMapUv:B&&x(w.transmissionMap.channel),thicknessMapUv:ot&&x(w.thicknessMap.channel),alphaMapUv:nt&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Et||nt),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:et,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Et&&w.map.isVideoTexture===!0&&Je.getTransfer(w.map.colorSpace)===tn,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Je.getTransfer(w.emissiveMap.colorSpace)===tn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===Un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ct&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Wt.vertexUv1s=u.has(1),Wt.vertexUv2s=u.has(2),Wt.vertexUv3s=u.has(3),u.clear(),Wt}function m(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)_.push(T),_.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(S(_,w),M(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){c.disableAll(),_.supportsVertexTextures&&c.enable(0),_.instancing&&c.enable(1),_.instancingColor&&c.enable(2),_.instancingMorph&&c.enable(3),_.matcap&&c.enable(4),_.envMap&&c.enable(5),_.normalMapObjectSpace&&c.enable(6),_.normalMapTangentSpace&&c.enable(7),_.clearcoat&&c.enable(8),_.iridescence&&c.enable(9),_.alphaTest&&c.enable(10),_.vertexColors&&c.enable(11),_.vertexAlphas&&c.enable(12),_.vertexUv1s&&c.enable(13),_.vertexUv2s&&c.enable(14),_.vertexUv3s&&c.enable(15),_.vertexTangents&&c.enable(16),_.anisotropy&&c.enable(17),_.alphaHash&&c.enable(18),_.batching&&c.enable(19),_.dispersion&&c.enable(20),_.batchingColor&&c.enable(21),w.push(c.mask),c.disableAll(),_.fog&&c.enable(0),_.useFog&&c.enable(1),_.flatShading&&c.enable(2),_.logarithmicDepthBuffer&&c.enable(3),_.reverseDepthBuffer&&c.enable(4),_.skinning&&c.enable(5),_.morphTargets&&c.enable(6),_.morphNormals&&c.enable(7),_.morphColors&&c.enable(8),_.premultipliedAlpha&&c.enable(9),_.shadowMapEnabled&&c.enable(10),_.doubleSided&&c.enable(11),_.flipSided&&c.enable(12),_.useDepthPacking&&c.enable(13),_.dithering&&c.enable(14),_.transmission&&c.enable(15),_.sheen&&c.enable(16),_.opaque&&c.enable(17),_.pointsUvs&&c.enable(18),_.decodeVideoTexture&&c.enable(19),_.decodeVideoTextureEmissive&&c.enable(20),_.alphaToCoverage&&c.enable(21),w.push(c.mask)}function v(w){const _=g[w.type];let T;if(_){const D=ni[_];T=zu.clone(D.uniforms)}else T=w.uniforms;return T}function C(w,_){let T;for(let D=0,U=d.length;D<U;D++){const F=d[D];if(F.cacheKey===_){T=F,++T.usedTimes;break}}return T===void 0&&(T=new jm(i,_,w,s),d.push(T)),T}function b(w){if(--w.usedTimes===0){const _=d.indexOf(w);d[_]=d[d.length-1],d.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:d,dispose:P}}function i1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let c=i.get(r);return c===void 0&&(c={},i.set(r,c)),c}function n(r){i.delete(r)}function o(r,c,l){i.get(r)[c]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function o1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _l(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,a,f,g,x,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:a,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=a,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function c(h,a,f,g,x,p){const m=r(h,a,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?o.push(m):e.push(m)}function l(h,a,f,g,x,p){const m=r(h,a,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?o.unshift(m):e.unshift(m)}function u(h,a){e.length>1&&e.sort(h||o1),n.length>1&&n.sort(a||xl),o.length>1&&o.sort(a||xl)}function d(){for(let h=t,a=i.length;h<a;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:c,unshift:l,finish:d,sort:u}}function s1(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new _l,i.set(n,[r])):o>=s.length?(r=new _l,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function r1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new ke};break;case"SpotLight":e={position:new q,direction:new q,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ke,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":e={color:new ke,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function a1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let c1=0;function l1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u1(i){const t=new r1,e=a1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new q);const o=new q,s=new je,r=new je;function c(u){let d=0,h=0,a=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,S=0,M=0,v=0,C=0,b=0,E=0;u.sort(l1);for(let w=0,_=u.length;w<_;w++){const T=u[w],D=T.color,U=T.intensity,F=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=D.r*U,h+=D.g*U,a+=D.b*U;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],U);E++}else if(T.isDirectionalLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const N=T.shadow,z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=T.shadow.matrix,S++}n.directional[f]=H,f++}else if(T.isSpotLight){const H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=F,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[x]=H;const N=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,N.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[x]=N.matrix,T.castShadow){const z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=W,v++}x++}else if(T.isRectAreaLight){const H=t.get(T);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=H,p++}else if(T.isPointLight){const H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){const N=T.shadow,z=e.get(T);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=H,g++}else if(T.isHemisphereLight){const H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(U),H.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=a;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=E,n.version=c1++)}function l(u,d){let h=0,a=0,f=0,g=0,x=0;const p=d.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const M=u[m];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(p),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),r.identity(),s.copy(M.matrixWorld),s.premultiply(p),r.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const v=n.point[a];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:c,setupView:l,state:n}}function vl(i){const t=new u1(i),e=[],n=[];function o(d){u.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function c(){t.setup(e)}function l(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:u,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:r}}function d1(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let c;return r===void 0?(c=new vl(i),t.set(o,[c])):s>=r.length?(c=new vl(i),r.push(c)):c=r[s],c}function n(){t=new WeakMap}return{get:e,dispose:n}}const h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`;function p1(i,t,e){let n=new ja;const o=new jt,s=new jt,r=new en,c=new Id({depthPacking:ru}),l=new Dd,u={},d=e.maxTextureSize,h={[Li]:Un,[Un]:Li,[on]:on},a=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:h1,fragmentShader:f1}),f=a.clone();f.defines.HORIZONTAL_PASS=1;const g=new qe;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new G(g,a),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let m=this.type;this.render=function(b,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ri),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==mi&&this.type===mi,F=m===mi&&this.type!==mi;for(let W=0,H=b.length;W<H;W++){const N=b[W],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;o.copy(z.mapSize);const Y=z.getFrameExtents();if(o.multiply(Y),s.copy(z.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/Y.x),o.x=s.x*Y.x,z.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/Y.y),o.y=s.y*Y.y,z.mapSize.y=s.y)),z.map===null||U===!0||F===!0){const J=this.type!==mi?{minFilter:Hn,magFilter:Hn}:{};z.map!==null&&z.map.dispose(),z.map=new ji(o.x,o.y,J),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const V=z.getViewportCount();for(let J=0;J<V;J++){const et=z.getViewport(J);r.set(s.x*et.x,s.y*et.y,s.x*et.z,s.y*et.w),D.viewport(r),z.updateMatrices(N,J),n=z.getFrustum(),v(E,P,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===mi&&S(z,P),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,_,T)};function S(b,E){const P=t.update(x);a.defines.VSM_SAMPLES!==b.blurSamples&&(a.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,a.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ji(o.x,o.y)),a.uniforms.shadow_pass.value=b.map.texture,a.uniforms.resolution.value=b.mapSize,a.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,P,a,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,P,f,x,null)}function M(b,E,P,w){let _=null;const T=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)_=T;else if(_=P.isPointLight===!0?l:c,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=_.uuid,U=E.uuid;let F=u[D];F===void 0&&(F={},u[D]=F);let W=F[U];W===void 0&&(W=_.clone(),F[U]=W,E.addEventListener("dispose",C)),_=W}if(_.visible=E.visible,_.wireframe=E.wireframe,w===mi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=P}return _}function v(b,E,P,w,_){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===mi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const U=t.update(b),F=b.material;if(Array.isArray(F)){const W=U.groups;for(let H=0,N=W.length;H<N;H++){const z=W[H],Y=F[z.materialIndex];if(Y&&Y.visible){const V=M(b,Y,w,_);b.onBeforeShadow(i,b,E,P,U,V,z),i.renderBufferDirect(P,null,U,V,b,z),b.onAfterShadow(i,b,E,P,U,V,z)}}}else if(F.visible){const W=M(b,F,w,_);b.onBeforeShadow(i,b,E,P,U,W,null),i.renderBufferDirect(P,null,U,W,b,null),b.onAfterShadow(i,b,E,P,U,W,null)}}const D=b.children;for(let U=0,F=D.length;U<F;U++)v(D[U],E,P,w,_)}function C(b){b.target.removeEventListener("dispose",C);for(const P in u){const w=u[P],_=b.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const m1={[Jr]:Kr,[jr]:ea,[Qr]:na,[wo]:ta,[Kr]:Jr,[ea]:jr,[na]:Qr,[ta]:wo};function g1(i,t){function e(){let B=!1;const ot=new en;let K=null;const nt=new en(0,0,0,0);return{setMask:function(Q){K!==Q&&!B&&(i.colorMask(Q,Q,Q,Q),K=Q)},setLocked:function(Q){B=Q},setClear:function(Q,mt,Ct,Jt,Wt){Wt===!0&&(Q*=Jt,mt*=Jt,Ct*=Jt),ot.set(Q,mt,Ct,Jt),nt.equals(ot)===!1&&(i.clearColor(Q,mt,Ct,Jt),nt.copy(ot))},reset:function(){B=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let B=!1,ot=!1,K=null,nt=null,Q=null;return{setReversed:function(mt){if(ot!==mt){const Ct=t.get("EXT_clip_control");ot?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);const Jt=Q;Q=null,this.setClear(Jt)}ot=mt},getReversed:function(){return ot},setTest:function(mt){mt?at(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(mt){K!==mt&&!B&&(i.depthMask(mt),K=mt)},setFunc:function(mt){if(ot&&(mt=m1[mt]),nt!==mt){switch(mt){case Jr:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case wo:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=mt}},setLocked:function(mt){B=mt},setClear:function(mt){Q!==mt&&(ot&&(mt=1-mt),i.clearDepth(mt),Q=mt)},reset:function(){B=!1,K=null,nt=null,Q=null,ot=!1}}}function o(){let B=!1,ot=null,K=null,nt=null,Q=null,mt=null,Ct=null,Jt=null,Wt=null;return{setTest:function(Yt){B||(Yt?at(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Yt){ot!==Yt&&!B&&(i.stencilMask(Yt),ot=Yt)},setFunc:function(Yt,de,oe){(K!==Yt||nt!==de||Q!==oe)&&(i.stencilFunc(Yt,de,oe),K=Yt,nt=de,Q=oe)},setOp:function(Yt,de,oe){(mt!==Yt||Ct!==de||Jt!==oe)&&(i.stencilOp(Yt,de,oe),mt=Yt,Ct=de,Jt=oe)},setLocked:function(Yt){B=Yt},setClear:function(Yt){Wt!==Yt&&(i.clearStencil(Yt),Wt=Yt)},reset:function(){B=!1,ot=null,K=null,nt=null,Q=null,mt=null,Ct=null,Jt=null,Wt=null}}}const s=new e,r=new n,c=new o,l=new WeakMap,u=new WeakMap;let d={},h={},a=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,M=null,v=null,C=null,b=null,E=new ke(0,0,0),P=0,w=!1,_=null,T=null,D=null,U=null,F=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=N>=2);let Y=null,V={};const J=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),$=new en().fromArray(J),k=new en().fromArray(et);function st(B,ot,K,nt){const Q=new Uint8Array(4),mt=i.createTexture();i.bindTexture(B,mt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<K;Ct++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(ot+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return mt}const tt={};tt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),c.setClear(0),at(i.DEPTH_TEST),r.setFunc(wo),rt(!1),yt(cc),at(i.CULL_FACE),I(Ri);function at(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function gt(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Pt(B,ot){return h[B]!==ot?(i.bindFramebuffer(B,ot),h[B]=ot,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Mt(B,ot){let K=f,nt=!1;if(B){K=a.get(ot),K===void 0&&(K=[],a.set(ot,K));const Q=B.textures;if(K.length!==Q.length||K[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ct=Q.length;mt<Ct;mt++)K[mt]=i.COLOR_ATTACHMENT0+mt;K.length=Q.length,nt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,nt=!0);nt&&i.drawBuffers(K)}function Et(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const dt={[Xi]:i.FUNC_ADD,[L0]:i.FUNC_SUBTRACT,[U0]:i.FUNC_REVERSE_SUBTRACT};dt[F0]=i.MIN,dt[N0]=i.MAX;const Z={[O0]:i.ZERO,[z0]:i.ONE,[B0]:i.SRC_COLOR,[qr]:i.SRC_ALPHA,[X0]:i.SRC_ALPHA_SATURATE,[V0]:i.DST_COLOR,[H0]:i.DST_ALPHA,[G0]:i.ONE_MINUS_SRC_COLOR,[Zr]:i.ONE_MINUS_SRC_ALPHA,[W0]:i.ONE_MINUS_DST_COLOR,[k0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[$0]:i.ONE_MINUS_CONSTANT_COLOR,[q0]:i.CONSTANT_ALPHA,[Z0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(B,ot,K,nt,Q,mt,Ct,Jt,Wt,Yt){if(B===Ri){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),B!==D0){if(B!==p||Yt!==w){if((m!==Xi||v!==Xi)&&(i.blendEquation(i.FUNC_ADD),m=Xi,v=Xi),Yt)switch(B){case Mo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,M=null,C=null,b=null,E.set(0,0,0),P=0,p=B,w=Yt}return}Q=Q||ot,mt=mt||K,Ct=Ct||nt,(ot!==m||Q!==v)&&(i.blendEquationSeparate(dt[ot],dt[Q]),m=ot,v=Q),(K!==S||nt!==M||mt!==C||Ct!==b)&&(i.blendFuncSeparate(Z[K],Z[nt],Z[mt],Z[Ct]),S=K,M=nt,C=mt,b=Ct),(Jt.equals(E)===!1||Wt!==P)&&(i.blendColor(Jt.r,Jt.g,Jt.b,Wt),E.copy(Jt),P=Wt),p=B,w=!1}function ht(B,ot){B.side===on?gt(i.CULL_FACE):at(i.CULL_FACE);let K=B.side===Un;ot&&(K=!K),rt(K),B.blending===Mo&&B.transparent===!1?I(Ri):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),s.setMask(B.colorWrite);const nt=B.stencilWrite;c.setTest(nt),nt&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function yt(B){B!==P0?(at(i.CULL_FACE),B!==T&&(B===cc?i.cullFace(i.BACK):B===I0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),T=B}function wt(B){B!==D&&(H&&i.lineWidth(B),D=B)}function Ht(B,ot,K){B?(at(i.POLYGON_OFFSET_FILL),(U!==ot||F!==K)&&(i.polygonOffset(ot,K),U=ot,F=K)):gt(i.POLYGON_OFFSET_FILL)}function zt(B){B?at(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function L(B){B===void 0&&(B=i.TEXTURE0+W-1),Y!==B&&(i.activeTexture(B),Y=B)}function R(B,ot,K){K===void 0&&(Y===null?K=i.TEXTURE0+W-1:K=Y);let nt=V[K];nt===void 0&&(nt={type:void 0,texture:void 0},V[K]=nt),(nt.type!==B||nt.texture!==ot)&&(Y!==K&&(i.activeTexture(K),Y=K),i.bindTexture(B,ot||tt[B]),nt.type=B,nt.texture=ot)}function it(){const B=V[Y];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Vt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(B){$.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),$.copy(B))}function Ft(B){k.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function lt(B,ot){let K=u.get(ot);K===void 0&&(K=new WeakMap,u.set(ot,K));let nt=K.get(B);nt===void 0&&(nt=i.getUniformBlockIndex(ot,B.name),K.set(B,nt))}function It(B,ot){const nt=u.get(ot).get(B);l.get(ot)!==nt&&(i.uniformBlockBinding(ot,nt,B.__bindingPointIndex),l.set(ot,nt))}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Y=null,V={},h={},a=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,M=null,v=null,C=null,b=null,E=new ke(0,0,0),P=0,w=!1,_=null,T=null,D=null,U=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),c.reset()}return{buffers:{color:s,depth:r,stencil:c},enable:at,disable:gt,bindFramebuffer:Pt,drawBuffers:Mt,useProgram:Et,setBlending:I,setMaterial:ht,setFlipSided:rt,setCullFace:yt,setLineWidth:wt,setPolygonOffset:Ht,setScissorTest:zt,activeTexture:L,bindTexture:R,unbindTexture:it,compressedTexImage2D:pt,compressedTexImage3D:xt,texImage2D:Vt,texImage3D:kt,updateUBOMapping:lt,uniformBlockBinding:It,texStorage2D:se,texStorage3D:Tt,texSubImage2D:ft,texSubImage3D:Xt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Bt,scissor:ie,viewport:Ft,reset:Nt}}function x1(i,t,e,n,o,s,r){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new jt,d=new WeakMap;let h;const a=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):Ko("canvas")}function x(L,R,it){let pt=1;const xt=zt(L);if((xt.width>it||xt.height>it)&&(pt=it/Math.max(xt.width,xt.height)),pt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ft=Math.floor(pt*xt.width),Xt=Math.floor(pt*xt.height);h===void 0&&(h=g(ft,Xt));const Ot=R?g(ft,Xt):h;return Ot.width=ft,Ot.height=Xt,Ot.getContext("2d").drawImage(L,0,0,ft,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ft+"x"+Xt+")."),Ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,R,it,pt,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft=R;if(R===i.RED&&(it===i.FLOAT&&(ft=i.R32F),it===i.HALF_FLOAT&&(ft=i.R16F),it===i.UNSIGNED_BYTE&&(ft=i.R8)),R===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.R8UI),it===i.UNSIGNED_SHORT&&(ft=i.R16UI),it===i.UNSIGNED_INT&&(ft=i.R32UI),it===i.BYTE&&(ft=i.R8I),it===i.SHORT&&(ft=i.R16I),it===i.INT&&(ft=i.R32I)),R===i.RG&&(it===i.FLOAT&&(ft=i.RG32F),it===i.HALF_FLOAT&&(ft=i.RG16F),it===i.UNSIGNED_BYTE&&(ft=i.RG8)),R===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.RG8UI),it===i.UNSIGNED_SHORT&&(ft=i.RG16UI),it===i.UNSIGNED_INT&&(ft=i.RG32UI),it===i.BYTE&&(ft=i.RG8I),it===i.SHORT&&(ft=i.RG16I),it===i.INT&&(ft=i.RG32I)),R===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),it===i.UNSIGNED_INT&&(ft=i.RGB32UI),it===i.BYTE&&(ft=i.RGB8I),it===i.SHORT&&(ft=i.RGB16I),it===i.INT&&(ft=i.RGB32I)),R===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),it===i.UNSIGNED_INT&&(ft=i.RGBA32UI),it===i.BYTE&&(ft=i.RGBA8I),it===i.SHORT&&(ft=i.RGBA16I),it===i.INT&&(ft=i.RGBA32I)),R===i.RGB&&it===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),R===i.RGBA){const Xt=xt?Xs:Je.getTransfer(pt);it===i.FLOAT&&(ft=i.RGBA32F),it===i.HALF_FLOAT&&(ft=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ft=Xt===tn?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(L,R){let it;return L?R===null||R===Ki||R===Eo?it=i.DEPTH24_STENCIL8:R===oi?it=i.DEPTH32F_STENCIL8:R===Jo&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ki||R===Eo?it=i.DEPTH_COMPONENT24:R===oi?it=i.DEPTH_COMPONENT32F:R===Jo&&(it=i.DEPTH_COMPONENT16),it}function C(L,R){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==Hn&&L.minFilter!==ii?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function b(L){const R=L.target;R.removeEventListener("dispose",b),P(R),R.isVideoTexture&&d.delete(R)}function E(L){const R=L.target;R.removeEventListener("dispose",E),_(R)}function P(L){const R=n.get(L);if(R.__webglInit===void 0)return;const it=L.source,pt=a.get(it);if(pt){const xt=pt[R.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&w(L),Object.keys(pt).length===0&&a.delete(it)}n.remove(L)}function w(L){const R=n.get(L);i.deleteTexture(R.__webglTexture);const it=L.source,pt=a.get(it);delete pt[R.__cacheKey],r.memory.textures--}function _(L){const R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(R.__webglFramebuffer[pt]))for(let xt=0;xt<R.__webglFramebuffer[pt].length;xt++)i.deleteFramebuffer(R.__webglFramebuffer[pt][xt]);else i.deleteFramebuffer(R.__webglFramebuffer[pt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[pt])}else{if(Array.isArray(R.__webglFramebuffer))for(let pt=0;pt<R.__webglFramebuffer.length;pt++)i.deleteFramebuffer(R.__webglFramebuffer[pt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pt=0;pt<R.__webglColorRenderbuffer.length;pt++)R.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[pt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const it=L.textures;for(let pt=0,xt=it.length;pt<xt;pt++){const ft=n.get(it[pt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),r.memory.textures--),n.remove(it[pt])}n.remove(L)}let T=0;function D(){T=0}function U(){const L=T;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),T+=1,L}function F(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function W(L,R){const it=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&it.__version!==L.version){const pt=L.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(it,L,R);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+R)}function H(L,R){const it=n.get(L);if(L.version>0&&it.__version!==L.version){k(it,L,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+R)}function N(L,R){const it=n.get(L);if(L.version>0&&it.__version!==L.version){k(it,L,R);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+R)}function z(L,R){const it=n.get(L);if(L.version>0&&it.__version!==L.version){st(it,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+R)}const Y={[Zo]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},V={[Hn]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[rs]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[or]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},J={[cu]:i.NEVER,[pu]:i.ALWAYS,[lu]:i.LESS,[e0]:i.LEQUAL,[uu]:i.EQUAL,[fu]:i.GEQUAL,[du]:i.GREATER,[hu]:i.NOTEQUAL};function et(L,R){if(R.type===oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ii||R.magFilter===or||R.magFilter===rs||R.magFilter===Zi||R.minFilter===ii||R.minFilter===or||R.minFilter===rs||R.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Y[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Y[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Y[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Hn||R.minFilter!==rs&&R.minFilter!==Zi||R.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function $(L,R){let it=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",b));const pt=R.source;let xt=a.get(pt);xt===void 0&&(xt={},a.set(pt,xt));const ft=F(R);if(ft!==L.__cacheKey){xt[ft]===void 0&&(xt[ft]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,it=!0),xt[ft].usedTimes++;const Xt=xt[L.__cacheKey];Xt!==void 0&&(xt[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(R)),L.__cacheKey=ft,L.__webglTexture=xt[ft].texture}return it}function k(L,R,it){let pt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=i.TEXTURE_3D);const xt=$(L,R),ft=R.source;e.bindTexture(pt,L.__webglTexture,i.TEXTURE0+it);const Xt=n.get(ft);if(ft.version!==Xt.__version||xt===!0){e.activeTexture(i.TEXTURE0+it);const Ot=Je.getPrimaries(Je.workingColorSpace),Bt=R.colorSpace===Ci?null:Je.getPrimaries(R.colorSpace),se=R.colorSpace===Ci||Ot===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Tt=x(R.image,!1,o.maxTextureSize);Tt=Ht(R,Tt);const Vt=s.convert(R.format,R.colorSpace),kt=s.convert(R.type);let ie=M(R.internalFormat,Vt,kt,R.colorSpace,R.isVideoTexture);et(pt,R);let Ft;const lt=R.mipmaps,It=R.isVideoTexture!==!0,Nt=Xt.__version===void 0||xt===!0,B=ft.dataReady,ot=C(R,Tt);if(R.isDepthTexture)ie=v(R.format===Ao,R.type),Nt&&(It?e.texStorage2D(i.TEXTURE_2D,1,ie,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,ie,Tt.width,Tt.height,0,Vt,kt,null));else if(R.isDataTexture)if(lt.length>0){It&&Nt&&e.texStorage2D(i.TEXTURE_2D,ot,ie,lt[0].width,lt[0].height);for(let K=0,nt=lt.length;K<nt;K++)Ft=lt[K],It?B&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Vt,kt,Ft.data):e.texImage2D(i.TEXTURE_2D,K,ie,Ft.width,Ft.height,0,Vt,kt,Ft.data);R.generateMipmaps=!1}else It?(Nt&&e.texStorage2D(i.TEXTURE_2D,ot,ie,Tt.width,Tt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Vt,kt,Tt.data)):e.texImage2D(i.TEXTURE_2D,0,ie,Tt.width,Tt.height,0,Vt,kt,Tt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){It&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ie,lt[0].width,lt[0].height,Tt.depth);for(let K=0,nt=lt.length;K<nt;K++)if(Ft=lt[K],R.format!==Qn)if(Vt!==null)if(It){if(B)if(R.layerUpdates.size>0){const Q=Zc(Ft.width,Ft.height,R.format,R.type);for(const mt of R.layerUpdates){const Ct=Ft.data.subarray(mt*Q/Ft.data.BYTES_PER_ELEMENT,(mt+1)*Q/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,mt,Ft.width,Ft.height,1,Vt,Ct)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,Tt.depth,Vt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,ie,Ft.width,Ft.height,Tt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,Tt.depth,Vt,kt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,ie,Ft.width,Ft.height,Tt.depth,0,Vt,kt,Ft.data)}else{It&&Nt&&e.texStorage2D(i.TEXTURE_2D,ot,ie,lt[0].width,lt[0].height);for(let K=0,nt=lt.length;K<nt;K++)Ft=lt[K],R.format!==Qn?Vt!==null?It?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Vt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,K,ie,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?B&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Vt,kt,Ft.data):e.texImage2D(i.TEXTURE_2D,K,ie,Ft.width,Ft.height,0,Vt,kt,Ft.data)}else if(R.isDataArrayTexture)if(It){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ie,Tt.width,Tt.height,Tt.depth),B)if(R.layerUpdates.size>0){const K=Zc(Tt.width,Tt.height,R.format,R.type);for(const nt of R.layerUpdates){const Q=Tt.data.subarray(nt*K/Tt.data.BYTES_PER_ELEMENT,(nt+1)*K/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,Tt.width,Tt.height,1,Vt,kt,Q)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Vt,kt,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,Tt.width,Tt.height,Tt.depth,0,Vt,kt,Tt.data);else if(R.isData3DTexture)It?(Nt&&e.texStorage3D(i.TEXTURE_3D,ot,ie,Tt.width,Tt.height,Tt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Vt,kt,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,ie,Tt.width,Tt.height,Tt.depth,0,Vt,kt,Tt.data);else if(R.isFramebufferTexture){if(Nt)if(It)e.texStorage2D(i.TEXTURE_2D,ot,ie,Tt.width,Tt.height);else{let K=Tt.width,nt=Tt.height;for(let Q=0;Q<ot;Q++)e.texImage2D(i.TEXTURE_2D,Q,ie,K,nt,0,Vt,kt,null),K>>=1,nt>>=1}}else if(lt.length>0){if(It&&Nt){const K=zt(lt[0]);e.texStorage2D(i.TEXTURE_2D,ot,ie,K.width,K.height)}for(let K=0,nt=lt.length;K<nt;K++)Ft=lt[K],It?B&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Vt,kt,Ft):e.texImage2D(i.TEXTURE_2D,K,ie,Vt,kt,Ft);R.generateMipmaps=!1}else if(It){if(Nt){const K=zt(Tt);e.texStorage2D(i.TEXTURE_2D,ot,ie,K.width,K.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,kt,Tt)}else e.texImage2D(i.TEXTURE_2D,0,ie,Vt,kt,Tt);p(R)&&m(pt),Xt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function st(L,R,it){if(R.image.length!==6)return;const pt=$(L,R),xt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+it);const ft=n.get(xt);if(xt.version!==ft.__version||pt===!0){e.activeTexture(i.TEXTURE0+it);const Xt=Je.getPrimaries(Je.workingColorSpace),Ot=R.colorSpace===Ci?null:Je.getPrimaries(R.colorSpace),Bt=R.colorSpace===Ci||Xt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const se=R.isCompressedTexture||R.image[0].isCompressedTexture,Tt=R.image[0]&&R.image[0].isDataTexture,Vt=[];for(let nt=0;nt<6;nt++)!se&&!Tt?Vt[nt]=x(R.image[nt],!0,o.maxCubemapSize):Vt[nt]=Tt?R.image[nt].image:R.image[nt],Vt[nt]=Ht(R,Vt[nt]);const kt=Vt[0],ie=s.convert(R.format,R.colorSpace),Ft=s.convert(R.type),lt=M(R.internalFormat,ie,Ft,R.colorSpace),It=R.isVideoTexture!==!0,Nt=ft.__version===void 0||pt===!0,B=xt.dataReady;let ot=C(R,kt);et(i.TEXTURE_CUBE_MAP,R);let K;if(se){It&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,lt,kt.width,kt.height);for(let nt=0;nt<6;nt++){K=Vt[nt].mipmaps;for(let Q=0;Q<K.length;Q++){const mt=K[Q];R.format!==Qn?ie!==null?It?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q,0,0,mt.width,mt.height,ie,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q,lt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q,0,0,mt.width,mt.height,ie,Ft,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q,lt,mt.width,mt.height,0,ie,Ft,mt.data)}}}else{if(K=R.mipmaps,It&&Nt){K.length>0&&ot++;const nt=zt(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,lt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Tt){It?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Vt[nt].width,Vt[nt].height,ie,Ft,Vt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,lt,Vt[nt].width,Vt[nt].height,0,ie,Ft,Vt[nt].data);for(let Q=0;Q<K.length;Q++){const Ct=K[Q].image[nt].image;It?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q+1,0,0,Ct.width,Ct.height,ie,Ft,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q+1,lt,Ct.width,Ct.height,0,ie,Ft,Ct.data)}}else{It?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ie,Ft,Vt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,lt,ie,Ft,Vt[nt]);for(let Q=0;Q<K.length;Q++){const mt=K[Q];It?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q+1,0,0,ie,Ft,mt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q+1,lt,ie,Ft,mt.image[nt])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),ft.__version=xt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function tt(L,R,it,pt,xt,ft){const Xt=s.convert(it.format,it.colorSpace),Ot=s.convert(it.type),Bt=M(it.internalFormat,Xt,Ot,it.colorSpace),se=n.get(R),Tt=n.get(it);if(Tt.__renderTarget=R,!se.__hasExternalTextures){const Vt=Math.max(1,R.width>>ft),kt=Math.max(1,R.height>>ft);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,ft,Bt,Vt,kt,R.depth,0,Xt,Ot,null):e.texImage2D(xt,ft,Bt,Vt,kt,0,Xt,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),yt(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,xt,Tt.__webglTexture,0,rt(R)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,xt,Tt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(L,R,it){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){const pt=R.depthTexture,xt=pt&&pt.isDepthTexture?pt.type:null,ft=v(R.stencilBuffer,xt),Xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=rt(R);yt(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,ft,R.width,R.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ft,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,L)}else{const pt=R.textures;for(let xt=0;xt<pt.length;xt++){const ft=pt[xt],Xt=s.convert(ft.format,ft.colorSpace),Ot=s.convert(ft.type),Bt=M(ft.internalFormat,Xt,Ot,ft.colorSpace),se=rt(R);it&&yt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Bt,R.width,R.height):yt(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Bt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(R.depthTexture);pt.__renderTarget=R,(!pt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),W(R.depthTexture,0);const xt=pt.__webglTexture,ft=rt(R);if(R.depthTexture.format===So)yt(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(R.depthTexture.format===Ao)yt(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Pt(L){const R=n.get(L),it=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const pt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){const xt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",xt)};pt.addEventListener("dispose",xt),R.__depthDisposeCallback=xt}R.__boundDepthTexture=pt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");gt(R.__webglFramebuffer,L)}else if(it){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=i.createRenderbuffer(),at(R.__webglDepthbuffer[pt],L,!1);else{const xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=R.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,ft)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),at(R.__webglDepthbuffer,L,!1);else{const pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(L,R,it){const pt=n.get(L);R!==void 0&&tt(pt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Pt(L)}function Et(L){const R=L.texture,it=n.get(L),pt=n.get(R);L.addEventListener("dispose",E);const xt=L.textures,ft=L.isWebGLCubeRenderTarget===!0,Xt=xt.length>1;if(Xt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=R.version,r.memory.textures++),ft){it.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer[Ot]=[];for(let Bt=0;Bt<R.mipmaps.length;Bt++)it.__webglFramebuffer[Ot][Bt]=i.createFramebuffer()}else it.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ot=0;Ot<R.mipmaps.length;Ot++)it.__webglFramebuffer[Ot]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let Ot=0,Bt=xt.length;Ot<Bt;Ot++){const se=n.get(xt[Ot]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&yt(L)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ot=0;Ot<xt.length;Ot++){const Bt=xt[Ot];it.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[Ot]);const se=s.convert(Bt.format,Bt.colorSpace),Tt=s.convert(Bt.type),Vt=M(Bt.internalFormat,se,Tt,Bt.colorSpace,L.isXRRenderTarget===!0),kt=rt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Vt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,it.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),at(it.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),et(i.TEXTURE_CUBE_MAP,R);for(let Ot=0;Ot<6;Ot++)if(R.mipmaps&&R.mipmaps.length>0)for(let Bt=0;Bt<R.mipmaps.length;Bt++)tt(it.__webglFramebuffer[Ot][Bt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Bt);else tt(it.__webglFramebuffer[Ot],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);p(R)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let Ot=0,Bt=xt.length;Ot<Bt;Ot++){const se=xt[Ot],Tt=n.get(se);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture),et(i.TEXTURE_2D,se),tt(it.__webglFramebuffer,L,se,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),p(se)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,pt.__webglTexture),et(Ot,R),R.mipmaps&&R.mipmaps.length>0)for(let Bt=0;Bt<R.mipmaps.length;Bt++)tt(it.__webglFramebuffer[Bt],L,R,i.COLOR_ATTACHMENT0,Ot,Bt);else tt(it.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,Ot,0);p(R)&&m(Ot),e.unbindTexture()}L.depthBuffer&&Pt(L)}function dt(L){const R=L.textures;for(let it=0,pt=R.length;it<pt;it++){const xt=R[it];if(p(xt)){const ft=S(L),Xt=n.get(xt).__webglTexture;e.bindTexture(ft,Xt),m(ft),e.unbindTexture()}}}const Z=[],I=[];function ht(L){if(L.samples>0){if(yt(L)===!1){const R=L.textures,it=L.width,pt=L.height;let xt=i.COLOR_BUFFER_BIT;const ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(L),Ot=R.length>1;if(Ot)for(let Bt=0;Bt<R.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Bt=0;Bt<R.length;Bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Bt]);const se=n.get(R[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,it,pt,0,0,it,pt,xt,i.NEAREST),l===!0&&(Z.length=0,I.length=0,Z.push(i.COLOR_ATTACHMENT0+Bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Z.push(ft),I.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Bt=0;Bt<R.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Bt]);const se=n.get(R[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function rt(L){return Math.min(o.maxSamples,L.samples)}function yt(L){const R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function wt(L){const R=r.render.frame;d.get(L)!==R&&(d.set(L,R),L.update())}function Ht(L,R){const it=L.colorSpace,pt=L.format,xt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||it!==Co&&it!==Ci&&(Je.getTransfer(it)===tn?(pt!==Qn||xt!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),R}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Mt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=yt}function _1(i,t){function e(n,o=Ci){let s;const r=Je.getTransfer(o);if(n===vi)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.BYTE;if(n===Yl)return i.SHORT;if(n===Jo)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Zl)return i.RGB;if(n===Qn)return i.RGBA;if(n===Jl)return i.LUMINANCE;if(n===Kl)return i.LUMINANCE_ALPHA;if(n===So)return i.DEPTH_COMPONENT;if(n===Ao)return i.DEPTH_STENCIL;if(n===Va)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===jl)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===zs||n===Bs||n===Gs||n===Hs)if(r===tn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===aa||n===ca||n===la)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===da||n===ha)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ua||n===da)return r===tn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ha)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===Ma||n===Sa||n===ya||n===wa||n===ba||n===Ta||n===Ea)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fa)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return r===tn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ks||n===Aa||n===Ca)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ks)return r===tn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===Ra||n===Pa||n===Ia)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ks)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`;class S1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new An,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mi({vertexShader:v1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new G(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y1 extends Po{constructor(t,e){super();const n=this;let o=null,s=1,r=null,c="local-floor",l=1,u=null,d=null,h=null,a=null,f=null,g=null;const x=new S1,p=e.getContextAttributes();let m=null,S=null;const M=[],v=[],C=new jt;let b=null;const E=new Gn;E.viewport=new en;const P=new Gn;P.viewport=new en;const w=[E,P],_=new Hd;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let st=M[k];return st===void 0&&(st=new Tr,M[k]=st),st.getTargetRaySpace()},this.getControllerGrip=function(k){let st=M[k];return st===void 0&&(st=new Tr,M[k]=st),st.getGripSpace()},this.getHand=function(k){let st=M[k];return st===void 0&&(st=new Tr,M[k]=st),st.getHandSpace()};function U(k){const st=v.indexOf(k.inputSource);if(st===-1)return;const tt=M[st];tt!==void 0&&(tt.update(k.inputSource,k.frame,u||r),tt.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){o.removeEventListener("select",U),o.removeEventListener("selectstart",U),o.removeEventListener("selectend",U),o.removeEventListener("squeeze",U),o.removeEventListener("squeezestart",U),o.removeEventListener("squeezeend",U),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",W);for(let k=0;k<M.length;k++){const st=v[k];st!==null&&(v[k]=null,M[k].disconnect(st))}T=null,D=null,x.reset(),t.setRenderTarget(m),f=null,a=null,h=null,o=null,S=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){c=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(k){u=k},this.getBaseLayer=function(){return a!==null?a:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(k){if(o=k,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",U),o.addEventListener("selectstart",U),o.addEventListener("selectend",U),o.addEventListener("squeeze",U),o.addEventListener("squeezestart",U),o.addEventListener("squeezeend",U),o.addEventListener("end",F),o.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,at=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?Ao:So,at=p.stencil?Eo:Ki);const Pt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};h=new XRWebGLBinding(o,e),a=h.createProjectionLayer(Pt),o.updateRenderState({layers:[a]}),t.setPixelRatio(1),t.setSize(a.textureWidth,a.textureHeight,!1),S=new ji(a.textureWidth,a.textureHeight,{format:Qn,type:vi,depthTexture:new d0(a.textureWidth,a.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1})}else{const tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,tt),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ji(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await o.requestReferenceSpace(c),$.setContext(o),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(k){for(let st=0;st<k.removed.length;st++){const tt=k.removed[st],at=v.indexOf(tt);at>=0&&(v[at]=null,M[at].disconnect(tt))}for(let st=0;st<k.added.length;st++){const tt=k.added[st];let at=v.indexOf(tt);if(at===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=v.length){v.push(tt),at=Pt;break}else if(v[Pt]===null){v[Pt]=tt,at=Pt;break}if(at===-1)break}const gt=M[at];gt&&gt.connect(tt)}}const H=new q,N=new q;function z(k,st,tt){H.setFromMatrixPosition(st.matrixWorld),N.setFromMatrixPosition(tt.matrixWorld);const at=H.distanceTo(N),gt=st.projectionMatrix.elements,Pt=tt.projectionMatrix.elements,Mt=gt[14]/(gt[10]-1),Et=gt[14]/(gt[10]+1),dt=(gt[9]+1)/gt[5],Z=(gt[9]-1)/gt[5],I=(gt[8]-1)/gt[0],ht=(Pt[8]+1)/Pt[0],rt=Mt*I,yt=Mt*ht,wt=at/(-I+ht),Ht=wt*-I;if(st.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ht),k.translateZ(wt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),gt[10]===-1)k.projectionMatrix.copy(st.projectionMatrix),k.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const zt=Mt+wt,L=Et+wt,R=rt-Ht,it=yt+(at-Ht),pt=dt*Et/L*zt,xt=Z*Et/L*zt;k.projectionMatrix.makePerspective(R,it,pt,xt,zt,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Y(k,st){st===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(st.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(o===null)return;let st=k.near,tt=k.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),_.near=P.near=E.near=st,_.far=P.far=E.far=tt,(T!==_.near||D!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,D=_.far),E.layers.mask=k.layers.mask|2,P.layers.mask=k.layers.mask|4,_.layers.mask=E.layers.mask|P.layers.mask;const at=k.parent,gt=_.cameras;Y(_,at);for(let Pt=0;Pt<gt.length;Pt++)Y(gt[Pt],at);gt.length===2?z(_,E,P):_.projectionMatrix.copy(E.projectionMatrix),V(k,_,at)};function V(k,st,tt){tt===null?k.matrix.copy(st.matrixWorld):(k.matrix.copy(tt.matrixWorld),k.matrix.invert(),k.matrix.multiply(st.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(st.projectionMatrix),k.projectionMatrixInverse.copy(st.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Da*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(a===null&&f===null))return l},this.setFoveation=function(k){l=k,a!==null&&(a.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let J=null;function et(k,st){if(d=st.getViewerPose(u||r),g=st,d!==null){const tt=d.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let at=!1;tt.length!==_.cameras.length&&(_.cameras.length=0,at=!0);for(let Mt=0;Mt<tt.length;Mt++){const Et=tt[Mt];let dt=null;if(f!==null)dt=f.getViewport(Et);else{const I=h.getViewSubImage(a,Et);dt=I.viewport,Mt===0&&(t.setRenderTargetTextures(S,I.colorTexture,a.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(S))}let Z=w[Mt];Z===void 0&&(Z=new Gn,Z.layers.enable(Mt),Z.viewport=new en,w[Mt]=Z),Z.matrix.fromArray(Et.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Et.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(dt.x,dt.y,dt.width,dt.height),Mt===0&&(_.matrix.copy(Z.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),at===!0&&_.cameras.push(Z)}const gt=o.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&h){const Mt=h.getDepthInformation(tt[0]);Mt&&Mt.isValid&&Mt.texture&&x.init(t,Mt,o.renderState)}}for(let tt=0;tt<M.length;tt++){const at=v[tt],gt=M[tt];at!==null&&gt!==void 0&&gt.update(at,st,u||r)}J&&J(k,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const $=new S0;$.setAnimationLoop(et),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}}const Gi=new si,w1=new je;function b1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,a0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,S,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m)):m.isMeshStandardMaterial?(s(p,m),a(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&c(p,m)):m.isPointsMaterial?l(p,m,S,M):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),M=S.envMap,v=S.envMapRotation;M&&(p.envMap.value=M,Gi.copy(v),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),p.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(Gi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function c(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function a(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function T1(i,t,e,n){let o={},s={},r=[];const c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const v=M.program;n.uniformBlockBinding(S,v)}function u(S,M){let v=o[S.id];v===void 0&&(g(S),v=d(S),o[S.id]=v,S.addEventListener("dispose",p));const C=M.program;n.updateUBOMapping(S,C);const b=t.render.frame;s[S.id]!==b&&(a(S),s[S.id]=b)}function d(S){const M=h();S.__bindingPointIndex=M;const v=i.createBuffer(),C=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let S=0;S<c;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function a(S){const M=o[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=v.length;b<E;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,_=P.length;w<_;w++){const T=P[w];if(f(T,b,w,C)===!0){const D=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let W=0;W<U.length;W++){const H=U[W],N=x(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+F,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,v,C){const b=S.value,E=M+"_"+v;if(C[E]===void 0)return typeof b=="number"||typeof b=="boolean"?C[E]=b:C[E]=b.clone(),!0;{const P=C[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return C[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(S){const M=S.uniforms;let v=0;const C=16;for(let E=0,P=M.length;E<P;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,T=w.length;_<T;_++){const D=w[_],U=Array.isArray(D.value)?D.value:[D.value];for(let F=0,W=U.length;F<W;F++){const H=U[F],N=x(H),z=v%C,Y=z%N.boundary,V=z+Y;v+=Y,V!==0&&C-V<N.storage&&(v+=C-V),D.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=N.storage}}}const b=v%C;return b>0&&(v+=C-b),S.__size=v,S.__cache={},this}function x(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){const M=S.target;M.removeEventListener("dispose",p);const v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function m(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:u,dispose:m}}class E1{constructor(t={}){const{canvas:e=gu(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:a=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Pi,this.toneMappingExposure=1;const v=this;let C=!1,b=0,E=0,P=null,w=-1,_=null;const T=new en,D=new en;let U=null;const F=new ke(0);let W=0,H=e.width,N=e.height,z=1,Y=null,V=null;const J=new en(0,0,H,N),et=new en(0,0,H,N);let $=!1;const k=new ja;let st=!1,tt=!1;this.transmissionResolutionScale=1;const at=new je,gt=new je,Pt=new q,Mt=new en,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Z(){return P===null?z:1}let I=n;function ht(A,X){return e.getContext(A,X)}try{const A={alpha:!0,depth:o,stencil:s,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){const X="webgl2";if(I=ht(X,A),I===null)throw ht(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let rt,yt,wt,Ht,zt,L,R,it,pt,xt,ft,Xt,Ot,Bt,se,Tt,Vt,kt,ie,Ft,lt,It,Nt,B;function ot(){rt=new Np(I),rt.init(),It=new _1(I,rt),yt=new Rp(I,rt,t,It),wt=new g1(I,rt),yt.reverseDepthBuffer&&a&&wt.buffers.depth.setReversed(!0),Ht=new Bp(I),zt=new i1,L=new x1(I,rt,wt,zt,yt,It,Ht),R=new Ip(v),it=new Fp(v),pt=new Wd(I),Nt=new Ap(I,pt),xt=new Op(I,pt,Ht,Nt),ft=new Hp(I,xt,pt,Ht),ie=new Gp(I,yt,L),Tt=new Pp(zt),Xt=new n1(v,R,it,rt,yt,Nt,Tt),Ot=new b1(v,zt),Bt=new s1,se=new d1(rt),kt=new Ep(v,R,it,wt,ft,f,l),Vt=new p1(v,ft,yt),B=new T1(I,Ht,yt,wt),Ft=new Cp(I,rt,Ht),lt=new zp(I,rt,Ht),Ht.programs=Xt.programs,v.capabilities=yt,v.extensions=rt,v.properties=zt,v.renderLists=Bt,v.shadowMap=Vt,v.state=wt,v.info=Ht}ot();const K=new y1(v,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(H,N,!1))},this.getSize=function(A){return A.set(H,N)},this.setSize=function(A,X,j=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,N=X,e.width=Math.floor(A*z),e.height=Math.floor(X*z),j===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(H*z,N*z).floor()},this.setDrawingBufferSize=function(A,X,j){H=A,N=X,z=j,e.width=Math.floor(A*j),e.height=Math.floor(X*j),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(J)},this.setViewport=function(A,X,j,ct){A.isVector4?J.set(A.x,A.y,A.z,A.w):J.set(A,X,j,ct),wt.viewport(T.copy(J).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,X,j,ct){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,X,j,ct),wt.scissor(D.copy(et).multiplyScalar(z).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(A){wt.setScissorTest($=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){V=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,j=!0){let ct=0;if(A){let O=!1;if(P!==null){const ut=P.texture.format;O=ut===Ya||ut===Xa||ut===Wa}if(O){const ut=P.texture.type,bt=ut===vi||ut===Ki||ut===Jo||ut===Eo||ut===Ha||ut===ka,vt=kt.getClearColor(),_t=kt.getClearAlpha(),Dt=vt.r,At=vt.g,Rt=vt.b;bt?(g[0]=Dt,g[1]=At,g[2]=Rt,g[3]=_t,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Dt,x[1]=At,x[2]=Rt,x[3]=_t,I.clearBufferiv(I.COLOR,0,x))}else ct|=I.COLOR_BUFFER_BIT}X&&(ct|=I.DEPTH_BUFFER_BIT),j&&(ct|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),kt.dispose(),Bt.dispose(),se.dispose(),zt.dispose(),R.dispose(),it.dispose(),ft.dispose(),Nt.dispose(),B.dispose(),Xt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ne),K.removeEventListener("sessionend",ge),Qt.stop()};function nt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Q(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=Ht.autoReset,X=Vt.enabled,j=Vt.autoUpdate,ct=Vt.needsUpdate,O=Vt.type;ot(),Ht.autoReset=A,Vt.enabled=X,Vt.autoUpdate=j,Vt.needsUpdate=ct,Vt.type=O}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ct(A){const X=A.target;X.removeEventListener("dispose",Ct),Jt(X)}function Jt(A){Wt(A),zt.remove(A)}function Wt(A){const X=zt.get(A).programs;X!==void 0&&(X.forEach(function(j){Xt.releaseProgram(j)}),A.isShaderMaterial&&Xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,j,ct,O,ut){X===null&&(X=Et);const bt=O.isMesh&&O.matrixWorld.determinant()<0,vt=Lt(A,X,j,ct,O);wt.setMaterial(ct,bt);let _t=j.index,Dt=1;if(ct.wireframe===!0){if(_t=xt.getWireframeAttribute(j),_t===void 0)return;Dt=2}const At=j.drawRange,Rt=j.attributes.position;let $t=At.start*Dt,le=(At.start+At.count)*Dt;ut!==null&&($t=Math.max($t,ut.start*Dt),le=Math.min(le,(ut.start+ut.count)*Dt)),_t!==null?($t=Math.max($t,0),le=Math.min(le,_t.count)):Rt!=null&&($t=Math.max($t,0),le=Math.min(le,Rt.count));const ce=le-$t;if(ce<0||ce===1/0)return;Nt.setup(O,ct,vt,j,_t);let pe,re=Ft;if(_t!==null&&(pe=pt.get(_t),re=lt,re.setIndex(pe)),O.isMesh)ct.wireframe===!0?(wt.setLineWidth(ct.wireframeLinewidth*Z()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(O.isLine){let qt=ct.linewidth;qt===void 0&&(qt=1),wt.setLineWidth(qt*Z()),O.isLineSegments?re.setMode(I.LINES):O.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else O.isPoints?re.setMode(I.POINTS):O.isSprite&&re.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const qt=O._multiDrawStarts,Ae=O._multiDrawCounts,ve=O._multiDrawCount,Te=_t?pt.get(_t).bytesPerElement:1,ze=zt.get(ct).currentProgram.getUniforms();for(let Oe=0;Oe<ve;Oe++)ze.setValue(I,"_gl_DrawID",Oe),re.render(qt[Oe]/Te,Ae[Oe])}else if(O.isInstancedMesh)re.renderInstances($t,ce,O.count);else if(j.isInstancedBufferGeometry){const qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ae=Math.min(j.instanceCount,qt);re.renderInstances($t,ce,Ae)}else re.render($t,ce)};function Yt(A,X,j){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=Un,A.needsUpdate=!0,fe(A,X,j),A.side=Li,A.needsUpdate=!0,fe(A,X,j),A.side=on):fe(A,X,j)}this.compile=function(A,X,j=null){j===null&&(j=A),m=se.get(j),m.init(X),M.push(m),j.traverseVisible(function(O){O.isLight&&O.layers.test(X.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),A!==j&&A.traverseVisible(function(O){O.isLight&&O.layers.test(X.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const ct=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ut=O.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){const vt=ut[bt];Yt(vt,j,O),ct.add(vt)}else Yt(ut,j,O),ct.add(ut)}),m=M.pop(),ct},this.compileAsync=function(A,X,j=null){const ct=this.compile(A,X,j);return new Promise(O=>{function ut(){if(ct.forEach(function(bt){zt.get(bt).currentProgram.isReady()&&ct.delete(bt)}),ct.size===0){O(A);return}setTimeout(ut,10)}rt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let de=null;function oe(A){de&&de(A)}function ne(){Qt.stop()}function ge(){Qt.start()}const Qt=new S0;Qt.setAnimationLoop(oe),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(A){de=A,K.setAnimationLoop(A),A===null?Qt.stop():Qt.start()},K.addEventListener("sessionstart",ne),K.addEventListener("sessionend",ge),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(X),X=K.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,X,P),m=se.get(A,M.length),m.init(X),M.push(m),gt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k.setFromProjectionMatrix(gt),tt=this.localClippingEnabled,st=Tt.init(this.clippingPlanes,tt),p=Bt.get(A,S.length),p.init(),S.push(p),K.enabled===!0&&K.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&ee(ut,X,-1/0,v.sortObjects)}ee(A,X,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Y,V),dt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,dt&&kt.addToRenderList(p,A),this.info.render.frame++,st===!0&&Tt.beginShadows();const j=m.state.shadowsArray;Vt.render(j,A,X),st===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=p.opaque,O=p.transmissive;if(m.setupLights(),X.isArrayCamera){const ut=X.cameras;if(O.length>0)for(let bt=0,vt=ut.length;bt<vt;bt++){const _t=ut[bt];Pe(ct,O,A,_t)}dt&&kt.render(A);for(let bt=0,vt=ut.length;bt<vt;bt++){const _t=ut[bt];xe(p,A,_t,_t.viewport)}}else O.length>0&&Pe(ct,O,A,X),dt&&kt.render(A),xe(p,A,X);P!==null&&E===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,X),Nt.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(m=M[M.length-1],st===!0&&Tt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function ee(A,X,j,ct){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||k.intersectsSprite(A)){ct&&Mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);const bt=ft.update(A),vt=A.material;vt.visible&&p.push(A,bt,vt,j,Mt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||k.intersectsObject(A))){const bt=ft.update(A),vt=A.material;if(ct&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mt.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Mt.copy(bt.boundingSphere.center)),Mt.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(vt)){const _t=bt.groups;for(let Dt=0,At=_t.length;Dt<At;Dt++){const Rt=_t[Dt],$t=vt[Rt.materialIndex];$t&&$t.visible&&p.push(A,bt,$t,j,Mt.z,Rt)}}else vt.visible&&p.push(A,bt,vt,j,Mt.z,null)}}const ut=A.children;for(let bt=0,vt=ut.length;bt<vt;bt++)ee(ut[bt],X,j,ct)}function xe(A,X,j,ct){const O=A.opaque,ut=A.transmissive,bt=A.transparent;m.setupLightsView(j),st===!0&&Tt.setGlobalState(v.clippingPlanes,j),ct&&wt.viewport(T.copy(ct)),O.length>0&&Gt(O,X,j),ut.length>0&&Gt(ut,X,j),bt.length>0&&Gt(bt,X,j),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Pe(A,X,j,ct){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ct.id]===void 0&&(m.state.transmissionRenderTarget[ct.id]=new ji(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?ns:vi,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ut=m.state.transmissionRenderTarget[ct.id],bt=ct.viewport||T;ut.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);const vt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(F),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),dt&&kt.render(j);const _t=v.toneMapping;v.toneMapping=Pi;const Dt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),m.setupLightsView(ct),st===!0&&Tt.setGlobalState(v.clippingPlanes,ct),Gt(A,j,ct),L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut),rt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Rt=0,$t=X.length;Rt<$t;Rt++){const le=X[Rt],ce=le.object,pe=le.geometry,re=le.material,qt=le.group;if(re.side===on&&ce.layers.test(ct.layers)){const Ae=re.side;re.side=Un,re.needsUpdate=!0,_e(ce,j,ct,pe,re,qt),re.side=Ae,re.needsUpdate=!0,At=!0}}At===!0&&(L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut))}v.setRenderTarget(vt),v.setClearColor(F,W),Dt!==void 0&&(ct.viewport=Dt),v.toneMapping=_t}function Gt(A,X,j){const ct=X.isScene===!0?X.overrideMaterial:null;for(let O=0,ut=A.length;O<ut;O++){const bt=A[O],vt=bt.object,_t=bt.geometry,Dt=ct===null?bt.material:ct,At=bt.group;vt.layers.test(j.layers)&&_e(vt,X,j,_t,Dt,At)}}function _e(A,X,j,ct,O,ut){A.onBeforeRender(v,X,j,ct,O,ut),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,X,j,ct,A,ut),O.transparent===!0&&O.side===on&&O.forceSinglePass===!1?(O.side=Un,O.needsUpdate=!0,v.renderBufferDirect(j,X,ct,O,A,ut),O.side=Li,O.needsUpdate=!0,v.renderBufferDirect(j,X,ct,O,A,ut),O.side=on):v.renderBufferDirect(j,X,ct,O,A,ut),A.onAfterRender(v,X,j,ct,O,ut)}function fe(A,X,j){X.isScene!==!0&&(X=Et);const ct=zt.get(A),O=m.state.lights,ut=m.state.shadowsArray,bt=O.state.version,vt=Xt.getParameters(A,O.state,ut,X,j),_t=Xt.getProgramCacheKey(vt);let Dt=ct.programs;ct.environment=A.isMeshStandardMaterial?X.environment:null,ct.fog=X.fog,ct.envMap=(A.isMeshStandardMaterial?it:R).get(A.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Ct),Dt=new Map,ct.programs=Dt);let At=Dt.get(_t);if(At!==void 0){if(ct.currentProgram===At&&ct.lightsStateVersion===bt)return Fe(A,vt),At}else vt.uniforms=Xt.getUniforms(A),A.onBeforeCompile(vt,v),At=Xt.acquireProgram(vt,_t),Dt.set(_t,At),ct.uniforms=vt.uniforms;const Rt=ct.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=Tt.uniform),Fe(A,vt),ct.needsLights=Kt(A),ct.lightsStateVersion=bt,ct.needsLights&&(Rt.ambientLightColor.value=O.state.ambient,Rt.lightProbe.value=O.state.probe,Rt.directionalLights.value=O.state.directional,Rt.directionalLightShadows.value=O.state.directionalShadow,Rt.spotLights.value=O.state.spot,Rt.spotLightShadows.value=O.state.spotShadow,Rt.rectAreaLights.value=O.state.rectArea,Rt.ltc_1.value=O.state.rectAreaLTC1,Rt.ltc_2.value=O.state.rectAreaLTC2,Rt.pointLights.value=O.state.point,Rt.pointLightShadows.value=O.state.pointShadow,Rt.hemisphereLights.value=O.state.hemi,Rt.directionalShadowMap.value=O.state.directionalShadowMap,Rt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Rt.spotShadowMap.value=O.state.spotShadowMap,Rt.spotLightMatrix.value=O.state.spotLightMatrix,Rt.spotLightMap.value=O.state.spotLightMap,Rt.pointShadowMap.value=O.state.pointShadowMap,Rt.pointShadowMatrix.value=O.state.pointShadowMatrix),ct.currentProgram=At,ct.uniformsList=null,At}function be(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Ws.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Fe(A,X){const j=zt.get(A);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Lt(A,X,j,ct,O){X.isScene!==!0&&(X=Et),L.resetTextureUnits();const ut=X.fog,bt=ct.isMeshStandardMaterial?X.environment:null,vt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Co,_t=(ct.isMeshStandardMaterial?it:R).get(ct.envMap||bt),Dt=ct.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,At=!!j.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Rt=!!j.morphAttributes.position,$t=!!j.morphAttributes.normal,le=!!j.morphAttributes.color;let ce=Pi;ct.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ce=v.toneMapping);const pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,re=pe!==void 0?pe.length:0,qt=zt.get(ct),Ae=m.state.lights;if(st===!0&&(tt===!0||A!==_)){const sn=A===_&&ct.id===w;Tt.setState(ct,A,sn)}let ve=!1;ct.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ae.state.version||qt.outputColorSpace!==vt||O.isBatchedMesh&&qt.batching===!1||!O.isBatchedMesh&&qt.batching===!0||O.isBatchedMesh&&qt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&qt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&qt.instancing===!1||!O.isInstancedMesh&&qt.instancing===!0||O.isSkinnedMesh&&qt.skinning===!1||!O.isSkinnedMesh&&qt.skinning===!0||O.isInstancedMesh&&qt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&qt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&qt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&qt.instancingMorph===!1&&O.morphTexture!==null||qt.envMap!==_t||ct.fog===!0&&qt.fog!==ut||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Tt.numPlanes||qt.numIntersection!==Tt.numIntersection)||qt.vertexAlphas!==Dt||qt.vertexTangents!==At||qt.morphTargets!==Rt||qt.morphNormals!==$t||qt.morphColors!==le||qt.toneMapping!==ce||qt.morphTargetsCount!==re)&&(ve=!0):(ve=!0,qt.__version=ct.version);let Te=qt.currentProgram;ve===!0&&(Te=fe(ct,X,O));let ze=!1,Oe=!1,Xe=!1;const De=Te.getUniforms(),Ge=qt.uniforms;if(wt.useProgram(Te.program)&&(ze=!0,Oe=!0,Xe=!0),ct.id!==w&&(w=ct.id,Oe=!0),ze||_!==A){wt.buffers.depth.getReversed()?(at.copy(A.projectionMatrix),_u(at),vu(at),De.setValue(I,"projectionMatrix",at)):De.setValue(I,"projectionMatrix",A.projectionMatrix),De.setValue(I,"viewMatrix",A.matrixWorldInverse);const rn=De.map.cameraPosition;rn!==void 0&&rn.setValue(I,Pt.setFromMatrixPosition(A.matrixWorld)),yt.logarithmicDepthBuffer&&De.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&De.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,Oe=!0,Xe=!0)}if(O.isSkinnedMesh){De.setOptional(I,O,"bindMatrix"),De.setOptional(I,O,"bindMatrixInverse");const sn=O.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),De.setValue(I,"boneTexture",sn.boneTexture,L))}O.isBatchedMesh&&(De.setOptional(I,O,"batchingTexture"),De.setValue(I,"batchingTexture",O._matricesTexture,L),De.setOptional(I,O,"batchingIdTexture"),De.setValue(I,"batchingIdTexture",O._indirectTexture,L),De.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&De.setValue(I,"batchingColorTexture",O._colorsTexture,L));const Qe=j.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&ie.update(O,j,Te),(Oe||qt.receiveShadow!==O.receiveShadow)&&(qt.receiveShadow=O.receiveShadow,De.setValue(I,"receiveShadow",O.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Ge.envMap.value=_t,Ge.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&X.environment!==null&&(Ge.envMapIntensity.value=X.environmentIntensity),Oe&&(De.setValue(I,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Zt(Ge,Xe),ut&&ct.fog===!0&&Ot.refreshFogUniforms(Ge,ut),Ot.refreshMaterialUniforms(Ge,ct,z,N,m.state.transmissionRenderTarget[A.id]),Ws.upload(I,be(qt),Ge,L)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Ws.upload(I,be(qt),Ge,L),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&De.setValue(I,"center",O.center),De.setValue(I,"modelViewMatrix",O.modelViewMatrix),De.setValue(I,"normalMatrix",O.normalMatrix),De.setValue(I,"modelMatrix",O.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const sn=ct.uniformsGroups;for(let rn=0,ei=sn.length;rn<ei;rn++){const Re=sn[rn];B.update(Re,Te),B.bind(Re,Te)}}return Te}function Zt(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Kt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,X,j){zt.get(A.texture).__webglTexture=X,zt.get(A.depthTexture).__webglTexture=j;const ct=zt.get(A);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=j===void 0,ct.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){const j=zt.get(A);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};const Me=I.createFramebuffer();this.setRenderTarget=function(A,X=0,j=0){P=A,b=X,E=j;let ct=!0,O=null,ut=!1,bt=!1;if(A){const _t=zt.get(A);if(_t.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),ct=!1;else if(_t.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(_t.__hasExternalTextures)L.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Rt=A.depthTexture;if(_t.__boundDepthTexture!==Rt){if(Rt!==null&&zt.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(bt=!0);const At=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(At[X])?O=At[X][j]:O=At[X],ut=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?O=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(At)?O=At[j]:O=At,T.copy(A.viewport),D.copy(A.scissor),U=A.scissorTest}else T.copy(J).multiplyScalar(z).floor(),D.copy(et).multiplyScalar(z).floor(),U=$;if(j!==0&&(O=Me),wt.bindFramebuffer(I.FRAMEBUFFER,O)&&ct&&wt.drawBuffers(A,O),wt.viewport(T),wt.scissor(D),wt.setScissorTest(U),ut){const _t=zt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,_t.__webglTexture,j)}else if(bt){const _t=zt.get(A.texture),Dt=X;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,j,Dt)}else if(A!==null&&j!==0){const _t=zt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,j)}w=-1},this.readRenderTargetPixels=function(A,X,j,ct,O,ut,bt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),vt){wt.bindFramebuffer(I.FRAMEBUFFER,vt);try{const _t=A.texture,Dt=_t.format,At=_t.type;if(!yt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ct&&j>=0&&j<=A.height-O&&I.readPixels(X,j,ct,O,It.convert(Dt),It.convert(At),ut)}finally{const _t=P!==null?zt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(A,X,j,ct,O,ut,bt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(vt=vt[bt]),vt){const _t=A.texture,Dt=_t.format,At=_t.type;if(!yt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-ct&&j>=0&&j<=A.height-O){wt.bindFramebuffer(I.FRAMEBUFFER,vt);const Rt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(X,j,ct,O,It.convert(Dt),It.convert(At),0);const $t=P!==null?zt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,$t);const le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await xu(I,le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(Rt),I.deleteSync(le),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,j=0){A.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);const ct=Math.pow(2,-j),O=Math.floor(A.image.width*ct),ut=Math.floor(A.image.height*ct),bt=X!==null?X.x:0,vt=X!==null?X.y:0;L.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,bt,vt,O,ut),wt.unbindTexture()};const Ie=I.createFramebuffer(),Ut=I.createFramebuffer();this.copyTextureToTexture=function(A,X,j=null,ct=null,O=0,ut=null){A.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,A=arguments[1],X=arguments[2],ut=arguments[3]||0,j=null),ut===null&&(O!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=O,O=0):ut=0);let bt,vt,_t,Dt,At,Rt,$t,le,ce;const pe=A.isCompressedTexture?A.mipmaps[ut]:A.image;if(j!==null)bt=j.max.x-j.min.x,vt=j.max.y-j.min.y,_t=j.isBox3?j.max.z-j.min.z:1,Dt=j.min.x,At=j.min.y,Rt=j.isBox3?j.min.z:0;else{const Qe=Math.pow(2,-O);bt=Math.floor(pe.width*Qe),vt=Math.floor(pe.height*Qe),A.isDataArrayTexture?_t=pe.depth:A.isData3DTexture?_t=Math.floor(pe.depth*Qe):_t=1,Dt=0,At=0,Rt=0}ct!==null?($t=ct.x,le=ct.y,ce=ct.z):($t=0,le=0,ce=0);const re=It.convert(X.format),qt=It.convert(X.type);let Ae;X.isData3DTexture?(L.setTexture3D(X,0),Ae=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),Ae=I.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);const ve=I.getParameter(I.UNPACK_ROW_LENGTH),Te=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ze=I.getParameter(I.UNPACK_SKIP_PIXELS),Oe=I.getParameter(I.UNPACK_SKIP_ROWS),Xe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,At),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Rt);const De=A.isDataArrayTexture||A.isData3DTexture,Ge=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const Qe=zt.get(A),sn=zt.get(X),rn=zt.get(Qe.__renderTarget),ei=zt.get(sn.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,rn.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Re=0;Re<_t;Re++)De&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,O,Rt+Re),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.get(X).__webglTexture,ut,ce+Re)),I.blitFramebuffer(Dt,At,bt,vt,$t,le,bt,vt,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||zt.has(A)){const Qe=zt.get(A),sn=zt.get(X);wt.bindFramebuffer(I.READ_FRAMEBUFFER,Ie),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ut);for(let rn=0;rn<_t;rn++)De?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qe.__webglTexture,O,Rt+rn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Qe.__webglTexture,O),Ge?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,ut,ce+rn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,ut),O!==0?I.blitFramebuffer(Dt,At,bt,vt,$t,le,bt,vt,I.COLOR_BUFFER_BIT,I.NEAREST):Ge?I.copyTexSubImage3D(Ae,ut,$t,le,ce+rn,Dt,At,bt,vt):I.copyTexSubImage2D(Ae,ut,$t,le,Dt,At,bt,vt);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ge?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ae,ut,$t,le,ce,bt,vt,_t,re,qt,pe.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,ut,$t,le,ce,bt,vt,_t,re,pe.data):I.texSubImage3D(Ae,ut,$t,le,ce,bt,vt,_t,re,qt,pe):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ut,$t,le,bt,vt,re,qt,pe.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ut,$t,le,pe.width,pe.height,re,pe.data):I.texSubImage2D(I.TEXTURE_2D,ut,$t,le,bt,vt,re,qt,pe);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Te),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe),ut===0&&X.generateMipmaps&&I.generateMipmap(Ae),wt.unbindTexture()},this.copyTextureToTexture3D=function(A,X,j=null,ct=null,O=0){return A.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,ct=arguments[1]||null,A=arguments[2],X=arguments[3],O=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,j,ct,O)},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),wt.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,wt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Je._getDrawingBufferColorSpace(t),e.unpackColorSpace=Je._getUnpackColorSpace()}}function li(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function ye(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function We(i,t=!0){return i.wrapS=Zo,i.wrapT=Zo,i.anisotropy=8,t&&(i.colorSpace=$e),i.needsUpdate=!0,i}function es(i,t,e={}){const o=li(i),s=ye(512,512),r=ye(512,512),c=s.getContext("2d"),l=r.getContext("2d");c.fillStyle=t.mortar,c.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const u=e.rows||14,d=512/u,h=e.gap||3.5;for(let a=0;a<u;a++){const f=a*d,g=d-h;let x=-o()*48;for(;x<560;){const p=e.ashlar?58+o()*54:38+o()*64,m=p-h,S=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,M=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,v=t.stones[Math.floor(o()*t.stones.length)],C=.86+o()*.28,b=Math.min(255,Math.max(0,Math.round(v[0]*C))),E=Math.min(255,Math.max(0,Math.round(v[1]*C))),P=Math.min(255,Math.max(0,Math.round(v[2]*C))),w=_=>{const T=x+_,D=f+S+h*.5,U=Math.max(8,g+M),F=e.ashlar?2.5:5.5;c.beginPath(),c.roundRect(T,D,m,U,F),c.fillStyle=`rgb(${b},${E},${P})`,c.fill();const W=c.createLinearGradient(T,D,T,D+U);W.addColorStop(0,"rgba(255,248,236,0.12)"),W.addColorStop(.75,"rgba(0,0,0,0)"),W.addColorStop(1,"rgba(0,0,0,0.22)"),c.fillStyle=W,c.fill();for(let N=0;N<5;N++){const z=T+o()*m,Y=D+o()*U,V=1+o()*3;c.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",c.fillRect(z,Y,V,V)}const H=Math.round(145+o()*90);l.beginPath(),l.roundRect(T,D,m,U,F),l.fillStyle=`rgb(${H},${H},${H})`,l.fill()};w(0),x<0&&w(512),x+m>512&&w(-512),x+=p}}for(let a=0;a<3600;a++){const f=o()*512,g=o()*512,x=.04+o()*.07;c.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,c.fillRect(f,g,1.5,1.5)}return{map:We(new Se(s),!0),bumpMap:We(new Se(r),!1)}}function za(i,t="slate"){const n=li(i),o=ye(512,512),s=ye(512,512),r=o.getContext("2d"),c=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),c.fillStyle="#303030",c.fillRect(0,0,512,512);const l=18,u=512/l;for(let d=0;d<l;d++){const h=d*u;let a=-30+d%2*18;for(;a<542;){const f=34+n()*26,g=u-2,x=66+Math.floor(n()*34),p=Math.floor(n()*10),m=Math.floor(n()*12),S=x+p,M=x+3+Math.floor(p*.5),v=x+m;r.fillStyle=`rgb(${S},${M},${v})`,r.fillRect(a,h,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(a+n()*6,h+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(a,h+g-3,f-2,3);const C=Math.round(130+n()*90);c.fillStyle=`rgb(${C},${C},${C})`,c.fillRect(a,h,f-2,g-2),a+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),c.fillStyle="#404040",c.fillRect(0,0,512,512);const l=16,u=10,d=512/l,h=512/u;for(let a=0;a<u;a++)for(let f=0;f<l;f++){const g=f*d,x=a*h,p=n(),m=Math.round(145+p*38),S=Math.round(86+p*26),M=Math.round(56+p*18),v=r.createLinearGradient(g,x,g+d,x);v.addColorStop(0,`rgb(${m-32},${S-20},${M-14})`),v.addColorStop(.45,`rgb(${m+12},${S+8},${M+5})`),v.addColorStop(1,`rgb(${m-40},${S-26},${M-18})`),r.fillStyle=v,r.fillRect(g,x,d,h-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+h-4,d,4);const C=c.createLinearGradient(g,x,g+d,x);C.addColorStop(0,"#3a3a3a"),C.addColorStop(.5,"#eaeaea"),C.addColorStop(1,"#3a3a3a"),c.fillStyle=C,c.fillRect(g,x,d,h-2)}}return{map:We(new Se(o),!0),bumpMap:We(new Se(s),!1)}}function A1(){const t=li(99123),e=ye(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const c=1+t()*3;n.fillRect(t()*256,t()*256,c,c)}const o=We(new Se(e),!1);return o.repeat.set(90,90),o}function C1(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,c)=>{const{map:l,bumpMap:u}=es(1e3+c*137,r,r.opts);return{map:l,bumpMap:u,createMaterial(d=1,h=1){const a=l.clone(),f=u.clone();return a.repeat.set(d,h),f.repeat.set(d,h),a.needsUpdate=!0,f.needsUpdate=!0,new St({map:a,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=za(3001,"slate"),n=za(3009,"tile"),o=[e,n],s=es(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:A1(),darkTimber:new St({color:4928805,roughness:.88,metalness:.02}),oakDoor:new St({color:3876376,roughness:.85,metalness:.05}),lintelStone:new St({color:10787465,roughness:.9,metalness:.02}),darkGlass:new St({color:1778730,roughness:.25,metalness:.35}),iron:new St({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new St({color:3492666,roughness:.82}),new St({color:6044712,roughness:.82}),new St({color:3819862,roughness:.82})],belfryDark:new St({color:1381394,roughness:.95}),highlightLineMat:new u0({color:15052138,transparent:!0,opacity:.9}),...R1(),...I1(),...D1(),...L1(),...U1(),...F1(),...N1()}}function R1(){const i=li(220194),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let _=0;_<65;_++){const T=i()*t,D=i()*t,U=36+i()*68,F=o.createRadialGradient(T,D,4,T,D,U),W=i()>.45;F.addColorStop(0,W?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),F.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=F,o.fillRect(T-U,D-U,U*2,U*2)}for(let _=0;_<18e3;_++){const T=i()*t,D=i()*t,U=1.2+i()*3.1,F=i();F>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):F<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(T,D,U,U),s.fillRect(T,D,U,U)}const r=We(new Se(e),!0),c=We(new Se(n),!1),l=ye(512,64),u=l.getContext("2d");u.fillStyle="#eee9dd",u.fillRect(0,0,512,64),u.fillStyle="#b9b09e",u.fillRect(0,0,512,5),u.fillRect(0,59,512,5);for(let _=16;_<512;_+=32)u.fillStyle="#6f645d",u.beginPath(),u.arc(_,32,6.5,0,Math.PI*2),u.fill(),u.fillStyle="#dfd8ca",u.beginPath(),u.arc(_,32,2.8,0,Math.PI*2),u.fill(),u.fillStyle="#7e736b",u.beginPath(),u.moveTo(_+16,22),u.lineTo(_+21,32),u.lineTo(_+16,42),u.lineTo(_+11,32),u.closePath(),u.fill();const d=We(new Se(l),!0);d.repeat.set(9,1);const h=ye(256,64),a=h.getContext("2d");a.clearRect(0,0,256,64),a.fillStyle="#efeae0",a.fillRect(0,0,256,36),a.fillStyle="#cfc7b7",a.fillRect(0,32,256,5),a.fillStyle="#efeae0";for(let _=0;_<256;_+=16)a.fillRect(_+2,36,9,19);const f=We(new Se(h),!0);f.repeat.set(16,1);const g=ye(512,384),x=ye(512,384),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#6f472c",p.fillRect(0,0,512,384),m.fillStyle="#707070",m.fillRect(0,0,512,384);const S=32,M=512/S;for(let _=0;_<S;_++){const T=_*M,D=.88+i()*.24,U=Math.min(255,Math.round(126*D)),F=Math.min(255,Math.round(82*D)),W=Math.min(255,Math.round(52*D));p.fillStyle=`rgb(${U},${F},${W})`,p.fillRect(T+1,0,M-2.5,384),p.fillStyle="rgba(28, 16, 8, 0.55)",p.fillRect(T+M-2,0,2,384),m.fillStyle="#c8c8c8",m.fillRect(T+1,0,M-2.5,384),m.fillStyle="#242424",m.fillRect(T+M-2,0,2,384)}p.fillStyle="#26170d",p.fillRect(253,0,6,384);const v=p.createLinearGradient(0,310,0,384);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(20,14,10,0.38)"),p.fillStyle=v,p.fillRect(0,310,512,74),p.fillStyle="#737679";for(const _ of[76,300])p.fillRect(0,_,130,12),p.fillRect(382,_,130,12),p.fillStyle="#404244",p.fillRect(0,_+10,130,3),p.fillRect(382,_+10,130,3),p.fillStyle="#737679";const C=new Se(g);C.colorSpace=$e,C.anisotropy=8;const b=new Se(x),E=ye(256,160),P=E.getContext("2d");P.clearRect(0,0,256,160),P.fillStyle="#9b9a94",P.beginPath(),P.moveTo(18,160),P.lineTo(14,108),P.quadraticCurveTo(40,74,82,82),P.quadraticCurveTo(118,52,162,66),P.quadraticCurveTo(212,58,224,106),P.quadraticCurveTo(240,132,236,160),P.closePath(),P.fill();for(let _=0;_<900;_++){const T=20+i()*210,D=65+i()*94;P.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",P.fillRect(T,D,2.5,2.5)}const w=new Se(E);return w.colorSpace=$e,{c01Stucco:{map:r,bumpMap:c},c01FriezeMat:new St({map:d,roughness:.88,metalness:0}),c01DentilMat:new St({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new St({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new St({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new St({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new St({map:C,bumpMap:b,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new St({map:w,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:P1()}}function P1(){const i=ye(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new Se(i);return e.colorSpace=$e,new St({map:e,roughness:.55,metalness:.05})}function I1(){const i=li(2101894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let c=0;for(;c<t;){const V=18+Math.floor(i()*19),J=2.6+i()*1.4;let et=-i()*44;for(;et<t+44;){const $=22+i()*54,k=(i()-.5)*4.5,st=(i()-.5)*2.5,tt=r[Math.floor(i()*r.length)],at=.88+i()*.22,gt=Math.min(255,Math.max(0,Math.round(tt[0]*at))),Pt=Math.min(255,Math.max(0,Math.round(tt[1]*at))),Mt=Math.min(255,Math.max(0,Math.round(tt[2]*at))),Et=Math.round(148+i()*92),dt=Z=>{const I=et+Z+J*.5,ht=c+st+J*.5,rt=Math.max(10,$-J),yt=Math.max(10,V-J+k),wt=2.5+i()*3.5;o.beginPath(),o.roundRect(I,ht,rt,yt,wt),o.fillStyle=`rgb(${gt},${Pt},${Mt})`,o.fill();const Ht=o.createLinearGradient(I,ht,I,ht+yt);Ht.addColorStop(0,"rgba(255,252,242,0.14)"),Ht.addColorStop(.68,"rgba(0,0,0,0)"),Ht.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=Ht,o.fill(),s.beginPath(),s.roundRect(I,ht,rt,yt,wt),s.fillStyle=`rgb(${Et},${Et},${Et})`,s.fill()};dt(0),et<0&&dt(t),et+$>t&&dt(-t),et+=$}c+=V}for(let V=0;V<4200;V++){const J=i()*t,et=i()*t,$=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${$})`:`rgba(26,26,24,${$})`,o.fillRect(J,et,1.6,1.6)}const l=We(new Se(e),!0),u=We(new Se(n),!1),d=ye(512,512),h=ye(512,512),a=d.getContext("2d"),f=h.getContext("2d");a.fillStyle="#363f47",a.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,p=512/g,m=512/x;for(let V=0;V<x;V++)for(let J=0;J<g;J++){const et=J*p,$=V*m,k=.88+i()*.24,st=Math.round(62*k),tt=Math.round(72*k),at=Math.round(80*k),gt=a.createLinearGradient(et,$,et+p,$);gt.addColorStop(0,`rgb(${st-14},${tt-15},${at-16})`),gt.addColorStop(.5,`rgb(${st+12},${tt+14},${at+16})`),gt.addColorStop(1,`rgb(${st-16},${tt-17},${at-18})`),a.fillStyle=gt,a.fillRect(et,$,p,m-1.5),a.fillStyle="rgba(12,16,20,0.48)",a.fillRect(et,$+m-3,p,3);const Pt=f.createLinearGradient(et,$,et+p,$);Pt.addColorStop(0,"#363636"),Pt.addColorStop(.5,"#e8e8e8"),Pt.addColorStop(1,"#363636"),f.fillStyle=Pt,f.fillRect(et,$,p,m-2)}const S=We(new Se(d),!0),M=We(new Se(h),!1),v=ye(256,256),C=ye(256,256),b=v.getContext("2d"),E=C.getContext("2d");b.fillStyle="#703d24",b.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const P=28,w=256/P;for(let V=0;V<P;V++){const J=V*w,et=.9+i()*.2;b.fillStyle=`rgb(${Math.round(145*et)},${Math.round(82*et)},${Math.round(52*et)})`,b.fillRect(0,J+1,256,w-2.2),b.fillStyle="rgba(32,14,8,0.55)",b.fillRect(0,J+w-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,J+1,256,w-2.2)}const _=new Se(v);_.colorSpace=$e;const T=new Se(C),D=ye(256,128),U=D.getContext("2d");U.fillStyle="#788e71",U.fillRect(0,0,256,128);for(let V=0;V<20;V++){const J=V*6.4,et=.92+i()*.16;U.fillStyle=`rgb(${Math.round(142*et)},${Math.round(166*et)},${Math.round(134*et)})`,U.fillRect(0,J+.8,256,4.4),U.fillStyle="rgba(42,56,38,0.45)",U.fillRect(0,J+5.2,256,1.2)}U.fillStyle="#5c6b56",U.fillRect(52,0,5,128),U.fillRect(199,0,5,128);const F=new Se(D);F.colorSpace=$e;const W=ye(256,256),H=W.getContext("2d");H.fillStyle="#c97324",H.fillRect(0,0,256,256);const N=12,z=256/N;for(let V=0;V<N;V++){const J=.9+i()*.2;H.fillStyle=`rgb(${Math.min(255,Math.round(201*J))},${Math.min(255,Math.round(115*J))},${Math.min(255,Math.round(36*J))})`,H.fillRect(V*z+1,0,z-2.2,256),H.fillStyle="rgba(72, 34, 10, 0.42)",H.fillRect(V*z+z-2.2,0,2.2,256)}const Y=new Se(W);return Y.colorSpace=$e,{c14Stone:{map:l,bumpMap:u},c14DarkRoof:{map:S,bumpMap:M},c14CutStone:new St({color:11249046,roughness:.87,metalness:.02}),c14WarmSlats:new St({map:_,bumpMap:T,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new St({map:F,roughness:.84,metalness:0}),c14SteelFlue:new St({color:14476266,metalness:.85,roughness:.22}),c14BlueBeam:new St({color:6782144,roughness:.72,metalness:.04}),c14BlueUnderside:new St({color:9017796,roughness:.86,metalness:.01}),c14HoneyWood:new St({map:Y,roughness:.68,metalness:.04}),c14TimberLintel:new St({color:8147762,roughness:.86,metalness:.02}),c14SkylightGlass:new St({color:7308700,roughness:.16,metalness:.55}),c14CypressGreen:new St({color:3496232,roughness:.88,metalness:0}),c14FlowerMix:new St({color:13383730,roughness:.82,metalness:0}),c14FlowerViolet:new St({color:9063308,roughness:.82,metalness:0}),c14DoghouseBlue:new St({color:2779573,roughness:.7,metalness:.04})}}function D1(){const i=li(1101894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let H=0;H<60;H++){const N=i()*t,z=i()*t,Y=42+i()*78,V=o.createRadialGradient(N,z,4,N,z,Y),J=i()>.45;V.addColorStop(0,J?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),V.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=V,o.fillRect(N-Y,z-Y,Y*2,Y*2)}for(let H=0;H<6e3;H++){const N=i()*t,z=i()*t,Y=1+i()*1.8,V=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${V})`:`rgba(176, 144, 96, ${V})`,o.fillRect(N,z,Y,Y);const J=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${J},${J},${J})`,s.fillRect(N,z,Y,Y)}const r=We(new Se(e),!0),c=We(new Se(n),!1),l=512,u=ye(l,l),d=ye(l,l),h=u.getContext("2d"),a=d.getContext("2d");h.fillStyle="#9f8f74",h.fillRect(0,0,l,l),a.fillStyle="#3c3c3c",a.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const H=17+Math.floor(i()*19),N=2.4+i()*1.4;let z=-i()*44;for(;z<l+44;){const Y=20+i()*52,V=(i()-.5)*4.2,J=(i()-.5)*2.4,et=f[Math.floor(i()*f.length)],$=.88+i()*.22,k=Math.min(255,Math.max(0,Math.round(et[0]*$))),st=Math.min(255,Math.max(0,Math.round(et[1]*$))),tt=Math.min(255,Math.max(0,Math.round(et[2]*$))),at=Math.round(145+i()*95),gt=Pt=>{const Mt=z+Pt+N*.5,Et=g+J+N*.5,dt=Math.max(10,Y-N),Z=Math.max(10,H-N+V),I=2.2+i()*3.2;h.beginPath(),h.roundRect(Mt,Et,dt,Z,I),h.fillStyle=`rgb(${k},${st},${tt})`,h.fill();const ht=h.createLinearGradient(Mt,Et,Mt,Et+Z);ht.addColorStop(0,"rgba(255,248,228,0.16)"),ht.addColorStop(.68,"rgba(0,0,0,0)"),ht.addColorStop(1,"rgba(38,28,16,0.24)"),h.fillStyle=ht,h.fill(),a.beginPath(),a.roundRect(Mt,Et,dt,Z,I),a.fillStyle=`rgb(${at},${at},${at})`,a.fill()};gt(0),z<0&&gt(l),z+Y>l&&gt(-l),z+=Y}g+=H}for(let H=0;H<4200;H++){const N=i()*l,z=i()*l,Y=.04+i()*.07;h.fillStyle=i()>.5?`rgba(255,248,228,${Y})`:`rgba(42,32,18,${Y})`,h.fillRect(N,z,1.6,1.6)}const x=We(new Se(u),!0),p=We(new Se(d),!1),m=ye(512,64),S=m.getContext("2d");S.fillStyle="#f1eee6",S.fillRect(0,0,512,64),S.fillStyle="#cbc5b8",S.fillRect(0,0,512,5),S.fillRect(0,59,512,5);for(let H=0;H<512;H+=32)S.fillStyle="#d5cfc2",S.beginPath(),S.moveTo(H+16,14),S.lineTo(H+28,32),S.lineTo(H+16,50),S.lineTo(H+4,32),S.closePath(),S.fill(),S.fillStyle="#f1eee6",S.beginPath(),S.arc(H+16,32,5,0,Math.PI*2),S.fill();const M=We(new Se(m),!0);M.repeat.set(10,1);const v=ye(256,64),C=v.getContext("2d");C.clearRect(0,0,256,64),C.fillStyle="#f1eee6",C.fillRect(0,0,256,30),C.fillStyle="#cbc5b8",C.fillRect(0,26,256,4);for(let H=0;H<256;H+=14)C.fillStyle="#f1eee6",C.fillRect(H+2,30,8,24),C.fillStyle="#b9b2a4",C.fillRect(H+2,52,8,4);const b=We(new Se(v),!0);b.repeat.set(20,1);const E=ye(512,384),P=E.getContext("2d"),w=P.createLinearGradient(0,0,0,384);w.addColorStop(0,"#475662"),w.addColorStop(.28,"#627380"),w.addColorStop(.65,"#8495a1"),w.addColorStop(1,"#7a8b96"),P.fillStyle=w,P.fillRect(0,0,512,384);const _=P.createLinearGradient(0,0,88,0);_.addColorStop(0,"#8c9da9"),_.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=_,P.fillRect(0,0,88,384);const T=P.createLinearGradient(512,0,424,0);T.addColorStop(0,"#8c9da9"),T.addColorStop(1,"rgba(71, 86, 98, 0)"),P.fillStyle=T,P.fillRect(424,0,88,384),P.fillStyle="rgba(22, 30, 36, 0.35)",P.fillRect(72,118,368,266);for(const H of[104,294]){P.fillStyle="#2a1d15",P.fillRect(H,128,114,256),P.fillStyle="#172028",P.fillRect(H+12,146,41,148),P.fillRect(H+61,146,41,148);const N=P.createLinearGradient(H+12,146,H+53,294);N.addColorStop(0,"rgba(160,185,205,0.16)"),N.addColorStop(.5,"rgba(255,255,255,0.03)"),N.addColorStop(1,"rgba(10,16,22,0)"),P.fillStyle=N,P.fillRect(H+12,146,41,148),P.fillRect(H+61,146,41,148),P.fillStyle="#2a1d15",P.fillRect(H+12,222,90,6),P.fillStyle="#221710",P.fillRect(H+14,308,86,62)}P.fillStyle="#53626d",P.fillRect(218,118,76,266);const D=new Se(E);D.colorSpace=$e,D.anisotropy=8;const U=ye(128,64),F=U.getContext("2d");F.fillStyle="#e2d7c2",F.fillRect(0,0,128,64),F.strokeStyle="#9c9282",F.lineWidth=4,F.strokeRect(3,3,122,58),F.fillStyle="#2c241d",F.font="bold 38px Georgia, serif",F.textAlign="center",F.textBaseline="middle",F.fillText("11A",64,34);const W=new Se(U);return W.colorSpace=$e,{c12OchrePlaster:{map:r,bumpMap:c},c12WarmStone:{map:x,bumpMap:p},c12WhiteTrim:new St({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new St({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new St({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new St({map:M,roughness:.84,metalness:.01}),c12DentilMat:new St({map:b,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new St({map:D,roughness:.78,metalness:.04}),c12Plaque11A:new St({map:W,roughness:.65,metalness:.02}),c12GutterMetal:new St({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new St({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new St({color:11314326,roughness:.88,metalness:.02})}}function L1(){const i=li(401894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let F=0;F<55;F++){const W=i()*t,H=i()*t,N=44+i()*82,z=o.createRadialGradient(W,H,4,W,H,N),Y=i()>.45;z.addColorStop(0,Y?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),z.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=z,o.fillRect(W-N,H-N,N*2,N*2)}for(let F=0;F<4500;F++){const W=i()*t,H=i()*t,N=1+i()*1.6,z=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${z})`:`rgba(196,188,172,${z})`,o.fillRect(W,H,N,N);const Y=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${Y},${Y},${Y})`,s.fillRect(W,H,N,N)}const r=We(new Se(e),!0),c=We(new Se(n),!1),l=ye(t,t),u=ye(t,t),d=l.getContext("2d"),h=u.getContext("2d");d.fillStyle="#b77c69",d.fillRect(0,0,t,t),h.fillStyle="#808080",h.fillRect(0,0,t,t);for(let F=0;F<70;F++){const W=i()*t,H=i()*t,N=32+i()*64,z=d.createRadialGradient(W,H,4,W,H,N),Y=i()>.45;z.addColorStop(0,Y?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),z.addColorStop(1,"rgba(183, 124, 105, 0)"),d.fillStyle=z,d.fillRect(W-N,H-N,N*2,N*2)}for(let F=0;F<14e3;F++){const W=i()*t,H=i()*t,N=1.2+i()*2.8,z=i();z>.62?(d.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,h.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):z<.35?(d.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,h.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(d.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,h.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),d.fillRect(W,H,N,N),h.fillRect(W,H,N,N)}const a=We(new Se(l),!0),f=We(new Se(u),!1),g=ye(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const p=26,m=256/p;for(let F=0;F<p;F++){const W=F*m,H=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*H)},${Math.round(115*H)},${Math.round(88*H)})`,x.fillRect(0,W+1,256,m-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,W+m-1.6,256,1.6)}const S=new Se(g);S.colorSpace=$e;const M=ye(256,384),v=M.getContext("2d");v.fillStyle="#cfc8bc",v.fillRect(0,0,256,384);const C=8,b=256/C;for(let F=0;F<C;F++){const W=.95+i()*.1;v.fillStyle=`rgb(${Math.round(207*W)},${Math.round(200*W)},${Math.round(188*W)})`,v.fillRect(F*b+1,0,b-2,384),v.fillStyle="rgba(85, 78, 68, 0.35)",v.fillRect(F*b+b-2,0,2,384)}v.fillStyle="rgba(55, 48, 40, 0.55)",v.fillRect(126,0,4,384),v.fillStyle="#33302d",v.fillRect(108,188,10,32),v.fillRect(138,188,10,32);const E=new Se(M);E.colorSpace=$e;const P=ye(256,128),w=P.getContext("2d");w.fillStyle="#efe6d4",w.fillRect(0,0,256,128),w.strokeStyle="#8a5f42",w.lineWidth=10,w.strokeRect(5,5,246,118),w.strokeStyle="#b98f6d",w.lineWidth=3,w.strokeRect(14,14,228,100),w.fillStyle="#5b3a24",w.font="italic bold 36px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("Casa",128,46),w.font="italic bold 42px Georgia, serif",w.fillText("Tomás",128,86);const _=new Se(P);_.colorSpace=$e;const T=ye(96,64),D=T.getContext("2d");D.fillStyle="#2d2a26",D.fillRect(0,0,96,64),D.strokeStyle="#dfd8ca",D.lineWidth=4,D.strokeRect(4,4,88,56),D.fillStyle="#f5f0e6",D.font="bold 40px Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("4",48,34);const U=new Se(T);return U.colorSpace=$e,{c15IvoryStucco:{map:r,bumpMap:c},c15SalmonPlinth:{map:a,bumpMap:f},c15EaveSoffit:new St({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new St({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new St({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new St({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new St({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new St({map:S,roughness:.82,metalness:.02}),c15PaleDoor:new St({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new St({map:_,roughness:.52,metalness:.04}),c15NumberPlaque:new St({map:U,roughness:.6,metalness:.08}),c15Foliage:new St({color:4548918,roughness:.88,metalness:0}),c15PotClay:new St({color:11556924,roughness:.85,metalness:.01})}}function U1(){const i=li(701894),t=512,e=ye(t,t),n=ye(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let c=0;for(;c<t;){const I=18+Math.floor(i()*18),ht=2.5+i()*1.4;let rt=-i()*42;for(;rt<t+42;){const yt=22+i()*50,wt=(i()-.5)*4,Ht=(i()-.5)*2.2,zt=r[Math.floor(i()*r.length)],L=.88+i()*.22,R=Math.min(255,Math.max(0,Math.round(zt[0]*L))),it=Math.min(255,Math.max(0,Math.round(zt[1]*L))),pt=Math.min(255,Math.max(0,Math.round(zt[2]*L))),xt=Math.round(145+i()*92),ft=Xt=>{const Ot=rt+Xt+ht*.5,Bt=c+Ht+ht*.5,se=Math.max(10,yt-ht),Tt=Math.max(10,I-ht+wt),Vt=2.5+i()*3.2;o.beginPath(),o.roundRect(Ot,Bt,se,Tt,Vt),o.fillStyle=`rgb(${R},${it},${pt})`,o.fill();const kt=o.createLinearGradient(Ot,Bt,Ot,Bt+Tt);kt.addColorStop(0,"rgba(255,252,240,0.14)"),kt.addColorStop(.68,"rgba(0,0,0,0)"),kt.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=kt,o.fill(),s.beginPath(),s.roundRect(Ot,Bt,se,Tt,Vt),s.fillStyle=`rgb(${xt},${xt},${xt})`,s.fill()};ft(0),rt<0&&ft(t),rt+yt>t&&ft(-t),rt+=yt}c+=I}for(let I=0;I<4e3;I++){const ht=i()*t,rt=i()*t,yt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${yt})`:`rgba(26,24,20,${yt})`,o.fillRect(ht,rt,1.6,1.6)}const l=We(new Se(e),!0),u=We(new Se(n),!1),d=ye(512,512),h=ye(512,512),a=d.getContext("2d"),f=h.getContext("2d");a.fillStyle="#5e6a73",a.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let I=0;I<60;I++){const ht=i()*512,rt=i()*512,yt=36+i()*72,wt=a.createRadialGradient(ht,rt,4,ht,rt,yt);wt.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),wt.addColorStop(1,"rgba(94, 106, 115, 0)"),a.fillStyle=wt,a.fillRect(ht-yt,rt-yt,yt*2,yt*2)}for(let I=0;I<8e3;I++){const ht=i()*512,rt=i()*512,yt=1+i()*2.2;a.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",a.fillRect(ht,rt,yt,yt);const wt=i()>.5?145:108;f.fillStyle=`rgb(${wt},${wt},${wt})`,f.fillRect(ht,rt,yt,yt)}const g=We(new Se(d),!0),x=We(new Se(h),!1),p=ye(512,512),m=ye(512,512),S=p.getContext("2d"),M=m.getContext("2d");S.fillStyle="#d79944",S.fillRect(0,0,512,512),M.fillStyle="#808080",M.fillRect(0,0,512,512);for(let I=0;I<65;I++){const ht=i()*512,rt=i()*512,yt=40+i()*80,wt=S.createRadialGradient(ht,rt,4,ht,rt,yt);wt.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),wt.addColorStop(1,"rgba(215, 153, 68, 0)"),S.fillStyle=wt,S.fillRect(ht-yt,rt-yt,yt*2,yt*2)}for(let I=0;I<6e3;I++){const ht=i()*512,rt=i()*512;S.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",S.fillRect(ht,rt,1.6,1.6);const yt=i()>.5?140:112;M.fillStyle=`rgb(${yt},${yt},${yt})`,M.fillRect(ht,rt,1.6,1.6)}const v=We(new Se(p),!0),C=We(new Se(m),!1),b=ye(512,512),E=ye(512,512),P=b.getContext("2d"),w=E.getContext("2d");P.fillStyle="#9e8874",P.fillRect(0,0,512,512),w.fillStyle="#404040",w.fillRect(0,0,512,512);const _=22,T=12,D=512/_,U=512/T;for(let I=0;I<T;I++)for(let ht=0;ht<_;ht++){const rt=ht*D,yt=I*U,wt=.88+i()*.24,Ht=Math.min(255,Math.round(158*wt)),zt=Math.min(255,Math.round(136*wt)),L=Math.min(255,Math.round(116*wt)),R=P.createLinearGradient(rt,yt,rt+D,yt);R.addColorStop(0,`rgb(${Ht-28},${zt-24},${L-22})`),R.addColorStop(.5,`rgb(${Math.min(255,Ht+18)},${Math.min(255,zt+16)},${Math.min(255,L+14)})`),R.addColorStop(1,`rgb(${Ht-32},${zt-28},${L-25})`),P.fillStyle=R,P.fillRect(rt,yt,D,U-1.8),P.fillStyle="rgba(42,32,22,0.52)",P.fillRect(rt,yt+U-3.2,D,3.2);const it=w.createLinearGradient(rt,yt,rt+D,yt);it.addColorStop(0,"#2e2e2e"),it.addColorStop(.5,"#f0f0f0"),it.addColorStop(1,"#2e2e2e"),w.fillStyle=it,w.fillRect(rt,yt,D,U-2.2)}const F=We(new Se(b),!0),W=We(new Se(E),!1),H=ye(256,64),N=H.getContext("2d");N.fillStyle="#33261e",N.fillRect(0,0,256,64),N.fillStyle="#8d4124",N.fillRect(8,8,240,48),N.strokeStyle="#c97848",N.lineWidth=3,N.strokeRect(14,14,228,36);const z=new Se(H);z.colorSpace=$e;const Y=ye(256,256),V=Y.getContext("2d");V.fillStyle="#8b7b69",V.fillRect(0,0,256,256);const J=12,et=256/J;for(let I=0;I<J;I++){const ht=.85+i()*.28;V.fillStyle=`rgb(${Math.round(138*ht)},${Math.round(122*ht)},${Math.round(104*ht)})`,V.fillRect(I*et+1,0,et-2.2,256),V.fillStyle="rgba(38,30,22,0.58)",V.fillRect(I*et+et-2.2,0,2.2,256)}V.fillStyle="rgba(26,20,16,0.72)",V.fillRect(126,0,4,256),V.fillStyle="#6f6152",V.fillRect(0,48,256,16),V.fillRect(0,196,256,16);const $=new Se(Y);$.colorSpace=$e;const k=ye(512,512),st=ye(512,512),tt=k.getContext("2d"),at=st.getContext("2d");tt.clearRect(0,0,512,512),at.fillStyle="#404040",at.fillRect(0,0,512,512);const gt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let I=0;I<2400;I++){const ht=i(),rt=i(),yt=(ht-.52)/(.48-(1-rt)*.14+Math.sin(rt*9)*.05),wt=rt<.08+Math.sin(ht*14)*.04;if(Math.abs(yt)>1&&i()>.15||wt&&i()>.25||ht<.24&&rt<.35&&i()>.35)continue;const Ht=ht*512,zt=rt*512,L=7+i()*14,R=gt[Math.floor(i()*gt.length)];tt.save(),tt.translate(Ht,zt),tt.rotate(i()*Math.PI*2),tt.fillStyle=R,tt.beginPath(),tt.moveTo(0,-L),tt.bezierCurveTo(L*.9,-L*.4,L*.85,L*.7,0,L*.9),tt.bezierCurveTo(-L*.85,L*.7,-L*.9,-L*.4,0,-L),tt.fill(),tt.restore();const it=135+Math.floor(i()*110);at.fillStyle=`rgb(${it},${it},${it})`,at.beginPath(),at.arc(Ht,zt,L*.7,0,Math.PI*2),at.fill()}const Pt=new Se(k);Pt.colorSpace=$e,Pt.anisotropy=8;const Mt=new Se(st),Et=ye(256,144),dt=Et.getContext("2d");dt.fillStyle="#8b5d3b",dt.fillRect(0,0,256,144),dt.strokeStyle="#52341e",dt.lineWidth=10,dt.strokeRect(5,5,246,134),dt.strokeStyle="#c89e72",dt.lineWidth=3,dt.strokeRect(16,16,224,112),dt.fillStyle="#efe4ce",dt.font="italic bold 30px Georgia, serif",dt.textAlign="center",dt.textBaseline="middle",dt.fillText("Casa Rural",128,54),dt.font="bold 26px Georgia, serif",dt.fillText("C/ Única, 7",128,96);const Z=new Se(Et);return Z.colorSpace=$e,{c02Stone:{map:l,bumpMap:u},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:v,bumpMap:C},c02TileRoof:{map:F,bumpMap:W},c02GalleryCream:new St({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new St({map:z,roughness:.72,metalness:.04}),c02BarnDoor:new St({map:$,roughness:.9,metalness:.01}),c02IvyMat:new St({map:Pt,bumpMap:Mt,bumpScale:.08,alphaTest:.25,transparent:!1,side:on,roughness:.86,metalness:0}),c02IvyClusterMat:new St({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new St({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new St({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new St({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new St({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new St({map:Z,roughness:.76,metalness:.02}),c02DarkWood:new St({color:4139292,roughness:.78,metalness:.04})}}function F1(){const i=li(130016),t=es(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=ye(e,e),o=ye(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let _=0;_<65;_++){const T=i()*e,D=i()*e,U=40+i()*95,F=i()>.45,W=s.createRadialGradient(T,D,4,T,D,U);W.addColorStop(0,F?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),W.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=W,s.fillRect(T-U,D-U,U*2,U*2)}for(let _=0;_<2400;_++){const T=i()*e,D=i()*e,U=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${U})`:`rgba(110,102,88,${U})`,s.fillRect(T,D,2,2);const F=Math.round(118+i()*20);r.fillStyle=`rgb(${F},${F},${F})`,r.fillRect(T,D,2,2)}const c={map:We(new Se(n),!0),bumpMap:We(new Se(o),!1)},l=es(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),u=ye(e,e),d=ye(e,e),h=u.getContext("2d"),a=d.getContext("2d");h.fillStyle="#9c9890",h.fillRect(0,0,e,e),a.fillStyle="#808080",a.fillRect(0,0,e,e);for(let _=0;_<80;_++){const T=i()*e,D=i()*e,U=35+i()*90,F=h.createRadialGradient(T,D,4,T,D,U),W=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";F.addColorStop(0,W),F.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=F,h.fillRect(T-U,D-U,U*2,U*2)}for(let _=0;_<48;_++){const T=i()*e,D=2+i()*8,U=120+i()*340,F=i()*(e-U*.4),W=h.createLinearGradient(T,F,T,F+U);W.addColorStop(0,"rgba(72,68,62,0.14)"),W.addColorStop(.65,"rgba(72,68,62,0.06)"),W.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=W,h.fillRect(T,F,D,U)}for(let _=0;_<2800;_++){const T=i()*e,D=i()*e,U=.04+i()*.06;h.fillStyle=i()>.5?`rgba(220,216,206,${U})`:`rgba(60,58,52,${U})`,h.fillRect(T,D,2,2);const F=Math.round(110+i()*40);a.fillStyle=`rgb(${F},${F},${F})`,a.fillRect(T,D,2,2)}const f={map:We(new Se(u),!0),bumpMap:We(new Se(d),!1)},g=ye(e,e),x=ye(e,e),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#4f463d",p.fillRect(0,0,e,e),m.fillStyle="#3c3c3c",m.fillRect(0,0,e,e);const S=16,M=12,v=e/S,C=e/M;for(let _=0;_<M;_++)for(let T=0;T<S;T++){const D=T*v,U=_*C,F=i(),W=Math.round(114+F*34),H=Math.round(92+F*26),N=Math.round(78+F*22),z=p.createLinearGradient(D,U,D+v,U);z.addColorStop(0,`rgb(${W-24},${H-20},${N-16})`),z.addColorStop(.45,`rgb(${W+10},${H+8},${N+6})`),z.addColorStop(1,`rgb(${W-26},${H-22},${N-18})`),p.fillStyle=z,p.fillRect(D,U,v-1,C-2),i()>.82&&(p.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,p.fillRect(D+2,U+2,v*.55,C*.55)),p.fillStyle="rgba(20,16,14,0.42)",p.fillRect(D,U+C-3,v,3);const Y=m.createLinearGradient(D,U,D+v,U);Y.addColorStop(0,"#505050"),Y.addColorStop(.5,"#d8d8d8"),Y.addColorStop(1,"#484848"),m.fillStyle=Y,m.fillRect(D,U,v,C-2)}const b={map:We(new Se(g),!0),bumpMap:We(new Se(x),!1)},E=ye(256,256),P=E.getContext("2d");P.fillStyle="#9a6f50",P.fillRect(0,0,256,256);for(let _=0;_<256;_+=8){const T=.92+i()*.14;P.fillStyle=`rgb(${Math.round(154*T)},${Math.round(111*T)},${Math.round(80*T)})`,P.fillRect(0,_,256,6),P.fillStyle="rgba(42, 26, 18, 0.52)",P.fillRect(0,_+6,256,2)}const w=We(new Se(E),!0);return{c13Limestone:t,c13SidePlaster:c,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:b,c13RolledShutter:new St({map:w,roughness:.84,metalness:.02}),c13CutStone:new St({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new St({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new St({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new St({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new St({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new St({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new St({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new St({color:14210510,roughness:.75,metalness:.08})}}function N1(){const i=li(600009),t=es(601,{mortar:"#a9a296",stones:[[172,167,156],[156,152,144],[184,173,154],[140,141,138],[194,185,168]]},{rows:17,gap:3,ashlar:!1}),e=ye(256,384),n=e.getContext("2d");n.fillStyle="#7e5336",n.fillRect(0,0,256,384);const o=10,s=256/o;for(let g=0;g<o;g++){const x=.9+i()*.18;n.fillStyle=`rgb(${Math.round(126*x)},${Math.round(83*x)},${Math.round(54*x)})`,n.fillRect(g*s+1,0,s-2,384);for(let p=0;p<6;p++){const m=g*s+2+i()*(s-4);n.fillStyle=i()>.5?"rgba(255,224,190,0.06)":"rgba(30,18,10,0.12)",n.fillRect(m,0,1.5,384)}n.fillStyle="rgba(34, 20, 12, 0.45)",n.fillRect(g*s+s-2,0,2,384)}n.fillStyle="rgba(24, 14, 8, 0.65)",n.fillRect(126,0,4,384),n.fillStyle="rgba(32, 18, 10, 0.22)",n.fillRect(0,56,256,4),n.fillRect(0,322,256,4);const r=new Se(e);r.colorSpace=$e,r.anisotropy=8;const c=ye(256,256),l=c.getContext("2d");l.fillStyle="#67b34e",l.fillRect(0,0,256,256),l.strokeStyle="#f4f8f2",l.lineWidth=10,l.strokeRect(14,14,228,228),l.fillStyle="#ffffff",l.font='bold 116px "Instrument Sans", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("CR",128,114),l.font='bold 26px "Instrument Sans", Arial, sans-serif',l.fillText("CASA RURAL",128,186);const u=new Se(c);u.colorSpace=$e,u.anisotropy=8;const d=ye(384,180),h=d.getContext("2d");h.fillStyle="#e5dfd0",h.fillRect(0,0,384,180);for(let g=0;g<650;g++){const x=i()*384,p=i()*180,m=.03+i()*.06;h.fillStyle=i()>.5?`rgba(255,252,244,${m})`:`rgba(128,120,104,${m})`,h.fillRect(x,p,2,2)}h.strokeStyle="rgba(138,130,114,0.45)",h.lineWidth=8,h.strokeRect(6,6,372,168),h.fillStyle="rgba(118,110,98,0.34)",h.fillRect(68,56,248,8),h.fillRect(92,84,200,6),h.fillRect(116,110,152,6);const a=new Se(d);a.colorSpace=$e;const f=za(609,"slate");return{c06RubbleStone:t,c06RoofSlate:f,c06WoodShutter:new St({map:r,roughness:.82,metalness:.02}),c06CRPlaque:new St({map:u,roughness:.42,metalness:.08}),c06WallPlaque:new St({map:a,roughness:.85,metalness:.02}),c06CutStone:new St({color:13222580,roughness:.86,metalness:.02}),c06BenchTop:new St({color:12762288,roughness:.88,metalness:.02}),c06DoorWood:new St({color:7227181,roughness:.82,metalness:.02}),c06Kickplate:new St({color:2435116,roughness:.42,metalness:.55}),c06WhiteBox:new St({color:15460318,roughness:.72,metalness:.04}),c06RailTop:new St({color:12101773,roughness:.5,metalness:.45})}}function O1(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=ye(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const c=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let u=0,d=0,h=i.naturalWidth,a=i.naturalHeight;c>l?(h=i.naturalHeight*l,u=(i.naturalWidth-h)*.5):(a=i.naturalWidth/l,d=(i.naturalHeight-a)*.5),r.drawImage(i,u,d,h,a,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new Se(s);return g.colorSpace=$e,g.anisotropy=8,g.needsUpdate=!0,new St({map:g,roughness:.88,metalness:.02})}function $n(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new St({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function z1(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function Ml(i){const t=z1(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:c}=i;for(let a=0;a<t.length;a++)e[a]=n+t[a]*o-c;const{minX:l,maxX:u,minZ:d,maxZ:h}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:u,minZ:d,maxZ:h,width:u-l,depth:h-d,minY:i.minY,maxY:i.maxY,originY:c,heights:e,sample(a,f){const g=(a-l)/(u-l)*(s-1),x=(f-d)/(h-d)*(r-1),p=Math.max(0,Math.min(s-1.0001,g)),m=Math.max(0,Math.min(r-1.0001,x)),S=Math.floor(p),M=Math.floor(m),v=Math.min(s-1,S+1),C=Math.min(r-1,M+1),b=p-S,E=m-M,P=e[M*s+S],w=e[M*s+v],_=e[C*s+S],T=e[C*s+v],D=P+(w-P)*b,U=_+(T-_)*b;return D+(U-D)*E}}}function Sl(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=$e,o.anisotropy=8,e(o)},void 0,n)})}function yl(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function B1(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(b=>b.json()),fetch("./data/elev_outer.json").then(b=>b.json())]),o=Ml(e),s=Ml(n),r=new Nd,[c,l]=await Promise.all([Sl(r,"./data/ortho_inner.jpg"),Sl(r,"./data/ortho_outer.jpg")]),u=o.width*.5,d=o.depth*.5,h=Math.min(u,d)-35,a=Math.min(u,d);function f(b,E){const P=Math.max(Math.abs(b),Math.abs(E));if(P<=h)return o.sample(b,E);if(P>=a)return s.sample(b,E);const w=yl(h,a,P),_=o.sample(b,E),T=s.sample(b,E);return _+(T-_)*w}const g=new Ln(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let b=0;b<x.count;b++){const E=x.getX(b),P=x.getZ(b);x.setY(b,f(E,P))}g.computeVertexNormals();const p=new St({map:c,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),m=new G(g,p);m.receiveShadow=!0,m.name="terrain_inner",i.add(m);const S=new Ln(s.width,s.depth,s.cols-1,s.rows-1);S.rotateX(-Math.PI/2);const M=S.attributes.position;for(let b=0;b<M.count;b++){const E=M.getX(b),P=M.getZ(b);let w=s.sample(E,P);const _=Math.max(Math.abs(E),Math.abs(P));if(_<a+20){const T=(1-yl(h-20,a+20,_))*4;w-=T}M.setY(b,w)}S.computeVertexNormals();const v=new St({map:l,roughness:.98,metalness:0}),C=new G(S,v);return C.receiveShadow=!1,C.name="terrain_outer",i.add(C),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:m,outerMesh:C}}function y(i,t,e,n,o,s,r,c,l=!1,u=!0){const d=new G(new he(t,e,n),o);return d.position.set(s,r,c),d.castShadow=l,d.receiveShadow=u,i.add(d),d}function cn(i,t,e,n,o=3.5,s=!1){const[r,c]=i,[l,u]=t,d=Math.hypot(l-r,u-c),h=n-e,a=new qe,f=new Float32Array([r,e,c,r,n,c,l,n,u,r,e,c,l,n,u,l,e,u]),g=s?1:d/o,x=s?1:h/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return a.setAttribute("position",new Ue(f,3)),a.setAttribute("uv",new Ue(p,2)),a.computeVertexNormals(),a}function Yn(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function ti(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function fn(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(u,d,h=0)=>{const a=t[0]+(i[0]-t[0])*u+e*h,f=t[1]+(i[1]-t[1])*u+n*h,g=new me;return g.position.set(a,d,f),g.rotation.y=r,g},groundAtS:u=>{const d=t[0]+(i[0]-t[0])*u,h=t[1]+(i[1]-t[1])*u;return o(d,h)}}}function _i(i,t,e,n,o,s,r,c,l=!1){const d=t.lenU*.5+.48,h=t.lenV*.5+.48,a=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(at,gt,Pt)=>[t.cx+at*t.ux+gt*t.vx,Pt,t.cz+at*t.uz+gt*t.vz],g=f(-d,0,e+a),x=f(+d,0,e+a),p=f(-d,-h,e-.14),m=f(+d,-h,e-.14),S=f(-d,+h,e-.14),M=f(+d,+h,e-.14),v=Math.hypot(h,a+.14),C=d*2/3.2,b=v/2.5,E=new qe,P=new Float32Array([...p,...m,...x,...p,...x,...g,...M,...S,...g,...M,...g,...x]),w=new Float32Array([0,0,C,0,C,b,0,0,C,b,0,b,0,0,C,0,C,b,0,0,C,b,0,b]);E.setAttribute("position",new Ue(P,3)),E.setAttribute("uv",new Ue(w,2)),E.computeVertexNormals();const _=o.clone();_.side=on;const T=new G(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const D=new te(.12,.12,d*2+.1,6);D.rotateZ(Math.PI/2);const U=new G(D,r.darkTimber);U.position.set(t.cx,e+a+.05,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),i.add(U);const F=t.lenU*.5-.03,W=t.lenV*.5,H=f(-F,-W,e),N=f(-F,+W,e),z=f(-F,0,e+a),Y=f(+F,+W,e),V=f(+F,-W,e),J=f(+F,0,e+a),et=new qe,$=new Float32Array([...N,...H,...z,...V,...Y,...J]),k=new Float32Array([0,0,W*2/3.5,0,W/3.5,a/3.5,0,0,W*2/3.5,0,W/3.5,a/3.5]);et.setAttribute("position",new Ue($,3)),et.setAttribute("uv",new Ue(k,2)),et.computeVertexNormals();const st=s.clone();st.side=on;const tt=new G(et,st);if(tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt),l){const at=f(0,c*(h-.02),e-.16),gt=new G(new te(.06,.06,d*2,8),r.iron);gt.rotation.z=Math.PI/2,gt.position.set(at[0],at[1],at[2]),gt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(gt);const Pt=f(t.lenU*.34,c*.85,e+a*.72),Mt=new me;Mt.position.set(Pt[0],Pt[1],Pt[2]);const Et=new G(new te(.38,.44,2,10),r.c01CreamPlaster);Et.position.y=.85,Et.castShadow=!0,Mt.add(Et);const dt=new G(new nn(.56,.65,10),_);dt.position.y=2.05,dt.castShadow=!0,Mt.add(dt);const Z=new G(new xn(.09,7,7),r.lintelStone);Z.position.y=2.4,Mt.add(Z),i.add(Mt)}}function is(i,t,e,n,o=3.2){const s=new ln;t.forEach(([d,h],a)=>{a===0?s.moveTo(d,-h):s.lineTo(d,-h)}),s.closePath();const r=new Cn(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const c=r.attributes.position,l=r.attributes.uv;for(let d=0;d<c.count;d++)l.setXY(d,c.getX(d)/o,c.getZ(d)/o);l.needsUpdate=!0;const u=new G(r,n);u.position.y=e-.04,u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function G1(i,t){y(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),y(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),y(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),y(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),y(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;y(i,s,r,.04,t.c01WarmWood,0,0,.025);const c=(s-.14)*.5,l=r-.24;y(i,c,l,.03,t.darkGlass,-c*.5-.025,-.02,.042),y(i,c,l,.03,t.darkGlass,c*.5+.025,-.02,.042),y(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),y(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),y(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const u=-r*.5+.44;y(i,s+.08,.04,.04,t.iron,0,u,.11),y(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let d=-2;d<=2;d++)y(i,.024,.42,.024,t.iron,d*.18,-r*.5+.24,.11)}function H1(i,t){y(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),y(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),y(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),y(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),y(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;y(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const c=r*.44,l=r*.28;y(i,s,c,.045,t.c01WarmWood,0,l,.03),y(i,s-.16,c-.18,.035,t.darkGlass,0,l,.046),y(i,s+.04,.08,.09,t.c01WarmWood,0,l-c*.5,.055)}function k1(i,t){y(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),y(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),y(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,c=2.18-.18,l=.08;y(i,r,c,.04,t.c01CreamPlaster,0,-.18*.5,.02),y(i,l,c,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),y(i,l,c,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),y(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const u=1.12,d=c-.12;y(i,u,d,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const h=(u-.16)*.5,a=d*.56;y(i,h,a,.04,t.darkGlass,-h*.5-.025,.16,.068),y(i,h,a,.04,t.darkGlass,h*.5+.025,.16,.068),y(i,u-.04,.06,.06,t.c01WarmWood,0,.16,.072),y(i,.055,d,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;y(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,p=-2.18*.5+.02,m=g-.07;y(i,f-.06,.045,.045,t.iron,0,p+x,m),y(i,f-.06,.04,.04,t.iron,0,p+.12,m),y(i,f-.06,.04,.04,t.iron,0,p+x-.14,m);const S=11;for(let M=0;M<S;M++){const v=M/(S-1),C=(v-.5)*(f-.16),b=Math.sin(v*Math.PI)*.06,E=new G(new he(.026,x,.026),t.iron);E.position.set(C,p+x*.5,m+b),i.add(E)}for(const M of[-1.03,f*.5-.04])y(i,.04,.045,g-.06,t.iron,M,p+x,g*.5),y(i,.035,.035,g-.06,t.iron,M,p+.12,g*.5),y(i,.026,x,.026,t.iron,M,p+x*.5,g*.5)}function V1(i,t,e,n,o,s,r){const[c,l]=t,[u,d]=e,h=u-c,a=d-l,f=Math.hypot(h,a);if(f<3.6||s<1)return;const g=a/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.7;if(!(M+1>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new me;b.position.set(c+h*C+g*.03,M,l+a*C+x*.03),b.rotation.y=p,y(b,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),y(b,.78,1.08,.05,r.c01WarmWood,0,0,.06),y(b,.62,.9,.04,r.darkGlass,0,0,.075),i.add(b)}}}function W1(i,t,e,n,o,s){const r=new Map;let c=null,l=null,u=-1/0;const d=t.parts.find(Q=>Q.id.endsWith("_part2"))||t.parts[0],h=t.parts.find(Q=>Q.id.endsWith("_part4"));let a=-1,f=-1;for(let Q=0;Q<d.exterior.length;Q++){const mt=d.exterior[Q],Ct=d.exterior[(Q+1)%d.exterior.length],Jt=Ct[0]-mt[0],Wt=Ct[1]-mt[1],Yt=Math.hypot(Jt,Wt);-Jt/(Yt||1)<-.7&&Yt>f&&(f=Yt,a=Q)}const g=d.exterior[a],x=d.exterior[(a+1)%d.exterior.length],p=x[0]-g[0],m=x[1]-g[1],S=Math.hypot(p,m),M=m/S,v=-p/S,C=e(x[0],x[1]),b=e(g[0],g[1]),E=Math.max(C,b)+9.45,P=new St({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),w=$n(n.roofs[1],1,1);for(const Q of t.parts){const mt=Q.exterior;if(!mt||mt.length<3)continue;const Ct=mt.map(([oe,ne])=>e(oe,ne)),Jt=Math.min(...Ct),Wt=Math.max(...Ct),Yt=Jt-3.6;let de;Q===d||Q===h?de=E:Q.floors<=2?de=Math.min(E-.6,Wt+.35+Q.floors*2.8):de=Math.min(E-.15,Wt+.35+Q.floors*2.85),de>u&&(u=de),ti(s,t.id,Q);for(let oe=0;oe<mt.length;oe++){const ne=mt[oe],ge=mt[(oe+1)%mt.length],Qt=Math.hypot(ge[0]-ne[0],ge[1]-ne[1]);if(Qt<.05)continue;const ee=Q===d&&oe===a,xe=`${Q.id}_e${oe}`,Pe=(ge[1]-ne[1])/Qt,Gt=-(ge[0]-ne[0])/Qt,_e=(ne[0]+ge[0])*.5,fe=(ne[1]+ge[1])*.5,be=e(_e,fe),Fe=cn(ne,ge,Yt,de,3.2,!1),Lt=new G(Fe,P);Lt.castShadow=!0,Lt.receiveShadow=!0,Lt.userData={buildingId:t.id,wallKey:xe,isMainFacade:ee},i.add(Lt),o.push(Lt);const Zt=cn(ne,ge,be-.15,de,3.2,!0),Kt=new G(Zt,new St({visible:!1}));Kt.position.set(Pe*.04,0,Gt*.04),Kt.visible=!1,Kt.userData={buildingId:t.id,wallKey:xe,isPhotoOverlay:!0},i.add(Kt);const Me=new me;if(Me.userData={buildingId:t.id,wallKey:xe,isFacadeDetail:!0,isMainDetail:ee},!ee&&Qt>=3.6&&!(Q===d&&oe===1||Q===h&&oe===2)){const A=(e(ne[0],ne[1])+e(ge[0],ge[1]))*.5;V1(Me,ne,ge,A,de,Math.min(Q.floors,3),n)}i.add(Me);const Ie={wallKey:xe,label:ee?`Fachada principal (Norte) · ${Qt.toFixed(1).replace(".",",")} m`:Yn(Pe,Gt,Qt),mesh:Lt,overlayMesh:Kt,decGroup:Me,width:Qt,height:de-(be-.15),midX:_e,midZ:fe,midGroundY:be,nx:Pe,nz:Gt,hasPhoto:!1,photoDataUrl:null};r.set(xe,Ie),ee&&(c=Ie)}}const _=c.decGroup,{placeOnFacade:T,groundAtS:D}=fn(g,x,M,v,e),U=(E+Math.min(C,b)-1.2)*.5,F=E-(Math.min(C,b)-1.2),W=T(.013,U,.04);y(W,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(W);const H=T(.987,U,.04);y(H,.44,F,.1,n.c01CreamPlaster,0,0,0,!0),_.add(H);const N=T(.026,U,.11),z=new G(new te(.042,.042,F,8),n.lintelStone);N.add(z),_.add(N);const Y=T(.5,E-.24,.05);y(Y,S+.06,.48,.12,n.c01CreamPlaster,0,0,0),_.add(Y);const V=T(.5,E-.56,.055),J=new G(new Ln(S-.1,.26),n.c01DentilMat);V.add(J),_.add(V);const et=T(.5,E-3.3,.055);y(et,S-.2,.22,.06,n.c01FriezeMat,0,0,0),_.add(et);const $=D(.11),k=T(.11,$+.72,.045),st=new G(new Ln(2.35,1.45),n.c01WeatheredPatchMat);k.add(st),_.add(k);const tt=E-4.72,at=E-1.92,gt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const Q of gt)for(const mt of[tt,at]){const Ct=T(Q.s,mt,.02);Q.kind==="std"?G1(Ct,n):Q.kind==="half"?H1(Ct,n):k1(Ct,n),_.add(Ct)}const Pt=T(.34,E-4.45,.04);y(Pt,.05,.28,.05,n.iron,0,-.05,.04),y(Pt,.045,.045,.42,n.iron,0,.04,.23);const Mt=new G(new nn(.16,.14,4),n.iron);Mt.rotation.y=Math.PI/4,Mt.position.set(0,-.02,.42),Pt.add(Mt);const Et=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),dt=new G(new he(.16,.22,.16),Et);dt.position.set(0,-.18,.42),Pt.add(dt);const Z=new ai(16758880,0,18,1.7);Z.position.set(0,-.22,.55),Pt.add(Z),_.add(Pt),l={glassMat:Et,light:Z};const I=D(.23),ht=T(.23,I+1.48,.03);y(ht,.36,.44,.06,n.belfryDark,0,0,.01),_.add(ht);const rt=D(.32),yt=T(.32,rt+1.24,.06);y(yt,.24,.34,.14,n.iron,0,0,.06,!0),_.add(yt);const wt=D(.425),Ht=1.38,zt=2.22,L=T(.425,wt,.03);y(L,Ht+.46,zt+.14,.2,n.lintelStone,0,(zt+.14)*.5-.14,.04,!0);const R=(Ht+.46)*.5,it=new ln;it.moveTo(-R,0),it.quadraticCurveTo(0,.42,R,0),it.closePath();const pt=new G(new Cn(it,{depth:.2,bevelEnabled:!1}),n.lintelStone);pt.position.set(0,zt-.02,-.06),pt.castShadow=!0,L.add(pt),y(L,.18,.24,.23,n.lintelStone,0,zt+.14,.045),y(L,Ht+.08,zt-.04,.08,n.c01BlueTrim,0,(zt-.04)*.5-.1,.13),y(L,Ht-.12,zt-.12,.08,n.oakDoor,0,(zt-.12)*.5-.1,.16),y(L,Ht+.55,.22,.48,n.lintelStone,0,.04,.22,!0),_.add(L);const xt=D(.505),ft=T(.505,xt+2.28,.05);y(ft,.44,.3,.04,n.c01PlaqueMat,0,0,.01),_.add(ft);const Xt=D(.555),Ot=T(.555,Xt,.26);y(Ot,2.05,.54,.42,n.lintelStone,0,.2,0,!0),y(Ot,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),_.add(Ot);const Bt=D(.725),se=3.25,Tt=2.38,Vt=T(.725,Bt,.04);y(Vt,se+.18,Tt+.12,.14,n.lintelStone,0,Tt*.5-.12,.01),y(Vt,se,Tt,.08,n.c01GarageGateMat,0,Tt*.5-.14,.06,!0),_.add(Vt);const kt=(g[0]-x[0])/S,ie=(g[1]-x[1])/S,Ft=-M,lt=-v,It=[...d.exterior,...h?h.exterior:[]];let Nt=1/0,B=-1/0,ot=1/0,K=-1/0;for(const[Q,mt]of It){const Ct=Q*kt+mt*ie,Jt=Q*Ft+mt*lt;Ct<Nt&&(Nt=Ct),Ct>B&&(B=Ct),Jt<ot&&(ot=Jt),Jt>K&&(K=Jt)}const nt={cx:(Nt+B)*.5*kt+(ot+K)*.5*Ft,cz:(Nt+B)*.5*ie+(ot+K)*.5*lt,ux:kt,uz:ie,vx:Ft,vz:lt,lenU:B-Nt,lenV:K-ot};_i(i,nt,E,.42,w,P,n,-1,!0);for(const Q of t.parts){if(Q===d||Q===h)continue;const mt=Q.exterior.map(([Wt,Yt])=>e(Wt,Yt)),Ct=Math.max(...mt),Jt=Q.floors<=2?Math.min(E-.6,Ct+.35+Q.floors*2.8):Math.min(E-.15,Ct+.35+Q.floors*2.85);is(i,Q.exterior,Jt,w,3.2)}return{walls:r,mainFacade:c,buildingMaxY:u,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function Gr(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function X1(i,t,e,n,o,s,r){const[c,l]=t,[u,d]=e,h=u-c,a=d-l,f=Math.hypot(h,a);if(f<4.5)return;const g=a/f,x=-h/f,p=Math.atan2(g,x),m=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let S=1;S<Math.min(s,2);S++){const M=n+S*3.05+.55;if(!(M+.9>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new me;b.position.set(c+h*C+g*.03,M,l+a*C+x*.03),b.rotation.y=p,y(b,1,1.38,.08,r.lintelStone,0,0,.03),y(b,.76,1.12,.05,r.c02DarkWood,0,0,.055),y(b,.6,.94,.04,r.darkGlass,0,0,.072),i.add(b)}}}function wl(i,t,e,n,o,s,r,c,l){const u=t*.5,d=new ln;d.moveTo(-u,0),d.quadraticCurveTo(0,e*2,u,0),d.lineTo(u,n),d.lineTo(-u,n),d.closePath();const h=new Cn(d,{depth:o,bevelEnabled:!1,curveSegments:16}),a=new G(h,s);return a.position.set(r,c,l-o*.5),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function Y1(i,t,e,n,o,s,r,c,l){const u=-t.lenV*.5+1.05,d=-.5,h=d-u,a=(u+d)*.5,f=1.48,g=n+.05,x=n+1.72,p=n+Math.min(o-.52,2.48),m=x-g,S=new me;S.position.set(t.cx+e*t.ux+a*t.vx,0,t.cz+e*t.uz+a*t.vz),S.rotation.y=l;const M=h*.5;y(S,f,m,h,r,0,g+m*.5,0,!0,!0);const v=.96,C=.92,b=n+1.12;y(S,v+.14,C+.14,.08,c.c02DarkWood,0,b,M+.03),y(S,v,C,.06,c.darkGlass,0,b,M+.06),y(S,v,.18,.07,c.c02DarkWood,0,b+C*.5-.09,M+.072);const E=new ln;E.moveTo(-f*.5-.02,x-.03),E.lineTo(f*.5+.02,x-.03),E.lineTo(0,p),E.closePath();const P=r.clone();P.side=on;const w=new G(new qn(E),P);w.position.z=M+.04,w.castShadow=!0,S.add(w);const _=f*.5+.28,T=M+.34,D=-h*.5-.12,U=x-.08,F=new qe,W=new Float32Array([-_,U,D,-_,U,T,0,p+.06,T,-_,U,D,0,p+.06,T,0,p+.06,D,_,U,T,_,U,D,0,p+.06,D,_,U,T,0,p+.06,D,0,p+.06,T]),H=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);F.setAttribute("position",new Ue(W,3)),F.setAttribute("uv",new Ue(H,2)),F.computeVertexNormals();const N=s.clone();N.side=on;const z=new G(F,N);z.castShadow=!0,z.receiveShadow=!0,S.add(z);const Y=new G(new te(.06,.06,T-D+.08,6),c.iron);Y.rotation.x=Math.PI/2,Y.position.set(0,p+.09,(T+D)*.5),S.add(Y),i.add(S)}function $1(i,t,e,n,o,s,r,c){const u=t.lenU*.5+.55,d=t.lenV*.5+.55,h=(et,$,k)=>[t.cx+et*t.ux+$*t.vx,k,t.cz+et*t.uz+$*t.vz],a=h(-u,0,e+n),f=h(+u,0,e+n),g=h(-u,-d,e-.14),x=h(+u,-d,e-.14),p=h(-u,+d,e-.14),m=h(+u,+d,e-.14),S=Math.hypot(d,n+.14),M=u*2/3,v=S/2.4,C=new qe,b=new Float32Array([...g,...x,...f,...g,...f,...a,...m,...p,...a,...m,...a,...f]),E=new Float32Array([0,0,M,0,M,v,0,0,M,v,0,v,0,0,M,0,M,v,0,0,M,v,0,v]);C.setAttribute("position",new Ue(b,3)),C.setAttribute("uv",new Ue(E,2)),C.computeVertexNormals();const P=o.clone();P.side=on;const w=new G(C,P);w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new te(.11,.11,u*2+.12,6);_.rotateZ(Math.PI/2);const T=new G(_,c.c02DarkWood);T.position.set(t.cx,e+n+.05,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const D=t.lenU*.5-.02,U=t.lenV*.5,F=new qe;F.setAttribute("position",new Ue(new Float32Array([...h(-D,+U,e),...h(-D,-U,e),...h(-D,0,e+n)]),3)),F.setAttribute("uv",new Ue(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),F.computeVertexNormals();const W=r.clone();W.side=on;const H=new G(F,W);H.castShadow=!0,H.receiveShadow=!0,i.add(H);const N=new qe;N.setAttribute("position",new Ue(new Float32Array([...h(+D,-U,e),...h(+D,+U,e),...h(+D,0,e+n)]),3)),N.setAttribute("uv",new Ue(new Float32Array([0,0,U*2/3.5,0,U/3.5,n/3.5]),2)),N.computeVertexNormals();const z=s.clone();z.side=on;const Y=new G(N,z);Y.castShadow=!0,Y.receiveShadow=!0,i.add(Y);const V=h(0,-(d-.04),e-.16),J=new G(new te(.055,.055,u*2,8),c.iron);J.rotation.z=Math.PI/2,J.rotation.y=Math.atan2(-t.uz,t.ux),J.position.set(...V),i.add(J)}function q1(i,t,e){const n=new me;y(n,.05,.28,.05,e.iron,0,-.04,.03),y(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new G(new he(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new G(new nn(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const c=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new G(new he(.17,.23,.17),c);l.position.set(0,-.16,s),n.add(l);const u=new ai(16758880,0,18,1.7);return u.position.set(0,-.2,s+.16),n.add(u),i.add(n),{glassMat:c,light:u}}function Z1(i,t,e,n,o){const s=new me;s.position.set(t,e,n);const r=new G(new te(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const c=new G(new te(.06,.08,3.05,8),o.iron);c.position.y=2.15,c.castShadow=!0,s.add(c);const l=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new G(new te(.2,.14,.34,4),l);u.rotation.y=Math.PI/4,u.position.y=3.82,s.add(u);const d=new G(new nn(.26,.18,4),o.iron);d.rotation.y=Math.PI/4,d.position.y=4.08,s.add(d);const h=new ai(16758880,0,20,1.7);return h.position.set(0,3.72,0),s.add(h),i.add(s),{glassMat:l,light:h}}function bl(i,t,e,n,o,s){const r=new me;r.position.set(t,e,n),r.rotation.y=o,y(r,.42,.035,.4,s,0,.44,0),y(r,.42,.38,.035,s,0,.65,-.18);for(const c of[-.18,.18])for(const l of[-.17,.17])y(r,.03,.44,.03,s,c,.22,l);i.add(r)}function J1(i,t,e,n,o,s){const r=new Map;let c=null;const l=[];let u=-1/0;const d=t.parts.find(lt=>lt.id.endsWith("_part1")),h=t.parts.find(lt=>lt.id.endsWith("_part2")),a=t.parts.find(lt=>lt.id.endsWith("_part3")),f=t.parts.find(lt=>lt.id.endsWith("_part4")),g=t.parts.find(lt=>lt.id.endsWith("_part5")),x=t.parts.find(lt=>lt.id.endsWith("_part6"))||t.parts[0],p=t.parts.find(lt=>lt.id.endsWith("_part7")),m=new St({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),S=new St({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),M=new St({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),v=$n(n.c02TileRoof,1,1),C=$n(n.roofs[0],1,1);let b=-1,E=-1;for(let lt=0;lt<x.exterior.length;lt++){const It=x.exterior[lt],Nt=x.exterior[(lt+1)%x.exterior.length],B=Nt[0]-It[0],ot=Nt[1]-It[1],K=Math.hypot(B,ot);-B/(K||1)>.7&&K>E&&(E=K,b=lt)}const P=x.exterior[b],w=x.exterior[(b+1)%x.exterior.length],_=(w[1]-P[1])/E,T=-(w[0]-P[0])/E,D=10.58,U=13.78,F=17.28,H=Math.min(...[g,x].filter(Boolean).flatMap(lt=>lt.exterior.map(([It,Nt])=>e(It,Nt))))-3.6;u=Math.max(u,F);for(const lt of[g,x,p].filter(Boolean))ti(s,t.id,lt);for(const lt of[x,g].filter(Boolean)){const It=lt.exterior;for(let Nt=0;Nt<It.length;Nt++){const B=It[Nt],ot=It[(Nt+1)%It.length],K=Math.hypot(ot[0]-B[0],ot[1]-B[1]);if(K<.05)continue;const nt=lt===x&&Nt===b,Q=lt===x&&(Nt===3||Nt===4)||lt===g&&Nt===3,mt=lt===x&&Nt===2||lt===g&&Nt===0,Ct=`${lt.id}_e${Nt}`,Jt=(ot[1]-B[1])/K,Wt=-(ot[0]-B[0])/K,Yt=(B[0]+ot[0])*.5,de=(B[1]+ot[1])*.5,oe=e(Yt,de);let ne;if(nt){const Pe=cn(B,ot,H,U,3.4,!1);ne=new G(Pe,m),ne.castShadow=!0,ne.receiveShadow=!0,ne.userData={buildingId:t.id,wallKey:Ct,isMainFacade:!0},i.add(ne),o.push(ne);const Gt=cn(B,ot,U,F,3.4,!1),_e=new G(Gt,n.c02GalleryCream);_e.castShadow=!0,_e.receiveShadow=!0,_e.userData={buildingId:t.id,wallKey:Ct,isMainFacade:!0},i.add(_e),o.push(_e)}else{const Pe=Q?M:m,Gt=cn(B,ot,H,F,3.5,!1);ne=new G(Gt,Pe),ne.castShadow=!0,ne.receiveShadow=!0,ne.userData={buildingId:t.id,wallKey:Ct,isMainFacade:!1},i.add(ne),o.push(ne)}const ge=cn(B,ot,oe-.15,F,3.5,!0),Qt=new G(ge,new St({visible:!1}));Qt.position.set(Jt*.04,0,Wt*.04),Qt.visible=!1,Qt.userData={buildingId:t.id,wallKey:Ct,isPhotoOverlay:!0},i.add(Qt);const ee=new me;if(ee.userData={buildingId:t.id,wallKey:Ct,isFacadeDetail:!0,isMainDetail:nt},!nt&&!Q&&!mt&&K>=4.5){const Pe=(e(B[0],B[1])+e(ot[0],ot[1]))*.5;X1(ee,B,ot,Pe,F,2,n)}i.add(ee);const xe={wallKey:Ct,label:nt?`Fachada principal (Sur) · ${K.toFixed(1).replace(".",",")} m`:Yn(Jt,Wt,K),mesh:ne,overlayMesh:Qt,decGroup:ee,width:K,height:F-(oe-.15),midX:Yt,midZ:de,midGroundY:oe,nx:Jt,nz:Wt,hasPhoto:!1,photoDataUrl:null};r.set(Ct,xe),nt&&(c=xe)}}const N=c.decGroup,{fYaw:z,placeOnFacade:Y}=fn(P,w,_,T,e),V=[.205,.4,.6,.795],J=[.115,.302,.5,.698,.885],et=1.18,$=Y(.5,D-.75,.68);y($,E+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),N.add($);const k=Y(.5,U,.68);y(k,E+.16,.24,1.48,m,0,0,0,!0,!0),N.add(k);const st=Y(.5,F-.12,.68);y(st,E+.16,.14,1.46,n.c02GalleryCream,0,0,0),N.add(st);const tt=Y(.025,(D+U)*.5,et*.5+.08);y(tt,.92,U-D+.1,et+.18,m,0,0,0,!0,!0),N.add(tt);const at=Y(.025,(U+F)*.5,et*.5+.08);y(at,.88,F-U,.42,S,0,0,et*.5-.08,!0,!0),N.add(at);const gt=Y(.972,(D+F-1.35)*.5,et*.5+.1);y(gt,1.08,F-1.35-D,et+.2,m,0,0,0,!0,!0),y(gt,1.08,1.35,.34,S,0,(F-D-1.35)*.5,et*.5-.04,!0);const Pt=new G(new te(.045,.045,F-D,8),n.iron);Pt.position.set(.42,.68,et*.5+.14),gt.add(Pt),N.add(gt);for(let lt=0;lt<V.length;lt++){const It=V[lt],Nt=Y(It,D,et);y(Nt,.52,.18,.52,n.lintelStone,0,.09,0,!0);const B=new G(new te(.2,.22,2.02,12),m);B.position.y=1.19,B.castShadow=!0,B.receiveShadow=!0,Nt.add(B),y(Nt,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(lt===1||lt===2)&&y(Nt,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),N.add(Nt);const ot=Y(It,U+.12,et),K=new G(new te(.085,.095,1.98,10),n.c02DarkWood);K.position.y=.99,K.castShadow=!0,ot.add(K),y(ot,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),N.add(ot)}const Mt=[.045,...V,.955];for(let lt=0;lt<5;lt++){const It=Mt[lt],Nt=Mt[lt+1],B=(It+Nt)*.5,ot=(Nt-It)*E+.08,K=Y(B,D+2.34,et);wl(K,ot,.22,.86,.34,m,0,0,0),N.add(K);const nt=Y(B,U+2.02,et);wl(nt,ot+.02,.28,1.48,.28,S,0,0,0),y(nt,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),N.add(nt);const Q=Y(B,U+.12,et+.02),mt=ot-.16,Ct=.96;y(Q,mt,.038,.038,n.iron,0,Ct,0),y(Q,mt,.03,.03,n.iron,0,.1,0);const Jt=Math.max(9,Math.round(mt*4.5));for(let Wt=0;Wt<Jt;Wt++){const Yt=(Wt/(Jt-1)-.5)*(mt-.08);if(y(Q,.02,Ct,.02,n.iron,Yt,Ct*.5,0),Wt%2===1&&Wt<Jt-1){const de=new G(new ri(.065,.011,6,10),n.iron);de.position.set(Yt,.24,0),Q.add(de)}}if(lt<4)for(const Wt of[-mt*.24,mt*.24]){y(Q,.58,.16,.18,n.c15PotClay,Wt,Ct-.06,.08);for(let Yt=-2;Yt<=2;Yt++){const de=new G(new Ii(.085,0),n.c02IvyClusterMat);if(de.position.set(Wt+Yt*.1,Ct+.06,.09),Q.add(de),Math.abs(Yt)<=1){const oe=new G(new Ii(.048,0),n.c02GeraniumRedMat);oe.position.set(Wt+Yt*.13,Ct+.12,.12),Q.add(oe)}}}lt>=3&&bl(Q,.25,0,-.45,-.35,n.c02GalleryCream),N.add(Q)}for(let lt=0;lt<J.length;lt++){const It=J[lt],Nt=Y(It,U+1.28,.02);y(Nt,1.38,2.28,.06,n.c02DarkWood,0,0,.03),y(Nt,.56,1.68,.04,n.darkGlass,-.32,.14,.055),y(Nt,.56,1.68,.04,n.darkGlass,.32,.14,.055),y(Nt,1.32,.04,.05,n.c02DarkWood,0,.2,.072),y(Nt,.05,2.2,.055,n.c02DarkWood,0,0,.072),N.add(Nt);const B=Y(It,D,.02);if(lt===2){const ot=new ln;ot.moveTo(-.68,0),ot.lineTo(-.68,1.65),ot.absarc(0,1.65,.68,Math.PI,0,!0),ot.lineTo(.68,0),ot.closePath();const K=new G(new Cn(ot,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);K.position.z=.01,B.add(K),y(B,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(lt===0)y(B,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{y(B,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),y(B,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let ot=-2;ot<=2;ot++)y(B,.02,1.42,.02,n.iron,ot*.17,1.48,.1);bl(B,.72,0,.46,.25,n.iron)}N.add(B)}const Et=Y(.96,D,et+.26),dt=new G(new te(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),m);dt.position.y=.16,dt.castShadow=!0,Et.add(dt);const Z=Gr(20207),I=(lt,It,Nt,B,ot,K,nt=0)=>{const Q=new G(new Ln(ot,ot*.92),K);Q.position.set(It,Nt,B),Q.rotation.set((Z()-.5)*.35,(Z()-.5)*.55,nt),Q.castShadow=!0,lt.add(Q);const mt=new G(new Ln(ot*.85,ot*.85),K);mt.position.set(It,Nt,B+.05),mt.rotation.set(.32+(Z()-.5)*.35,.72+(Z()-.5)*.5,nt+.6),lt.add(mt)},ht=new G(new te(.055,.09,3.35,7),n.c02VineWoodMat);ht.position.set(.12,1.78,.04),ht.rotation.z=.12,Et.add(ht);const rt=new G(new te(.038,.055,4.8,6),n.c02VineWoodMat);rt.position.set(-2.05,3.62,.06),rt.rotation.z=Math.PI*.5-.06,Et.add(rt);for(let lt=0;lt<28;lt++){const It=-.55-lt*.21+(Z()-.5)*.28,Nt=3.55+Math.sin(lt*.7)*.36+(lt<5?-lt*.18:0),B=.08+(Z()-.5)*.14;I(Et,It,Nt,B,.78+Z()*.42,n.c02IvyMat,Z()*Math.PI)}for(let lt=0;lt<18;lt++){const It=.55+lt*.2,Nt=.2+(Z()-.5)*.4;I(Et,Nt,It,.1+(Z()-.5)*.1,.65+Z()*.38,n.c02IvyMat,Z()*Math.PI)}const yt=Y(.98,D+3.52,et+.32);l.push(q1(yt,.62,n)),N.add(yt),N.add(Et);const wt=(P[0]-w[0])/E,Ht=(P[1]-w[1])/E,zt=-_,L=-T,R=[g,x,p].filter(Boolean).flatMap(lt=>lt.exterior);let it=1/0,pt=-1/0,xt=1/0,ft=-1/0;for(const[lt,It]of R){const Nt=lt*wt+It*Ht,B=lt*zt+It*L;Nt<it&&(it=Nt),Nt>pt&&(pt=Nt),B<xt&&(xt=B),B>ft&&(ft=B)}const Xt={cx:(it+pt)*.5*wt+(xt+ft)*.5*zt,cz:(it+pt)*.5*Ht+(xt+ft)*.5*L,ux:wt,uz:Ht,vx:zt,vz:L,lenU:pt-it,lenV:ft-xt},Ot=3.45;$1(i,Xt,F,Ot,v,M,m,n);for(const lt of J)Y1(i,Xt,(lt-.5)*E,F,Ot,v,S,n,z);const se=(r.get(`${x.id}_e4`)||c).decGroup,Tt=[13.53,-24.11],Vt=[10.98,-13.51],kt=Math.hypot(Vt[0]-Tt[0],Vt[1]-Tt[1]),ie=fn(Tt,Vt,(Vt[1]-Tt[1])/kt,-(Vt[0]-Tt[0])/kt,e);for(let lt=0;lt<14;lt++){const It=ie.placeOnFacade(.025,D+.3+lt*.48,.04);y(It,lt%2===0?.5:.32,.42,.08,m,0,0,0,!0),se.add(It)}for(const[lt,It]of[[.28,!1],[.56,!0]]){const Nt=ie.placeOnFacade(lt,D+1.55,.03);y(Nt,1.06,1.62,.09,m,0,0,.03),y(Nt,.82,1.38,.05,n.darkGlass,0,0,.06);for(let K=-2;K<=2;K++)y(Nt,.02,1.38,.02,n.iron,K*.16,0,.095);se.add(Nt);const B=ie.placeOnFacade(lt,U+1.48,.03);y(B,1.08,1.88,.09,m,0,0,.03),y(B,.84,1.64,.05,n.darkGlass,0,0,.06),y(B,1.06,.04,.04,n.iron,0,-.35,.1);for(let K=-2;K<=2;K++)y(B,.02,.5,.02,n.iron,K*.18,-.6,.1);se.add(B);const ot=ie.placeOnFacade(It?.52:.34,F+1.35,.03);if(!It)y(ot,.72,1.02,.08,m,0,0,.03),y(ot,.52,.84,.05,n.darkGlass,0,0,.055);else{y(ot,1.08,1.72,.08,m,0,0,.03),y(ot,.86,1.5,.05,n.c02DarkWood,0,0,.055),y(ot,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),y(ot,1.2,.035,.035,n.iron,0,-.02,.38);for(let K=-4;K<=4;K++)y(ot,.02,.88,.02,n.iron,K*.13,-.45,.38)}se.add(ot)}for(let lt=0;lt<18;lt++){const It=.02+lt%6*.055,Nt=D+3.1+Math.floor(lt/6)*.52+(Z()-.5)*.26,B=ie.placeOnFacade(It,Nt,.12);I(B,0,0,0,.72+Z()*.36,n.c02IvyMat,Z()*Math.PI),se.add(B)}const Ft=ie.placeOnFacade(-.14,D+.65,1.55);Ft.rotation.y+=Math.PI*.5,y(Ft,3,.04,.04,n.iron,0,.5,0),y(Ft,3,.035,.035,n.iron,0,-.45,0);for(let lt=0;lt<15;lt++)y(Ft,.022,1,.022,n.iron,(lt/14-.5)*2.85,.02,0);for(let lt=0;lt<14;lt++)I(Ft,(lt/13-.5)*2.75,.16+(Z()-.5)*.28,(Z()-.5)*.12,.72+Z()*.3,n.c02IvyMat,Z()*Math.PI);if(se.add(Ft),a){const lt=a.exterior,It=Math.min(...lt.map(([ne,ge])=>e(ne,ge))),Nt=12.6;ti(s,t.id,a);for(let ne=0;ne<lt.length;ne++){const ge=lt[ne],Qt=lt[(ne+1)%lt.length],ee=Math.hypot(Qt[0]-ge[0],Qt[1]-ge[1]);if(ee<.05)continue;const xe=`${a.id}_e${ne}`,Pe=cn(ge,Qt,It-2.6,Nt,3,!1),Gt=new G(Pe,m);Gt.castShadow=!0,Gt.receiveShadow=!0,Gt.userData={buildingId:t.id,wallKey:xe,isMainFacade:!1},i.add(Gt),o.push(Gt);const _e=cn(ge,Qt,It,Nt,3,!0),fe=new G(_e,new St({visible:!1}));fe.visible=!1,fe.userData={buildingId:t.id,wallKey:xe,isPhotoOverlay:!0},i.add(fe);const be=(Qt[1]-ge[1])/ee,Fe=-(Qt[0]-ge[0])/ee;r.set(xe,{wallKey:xe,label:Yn(be,Fe,ee),mesh:Gt,overlayMesh:fe,decGroup:new me,width:ee,height:Nt-It,midX:(ge[0]+Qt[0])*.5,midZ:(ge[1]+Qt[1])*.5,midGroundY:e((ge[0]+Qt[0])*.5,(ge[1]+Qt[1])*.5),nx:be,nz:Fe,hasPhoto:!1,photoDataUrl:null})}const B=new ln;lt.forEach(([ne,ge],Qt)=>{Qt===0?B.moveTo(ne,-ge):B.lineTo(ne,-ge)}),B.closePath();const ot=new G(new qn(B),n.c02IvyClusterMat);ot.rotation.x=-Math.PI/2,ot.position.y=Nt+.04,ot.receiveShadow=!0,i.add(ot);const K=Gr(33007);for(let ne=0;ne<54;ne++){const ge=ne<34?3:0,Qt=lt[ge],ee=lt[(ge+1)%lt.length],xe=K(),Pe=Qt[0]+(ee[0]-Qt[0])*xe+(K()-.5)*.28,Gt=Qt[1]+(ee[1]-Qt[1])*xe+(K()-.5)*.28,_e=Nt-.06+K()*.42;I(i,Pe,_e,Gt,.68+K()*.46,n.c02IvyMat,K()*Math.PI)}for(let ne=0;ne<16;ne++){const ge=1.65+(K()-.5)*1.3,Qt=-7.8+(K()-.5)*1.7,ee=Nt+.35+K()*1.05;I(i,ge,ee,Qt,.66+K()*.34,n.c02IvyMat,K()*Math.PI);const xe=new G(new Ji(.08+K()*.04,1),n.c02TrumpetRedMat);xe.position.set(ge+.14,ee+.08,Qt+.12),i.add(xe)}const nt=new me;nt.position.set(2.35,Nt-.1,-6.2),nt.rotation.y=.36,y(nt,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),y(nt,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),y(nt,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(nt);const Q=e(2.8,-3.5);l.push(Z1(i,2.8,Q-.15,-3.5,n));const mt=[-3.62,-2.53],Ct=[-10,-3.6],Jt=Math.hypot(Ct[0]-mt[0],Ct[1]-mt[1]),Wt=new me,Yt=(mt[0]+Ct[0])*.5,de=(mt[1]+Ct[1])*.5,oe=e(Yt,de);Wt.position.set(Yt,oe+.55,de),Wt.rotation.y=Math.atan2(1.0700000000000003,Ct[0]-mt[0]),y(Wt,Jt,.04,.04,n.iron,0,.45,0),y(Wt,Jt,.035,.035,n.iron,0,-.35,0);for(let ne=0;ne<24;ne++)y(Wt,.022,.96,.022,n.iron,(ne/23-.5)*Jt,.02,0);for(const ne of[-Jt*.5,0,Jt*.5])y(Wt,.09,1.25,.09,n.c02DarkWood,ne,-.05,0,!0);i.add(Wt)}if(f){const lt=f.exterior,It=Math.min(...lt.map(([Qt,ee])=>e(Qt,ee))),B=Math.max(...lt.map(([Qt,ee])=>e(Qt,ee)))+4.25;u=Math.max(u,B),ti(s,t.id,f);for(let Qt=0;Qt<lt.length;Qt++){const ee=lt[Qt],xe=lt[(Qt+1)%lt.length],Pe=Math.hypot(xe[0]-ee[0],xe[1]-ee[1]);if(Pe<.05)continue;const Gt=`${f.id}_e${Qt}`,_e=cn(ee,xe,It-3.6,B,3.3,!1),fe=new G(_e,m);fe.castShadow=!0,fe.receiveShadow=!0,fe.userData={buildingId:t.id,wallKey:Gt,isMainFacade:!1},i.add(fe),o.push(fe);const be=cn(ee,xe,It,B,3.3,!0),Fe=new G(be,new St({visible:!1}));Fe.visible=!1,Fe.userData={buildingId:t.id,wallKey:Gt,isPhotoOverlay:!0},i.add(Fe);const Lt=new me;Lt.userData={buildingId:t.id,wallKey:Gt,isFacadeDetail:!0,isMainDetail:!1},i.add(Lt);const Zt=(xe[1]-ee[1])/Pe,Kt=-(xe[0]-ee[0])/Pe;r.set(Gt,{wallKey:Gt,label:Yn(Zt,Kt,Pe),mesh:fe,overlayMesh:Fe,decGroup:Lt,width:Pe,height:B-It,midX:(ee[0]+xe[0])*.5,midZ:(ee[1]+xe[1])*.5,midGroundY:e((ee[0]+xe[0])*.5,(ee[1]+xe[1])*.5),nx:Zt,nz:Kt,hasPhoto:!1,photoDataUrl:null})}const ot=lt[5],K=lt[0],nt=Math.hypot(K[0]-ot[0],K[1]-ot[1]),Q=(K[0]-ot[0])/nt,mt=(K[1]-ot[1])/nt,Ct=-mt,Jt=Q;let Wt=1/0,Yt=-1/0,de=1/0,oe=-1/0;for(const[Qt,ee]of lt){const xe=Qt*Q+ee*mt,Pe=Qt*Ct+ee*Jt;xe<Wt&&(Wt=xe),xe>Yt&&(Yt=xe),Pe<de&&(de=Pe),Pe>oe&&(oe=Pe)}const ne={cx:(Wt+Yt)*.5*Q+(de+oe)*.5*Ct,cz:(Wt+Yt)*.5*mt+(de+oe)*.5*Jt,ux:Q,uz:mt,vx:Ct,vz:Jt,lenU:Yt-Wt,lenV:oe-de};_i(i,ne,B,.56,C,m,n,-1,!1);const ge=r.get(`${f.id}_e5`);if(ge){const Qt=ge.decGroup,ee=fn(ot,K,(K[1]-ot[1])/nt,-(K[0]-ot[0])/nt,e),xe=ee.groundAtS(.14),Pe=ee.placeOnFacade(.14,xe,.03);y(Pe,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),y(Pe,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),Qt.add(Pe);const Gt=ee.groundAtS(.4),_e=B-(Gt-.15),fe=nt*.5,be=ee.placeOnFacade(.4,Gt-.1+_e*.5,.065),Fe=new G(new Ln(fe,_e+.15),n.c02IvyMat);Fe.receiveShadow=!0,be.add(Fe),Qt.add(be);const Lt=Gr(44007);for(let Kt=0;Kt<28;Kt++){const Me=.18+Lt()*.44,Ie=ee.groundAtS(Me),Ut=.1+Lt()*.85;if(Me<.27&&Ut<.52&&Lt()>.35)continue;const A=Ie+Ut*(B-Ie),X=ee.placeOnFacade(Me,A,.09+Lt()*.11),j=new G(new Ln(.95+Lt()*.45,.9+Lt()*.45),n.c02IvyMat);j.rotation.set((Lt()-.5)*.24,(Lt()-.5)*.38,Lt()*Math.PI),j.castShadow=!0,j.receiveShadow=!0,X.add(j),Qt.add(X)}const Zt=ee.placeOnFacade(.84,B-1.15,.03);y(Zt,.78,.14,.12,n.lintelStone,0,.38,.04),y(Zt,.6,.66,.07,n.belfryDark,0,0,.03),Qt.add(Zt)}}for(const lt of[d,h].filter(Boolean)){const It=lt.exterior,Nt=It.map(([nt,Q])=>e(nt,Q)),B=Math.min(...Nt),K=Math.max(...Nt)+2.85;ti(s,t.id,lt);for(let nt=0;nt<It.length;nt++){const Q=It[nt],mt=It[(nt+1)%It.length],Ct=Math.hypot(mt[0]-Q[0],mt[1]-Q[1]);if(Ct<.05)continue;const Jt=`${lt.id}_e${nt}`,Wt=cn(Q,mt,B-3,K,3.4,!1),Yt=new G(Wt,m);Yt.castShadow=!0,Yt.receiveShadow=!0,Yt.userData={buildingId:t.id,wallKey:Jt,isMainFacade:!1},i.add(Yt),o.push(Yt);const de=cn(Q,mt,B,K,3.4,!0),oe=new G(de,new St({visible:!1}));oe.visible=!1,oe.userData={buildingId:t.id,wallKey:Jt,isPhotoOverlay:!0},i.add(oe);const ne=(mt[1]-Q[1])/Ct,ge=-(mt[0]-Q[0])/Ct;r.set(Jt,{wallKey:Jt,label:Yn(ne,ge,Ct),mesh:Yt,overlayMesh:oe,decGroup:new me,width:Ct,height:K-B,midX:(Q[0]+mt[0])*.5,midZ:(Q[1]+mt[1])*.5,midGroundY:e((Q[0]+mt[0])*.5,(Q[1]+mt[1])*.5),nx:ne,nz:ge,hasPhoto:!1,photoDataUrl:null})}is(i,It,K,C,3.2)}return{walls:r,mainFacade:c,buildingMaxY:Math.max(u,F+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function Ai(i,t,e,n,o,s,r,c,l){const[u,d]=t,[h,a]=e,f=h-u,g=a-d,x=Math.hypot(f,g),p=g/x,m=-f/x,M=fn(t,e,p,m,l).placeOnFacade(n,o,.02);y(M,s+.22,.14,.12,c.c06CutStone,0,r*.5+.06,.04,!0),y(M,s+.22,.12,.16,c.c06CutStone,0,-r*.5-.05,.06,!0),y(M,s,r,.06,c.belfryDark,0,0,.02),y(M,s-.12,r-.1,.04,c.c06WoodShutter,0,0,.042),i.add(M)}function K1(i,t,e){const n=new me;y(n,.06,.34,.05,e.iron,0,-.05,.03),y(n,.04,.04,t,e.iron,0,.08,t*.5);const o=new G(new he(.028,.32,.028),e.iron);o.position.set(0,-.05,t*.36),o.rotation.x=.76,n.add(o);const s=new G(new ri(.07,.012,6,12),e.iron);s.rotation.y=Math.PI/2,s.position.set(0,-.01,t*.24),n.add(s);const r=t-.04,c=new G(new nn(.19,.16,4),e.iron);c.rotation.y=Math.PI/4,c.position.set(0,.02,r),n.add(c);const l=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new G(new te(.115,.08,.27,4),l);u.rotation.y=Math.PI/4,u.position.set(0,-.15,r),n.add(u);const d=new G(new te(.085,.04,.06,4),e.iron);d.rotation.y=Math.PI/4,d.position.set(0,-.31,r),n.add(d);const h=new ai(16758880,0,20,1.65);return h.position.set(0,-.22,r+.22),n.add(h),i.add(n),{glassMat:l,light:h}}function j1(i,t,e,n,o){y(i,.17,.1,.54,o,t,e+.1,n,!0),y(i,.15,.1,.39,o,t,e,n-.075,!0),y(i,.14,.09,.24,o,t,e-.09,n-.15,!0)}function Tl(i,t,e,n,o,s,r="z"){const l=[[0,0,.24,.08075],[.24,.08075,.54,.095],[.54,.095,.82,.04275],[.82,.04275,1,0]];for(const[u,d,h,a]of l){const f=e+u*n,g=e+h*n,x=g-f,p=a-d,m=Math.hypot(x,p),S=new G(new he(.018,m+.008,.018),s),M=(f+g)*.5,v=(d+a)*.5;r==="z"?(S.position.set(t,M,o+v),S.rotation.x=Math.atan2(p,x)):(S.position.set(t+(r==="x+"?v:-v),M,o),S.rotation.z=(r==="x+"?-1:1)*Math.atan2(p,x)),i.add(S)}}function El(i,t,e,n,o,s=!1){y(i,t,.12,e,o.c06CutStone,0,-.06,e*.5+.02,!0,!0);for(let h=0;h<n;h++){const f=((n===1?.5:h/(n-1))-.5)*(t-.42);j1(i,f,-.26,e*.46,o.c06CutStone)}const r=.96,c=e-.04,l=t-.08,u=s?o.c06RailTop:o.iron;y(i,l,.036,.036,u,0,r,c),y(i,l,.022,.022,o.iron,0,r-.16,c+.038),y(i,l,.026,.026,o.iron,0,.24,c+.08),y(i,l,.03,.03,o.iron,0,.04,c);const d=Math.max(10,Math.round(l*6.8));for(let h=0;h<d;h++){const a=(h/(d-1)-.5)*(l-.06);if(Tl(i,a,.02,r-.02,c,o.iron,"z"),h<d-1&&h%2===0){const f=a+(l-.06)/((d-1)*2),g=new G(new ri(.048,.008,5,10),o.iron);g.position.set(f,.13,c+.048),i.add(g)}}for(const h of[-1,1]){const a=h*(l*.5-.01),f=h>0?"x+":"x-";y(i,.03,.034,e-.06,u,a,r,e*.5+.01),y(i,.026,.026,e-.06,o.iron,a,.04,e*.5+.01);for(let g=0;g<4;g++){const x=.14+g/3*(e-.2);Tl(i,a,.02,r-.02,x,o.iron,f)}}}function Hr(i,t,e,n,o,s=.34,r=.22){y(i,t+s,r,.14,o.c06CutStone,0,e*.5+r*.45,.04,!0),n&&y(i,t+.24,.11,.18,o.c06CutStone,0,-e*.5-.05,.06,!0),y(i,t+.08,e+.04,.06,o.belfryDark,0,0,.022),y(i,t,e,.045,o.c06WoodShutter,0,0,.046),y(i,.022,e-.06,.02,o.belfryDark,0,0,.066)}function Q1(i,t,e,n,o){const s=new me;s.position.set(t,e,n);const r=new G(new te(.24,.3,3,12),o.c06CutStone);r.position.y=.7,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const c=new G(new te(.36,.32,.11,12),o.c06CutStone);c.position.y=2.02,c.castShadow=!0,s.add(c);const l=new G(new te(.22,.23,.28,12),o.belfryDark);l.position.y=2.21,s.add(l);const u=new G(new te(.38,.35,.11,12),o.c06CutStone);u.position.y=2.4,u.castShadow=!0,s.add(u);for(let a=0;a<4;a++){const f=a/4*Math.PI*2,g=new G(new he(.06,.3,.06),o.c06CutStone);g.position.set(Math.cos(f)*.23,2.21,Math.sin(f)*.23),s.add(g)}const d=new G(new nn(.42,.42,12),o.c06CutStone);d.position.y=2.66,d.castShadow=!0,s.add(d);const h=new G(new nn(.11,.44,10),o.c06CutStone);h.position.y=3.04,h.castShadow=!0,s.add(h),i.add(s)}function tg(i,t,e,n,o,s){const r=new Map;let c=null;const l=[],u=t.parts[0];ti(s,t.id,u);const d=[14.35,-11.4],h=[22.35,-9.35],a=[17.25,-22.74],f=[25.33,-20.74],g=e(d[0],d[1]),x=e(h[0],h[1]),p=(g+x)*.5,m=Math.min(g,x,e(a[0],a[1]),e(f[0],f[1])),S=m-3.6,M=g+7.35,v=M+4.4,C=new St({map:n.c06RubbleStone.map,bumpMap:n.c06RubbleStone.bumpMap,bumpScale:.13,roughness:.91,metalness:.02}),b=$n(n.c06RoofSlate,1,1),E=(nt,Q,mt,Ct,Jt,Wt=!1)=>{const Yt=Math.hypot(Ct[0]-mt[0],Ct[1]-mt[1]),de=(Ct[1]-mt[1])/Yt,oe=-(Ct[0]-mt[0])/Yt,ne=(mt[0]+Ct[0])*.5,ge=(mt[1]+Ct[1])*.5,Qt=e(ne,ge),ee=cn(mt,Ct,S,M,Jt,!1),xe=new G(ee,C);xe.castShadow=!0,xe.receiveShadow=!0,xe.userData={buildingId:t.id,wallKey:nt,isMainFacade:Wt},i.add(xe),o.push(xe);const Pe=cn(mt,Ct,Qt-.15,M,Jt,!0),Gt=new G(Pe,new St({visible:!1}));Gt.position.set(de*.04,0,oe*.04),Gt.visible=!1,Gt.userData={buildingId:t.id,wallKey:nt,isPhotoOverlay:!0},i.add(Gt);const _e=new me;_e.userData={buildingId:t.id,wallKey:nt,isFacadeDetail:!0,isMainDetail:Wt},i.add(_e);const fe={wallKey:nt,label:Q,mesh:xe,overlayMesh:Gt,decGroup:_e,width:Yt,height:M-(Qt-.15),midX:ne,midZ:ge,midGroundY:Qt,nx:de,nz:oe,hasPhoto:!1,photoDataUrl:null};return r.set(nt,fe),fe},P=Math.hypot(d[0]-h[0],d[1]-h[1]);c=E("main_front_south",`Fachada principal (Sur) · ${P.toFixed(1).replace(".",",")} m`,h,d,3.6,!0);const w=E("side_west","Fachada lateral Oeste · 11,7 m",d,a,3.6),_=E("rear_north","Fachada trasera (Norte) · 8,3 m",a,f,3.6),T=E("side_east","Fachada lateral Este · 11,8 m",f,h,3.6);Ai(w.decGroup,d,a,.25,p+3.85,.86,1.12,n,e),Ai(w.decGroup,d,a,.25,p+6.05,.84,1.04,n,e),Ai(_.decGroup,a,f,.3,p+3.85,.9,1.18,n,e),Ai(_.decGroup,a,f,.7,p+3.85,.9,1.18,n,e),Ai(_.decGroup,a,f,.3,p+6.1,.86,1.1,n,e),Ai(_.decGroup,a,f,.7,p+6.1,.86,1.1,n,e),Ai(T.decGroup,f,h,.62,p+3.85,.86,1.12,n,e),Ai(T.decGroup,f,h,.62,p+6.05,.84,1.06,n,e);const D=Math.hypot(h[0]-f[0],h[1]-f[1]),F=fn(f,h,(h[1]-f[1])/D,-(h[0]-f[0])/D,e).placeOnFacade(.055,x+3.96,.04);l.push(K1(F,.68,n)),T.decGroup.add(F);const W=c.decGroup,H=d[0]-h[0],z=(d[1]-h[1])/P,Y=-H/P,V=fn(h,d,z,Y,e),J=Math.floor((M-m)/.48);for(let nt=0;nt<J;nt++){const Q=m+.24+nt*.48;if(Q>M-.15)continue;const Ct=nt%2===0?.46:.28,Jt=V.placeOnFacade(0,Q,.02);y(Jt,Ct,.38,.06,n.c06CutStone,Ct*.5-.02,0,.01),W.add(Jt);const Wt=V.placeOnFacade(1,Q,.02);y(Wt,Ct,.38,.06,n.c06CutStone,-Ct*.5+.02,0,.01),W.add(Wt)}const et=V.placeOnFacade(.012,(M+g)*.5,.1);et.add(new G(new te(.04,.04,M-g+.2,8),n.iron)),W.add(et);const $=V.groundAtS(.27),k=V.placeOnFacade(.27,$,.02),st=1.12,tt=2.08;for(const nt of[-1,1])y(k,.22,tt+.06,.16,n.c06CutStone,nt*(st*.5+.11),tt*.5,.05,!0),y(k,.28,.24,.22,n.c06CutStone,nt*(st*.5+.11),.1,.07,!0);y(k,1.68,.28,.18,n.c06CutStone,0,tt+.14,.06,!0),y(k,st+.04,tt+.02,.06,n.belfryDark,0,tt*.5,.01),y(k,st,tt,.045,n.c06DoorWood,0,tt*.5,.032);const at=tt*.38;y(k,st,at,.03,n.c06Kickplate,0,at*.5,.055),y(k,.26,.84,.025,n.darkGlass,0,at+.62,.058),y(k,.04,.16,.04,n.iron,.36,.96,.072),y(k,1.62,.08,.92,n.c06BenchTop,0,-.02,.46,!1,!0),W.add(k);const gt=V.groundAtS(.095),Pt=V.placeOnFacade(.095,gt+1.82,.02);y(Pt,.42,.42,.04,n.c06CRPlaque,0,0,.02),W.add(Pt);const Mt=V.placeOnFacade(.095,gt+1.24,.02);y(Mt,.3,.3,.06,n.iron,0,0,.008),y(Mt,.26,.26,.05,n.c06BenchTop,0,0,.022),W.add(Mt);const Et=V.placeOnFacade(.085,gt+3.25,.03);y(Et,.34,.46,.14,n.c06WhiteBox,0,0,.06,!0),y(Et,.025,1.38,.025,n.iron,.05,.9,.02),y(Et,.72,.025,.025,n.iron,-.3,1.58,.02),y(Et,.025,.56,.025,n.iron,-.14,-.34,.02),y(Et,.22,.025,.025,n.iron,-.04,-.6,.02),W.add(Et);const dt=V.placeOnFacade(.405,$+1.42,.03);y(dt,.24,.32,.12,n.iron,0,0,.06,!0),W.add(dt);const Z=.66,I=V.groundAtS(Z),ht=3.55,rt=I+.56,yt=V.placeOnFacade(Z,0,.3);y(yt,ht,.13,.48,n.c06BenchTop,0,rt,0,!0,!0);for(const nt of[-1.36,0,1.36]){const Q=rt-.06,mt=m-.25;y(yt,.24,Q-mt,.38,n.c06CutStone,nt,(Q+mt)*.5,0,!0,!0)}W.add(yt);const wt=V.placeOnFacade(.28,p+3.92,.02);y(wt,1.06,.5,.05,n.c06WallPlaque,0,0,.02),W.add(wt);const Ht=p+2.86,zt=V.placeOnFacade(.585,Ht,.01);El(zt,3.68,.58,5,n,!0),W.add(zt);for(const nt of[.46,.7]){const Q=V.placeOnFacade(nt,Ht+1.01,.01);Hr(Q,.98,2.02,!1,n,.34,.22),W.add(Q)}const L=p+5.28,R=V.placeOnFacade(.46,L,.01);El(R,1.74,.54,3,n,!1),W.add(R);const it=V.placeOnFacade(.46,L+.99,.01);Hr(it,.98,1.98,!1,n,.44,.22),W.add(it);const pt=1.16,xt=V.placeOnFacade(.7,L+1.98-pt*.5,.01);Hr(xt,.92,pt,!0,n,.34,.2),W.add(xt);const ft=-z,Xt=-Y,Ot=-Xt,Bt=ft,se=[d,h,a,f];let Tt=1/0,Vt=-1/0,kt=1/0,ie=-1/0;for(const[nt,Q]of se){const mt=nt*ft+Q*Xt,Ct=nt*Ot+Q*Bt;mt<Tt&&(Tt=mt),mt>Vt&&(Vt=mt),Ct<kt&&(kt=Ct),Ct>ie&&(ie=Ct)}const Ft={cx:(Tt+Vt)*.5*ft+(kt+ie)*.5*Ot,cz:(Tt+Vt)*.5*Xt+(kt+ie)*.5*Bt,ux:ft,uz:Xt,vx:Ot,vz:Bt,lenU:Vt-Tt,lenV:ie-kt};_i(i,Ft,M,.51,b,C,n,-1,!1);const lt=Math.min(3.5,Math.max(1.5,Ft.lenV*.5*.51)),It=(nt,Q,mt)=>[Ft.cx+nt*Ft.ux+Q*Ft.vx,mt,Ft.cz+nt*Ft.uz+Q*Ft.vz],Nt=-Ft.lenU*.5-.44,B=Ft.lenV*.5+.48,ot=It(Nt,0,M+lt+.04);for(const nt of[-1,1]){const Q=It(Nt,nt*B,M-.14),mt=new q(...Q),Ct=new q(...ot),Jt=new q().subVectors(Ct,mt),Wt=new G(new he(.18,Jt.length()+.1,.24),n.darkTimber);Wt.position.copy(mt).add(Ct).multiplyScalar(.5),Wt.quaternion.setFromUnitVectors(new q(0,1,0),Jt.normalize()),i.add(Wt)}const K=It(-Ft.lenU*.5+1.85,2.78,M+lt*.62);return Q1(i,K[0],K[1],K[2],n),{walls:r,mainFacade:c,buildingMaxY:v,lanternRefs:l,customFocus:{x:14.2,z:.2,lookX:18.35,lookZ:-10.38,pitch:.22},customStyleLabel:"Arquitectura real modelada en 3D (Casa Rural nº 9: piedra del Sobrarbe, balcones de forja panzuda, banco corrido y chimenea espantabrujas)"}}function eg(i,t,e,n,o,s,r){const[c,l]=t,[u,d]=e,h=u-c,a=d-l,f=Math.hypot(h,a);if(f<3.6||s<1)return;const g=a/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.6;if(!(M+.95>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new me;b.position.set(c+h*C+g*.03,M,l+a*C+x*.03),b.rotation.y=p,y(b,1,1.38,.08,r.c12DoorStone,0,0,.03),y(b,.74,1.12,.05,r.c12DarkTimber,0,0,.06),y(b,.58,.92,.04,r.darkGlass,0,0,.078),i.add(b)}}}function kr(i,t,e,n,o){const c=t*.5,l=e*.5,u=t-.14*2,d=e-.14*2;y(i,.14,e-.14,.09,o.c12WhiteTrim,-c+.14*.5,-.14*.5,.055,!0),y(i,.14,e-.14,.09,o.c12WhiteTrim,c-.14*.5,-.14*.5,.055,!0),y(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const h=new ln;h.moveTo(-c,0),h.quadraticCurveTo(0,.11,c,0),h.lineTo(c,.14+.02),h.quadraticCurveTo(0,.11+.14+.02,-c,.14+.02),h.closePath();const a=new G(new Cn(h,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);a.position.set(0,l-.14,.01),a.castShadow=!0,i.add(a);const f=new ln;f.moveTo(-u*.5,-d*.5),f.lineTo(u*.5,-d*.5),f.lineTo(u*.5,d*.5),f.quadraticCurveTo(0,d*.5+.11,-u*.5,d*.5),f.closePath();const g=new G(new qn(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),y(i,.11,d,.065,o.c12RevealBlueGrey,-u*.5+.055,0,.058),y(i,.11,d,.065,o.c12RevealBlueGrey,u*.5-.055,0,.058),y(i,u,.09,.065,o.c12RevealBlueGrey,0,-d*.5+.045,.058);const x=u-.18,p=d-.14;y(i,x,p,.035,o.c12DarkTimber,0,-.02,.048);const m=(x-.11)*.5,S=p-.14;if(y(i,m,S,.028,o.darkGlass,-m*.5-.018,-.02,.06),y(i,m,S,.028,o.darkGlass,m*.5+.018,-.02,.06),y(i,.04,p-.04,.042,o.c12DarkTimber,0,-.02,.068),y(i,x-.04,.04,.04,o.c12DarkTimber,0,p*.22,.068),n){const M=Math.min(.56,p*.34),v=-d*.5+.04,C=.115;y(i,u-.02,.032,.032,o.iron,0,v+M,C),y(i,u-.02,.026,.026,o.iron,0,v+.04,C);const b=Math.max(5,Math.round(u*6.5));for(let E=0;E<b;E++){const w=(E/(b-1)-.5)*(u-.14);y(i,.02,M,.02,o.iron,w,v+M*.5,C)}}}function ng(i,t,e,n){const r=t*.5,c=e*.5,l=t-.14*2,u=e-.14;y(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),y(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const d=new ln;d.moveTo(-r,0),d.quadraticCurveTo(0,.14,r,0),d.lineTo(r,.14+.03),d.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),d.closePath();const h=new G(new Cn(d,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);h.position.set(0,c-.14,.01),h.castShadow=!0,i.add(h);const a=new ln;a.moveTo(-l*.5,-c),a.lineTo(l*.5,-c),a.lineTo(l*.5,c-.14),a.quadraticCurveTo(0,c-.14+.14,-l*.5,c-.14),a.closePath();const f=new G(new qn(a,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),y(i,.14,u,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),y(i,.14,u,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=u-.12;y(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const p=(g-.12)*.5;y(i,p,x*.62,.03,n.darkGlass,-p*.5-.018,.14,.062),y(i,p,x*.62,.03,n.darkGlass,p*.5+.018,.14,.062),y(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const m=t+.14,S=.36;y(i,m,.11,S,n.c12DoorStone,0,-c-.04,S*.5+.02,!0);const M=1,v=-c+.02,C=S-.03;y(i,m-.04,.038,.038,n.iron,0,v+M,C),y(i,m-.04,.03,.03,n.iron,0,v+.09,C);const b=11;for(let E=0;E<b;E++){const P=(E/(b-1)-.5)*(m-.14);y(i,.022,M,.022,n.iron,P,v+M*.5,C)}for(const E of[-.77,m*.5-.03])y(i,.032,.038,S-.05,n.iron,E,v+M,S*.5+.01),y(i,.028,.028,S-.05,n.iron,E,v+.09,S*.5+.01)}function ig(i,t){const u=.41999999999999993,d=1.14-.16,h=new ln;h.moveTo(-1.52,-1.14),h.lineTo(-1.52,u+.04),h.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),h.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,u+.04),h.lineTo(1.52,-1.14),h.lineTo(1.36,-1.14),h.lineTo(1.36,u),h.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),h.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,u),h.lineTo(-1.36,-1.14),h.closePath();const a=new G(new Cn(h,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);a.position.set(0,0,.02),a.castShadow=!0,a.receiveShadow=!0,i.add(a);const f=new ln;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,u),f.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),f.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,u),f.closePath();const g=new qn(f,22),x=g.attributes.position,p=g.attributes.uv,m=d+.12- -1.14;for(let T=0;T<x.count;T++){const D=(x.getX(T)+1.36)/2.72,U=(x.getY(T)+1.14)/m;p.setXY(T,D,U)}p.needsUpdate=!0;const S=new G(g,t.c12LoggiaVaultMat);S.position.set(0,0,.036),i.add(S),y(i,.09,u+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+u)*.5,.068),y(i,.09,u+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+u)*.5,.068);const M=3.14,v=.62;y(i,M,.14,v,t.c12DoorStone,0,-1.14-.05,v*.5+.02,!0),y(i,M+.06,.06,v+.04,t.c12DoorStone,0,-1.14-.02,v*.5+.02,!0);const C=7;for(let T=0;T<C;T++){const U=-1.36+T/(C-1)*2.72;y(i,.16,.16,.46,t.c12DoorStone,U,-1.14-.18,.25,!0),y(i,.14,.16,.28,t.c12DoorStone,U,-1.14-.3,.16,!0)}const b=.96,E=-1.14+.02,P=v-.05;y(i,M-.06,.042,.042,t.iron,0,E+b,P),y(i,M-.06,.032,.032,t.iron,0,E+b-.15,P),y(i,M-.06,.032,.032,t.iron,0,E+.12,P);const w=17;for(let T=0;T<w;T++){const D=T/(w-1),U=(D-.5)*(M-.16),F=Math.sin(D*Math.PI)*.065;if(y(i,.024,b,.024,t.iron,U,E+b*.5,P+F),T%2===1&&T<w-1){const W=new G(new ri(.068,.012,6,12),t.iron);W.position.set(U,E+b-.075,P+F),i.add(W)}}const _=new G(new ri(.22,.016,6,16),t.iron);_.position.set(0,E+b*.52,P+.075),i.add(_);for(const T of[-1.53,M*.5-.04])y(i,.038,.042,v-.06,t.iron,T,E+b,v*.5+.01),y(i,.032,.032,v-.06,t.iron,T,E+.12,v*.5+.01),y(i,.024,b,.024,t.iron,T,E+b*.5,v*.5+.01)}function Al(i,t,e,n,o,s,r,c,l){const u=-t.lenV*.5+.92,d=-.35,h=d-u,a=(u+d)*.5,f=1.56,g=n+.05,x=n+1.88,p=n+Math.min(o-.55,2.78),m=x-g,S=new me;S.position.set(t.cx+e*t.ux+a*t.vx,0,t.cz+e*t.uz+a*t.vz),S.rotation.y=l;const M=h*.5;y(S,f,m,h,s,0,g+m*.5,0,!0,!0);const v=1.24,C=1.06,b=n+1.28;y(S,v+.16,C+.16,.1,c.c12DarkTimber,0,b,M+.04,!0),y(S,v,C,.06,c.darkGlass,0,b,M+.08),y(S,.05,C,.075,c.c12DarkTimber,0,b,M+.095),y(S,v+.22,.1,.14,c.c12DarkTimber,0,b-C*.5-.05,M+.08);const E=f*.5+.04,P=new qn((()=>{const tt=new ln;return tt.moveTo(-E,x-.04),tt.lineTo(E,x-.04),tt.lineTo(0,p),tt.closePath(),tt})()),w=c.c12DarkTimber.clone();w.side=on;const _=new G(P,w);_.position.z=M+.05,_.castShadow=!0,S.add(_);const T=_.clone();T.position.z=-h*.5,S.add(T);const D=.62,U=1.18,F=x-.12,W=M+D,H=-h*.5-.18,N=new qe,z=new Float32Array([-U,F,H,-U,F,W,0,p+.08,W,-U,F,H,0,p+.08,W,0,p+.08,H,U,F,W,U,F,H,0,p+.08,H,U,F,W,0,p+.08,H,0,p+.08,W]),Y=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);N.setAttribute("position",new Ue(z,3)),N.setAttribute("uv",new Ue(Y,2)),N.computeVertexNormals();const V=r.clone();V.side=on;const J=new G(N,V);J.castShadow=!0,J.receiveShadow=!0,S.add(J);const et=W-H,$=new G(new te(.075,.075,et+.14,6),c.c12DarkTimber);$.rotation.x=Math.PI/2,$.position.set(0,p+.12,(W+H)*.5),S.add($);const k=Math.hypot(U,p+.08-F),st=Math.atan2(p+.08-F,U);for(const tt of[-1,1]){const at=new G(new he(k+.08,.14,.08),c.c12DarkTimber);at.position.set(tt*U*.5,(F+p+.08)*.5-.04,W+.01),at.rotation.z=-tt*st,at.castShadow=!0,S.add(at);const gt=new G(new he(.14,.16,.58),c.c12DarkTimber);gt.position.set(tt*(f*.5+.12),x-.18,M+.28),gt.castShadow=!0,S.add(gt);const Pt=new G(new he(.11,.42,.11),c.c12DarkTimber);Pt.position.set(tt*(f*.5+.08),x-.42,M+.18),Pt.rotation.x=-.58,S.add(Pt)}i.add(S)}function Cl(i,t,e,n,o,s,r){const c=new me;c.position.set(t,o,s),y(c,.05,.26,.05,r.iron,0,-.04,.03),y(c,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new G(new he(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,c.add(l);const u=e*.06,d=n-.04,h=new G(new nn(.17,.14,4),r.iron);h.rotation.y=Math.PI/4,h.position.set(u,0,d),c.add(h);const a=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new G(new he(.16,.21,.16),a);f.position.set(u,-.15,d),c.add(f);const g=new ai(16758880,0,18,1.7);return g.position.set(u,-.19,d+.14),c.add(g),i.add(c),{glassMat:a,light:g}}function og(i,t,e,n,o,s){const r=new Map;let c=null;const l=[];let u=-1/0;const d=t.parts.find(O=>O.id.endsWith("_part1")),h=t.parts.find(O=>O.id.endsWith("_part2")),a=t.parts.find(O=>O.id.endsWith("_part3")),f=t.parts.find(O=>O.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(O=>O.id.endsWith("_part5")),x=t.parts.find(O=>O.id.endsWith("_part6")),p=new Set([f,g,x].filter(Boolean));let m=-1,S=-1;for(let O=0;O<f.exterior.length;O++){const ut=f.exterior[O],bt=f.exterior[(O+1)%f.exterior.length],vt=bt[0]-ut[0],_t=bt[1]-ut[1],Dt=Math.hypot(vt,_t);-vt/(Dt||1)>.7&&Dt>S&&(S=Dt,m=O)}const M=f.exterior[m],v=f.exterior[(m+1)%f.exterior.length],C=v[0]-M[0],b=v[1]-M[1],E=Math.hypot(C,b),P=b/E,w=-C/E,_=e(v[0],v[1]),T=e(M[0],M[1]),D=Math.max(_,T)+9.55,F=Math.min(...[...p].flatMap(O=>O.exterior.map(([ut,bt])=>e(ut,bt))))-3.6,H=(h?Math.max(...h.exterior.map(([O,ut])=>e(O,ut))):8.73)+5.75,z=(a?Math.max(...a.exterior.map(([O,ut])=>e(O,ut))):8.89)+1.55,V=(d?Math.max(...d.exterior.map(([O,ut])=>e(O,ut))):7.99)+4.9,J=new St({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),et=new St({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),$=$n(n.roofs[1],1,1);for(const O of t.parts){const ut=O.exterior;if(!ut||ut.length<3)continue;const bt=ut.map(([Rt,$t])=>e(Rt,$t)),vt=Math.min(...bt),_t=p.has(O),Dt=_t?F:vt-3.6;let At;_t?At=D:O===h?At=H:O===a?At=z:O===d?At=V:At=vt+4.5,At>u&&(u=At),ti(s,t.id,O);for(let Rt=0;Rt<ut.length;Rt++){const $t=ut[Rt],le=ut[(Rt+1)%ut.length],ce=Math.hypot(le[0]-$t[0],le[1]-$t[1]);if(ce<.05)continue;const pe=O===f&&Rt===m,re=`${O.id}_e${Rt}`,qt=(le[1]-$t[1])/ce,Ae=-(le[0]-$t[0])/ce,ve=($t[0]+le[0])*.5,Te=($t[1]+le[1])*.5,ze=e(ve,Te),Oe=pe?3.2:3.6,Xe=pe?J:et,De=cn($t,le,Dt,At,Oe,!1),Ge=new G(De,Xe);Ge.castShadow=!0,Ge.receiveShadow=!0,Ge.userData={buildingId:t.id,wallKey:re,isMainFacade:pe},i.add(Ge),o.push(Ge);const Qe=cn($t,le,ze-.15,At,Oe,!0),sn=new G(Qe,new St({visible:!1}));sn.position.set(qt*.04,0,Ae*.04),sn.visible=!1,sn.userData={buildingId:t.id,wallKey:re,isPhotoOverlay:!0},i.add(sn);const rn=new me;if(rn.userData={buildingId:t.id,wallKey:re,isFacadeDetail:!0,isMainDetail:pe},!pe&&!(O===f&&Rt===3||O===g&&(Rt===0||Rt===2)||O===x&&Rt===0||O===a&&(Rt===1||Rt===2||Rt===3)||O===h&&(Rt===4||Rt===5)||O===d&&(Rt===1||Rt===2||Rt===3))&&!(O===f&&Rt===0||O===g&&Rt===3||O===x&&Rt===3)&&!(O===h&&Rt===1)&&!(O===a&&Rt===0)&&!(O===f&&Rt===2)&&ce>=3.8&&O!==a){const pn=(e($t[0],$t[1])+e(le[0],le[1]))*.5;eg(rn,$t,le,pn,At,Math.min(O.floors,3),n)}i.add(rn);const dn={wallKey:re,label:pe?`Fachada principal (Sur) · ${ce.toFixed(1).replace(".",",")} m`:Yn(qt,Ae,ce),mesh:Ge,overlayMesh:sn,decGroup:rn,width:ce,height:At-(ze-.15),midX:ve,midZ:Te,midGroundY:ze,nx:qt,nz:Ae,hasPhoto:!1,photoDataUrl:null};r.set(re,dn),pe&&(c=dn)}}const k=c.decGroup,{fYaw:st,placeOnFacade:tt,groundAtS:at}=fn(M,v,P,w,e),gt=Math.min(_,T)-.55,Pt=D-.36,Mt=24,Et=(Pt-gt)/Mt;for(let O=0;O<Mt;O++){const ut=O%2===0?n.c12QuoinRed:n.c12WhiteTrim,bt=gt+(O+.5)*Et,vt=Et*.99,_t=tt(0,bt,0);y(_t,.62,vt,.09,ut,.31,0,.04,!0),y(_t,.09,vt,.3,ut,-.02,0,-.1,!0),k.add(_t);const Dt=tt(1,bt,0);y(Dt,.62,vt,.09,ut,-.31,0,.04,!0),y(Dt,.09,vt,.3,ut,.02,0,-.1,!0),k.add(Dt)}const dt=D-6.32,Z=D-3.22,I=tt(.5,dt,.035);y(I,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),k.add(I);const ht=tt(.5,Z,.035);y(ht,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),k.add(ht);const rt=tt(.5,D-.14,.24);y(rt,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),k.add(rt);const yt=tt(.5,D-.42,.06),wt=new G(new Ln(E-.1,.3),n.c12DentilMat);yt.add(wt),k.add(yt);const Ht=tt(.5,D-.18,.48),zt=new G(new te(.055,.055,E+.96,8),n.c12GutterMetal);zt.rotation.z=Math.PI/2,Ht.add(zt),k.add(Ht);const L=at(.946),R=D-.36,it=R-(L-.1),pt=tt(.946,(R+L-.1)*.5,.11);pt.add(new G(new te(.045,.045,it,8),n.c12GutterMetal)),k.add(pt);const xt=tt(.946,D-.27,.29),ft=new G(new te(.042,.042,.42,8),n.c12GutterMetal);ft.rotation.x=1.12,xt.add(ft),k.add(xt);const Xt=at(.015),Ot=R-(Xt-.1),Bt=tt(.015,(R+Xt-.1)*.5,.1);Bt.add(new G(new te(.036,.036,Ot,8),n.c12GutterMetal)),k.add(Bt);const se=D-4.76,Tt=D-1.78,Vt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const O of Vt){const ut=tt(O.s,at(O.s)+1.48,.02);kr(ut,O.gw,O.gh,!1,n),k.add(ut);const bt=tt(O.s,se,.02);kr(bt,O.uw,O.uh,!0,n),k.add(bt);const vt=tt(O.s,Tt,.02);kr(vt,O.uw,O.uh,!0,n),k.add(vt)}const kt=.475,ie=at(kt),Ft=tt(kt,ie,.02),lt=1.22,It=2.34;y(Ft,.2,It+.14,.14,n.c12DoorStone,-lt*.5-.1,(It+.14)*.5-.12,.06,!0),y(Ft,.2,It+.14,.14,n.c12DoorStone,lt*.5+.1,(It+.14)*.5-.12,.06,!0),y(Ft,lt+.4,.22,.15,n.c12DoorStone,0,It+.02,.065,!0),y(Ft,lt,It,.05,n.belfryDark,0,It*.5-.1,.032),y(Ft,lt-.1,It-.08,.05,n.c12DarkTimber,0,It*.5-.1,.045),y(Ft,lt*.5-.12,It*.42,.03,n.belfryDark,-lt*.24,It*.65,.062),y(Ft,lt*.5-.12,It*.42,.03,n.belfryDark,lt*.24,It*.65,.062),y(Ft,lt+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),y(Ft,.36,.18,.04,n.c12Plaque11A,0,It+.28,.055),k.add(Ft);const Nt=tt(kt,dt+1.38,.02);ng(Nt,1.46,2.46,n),k.add(Nt);const B=tt(kt,Z+1.32,.02);ig(B,n),k.add(B);const ot=(M[0]-v[0])/E,K=(M[1]-v[1])/E,nt=-P,Q=-w,mt=[...p].flatMap(O=>O.exterior);let Ct=1/0,Jt=-1/0,Wt=1/0,Yt=-1/0;for(const[O,ut]of mt){const bt=O*ot+ut*K,vt=O*nt+ut*Q;bt<Ct&&(Ct=bt),bt>Jt&&(Jt=bt),vt<Wt&&(Wt=vt),vt>Yt&&(Yt=vt)}const de={cx:(Ct+Jt)*.5*ot+(Wt+Yt)*.5*nt,cz:(Ct+Jt)*.5*K+(Wt+Yt)*.5*Q,ux:ot,uz:K,vx:nt,vz:Q,lenU:Jt-Ct,lenV:Yt-Wt},oe=Math.min(3.5,Math.max(1.5,de.lenV*.5*.64));_i(i,de,D,.64,$,et,n,-1,!1),Al(i,de,(.24-.5)*de.lenU,D,oe,et,$,n,st),Al(i,de,(.77-.5)*de.lenU,D,oe,et,$,n,st);const ge=(g&&r.get(`${g.id}_e3`)||c).decGroup,Qt=[33.54,-37.32],ee=[31.21,-27.17],xe=Math.hypot(ee[0]-Qt[0],ee[1]-Qt[1]),Pe=(ee[1]-Qt[1])/xe,Gt=-(ee[0]-Qt[0])/xe,_e=fn(Qt,ee,Pe,Gt,e),fe=_e.groundAtS(.42),be=D+2.45,Fe=_e.placeOnFacade(.42,(be+fe-.1)*.5,.1);Fe.add(new G(new te(.045,.045,be-(fe-.1),8),n.c12GutterMetal)),ge.add(Fe);const Lt=.62,Zt=_e.groundAtS(Lt),Kt=_e.placeOnFacade(Lt,Zt,.03);y(Kt,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),y(Kt,1.04,2.12,.08,n.belfryDark,0,1.02,.03),y(Kt,.96,2.04,.05,n.c12DarkTimber,0,1,.045),ge.add(Kt);const Me=_e.groundAtS(.77),Ie=_e.placeOnFacade(.77,Me+1.35,.03);y(Ie,.4,.9,.08,n.c12DoorStone,0,0,.02),y(Ie,.26,.78,.08,n.belfryDark,0,0,.035),ge.add(Ie);const Ut=_e.placeOnFacade(Lt,se,.03);y(Ut,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),y(Ut,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),y(Ut,.88,1.66,.07,n.belfryDark,0,0,.025),y(Ut,.78,1.56,.04,n.darkGlass,0,0,.04),y(Ut,.92,.03,.03,n.iron,0,-.45,.1),ge.add(Ut);const A=_e.placeOnFacade(Lt,Tt-.1,.03);y(A,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),y(A,1.1,2.04,.07,n.belfryDark,0,0,.025),y(A,1,1.94,.04,n.c12DarkTimber,0,0,.042),y(A,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),y(A,1.26,.036,.036,n.iron,0,-.06,.36),y(A,1.26,.03,.03,n.iron,0,-.92,.36);for(let O=0;O<9;O++){const ut=(O/8-.5)*1.18;y(A,.022,.94,.022,n.iron,ut,-.52,.36)}for(const O of[-.61,.61])y(A,.03,.036,.36,n.iron,O,-.06,.18);ge.add(A);const X=_e.placeOnFacade(.56,D+1.25,.03);y(X,.78,.14,.12,n.c12DoorStone,0,.55,.04),y(X,.6,.98,.07,n.belfryDark,0,0,.03),ge.add(X);const j=_e.placeOnFacade(.96,_e.groundAtS(.96)+3.45,.04);l.push(Cl(j,0,1,.58,0,0,n)),ge.add(j);const ct=r.get(`${f.id}_e2`);if(ct){const O=f.exterior[2],ut=f.exterior[3],bt=Math.hypot(ut[0]-O[0],ut[1]-O[1]),vt=fn(O,ut,(ut[1]-O[1])/bt,-(ut[0]-O[0])/bt,e),_t=vt.placeOnFacade(.75,vt.groundAtS(.75)+3.85,.04);l.push(Cl(_t,0,-1,.56,0,0,n)),ct.decGroup.add(_t)}if(h){const O=h.exterior[5],ut=h.exterior[0],bt=Math.hypot(ut[0]-O[0],ut[1]-O[1]),vt=(ut[0]-O[0])/bt,_t=(ut[1]-O[1])/bt,Dt=-_t,At=vt;let Rt=1/0,$t=-1/0,le=1/0,ce=-1/0;for(const[qt,Ae]of h.exterior){const ve=qt*vt+Ae*_t,Te=qt*Dt+Ae*At;ve<Rt&&(Rt=ve),ve>$t&&($t=ve),Te<le&&(le=Te),Te>ce&&(ce=Te)}const pe={cx:(Rt+$t)*.5*vt+(le+ce)*.5*Dt,cz:(Rt+$t)*.5*_t+(le+ce)*.5*At,ux:vt,uz:_t,vx:Dt,vz:At,lenU:$t-Rt,lenV:ce-le};_i(i,pe,H,.62,$,et,n,-1,!1);const re=r.get(`${h.id}_e1`);if(re){const qt=h.exterior[1],Ae=h.exterior[2],ve=Math.hypot(Ae[0]-qt[0],Ae[1]-qt[1]),Te=fn(qt,Ae,(Ae[1]-qt[1])/ve,-(Ae[0]-qt[0])/ve,e);for(const Xe of[.28,.72]){const De=Te.groundAtS(Xe),Ge=Te.placeOnFacade(Xe,De+3.05,.03);y(Ge,1.06,.16,.12,n.c12DoorStone,0,1,.04),y(Ge,.94,1.85,.07,n.belfryDark,0,0,.03),y(Ge,.88,1.78,.05,n.c12DarkTimber,0,0,.045),re.decGroup.add(Ge);const Qe=Te.placeOnFacade(Xe,De+.9,.03);y(Qe,.94,1.45,.07,n.belfryDark,0,0,.03),re.decGroup.add(Qe)}const ze=Te.placeOnFacade(.5,H+.85,.03);y(ze,.28,.72,.07,n.belfryDark,0,0,.03),re.decGroup.add(ze);const Oe=Te.placeOnFacade(.5,Te.groundAtS(.5)+.65,.35);y(Oe,ve*.82,.04,.04,n.iron,0,.5,0),y(Oe,ve*.82,.035,.035,n.iron,0,-.35,0);for(let Xe=0;Xe<19;Xe++){const De=(Xe/18-.5)*(ve*.8);y(Oe,.022,.88,.022,n.iron,De,.08,0)}re.decGroup.add(Oe)}}if(a){const O=new ln;a.exterior.forEach(([_t,Dt],At)=>{At===0?O.moveTo(_t,-Dt):O.lineTo(_t,-Dt)}),O.closePath();const ut=new qn(O);ut.rotateX(-Math.PI/2);const bt=new G(ut,n.c12DoorStone);bt.position.y=z+.02,bt.receiveShadow=!0,i.add(bt);const vt=r.get(`${a.id}_e0`);if(vt){const _t=a.exterior[0],Dt=a.exterior[1],At=Math.hypot(Dt[0]-_t[0],Dt[1]-_t[1]),$t=fn(_t,Dt,(Dt[1]-_t[1])/At,-(Dt[0]-_t[0])/At,e).placeOnFacade(.5,z+.56,.08);y($t,At-.14,.04,.04,n.iron,0,.52,0),y($t,At-.14,.035,.035,n.iron,0,-.46,0);const le=15;for(let ce=0;ce<le;ce++){const pe=(ce/(le-1)-.5)*(At-.24);y($t,.024,1.06,.024,n.iron,pe,.02,0)}vt.decGroup.add($t)}}return d&&is(i,d.exterior,V,$,3.2),{walls:r,mainFacade:c,buildingMaxY:Math.max(u,D+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function sg(i,t,e,n,o,s,r){const[c,l]=t,[u,d]=e,h=u-c,a=d-l,f=Math.hypot(h,a);if(f<3.8||s<1)return;const g=a/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.5;if(!(M+.95>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new me;b.position.set(c+h*C+g*.03,M,l+a*C+x*.03),b.rotation.y=p,y(b,1,1.32,.08,r.c13CutStone,0,0,.02),y(b,.74,1.08,.05,r.c13WoodFrame,0,0,.055),y(b,.58,.92,.04,r.darkGlass,0,0,.072),i.add(b)}}}function rg(i,t,e,n){const o=new me;y(o,.06,.34,.05,n.iron,0,-.05,.03),y(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new G(new he(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,c=e-.04,l=new G(new ri(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const u=new G(new nn(.19,.16,4),n.iron);u.rotation.y=Math.PI/4,u.position.set(r,.02,c),o.add(u);const d=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new G(new te(.11,.08,.26,4),d);h.rotation.y=Math.PI/4,h.position.set(r,-.15,c),o.add(h);const a=new G(new te(.085,.04,.06,4),n.iron);a.rotation.y=Math.PI/4,a.position.set(r,-.3,c),o.add(a);const f=new ai(16758880,0,20,1.65);return f.position.set(r,-.22,c+.2),o.add(f),i.add(o),{glassMat:d,light:f}}function ag(i,t,e,n,o){y(i,.16,.1,.56,o,t,e+.1,n,!0),y(i,.15,.1,.4,o,t,e,n-.08,!0),y(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function Rl(i,t,e,n,o,s,r){y(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);ag(i,x,-.26,e*.48,r.c13CutStone)}const c=o*.5;y(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),y(i,n+.08,o+.04,.06,r.belfryDark,0,c,.025),y(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,c,.04),y(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,c,.04);const l=o*.88,u=r.c13RolledShutter.clone();u.map=r.c13RolledShutter.map.clone(),u.map.repeat.set(1,1.8),u.map.needsUpdate=!0,y(i,n-.1,l,.05,u,0,o-l*.5,.045),y(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const d=.96,h=e-.02,a=t-.06;y(i,a,.034,.034,r.iron,0,d,h),y(i,a,.024,.024,r.iron,0,d-.16,h),y(i,a,.026,.026,r.iron,0,.19,h),y(i,a,.028,.028,r.iron,0,.04,h);const f=Math.max(9,Math.round(a*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(a-.06);if(y(i,.018,d-.04,.018,r.iron,x,d*.5,h),g<f-1&&g%2===0){const p=x+(a-.06)/((f-1)*2),m=new G(new ri(.052,.008,5,10),r.iron);m.position.set(p,.115,h),i.add(m)}}for(const g of[-a*.5+.01,a*.5-.01]){y(i,.026,.032,e-.04,r.iron,g,d,e*.5+.01),y(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const p=.14+x/3*(e-.2);y(i,.018,d-.04,.018,r.iron,g,d*.5,p)}}}function Vr(i,t,e,n,o){if(y(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),y(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),y(i,t,e,.06,o.belfryDark,0,0,.022),y(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),y(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),y(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),y(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),y(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),y(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),y(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,y(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function cg(i,t,e,n,o,s){const c=t.lenU*.5+.58,l=t.lenV*.5+.58,u=Math.max(1.2,c-l),d=(Pt,Mt,Et)=>[t.cx+Pt*t.ux+Mt*t.vx,Et,t.cz+Pt*t.uz+Mt*t.vz],h=d(-u,0,e+n),a=d(+u,0,e+n),f=d(-c,+l,e-.14),g=d(-c,-l,e-.14),x=d(+c,+l,e-.14),p=d(+c,-l,e-.14),m=Math.hypot(l,n+.14),S=c*2/3,M=u*2/3,v=l*2/3,C=m/2.4,b=(S-M)*.5,E=new qe,P=new Float32Array([...g,...f,...h,...x,...p,...a,...f,...x,...a,...f,...a,...h,...p,...g,...h,...p,...h,...a]),w=new Float32Array([0,0,v,0,v*.5,C,0,0,v,0,v*.5,C,0,0,S,0,b+M,C,0,0,b+M,C,b,C,0,0,S,0,b+M,C,0,0,b+M,C,b,C]);E.setAttribute("position",new Ue(P,3)),E.setAttribute("uv",new Ue(w,2)),E.computeVertexNormals();const _=o.clone();_.side=on;const T=new G(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const D=(Pt,Mt,Et,dt=s.iron)=>{const Z=new q(...Pt),I=new q(...Mt),ht=new q().subVectors(I,Z),rt=new G(new te(Et,Et,ht.length()+.08,6),dt);rt.position.copy(Z).add(I).multiplyScalar(.5),rt.quaternion.setFromUnitVectors(new q(0,1,0),ht.normalize()),i.add(rt)};D(h,a,.11,s.darkTimber),D(h,g,.075,s.darkTimber),D(h,f,.075,s.darkTimber),D(a,p,.075,s.darkTimber),D(a,x,.075,s.darkTimber),D(g,f,.06,s.iron),D(f,x,.055,s.iron);const U=new me;U.position.set(t.cx,e-.11,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),y(U,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(U);const F=-c+1.45,W=d(F,.05,e+.56),H=new me;H.position.set(W[0],W[1],W[2]),H.rotation.y=Math.atan2(-t.ux,-t.uz);const N=1.72,z=1.24,Y=1.9;y(H,N,z,Y,s.c13DormerPlaster,0,z*.5,-Y*.35,!0,!0);const V=Y*.15;y(H,1.02,.86,.06,s.c13WoodFrame,0,z*.52,V+.01),y(H,.82,.68,.04,s.darkGlass,0,z*.52,V+.032),y(H,.035,.68,.05,s.c13WoodFrame,0,z*.52,V+.048),y(H,1.12,.09,.12,s.c13CutStone,0,z*.52-.45,V+.04);const J=N*.5+.24,et=.52;for(const Pt of[-1,1]){const Mt=Math.hypot(J,et),Et=new G(new he(Mt,.09,Y+.42),_);Et.position.set(Pt*J*.5,z+et*.5,-Y*.32),Et.rotation.z=-Pt*Math.atan2(et,J),Et.castShadow=!0,H.add(Et)}const $=new ln;$.moveTo(-N*.5,0),$.lineTo(N*.5,0),$.lineTo(0,et-.04),$.closePath();const k=new G(new qn($),s.c13DormerPlaster);k.position.set(0,z,V+.01),H.add(k),i.add(H);const st=d(-u+.6,-2.55,e+1.35),tt=new G(new te(.11,.13,.9,8),s.iron);tt.position.set(st[0],st[1],st[2]),tt.castShadow=!0,i.add(tt);const at=d(.6,-l+1.2,e+2.65),gt=new G(new te(.02,.025,2.2,6),s.iron);gt.position.set(at[0],at[1],at[2]),i.add(gt);for(const[Pt,Mt]of[[.75,.9],[.45,.6]]){const Et=new G(new he(Mt,.022,.022),s.iron);Et.position.set(at[0],at[1]+Pt,at[2]),i.add(Et)}}function lg(i,t,e,n,o,s){const r=new Map;let c=null;const l=[];let u=-1/0;const d=t.parts.find(Gt=>Gt.id.endsWith("_part1")),h=t.parts.find(Gt=>Gt.id.endsWith("_part2")),a=t.parts.find(Gt=>Gt.id.endsWith("_part3")),f=t.parts.find(Gt=>Gt.id.endsWith("_part4")),g=new Set([d,h,f].filter(Boolean));for(const Gt of t.parts)Gt.exterior&&Gt.exterior.length>=3&&ti(s,t.id,Gt);const x=d.exterior[3],p=h.exterior[4],m=p[0]-x[0],S=p[1]-x[1],M=Math.hypot(m,S),v=S/M,C=-m/M,b=x[0],E=x[1],P=m/M,w=S/M,_=(Gt,_e,fe)=>[b+Gt*P+_e*v,fe,E+Gt*w+_e*C],T=e(x[0],x[1]),D=e(p[0],p[1]),U=(T+D)*.5,F=Math.max(D,T)+7.6;u=F+3.2;const H=Math.min(...[...g].flatMap(Gt=>Gt.exterior.map(([_e,fe])=>e(_e,fe))))-3.6,N=19.45,z=22.35,Y=-1.6,V=5.95,J=-9.6,et=Gt=>Gt>=Y?z-(Gt-Y)/(V-Y)*(z-N):z-(Y-Gt)/(Y-J)*(z-N),$=new St({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),k=new St({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),st=new St({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),tt=new St({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),at=$n(n.c13WarmRoof,1,1),gt=(Gt,_e,fe,be,Fe,Lt,Zt,Kt,Me=!1)=>{const Ie=Math.hypot(be[0]-fe[0],be[1]-fe[1]),Ut=(be[1]-fe[1])/Ie,A=-(be[0]-fe[0])/Ie,X=(fe[0]+be[0])*.5,j=(fe[1]+be[1])*.5,ct=e(X,j),O=cn(fe,be,Fe,Lt,Kt,!1),ut=new G(O,Zt);ut.castShadow=!0,ut.receiveShadow=!0,ut.userData={buildingId:t.id,wallKey:Gt,isMainFacade:Me},i.add(ut),o.push(ut);const bt=cn(fe,be,ct-.15,Lt,Kt,!0),vt=new G(bt,new St({visible:!1}));vt.position.set(Ut*.04,0,A*.04),vt.visible=!1,vt.userData={buildingId:t.id,wallKey:Gt,isPhotoOverlay:!0},i.add(vt);const _t=new me;_t.userData={buildingId:t.id,wallKey:Gt,isFacadeDetail:!0,isMainDetail:Me},i.add(_t);const Dt={wallKey:Gt,label:_e,mesh:ut,overlayMesh:vt,decGroup:_t,width:Ie,height:Lt-(ct-.15),midX:X,midZ:j,midGroundY:ct,nx:Ut,nz:A,hasPhoto:!1,photoDataUrl:null};return r.set(Gt,Dt),Dt};c=gt("main_front_nne",`Fachada principal (Norte) · ${M.toFixed(1).replace(".",",")} m`,x,p,H,F,$,3.6,!0);const Pt=new Map([[d,new Set([3,4,5])],[f,new Set([1,2,3,4])],[h,new Set([2,3,4])]]);for(const Gt of[d,f,h]){const _e=Gt.exterior,fe=Pt.get(Gt);for(let be=0;be<_e.length;be++){if(fe.has(be))continue;const Fe=_e[be],Lt=_e[(be+1)%_e.length],Zt=Math.hypot(Lt[0]-Fe[0],Lt[1]-Fe[1]);if(Zt<.05)continue;const Kt=(Lt[1]-Fe[1])/Zt,Me=-(Lt[0]-Fe[0])/Zt,Ie=Gt===d&&(be===1||be===2),Ut=gt(`${Gt.id}_e${be}`,Ie?`Fachada lateral Oeste · ${Zt.toFixed(1).replace(".",",")} m`:Yn(Kt,Me,Zt),Fe,Lt,H,F,Ie?k:$,Ie?4.4:3.6,!1);if(Ie){const A=fn(Fe,Lt,Kt,Me,e),X=(e(Fe[0],Fe[1])+e(Lt[0],Lt[1]))*.5,j=A.placeOnFacade(.5,X+.15,.025);y(j,Zt+.04,1.3,.04,n.c13PlinthGrey,0,0,0),Ut.decGroup.add(j);const ct=Math.max(4,Math.round(Zt/.85));for(let O=0;O<ct;O++){const ut=(O+.5)/ct,bt=A.placeOnFacade(ut,F-.34,.18);y(bt,.16,.22,.38,n.c13CutStone,0,.06,0,!0),y(bt,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),Ut.decGroup.add(bt)}if(be===2){const ut=A.groundAtS(.42);for(const At of[ut+2.05,ut+5.15]){const Rt=A.placeOnFacade(.42,At,.02);y(Rt,.92,1.38,.08,n.c13CutStone,0,0,.02),y(Rt,.72,1.18,.06,n.belfryDark,0,0,.04),y(Rt,.62,1.06,.04,n.darkGlass,0,0,.056),Ut.decGroup.add(Rt)}const bt=A.groundAtS(.06),vt=A.placeOnFacade(.06,bt+3.95,.04);l.push(rg(vt,0,.62,n)),Ut.decGroup.add(vt);const _t=A.placeOnFacade(.09,bt+2.05,.03);y(_t,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),Ut.decGroup.add(_t);const Dt=A.placeOnFacade(.06,bt+3.6,.04);Dt.add(new G(new te(.025,.025,7.6,6),n.iron)),Ut.decGroup.add(Dt)}}else if(Zt>=4){const A=(e(Fe[0],Fe[1])+e(Lt[0],Lt[1]))*.5;sg(Ut.decGroup,Fe,Lt,A,F,3,n)}}}const Mt=c.decGroup,Et=fn(x,p,v,C,e),dt=U+3.68,Z=U+1.3,I=Et.placeOnFacade(.5,dt,.04);y(I,M+.12,.24,.09,n.c13CutStone,0,0,0,!0),Mt.add(I);const ht=Et.placeOnFacade(.5,F-.16,.06);y(ht,M+.18,.22,.13,n.c13CutStone,0,0,0,!0),Mt.add(ht);const rt=dt+.28,yt=Et.placeOnFacade(.19,rt,.01);Rl(yt,1.48,.58,1.02,2.24,2,n),Mt.add(yt);const wt=Et.placeOnFacade(.49,rt+1.47,.01);Vr(wt,1.04,1.54,.18,n),Mt.add(wt);const Ht=Et.placeOnFacade(.78,rt,.01);Rl(Ht,2.08,.64,1.3,2.26,3,n),Mt.add(Ht);const zt=Et.placeOnFacade(.19,Z+1.05,.01);Vr(zt,.84,2.1,0,n),Mt.add(zt);const L=Et.placeOnFacade(.49,Z,.01);y(L,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),y(L,1.08,2.18,.06,n.belfryDark,0,1.09,.025),y(L,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),y(L,.025,1.94,.02,n.belfryDark,0,.99,.068),y(L,.04,.14,.04,n.iron,-.34,.98,.082),y(L,.98,.22,.035,n.darkGlass,0,2.02,.045),y(L,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),Mt.add(L);const R=Et.placeOnFacade(.78,Z+.84,.01);Vr(R,1.12,1.58,.4,n),Mt.add(R);const it=Et.placeOnFacade(.91,T+1.05,.02);y(it,.42,.42,.06,n.c13CutStone,0,0,.01),y(it,.34,.34,.04,n.c13MeterBox,0,0,.035),Mt.add(it);const pt=new me,xt=1.38,ft=Math.min(T,D)-.55,Xt=(.08-.5)*M,Ot=(.34-.5)*M,Bt=(.56-.5)*M,se=(.76-.5)*M,Tt=Z+.56,Vt=Z-.88,kt=new ln;kt.moveTo(Xt,ft),kt.lineTo(se,ft),kt.lineTo(se,Vt),kt.lineTo(Bt,Tt),kt.lineTo(Ot,Tt),kt.lineTo(Xt,Vt+.14),kt.closePath();const ie=new Cn(kt,{depth:.28,bevelEnabled:!1}),Ft=ie.attributes.position,lt=ie.attributes.uv;for(let Gt=0;Gt<Ft.count;Gt++)lt.setXY(Gt,Ft.getX(Gt)/3,Ft.getY(Gt)/2.2);lt.needsUpdate=!0;const It=new G(ie,st);It.position.z=xt-.28,It.castShadow=!0,It.receiveShadow=!0,pt.add(It);const Nt=(Gt,_e,fe,be)=>{const Fe=fe-Gt,Lt=be-_e,Zt=Math.hypot(Fe,Lt),Kt=new G(new he(Zt+.08,.11,.34),n.c13CutStone);Kt.position.set((Gt+fe)*.5,(_e+be)*.5+.04,xt-.14),Kt.rotation.z=Math.atan2(Lt,Fe),Kt.castShadow=!0,Kt.receiveShadow=!0,pt.add(Kt)};Nt(Xt,Vt+.14,Ot,Tt),Nt(Ot,Tt,Bt,Tt),Nt(Bt,Tt,se,Vt);const B=Bt-Ot;y(pt,B+.04,Z-ft,xt-.26,st,(Ot+Bt)*.5,(Z+ft)*.5,(xt-.26)*.5,!0,!0),y(pt,B+.06,.09,xt-.24,n.c13CutStone,(Ot+Bt)*.5,Z-.02,(xt-.24)*.5,!1,!0);const ot=7,K=(se-Bt)/ot,nt=(Z-T)/ot;for(let Gt=0;Gt<ot;Gt++){const _e=Bt+(Gt+.5)*K,fe=Z-(Gt+1)*nt;y(pt,K+.04,fe-ft,xt-.26,n.c13CutStone,_e,(fe+ft)*.5,(xt-.26)*.5,!0,!0)}const Q=6,mt=(Ot-Xt)/Q,Ct=(Z-D)/Q;for(let Gt=0;Gt<Q;Gt++){const _e=Ot-(Gt+.5)*mt,fe=Z-(Gt+1)*Ct;y(pt,mt+.04,fe-ft,xt-.26,n.c13CutStone,_e,(fe+ft)*.5,(xt-.26)*.5,!0,!0)}y(pt,.38,Vt+.16-ft,.38,n.c13CutStone,se+.04,(Vt+.16+ft)*.5,xt-.16,!0,!0),y(pt,.44,.09,.44,n.c13CutStone,se+.04,Vt+.2,xt-.16,!0);const Jt=Et.placeOnFacade(.5,0,0);Jt.add(pt),Mt.add(Jt);const Wt=-v,Yt=-C,de=-P,oe=-w,ne=[...g].flatMap(Gt=>Gt.exterior);let ge=1/0,Qt=-1/0,ee=1/0,xe=-1/0;for(const[Gt,_e]of ne){const fe=Gt*Wt+_e*Yt,be=Gt*de+_e*oe;fe<ge&&(ge=fe),fe>Qt&&(Qt=fe),be<ee&&(ee=be),be>xe&&(xe=be)}const Pe={cx:(ge+Qt)*.5*Wt+(ee+xe)*.5*de,cz:(ge+Qt)*.5*Yt+(ee+xe)*.5*oe,ux:Wt,uz:Yt,vx:de,vz:oe,lenU:Qt-ge,lenV:xe-ee};if(cg(i,Pe,F,2.55,at,n),a){const Gt=a.exterior,fe=Math.min(...Gt.map(([Re,Ye])=>e(Re,Ye)))-3.6;for(let Re=0;Re<Gt.length;Re++){if(Re===1)continue;const Ye=Gt[Re],Ke=Gt[(Re+1)%Gt.length],an=Math.hypot(Ke[0]-Ye[0],Ke[1]-Ye[1]);if(an<.05)continue;const dn=(Ke[1]-Ye[1])/an,pn=-(Ke[0]-Ye[0])/an;if(Re===2){const mn=et(0);gt(`${a.id}_e2`,Yn(dn,pn,an),Ye,Ke,fe,mn,$,3.6);continue}if(Re===3){const mn=et(5.32),vn=fn(Ye,Ke,dn,pn,e),Vn=vn.groundAtS(.5),Mn=18.02,we=gt(`${a.id}_e3`,`Pajar / cobertizo (Oeste) · ${an.toFixed(1).replace(".",",")} m`,Ye,Ke,Mn,mn,tt,4),ae=1.35,Ee=[Ye[0]-dn*ae,Ye[1]-pn*ae],Le=[Ke[0]-dn*ae,Ke[1]-pn*ae],Ce=cn(Ee,Le,fe,Mn+.05,3.5,!1),wn=new G(Ce,$);wn.receiveShadow=!0,wn.castShadow=!0,i.add(wn);for(const[A0,C0]of[[Ye,Ee],[Le,Ke]]){const R0=cn(A0,C0,fe,Mn+.05,3.5,!1),ir=new G(R0,st);ir.material=st.clone(),ir.material.side=on,i.add(ir)}const bn=vn.placeOnFacade(.5,Mn,-.45);y(bn,an+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),y(bn,an+.18,.09,.36,at,0,.05,.62,!0),we.decGroup.add(bn);const In=vn.placeOnFacade(.76,Mn+1.5,.02);y(In,2.55,3.1,.06,$,0,0,0),we.decGroup.add(In);const On=vn.placeOnFacade(.31,Mn+.88,.03);y(On,.88,1.76,.08,n.belfryDark,0,0,.01),y(On,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),y(On,.96,.14,.12,n.darkTimber,0,.92,.04),we.decGroup.add(On);const Tn=vn.placeOnFacade(.72,Mn+1.08,.05);y(Tn,1.88,2.18,.09,n.belfryDark,0,0,.01),y(Tn,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const Zn=new me;Zn.position.set(.92,0,.08),Zn.rotation.y=-.28,y(Zn,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),y(Zn,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),y(Zn,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),Tn.add(Zn),y(Tn,2.04,.16,.14,n.darkTimber,0,1.15,.04),we.decGroup.add(Tn);const No=new St({color:13617332,roughness:.72}),tr=vn.placeOnFacade(.22,Vn+1.55,-ae+.04);y(tr,.76,.84,.06,n.c13CutStone,0,0,.01),y(tr,.56,.64,.04,No,0,0,.04),we.decGroup.add(tr);const os=vn.placeOnFacade(.68,Vn+1.05,-ae+.04);y(os,1.12,2.08,.07,n.c13BarnWood,0,0,.03),y(os,.58,.68,.06,n.c13CutStone,-.98,.42,.02),y(os,.42,.52,.05,No,-.98,.42,.045),we.decGroup.add(os);const rc=vn.placeOnFacade(.06,(Mn+fe)*.5,-.25);y(rc,.62,Mn-fe,.72,$,0,0,0,!0,!0),we.decGroup.add(rc);const er=[_(10.66,5.32,mn-.05),_(10.93,0,mn-.05),_(10.93,0,et(0)+.04)],ss=new qe;ss.setAttribute("position",new Ue(new Float32Array([...er[0],...er[1],...er[2]]),3)),ss.setAttribute("uv",new Ue(new Float32Array([0,0,1.8,0,1.8,.9]),2)),ss.computeVertexNormals();const ac=$.clone();ac.side=on;const nr=new G(ss,ac);nr.castShadow=!0,nr.receiveShadow=!0,i.add(nr);continue}const kn=gt(`${a.id}_e${Re}`,Yn(dn,pn,an),Ye,Ke,fe,N,$,3.6);if(Re===4){const mn=fn(Ye,Ke,dn,pn,e),vn=N,Vn=N-1.25,Mn=mn.placeOnFacade(.5,(vn+Vn)*.5,.025);y(Mn,an+.04,vn-Vn,.04,tt,0,0,0),kn.decGroup.add(Mn);for(const we of[.34,.68]){const ae=mn.groundAtS(we),Ee=mn.placeOnFacade(we,ae+1.55,.03);y(Ee,.96,.96,.08,n.c13CutStone,0,0,.01),y(Ee,.72,.72,.06,n.belfryDark,0,0,.04),kn.decGroup.add(Ee)}}}const be=new qe,Fe=new Float32Array([..._(22.92,5.84,N),..._(23.07,-9.28,N),..._(23,Y,z)]);be.setAttribute("position",new Ue(Fe,3)),be.setAttribute("uv",new Ue(new Float32Array([0,0,4.2,0,2.1,1]),2)),be.computeVertexNormals();const Lt=$.clone();Lt.side=on,i.add(new G(be,Lt));const Zt=new qe,Kt=new Float32Array([..._(9.43,0,N),..._(9.71,-9.41,N),..._(9.6,Y,z)]);Zt.setAttribute("position",new Ue(Kt,3)),Zt.setAttribute("uv",new Ue(new Float32Array([0,0,2.6,0,1.3,1]),2)),Zt.computeVertexNormals(),i.add(new G(Zt,Lt));const Me=(Re,Ye,Ke,an,dn,pn)=>{const kn=_(Re,Ke,dn),mn=_(Ye,Ke,dn),vn=_(Ye,an,pn),Vn=_(Re,an,pn),Mn=new qe;Mn.setAttribute("position",new Ue(new Float32Array([...kn,...mn,...vn,...kn,...vn,...Vn]),3));const we=Math.abs(Ye-Re)/3,ae=Math.hypot(an-Ke,pn-dn)/2.4;Mn.setAttribute("uv",new Ue(new Float32Array([0,0,we,0,we,ae,0,0,we,ae,0,ae]),2)),Mn.computeVertexNormals();const Ee=at.clone();Ee.side=on;const Le=new G(Mn,Ee);Le.castShadow=!0,Le.receiveShadow=!0,i.add(Le)};Me(10.45,23.45,V+.25,Y,N-.14,z),Me(10.45,23.45,Y,J-.2,z,N-.14),Me(9.35,10.65,.25,Y,et(.25),z),Me(9.35,10.65,Y,J-.2,z,N-.14);const Ie=new q(..._(9.35,Y,z+.05)),Ut=new q(..._(23.45,Y,z+.05)),A=new q().subVectors(Ut,Ie),X=new G(new te(.11,.11,A.length(),6),n.darkTimber);X.position.copy(Ie).add(Ut).multiplyScalar(.5),X.quaternion.setFromUnitVectors(new q(0,1,0),A.normalize()),i.add(X);const j=1.25,ct=10.66,O=9.46,ut=5.26,bt=5.32,vt=18,_t=e(..._(ut,bt,0).filter((Re,Ye)=>Ye!==1)),Dt=Math.min(_t,e(..._(ct,bt,0).filter((Re,Ye)=>Ye!==1)))-.6,At=new me,Rt=_(ut,bt,0);At.position.set(Rt[0],0,Rt[2]),At.rotation.y=Math.atan2(-w,P);const $t=ct-ut,le=ct-O,ce=O-ut,pe=new ln;pe.moveTo(0,Dt),pe.lineTo($t,Dt),pe.lineTo($t,vt),pe.lineTo(ce,vt),pe.lineTo(0,_t+.14),pe.closePath();const re=new Cn(pe,{depth:j,bevelEnabled:!1}),qt=re.attributes.position,Ae=re.attributes.uv;for(let Re=0;Re<qt.count;Re++)Ae.setXY(Re,qt.getX(Re)/3.8,qt.getY(Re)/3.4);Ae.needsUpdate=!0;const ve=new G(re,tt);ve.castShadow=!0,ve.receiveShadow=!0,At.add(ve);const Te=14,ze=ce/Te,Oe=(vt-_t)/Te;for(let Re=0;Re<Te;Re++){const Ye=_t+(Re+1)*Oe;y(At,ze+.04,.11,j-.04,n.c13CutStone,(Re+.5)*ze,Ye-.02,j*.5,!1,!0)}y(At,le+.04,.11,j+.02,n.c13CutStone,ce+le*.5,vt-.02,j*.5,!0,!0);const Xe=.96,De=.04,Ge=(Re,Ye,Ke,an,dn=.032)=>{const pn=Ke-Re,kn=an-Ye,mn=new G(new he(Math.hypot(pn,kn)+.04,dn,dn),n.iron);mn.position.set((Re+Ke)*.5,(Ye+an)*.5,De),mn.rotation.z=Math.atan2(kn,pn),mn.castShadow=!0,At.add(mn)};Ge(0,_t+.14+Xe,ce,vt+Xe,.038),Ge(0,_t+.28,ce,vt+.14,.026),Ge(ce,vt+Xe,$t,vt+Xe,.038),Ge(ce,vt+.14,$t,vt+.14,.026);const Qe=24;for(let Re=0;Re<Qe;Re++){const Ye=Re/(Qe-1)*$t,Ke=Ye<=ce?_t+.14+Ye/ce*(vt-_t):vt;y(At,.022,Xe,.022,n.iron,Ye,Ke+Xe*.5,De)}y(At,.28,1.48,.28,n.c13CutStone,-.14,_t+.38,De+.12,!0);const sn=j+.04,rn=1.12,ei=sn+rn*.5;y(At,.032,.036,rn,n.iron,-.14,_t+.98,ei),y(At,.032,.032,rn,n.iron,-.14,_t+.12,ei);for(let Re=0;Re<8;Re++){const Ye=sn+.06+Re/7*(rn-.12);y(At,.02,1.16,.02,n.iron,-.14,_t+.42,Ye)}i.add(At)}return{walls:r,mainFacade:c,buildingMaxY:u,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function ug(i,t,e,n,o,s,r){const[c,l]=t,[u,d]=e,h=u-c,a=d-l,f=Math.hypot(h,a);if(f<3.6||s<1)return;const g=a/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const M=n+S*2.95+.65;if(!(M+.95>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new me;b.position.set(c+h*C+g*.03,M,l+a*C+x*.03),b.rotation.y=p,y(b,1.02,1.32,.08,r.c14CutStone,0,0,.03),y(b,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(b)}}}function dg(i,t,e,n,o,s){const r=new me;r.position.set(t,e,n);const c=new G(new te(.48,.72,3.2,14),o);c.position.y=1.1,c.castShadow=!0,c.receiveShadow=!0,r.add(c);const l=new G(new te(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const u=new G(new te(.56,.5,.14,14),o);u.position.y=2.64,r.add(u);for(let p=0;p<6;p++){const m=p/6*Math.PI*2,S=Math.cos(m)*.47,M=Math.sin(m)*.47;for(const v of[-.42,.42]){const C=new G(new he(.08,.48,.08),o);C.position.set(S,2.86,M),C.rotation.y=-m,C.rotation.x=v,r.add(C)}}const d=new G(new te(.78,.84,.18,14),o);d.position.y=3.16,d.castShadow=!0,r.add(d);const h=new G(new te(.42,.78,.22,14),o);h.position.y=3.34,h.castShadow=!0,r.add(h);const a=new G(new te(.14,.18,.24,10),o);a.position.y=3.55,r.add(a);const f=new G(new te(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new G(new nn(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new G(new xn(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function hg(i,t,e,n,o,s){const r=new Map;let c=null;const l=[];let u=-1/0;const d=t.parts.find(Ut=>Ut.id.endsWith("_part1"))||t.parts[0],h=t.parts.find(Ut=>Ut.id.endsWith("_part2")),a=t.parts.find(Ut=>Ut.id.endsWith("_part3")),f=t.parts.find(Ut=>Ut.id.endsWith("_part4")),g=t.parts.find(Ut=>Ut.id.endsWith("_part5")),x=t.parts.find(Ut=>Ut.id.endsWith("_part6")),p=t.parts.find(Ut=>Ut.id.endsWith("_part7")),m=new Set([d,h,a].filter(Boolean));let S=-1,M=-1;for(let Ut=0;Ut<d.exterior.length;Ut++){const A=d.exterior[Ut],X=d.exterior[(Ut+1)%d.exterior.length],j=X[0]-A[0],ct=X[1]-A[1],O=Math.hypot(j,ct);ct/(O||1)<-.7&&O>M&&(M=O,S=Ut)}const v=d.exterior[S],C=d.exterior[(S+1)%d.exterior.length],b=C[0]-v[0],E=C[1]-v[1],P=Math.hypot(b,E),w=E/P,_=-b/P,T=e(C[0],C[1]),D=e(v[0],v[1]),U=Math.max(T,D)+9.15,F=12.15,W=14.95,H=15.58,N=new St({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),z=$n(n.c14DarkRoof,1,1),Y=$n(n.roofs[1],1,1);for(const Ut of t.parts){const A=Ut.exterior;if(!A||A.length<3)continue;const X=A.map(([vt,_t])=>e(vt,_t)),j=Math.min(...X),ct=Math.max(...X),O=Ut===g,ut=O?F:j-3.6;let bt;m.has(Ut)?bt=U:Ut===f||O?bt=W:Ut===x?bt=H:bt=ct+3,bt>u&&(u=bt),O||ti(s,t.id,Ut);for(let vt=0;vt<A.length;vt++){const _t=A[vt],Dt=A[(vt+1)%A.length],At=Math.hypot(Dt[0]-_t[0],Dt[1]-_t[1]);if(At<.05||O&&(vt===1||vt===3))continue;const Rt=Ut===d&&vt===S,$t=`${Ut.id}_e${vt}`,le=(Dt[1]-_t[1])/At,ce=-(Dt[0]-_t[0])/At,pe=(_t[0]+Dt[0])*.5,re=(_t[1]+Dt[1])*.5,qt=e(pe,re),Ae=cn(_t,Dt,ut,bt,3.6,!1),ve=new G(Ae,N);ve.castShadow=!0,ve.receiveShadow=!0,ve.userData={buildingId:t.id,wallKey:$t,isMainFacade:Rt},i.add(ve),o.push(ve);const Te=cn(_t,Dt,O?F:qt-.15,bt,3.6,!0),ze=new G(Te,new St({visible:!1}));ze.position.set(le*.04,0,ce*.04),ze.visible=!1,ze.userData={buildingId:t.id,wallKey:$t,isPhotoOverlay:!0},i.add(ze);const Oe=new me;if(Oe.userData={buildingId:t.id,wallKey:$t,isFacadeDetail:!0,isMainDetail:Rt},!Rt&&!O&&At>=3.6&&!(Ut===d&&vt===4||Ut===h&&(vt===1||vt===3)||Ut===a&&vt===2||Ut===f&&(vt===0||vt===1||vt===3)||Ut===x&&(vt===2||vt===4||vt===5)||Ut===p&&vt===0)){const Ge=(e(_t[0],_t[1])+e(Dt[0],Dt[1]))*.5;ug(Oe,_t,Dt,Ge,bt,Math.min(Ut.floors,3),n)}i.add(Oe);const Xe={wallKey:$t,label:Rt?`Fachada principal (Oeste) · ${At.toFixed(1).replace(".",",")} m`:Yn(le,ce,At),mesh:ve,overlayMesh:ze,decGroup:Oe,width:At,height:bt-(O?F:qt-.15),midX:pe,midZ:re,midGroundY:qt,nx:le,nz:ce,hasPhoto:!1,photoDataUrl:null};r.set($t,Xe),Rt&&(c=Xe)}}const V=c.decGroup,{placeOnFacade:J,groundAtS:et}=fn(v,C,w,_,e),$=T-.3,k=U-.35,st=13,tt=(k-$)/st;for(let Ut=0;Ut<st;Ut++){const A=Ut%2===0?.44:.28,X=$+(Ut+.5)*tt,j=J(.018,X,.035);y(j,A,tt*.86,.08,n.c14CutStone,0,0,0,!0),V.add(j)}const at=k-$,gt=J(.015,($+k)*.5,.12),Pt=new G(new te(.044,.044,at,8),n.iron);gt.add(Pt),V.add(gt);const Mt=J(.03,U-3.55,.05);y(Mt,.05,.24,.05,n.iron,0,-.04,.04),y(Mt,.04,.04,.56,n.iron,-.08,.06,.28);const Et=new G(new nn(.18,.14,4),n.iron);Et.rotation.y=Math.PI/4,Et.position.set(-.08,0,.52),Mt.add(Et);const dt=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),Z=new G(new he(.16,.2,.16),dt);Z.position.set(-.08,-.14,.52),Mt.add(Z);const I=new ai(16758880,0,18,1.7);I.position.set(-.08,-.18,.65),Mt.add(I),V.add(Mt),l.push({glassMat:dt,light:I});for(let Ut=0;Ut<18;Ut++){const A=.04+Ut/17*.92,X=J(A,U-.28,.18);y(X,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),y(X,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),V.add(X)}const ht=U-4.7,rt=U-1.85,yt=et(.19),wt=J(.19,yt+1.15,.03);y(wt,.22,.62,.08,n.c14CutStone,0,0,.01),y(wt,.12,.5,.09,n.belfryDark,0,0,.02),V.add(wt);const Ht=J(.14,ht,.02);y(Ht,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),y(Ht,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),y(Ht,.88,1.58,.06,n.c14WarmSlats,0,0,.03),V.add(Ht);const zt=et(.4),L=J(.4,zt,.03);y(L,1.52,2.24,.08,n.belfryDark,0,1.02,.02),y(L,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),y(L,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),y(L,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),y(L,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const R=new ln;R.absarc(0,0,1.06,0,Math.PI,!1),R.lineTo(-.74,0),R.absarc(0,0,.74,Math.PI,0,!0),R.closePath();const it=new Cn(R,{depth:.26,bevelEnabled:!1,curveSegments:20}),pt=new G(it,n.c14CutStone);pt.position.set(0,1.52,-.05),pt.castShadow=!0,pt.receiveShadow=!0,L.add(pt),y(L,2.26,.18,.3,n.c14CutStone,0,2.66,.1,!0);for(const Ut of[-.9,.9]){y(L,.32,.16,.28,n.c14CutStone,Ut,2.82,.09,!0);const A=new G(new nn(.18,.62,4),n.c14CutStone);A.rotation.y=Math.PI/4,A.position.set(Ut,3.2,.09),A.castShadow=!0,L.add(A);const X=new G(new xn(.055,7,7),n.c14CutStone);X.position.set(Ut,3.53,.09),L.add(X)}y(L,.34,.34,.14,n.c14CutStone,0,2.98,.08,!0),V.add(L);const xt=J(.4,ht,.02);y(xt,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),y(xt,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),y(xt,1.22,1.66,.05,n.c01WarmWood,0,0,.025),y(xt,.48,.96,.04,n.darkGlass,-.28,-.26,.042),y(xt,.48,.96,.04,n.darkGlass,.28,-.26,.042),y(xt,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),y(xt,1.2,.56,.065,n.c14SageBlind,0,.5,.06),y(xt,1.22,.032,.032,n.iron,0,-.58,.11),V.add(xt);const ft=J(.4,rt,.02),Xt=1.26,Ot=1.2,Bt=.24;y(ft,Xt,Bt,.14,n.c14CutStone,0,Ot*.5-Bt*.5,.05,!0),y(ft,Xt,Bt,.16,n.c14CutStone,0,-Ot*.5+Bt*.5,.06,!0),y(ft,Bt,Ot-Bt*2,.14,n.c14CutStone,-Xt*.5+Bt*.5,0,.05,!0),y(ft,Bt,Ot-Bt*2,.14,n.c14CutStone,Xt*.5-Bt*.5,0,.05,!0),y(ft,.78,.72,.04,n.darkGlass,0,0,.03),y(ft,.05,.72,.055,n.c01WarmWood,0,0,.048),y(ft,.78,.05,.055,n.c01WarmWood,0,0,.048),y(ft,.58,.16,.09,n.c14CutStone,0,-.92,.04),V.add(ft);const se=4,Tt=.5,Vt=.98,kt=(Vt-Tt)/se*P;for(let Ut=0;Ut<se;Ut++){const A=Tt+(Ut+.5)/se*(Vt-Tt),X=et(A),j=J(A,X,.25);y(j,kt+.06,.62,.46,N,0,.16,0,!0),y(j,kt+.08,.1,.52,n.c14CutStone,0,.5,.02,!0),V.add(j)}const ie=J(.77,ht,.02);y(ie,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),y(ie,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),y(ie,.96,1.58,.06,n.c14WarmSlats,0,0,.03),y(ie,.98,.032,.032,n.iron,0,-.58,.11),V.add(ie);const Ft=J(.77,rt-.05,.02),lt=1.52,It=2.18;y(Ft,.16,It-.25,.14,n.c14CutStone,-lt*.5-.04,-.1,.05,!0),y(Ft,.16,It-.25,.14,n.c14CutStone,lt*.5+.04,-.1,.05,!0);const Nt=new ln;Nt.moveTo(-.88,0),Nt.quadraticCurveTo(0,.34,lt*.5+.12,0),Nt.lineTo(lt*.5+.12,.22),Nt.quadraticCurveTo(0,.56,-.88,.22),Nt.closePath();const B=new G(new Cn(Nt,{depth:.16,bevelEnabled:!1}),n.c14CutStone);B.position.set(0,It*.5-.24,-.02),B.castShadow=!0,Ft.add(B),y(Ft,lt-.08,It-.12,.06,n.c14WarmSlats,0,-.06,.03),y(Ft,lt+.24,.12,.24,n.c14CutStone,0,-It*.5,.09,!0);const ot=1.02,K=-It*.5+.06;y(Ft,lt+.04,.04,.04,n.iron,0,K+ot,.12),y(Ft,lt+.04,.035,.035,n.iron,0,K+.08,.12);for(let Ut=0;Ut<11;Ut++){const A=(Ut/10-.5)*(lt-.08);y(Ft,.024,ot,.024,n.iron,A,K+ot*.5,.12)}V.add(Ft);const nt=(v[0]-C[0])/P,Q=(v[1]-C[1])/P,mt=-w,Ct=-_,Jt=[...m].flatMap(Ut=>Ut.exterior);let Wt=1/0,Yt=-1/0,de=1/0,oe=-1/0;for(const[Ut,A]of Jt){const X=Ut*nt+A*Q,j=Ut*mt+A*Ct;X<Wt&&(Wt=X),X>Yt&&(Yt=X),j<de&&(de=j),j>oe&&(oe=j)}const ne={cx:(Wt+Yt)*.5*nt+(de+oe)*.5*mt,cz:(Wt+Yt)*.5*Q+(de+oe)*.5*Ct,ux:nt,uz:Q,vx:mt,vz:Ct,lenU:Yt-Wt,lenV:oe-de};_i(i,ne,U,.44,z,N,n,-1,!1);const ge=ne.lenV*.5+.48,Qt=ne.lenU*.5+.48,ee=Math.min(3.5,Math.max(1.5,ne.lenV*.5*.44)),xe=(Ut,A,X)=>[ne.cx+Ut*nt+A*mt,X,ne.cz+Ut*Q+A*Ct],Pe=xe(0,-ge+.02,U-.14),Gt=new G(new te(.06,.06,Qt*2,8),n.iron);Gt.rotation.z=Math.PI/2,Gt.rotation.y=Math.atan2(-Q,nt),Gt.position.set(Pe[0],Pe[1],Pe[2]),i.add(Gt);const _e=-ne.lenU*.29,fe=-ne.lenV*.24,be=xe(_e,fe,U+ee*.46);dg(i,be[0],be[1],be[2],n.c14CutStone,n.belfryDark);const Fe=ne.lenU*.17,Lt=-ne.lenV*.22,Zt=xe(Fe,Lt,U+ee*.5),Kt=new me;Kt.position.set(Zt[0],Zt[1],Zt[2]);const Me=new G(new te(.1,.1,2.85,10),n.c14SteelFlue);Me.position.y=1.1,Me.castShadow=!0,Kt.add(Me);const Ie=new G(new nn(.22,.16,10),n.c14SteelFlue);if(Ie.position.y=2.66,Kt.add(Ie),i.add(Kt),f&&g){const Ut=r.get(`${f.id}_e0`);if(Ut){const Te=f.exterior[0],ze=f.exterior[1],Oe=Math.hypot(ze[0]-Te[0],ze[1]-Te[1]),Xe=fn(Te,ze,(ze[1]-Te[1])/Oe,-(ze[0]-Te[0])/Oe,e),De=Xe.placeOnFacade(.55,W-1.35,.03);y(De,.72,.76,.1,n.c14CutStone,0,0,.03),y(De,.54,.58,.07,n.belfryDark,0,0,.05),Ut.decGroup.add(De);const Ge=Xe.placeOnFacade(.32,F-.12,.35);y(Ge,Oe*.65,.035,.035,n.iron,0,.88,0);for(let Qe=0;Qe<12;Qe++)y(Ge,.022,.9,.022,n.iron,(Qe/11-.5)*(Oe*.62),.44,0);Ut.decGroup.add(Ge)}const A=g.exterior,X=A[0],j=A[1],ct=A[2],O=A[3],ut=Math.hypot(j[0]-X[0],j[1]-X[1]),bt=Math.hypot(ct[0]-j[0],ct[1]-j[1]),vt=(X[0]+j[0]+ct[0]+O[0])*.25,_t=(X[1]+j[1]+ct[1]+O[1])*.25,Dt=Math.atan2(-(X[1]-j[1]),X[0]-j[0]),At=new me;At.position.set(vt,0,_t),At.rotation.y=Dt,y(At,ut+.2,.16,bt+.15,n.c14TimberLintel,0,F+.04,0,!0,!0);for(let Te=0;Te<5;Te++){const ze=(Te/4-.5)*(bt-.45);y(At,ut+.22,.2,.18,n.darkTimber,0,F-.08,ze,!0)}y(At,ut+.26,.26,.24,n.c14TimberLintel,0,F+.14,bt*.5-.06,!0),y(At,ut+.26,.26,.24,n.c14TimberLintel,0,F+.14,-bt*.5+.06,!0),y(At,ut+.4,.18,bt+1.2,n.c14CutStone,0,9,0,!1,!0),i.add(At);const Rt=(X[0]-j[0])/ut,$t=(X[1]-j[1])/ut,le=-$t,ce=Rt;let pe=1/0,re=-1/0,qt=1/0,Ae=-1/0;for(const[Te,ze]of[...f.exterior,...g.exterior]){const Oe=Te*Rt+ze*$t,Xe=Te*le+ze*ce;Oe<pe&&(pe=Oe),Oe>re&&(re=Oe),Xe<qt&&(qt=Xe),Xe>Ae&&(Ae=Xe)}const ve={cx:(pe+re)*.5*Rt+(qt+Ae)*.5*le,cz:(pe+re)*.5*$t+(qt+Ae)*.5*ce,ux:Rt,uz:$t,vx:le,vz:ce,lenU:re-pe+.35,lenV:Ae-qt};_i(i,ve,W,.48,Y,N,n,-1,!1)}if(x){const Ut=x.exterior,A=Ut[2],X=Ut[3],j=X[0]-A[0],ct=X[1]-A[1],O=Math.hypot(j,ct),ut=ct/O,bt=-j/O,vt=Math.atan2(ut,bt),_t=fn(A,X,ut,bt,e),Dt=r.get(`${x.id}_e2`).decGroup,At=9.52,Rt=12.02,$t=(A[0]-X[0])/O,le=(A[1]-X[1])/O,ce=-ut,pe=-bt;let re=1/0,qt=-1/0,Ae=1/0,ve=-1/0;for(const[we,ae]of Ut){const Ee=we*$t+ae*le,Le=we*ce+ae*pe;Ee<re&&(re=Ee),Ee>qt&&(qt=Ee),Le<Ae&&(Ae=Le),Le>ve&&(ve=Le)}const Te={cx:(re+qt)*.5*$t+(Ae+ve)*.5*ce,cz:(re+qt)*.5*le+(Ae+ve)*.5*pe,ux:$t,uz:le,vx:ce,vz:pe,lenU:qt-re,lenV:ve-Ae},ze=Te.lenV*.5+.48,Oe=Math.min(3.5,Math.max(1.5,Te.lenV*.5*.58));_i(i,Te,H,.58,z,N,n,-1,!1);const Xe=[Te.cx+(-ze+.03)*ce,H-.16,Te.cz+(-ze+.03)*pe],De=new G(new te(.055,.055,Te.lenU+.96,8),n.iron);De.rotation.z=Math.PI/2,De.rotation.y=Math.atan2(-le,$t),De.position.set(...Xe),i.add(De);const Ge=_t.placeOnFacade(.018,(H+At)*.5,.12);Ge.add(new G(new te(.045,.045,H-At,8),n.iron)),Dt.add(Ge);const Qe=Math.atan2(Oe+.14,ze),sn=[{s:.16,w:1.05,h:1.15},{s:.3,w:1.05,h:1.15},{s:.5,w:1.05,h:1.15},{s:.65,w:.66,h:.72}];for(const we of sn){const ae=(we.s-.5)*O,Ee=-ze*.44,Le=H-.14+(Oe+.14)*(1-Math.abs(Ee)/ze),Ce=new me;Ce.position.set(Te.cx+ae*$t+Ee*ce,Le+.06,Te.cz+ae*le+Ee*pe),Ce.rotation.order="YXZ",Ce.rotation.y=vt,Ce.rotation.x=Qe,y(Ce,we.w+.16,.1,we.h+.16,n.iron,0,0,0),y(Ce,we.w,.08,we.h,n.c14SkylightGlass,0,.04,0),i.add(Ce)}const rn=[[.015,.155],[.225,.415],[.415,.605],[.675,.975]];for(const[we,ae]of rn){const Ee=(we+ae)*.5,Le=(ae-we)*O,Ce=_t.placeOnFacade(Ee,Rt,1.04);y(Ce,Le,.16,2.08,n.c14CutStone,0,0,0,!0,!0),y(Ce,Le-.04,.06,2,n.c14BlueUnderside,0,-.1,0),y(Ce,Le+.04,.24,.16,n.c14BlueBeam,0,-.06,1.04,!0),y(Ce,Le+.06,.08,.2,n.c14BlueBeam,0,.02,1.05,!0),Dt.add(Ce)}for(const we of[.19,.64]){const ae=_t.placeOnFacade(we,Rt,.95);y(ae,1.44,.16,1.9,n.c14CutStone,0,0,0,!0,!0),y(ae,1.44,.06,1.84,n.c14BlueUnderside,0,-.1,0),Dt.add(ae)}const ei=[.025,.155,.225,.415,.605,.675,.965],Re=(we,ae,Ee,Le,Ce=1,wn=n.c14FlowerMix)=>{const bn=new G(new te(.15*Ce,.11*Ce,.22*Ce,8),n.c15PotClay);bn.position.set(ae,Ee+.11*Ce,Le),bn.castShadow=!0,we.add(bn);const In=new G(new Ji(.18*Ce,0),n.c14CypressGreen);In.position.set(ae,Ee+.28*Ce,Le),we.add(In);const On=new G(new Ji(.09*Ce,0),wn);On.position.set(ae+.06*Ce,Ee+.36*Ce,Le+.06*Ce),we.add(On)};for(let we=0;we<ei.length;we++){const ae=ei[we],Ee=_t.placeOnFacade(ae,At-.35,1.86),Le=Rt+1.04-(At-.35);y(Ee,.46,Le,.46,N,0,Le*.5,0,!0,!0),y(Ee,.54,.1,.54,n.c14CutStone,0,Le+.04,0,!0),Re(Ee,0,Le+.09,0,.92,we%2===0?n.c14FlowerMix:n.c14FlowerViolet),Dt.add(Ee)}const Ye=[[.025,.155],[.225,.415],[.415,.605],[.675,.965]];for(const[we,ae]of Ye){const Ee=(we+ae)*.5,Le=(ae-we)*O-.44,Ce=_t.placeOnFacade(Ee,Rt+.08,1.9),wn=.96;y(Ce,Le,.038,.038,n.iron,0,wn,0),y(Ce,Le,.03,.03,n.iron,0,.08,0);const bn=Math.max(8,Math.round(Le*4.8));for(let Tn=0;Tn<bn;Tn++){const Zn=(Tn/(bn-1)-.5)*(Le-.08);y(Ce,.02,wn,.02,n.iron,Zn,wn*.5,0)}y(Ce,.62,.16,.18,n.c15PotClay,0,wn-.05,.1);for(let Tn=-2;Tn<=2;Tn++){const Zn=new G(new Ji(.09,0),n.c14CypressGreen);if(Zn.position.set(Tn*.11,wn+.06,.1),Ce.add(Zn),Math.abs(Tn)<=1){const No=new G(new Ji(.055,0),n.c14FlowerMix);No.position.set(Tn*.14,wn+.12,.13),Ce.add(No)}}const In=new G(new te(.32,.32,.04,10),n.iron);In.position.set(0,.72,-.78),Ce.add(In);const On=new G(new te(.03,.04,.72,6),n.iron);On.position.set(0,.36,-.78),Ce.add(On);for(const Tn of[-.55,.55])y(Ce,.38,.035,.36,n.iron,Tn,.44,-.78),y(Ce,.38,.38,.035,n.iron,Tn,.64,-.95);Dt.add(Ce)}for(const we of[.025,.965]){const ae=_t.placeOnFacade(we,Rt+.08,.95);y(ae,.038,.038,1.85,n.iron,0,.96,0),y(ae,.03,.03,1.85,n.iron,0,.08,0);for(let Ee=0;Ee<7;Ee++)y(ae,.02,.96,.02,n.iron,0,.48,(Ee/6-.5)*1.75);Dt.add(ae)}const Ke=Rt-At,an=1.48,dn=11;for(const we of[.19,.64]){const ae=_t.placeOnFacade(we,At,1.88);for(let Ce=0;Ce<dn;Ce++){const wn=Ce/(dn-1),bn=(dn-Ce)*(Ke/dn)-.08,In=wn*an;y(ae,1.24,bn+.12,an/dn+.06,N,0,(bn-.06)*.5,In,!0,!0),y(ae,1.28,.07,an/dn+.08,n.c14CutStone,0,bn,In,!0,!0)}const Ee=Math.hypot(Ke,an),Le=Math.atan2(Ke,an);for(const Ce of[-.63,.63]){const wn=new G(new he(.038,.038,Ee),n.iron);wn.position.set(Ce,Ke*.5+.9,an*.5),wn.rotation.x=Le,ae.add(wn);const bn=new G(new he(.08,.16,Ee),n.c14BlueBeam);bn.position.set(Ce,Ke*.5-.06,an*.5),bn.rotation.x=Le,ae.add(bn);for(let In=0;In<=3;In++){const On=In/3;y(ae,.028,.92,.028,n.iron,Ce,Ke*(1-On)+.45,On*an)}}Dt.add(ae)}for(const we of[.145,.32,.505,.87]){const ae=_t.placeOnFacade(we,Rt,.02);y(ae,1.85,.18,.14,n.c14TimberLintel,0,2.22,.04,!0),y(ae,1.18,2.12,.06,n.c14HoneyWood,0,1.06,.03),y(ae,.46,1.56,.04,n.darkGlass,-.26,1.16,.055),y(ae,.46,1.56,.04,n.darkGlass,.26,1.16,.055),y(ae,.48,2.05,.06,n.c14HoneyWood,-.84,1.06,.065,!0),y(ae,.48,2.05,.06,n.c14HoneyWood,.84,1.06,.065,!0),Dt.add(ae)}const pn=_t.placeOnFacade(.66,Rt+1.42,.02);y(pn,1.52,.16,.14,n.c14TimberLintel,0,.68,.04,!0),y(pn,1.28,1.14,.06,n.c14HoneyWood,0,0,.03),y(pn,.5,.96,.04,n.darkGlass,-.29,0,.055),y(pn,.5,.96,.04,n.darkGlass,.29,0,.055),y(pn,1.38,.1,.16,n.c14CutStone,0,-.6,.06),Dt.add(pn);const kn=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28});for(const we of[.06,.24,.42,.59,.76,.94]){const ae=_t.placeOnFacade(we,Rt+2.05,.04);y(ae,.05,.24,.05,n.iron,0,-.04,.03),y(ae,.04,.04,.34,n.iron,0,.06,.17);const Ee=new G(new nn(.14,.12,4),n.iron);Ee.rotation.y=Math.PI/4,Ee.position.set(0,0,.32),ae.add(Ee);const Le=new G(new he(.13,.18,.13),kn);Le.position.set(0,-.13,.32),ae.add(Le),Dt.add(ae)}for(const we of[.16,.5,.84]){const ae=new ai(16758880,0,18,1.7),Ee=_t.placeOnFacade(we,Rt+1.85,.7);Ee.add(ae),Dt.add(Ee),l.push({glassMat:kn,light:ae})}const mn=_t.placeOnFacade(.5,At-.75,1.78);y(mn,O+.25,1.5,3.6,N,0,0,0,!1,!0),y(mn,O+.3,.12,3.64,n.c14CutStone,0,.72,0,!1,!0),Dt.add(mn);for(const we of[.28,.49,.77]){const ae=_t.placeOnFacade(we,At,.02);y(ae,1.06,2.08,.06,n.c14TimberLintel,0,1.04,.03),y(ae,.88,1.98,.05,n.c14HoneyWood,0,1,.048),Dt.add(ae)}const vn=_t.placeOnFacade(.89,At,.52);y(vn,.82,.62,.76,n.c14CutStone,0,.31,0,!0),y(vn,.34,.44,.08,n.belfryDark,0,.22,.38);const Vn=new G(new nn(.68,.36,4),n.c14DoghouseBlue);Vn.rotation.y=Math.PI/4,Vn.scale.set(1.12,1,1),Vn.position.y=.78,vn.add(Vn),Dt.add(vn);const Mn=[[.015,.15],[.23,.6],[.68,.98]];for(const[we,ae]of Mn){const Ee=(we+ae)*.5,Le=(ae-we)*O,Ce=_t.placeOnFacade(Ee,At+.38,3.45);y(Ce,Le,.76,.36,N,0,0,0,!0,!0),y(Ce,Le+.08,.1,.44,n.c14CutStone,0,.42,0,!0,!0),Re(Ce,-Le*.25,.47,0,1.05,n.c14FlowerMix),Re(Ce,Le*.22,.47,0,.95,n.c14FlowerViolet),Dt.add(Ce)}for(const we of[.145,.59]){const ae=_t.placeOnFacade(we,At,1.15),Ee=new G(new nn(.32,1.55,8),n.c14CypressGreen);Ee.position.y=.85,Ee.castShadow=!0,ae.add(Ee),Dt.add(ae)}for(const we of[.05,.44,.93]){const ae=_t.placeOnFacade(we,At+.95,3.45);y(ae,.1,.28,.1,n.iron,0,0,0);const Ee=new G(new he(.16,.18,.16),kn);Ee.position.y=.22,ae.add(Ee);const Le=new G(new nn(.18,.12,4),n.iron);Le.rotation.y=Math.PI/4,Le.position.y=.36,ae.add(Le),Dt.add(ae)}}if(p){const Ut=p.exterior.map(([X,j])=>e(X,j)),A=Math.max(...Ut)+3;is(i,p.exterior,A,z,3.4)}return{walls:r,mainFacade:c,buildingMaxY:u,lanternRefs:l,customStyleLabel:"Arquitectura real modelada en 3D (portada espantabrujas, apartamentos y pasadizo)"}}function fg(i,t,e,n,o,s,r){const[c,l]=t,[u,d]=e,h=u-c,a=d-l,f=Math.hypot(h,a);if(f<3.6||s<1)return;const g=a/f,x=-h/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,2);S++){const M=n+S*2.85+.55;if(!(M+.9>o))for(let v=0;v<m;v++){const C=(v+1)/(m+1),b=new me;b.position.set(c+h*C+g*.03,M,l+a*C+x*.03),b.rotation.y=p,y(b,1,1.32,.08,r.lintelStone,0,0,.03),y(b,.76,1.06,.05,r.darkTimber,0,0,.055),y(b,.6,.88,.04,r.darkGlass,0,0,.072),i.add(b)}}}function pg(i,t,e,n,o,s){const[r,c]=t,[l,u]=e,d=l-r,h=u-c,a=Math.hypot(d,h);if(a<4.5)return;const f=h/a,g=-d/a,x=Math.atan2(f,g),p=a>11?3:2;for(const m of[n+2.1,n+4.85])if(!(m+1.1>o))for(let S=0;S<p;S++){const M=(S+1)/(p+1),v=new me;v.position.set(r+d*M+f*.03,m,c+h*M+g*.03),v.rotation.y=x,y(v,.94,1.5,.06,s.c15LightWood,0,0,.03),y(v,.76,1.32,.05,s.darkGlass,0,0,.048),y(v,.04,1.32,.06,s.c15LightWood,0,0,.06),y(v,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(v)}}function Os(i,t,e,n,o,s){const r=new me;r.position.set(t,e,n);const c=new G(new te(.19*o,.13*o,.28*o,8),s.c15PotClay);c.position.y=.14*o,c.castShadow=!0,r.add(c);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[u,d,h,a]of l){const f=new G(new Ii(a*o,0),s.c15Foliage);f.position.set(u*o,d*o,h*o),f.castShadow=!0,r.add(f)}i.add(r)}function Pl(i,t,e,n){const o=new me;y(o,.05,.28,.05,n.iron,0,-.04,.03),y(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new G(new he(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,c=e-.04,l=new G(new nn(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,c),o.add(l);const u=new St({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new G(new he(.17,.23,.17),u);d.position.set(r,-.16,c),o.add(d);const h=new ai(16758880,0,18,1.7);return h.position.set(r,-.2,c+.16),o.add(h),i.add(o),{glassMat:u,light:h}}function mg(i,t,e,n,o,s){const c=t.lenU*.5+.68,l=t.lenV*.5+.68,u=Math.max(.8,c-l),d=(W,H,N)=>[t.cx+W*t.ux+H*t.vx,N,t.cz+W*t.uz+H*t.vz],h=d(-u,0,e+n),a=d(+u,0,e+n),f=d(-c,-l,e-.16),g=d(+c,-l,e-.16),x=d(-c,+l,e-.16),p=d(+c,+l,e-.16),m=Math.hypot(l,n+.16),S=c*2/3.2,M=u*2/3.2,v=l*2/3.2,C=m/2.6,b=(S-M)*.5,E=new qe,P=new Float32Array([...f,...g,...a,...f,...a,...h,...p,...x,...h,...p,...h,...a,...x,...f,...h,...g,...p,...a]),w=new Float32Array([0,0,S,0,b+M,C,0,0,b+M,C,b,C,0,0,S,0,b+M,C,0,0,b+M,C,b,C,0,0,v,0,v*.5,C,0,0,v,0,v*.5,C]);E.setAttribute("position",new Ue(P,3)),E.setAttribute("uv",new Ue(w,2)),E.computeVertexNormals();const _=o.clone();_.side=on;const T=new G(E,_);T.castShadow=!0,T.receiveShadow=!0,i.add(T);const D=(W,H,N)=>{const z=new q(...W),Y=new q(...H),V=new q().subVectors(Y,z),J=V.length(),et=new G(new te(N,N,J+.08,6),s.iron);et.position.copy(z).add(Y).multiplyScalar(.5),et.quaternion.setFromUnitVectors(new q(0,1,0),V.normalize()),i.add(et)};D(h,a,.11),D(h,f,.075),D(h,x,.075),D(a,g,.075),D(a,p,.075),D(f,g,.065),D(x,p,.065),D(f,x,.065),D(g,p,.065);const U=new me;U.position.set(t.cx,0,t.cz),U.rotation.y=Math.atan2(-t.uz,t.ux),y(U,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const F=(W,H,N,z)=>{for(let Y=0;Y<W;Y++){const J=((Y+.5)/W-.5)*(H-.5),et=new me;N==="u"?(et.position.set(J,e-.24,z*(t.lenV*.5+.26)),y(et,.13,.15,.62,s.c15CorbelWood,0,.04,z*.04,!0),y(et,.12,.14,.38,s.c15CorbelWood,0,-.09,-z*.08,!0)):(et.position.set(z*(t.lenU*.5+.26),e-.24,J),y(et,.62,.15,.13,s.c15CorbelWood,z*.04,.04,0,!0),y(et,.38,.14,.12,s.c15CorbelWood,-z*.08,-.09,0,!0)),U.add(et)}};F(15,t.lenU,"u",-1),F(15,t.lenU,"u",1),F(10,t.lenV,"v",-1),F(10,t.lenV,"v",1);for(const W of[-u+.25,u-.25]){const H=new me;H.position.set(W,e+n-.25,0),y(H,.72,1.75,.62,s.darkTimber,0,.65,0,!0),y(H,.78,.28,.68,s.belfryDark,0,1.38,0);const N=new G(new nn(.62,.36,4),s.iron);N.rotation.y=Math.PI/4,N.scale.set(1.15,1,.95),N.position.y=1.66,N.castShadow=!0,H.add(N),U.add(H)}i.add(U)}function go(i,t,e,n,o,s=!0){y(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,c=e-.14;if(y(i,r,c,.032,o.darkGlass,0,0,.042),y(i,.04,c,.04,o.c15LightWood,0,0,.056),y(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=c*n;y(i,r+.02,l,.045,o.c15RolledBlind,0,c*.5-l*.5,.062)}s&&y(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function gg(i,t,e,n,o,s){const r=new Map;let c=null;const l=[];let u=-1/0;const d=t.parts.find(Lt=>Lt.id.endsWith("_part1"))||t.parts[0];t.parts.find(Lt=>Lt.id.endsWith("_part2"));const h=t.parts.find(Lt=>Lt.id.endsWith("_part3")),a=t.parts.find(Lt=>Lt.id.endsWith("_part4")),f=t.parts.find(Lt=>Lt.id.endsWith("_part5")),g=t.parts.find(Lt=>Lt.id.endsWith("_part6")),x=new St({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),p={...n,c15SalmonPlinthMat:x},m=new St({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),S=$n(n.c14DarkRoof,1,1),M=n.stones[1],v=new St({map:M.map,bumpMap:M.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),C=$n(n.roofs[0],1,1);let b=-1,E=-1,P=-1,w=-1;for(let Lt=0;Lt<d.exterior.length;Lt++){const Zt=d.exterior[Lt],Kt=d.exterior[(Lt+1)%d.exterior.length],Me=Kt[0]-Zt[0],Ie=Kt[1]-Zt[1],Ut=Math.hypot(Me,Ie),A=Ie/(Ut||1),X=-Me/(Ut||1);A>.7&&Ut>E&&(E=Ut,b=Lt),X<-.7&&Ut>w&&(w=Ut,P=Lt)}const _=d.exterior[b],T=d.exterior[(b+1)%d.exterior.length],D=(T[1]-_[1])/E,U=-(T[0]-_[0])/E,F=d.exterior[P],W=d.exterior[(P+1)%d.exterior.length],H=(W[1]-F[1])/w,N=-(W[0]-F[0])/w,z=e(T[0],T[1]),Y=e(_[0],_[1]),V=Math.max(z,Y)+.36,J=V+6.35,et=V+3.16,k=Math.min(...d.exterior.map(([Lt,Zt])=>e(Lt,Zt)))-3.6;{const Lt=d.exterior;u=Math.max(u,J),ti(s,t.id,{exterior:Lt,holes:[]});for(let Zt=0;Zt<Lt.length;Zt++){const Kt=Lt[Zt],Me=Lt[(Zt+1)%Lt.length],Ie=Math.hypot(Me[0]-Kt[0],Me[1]-Kt[1]);if(Ie<.05)continue;const Ut=Zt===b,A=Zt===P,X=`${d.id}_e${Zt}`,j=(Me[1]-Kt[1])/Ie,ct=-(Me[0]-Kt[0])/Ie,O=(Kt[0]+Me[0])*.5,ut=(Kt[1]+Me[1])*.5,bt=e(O,ut),vt=cn(Kt,Me,k,J,3.6,!1),_t=new G(vt,m);_t.castShadow=!0,_t.receiveShadow=!0,_t.userData={buildingId:t.id,wallKey:X,isMainFacade:Ut},i.add(_t),o.push(_t);const Dt=cn(Kt,Me,bt-.15,J,3.6,!0),At=new G(Dt,new St({visible:!1}));At.position.set(j*.04,0,ct*.04),At.visible=!1,At.userData={buildingId:t.id,wallKey:X,isPhotoOverlay:!0},i.add(At);const Rt=new me;if(Rt.userData={buildingId:t.id,wallKey:X,isFacadeDetail:!0,isMainDetail:Ut},!Ut&&!A&&Ie>=4.5){const le=fn(Kt,Me,j,ct,e),ce=15.22,pe=Math.min(e(Kt[0],Kt[1]),e(Me[0],Me[1]))-.5,re=le.placeOnFacade(.5,(ce+pe)*.5,.055);y(re,Ie+.08,ce-pe,.09,x,0,0,0),Rt.add(re);const qt=(e(Kt[0],Kt[1])+e(Me[0],Me[1]))*.5;pg(Rt,Kt,Me,qt,J,p)}i.add(Rt);const $t={wallKey:X,label:Ut?`Fachada principal (Este) · ${Ie.toFixed(1).replace(".",",")} m`:A?`Cara Norte · ${Ie.toFixed(1).replace(".",",")} m`:Yn(j,ct,Ie),mesh:_t,overlayMesh:At,decGroup:Rt,width:Ie,height:J-(bt-.15),midX:O,midZ:ut,midGroundY:bt,nx:j,nz:ct,hasPhoto:!1,photoDataUrl:null};r.set(X,$t),Ut&&(c=$t)}}const st=(W[0]-F[0])/w,tt=(W[1]-F[1])/w,at=-H,gt=-N;let Pt=1/0,Mt=-1/0,Et=1/0,dt=-1/0;for(const[Lt,Zt]of d.exterior){const Kt=Lt*st+Zt*tt,Me=Lt*at+Zt*gt;Kt<Pt&&(Pt=Kt),Kt>Mt&&(Mt=Kt),Me<Et&&(Et=Me),Me>dt&&(dt=Me)}const Z={cx:(Pt+Mt)*.5*st+(Et+dt)*.5*at,cz:(Pt+Mt)*.5*tt+(Et+dt)*.5*gt,ux:st,uz:tt,vx:at,vz:gt,lenU:Mt-Pt,lenV:dt-Et};mg(i,Z,J,3.25,S,p);const I=c.decGroup,ht=fn(_,T,D,U,e),rt=E*.96,yt=1.9,wt=2.4,Ht=ht.placeOnFacade(.48,V-wt*.5,yt*.5);y(Ht,rt,wt,yt,n.c15PorchConcrete,0,0,0,!0,!0),y(Ht,rt+.08,.1,yt+.08,n.lintelStone,0,wt*.5-.04,0,!0,!0),I.add(Ht);const zt=ht.placeOnFacade(.23,V,yt);for(let Lt=0;Lt<3;Lt++){const Zt=-(Lt+1)*.17+.08,Kt=.22+Lt*.32;y(zt,2.05,.24,.36,n.c15PorchConcrete,0,Zt,Kt,!0,!0)}I.add(zt);const L=ht.placeOnFacade(.925,V-.25,yt*.65);y(L,.98,.72,.98,v,0,0,0,!0,!0),Os(L,0,.3,0,1.35,p),I.add(L);for(const[Lt,Zt,Kt]of[[.13,yt-.25,1],[.33,yt-.25,1.08],[.83,yt-.3,1.15]]){const Me=ht.placeOnFacade(Lt,V,Zt);Os(Me,0,0,0,Kt,p),I.add(Me)}const R=ht.placeOnFacade(.59,V,.42);y(R,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),y(R,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const Lt of[-.56,.56])y(R,.06,.48,.4,n.iron,Lt,.24,0,!0),y(R,.05,.38,.05,n.iron,Lt,.62,-.17);I.add(R);const it=et-.22-V,pt=.94,xt=it-pt-.22;for(const Lt of[.06,.4]){const Zt=ht.placeOnFacade(Lt,V,1.56);y(Zt,.44,pt,.44,x,0,pt*.5,0,!0,!0),y(Zt,.5,.08,.5,x,0,pt-.04,0,!0),y(Zt,.38,.08,.38,n.c15ColumnWhite,0,pt+.04,0,!0);const Kt=new G(new te(.145,.165,xt,16),n.c15ColumnWhite);Kt.position.y=pt+.08+xt*.5,Kt.castShadow=!0,Kt.receiveShadow=!0,Zt.add(Kt),y(Zt,.36,.08,.36,n.c15ColumnWhite,0,pt+.08+xt+.04,0,!0),y(Zt,.42,.09,.42,n.c15ColumnWhite,0,pt+.08+xt+.11,0,!0),I.add(Zt)}const ft=E*.94,Xt=1.72,Ot=ht.placeOnFacade(.48,et-.12,Xt*.5);y(Ot,ft,.24,Xt,x,0,0,0,!0,!0),y(Ot,ft-.08,.05,Xt-.08,n.c15ColumnWhite,0,-.13,0);const Bt=.98,se=.12+Bt,Tt=.2,Vt=Xt*.5-.06;y(Ot,ft-.04,.042,.042,n.iron,0,se,Vt),y(Ot,ft-.04,.032,.032,n.iron,0,Tt,Vt),y(Ot,ft-.04,.025,.025,n.iron,0,se-.14,Vt);const kt=42;for(let Lt=0;Lt<kt;Lt++){const Zt=(Lt/(kt-1)-.5)*(ft-.12);y(Ot,.022,Bt,.022,n.iron,Zt,.12+Bt*.5,Vt)}for(const Lt of[-(ft*.5-.04),ft*.5-.04]){y(Ot,.04,.042,Xt-.08,n.iron,Lt,se,0),y(Ot,.032,.032,Xt-.08,n.iron,Lt,Tt,0);for(let Zt=0;Zt<7;Zt++){const Kt=(Zt/6-.5)*(Xt-.14);y(Ot,.022,Bt,.022,n.iron,Lt,.12+Bt*.5,Kt)}}I.add(Ot);const ie=ht.placeOnFacade(.18,V+1.58,.02);go(ie,.94,1.66,0,p,!0),Os(ie,-.22,-.82,.16,.52,p),I.add(ie);const Ft=1.22,lt=1.82,It=ht.placeOnFacade(.46,V,.02),Nt=new ln;Nt.moveTo(-Ft*.5,0),Nt.lineTo(-Ft*.5,lt),Nt.absarc(0,lt,Ft*.5,Math.PI,0,!0),Nt.lineTo(Ft*.5,0),Nt.closePath();const B=new G(new Cn(Nt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);B.position.z=.01,It.add(B);const ot=new ln;ot.moveTo(-Ft*.44,lt+.04),ot.absarc(0,lt+.04,Ft*.44,Math.PI,0,!0),ot.closePath();const K=new G(new qn(ot,14),n.darkGlass);K.position.z=.075,It.add(K),y(It,Ft+.3,.09,.24,n.lintelStone,0,.04,.1,!0),I.add(It);const nt=ht.placeOnFacade(.56,V+1.48,.04);y(nt,.24,.32,.12,n.iron,0,0,.05,!0),y(nt,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),I.add(nt);const Q=ht.placeOnFacade(.72,V+1.58,.02);go(Q,1.04,1.72,0,p,!0),Os(Q,.2,-.84,.16,.54,p),I.add(Q);const mt=ht.placeOnFacade(.91,V+2.22,.04);y(mt,.68,.34,.04,n.c15NamePlaque,0,0,.015),I.add(mt);const Ct=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const Lt of Ct){const Zt=ht.placeOnFacade(Lt.s,et+Lt.h*.5,.02);go(Zt,Lt.w,Lt.h,Lt.blind,p,!1),I.add(Zt)}const Wt=r.get(`${d.id}_e4`).decGroup,Yt=fn(F,W,H,N,e),de=14.08,oe=15.22,ne=Math.min(e(F[0],F[1]),e(W[0],W[1]))-.6,ge=Yt.placeOnFacade(.5,(de+ne)*.5,.065);y(ge,w+.12,de-ne,.13,v,0,0,0,!1,!0),Wt.add(ge);const Qt=Yt.placeOnFacade(.5,(oe+de)*.5,.035);y(Qt,w+.08,oe-de,.07,x,0,0,0,!1,!0),y(Qt,w+.1,.06,.095,x,0,(oe-de)*.5+.02,.01),Wt.add(Qt);for(const Lt of[.25,.75]){const Zt=Yt.placeOnFacade(Lt,16.35,.02);go(Zt,.84,1.66,0,p,!1),Wt.add(Zt);const Kt=Yt.placeOnFacade(Lt,18.72,.02);go(Kt,1.04,2.02,.35,p,!1),y(Kt,1.26,.15,.36,x,0,-1.06,.18,!0);const Me=.96,Ie=-.98,Ut=.32;y(Kt,1.2,.038,.038,n.iron,0,Ie+Me,Ut),y(Kt,1.2,.03,.03,n.iron,0,Ie+.08,Ut);for(let A=0;A<9;A++){const X=(A/8-.5)*1.1;if(y(Kt,.022,Me,.022,n.iron,X,Ie+Me*.5,Ut),A%2===1&&A<8){const j=new G(new ri(.065,.011,6,10),n.iron);j.position.set(X,Ie+Me*.5,Ut),Kt.add(j)}}for(const A of[-.58,.58])y(Kt,.03,.036,.32,n.iron,A,Ie+Me,.16),y(Kt,.028,.028,.32,n.iron,A,Ie+.08,.16);Wt.add(Kt)}const ee=Yt.placeOnFacade(.5,17.55,.02),xe=.66,Pe=.88,Gt=new ln;Gt.moveTo(-xe*.5,-Pe*.5),Gt.lineTo(-xe*.5,Pe*.5),Gt.absarc(0,Pe*.5,xe*.5,Math.PI,0,!0),Gt.lineTo(xe*.5,-Pe*.5),Gt.closePath();const _e=new G(new Cn(Gt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);_e.position.z=.02,ee.add(_e),y(ee,.86,.24,.3,x,0,-Pe*.5-.14,.14,!0),y(ee,.92,.06,.34,x,0,-Pe*.5-.04,.15,!0),Wt.add(ee);const fe=Yt.placeOnFacade(.5,19.65,.02);go(fe,.66,.86,.25,p,!1),y(fe,.84,.22,.28,x,0,-.54,.13,!0),y(fe,.9,.06,.32,x,0,-.44,.14,!0),Wt.add(fe);const be=Yt.placeOnFacade(.025,J-2.3,.04);l.push(Pl(be,-1,.62,p)),Wt.add(be);const Fe=Yt.placeOnFacade(.97,J-2.5,.04);l.push(Pl(Fe,1,.58,p)),Wt.add(Fe);for(const Lt of[h,a,f,g].filter(Boolean)){const Zt=Lt.exterior;if(!Zt||Zt.length<3)continue;const Kt=Zt.map(([X,j])=>e(X,j)),Me=Math.min(...Kt),Ie=Math.max(...Kt),Ut=Me-3.6,A=Ie+.4+Math.max(1,Lt.floors)*2.8;A>u&&(u=A),ti(s,t.id,Lt);for(let X=0;X<Zt.length;X++){const j=Zt[X],ct=Zt[(X+1)%Zt.length],O=Math.hypot(ct[0]-j[0],ct[1]-j[1]);if(O<.05)continue;const ut=`${Lt.id}_e${X}`,bt=(ct[1]-j[1])/O,vt=-(ct[0]-j[0])/O,_t=(j[0]+ct[0])*.5,Dt=(j[1]+ct[1])*.5,At=e(_t,Dt),Rt=cn(j,ct,Ut,A,3.5,!1),$t=new G(Rt,v);$t.castShadow=!0,$t.receiveShadow=!0,$t.userData={buildingId:t.id,wallKey:ut,isMainFacade:!1},i.add($t),o.push($t);const le=cn(j,ct,At-.15,A,3.5,!0),ce=new G(le,new St({visible:!1}));ce.position.set(bt*.035,0,vt*.035),ce.visible=!1,ce.userData={buildingId:t.id,wallKey:ut,isPhotoOverlay:!0},i.add(ce);const pe=new me;if(pe.userData={buildingId:t.id,wallKey:ut,isFacadeDetail:!0,isMainDetail:!1},Lt===a&&O>=3.8){const re=(e(j[0],j[1])+e(ct[0],ct[1]))*.5;fg(pe,j,ct,re,A,Lt.floors,p)}if(Lt===g&&X===2){const re=fn(j,ct,bt,vt,e),qt=re.groundAtS(.5),Ae=re.placeOnFacade(.5,qt,.03);y(Ae,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),y(Ae,2.25,2.85,.09,n.belfryDark,0,1.35,.03),pe.add(Ae)}i.add(pe),r.set(ut,{wallKey:ut,label:Yn(bt,vt,O),mesh:$t,overlayMesh:ce,decGroup:pe,width:O,height:A-(At-.15),midX:_t,midZ:Dt,midGroundY:At,nx:bt,nz:vt,hasPhoto:!1,photoDataUrl:null})}if(Lt===a||Lt===g){const X=Lt===a?[Zt[3],Zt[4]]:[Zt[1],Zt[2]],j=X[1][0]-X[0][0],ct=X[1][1]-X[0][1],O=Math.hypot(j,ct)||1,ut=j/O,bt=ct/O,vt=-bt,_t=ut;let Dt=1/0,At=-1/0,Rt=1/0,$t=-1/0;for(const[ce,pe]of Zt){const re=ce*ut+pe*bt,qt=ce*vt+pe*_t;re<Dt&&(Dt=re),re>At&&(At=re),qt<Rt&&(Rt=qt),qt>$t&&($t=qt)}const le={cx:(Dt+At)*.5*ut+(Rt+$t)*.5*vt,cz:(Dt+At)*.5*bt+(Rt+$t)*.5*_t,ux:ut,uz:bt,vx:vt,vz:_t,lenU:At-Dt,lenV:$t-Rt};_i(i,le,A,.44,C,v,n,-1,!1)}else is(i,Zt,A,C,3.2)}return{walls:r,mainFacade:c,buildingMaxY:Math.max(u,J+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const E0={"C-01":W1,"C-02":J1,"C-06":tg,"C-12":og,"C-13":lg,"C-14":hg,"C-15":gg};function xg(i){return!!(i&&E0[i.id])}function _g(i,t,e,n,o,s){return E0[t.id](i,t,e,n,o,s)}function vg(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function Il(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,c]=e[o],[l,u]=e[s];c>t!=u>t&&i<(l-r)*(t-c)/(u-c||1e-12)+r&&(n=!n)}return n}function Dl(i,t,e,n,o,s){const r=o-e,c=s-n,l=r*r+c*c;if(l<1e-9)return Math.hypot(i-e,t-n);const u=Math.max(0,Math.min(1,((i-e)*r+(t-n)*c)/l));return Math.hypot(i-(e+u*r),t-(n+u*c))}function Mg(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,p]=i[g],[m,S]=i[(g+1)%i.length],M=m-x,v=S-p,C=Math.hypot(M,v);C>t&&(t=C,e=M/C,n=v/C)}const o=-n,s=e;let r=1/0,c=-1/0,l=1/0,u=-1/0;for(const[g,x]of i){const p=g*e+x*n,m=g*o+x*s;p<r&&(r=p),p>c&&(c=p),m<l&&(l=m),m>u&&(u=m)}const d=c-r,h=u-l,a=(r+c)*.5*e+(l+u)*.5*o,f=(r+c)*.5*n+(l+u)*.5*s;return h>d?{cx:a,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:h,lenV:d,area:d*h}:{cx:a,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:d,lenV:h,area:d*h}}function Wr(i,t,e,n,o=3.5,s=!1){const[r,c]=i,[l,u]=t,d=Math.hypot(l-r,u-c),h=n-e,a=new qe,f=new Float32Array([r,e,c,r,n,c,l,n,u,r,e,c,l,n,u,l,e,u]),g=s?1:d/o,x=s?1:h/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return a.setAttribute("position",new Ue(f,3)),a.setAttribute("uv",new Ue(p,2)),a.computeVertexNormals(),a}function Ll(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Sg(i,t,e,n,o,s,r,c){const u=t.lenU*.5+.42,d=t.lenV*.5+.42,h=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),a=(st,tt,at)=>[t.cx+st*t.ux+tt*t.vx,at,t.cz+st*t.uz+tt*t.vz],f=a(-u,0,e+h),g=a(+u,0,e+h),x=a(-u,-d,e-.16),p=a(+u,-d,e-.16),m=a(-u,+d,e-.16),S=a(+u,+d,e-.16),M=Math.hypot(d,h+.16),v=u*2/3.2,C=M/2.6,b=new qe,E=new Float32Array([...x,...p,...g,...x,...g,...f,...S,...m,...f,...S,...f,...g]),P=new Float32Array([0,0,v,0,v,C,0,0,v,C,0,C,0,0,v,0,v,C,0,0,v,C,0,C]);b.setAttribute("position",new Ue(E,3)),b.setAttribute("uv",new Ue(P,2)),b.computeVertexNormals();const w=new G(b,o);w.material.side=on,w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new te(.11,.11,u*2+.12,6);_.rotateZ(Math.PI/2);const T=new G(_,r.darkTimber);T.position.set(t.cx,e+h+.04,t.cz),T.rotation.y=Math.atan2(-t.uz,t.ux),i.add(T);const D=t.lenU*.5-.02,U=t.lenV*.5,F=a(-D,-U,e),W=a(-D,+U,e),H=a(-D,0,e+h),N=a(+D,+U,e),z=a(+D,-U,e),Y=a(+D,0,e+h),V=new qe,J=new Float32Array([...W,...F,...H,...z,...N,...Y]),et=new Float32Array([0,0,U*2/3.5,0,U/3.5,h/3.5,0,0,U*2/3.5,0,U/3.5,h/3.5]);V.setAttribute("position",new Ue(J,3)),V.setAttribute("uv",new Ue(et,2)),V.computeVertexNormals();const $=s.clone();$.side=on;const k=new G(V,$);if(k.castShadow=!0,k.receiveShadow=!0,i.add(k),c){const st=a(t.lenU*.22,t.lenV*.16,e+h*.65),tt=new me;tt.position.set(st[0],st[1],st[2]);const at=new G(new te(.42,.48,2.25,10),r.lintelStone);at.position.y=.9,at.castShadow=!0,tt.add(at);const gt=new G(new nn(.62,.72,10),o);gt.position.y=2.3,gt.castShadow=!0,tt.add(gt);const Pt=new G(new xn(.11,7,7),r.lintelStone);Pt.position.y=2.7,tt.add(Pt),i.add(tt)}}function yg(i,t,e,n,o,s){const r=new ln;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new Zs;f.forEach(([x,p],m)=>{m===0?g.moveTo(x,-p):g.lineTo(x,-p)}),g.closePath(),r.holes.push(g)}const c=new Cn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});c.rotateX(-Math.PI/2);const l=c.attributes.position,u=c.attributes.uv;for(let f=0;f<l.count;f++)u.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);u.needsUpdate=!0;const d=new G(c,o);d.position.y=n-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const h=new Cn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});h.rotateX(-Math.PI/2);const a=new G(h,s.darkTimber);a.position.y=n-.14,i.add(a)}function wg(i,t,e,n,o,s,r,c,l,u){const[d,h]=t,[a,f]=e,g=a-d,x=f-h,p=Math.hypot(g,x);if(p<3.4)return;const m=x/p,S=-g/p,M=Math.atan2(m,S),v=(E,P,w=.05)=>{const _=d+g*E+m*w,T=h+x*E+S*w,D=new me;return D.position.set(_,P,T),D.rotation.y=M,D};if(r){const E=v(.5,n,.04),P=u?1.85:1.15,w=u?2.75:2.15,_=P+.44,T=new G(new he(_,w+.18,.24),c.lintelStone);T.position.set(0,(w+.18)*.5-.15,.04),E.add(T);const D=new G(new te(_*.5,_*.5,.24,14,1,!1,0,Math.PI),c.lintelStone);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/2,D.position.set(0,w-.02,.04),E.add(D);const U=new G(new he(P,w-.05,.08),c.oakDoor);U.position.set(0,(w-.05)*.5-.15,.15),E.add(U);const F=new G(new te(P*.5,P*.5,.08,12,1,!1,0,Math.PI),c.oakDoor);F.rotation.z=Math.PI/2,F.rotation.x=Math.PI/2,F.position.set(0,w-.16,.15),E.add(F),i.add(E)}if(u||s<1)return;const C=Math.max(1,Math.min(4,Math.floor((p-1.4)/3.4))),b=Math.min(s,4);for(let E=1;E<b;E++){const P=n+E*2.85+.55;if(!(P+.85>o))for(let w=0;w<C;w++){const _=(w+1)/(C+1),T=v(_,P,.04),D=.82,U=1.18,F=new G(new he(D+.24,.12,.24),c.lintelStone);F.position.set(0,-U*.5-.04,.08),T.add(F);const W=new G(new he(D+.28,.16,.2),c.lintelStone);W.position.set(0,U*.5+.06,.05),T.add(W);const H=new G(new he(D,U,.06),c.darkGlass);H.position.set(0,0,.03),T.add(H);const N=new G(new he(.05,U,.09),c.darkTimber);N.position.set(0,0,.05),T.add(N);const z=new G(new he(D,.05,.09),c.darkTimber);z.position.set(0,.12,.05),T.add(z);const Y=.32,V=new G(new he(Y,U-.04,.05),l);V.position.set(-D*.5-Y*.5-.02,0,.07),T.add(V);const J=new G(new he(Y,U-.04,.05),l);if(J.position.set(D*.5+Y*.5+.02,0,.07),T.add(J),r&&E===1&&w===Math.floor(C/2)){const et=new G(new he(1.7,.1,.65),c.lintelStone);et.position.set(0,-U*.5-.08,.32),T.add(et);const $=new G(new he(1.7,.05,.05),c.iron);$.position.set(0,-U*.5+.78,.6),T.add($);for(let tt=-3;tt<=3;tt++){const at=new G(new he(.035,.86,.035),c.iron);at.position.set(tt*.25,-U*.5+.35,.6),T.add(at)}const k=new G(new he(.04,.05,.6),c.iron);k.position.set(-.83,-U*.5+.78,.32),T.add(k);const st=k.clone();st.position.x=.83,T.add(st)}i.add(T)}}}function bg(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),c=t.cz-t.uz*(t.lenU*.42),l=new me;l.position.set(r,e-2,c),l.rotation.y=Math.atan2(-t.uz,t.ux);const u=n.churchStone.map.clone(),d=n.churchStone.bumpMap.clone();u.repeat.set(1.3,4),d.repeat.set(1.3,4),u.needsUpdate=!0,d.needsUpdate=!0;const h=new St({map:u,bumpMap:d,bumpScale:.09,roughness:.9}),a=new G(new he(4.3,13.8+2,4.3),h);a.position.y=(13.8+2)*.5,a.castShadow=!0,a.receiveShadow=!0,l.add(a);const f=new G(new he(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let M=0;M<4;M++){const v=new me;v.rotation.y=M*Math.PI/2;for(const C of[-.82,.82]){const b=new G(new he(.92,1.55,.14),n.belfryDark);b.position.set(C,g,4.3*.5+.02),v.add(b);const E=new G(new te(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(C,g+.77,4.3*.5+.02),v.add(E)}l.add(v)}const x=$n(n.roofs[0],2,2),p=new G(new nn(4.3*.79,4.4,4),x);p.rotation.y=Math.PI/4,p.position.y=13.8+2+2.2-.12,p.castShadow=!0,l.add(p);const m=new G(new he(.11,1.65,.11),n.iron);m.position.y=13.8+2+4.4+.45,l.add(m);const S=new G(new he(.95,.11,.11),n.iron);S.position.y=13.8+2+4.4+.8,l.add(S),i.add(l)}function Tg(i,t,e,n){const o=new me;o.name="village_buildings",i.add(o);const s=new Map,r=[],c=[],l=[];for(const u of t.buildings){const d=new me;d.name=`building_${u.id}`,d.userData={buildingId:u.id};let h=null,a=new Map,f=-1/0,g=null,x=null;if(xg(u)){const C=_g(d,u,e,n,r,c);a=C.walls,h=C.mainFacade,f=C.buildingMaxY,g=C.customStyleLabel,x=C.customFocus||null,C.lanternRef&&l.push(C.lanternRef),C.lanternRefs&&l.push(...C.lanternRefs)}else{const C=u.isChurch?n.churchStone:n.stones[u.stoneVariant%n.stones.length],b=n.roofs[u.roofVariant%n.roofs.length],E=n.shutterColors[u.stoneVariant%n.shutterColors.length],P=[...u.parts].sort((w,_)=>{if(u.isChurch)return _.area-w.area;const T=w.floors*100+w.area;return _.floors*100+_.area-T})[0];for(const w of u.parts){const _=w.exterior;if(!_||_.length<3)continue;const T=_.map(([V,J])=>e(V,J)),D=Math.min(...T),U=Math.max(...T),F=T.reduce((V,J)=>V+J,0)/T.length,W=D-3.6;let H,N=!0;if(u.isChurch)H=F+6.8;else if(w.floors===0)H=U+1.35,N=!1;else if(u.condition==="declined")H=F+Math.max(2.1,w.floors*2.05),N=!1;else{const V=u.use==="2_agriculture"||u.use==="3_industrial"?2.65:2.95;H=U+.4+w.floors*V}H>f&&(f=H),c.push({buildingId:u.id,exterior:_,holes:w.holes||[],minX:Math.min(..._.map(V=>V[0])),maxX:Math.max(..._.map(V=>V[0])),minZ:Math.min(..._.map(V=>V[1])),maxZ:Math.max(..._.map(V=>V[1]))});let z=-1;if(w===P&&w.floors>=1&&u.condition!=="declined"){if(u.entrance){let V=1/0;for(let J=0;J<_.length;J++){const et=_[J],$=_[(J+1)%_.length];if(Math.hypot($[0]-et[0],$[1]-et[1])<2.2)continue;const st=Dl(u.entrance[0],u.entrance[1],et[0],et[1],$[0],$[1]);st<V&&(V=st,z=J)}}if(z===-1){let V=-1;for(let J=0;J<_.length;J++){const et=_[J],$=_[(J+1)%_.length],k=Math.hypot($[0]-et[0],$[1]-et[1]);k>V&&(V=k,z=J)}}}const Y=new St({map:C.map,bumpMap:C.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let V=0;V<_.length;V++){const J=_[V],et=_[(V+1)%_.length],$=Math.hypot(et[0]-J[0],et[1]-J[1]);if($<.05)continue;const k=V===z,st=`${w.id}_e${V}`,tt=(et[1]-J[1])/$,at=-(et[0]-J[0])/$,gt=(J[0]+et[0])*.5,Pt=(J[1]+et[1])*.5,Mt=e(gt,Pt),Et=Wr(J,et,W,H,3.5,!1),dt=new G(Et,Y);dt.castShadow=!0,dt.receiveShadow=!0,dt.userData={buildingId:u.id,wallKey:st,isMainFacade:k},d.add(dt),r.push(dt);const Z=Wr(J,et,Mt-.15,H,3.5,!0),I=new G(Z,new St({visible:!1}));I.position.set(tt*.035,0,at*.035),I.visible=!1,I.userData={buildingId:u.id,wallKey:st,isPhotoOverlay:!0},d.add(I);const ht=new me;if(ht.userData={buildingId:u.id,wallKey:st,isFacadeDetail:!0,isMainDetail:k},w.floors>=1&&u.condition!=="declined"&&$>=3.4){const yt=(e(J[0],J[1])+e(et[0],et[1]))*.5;wg(ht,J,et,yt,H,w.floors,k,n,E,u.isChurch)}d.add(ht);const rt={wallKey:st,label:k?`Fachada principal · ${Ll(tt,at,$)}`:Ll(tt,at,$),mesh:dt,overlayMesh:I,decGroup:ht,width:$,height:H-(Mt-.15),midX:gt,midZ:Pt,midGroundY:Mt,nx:tt,nz:at,hasPhoto:!1,photoDataUrl:null};a.set(st,rt),k&&(h=rt)}for(const V of w.holes||[])for(let J=0;J<V.length;J++){const et=V[J],$=V[(J+1)%V.length];if(Math.hypot($[0]-et[0],$[1]-et[1])<.05)continue;const k=Wr(et,$,W,H,3.5,!1),st=new G(k,Y);st.castShadow=!0,st.receiveShadow=!0,st.userData={buildingId:u.id},d.add(st),r.push(st)}if(N){const V=Mg(_),J=vg(_),et=V.area>0?J/V.area:0,$=$n(b,1,1);if((!w.holes||w.holes.length===0)&&et>.72){const k=u.isChurch?.62:.44,st=!u.isChurch&&w===P&&u.use==="1_residential";Sg(d,V,H,k,$,Y,n,st)}else yg(d,_,w.holes||[],H,$,n);u.isChurch&&w===P&&bg(d,V,F,n)}else{const V=new ln;_.forEach(([$,k],st)=>{st===0?V.moveTo($,-k):V.lineTo($,-k)}),V.closePath();const J=new qn(V);J.rotateX(-Math.PI/2);const et=new G(J,n.lintelStone);et.position.y=H+.02,et.receiveShadow=!0,d.add(et)}}}const p=new Ui().setFromObject(d),m=new q,S=new q;p.getSize(m),p.getCenter(S);const M=new ud(new he(m.x+.65,m.y+.65,m.z+.65)),v=new Ju(M,n.highlightLineMat);v.position.copy(S),v.visible=!1,i.add(v),o.add(d),s.set(u.id,{data:u,group:d,highlightMesh:v,walls:a,mainFacade:h,customStyleLabel:g,customFocus:x,centerX:S.x,centerZ:S.z,topY:f})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:c,setLanternGlow(u){for(const d of l)d.glassMat.emissiveIntensity=.18+u*2.4,d.light.intensity=u*12},isBlocked(u,d,h=.65){for(const a of c)if(!(u<a.minX-h||u>a.maxX+h||d<a.minZ-h||d>a.maxZ+h)){if(Il(u,d,a.exterior)){let f=!1;for(const g of a.holes)if(Il(u,d,g)){f=!0;break}if(!f)return!0}for(let f=0;f<a.exterior.length;f++){const g=a.exterior[f],x=a.exterior[(f+1)%a.exterior.length];if(Dl(u,d,g[0],g[1],x[0],x[1])<h)return!0}}return!1}}}function Ul(i){let t=0;for(const r of i){const c=r.index?r.toNonIndexed():r;t+=c.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const c=r.index?r.toNonIndexed():r;c.attributes.normal||c.computeVertexNormals();const l=c.attributes.position.array,u=c.attributes.normal.array;e.set(l,o),n.set(u,o),o+=l.length}const s=new qe;return s.setAttribute("position",new Ue(e,3)),s.setAttribute("normal",new Ue(n,3)),s}function Eg(i,t,e,n){const o=new me;o.name="vegetation_and_props",i.add(o);const s=t.trees||[],r=s.filter(p=>p.t===0),c=s.filter(p=>p.t!==0);if(r.length>0){const p=new te(.16,.34,4.2,6);p.translate(0,2.1,0);const m=new St({color:6045228,roughness:.95}),S=new nn(2.3,3.6,7);S.translate(0,4.2,0);const M=new nn(1.85,3.3,7);M.translate(0,6.2,0);const v=new nn(1.25,2.8,7);v.translate(0,8,0);const C=Ul([S,M,v]),b=new St({color:3099442,roughness:.9,flatShading:!0}),E=new bs(p,m,r.length),P=new bs(C,b,r.length);E.castShadow=!1,P.castShadow=!0,P.receiveShadow=!0;const w=new _n,_=new ke;r.forEach((T,D)=>{const U=e(T.x,T.z)-.35;w.position.set(T.x,U,T.z),w.rotation.set(0,T.r||0,0),w.scale.set(T.s*.95,T.s*1.12,T.s*.95),w.updateMatrix(),E.setMatrixAt(D,w.matrix),P.setMatrixAt(D,w.matrix);const F=.85+D*37%100/300;_.setRGB(.18*F,.3*F,.19*F),P.setColorAt(D,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}if(c.length>0){const p=new te(.18,.32,3,6);p.translate(0,1.5,0);const m=new St({color:5193262,roughness:.96}),S=new Ii(2.2,0);S.translate(0,4.2,0);const M=new Ii(1.55,0);M.translate(1.1,3.8,.4);const v=new Ii(1.45,0);v.translate(-1,3.7,-.5);const C=Ul([S,M,v]),b=new St({color:16777215,roughness:.92,flatShading:!0}),E=new bs(p,m,c.length),P=new bs(C,b,c.length);P.castShadow=!0,P.receiveShadow=!0;const w=new _n,_=new ke;c.forEach((T,D)=>{const U=e(T.x,T.z)-.35;w.position.set(T.x,U,T.z),w.rotation.set(0,T.r||0,0),w.scale.set(T.s*.92,T.s*.88,T.s*.92),w.updateMatrix(),E.setMatrixAt(D,w.matrix),P.setMatrixAt(D,w.matrix);const F=D*53%100/100;_.setRGB(.27+F*.14,.38+F*.1,.18+F*.04),P.setColorAt(D,_)}),E.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),o.add(E),o.add(P)}const l=new St({color:2369064,roughness:.55,metalness:.7}),u=new St({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),d=[],h=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],a=[];for(const[p,m]of h){let S=p,M=m;if(n(S,M,1.3)){let _=!1;for(let T=2;T<=12&&!_;T+=2)for(let D=0;D<8;D++){const U=D/8*Math.PI*2,F=p+Math.cos(U)*T,W=m+Math.sin(U)*T;if(!n(F,W,1.3)){S=F,M=W,_=!0;break}}if(!_)continue}const v=e(S,M),C=new me;C.position.set(S,v,M);const b=new G(new te(.055,.085,3.6,8),l);b.position.y=1.8,b.castShadow=!0,C.add(b);const E=new G(new he(.55,.06,.06),l);E.position.set(.25,3.55,0),C.add(E);const P=new G(new nn(.24,.18,4),l);P.rotation.y=Math.PI/4,P.position.set(.48,3.5,0),C.add(P);const w=new G(new he(.22,.28,.22),u);if(w.position.set(.48,3.28,0),C.add(w),a.length<4){const _=new ai(16758880,0,22,1.6);_.position.set(.48,3.25,0),C.add(_),d.push(_)}o.add(C),a.push([S,M])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[p,m]of g){const S=f.x+p,M=f.z+m;if(!n(S,M,1.2)){x=[S,M];break}}if(x){const[p,m]=x,S=e(p,m),M=new me;M.position.set(p,S,m),M.rotation.y=f.yaw+Math.PI*.12;const v=new St({color:4928804,roughness:.9}),C=new G(new te(.06,.075,2,8),v);C.position.y=1,C.castShadow=!0,M.add(C);const b=document.createElement("canvas");b.width=512,b.height=192;const E=b.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,b.width,b.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,b.width-24,b.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const P=new Se(b);P.colorSpace=$e;const w=new St({map:P,roughness:.78}),_=new G(new he(1.55,.58,.08),v);_.position.y=1.75,_.castShadow=!0,M.add(_);const T=new G(new Ln(1.5,.54),w);T.position.set(0,1.75,.045),M.add(T);const D=new G(new Ln(1.5,.54),w);D.position.set(0,1.75,-.045),D.rotation.y=Math.PI,M.add(D),o.add(M)}return{setLanternGlow(p){u.emissiveIntensity=.15+p*2.2;for(const m of d)m.intensity=p*14}}}const xo=1.68,Xr=1.5,Yr=4.4,Fl=2.2,Ag=9.5,$r=-.2,Nl=.42,Ol=18,zl=.65,Cg=.85,Rg=6.95,Bl=21,Pg=.12;function Ig(i,t,e,n,o,s,r={}){const c=r.character||null,l=r.onModeChange||null,u=o.x,d=o.z,h=e(u,d),a={mode:"third",lastWalkMode:"third",pos:new q(u,h+xo,d),groundPos:{x:u,z:d},footY:h,velY:0,isGrounded:!0,jumpOffset:0,jumpBuffer:0,landImpact:0,yaw:o.yaw||0,charYaw:o.yaw||0,pitch:$r,cameraDist:Yr,currentCamDist:Yr,camPos:new q,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new q(0,1,0),g={pos:new q,safeDist:Yr};function x($,k=a.mode){return k==="third"?Math.max(-1.15,Math.min(.55,$)):Math.max(-1.42,Math.min(1.42,$))}function p($){return $==="walk"?a.lastWalkMode||"third":$==="third"||$==="first"||$==="drone"?$:a.lastWalkMode||"third"}function m($,k){let st=(k-$+Math.PI)%(Math.PI*2)-Math.PI;return st<-Math.PI&&(st+=Math.PI*2),st}function S($,k,st){const at=e($-.35,k),gt=e($+.35,k),Pt=e($,k-.35),Mt=e($,k+.35);return st.set(at-gt,2*.35,Pt-Mt).normalize()}function M($,k){const st=Math.cos(k);return{x:-Math.sin($)*st,y:Math.sin(k),z:-Math.cos($)*st}}function v($,k,st,tt,at,gt){const Pt=M(tt,at);let Mt=0;for(let Et=1;Et<=Ol;Et++){const dt=.08+.92*Et/Ol,Z=gt*dt,I=$-Pt.x*Z,ht=k-Pt.y*Z,rt=st-Pt.z*Z;if(n(I,rt,Nl)||ht<e(I,rt)+Nl)return Math.max(zl,Mt||zl);Mt=Z}return gt}function C($,k,st,tt,at,gt){const Mt=e($,k)+Xr,Et=v($,Mt,k,st,tt,at),dt=M(st,tt),Z=$-dt.x*Et,I=k-dt.z*Et,ht=Math.max(Mt-dt.y*Et,e(Z,I)+.35);return gt.pos.set(Z,ht,I),gt.safeDist=Et,gt}function b($,k,st=.85){let tt=Math.max(-460,Math.min(460,$)),at=Math.max(-460,Math.min(460,k));if(!n(tt,at,st))return{x:tt,z:at};for(let gt=2;gt<=24;gt+=2)for(let Pt=0;Pt<12;Pt++){const Mt=Pt/12*Math.PI*2,Et=Math.max(-460,Math.min(460,tt+Math.cos(Mt)*gt)),dt=Math.max(-460,Math.min(460,at+Math.sin(Mt)*gt));if(!n(Et,dt,st))return{x:Et,z:dt}}return{x:o.x,z:o.z}}function E(){const $=document.getElementById("crosshair");$&&$.classList.toggle("hidden",!(a.pointerLocked&&a.mode==="first"))}function P($){a.footY=$,a.velY=0,a.isGrounded=!0,a.jumpOffset=0,a.jumpBuffer=0,a.landImpact=0}function w(){(a.mode==="third"||a.mode==="first")&&(a.jumpBuffer=Pg)}function _($,k,st){if(!c)return;const tt=a.mode==="drone",at=tt?a.groundPos.x:a.pos.x,gt=tt?a.groundPos.z:a.pos.z,Pt=e(at,gt);S(at,gt,f),c.setPose(at,Pt,gt,a.charYaw,f),c.update($,{speed:k,maxWalkSpeed:5.6,isSprinting:st,jumpOffset:tt?0:a.jumpOffset,jumpVel:tt?0:a.velY,isGrounded:tt?!0:a.isGrounded,landImpact:tt?0:a.landImpact});const Mt=a.mode==="first"||a.mode==="third"&&a.currentCamDist<Cg;c.setVisible(!Mt)}function T($){const k=p($);if(a.mode===k)return;const st=a.mode;if(a.mode=k,(k==="third"||k==="first")&&(a.lastWalkMode=k),a.transition=null,E(),k==="drone"){const tt=st==="drone"?a.groundPos.x:a.pos.x,at=st==="drone"?a.groundPos.z:a.pos.z;a.groundPos.x=tt,a.groundPos.z=at,P(e(tt,at));const gt=new q(tt-45,Math.max(e(tt,at)+58,75),at+65),Pt=0,Mt=-10,Et=Pt-gt.x,dt=Mt-gt.z,Z=Math.atan2(-Et,-dt),I=Math.hypot(Et,dt),ht=e(Pt,Mt)-gt.y,rt=x(Math.atan2(ht,I),"drone");a.transition={kind:"drone",fromPos:i.position.clone(),toPos:gt,fromYaw:a.yaw,toYaw:Z,fromPitch:a.pitch,toPitch:rt,t:0,dur:.9};return}if(st==="drone"){const tt=Math.max(-440,Math.min(440,a.pos.x)),at=Math.max(-440,Math.min(440,a.pos.z)),gt=b(tt,at,.9),Pt=e(gt.x,gt.z),Mt=k==="third"?$r:-.02;a.groundPos.x=gt.x,a.groundPos.z=gt.z,P(Pt),a.charYaw=a.yaw;const Et=new q(gt.x,Pt+xo,gt.z),dt=k==="third"?C(gt.x,gt.z,a.yaw,Mt,a.cameraDist,g).pos.clone():Et.clone();a.pos.copy(Et),a.currentCamDist=k==="third"?g.safeDist:0,a.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:dt,fromYaw:a.yaw,toYaw:a.yaw,fromPitch:a.pitch,toPitch:Mt,t:0,dur:.75};return}if(k==="third"){a.charYaw=a.yaw;const tt=a.pitch>-.08&&a.pitch<.14?$r:x(a.pitch,"third");Math.abs(tt-a.pitch)>.01&&(a.transition={kind:"pitch",fromPitch:a.pitch,toPitch:tt,t:0,dur:.3})}else{const tt=Math.max(-.5,x(a.pitch,"first"));Math.abs(tt-a.pitch)>.01&&(a.transition={kind:"pitch",fromPitch:a.pitch,toPitch:tt,t:0,dur:.25})}}function D($,k,st=null,tt=null,at=!1){const gt=a.mode;at&&a.mode==="drone"&&(a.mode=a.lastWalkMode||"third",E(),l&&l(a.mode,!1));const Pt=Math.max(-460,Math.min(460,$)),Mt=Math.max(-460,Math.min(460,k)),Et=a.mode==="drone"?{x:Pt,z:Mt}:b(Pt,Mt,.85),dt=e(Et.x,Et.z),Z=st!==null?st:a.yaw;let I=a.pitch;if(tt!==null&&(I=a.mode==="third"?Math.max(-.65,Math.min(.25,tt-.14)):tt),I=x(I,a.mode),a.mode==="drone"){const yt=Math.max(dt+28,a.pos.y);a.transition={kind:"drone",fromPos:i.position.clone(),toPos:new q(Et.x,yt,Et.z),fromYaw:a.yaw,toYaw:Z,fromPitch:a.pitch,toPitch:I,t:0,dur:.6};return}a.groundPos.x=Et.x,a.groundPos.z=Et.z,P(dt);const ht=a.charYaw;st!==null&&gt==="drone"&&(a.charYaw=Z);const rt=new q(Et.x,dt+xo,Et.z);if(gt==="drone"){const yt=a.mode==="third"?C(Et.x,Et.z,Z,I,a.cameraDist,g).pos.clone():rt.clone();a.pos.copy(rt),a.currentCamDist=a.mode==="third"?g.safeDist:0,a.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:yt,fromYaw:a.yaw,toYaw:Z,fromPitch:a.pitch,toPitch:I,t:0,dur:.65};return}a.transition={kind:"player",fromPos:a.pos.clone(),toPos:rt,fromYaw:a.yaw,toYaw:Z,fromCharYaw:ht,toCharYaw:Z,fromPitch:a.pitch,toPitch:I,t:0,dur:.6}}function U(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const F=$=>{if($.target&&($.target.tagName==="INPUT"||$.target.tagName==="TEXTAREA"))return;if($.code==="Space"){$.preventDefault(),$.target&&$.target.tagName==="BUTTON"&&$.target.blur(),$.repeat||w(),a.keys.add($.code);return}if(($.code==="KeyV"||!$.ctrlKey&&!$.metaKey&&!$.altKey&&$.key&&$.key.toLowerCase()==="v")&&!$.repeat){a.mode==="drone"?T("third"):T(a.mode==="third"?"first":"third"),l&&l(a.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes($.code)&&$.preventDefault(),a.keys.add($.code)},W=$=>a.keys.delete($.code);window.addEventListener("keydown",F),window.addEventListener("keyup",W),window.addEventListener("blur",()=>{a.keys.clear(),a.jumpBuffer=0});const H=()=>{a.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",a.pointerLocked),E()};document.addEventListener("pointerlockchange",H);const N=$=>{$.button!==0&&$.pointerType==="mouse"||(a.dragging=!0,a.dragMoved=0,a.lastX=$.clientX,a.lastY=$.clientY)},z=$=>{if(a.pointerLocked){a.yaw-=$.movementX*.0024,a.pitch=x(a.pitch-$.movementY*.0024),a.transition=null;return}if(!a.dragging)return;const k=$.clientX-a.lastX,st=$.clientY-a.lastY;a.lastX=$.clientX,a.lastY=$.clientY,a.dragMoved+=Math.hypot(k,st),a.dragMoved>3&&(a.yaw-=k*.0042,a.pitch=x(a.pitch-st*.0042),a.transition=null)},Y=$=>{const k=a.dragging&&a.dragMoved<6;a.dragging=!1,k&&s&&s($.clientX,$.clientY)};t.addEventListener("pointerdown",N),window.addEventListener("pointermove",z),window.addEventListener("pointerup",Y),t.addEventListener("dblclick",()=>U());const V=$=>{if(a.mode==="third"){$.preventDefault(),a.cameraDist=Math.max(Fl,Math.min(Ag,a.cameraDist+Math.sign($.deltaY)*.55));return}if(a.mode!=="drone")return;$.preventDefault();const k=new q(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),st=-Math.sign($.deltaY)*10;a.pos.addScaledVector(k,st*.6),a.pos.y=Math.max(e(a.pos.x,a.pos.z)+4,Math.min(900,a.pos.y+Math.sign($.deltaY)*4))};t.addEventListener("wheel",V,{passive:!1});function J($){const k=Math.max(0,Math.min(.05,$)),st=a.pos.x,tt=a.pos.z;let at=null;if(a.transition){a.transition.t+=k;const wt=Math.min(1,a.transition.t/a.transition.dur),Ht=1-Math.pow(1-wt,3);a.transition.kind==="pitch"?a.pitch=a.transition.fromPitch+(a.transition.toPitch-a.transition.fromPitch)*Ht:a.transition.kind==="cam-to-ground"?(at=a.camPos.lerpVectors(a.transition.fromPos,a.transition.toPos,Ht),a.yaw=a.transition.fromYaw+m(a.transition.fromYaw,a.transition.toYaw)*Ht,a.pitch=a.transition.fromPitch+(a.transition.toPitch-a.transition.fromPitch)*Ht):(a.pos.lerpVectors(a.transition.fromPos,a.transition.toPos,Ht),a.yaw=a.transition.fromYaw+m(a.transition.fromYaw,a.transition.toYaw)*Ht,a.pitch=a.transition.fromPitch+(a.transition.toPitch-a.transition.fromPitch)*Ht,a.transition.kind==="player"&&a.transition.fromCharYaw!==void 0&&(a.charYaw=a.transition.fromCharYaw+m(a.transition.fromCharYaw,a.transition.toCharYaw)*Ht)),wt>=1&&(a.transition=null)}const gt=(a.keys.has("KeyW")||a.keys.has("ArrowUp")?1:0)-(a.keys.has("KeyS")||a.keys.has("ArrowDown")?1:0),Pt=(a.keys.has("KeyD")||a.keys.has("ArrowRight")?1:0)-(a.keys.has("KeyA")||a.keys.has("ArrowLeft")?1:0),Mt=a.keys.has("ShiftLeft")||a.keys.has("ShiftRight"),Et=-Math.sin(a.yaw),dt=-Math.cos(a.yaw),Z=Math.cos(a.yaw),I=-Math.sin(a.yaw),ht=a.mode==="third"||a.mode==="first",rt=gt!==0||Pt!==0;if(rt){a.transition=null,at=null;const wt=Math.hypot(gt,Pt)||1,Ht=(Et*gt+Z*Pt)/wt,zt=(dt*gt+I*Pt)/wt,L=ht?Mt?12.5:5.6:Mt?95:38,R=Ht*L*k,it=zt*L*k;if(ht){const pt=Math.max(-465,Math.min(465,a.pos.x+R)),xt=Math.max(-465,Math.min(465,a.pos.z+it));if(n(pt,xt,.7)?n(pt,a.pos.z,.7)?n(a.pos.x,xt,.7)||(a.pos.z=xt):a.pos.x=pt:(a.pos.x=pt,a.pos.z=xt),a.groundPos.x=a.pos.x,a.groundPos.z=a.pos.z,a.isGrounded&&(a.bobPhase+=k*(Mt?12:7.5)),a.mode==="third"){const ft=Math.atan2(-Ht,-zt),Xt=1-Math.exp(-12*k);a.charYaw+=m(a.charYaw,ft)*Xt}else a.charYaw=a.yaw}else a.pos.x=Math.max(-3200,Math.min(3200,a.pos.x+R)),a.pos.z=Math.max(-3200,Math.min(3200,a.pos.z+it))}let yt=0;if(ht){const wt=e(a.pos.x,a.pos.z);if(a.landImpact=Math.max(0,a.landImpact-k*5.2),a.transition&&a.transition.kind!=="pitch"&&(a.jumpBuffer>0?(a.transition=null,at=null):P(wt)),(!a.transition||a.transition.kind==="pitch")&&(a.isGrounded&&(a.footY=wt,a.velY=0,a.jumpBuffer>0&&(a.isGrounded=!1,a.velY=Rg,a.jumpBuffer=0,a.landImpact=0)),!a.isGrounded&&(a.footY+=a.velY*k-.5*Bl*k*k,a.velY-=Bl*k,a.footY<wt&&a.velY>0&&(a.footY=wt),a.footY<=wt&&a.velY<=0))){const L=-a.velY;a.footY=wt,a.velY=0,a.isGrounded=!0,a.landImpact=Math.min(1,Math.max(.32,L/9.5))}a.jumpBuffer=Math.max(0,a.jumpBuffer-k),a.jumpOffset=Math.max(0,a.footY-wt);const Ht=a.mode==="first"&&rt&&a.isGrounded?Math.sin(a.bobPhase)*.045:0,zt=a.mode==="first"?-a.landImpact*.075:0;if(a.pos.y=a.footY+xo+Ht+zt,(!a.transition||a.transition.kind==="pitch")&&(yt=Math.hypot(a.pos.x-st,a.pos.z-tt)/Math.max(k,1e-4)),at)i.position.copy(at);else if(a.mode==="third"){const L=wt+a.jumpOffset*.75+Xr,R=v(a.pos.x,L,a.pos.z,a.yaw,a.pitch,a.cameraDist),it=R<a.currentCamDist?22:7;a.currentCamDist+=(R-a.currentCamDist)*(1-Math.exp(-it*k)),Math.abs(R-a.currentCamDist)<.005&&(a.currentCamDist=R);const pt=M(a.yaw,a.pitch),xt=a.pos.x-pt.x*a.currentCamDist,ft=a.pos.z-pt.z*a.currentCamDist,Xt=Math.max(L-pt.y*a.currentCamDist,e(xt,ft)+.35);i.position.set(xt,Xt,ft)}else if(a.currentCamDist>.02){a.currentCamDist+=(0-a.currentCamDist)*(1-Math.exp(-16*k)),a.currentCamDist<.02&&(a.currentCamDist=0);const L=Math.min(1,a.currentCamDist/Math.max(Fl,.1)),R=a.footY+xo+(Xr-xo)*L,it=M(a.yaw,a.pitch),pt=a.pos.x-it.x*a.currentCamDist,xt=a.pos.z-it.z*a.currentCamDist,ft=Math.max(R-it.y*a.currentCamDist,e(pt,xt)+.35);i.position.set(pt,ft,xt)}else a.currentCamDist=0,i.position.copy(a.pos)}else{const wt=(a.keys.has("Space")||a.keys.has("KeyE")?1:0)-(a.keys.has("KeyQ")||a.keys.has("KeyC")?1:0);wt!==0&&(a.transition=null,a.pos.y+=wt*(Mt?75:32)*k);const Ht=e(a.pos.x,a.pos.z)+4;a.pos.y<Ht&&(a.pos.y=Ht),a.pos.y>1200&&(a.pos.y=1200),i.position.copy(a.pos)}i.rotation.y=a.yaw,i.rotation.x=a.pitch,_(k,yt,Mt&&yt>7)}const et=C(a.pos.x,a.pos.z,a.yaw,a.pitch,a.cameraDist,g);return a.currentCamDist=et.safeDist,i.position.copy(et.pos),i.rotation.y=a.yaw,i.rotation.x=a.pitch,_(0,0,!1),{state:a,update:J,setMode:T,teleport:D,requestPointerLock:U,setVirtualKey($,k){$==="Space"&&k&&!a.keys.has("Space")&&w(),k?a.keys.add($):a.keys.delete($)},getHeadingDegrees(){let $=-a.yaw*180/Math.PI;return $=($%360+360)%360,Math.round($)}}}const Dg=new q(0,1,0);function un(i,t,e){return i+(t-i)*e}function Hi(i,t,e){return Math.max(t,Math.min(e,i))}function Lg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new Se(t);return o.needsUpdate=!0,o}function Ne(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Ug(){const i=new me;i.name="pyrenean_hiker";const t=new me;t.position.set(0,.04,0);const e=new Ja({map:Lg(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new G(new nc(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new me;o.name="hiker_body",i.add(o);const s=new St({color:12868150,roughness:.82,metalness:.02}),r=new St({color:2896952,roughness:.86,metalness:.04}),c=new St({color:15261387,roughness:.9}),l=new St({color:6055512,roughness:.88,metalness:.02}),u=new St({color:4739396,roughness:.92}),d=new St({color:3877406,roughness:.84}),h=new St({color:13146962,roughness:.38,metalness:.65}),a=new St({color:14659725,roughness:.72}),f=new St({color:4665635,roughness:.9}),g=new St({color:1972760,roughness:.35}),x=new St({color:5135431,roughness:.86}),p=new St({color:12748102,roughness:.8}),m=new St({color:4613707,roughness:.86}),S=new St({color:3691068,roughness:.88}),M=new St({color:13736018,roughness:.78}),v=new St({color:8886679,roughness:.9}),C=new St({color:5145512,roughness:.35,metalness:.45}),b=new St({color:6505003,roughness:.82}),E=new St({color:10054983,roughness:.84}),P=new St({color:2039067,roughness:.96}),w=.89,_=new me;_.position.set(0,w,0),o.add(_);const T=Ne(new G(new te(.155,.165,.15,14),l));T.scale.set(1.16,1,.78),T.position.set(0,-.02,0),_.add(T);const D=Ne(new G(new te(.162,.162,.042,16),d));D.scale.set(1.18,1,.8),D.position.set(0,.035,0),_.add(D);const U=Ne(new G(new he(.056,.048,.022),h));U.position.set(0,.035,-.132),_.add(U);const F=new me;F.position.set(0,.04,0),_.add(F);const W=Ne(new G(new te(.185,.155,.44,14),s));W.scale.set(1.18,1,.72),W.position.set(0,.22,0),F.add(W);const H=Ne(new G(new te(.162,.164,.055,14),s));H.scale.set(1.18,1,.74),H.position.set(0,.015,0),F.add(H);const N=Ne(new G(new te(.182,.19,.135,14),r));N.scale.set(1.19,1,.74),N.position.set(0,.375,0),F.add(N);const z=Ne(new G(new Yi(.088,.3,6,12),r));z.rotation.z=Math.PI/2,z.scale.set(1,1,.92),z.position.set(0,.4,.004),F.add(z);const Y=Ne(new G(new te(.098,.118,.08,14),r));Y.position.set(0,.465,.005),F.add(Y);const V=Ne(new G(new te(.082,.092,.045,14),c));V.position.set(0,.495,.002),F.add(V);const J=new G(new he(.016,.42,.014),r);J.position.set(0,.22,-.125),J.rotation.x=.048,F.add(J);const et=new G(new he(.075,.014,.012),d);et.position.set(.095,.295,-.13),F.add(et);for(const B of[-1,1]){const ot=Ne(new G(new he(.044,.36,.022),M));ot.position.set(B*.112,.255,-.133),ot.rotation.x=.045,F.add(ot);const K=Ne(new G(new he(.046,.026,.22),M));K.position.set(B*.112,.456,.01),K.rotation.x=-.12,F.add(K);const nt=new G(new he(.048,.024,.028),d);nt.position.set(B*.112,.155,-.131),F.add(nt)}const $=new G(new he(.22,.02,.018),d);$.position.set(0,.31,-.143),F.add($);const k=new me;k.name="backpack",k.position.set(0,.255,.205),F.add(k);const st=Ne(new G(new he(.3,.38,.175),m));k.add(st);for(const B of[-1,1]){const ot=Ne(new G(new te(.084,.084,.36,10),m));ot.scale.set(.42,1,1),ot.position.set(B*.138,0,0),k.add(ot)}const tt=Ne(new G(new te(.095,.095,.32,12),S));tt.rotation.z=Math.PI/2,tt.scale.set(.85,1,1.05),tt.position.set(0,.185,.006),k.add(tt);const at=Ne(new G(new he(.22,.19,.055),S));at.position.set(0,-.04,.102),k.add(at);for(const B of[-1,1]){const ot=Ne(new G(new he(.028,.29,.016),M));ot.position.set(B*.082,.06,.13),k.add(ot);const K=new G(new he(.036,.028,.022),h);K.position.set(B*.082,-.02,.134),k.add(K);const nt=Ne(new G(new he(.028,.018,.13),M));nt.position.set(B*.082,.242,.045),nt.rotation.x=.22,k.add(nt)}const gt=Ne(new G(new te(.056,.056,.34,12),v));gt.rotation.z=Math.PI/2,gt.position.set(0,-.225,.032),k.add(gt);for(const B of[-1,1]){const ot=Ne(new G(new te(.061,.061,.022,12),M));ot.rotation.z=Math.PI/2,ot.position.set(B*.085,-.225,.032),k.add(ot)}const Pt=Ne(new G(new he(.045,.13,.115),r));Pt.position.set(.17,-.09,.005),k.add(Pt);const Mt=Ne(new G(new te(.036,.036,.135,12),C));Mt.position.set(.174,-.015,.005),k.add(Mt);const Et=new G(new te(.021,.024,.028,10),d);Et.position.set(.174,.064,.005),k.add(Et);const dt=new G(new he(.085,.018,.018),d);dt.position.set(0,.258,-.03),k.add(dt);const Z=new me;Z.position.set(0,.5,0),F.add(Z);const I=Ne(new G(new te(.056,.064,.11,12),a));I.position.set(0,.04,0),Z.add(I);const ht=Ne(new G(new xn(.125,16,14),a));ht.scale.set(.94,1.06,.98),ht.position.set(0,.16,-.005),Z.add(ht);for(const B of[-1,1]){const ot=Ne(new G(new xn(.026,8,8),a));ot.scale.set(.6,1.1,.85),ot.position.set(B*.114,.155,.005),Z.add(ot)}const rt=Ne(new G(new xn(.022,8,8),a));rt.scale.set(.85,1.05,1.2),rt.position.set(0,.152,-.122),Z.add(rt);for(const B of[-1,1]){const ot=new G(new xn(.013,8,8),g);ot.position.set(B*.042,.175,-.112),Z.add(ot);const K=new G(new he(.032,.01,.012),f);K.position.set(B*.042,.201,-.112),K.rotation.z=B*-.08,Z.add(K)}const yt=new G(new he(.038,.009,.01),new St({color:10775638,roughness:.78}));yt.position.set(0,.116,-.114),Z.add(yt);const wt=Ne(new G(new xn(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));wt.scale.set(.96,.96,.96),wt.rotation.x=1.06,wt.position.set(0,.154,.008),Z.add(wt);const Ht=Ne(new G(new xn(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Ht.scale.set(.99,.92,1.06),Ht.position.set(0,.207,.004),Ht.rotation.x=.02,Z.add(Ht);const zt=Ne(new G(new te(.138,.139,.028,16),p));zt.scale.set(.99,1,1.06),zt.position.set(0,.209,.004),zt.rotation.x=.02,Z.add(zt);const L=Ne(new G(new te(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));L.scale.set(1.02,1,1.48),L.position.set(0,.199,-.02),L.rotation.x=.08,Z.add(L);const R=new G(new xn(.016,8,6),p);R.position.set(0,.333,.006),Z.add(R);function it(B){const ot=new me;ot.position.set(B*.235,.4,0),F.add(ot);const K=Ne(new G(new xn(.058,12,10),r));ot.add(K);const nt=Ne(new G(new Yi(.056,.21,6,10),s));nt.position.set(0,-.14,0),ot.add(nt);const Q=new me;Q.position.set(0,-.26,0),ot.add(Q);const mt=Ne(new G(new xn(.054,12,10),s));Q.add(mt);const Ct=Ne(new G(new Yi(.05,.18,6,10),s));Ct.position.set(0,-.095,0),Q.add(Ct);const Jt=Ne(new G(new te(.05,.045,.036,10),r));Jt.position.set(0,-.192,0),Q.add(Jt);const Wt=Ne(new G(new xn(.045,10,8),a));return Wt.scale.set(.84,1.12,.94),Wt.position.set(0,-.24,-.004),Q.add(Wt),{shoulder:ot,elbow:Q}}const pt=it(-1),xt=it(1);function ft(B){const ot=new me;ot.position.set(B*.105,-.02,0),_.add(ot);const K=Ne(new G(new xn(.074,12,10),l));ot.add(K);const nt=Ne(new G(new Yi(.074,.3,6,10),l));nt.position.set(0,-.21,0),ot.add(nt);const Q=new me;Q.position.set(0,-.41,0),ot.add(Q);const mt=Ne(new G(new xn(.068,12,10),l));Q.add(mt);const Ct=Ne(new G(new he(.092,.08,.036),u));Ct.position.set(0,.012,-.056),Q.add(Ct);const Jt=Ne(new G(new Yi(.062,.28,6,10),l));Jt.position.set(0,-.16,0),Q.add(Jt);const Wt=Ne(new G(new te(.066,.068,.048,12),E));Wt.position.set(0,-.322,.002),Q.add(Wt);const Yt=Ne(new G(new he(.116,.1,.145),b));Yt.position.set(0,-.378,-.008),Q.add(Yt);const de=Ne(new G(new xn(.064,10,8),b));de.scale.set(.92,.72,1.38),de.position.set(0,-.398,-.092),Q.add(de);const oe=Ne(new G(new he(.126,.04,.248),P));return oe.position.set(0,-.44,-.05),Q.add(oe),{hip:ot,knee:Q}}const Xt=ft(-1),Ot=ft(1);let Bt=0,se=0,Tt=0,Vt=0,kt=0;const ie=new Do,Ft=new q(0,1,0);function lt(B,ot,K,nt,Q){i.position.set(B,ot,K),o.rotation.y=nt,Q?(Ft.copy(Q).normalize(),ie.setFromUnitVectors(Dg,Ft),t.quaternion.copy(ie)):t.quaternion.identity()}function It(B,{speed:ot=0,maxWalkSpeed:K=5.6,isSprinting:nt=!1,jumpOffset:Q=0,jumpVel:mt=0,isGrounded:Ct=!0,landImpact:Jt=0}={}){const Wt=Math.max(0,Math.min(.1,B)),Yt=1-Math.exp(-10*Wt);Bt+=(ot-Bt)*Yt;const de=nt||Bt>K*1.15?1:0;se+=(de-se)*(1-Math.exp(-8*Wt));const oe=Hi(Bt/1.2,0,1),ne=Math.max(0,Q);o.position.y=ne;const ge=Hi(ne/1.35,0,1);n.scale.setScalar(un(1,.7,ge)),e.opacity=un(1,.32,ge);const Qt=Ct?14:18;kt+=((Ct?0:1)-kt)*(1-Math.exp(-Qt*Wt)),Tt+=Bt*Wt*1.48*(1-kt),Vt+=Wt;const ee=Hi(Jt,0,1)*(1-kt),xe=un(.56,.92,se)*oe,Pe=un(.58,1.05,se)*oe,Gt=Math.sin(Tt)*xe+.42*ee,_e=Math.sin(Tt+Math.PI)*xe+.42*ee,fe=-(Math.max(0,Math.cos(Tt))*Pe+.06*oe)-.84*ee,be=-(Math.max(0,Math.cos(Tt+Math.PI))*Pe+.06*oe)-.84*ee,Fe=un(.44,.8,se)*oe,Lt=Math.sin(Tt+Math.PI)*Fe,Zt=Math.sin(Tt)*Fe,Kt=-.075-.03*se*oe-.1*ee,Me=.075+.03*se*oe+.1*ee,Ie=un(.32,.68,se),Ut=.14+(.14+Math.max(0,Math.sin(Tt+Math.PI))*Ie)*oe,A=.14+(.14+Math.max(0,Math.sin(Tt))*Ie)*oe,X=(Math.abs(Math.cos(Tt))*.032-.018)*oe,j=Math.sin(Vt*2.1)*.008*(1-oe),ct=w+X-.076*ee,O=Math.cos(Tt)*.032*oe,ut=-un(.06,.16,se)*oe-.12*ee,bt=Math.sin(Tt)*.09*oe,vt=Hi(mt/6.95,-1,1),_t=Hi((vt+.5)/1.5,0,1),Dt=Hi(Bt/3,0,1),At=Math.sin(Tt)>=0?1:-1,Rt=un(.32,.62,_t),$t=Rt+At*.24*Dt,le=Rt-At*.24*Dt,ce=un(-.48,-1.06,_t),pe=ce-(At>0?.14:0)*Dt,re=ce-(At<0?.14:0)*Dt,qt=un(.45,.92,Hi((vt+.6)/1.6,0,1)),Ae=qt-At*.24*Dt,ve=qt+At*.24*Dt,Te=.34+.14*Math.max(0,vt),ze=un(.55,.88,_t),Oe=w+.03*Math.max(0,vt),Xe=At*.03*Dt,De=-.13-.08*Dt,Ge=At*.08*Dt;Xt.hip.rotation.x=un(Gt,$t,kt),Ot.hip.rotation.x=un(_e,le,kt),Xt.knee.rotation.x=un(fe,pe,kt),Ot.knee.rotation.x=un(be,re,kt),pt.shoulder.rotation.x=un(Lt,Ae,kt),xt.shoulder.rotation.x=un(Zt,ve,kt),pt.shoulder.rotation.z=un(Kt,-Te,kt),xt.shoulder.rotation.z=un(Me,Te,kt),pt.elbow.rotation.x=un(Ut,ze,kt),xt.elbow.rotation.x=un(A,ze,kt),_.position.y=un(ct,Oe,kt),_.rotation.z=un(O,Xe,kt),F.position.y=.04+j*(1-kt),F.rotation.x=un(ut,De,kt),F.rotation.y=un(bt,Ge,kt);const Qe=Math.sin(Vt*.65)*.06*(1-oe);Z.rotation.x=-F.rotation.x*.72+Math.sin(Vt*1.1)*.015*(1-oe)*(1-kt),Z.rotation.y=-F.rotation.y*.65+Qe*(1-kt)}function Nt(B){i.visible=B}return{group:i,setPose:lt,update:It,setVisible:Nt}}function Fg(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function c(d,h){const a=(d-o.minX)/(o.maxX-o.minX),f=(h-o.minZ)/(o.maxZ-o.minZ);return[a*i.width,f*i.height]}function l(d,h){const a=i.getBoundingClientRect(),f=d/a.width,g=h/a.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",d=>{const h=i.getBoundingClientRect(),[a,f]=l(d.clientX-h.left,d.clientY-h.top);e(a,f)});function u(d,h,a,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const P=E.id===f;for(const w of E.parts)!w.exterior||w.exterior.length<3||(n.beginPath(),w.exterior.forEach(([_,T],D)=>{const[U,F]=c(_,T);D===0?n.moveTo(U,F):n.lineTo(U,F)}),n.closePath(),P?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[p,m]=c(d,h),S=Math.max(8,Math.min(g-8,p)),M=Math.max(8,Math.min(x-8,m)),v=-Math.sin(a),C=-Math.cos(a),b=Math.atan2(C,v);n.save(),n.translate(S,M),n.rotate(b),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(S,M,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:u}}const Ng=["N","NE","E","SE","S","SO","O","NO"];function Og(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),c=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),u=document.getElementById("hud-alt"),d=document.getElementById("hud-compass"),h=document.getElementById("hud-deg"),a=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),p=document.getElementById("mode-first-btn"),m=document.getElementById("mode-drone-btn"),S=[...document.querySelectorAll(".time-btn")],M=document.getElementById("inspect-toggle-btn"),v=document.getElementById("immersive-btn"),C=document.getElementById("house-inspector"),b=document.getElementById("insp-close-btn"),E=document.getElementById("insp-id"),P=document.getElementById("insp-id-inline"),w=document.getElementById("insp-label"),_=document.getElementById("insp-ref"),T=document.getElementById("insp-use"),D=document.getElementById("insp-floors"),U=document.getElementById("insp-year"),F=document.getElementById("insp-wall"),W=document.getElementById("insp-style"),H=document.getElementById("insp-photo-input"),N=document.getElementById("insp-reset-photo-btn"),z=document.getElementById("insp-focus-btn"),Y=document.getElementById("insp-photo-preview-wrap"),V=document.getElementById("insp-photo-preview"),J=document.getElementById("toast");let et=null,$=null,k=null;function st(Z,I=2800){J.textContent=Z,J.classList.remove("hidden"),clearTimeout(et),et=setTimeout(()=>J.classList.add("hidden"),I)}function tt(Z,I){n.style.width=`${Z}%`,I&&(e.textContent=I)}function at(Z){g.innerHTML="";for(const I of Z){const ht=document.createElement("button");ht.type="button",ht.className="poi-btn",ht.textContent=I.name,ht.addEventListener("click",()=>i.onTeleportPoi(I)),g.appendChild(ht)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),c.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function gt(Z,I,ht,rt){u.textContent=`${Math.round(Z)} m`;const yt=Math.round(I/45)%8;d.textContent=Ng[yt],h.textContent=`${I}°`,a.textContent=ht==="drone"?"Vista aérea":rt}function Pt(Z){x.classList.toggle("active",Z==="third"),p.classList.toggle("active",Z==="first"),m.classList.toggle("active",Z==="drone")}function Mt(Z){M.setAttribute("aria-pressed",Z?"true":"false")}function Et(Z,I=null){const ht=I||Z.mainFacade;$=Z.data.id,k=ht?ht.wallKey:null;const rt=Z.data;E.textContent=rt.id,P.textContent=rt.id,w.textContent=rt.label,_.textContent=rt.ref,T.textContent=rt.useLabel,D.textContent=rt.maxFloors===0?"Patio / muro":`${rt.maxFloors} ${rt.maxFloors===1?"planta":"plantas"}`,U.textContent=rt.year?`${rt.year}`:"—",F.textContent=ht?ht.label:"Sin pared editable";const yt=!!(ht&&ht.hasPhoto);W.textContent=yt?"Foto de prueba aplicada en esta pared":Z.customStyleLabel?Z.customStyleLabel:rt.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",N.disabled=!yt,ht&&ht.photoDataUrl?(V.src=ht.photoDataUrl,Y.classList.remove("hidden")):Y.classList.add("hidden"),C.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function dt(){$=null,k=null,C.classList.add("hidden")}f.addEventListener("click",()=>{const Z=s.classList.toggle("collapsed");f.textContent=Z?"+":"−"}),x.addEventListener("click",()=>{Pt("third"),i.onModeChange("third")}),p.addEventListener("click",()=>{Pt("first"),i.onModeChange("first")}),m.addEventListener("click",()=>{Pt("drone"),i.onModeChange("drone")});for(const Z of S)Z.addEventListener("click",()=>{S.forEach(I=>I.classList.remove("active")),Z.classList.add("active"),i.onTimeChange(Z.dataset.time)});M.addEventListener("click",()=>{i.onToggleInspect()}),v.addEventListener("click",()=>{i.onRequestImmersive(),st("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),b.addEventListener("click",()=>{dt(),i.onCloseInspector()}),H.addEventListener("change",Z=>{const I=Z.target.files&&Z.target.files[0];!I||!$||(i.onApplyPhoto($,k,I),H.value="")}),N.addEventListener("click",()=>{$&&i.onResetPhoto($,k)}),z.addEventListener("click",()=>{$&&i.onFocusBuilding($)});for(const Z of l.querySelectorAll(".touch-btn")){const I=Z.dataset.key;Z.addEventListener("pointerdown",rt=>{rt.preventDefault(),i.onVirtualKey(I,!0)});const ht=()=>i.onVirtualKey(I,!1);Z.addEventListener("pointerup",ht),Z.addEventListener("pointercancel",ht),Z.addEventListener("pointerleave",ht)}return{setProgress:tt,finishLoading:at,updateTelemetry:gt,setModeActive:Pt,setInspectMode:Mt,openInspector:Et,closeInspector:dt,showToast:st}}const Nn={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function zg(){const i=new Mi({side:Un,depthWrite:!1,uniforms:{topColor:{value:new ke(Nn.morning.zenith)},bottomColor:{value:new ke(Nn.morning.horizon)},sunDir:{value:new q(.6,.5,.3).normalize()},sunColor:{value:new ke(16773590)}},vertexShader:`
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
    `}),t=new G(new xn(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function Bg(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=Og({onModeChange:N=>{t&&t.setMode(N)},onTimeChange:N=>p(N),onTeleportPoi:N=>{t&&(t.teleport(N.x,N.z,N.yaw,N.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${N.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[N,z]of e.buildingsMap.entries())z.highlightMesh.visible=s||N===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const N of e.buildingsMap.values())N.highlightMesh.visible=s},onApplyPhoto:(N,z,Y)=>P(N,z,Y),onResetPhoto:(N,z)=>w(N,z),onFocusBuilding:N=>_(N),onVirtualKey:(N,z)=>{t&&t.setVirtualKey(N,z)}}),c=new E1({canvas:i,antialias:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),c.setSize(window.innerWidth,window.innerHeight),c.shadowMap.enabled=!0,c.shadowMap.type=Hl,c.toneMapping=Vl,c.toneMappingExposure=Nn.morning.exposure;const l=new Wu;l.background=new ke(Nn.morning.horizon);const u=new Ka(Nn.morning.fog,Nn.morning.fogDensity);l.fog=u;const d=new Gn(62,window.innerWidth/window.innerHeight,.3,16e3),h=zg();l.add(h.mesh);const a=new Od(Nn.morning.hemiSky,Nn.morning.hemiGround,Nn.morning.hemiIntensity);l.add(a);const f=new Gd(Nn.morning.sunColor,Nn.morning.sunIntensity);f.position.set(...Nn.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function p(N){const z=Nn[N]||Nn.morning;h.mat.uniforms.topColor.value.setHex(z.zenith),h.mat.uniforms.bottomColor.value.setHex(z.horizon),h.mat.uniforms.sunDir.value.set(...z.sunPos).normalize(),h.mat.uniforms.sunColor.value.setHex(z.sunColor),l.background.setHex(z.horizon),u.color.setHex(z.fog),u.density=z.fogDensity,f.color.setHex(z.sunColor),f.intensity=z.sunIntensity,f.position.set(...z.sunPos),a.color.setHex(z.hemiSky),a.groundColor.setHex(z.hemiGround),a.intensity=z.hemiIntensity,c.toneMappingExposure=z.exposure,x&&x.setLanternGlow(z.lantern),e&&e.setLanternGlow&&e.setLanternGlow(z.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const m=C1();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const S=await B1(l,m);r.setProgress(68,"Cargando huellas reales del Catastro…");const M=await fetch("./data/village.json").then(N=>N.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=Tg(l,M,S.getElevation,m),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=Eg(l,M,S.getElevation,e.isBlocked),p("morning");const v=new kd,C=new jt;function b(N,z=null){const Y=e.buildingsMap.get(N);if(!Y)return;o=N;for(const[J,et]of e.buildingsMap.entries())et.highlightMesh.visible=s||J===N;const V=z&&Y.walls&&Y.walls.get(z)||Y.mainFacade;r.openInspector(Y,V)}function E(N,z){const Y=i.getBoundingClientRect();C.x=(N-Y.left)/Y.width*2-1,C.y=-((z-Y.top)/Y.height)*2+1,v.setFromCamera(C,d);const V=v.intersectObjects(e.clickableMeshes,!1);if(V.length>0){const J=V[0];if(J.distance<280){const et=J.object.userData&&J.object.userData.buildingId,$=J.object.userData&&J.object.userData.wallKey;et&&b(et,$||null)}}}function P(N,z,Y){const V=e.buildingsMap.get(N),J=V&&z&&V.walls&&V.walls.get(z)||V&&V.mainFacade;if(!V||!J){r.showToast("Esta pared no admite foto de vista previa");return}const et=new FileReader;et.onload=()=>{const $=et.result,k=new Image;k.onload=()=>{const st=O1(k,J.width,J.height);J.overlayMesh.material=st,J.overlayMesh.visible=!0,J.decGroup&&(J.decGroup.visible=!1),J.hasPhoto=!0,J.photoDataUrl=$,r.openInspector(V,J),r.showToast(`Foto aplicada en ${V.data.id} (${J.label})`)},k.src=$},et.readAsDataURL(Y)}function w(N,z){const Y=e.buildingsMap.get(N),V=Y&&z&&Y.walls&&Y.walls.get(z)||Y&&Y.mainFacade;!Y||!V||(V.overlayMesh.visible=!1,V.decGroup&&(V.decGroup.visible=!0),V.hasPhoto=!1,V.photoDataUrl=null,r.openInspector(Y,V),r.showToast(`Restaurado acabado original en ${Y.data.id}`))}function _(N){const z=e.buildingsMap.get(N);if(!(!z||!t)){if(z.customFocus){const Y=z.customFocus,V=Math.atan2(-(Y.lookX-Y.x),-(Y.lookZ-Y.z));t.teleport(Y.x,Y.z,V,Y.pitch??.16,!0)}else if(z.mainFacade){const Y=z.mainFacade,V=Math.max(10,Math.min(20,Y.width*1.12)),J=Y.midX+Y.nx*V,et=Y.midZ+Y.nz*V,$=Math.atan2(-(Y.midX-J),-(Y.midZ-et));t.teleport(J,et,$,.08,!0)}else t.teleport(z.centerX+12,z.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const T=Ug();l.add(T.group),t=Ig(d,i,S.getElevation,e.isBlocked,M.spawn,E,{character:T,onModeChange:(N,z)=>{r.setModeActive(N),z&&r.showToast(N==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const D=document.getElementById("minimap-canvas");n=Fg(D,M,(N,z)=>{t.teleport(N,z,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),c.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(M.pois);function U(N,z){let Y="Ligüerre de Ara",V=1/0;for(const J of M.pois){const et=Math.hypot(N-J.x,z-J.z);et<V&&(V=et,Y=J.name)}return V>180?"Entorno del valle":Y}window.__LIGUERRE__={villageMeta:M.meta,buildingsCount:M.buildings.length,treesCount:M.trees.length,selectBuilding(N,z=null){b(N,z)},focusBuilding(N){b(N,null),_(N)},selectFirstResidential(){const N=M.buildings.find(z=>z.use==="1_residential")||M.buildings[0];return N&&b(N.id),N?N.id:null},setMode(N){t.setMode(N),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+S.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,jumpOffset:Math.round(t.state.jumpOffset*100)/100,isGrounded:t.state.isGrounded,characterVisible:T.group.visible,selectedBuildingId:o}}};let F=performance.now(),W=0;function H(N){requestAnimationFrame(H);const z=Math.min(.05,(N-F)*.001);if(F=N,t.update(z),h.mesh.position.copy(d.position),W+=z,W>.08){W=0;const Y=t.state.pos.x,V=t.state.pos.z,J=t.state.pos.y+S.originY;r.updateTelemetry(J,t.getHeadingDegrees(),t.state.mode,U(Y,V)),n.render(Y,V,t.state.yaw,o)}c.render(l,d)}requestAnimationFrame(H)}Bg().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
