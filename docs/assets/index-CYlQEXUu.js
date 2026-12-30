(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="174",q0=0,Pc=1,Z0=2,a0=1,c0=2,Oi=3,io=0,Qn=1,yn=2,Qi=0,Yo=1,Ic=2,Lc=3,Dc=4,J0=5,xo=100,K0=101,j0=102,Q0=103,td=104,ed=200,nd=201,id=202,od=203,xa=204,_a=205,sd=206,rd=207,ad=208,cd=209,ld=210,dd=211,ud=212,hd=213,fd=214,va=0,Ma=1,ya=2,Zo=3,Sa=4,wa=5,ba=6,Ta=7,l0=0,pd=1,md=2,to=0,gd=1,xd=2,_d=3,d0=4,vd=5,Md=6,yd=7,u0=300,Jo=301,Ko=302,Ea=303,Aa=304,Mr=306,Gi=1e3,Mo=1001,Ca=1002,li=1003,Sd=1004,Rs=1005,bi=1006,br=1007,yo=1008,Hi=1009,h0=1010,f0=1011,Ms=1012,lc=1013,So=1014,Ti=1015,Es=1016,dc=1017,uc=1018,jo=1020,p0=35902,m0=1021,g0=1022,Si=1023,x0=1024,_0=1025,$o=1026,Qo=1027,hc=1028,fc=1029,v0=1030,pc=1031,mc=1033,cr=33776,lr=33777,dr=33778,ur=33779,Ra=35840,Pa=35841,Ia=35842,La=35843,Da=36196,Ua=37492,Fa=37496,Na=37808,Oa=37809,za=37810,Ba=37811,Ga=37812,Ha=37813,ka=37814,Va=37815,Wa=37816,Xa=37817,Ya=37818,$a=37819,qa=37820,Za=37821,hr=36492,Ja=36494,Ka=36495,M0=36283,ja=36284,Qa=36285,tc=36286,wd=3200,bd=3201,y0=0,Td=1,Ki="",dn="srgb",ts="srgb-linear",mr="linear",bn="srgb",To=7680,Uc=519,Ed=512,Ad=513,Cd=514,S0=515,Rd=516,Pd=517,Id=518,Ld=519,Fc=35044,Nc="300 es",zi=2e3,gr=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fr=Math.PI/180,ec=180/Math.PI;function is(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function Dd(i,t){return(i%t+t)%t}function Tr(i,t,e){return(1-e)*i+e*t}function cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ce{constructor(t=0,e=0){ce.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sn{constructor(t,e,n,o,s,r,a,l,h){sn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,h)}set(t,e,n,o,s,r,a,l,h){const d=this.elements;return d[0]=t,d[1]=o,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],h=n[1],d=n[4],u=n[7],c=n[2],f=n[5],g=n[8],x=o[0],p=o[3],m=o[6],S=o[1],y=o[4],v=o[7],A=o[2],T=o[5],E=o[8];return s[0]=r*x+a*S+l*A,s[3]=r*p+a*y+l*T,s[6]=r*m+a*v+l*E,s[1]=h*x+d*S+u*A,s[4]=h*p+d*y+u*T,s[7]=h*m+d*v+u*E,s[2]=c*x+f*S+g*A,s[5]=c*p+f*y+g*T,s[8]=c*m+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8];return e*r*d-e*a*h-n*s*d+n*a*l+o*s*h-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8],u=d*r-a*h,c=a*l-d*s,f=h*s-r*l,g=e*u+n*c+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(o*h-d*n)*x,t[2]=(a*n-o*r)*x,t[3]=c*x,t[4]=(d*e-o*l)*x,t[5]=(o*s-a*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*r+h*a)+r+t,-o*h,o*l,-o*(-h*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Er.makeScale(t,e)),this}rotate(t){return this.premultiply(Er.makeRotation(-t)),this}translate(t,e){return this.premultiply(Er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new sn;function w0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){const i=ys("canvas");return i.style.display="block",i}const Oc={};function po(i){i in Oc||(Oc[i]=!0,console.warn(i))}function Fd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Nd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Od(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zc=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){const i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===bn&&(o.r=Bi(o.r),o.g=Bi(o.g),o.b=Bi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===bn&&(o.r=qo(o.r),o.g=qo(o.g),o.b=qo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ki?mr:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:bn,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const xn=zd();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Eo;class Bd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Eo===void 0&&(Eo=ys("canvas")),Eo.width=t.width,Eo.height=t.height;const n=Eo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Eo}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Bi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gd=0;class gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Ar(o[r].image)):s.push(Ar(o[r]))}else s=Ar(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hd=0;class Zn extends ns{constructor(t=Zn.DEFAULT_IMAGE,e=Zn.DEFAULT_MAPPING,n=Mo,o=Mo,s=bi,r=yo,a=Si,l=Hi,h=Zn.DEFAULT_ANISOTROPY,d=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=is(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==u0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case Mo:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case Mo:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=u0;Zn.DEFAULT_ANISOTROPY=1;class Tn{constructor(t=0,e=0,n=0,o=1){Tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,h=l[0],d=l[4],u=l[8],c=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-c)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,v=(f+1)/2,A=(m+1)/2,T=(d+c)/4,E=(u+x)/4,C=(g+p)/4;return y>v&&y>A?y<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(y),o=T/n,s=E/n):v>A?v<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(v),n=T/o,s=C/o):A<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(A),n=E/s,o=C/s),this.set(n,o,s,e),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(c-d)*(c-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(c-d)/S,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this.w=pn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this.w=pn(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kd extends ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Tn(0,0,t,e),this.scissorTest=!1,this.viewport=new Tn(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Zn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new gc(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wo extends kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class b0 extends Zn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=li,this.minFilter=li,this.wrapR=Mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends Zn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=li,this.minFilter=li,this.wrapR=Mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],h=n[o+1],d=n[o+2],u=n[o+3];const c=s[r+0],f=s[r+1],g=s[r+2],x=s[r+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==c||h!==f||d!==g){let p=1-a;const m=l*c+h*f+d*g+u*x,S=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,m*S);p=Math.sin(p*T)/A,a=Math.sin(a*T)/A}const v=a*S;if(l=l*p+c*v,h=h*p+f*v,d=d*p+g*v,u=u*p+x*v,p===1-a){const A=1/Math.sqrt(l*l+h*h+d*d+u*u);l*=A,h*=A,d*=A,u*=A}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],h=n[o+2],d=n[o+3],u=s[r],c=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+d*u+l*f-h*c,t[e+1]=l*g+d*c+h*u-a*f,t[e+2]=h*g+d*f+a*c-l*u,t[e+3]=d*g-a*u-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(o/2),u=a(s/2),c=l(n/2),f=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=c*d*u+h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u-c*f*g;break;case"YXZ":this._x=c*d*u+h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u+c*f*g;break;case"ZXY":this._x=c*d*u-h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u-c*f*g;break;case"ZYX":this._x=c*d*u-h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u+c*f*g;break;case"YZX":this._x=c*d*u+h*f*g,this._y=h*f*u+c*d*g,this._z=h*d*g-c*f*u,this._w=h*d*u-c*f*g;break;case"XZY":this._x=c*d*u-h*f*g,this._y=h*f*u-c*d*g,this._z=h*d*g+c*f*u,this._w=h*d*u+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],d=e[6],u=e[10],c=n+a+u;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-h)*f,this._z=(r-o)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+h)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-h)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-o)/f,this._x=(s+h)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,h=e._z,d=e._w;return this._x=n*d+r*a+o*h-s*l,this._y=o*d+r*l+s*a-n*h,this._z=s*d+r*h+n*l-o*a,this._w=r*d-n*a-o*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const h=Math.sqrt(l),d=Math.atan2(h,a),u=Math.sin((1-e)*d)/h,c=Math.sin(e*d)/h;return this._w=r*u+this._w*c,this._x=n*u+this._x*c,this._y=o*u+this._y*c,this._z=s*u+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,n=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*o-a*n),d=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+l*h+r*u-a*d,this.y=n+l*d+a*h-s*u,this.z=o+l*u+s*d-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cr.copy(this).projectOnVector(t),this.sub(Cr)}reflect(t){return this.sub(Cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cr=new q,Gc=new os;class oo{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,vi):vi.fromBufferAttribute(s,r),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Is.subVectors(this.max,ls),Ao.subVectors(t.a,ls),Co.subVectors(t.b,ls),Ro.subVectors(t.c,ls),Wi.subVectors(Co,Ao),Xi.subVectors(Ro,Co),so.subVectors(Ao,Ro);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-so.z,so.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,so.z,0,-so.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-so.y,so.x,0];return!Rr(e,Ao,Co,Ro,Is)||(e=[1,0,0,0,1,0,0,0,1],!Rr(e,Ao,Co,Ro,Is))?!1:(Ls.crossVectors(Wi,Xi),e=[Ls.x,Ls.y,Ls.z],Rr(e,Ao,Co,Ro,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Li=[new q,new q,new q,new q,new q,new q,new q,new q],vi=new q,Ps=new oo,Ao=new q,Co=new q,Ro=new q,Wi=new q,Xi=new q,so=new q,ls=new q,Is=new q,Ls=new q,ro=new q;function Rr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){ro.fromArray(i,s);const a=o.x*Math.abs(ro.x)+o.y*Math.abs(ro.y)+o.z*Math.abs(ro.z),l=t.dot(ro),h=e.dot(ro),d=n.dot(ro);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}const Wd=new oo,ds=new q,Pr=new q;class ss{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(ds,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Pr)),this.expandByPoint(ds.copy(t.center).sub(Pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Di=new q,Ir=new q,Ds=new q,Yi=new q,Lr=new q,Us=new q,Dr=new q;class xc{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){Ir.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(Ir);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Ds),a=Yi.dot(this.direction),l=-Yi.dot(Ds),h=Yi.lengthSq(),d=Math.abs(1-r*r);let u,c,f,g;if(d>0)if(u=r*l-a,c=r*a-l,g=s*d,u>=0)if(c>=-g)if(c<=g){const x=1/d;u*=x,c*=x,f=u*(u+r*c+2*a)+c*(r*u+c+2*l)+h}else c=s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;else c=-s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;else c<=-g?(u=Math.max(0,-(-r*s+a)),c=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+c*(c+2*l)+h):c<=g?(u=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+h):(u=Math.max(0,-(r*s+a)),c=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+c*(c+2*l)+h);else c=r>0?-s:s,u=Math.max(0,-(r*c+a)),f=-u*u+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(Ir).addScaledVector(Ds,c),f}intersectSphere(t,e){Di.subVectors(t.center,this.origin);const n=Di.dot(this.direction),o=Di.dot(Di)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,o=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,o=(t.min.x-c.x)*h),d>=0?(s=(t.min.y-c.y)*d,r=(t.max.y-c.y)*d):(s=(t.max.y-c.y)*d,r=(t.min.y-c.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-c.z)*u,l=(t.max.z-c.z)*u):(a=(t.max.z-c.z)*u,l=(t.min.z-c.z)*u),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,o,s){Lr.subVectors(e,t),Us.subVectors(n,t),Dr.crossVectors(Lr,Us);let r=this.direction.dot(Dr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Yi.subVectors(this.origin,t);const l=a*this.direction.dot(Us.crossVectors(Yi,Us));if(l<0)return null;const h=a*this.direction.dot(Lr.cross(Yi));if(h<0||l+h>r)return null;const d=-a*Yi.dot(Dr);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wn{constructor(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p){wn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p)}set(t,e,n,o,s,r,a,l,h,d,u,c,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=o,m[1]=s,m[5]=r,m[9]=a,m[13]=l,m[2]=h,m[6]=d,m[10]=u,m[14]=c,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wn().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Po.setFromMatrixColumn(t,0).length(),s=1/Po.setFromMatrixColumn(t,1).length(),r=1/Po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),h=Math.sin(o),d=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const c=r*d,f=r*u,g=a*d,x=a*u;e[0]=l*d,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=c-x*h,e[9]=-a*l,e[2]=x-c*h,e[6]=g+f*h,e[10]=r*l}else if(t.order==="YXZ"){const c=l*d,f=l*u,g=h*d,x=h*u;e[0]=c+x*a,e[4]=g*a-f,e[8]=r*h,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=x+c*a,e[10]=r*l}else if(t.order==="ZXY"){const c=l*d,f=l*u,g=h*d,x=h*u;e[0]=c-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=x-c*a,e[2]=-r*h,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const c=r*d,f=r*u,g=a*d,x=a*u;e[0]=l*d,e[4]=g*h-f,e[8]=c*h+x,e[1]=l*u,e[5]=x*h+c,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const c=r*l,f=r*h,g=a*l,x=a*h;e[0]=l*d,e[4]=x-c*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-h*d,e[6]=f*u+g,e[10]=c-x*u}else if(t.order==="XZY"){const c=r*l,f=r*h,g=a*l,x=a*h;e[0]=l*d,e[4]=-u,e[8]=h*d,e[1]=c*u+x,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=x*u+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,Yd)}lookAt(t,e,n){const o=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),$i.crossVectors(n,ri),$i.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),$i.crossVectors(n,ri)),$i.normalize(),Fs.crossVectors(ri,$i),o[0]=$i.x,o[4]=Fs.x,o[8]=ri.x,o[1]=$i.y,o[5]=Fs.y,o[9]=ri.y,o[2]=$i.z,o[6]=Fs.z,o[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],h=n[12],d=n[1],u=n[5],c=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],y=n[7],v=n[11],A=n[15],T=o[0],E=o[4],C=o[8],w=o[12],_=o[1],b=o[5],D=o[9],F=o[13],U=o[2],H=o[6],V=o[10],O=o[14],B=o[3],X=o[7],tt=o[11],it=o[15];return s[0]=r*T+a*_+l*U+h*B,s[4]=r*E+a*b+l*H+h*X,s[8]=r*C+a*D+l*V+h*tt,s[12]=r*w+a*F+l*O+h*it,s[1]=d*T+u*_+c*U+f*B,s[5]=d*E+u*b+c*H+f*X,s[9]=d*C+u*D+c*V+f*tt,s[13]=d*w+u*F+c*O+f*it,s[2]=g*T+x*_+p*U+m*B,s[6]=g*E+x*b+p*H+m*X,s[10]=g*C+x*D+p*V+m*tt,s[14]=g*w+x*F+p*O+m*it,s[3]=S*T+y*_+v*U+A*B,s[7]=S*E+y*b+v*H+A*X,s[11]=S*C+y*D+v*V+A*tt,s[15]=S*w+y*F+v*O+A*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],h=t[13],d=t[2],u=t[6],c=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*l*u-o*h*u-s*a*c+n*h*c+o*a*f-n*l*f)+x*(+e*l*f-e*h*c+s*r*c-o*r*f+o*h*d-s*l*d)+p*(+e*h*u-e*a*f-s*r*u+n*r*f+s*a*d-n*h*d)+m*(-o*a*d-e*l*u+e*a*c+o*r*u-n*r*c+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],h=t[7],d=t[8],u=t[9],c=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],S=u*p*h-x*c*h+x*l*f-a*p*f-u*l*m+a*c*m,y=g*c*h-d*p*h-g*l*f+r*p*f+d*l*m-r*c*m,v=d*x*h-g*u*h+g*a*f-r*x*f-d*a*m+r*u*m,A=g*u*l-d*x*l-g*a*c+r*x*c+d*a*p-r*u*p,T=e*S+n*y+o*v+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=S*E,t[1]=(x*c*s-u*p*s-x*o*f+n*p*f+u*o*m-n*c*m)*E,t[2]=(a*p*s-x*l*s+x*o*h-n*p*h-a*o*m+n*l*m)*E,t[3]=(u*l*s-a*c*s-u*o*h+n*c*h+a*o*f-n*l*f)*E,t[4]=y*E,t[5]=(d*p*s-g*c*s+g*o*f-e*p*f-d*o*m+e*c*m)*E,t[6]=(g*l*s-r*p*s-g*o*h+e*p*h+r*o*m-e*l*m)*E,t[7]=(r*c*s-d*l*s+d*o*h-e*c*h-r*o*f+e*l*f)*E,t[8]=v*E,t[9]=(g*u*s-d*x*s-g*n*f+e*x*f+d*n*m-e*u*m)*E,t[10]=(r*x*s-g*a*s+g*n*h-e*x*h-r*n*m+e*a*m)*E,t[11]=(d*a*s-r*u*s-d*n*h+e*u*h+r*n*f-e*a*f)*E,t[12]=A*E,t[13]=(d*x*o-g*u*o+g*n*c-e*x*c-d*n*p+e*u*p)*E,t[14]=(g*a*o-r*x*o-g*n*l+e*x*l+r*n*p-e*a*p)*E,t[15]=(r*u*o-d*a*o+d*n*l-e*u*l-r*n*c+e*a*c)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,h=s*r,d=s*a;return this.set(h*r+n,h*a-o*l,h*l+o*a,0,h*a+o*l,d*a+n,d*l-o*r,0,h*l-o*a,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,h=s+s,d=r+r,u=a+a,c=s*h,f=s*d,g=s*u,x=r*d,p=r*u,m=a*u,S=l*h,y=l*d,v=l*u,A=n.x,T=n.y,E=n.z;return o[0]=(1-(x+m))*A,o[1]=(f+v)*A,o[2]=(g-y)*A,o[3]=0,o[4]=(f-v)*T,o[5]=(1-(c+m))*T,o[6]=(p+S)*T,o[7]=0,o[8]=(g+y)*E,o[9]=(p-S)*E,o[10]=(1-(c+x))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Po.set(o[0],o[1],o[2]).length();const r=Po.set(o[4],o[5],o[6]).length(),a=Po.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Mi.copy(this);const h=1/s,d=1/r,u=1/a;return Mi.elements[0]*=h,Mi.elements[1]*=h,Mi.elements[2]*=h,Mi.elements[4]*=d,Mi.elements[5]*=d,Mi.elements[6]*=d,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=zi){const l=this.elements,h=2*s/(e-t),d=2*s/(n-o),u=(e+t)/(e-t),c=(n+o)/(n-o);let f,g;if(a===zi)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===gr)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=zi){const l=this.elements,h=1/(e-t),d=1/(n-o),u=1/(r-s),c=(e+t)*h,f=(n+o)*d;let g,x;if(a===zi)g=(r+s)*u,x=-2*u;else if(a===gr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Po=new q,Mi=new wn,Xd=new q(0,0,0),Yd=new q(1,1,1),$i=new q,Fs=new q,ri=new q,Hc=new wn,kc=new os;class Ai{constructor(t=0,e=0,n=0,o=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],h=o[5],d=o[9],u=o[2],c=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class _c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const Vc=new q,Io=new os,Ui=new wn,Ns=new q,us=new q,qd=new q,Zd=new os,Wc=new q(1,0,0),Xc=new q(0,1,0),Yc=new q(0,0,1),$c={type:"added"},Jd={type:"removed"},Lo={type:"childadded",child:null},Ur={type:"childremoved",child:null};class Bn extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const t=new q,e=new Ai,n=new os,o=new q(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new wn},normalMatrix:{value:new sn}}),this.matrix=new wn,this.matrixWorld=new wn,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.multiply(Io),this}rotateOnWorldAxis(t,e){return Io.setFromAxisAngle(t,e),this.quaternion.premultiply(Io),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(us,Ns,this.up):Ui.lookAt(Ns,us,this.up),this.quaternion.setFromRotationMatrix(Ui),o&&(Ui.extractRotation(o.matrixWorld),Io.setFromRotationMatrix(Ui),this.quaternion.premultiply(Io.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Lo.child=t,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){const u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),h=r(t.textures),d=r(t.images),u=r(t.shapes),c=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const h in a){const d=a[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Bn.DEFAULT_UP=new q(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new q,Fi=new q,Fr=new q,Ni=new q,Do=new q,Uo=new q,qc=new q,Nr=new q,Or=new q,zr=new q,Br=new Tn,Gr=new Tn,Hr=new Tn;class mi{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),yi.subVectors(t,e),o.cross(yi);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){yi.subVectors(o,e),Fi.subVectors(n,e),Fr.subVectors(t,e);const r=yi.dot(yi),a=yi.dot(Fi),l=yi.dot(Fr),h=Fi.dot(Fi),d=Fi.dot(Fr),u=r*h-a*a;if(u===0)return s.set(0,0,0),null;const c=1/u,f=(h*l-a*d)*c,g=(r*d-a*l)*c;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(r,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return Br.setScalar(0),Gr.setScalar(0),Hr.setScalar(0),Br.fromBufferAttribute(t,e),Gr.fromBufferAttribute(t,n),Hr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Br,s.x),r.addScaledVector(Gr,s.y),r.addScaledVector(Hr,s.z),r}static isFrontFacing(t,e,n,o){return yi.subVectors(n,e),Fi.subVectors(t,e),yi.cross(Fi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),yi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return mi.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Do.subVectors(o,n),Uo.subVectors(s,n),Nr.subVectors(t,n);const l=Do.dot(Nr),h=Uo.dot(Nr);if(l<=0&&h<=0)return e.copy(n);Or.subVectors(t,o);const d=Do.dot(Or),u=Uo.dot(Or);if(d>=0&&u<=d)return e.copy(o);const c=l*u-d*h;if(c<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Do,r);zr.subVectors(t,s);const f=Do.dot(zr),g=Uo.dot(zr);if(g>=0&&f<=g)return e.copy(s);const x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Uo,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return qc.subVectors(s,o),a=(u-d)/(u-d+(f-g)),e.copy(o).addScaledVector(qc,a);const m=1/(p+x+c);return r=x*m,a=c*m,e.copy(n).addScaledVector(Do,r).addScaledVector(Uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function kr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class rn{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,xn.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=xn.workingColorSpace){if(t=Dd(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=kr(r,s,t+1/3),this.g=kr(r,s,t),this.b=kr(r,s,t-1/3)}return xn.toWorkingColorSpace(this,o),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=T0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=qo(t.r),this.g=qo(t.g),this.b=qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return xn.fromWorkingColorSpace(Kn.copy(this),t),Math.round(pn(Kn.r*255,0,255))*65536+Math.round(pn(Kn.g*255,0,255))*256+Math.round(pn(Kn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xn.workingColorSpace){xn.fromWorkingColorSpace(Kn.copy(this),e);const n=Kn.r,o=Kn.g,s=Kn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,h;const d=(a+r)/2;if(a===r)l=0,h=0;else{const u=r-a;switch(h=d<=.5?u/(r+a):u/(2-r-a),r){case n:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-n)/u+2;break;case s:l=(n-o)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=xn.workingColorSpace){return xn.fromWorkingColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=dn){xn.fromWorkingColorSpace(Kn.copy(this),t);const e=Kn.r,n=Kn.g,o=Kn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Os);const n=Tr(qi.h,Os.h,e),o=Tr(qi.s,Os.s,e),s=Tr(qi.l,Os.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kn=new rn;rn.NAMES=T0;let Kd=0;class rs extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Yo,this.side=io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=_a,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rn(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yo&&(n.blending=this.blending),this.side!==io&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==xo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(n.stencilFail=this.stencilFail),this.stencilZFail!==To&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vc extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=l0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gn=new q,zs=new ce;let jd=0;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ii(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array),o=ii(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),n=ii(n,this.array),o=ii(o,this.array),s=ii(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fc&&(t.usage=this.usage),t}}class E0 extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class A0 extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class hn extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qd=0;const pi=new wn,Vr=new Bn,Fo=new q,ai=new oo,hs=new oo,$n=new q;class un extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(w0(t)?A0:E0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new sn().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Vr.lookAt(t),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hn(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];ai.setFromBufferAttribute(s),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];hs.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(ai.min,hs.min),ai.expandByPoint($n),$n.addVectors(ai.max,hs.max),ai.expandByPoint($n)):(ai.expandByPoint(hs.min),ai.expandByPoint(hs.max))}ai.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)$n.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared($n));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)$n.fromBufferAttribute(a,h),l&&(Fo.fromBufferAttribute(t,h),$n.add(Fo)),o=Math.max(o,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new q,l[C]=new q;const h=new q,d=new q,u=new q,c=new ce,f=new ce,g=new ce,x=new q,p=new q;function m(C,w,_){h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),c.fromBufferAttribute(s,C),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),d.sub(h),u.sub(h),f.sub(c),g.sub(c);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(b),a[C].add(x),a[w].add(x),a[_].add(x),l[C].add(p),l[w].add(p),l[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,w=S.length;C<w;++C){const _=S[C],b=_.start,D=_.count;for(let F=b,U=b+D;F<U;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new q,v=new q,A=new q,T=new q;function E(C){A.fromBufferAttribute(o,C),T.copy(A);const w=a[C];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(T,w);const b=v.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,b)}for(let C=0,w=S.length;C<w;++C){const _=S[C],b=_.start,D=_.count;for(let F=b,U=b+D;F<U;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const o=new q,s=new q,r=new q,a=new q,l=new q,h=new q,d=new q,u=new q;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),x=t.getX(c+1),p=t.getX(c+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),d.subVectors(r,s),u.subVectors(o,s),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),a.add(d),l.add(d),h.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)o.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),d.subVectors(r,s),u.subVectors(o,s),d.cross(u),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){const h=a.array,d=a.itemSize,u=a.normalized,c=new h.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let m=0;m<d;m++)c[g++]=h[f++]}return new Ye(c,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],h=t(l,n);e.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const l=[],h=s[a];for(let d=0,u=h.length;d<u;d++){const c=h[d],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const h=r[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],d=[];for(let u=0,c=h.length;u<c;u++){const f=h[u];d.push(f.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const h in o){const d=o[h];this.setAttribute(h,d.clone(e))}const s=t.morphAttributes;for(const h in s){const d=[],u=s[h];for(let c=0,f=u.length;c<f;c++)d.push(u[c].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,d=r.length;h<d;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new wn,ao=new xc,Bs=new ss,Jc=new q,Gs=new q,Hs=new q,ks=new q,Wr=new q,Vs=new q,Kc=new q,Ws=new q;class z extends Bn{constructor(t=new un,e=new vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){Vs.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const d=a[l],u=s[l];d!==0&&(Wr.fromBufferAttribute(u,t),r?Vs.addScaledVector(Wr,d):Vs.addScaledVector(Wr.sub(e),d))}e.add(Vs)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(s),ao.copy(t.ray).recast(t.near),!(Bs.containsPoint(ao.origin)===!1&&(ao.intersectSphere(Bs,Jc)===null||ao.origin.distanceToSquared(Jc)>(t.far-t.near)**2))&&(Zc.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&ao.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ao)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,c=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,A=y;v<A;v+=3){const T=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);o=Xs(this,m,t,n,h,d,u,T,E,C),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);o=Xs(this,r,t,n,h,d,u,S,y,v),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=c.length;g<x;g++){const p=c[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,A=y;v<A;v+=3){const T=v,E=v+1,C=v+2;o=Xs(this,m,t,n,h,d,u,T,E,C),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,y=p+1,v=p+2;o=Xs(this,r,t,n,h,d,u,S,y,v),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function tu(i,t,e,n,o,s,r,a){let l;if(t.side===Qn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===io,a),l===null)return null;Ws.copy(a),Ws.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Ws);return h<e.near||h>e.far?null:{distance:h,point:Ws.clone(),object:i}}function Xs(i,t,e,n,o,s,r,a,l,h){i.getVertexPosition(a,Gs),i.getVertexPosition(l,Hs),i.getVertexPosition(h,ks);const d=tu(i,t,e,n,Gs,Hs,ks,Kc);if(d){const u=new q;mi.getBarycoord(Kc,Gs,Hs,ks,u),o&&(d.uv=mi.getInterpolatedAttribute(o,a,l,h,u,new ce)),s&&(d.uv1=mi.getInterpolatedAttribute(s,a,l,h,u,new ce)),r&&(d.normal=mi.getInterpolatedAttribute(r,a,l,h,u,new q),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a,b:l,c:h,normal:new q,materialIndex:0};mi.getNormal(Gs,Hs,ks,c.normal),d.face=c,d.barycoord=u}return d}class _e extends un{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],h=[],d=[],u=[];let c=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new hn(h,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(u,2));function g(x,p,m,S,y,v,A,T,E,C,w){const _=v/E,b=A/C,D=v/2,F=A/2,U=T/2,H=E+1,V=C+1;let O=0,B=0;const X=new q;for(let tt=0;tt<V;tt++){const it=tt*b-F;for(let lt=0;lt<H;lt++){const J=lt*_-D;X[x]=J*S,X[p]=it*y,X[m]=U,h.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=T>0?1:-1,d.push(X.x,X.y,X.z),u.push(lt/E),u.push(1-tt/C),O+=1}}for(let tt=0;tt<C;tt++)for(let it=0;it<E;it++){const lt=c+it+H*tt,J=c+it+H*(tt+1),k=c+(it+1)+H*(tt+1),rt=c+(it+1)+H*tt;l.push(lt,J,rt),l.push(J,k,rt),B+=6}a.addGroup(f,B,w),f+=B,c+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function jn(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const o in n)t[o]=n[o]}return t}function eu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function C0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xn.workingColorSpace}const nu={clone:es,merge:jn};var iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class R0 extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wn,this.projectionMatrix=new wn,this.projectionMatrixInverse=new wn,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new q,jc=new ce,Qc=new ce;class ci extends R0{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,jc,Qc),e.subVectors(Qc,jc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/h,o*=r.width/l,n*=r.height/h}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const No=-90,Oo=1;class su extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ci(No,Oo,t,e);o.layers=this.layers,this.add(o);const s=new ci(No,Oo,t,e);s.layers=this.layers,this.add(s);const r=new ci(No,Oo,t,e);r.layers=this.layers,this.add(r);const a=new ci(No,Oo,t,e);a.layers=this.layers,this.add(a);const l=new ci(No,Oo,t,e);l.layers=this.layers,this.add(l);const h=new ci(No,Oo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const h of e)this.remove(h);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,h,d]=this.children,u=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(u,c,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class P0 extends Zn{constructor(t,e,n,o,s,r,a,l,h,d){t=t!==void 0?t:[],e=e!==void 0?e:Jo,super(t,e,n,o,s,r,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ru extends wo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new P0(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new _e(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:Qi});s.uniforms.tEquirect.value=e;const r=new z(o,s),a=e.minFilter;return e.minFilter===yo&&(e.minFilter=bi),new su(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class ge extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const au={type:"move"};class Xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],c=d.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&c>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(au)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Mc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new rn(t),this.density=e}clone(){return new Mc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cu extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lu extends Zn{constructor(t=null,e=1,n=1,o,s,r,a,l,h=li,d=li,u,c){super(null,r,a,l,h,d,o,s,u,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tl extends Ye{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const zo=new wn,el=new wn,Ys=[],nl=new oo,du=new wn,fs=new z,ps=new ss;class Vo extends z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,du)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zo),nl.copy(t.boundingBox).applyMatrix4(zo),this.boundingBox.union(nl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zo),ps.copy(t.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,zo),el.multiplyMatrices(n,zo),fs.matrixWorld=el,fs.raycast(t,Ys);for(let r=0,a=Ys.length;r<a;r++){const l=Ys[r];l.instanceId=s,l.object=this,e.push(l)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new lu(new Float32Array(o*this.count),o,this.count,hc,Ti));const s=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yr=new q,uu=new q,hu=new sn;class mo{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Yr.subVectors(n,e).cross(uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Yr),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hu.getNormalMatrix(t),o=this.coplanarPoint(Yr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const co=new ss,$s=new q;class yc{constructor(t=new mo,e=new mo,n=new mo,o=new mo,s=new mo,r=new mo){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],h=o[4],d=o[5],u=o[6],c=o[7],f=o[8],g=o[9],x=o[10],p=o[11],m=o[12],S=o[13],y=o[14],v=o[15];if(n[0].setComponents(l-s,c-h,p-f,v-m).normalize(),n[1].setComponents(l+s,c+h,p+f,v+m).normalize(),n[2].setComponents(l+r,c+d,p+g,v+S).normalize(),n[3].setComponents(l-r,c-d,p-g,v-S).normalize(),n[4].setComponents(l-a,c-u,p-x,v-y).normalize(),e===zi)n[5].setComponents(l+a,c+u,p+x,v+y).normalize();else if(e===gr)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(t){return co.center.set(0,0,0),co.radius=.7071067811865476,co.applyMatrix4(t.matrixWorld),this.intersectsSphere(co)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if($s.x=o.normal.x>0?t.max.x:t.min.x,$s.y=o.normal.y>0?t.max.y:t.min.y,$s.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class I0 extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xr=new q,_r=new q,il=new wn,ms=new xc,qs=new ss,$r=new q,ol=new q;class fu extends Bn{constructor(t=new un,e=new I0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)xr.fromBufferAttribute(e,o-1),_r.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=xr.distanceTo(_r);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(o),qs.radius+=s,t.ray.intersectsSphere(qs)===!1)return;il.copy(o).invert(),ms.copy(t.ray).applyMatrix4(il);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=h){const m=d.getX(x),S=d.getX(x+1),y=Zs(this,t,ms,l,m,S,x);y&&e.push(y)}if(this.isLineLoop){const x=d.getX(g-1),p=d.getX(f),m=Zs(this,t,ms,l,x,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=h){const m=Zs(this,t,ms,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Zs(this,t,ms,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zs(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(xr.fromBufferAttribute(a,o),_r.fromBufferAttribute(a,s),e.distanceSqToSegment(xr,_r,$r,ol)>n)return;$r.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo($r);if(!(h<t.near||h>t.far))return{distance:h,point:ol.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const sl=new q,rl=new q;class pu extends fu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)sl.fromBufferAttribute(e,o),rl.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+sl.distanceTo(rl);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class de extends Zn{constructor(t,e,n,o,s,r,a,l,h){super(t,e,n,o,s,r,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class L0 extends Zn{constructor(t,e,n,o,s,r,a,l,h,d=$o){if(d!==$o&&d!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===$o&&(n=So),n===void 0&&d===Qo&&(n=jo),super(null,o,s,r,a,l,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,h;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),h=n[o]-r,h<0)a=o+1;else if(h>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],c=n[o+1]-d,f=(r-d)/c;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new ce:new q);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new q,o=[],s=[],r=[],a=new q,l=new wn;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new q)}s[0]=new q,r[0]=new q;let h=Number.MAX_VALUE;const d=Math.abs(o[0].x),u=Math.abs(o[0].y),c=Math.abs(o[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(pn(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(pn(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sc extends Pi{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ce){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=l-this.aX,f=h-this.aY;l=c*d-f*u+this.aX,h=c*u+f*d+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mu extends Sc{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wc(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,h){o(r,a,h*(a-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,h,d,u){let c=(r-s)/h-(a-s)/(h+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+u)+(l-a)/u;c*=d,f*=d,o(r,a,c,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const Js=new q,qr=new wc,Zr=new wc,Jr=new wc;class gu extends Pi{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new q){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let h,d;this.closed||a>0?h=o[(a-1)%s]:(Js.subVectors(o[0],o[1]).add(o[0]),h=Js);const u=o[a%s],c=o[(a+1)%s];if(this.closed||a+2<s?d=o[(a+2)%s]:(Js.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=Js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(c),f),p=Math.pow(c.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qr.initNonuniformCatmullRom(h.x,u.x,c.x,d.x,g,x,p),Zr.initNonuniformCatmullRom(h.y,u.y,c.y,d.y,g,x,p),Jr.initNonuniformCatmullRom(h.z,u.z,c.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(qr.initCatmullRom(h.x,u.x,c.x,d.x,this.tension),Zr.initCatmullRom(h.y,u.y,c.y,d.y,this.tension),Jr.initCatmullRom(h.z,u.z,c.z,d.z,this.tension));return n.set(qr.calc(l),Zr.calc(l),Jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new q().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function al(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function xu(i,t){const e=1-i;return e*e*t}function _u(i,t){return 2*(1-i)*i*t}function vu(i,t){return i*i*t}function _s(i,t,e,n){return xu(i,t)+_u(i,e)+vu(i,n)}function Mu(i,t){const e=1-i;return e*e*e*t}function yu(i,t){const e=1-i;return 3*e*e*i*t}function Su(i,t){return 3*(1-i)*i*i*t}function wu(i,t){return i*i*i*t}function vs(i,t,e,n,o){return Mu(i,t)+yu(i,e)+Su(i,n)+wu(i,o)}class D0 extends Pi{constructor(t=new ce,e=new ce,n=new ce,o=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new ce){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(vs(t,o.x,s.x,r.x,a.x),vs(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bu extends Pi{constructor(t=new q,e=new q,n=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new q){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(vs(t,o.x,s.x,r.x,a.x),vs(t,o.y,s.y,r.y,a.y),vs(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class U0 extends Pi{constructor(t=new ce,e=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ce){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ce){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends Pi{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F0 extends Pi{constructor(t=new ce,e=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ce){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(_s(t,o.x,s.x,r.x),_s(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eu extends Pi{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(_s(t,o.x,s.x,r.x),_s(t,o.y,s.y,r.y),_s(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class N0 extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ce){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],h=o[r],d=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(al(a,l.x,h.x,d.x,u.x),al(a,l.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new ce().fromArray(o))}return this}}var nc=Object.freeze({__proto__:null,ArcCurve:mu,CatmullRomCurve3:gu,CubicBezierCurve:D0,CubicBezierCurve3:bu,EllipseCurve:Sc,LineCurve:U0,LineCurve3:Tu,QuadraticBezierCurve:F0,QuadraticBezierCurve3:Eu,SplineCurve:N0});class Au extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=n){const r=o[s]-n,a=this.curves[s],l=a.getLength(),h=l===0?0:1-r/l;return a.getPointAt(h,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,o=this.curves.length;n<o;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let o=0,s=this.curves;o<s.length;o++){const r=s[o],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let h=0;h<l.length;h++){const d=l[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const o=t.curves[e];this.curves.push(new nc[o.type]().fromJSON(o))}return this}}class vr extends Au{constructor(t){super(),this.type="Path",this.currentPoint=new ce,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new U0(this.currentPoint.clone(),new ce(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,o){const s=new F0(this.currentPoint.clone(),new ce(t,e),new ce(n,o));return this.curves.push(s),this.currentPoint.set(n,o),this}bezierCurveTo(t,e,n,o,s,r){const a=new D0(this.currentPoint.clone(),new ce(t,e),new ce(n,o),new ce(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new N0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,o,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,o,s,r),this}absarc(t,e,n,o,s,r){return this.absellipse(t,e,n,n,o,s,r),this}ellipse(t,e,n,o,s,r,a,l){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,o,s,r,a,l),this}absellipse(t,e,n,o,s,r,a,l){const h=new Sc(t,e,n,o,s,r,a,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bc extends un{constructor(t=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=pn(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],h=[],d=1/e,u=new q,c=new ce,f=new q,g=new q,x=new q;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){const y=n+S*d*o,v=Math.sin(y),A=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*A,r.push(u.x,u.y,u.z),c.x=S/e,c.y=T/(t.length-1),a.push(c.x,c.y);const E=l[3*T+0]*v,C=l[3*T+1],w=l[3*T+0]*A;h.push(E,C,w)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){const v=y+S*t.length,A=v,T=v+t.length,E=v+t.length+1,C=v+1;s.push(A,T,C),s.push(E,C,T)}this.setIndex(s),this.setAttribute("position",new hn(r,3)),this.setAttribute("uv",new hn(a,2)),this.setAttribute("normal",new hn(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.points,t.segments,t.phiStart,t.phiLength)}}class _o extends bc{constructor(t=1,e=1,n=4,o=8){const s=new vr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),o),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:o}}static fromJSON(t){return new _o(t.radius,t.length,t.capSegments,t.radialSegments)}}class Tc extends un{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],h=new q,d=new ce;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,c=3;u<=e;u++,c+=3){const f=n+u/e*o;h.x=t*Math.cos(f),h.y=t*Math.sin(f),r.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(r[c]/t+1)/2,d.y=(r[c+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new hn(r,3)),this.setAttribute("normal",new hn(a,3)),this.setAttribute("uv",new hn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends un{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const h=this;o=Math.floor(o),s=Math.floor(s);const d=[],u=[],c=[],f=[];let g=0;const x=[],p=n/2;let m=0;S(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(c,3)),this.setAttribute("uv",new hn(f,2));function S(){const v=new q,A=new q;let T=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const w=[],_=C/s,b=_*(e-t)+t;for(let D=0;D<=o;D++){const F=D/o,U=F*l+a,H=Math.sin(U),V=Math.cos(U);A.x=b*H,A.y=-_*n+p,A.z=b*V,u.push(A.x,A.y,A.z),v.set(H,E,V).normalize(),c.push(v.x,v.y,v.z),f.push(F,1-_),w.push(g++)}x.push(w)}for(let C=0;C<o;C++)for(let w=0;w<s;w++){const _=x[w][C],b=x[w+1][C],D=x[w+1][C+1],F=x[w][C+1];(t>0||w!==0)&&(d.push(_,b,F),T+=3),(e>0||w!==s-1)&&(d.push(b,D,F),T+=3)}h.addGroup(m,T,0),m+=T}function y(v){const A=g,T=new ce,E=new q;let C=0;const w=v===!0?t:e,_=v===!0?1:-1;for(let D=1;D<=o;D++)u.push(0,p*_,0),c.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let D=0;D<=o;D++){const U=D/o*l+a,H=Math.cos(U),V=Math.sin(U);E.x=w*V,E.y=p*_,E.z=w*H,u.push(E.x,E.y,E.z),c.push(0,_,0),T.x=H*.5+.5,T.y=V*.5*_+.5,f.push(T.x,T.y),g++}for(let D=0;D<o;D++){const F=A+D,U=b+D;v===!0?d.push(U,U+1,F):d.push(U+1,U,F),C+=3}h.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn extends Qt{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Pn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends un{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),h(n),d(),this.setAttribute("position",new hn(s,3)),this.setAttribute("normal",new hn(s.slice(),3)),this.setAttribute("uv",new hn(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new q,v=new q,A=new q;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],v),f(e[T+2],A),l(y,v,A,S)}function l(S,y,v,A){const T=A+1,E=[];for(let C=0;C<=T;C++){E[C]=[];const w=S.clone().lerp(v,C/T),_=y.clone().lerp(v,C/T),b=T-C;for(let D=0;D<=b;D++)D===0&&C===T?E[C][D]=w:E[C][D]=w.clone().lerp(_,D/b)}for(let C=0;C<T;C++)for(let w=0;w<2*(T-C)-1;w++){const _=Math.floor(w/2);w%2===0?(c(E[C][_+1]),c(E[C+1][_]),c(E[C][_])):(c(E[C][_+1]),c(E[C+1][_+1]),c(E[C+1][_]))}}function h(S){const y=new q;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(S),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function d(){const S=new q;for(let y=0;y<s.length;y+=3){S.x=s[y+0],S.y=s[y+1],S.z=s[y+2];const v=p(S)/2/Math.PI+.5,A=m(S)/Math.PI+.5;r.push(v,1-A)}g(),u()}function u(){for(let S=0;S<r.length;S+=6){const y=r[S+0],v=r[S+2],A=r[S+4],T=Math.max(y,v,A),E=Math.min(y,v,A);T>.9&&E<.1&&(y<.2&&(r[S+0]+=1),v<.2&&(r[S+2]+=1),A<.2&&(r[S+4]+=1))}}function c(S){s.push(S.x,S.y,S.z)}function f(S,y){const v=S*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const S=new q,y=new q,v=new q,A=new q,T=new ce,E=new ce,C=new ce;for(let w=0,_=0;w<s.length;w+=9,_+=6){S.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),T.set(r[_+0],r[_+1]),E.set(r[_+2],r[_+3]),C.set(r[_+4],r[_+5]),A.copy(S).add(y).add(v).divideScalar(3);const b=p(A);x(T,_+0,S,b),x(E,_+2,y,b),x(C,_+4,v,b)}}function x(S,y,v,A){A<0&&S.x===1&&(r[y]=S.x-1),v.x===0&&v.z===0&&(r[y]=A/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.vertices,t.indices,t.radius,t.details)}}class eo extends yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eo(t.radius,t.detail)}}const Ks=new q,js=new q,Kr=new q,Qs=new mi;class Cu extends un{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(fr*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){r?(h[0]=r.getX(g),h[1]=r.getX(g+1),h[2]=r.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:x,b:p,c:m}=Qs;if(x.fromBufferAttribute(a,h[0]),p.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),Qs.getNormal(Kr),u[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,u[1]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,u[2]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const y=(S+1)%3,v=u[S],A=u[y],T=Qs[d[S]],E=Qs[d[y]],C=`${v}_${A}`,w=`${A}_${v}`;w in c&&c[w]?(Kr.dot(c[w].normal)<=s&&(f.push(T.x,T.y,T.z),f.push(E.x,E.y,E.z)),c[w]=null):C in c||(c[C]={index0:h[S],index1:h[y],normal:Kr.clone()})}}for(const g in c)if(c[g]){const{index0:x,index1:p}=c[g];Ks.fromBufferAttribute(a,x),js.fromBufferAttribute(a,p),f.push(Ks.x,Ks.y,Ks.z),f.push(js.x,js.y,js.z)}this.setAttribute("position",new hn(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Mn extends vr{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,o=this.holes.length;n<o;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const o=t.holes[e];this.holes.push(new vr().fromJSON(o))}return this}}class Ru{static triangulate(t,e,n=2){const o=e&&e.length,s=o?e[0]*n:t.length;let r=O0(t,0,s,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,h,d,u,c,f,g;if(o&&(r=Uu(t,e,r,n)),t.length>80*n){l=d=t[0],h=u=t[1];for(let x=n;x<s;x+=n)c=t[x],f=t[x+1],c<l&&(l=c),f<h&&(h=f),c>d&&(d=c),f>u&&(u=f);g=Math.max(d-l,u-h),g=g!==0?32767/g:0}return Ss(r,a,n,l,h,g,0),a}}function O0(i,t,e,n,o){let s,r;if(o===Xu(i,t,e,n)>0)for(s=t;s<e;s+=n)r=cl(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=cl(s,i[s],i[s+1],r);return r&&Sr(r,r.next)&&(bs(r),r=r.next),r}function bo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||Nn(e.prev,e,e.next)===0)){if(bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ss(i,t,e,n,o,s,r){if(!i)return;!r&&s&&Bu(i,n,o,s);let a=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,s?Iu(i,n,o,s):Pu(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),bs(i),i=h.next,a=h.next;continue}if(i=h,i===a){r?r===1?(i=Lu(bo(i),t,e),Ss(i,t,e,n,o,s,2)):r===2&&Du(i,t,e,n,o,s):Ss(bo(i),t,e,n,o,s,1);break}}}function Pu(i){const t=i.prev,e=i,n=i.next;if(Nn(t,e,n)>=0)return!1;const o=t.x,s=e.x,r=n.x,a=t.y,l=e.y,h=n.y,d=o<s?o<r?o:r:s<r?s:r,u=a<l?a<h?a:h:l<h?l:h,c=o>s?o>r?o:r:s>r?s:r,f=a>l?a>h?a:h:l>h?l:h;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=c&&g.y>=u&&g.y<=f&&Wo(o,a,s,l,r,h,g.x,g.y)&&Nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Iu(i,t,e,n){const o=i.prev,s=i,r=i.next;if(Nn(o,s,r)>=0)return!1;const a=o.x,l=s.x,h=r.x,d=o.y,u=s.y,c=r.y,f=a<l?a<h?a:h:l<h?l:h,g=d<u?d<c?d:c:u<c?u:c,x=a>l?a>h?a:h:l>h?l:h,p=d>u?d>c?d:c:u>c?u:c,m=ic(f,g,t,e,n),S=ic(x,p,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Wo(a,d,l,u,h,c,y.x,y.y)&&Nn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&Wo(a,d,l,u,h,c,v.x,v.y)&&Nn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==o&&y!==r&&Wo(a,d,l,u,h,c,y.x,y.y)&&Nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==o&&v!==r&&Wo(a,d,l,u,h,c,v.x,v.y)&&Nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lu(i,t,e){let n=i;do{const o=n.prev,s=n.next.next;!Sr(o,s)&&z0(o,n,n.next,s)&&ws(o,s)&&ws(s,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),bs(n),bs(n.next),n=i=s),n=n.next}while(n!==i);return bo(n)}function Du(i,t,e,n,o,s){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ku(r,a)){let l=B0(r,a);r=bo(r,r.next),l=bo(l,l.next),Ss(r,t,e,n,o,s,0),Ss(l,t,e,n,o,s,0);return}a=a.next}r=r.next}while(r!==i)}function Uu(i,t,e,n){const o=[];let s,r,a,l,h;for(s=0,r=t.length;s<r;s++)a=t[s]*n,l=s<r-1?t[s+1]*n:i.length,h=O0(i,a,l,n,!1),h===h.next&&(h.steiner=!0),o.push(Hu(h));for(o.sort(Fu),s=0;s<o.length;s++)e=Nu(o[s],e);return e}function Fu(i,t){return i.x-t.x}function Nu(i,t){const e=Ou(i,t);if(!e)return t;const n=B0(e,i);return bo(n,n.next),bo(e,e.next)}function Ou(i,t){let e=t,n=-1/0,o;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const c=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=s&&c>n&&(n=c,o=e.x<e.next.x?e:e.next,c===s))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,h=o.y;let d=1/0,u;e=o;do s>=e.x&&e.x>=l&&s!==e.x&&Wo(r<h?s:n,r,l,h,r<h?n:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),ws(e,i)&&(u<d||u===d&&(e.x>o.x||e.x===o.x&&zu(o,e)))&&(o=e,d=u)),e=e.next;while(e!==a);return o}function zu(i,t){return Nn(i.prev,i,t.prev)<0&&Nn(t.next,i,i.next)<0}function Bu(i,t,e,n){let o=i;do o.z===0&&(o.z=ic(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,Gu(o)}function Gu(i){let t,e,n,o,s,r,a,l,h=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(l=h;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,l--),s?s.nextZ=o:i=o,o.prevZ=s,s=o;e=n}s.nextZ=null,h*=2}while(r>1);return i}function ic(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wo(i,t,e,n,o,s,r,a){return(o-r)*(t-a)>=(i-r)*(s-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(o-r)*(n-a)}function ku(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vu(i,t)&&(ws(i,t)&&ws(t,i)&&Wu(i,t)&&(Nn(i.prev,i,t.prev)||Nn(i,t.prev,t))||Sr(i,t)&&Nn(i.prev,i,i.next)>0&&Nn(t.prev,t,t.next)>0)}function Nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sr(i,t){return i.x===t.x&&i.y===t.y}function z0(i,t,e,n){const o=er(Nn(i,t,e)),s=er(Nn(i,t,n)),r=er(Nn(e,n,i)),a=er(Nn(e,n,t));return!!(o!==s&&r!==a||o===0&&tr(i,e,t)||s===0&&tr(i,n,t)||r===0&&tr(e,i,n)||a===0&&tr(e,t,n))}function tr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function er(i){return i>0?1:i<0?-1:0}function Vu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&z0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return Nn(i.prev,i,i.next)<0?Nn(i,t,i.next)>=0&&Nn(i,i.prev,t)>=0:Nn(i,t,i.prev)<0||Nn(i,i.next,t)<0}function Wu(i,t){let e=i,n=!1;const o=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function B0(i,t){const e=new oc(i.i,i.x,i.y),n=new oc(t.i,t.x,t.y),o=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cl(i,t,e,n){const o=new oc(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xu(i,t,e,n){let o=0;for(let s=t,r=e-n;s<e;s+=n)o+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return o}class no{static area(t){const e=t.length;let n=0;for(let o=e-1,s=0;s<e;o=s++)n+=t[o].x*t[s].y-t[s].x*t[o].y;return n*.5}static isClockWise(t){return no.area(t)<0}static triangulateShape(t,e){const n=[],o=[],s=[];ll(t),dl(n,t);let r=t.length;e.forEach(ll);for(let l=0;l<e.length;l++)o.push(r),r+=e[l].length,dl(n,e[l]);const a=Ru.triangulate(n,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ll(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class zn extends un{constructor(t=new Mn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,o=[],s=[];for(let a=0,l=t.length;a<l;a++){const h=t[a];r(h)}this.setAttribute("position",new hn(o,3)),this.setAttribute("uv",new hn(s,2)),this.computeVertexNormals();function r(a){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Yu;let y,v=!1,A,T,E,C;m&&(y=m.getSpacedPoints(d),v=!0,c=!1,A=m.computeFrenetFrames(d,!1),T=new q,E=new q,C=new q),c||(p=0,f=0,g=0,x=0);const w=a.extractPoints(h);let _=w.shape;const b=w.holes;if(!no.isClockWise(_)){_=_.reverse();for(let xt=0,$=b.length;xt<$;xt++){const I=b[xt];no.isClockWise(I)&&(b[xt]=I.reverse())}}const F=no.triangulateShape(_,b),U=_;for(let xt=0,$=b.length;xt<$;xt++){const I=b[xt];_=_.concat(I)}function H(xt,$,I){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector($,I)}const V=_.length,O=F.length;function B(xt,$,I){let ft,dt,St;const At=xt.x-$.x,Nt=xt.y-$.y,Ft=I.x-xt.x,N=I.y-xt.y,R=At*At+Nt*Nt,nt=At*N-Nt*Ft;if(Math.abs(nt)>Number.EPSILON){const gt=Math.sqrt(R),yt=Math.sqrt(Ft*Ft+N*N),mt=$.x-Nt/gt,Xt=$.y+At/gt,Dt=I.x-N/yt,Wt=I.y+Ft/yt,ee=((Dt-mt)*N-(Wt-Xt)*Ft)/(At*N-Nt*Ft);ft=mt+At*ee-xt.x,dt=Xt+Nt*ee-xt.y;const Ct=ft*ft+dt*dt;if(Ct<=2)return new ce(ft,dt);St=Math.sqrt(Ct/2)}else{let gt=!1;At>Number.EPSILON?Ft>Number.EPSILON&&(gt=!0):At<-Number.EPSILON?Ft<-Number.EPSILON&&(gt=!0):Math.sign(Nt)===Math.sign(N)&&(gt=!0),gt?(ft=-Nt,dt=At,St=Math.sqrt(R)):(ft=At,dt=Nt,St=Math.sqrt(R/2))}return new ce(ft/St,dt/St)}const X=[];for(let xt=0,$=U.length,I=$-1,ft=xt+1;xt<$;xt++,I++,ft++)I===$&&(I=0),ft===$&&(ft=0),X[xt]=B(U[xt],U[I],U[ft]);const tt=[];let it,lt=X.concat();for(let xt=0,$=b.length;xt<$;xt++){const I=b[xt];it=[];for(let ft=0,dt=I.length,St=dt-1,At=ft+1;ft<dt;ft++,St++,At++)St===dt&&(St=0),At===dt&&(At=0),it[ft]=B(I[ft],I[St],I[At]);tt.push(it),lt=lt.concat(it)}for(let xt=0;xt<p;xt++){const $=xt/p,I=f*Math.cos($*Math.PI/2),ft=g*Math.sin($*Math.PI/2)+x;for(let dt=0,St=U.length;dt<St;dt++){const At=H(U[dt],X[dt],ft);ht(At.x,At.y,-I)}for(let dt=0,St=b.length;dt<St;dt++){const At=b[dt];it=tt[dt];for(let Nt=0,Ft=At.length;Nt<Ft;Nt++){const N=H(At[Nt],it[Nt],ft);ht(N.x,N.y,-I)}}}const J=g+x;for(let xt=0;xt<V;xt++){const $=c?H(_[xt],lt[xt],J):_[xt];v?(E.copy(A.normals[0]).multiplyScalar($.x),T.copy(A.binormals[0]).multiplyScalar($.y),C.copy(y[0]).add(E).add(T),ht(C.x,C.y,C.z)):ht($.x,$.y,0)}for(let xt=1;xt<=d;xt++)for(let $=0;$<V;$++){const I=c?H(_[$],lt[$],J):_[$];v?(E.copy(A.normals[xt]).multiplyScalar(I.x),T.copy(A.binormals[xt]).multiplyScalar(I.y),C.copy(y[xt]).add(E).add(T),ht(C.x,C.y,C.z)):ht(I.x,I.y,u/d*xt)}for(let xt=p-1;xt>=0;xt--){const $=xt/p,I=f*Math.cos($*Math.PI/2),ft=g*Math.sin($*Math.PI/2)+x;for(let dt=0,St=U.length;dt<St;dt++){const At=H(U[dt],X[dt],ft);ht(At.x,At.y,u+I)}for(let dt=0,St=b.length;dt<St;dt++){const At=b[dt];it=tt[dt];for(let Nt=0,Ft=At.length;Nt<Ft;Nt++){const N=H(At[Nt],it[Nt],ft);v?ht(N.x,N.y+y[d-1].y,y[d-1].x+I):ht(N.x,N.y,u+I)}}}k(),rt();function k(){const xt=o.length/3;if(c){let $=0,I=V*$;for(let ft=0;ft<O;ft++){const dt=F[ft];vt(dt[2]+I,dt[1]+I,dt[0]+I)}$=d+p*2,I=V*$;for(let ft=0;ft<O;ft++){const dt=F[ft];vt(dt[0]+I,dt[1]+I,dt[2]+I)}}else{for(let $=0;$<O;$++){const I=F[$];vt(I[2],I[1],I[0])}for(let $=0;$<O;$++){const I=F[$];vt(I[0]+V*d,I[1]+V*d,I[2]+V*d)}}n.addGroup(xt,o.length/3-xt,0)}function rt(){const xt=o.length/3;let $=0;K(U,$),$+=U.length;for(let I=0,ft=b.length;I<ft;I++){const dt=b[I];K(dt,$),$+=dt.length}n.addGroup(xt,o.length/3-xt,1)}function K(xt,$){let I=xt.length;for(;--I>=0;){const ft=I;let dt=I-1;dt<0&&(dt=xt.length-1);for(let St=0,At=d+p*2;St<At;St++){const Nt=V*St,Ft=V*(St+1),N=$+ft+Nt,R=$+dt+Nt,nt=$+dt+Ft,gt=$+ft+Ft;It(N,R,nt,gt)}}}function ht(xt,$,I){l.push(xt),l.push($),l.push(I)}function vt(xt,$,I){bt(xt),bt($),bt(I);const ft=o.length/3,dt=S.generateTopUV(n,o,ft-3,ft-2,ft-1);Rt(dt[0]),Rt(dt[1]),Rt(dt[2])}function It(xt,$,I,ft){bt(xt),bt($),bt(ft),bt($),bt(I),bt(ft);const dt=o.length/3,St=S.generateSideWallUV(n,o,dt-6,dt-3,dt-2,dt-1);Rt(St[0]),Rt(St[1]),Rt(St[3]),Rt(St[1]),Rt(St[2]),Rt(St[3])}function bt(xt){o.push(l[xt*3+0]),o.push(l[xt*3+1]),o.push(l[xt*3+2])}function Rt(xt){s.push(xt.x),s.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $u(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new nc[o.type]().fromJSON(o)),new zn(n,t.options)}}const Yu={generateTopUV:function(i,t,e,n,o){const s=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[o*3],d=t[o*3+1];return[new ce(s,r),new ce(a,l),new ce(h,d)]},generateSideWallUV:function(i,t,e,n,o,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],c=t[o*3],f=t[o*3+1],g=t[o*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-d)<Math.abs(r-h)?[new ce(r,1-l),new ce(h,1-u),new ce(c,1-g),new ce(x,1-m)]:[new ce(a,1-l),new ce(d,1-u),new ce(f,1-g),new ce(p,1-m)]}};function $u(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,o=i.length;n<o;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ji extends yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ji(t.radius,t.detail)}}class qn extends un{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),h=a+1,d=l+1,u=t/a,c=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const S=m*c-r;for(let y=0;y<h;y++){const v=y*u-s;g.push(v,-S,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const y=S+h*m,v=S+h*(m+1),A=S+1+h*(m+1),T=S+1+h*m;f.push(y,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class di extends un{constructor(t=new Mn([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],o=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new hn(o,3)),this.setAttribute("normal",new hn(s,3)),this.setAttribute("uv",new hn(r,2));function h(d){const u=o.length/3,c=d.extractPoints(e);let f=c.shape;const g=c.holes;no.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];no.isClockWise(S)===!0&&(g[p]=S.reverse())}const x=no.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];o.push(S.x,S.y,0),s.push(0,0,1),r.push(S.x,S.y)}for(let p=0,m=x.length;p<m;p++){const S=x[p],y=S[0]+u,v=S[1]+u,A=S[2]+u;n.push(y,v,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return qu(e,t)}static fromJSON(t,e){const n=[];for(let o=0,s=t.shapes.length;o<s;o++){const r=e[t.shapes[o]];n.push(r)}return new di(n,t.curveSegments)}}function qu(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const o=i[e];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t}class Vn extends un{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let h=0;const d=[],u=new q,c=new q,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const S=[],y=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(o+T*s)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(o+T*s)*Math.sin(r+y*a),g.push(u.x,u.y,u.z),c.copy(u).normalize(),x.push(c.x,c.y,c.z),p.push(T+v,1-y),S.push(h++)}d.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const y=d[m][S+1],v=d[m][S],A=d[m+1][S],T=d[m+1][S+1];(m!==0||r>0)&&f.push(y,v,T),(m!==n-1||l<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ci extends un{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],h=[],d=new q,u=new q,c=new q;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const x=g/o*s,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),c.subVectors(u,d).normalize(),l.push(c.x,c.y,c.z),h.push(g/o),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const x=(o+1)*f+g-1,p=(o+1)*(f-1)+g-1,m=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(x,p,S),r.push(p,m,S)}this.setIndex(r),this.setAttribute("position",new hn(a,3)),this.setAttribute("normal",new hn(l,3)),this.setAttribute("uv",new hn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mt extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=y0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zu extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ju extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ul={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ku{constructor(t,e,n){const o=this;let s=!1,r=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,a),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,c=h.length;u<c;u+=2){const f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const ju=new Ku;class Ec{constructor(t){this.manager=t!==void 0?t:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(o,s){n.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ec.DEFAULT_MATERIAL_NAME="__DEFAULT";class Qu extends Ec{constructor(t){super(t)}load(t,e,n,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=ul.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=ys("img");function l(){d(),ul.add(t,this),e&&e(this),s.manager.itemEnd(t)}function h(u){d(),o&&o(u),s.manager.itemError(t),s.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class th extends Ec{constructor(t){super(t)}load(t,e,n,o){const s=new Zn,r=new Qu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,o),s}}class Ac extends Bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rn(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class eh extends Ac{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jr=new wn,hl=new q,fl=new q;class G0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new wn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(hl),fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fl),e.updateMatrixWorld(),jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pl=new wn,gs=new q,Qr=new q;class nh extends G0{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new Tn(2,1,1,1),new Tn(0,1,1,1),new Tn(3,1,1,1),new Tn(1,1,1,1),new Tn(3,0,1,1),new Tn(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),Qr.copy(n.position),Qr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qr),n.updateMatrixWorld(),o.makeTranslation(-gs.x,-gs.y,-gs.z),pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl)}}class Ri extends Ac{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class H0 extends R0{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ih extends G0{constructor(){super(new H0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oh extends Ac{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sh extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const ml=new wn;class rh{constructor(t,e,n=0,o=1/0){this.ray=new xc(t,e),this.near=n,this.far=o,this.camera=null,this.layers=new _c,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ml.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ml),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let o=0,s=t.length;o<s;o++)sc(t[o],this,n,e);return n.sort(gl),n}}function gl(i,t){return i.distance-t.distance}function sc(i,t,e,n){let o=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(o=!1),o===!0&&n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)sc(s[r],t,e,!0)}}function xl(i,t,e,n){const o=ah(n);switch(e){case m0:return i*t;case x0:return i*t;case _0:return i*t*2;case hc:return i*t/o.components*o.byteLength;case fc:return i*t/o.components*o.byteLength;case v0:return i*t*2/o.components*o.byteLength;case pc:return i*t*2/o.components*o.byteLength;case g0:return i*t*3/o.components*o.byteLength;case Si:return i*t*4/o.components*o.byteLength;case mc:return i*t*4/o.components*o.byteLength;case cr:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hr:case Ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case M0:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ah(i){switch(i){case Hi:case h0:return{byteLength:1,components:1};case Ms:case f0:case Es:return{byteLength:2,components:1};case dc:case uc:return{byteLength:2,components:4};case So:case lc:case Ti:return{byteLength:4,components:1};case p0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function k0(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ch(i){const t=new WeakMap;function e(a,l){const h=a.array,d=a.usage,u=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,d),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){const d=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,d);else{u.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<u.length;f++){const g=u[c],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++c,u[c]=x)}u.length=c+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:o,remove:s,update:r}}var lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dh=`#ifdef USE_ALPHAHASH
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
#endif`,uh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ph=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mh=`#ifdef USE_AOMAP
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
#endif`,gh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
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
#endif`,_h=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sh=`#ifdef USE_IRIDESCENCE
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
#endif`,wh=`#ifdef USE_BUMPMAP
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
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lh=`#define PI 3.141592653589793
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
} // validated`,Dh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uh=`vec3 transformedNormal = objectNormal;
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
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Oh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jh=`#ifdef USE_GRADIENTMAP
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
}`,Kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,cf=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Np=`#define TOON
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
}`,Op=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,cn={alphahash_fragment:lh,alphahash_pars_fragment:dh,alphamap_fragment:uh,alphamap_pars_fragment:hh,alphatest_fragment:fh,alphatest_pars_fragment:ph,aomap_fragment:mh,aomap_pars_fragment:gh,batching_pars_vertex:xh,batching_vertex:_h,begin_vertex:vh,beginnormal_vertex:Mh,bsdfs:yh,iridescence_fragment:Sh,bumpmap_pars_fragment:wh,clipping_planes_fragment:bh,clipping_planes_pars_fragment:Th,clipping_planes_pars_vertex:Eh,clipping_planes_vertex:Ah,color_fragment:Ch,color_pars_fragment:Rh,color_pars_vertex:Ph,color_vertex:Ih,common:Lh,cube_uv_reflection_fragment:Dh,defaultnormal_vertex:Uh,displacementmap_pars_vertex:Fh,displacementmap_vertex:Nh,emissivemap_fragment:Oh,emissivemap_pars_fragment:zh,colorspace_fragment:Bh,colorspace_pars_fragment:Gh,envmap_fragment:Hh,envmap_common_pars_fragment:kh,envmap_pars_fragment:Vh,envmap_pars_vertex:Wh,envmap_physical_pars_fragment:ef,envmap_vertex:Xh,fog_vertex:Yh,fog_pars_vertex:$h,fog_fragment:qh,fog_pars_fragment:Zh,gradientmap_pars_fragment:Jh,lightmap_pars_fragment:Kh,lights_lambert_fragment:jh,lights_lambert_pars_fragment:Qh,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:of,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:cf,lights_fragment_begin:lf,lights_fragment_maps:df,lights_fragment_end:uf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:xf,map_particle_fragment:_f,map_particle_pars_fragment:vf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:yf,morphinstance_vertex:Sf,morphcolor_vertex:wf,morphnormal_vertex:bf,morphtarget_pars_vertex:Tf,morphtarget_vertex:Ef,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:Pf,normal_vertex:If,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Nf,opaque_fragment:Of,packing:zf,premultiplied_alpha_fragment:Bf,project_vertex:Gf,dithering_fragment:Hf,dithering_pars_fragment:kf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:Yf,shadowmap_vertex:$f,shadowmask_pars_fragment:qf,skinbase_vertex:Zf,skinning_pars_vertex:Jf,skinning_vertex:Kf,skinnormal_vertex:jf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:op,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:cp,background_vert:lp,background_frag:dp,backgroundCube_vert:up,backgroundCube_frag:hp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:xp,distanceRGBA_frag:_p,equirect_vert:vp,equirect_frag:Mp,linedashed_vert:yp,linedashed_frag:Sp,meshbasic_vert:wp,meshbasic_frag:bp,meshlambert_vert:Tp,meshlambert_frag:Ep,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Ip,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Up,meshtoon_vert:Fp,meshtoon_frag:Np,points_vert:Op,points_frag:zp,shadow_vert:Bp,shadow_frag:Gp,sprite_vert:Hp,sprite_frag:kp},ve={common:{diffuse:{value:new rn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new rn(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},wi={basic:{uniforms:jn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:cn.meshbasic_vert,fragmentShader:cn.meshbasic_frag},lambert:{uniforms:jn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new rn(0)}}]),vertexShader:cn.meshlambert_vert,fragmentShader:cn.meshlambert_frag},phong:{uniforms:jn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new rn(0)},specular:{value:new rn(1118481)},shininess:{value:30}}]),vertexShader:cn.meshphong_vert,fragmentShader:cn.meshphong_frag},standard:{uniforms:jn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new rn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:cn.meshphysical_vert,fragmentShader:cn.meshphysical_frag},toon:{uniforms:jn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new rn(0)}}]),vertexShader:cn.meshtoon_vert,fragmentShader:cn.meshtoon_frag},matcap:{uniforms:jn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:cn.meshmatcap_vert,fragmentShader:cn.meshmatcap_frag},points:{uniforms:jn([ve.points,ve.fog]),vertexShader:cn.points_vert,fragmentShader:cn.points_frag},dashed:{uniforms:jn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:cn.linedashed_vert,fragmentShader:cn.linedashed_frag},depth:{uniforms:jn([ve.common,ve.displacementmap]),vertexShader:cn.depth_vert,fragmentShader:cn.depth_frag},normal:{uniforms:jn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:cn.meshnormal_vert,fragmentShader:cn.meshnormal_frag},sprite:{uniforms:jn([ve.sprite,ve.fog]),vertexShader:cn.sprite_vert,fragmentShader:cn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:cn.background_vert,fragmentShader:cn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:cn.backgroundCube_vert,fragmentShader:cn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:cn.cube_vert,fragmentShader:cn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:cn.equirect_vert,fragmentShader:cn.equirect_frag},distanceRGBA:{uniforms:jn([ve.common,ve.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:cn.distanceRGBA_vert,fragmentShader:cn.distanceRGBA_frag},shadow:{uniforms:jn([ve.lights,ve.fog,{color:{value:new rn(0)},opacity:{value:1}}]),vertexShader:cn.shadow_vert,fragmentShader:cn.shadow_frag}};wi.physical={uniforms:jn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new rn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new rn(0)},specularColor:{value:new rn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:cn.meshphysical_vert,fragmentShader:cn.meshphysical_frag};const nr={r:0,b:0,g:0},lo=new Ai,Vp=new wn;function Wp(i,t,e,n,o,s,r){const a=new rn(0);let l=s===!0?0:1,h,d,u=null,c=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const A=g(y);A===null?m(a,l):A&&A.isColor&&(m(A,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Mr)?(d===void 0&&(d=new z(new _e(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:es(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),lo.copy(v.backgroundRotation),lo.x*=-1,lo.y*=-1,lo.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(lo)),d.material.toneMapped=xn.getTransfer(A.colorSpace)!==bn,(u!==A||c!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=A,c=A.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new z(new qn(2,2),new ki({name:"BackgroundMaterial",uniforms:es(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=xn.getTransfer(A.colorSpace)!==bn,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||c!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,c=A.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function m(y,v){y.getRGB(nr,C0(i)),n.buffers.color.setClear(nr.r,nr.g,nr.b,v,r)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:p,dispose:S}}function Xp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=c(null);let s=o,r=!1;function a(_,b,D,F,U){let H=!1;const V=u(F,D,b);s!==V&&(s=V,h(s.object)),H=f(_,F,D,U),H&&g(_,F,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,v(_,b,D,F),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,b,D){const F=D.wireframe===!0;let U=n[_.id];U===void 0&&(U={},n[_.id]=U);let H=U[b.id];H===void 0&&(H={},U[b.id]=H);let V=H[F];return V===void 0&&(V=c(l()),H[F]=V),V}function c(_){const b=[],D=[],F=[];for(let U=0;U<e;U++)b[U]=0,D[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function f(_,b,D,F){const U=s.attributes,H=b.attributes;let V=0;const O=D.getAttributes();for(const B in O)if(O[B].location>=0){const tt=U[B];let it=H[B];if(it===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(it=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(it=_.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;V++}return s.attributesNum!==V||s.index!==F}function g(_,b,D,F){const U={},H=b.attributes;let V=0;const O=D.getAttributes();for(const B in O)if(O[B].location>=0){let tt=H[B];tt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor));const it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),U[B]=it,V++}s.attributes=U,s.attributesNum=V,s.index=F}function x(){const _=s.newAttributes;for(let b=0,D=_.length;b<D;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const D=s.newAttributes,F=s.enabledAttributes,U=s.attributeDivisors;D[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),U[_]!==b&&(i.vertexAttribDivisor(_,b),U[_]=b)}function S(){const _=s.newAttributes,b=s.enabledAttributes;for(let D=0,F=b.length;D<F;D++)b[D]!==_[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function y(_,b,D,F,U,H,V){V===!0?i.vertexAttribIPointer(_,b,D,U,H):i.vertexAttribPointer(_,b,D,F,U,H)}function v(_,b,D,F){x();const U=F.attributes,H=D.getAttributes(),V=b.defaultAttributeValues;for(const O in H){const B=H[O];if(B.location>=0){let X=U[O];if(X===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){const tt=X.normalized,it=X.itemSize,lt=t.get(X);if(lt===void 0)continue;const J=lt.buffer,k=lt.type,rt=lt.bytesPerElement,K=k===i.INT||k===i.UNSIGNED_INT||X.gpuType===lc;if(X.isInterleavedBufferAttribute){const ht=X.data,vt=ht.stride,It=X.offset;if(ht.isInstancedInterleavedBuffer){for(let bt=0;bt<B.locationSize;bt++)m(B.location+bt,ht.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let bt=0;bt<B.locationSize;bt++)p(B.location+bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let bt=0;bt<B.locationSize;bt++)y(B.location+bt,it/B.locationSize,k,tt,vt*rt,(It+it/B.locationSize*bt)*rt,K)}else{if(X.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)m(B.location+ht,X.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ht=0;ht<B.locationSize;ht++)p(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ht=0;ht<B.locationSize;ht++)y(B.location+ht,it/B.locationSize,k,tt,it*rt,it/B.locationSize*ht*rt,K)}}else if(V!==void 0){const tt=V[O];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}S()}function A(){C();for(const _ in n){const b=n[_];for(const D in b){const F=b[D];for(const U in F)d(F[U].object),delete F[U];delete b[D]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const D in b){const F=b[D];for(const U in F)d(F[U].object),delete F[U];delete b[D]}delete n[_.id]}function E(_){for(const b in n){const D=n[b];if(D[_.id]===void 0)continue;const F=D[_.id];for(const U in F)d(F[U].object),delete F[U];delete D[_.id]}}function C(){w(),r=!0,s!==o&&(s=o,h(s.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function Yp(i,t,e){let n;function o(h){n=h}function s(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function r(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function a(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function l(h,d,u,c){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)r(h[g],d[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,d,0,c,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*c[x];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $p(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Si&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Hi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ti&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=l(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function qp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new mo,a=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const f=u.length!==0||c||n!==0||o;return o=c,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,c){e=d(u,c,0)},this.setState=function(u,c,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!o||g===null||g.length===0||s&&!p)s?d(null):h();else{const S=s?0:n,y=S*4;let v=m.clippingState||null;l.value=v,v=d(g,c,y,f);for(let A=0;A!==y;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,c,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,S=c.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)r.copy(u[y]).applyMatrix4(S,a),r.normal.toArray(p,v),p[v+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Zp(i){let t=new WeakMap;function e(r,a){return a===Ea?r.mapping=Jo:a===Aa&&(r.mapping=Ko),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ea||a===Aa)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new ru(l.height);return h.fromEquirectangularTexture(i,r),t.set(r,h),r.addEventListener("dispose",o),e(h.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Xo=4,_l=[.125,.215,.35,.446,.526,.582],vo=20,ta=new H0,vl=new rn;let ea=null,na=0,ia=0,oa=!1;const go=(1+Math.sqrt(5))/2,Bo=1/go,Ml=[new q(-go,Bo,0),new q(go,Bo,0),new q(-Bo,0,go),new q(Bo,0,go),new q(0,go,-Bo),new q(0,go,Bo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Jp=new q;class yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=Jp}=s;ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,o,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,na,ia),this._renderer.xr.enabled=oa,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jo||t.mapping===Ko?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Es,format:Si,colorSpace:ts,depthBuffer:!1},o=Sl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(s)),this._blurMaterial=jp(s,t,e)}return o}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,n,o,s){const l=new ci(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,f=u.toneMapping;u.getClearColor(vl),u.toneMapping=to,u.autoClear=!1;const g=new vc({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),x=new z(new _e,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(vl),p=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(l.up.set(0,h[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[S],s.y,s.z)):y===1?(l.up.set(0,0,h[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[S],s.z)):(l.up.set(0,h[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[S]));const v=this._cubeSize;ir(o,y*v,S>2?v:0,v,v),u.setRenderTarget(o),p&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=c,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===Jo||t.mapping===Ko;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new z(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ml[(o-s-1)%Ml.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new z(this._lodPlanes[o],h),c=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vo-1),x=s/g,p=isFinite(s)?1+Math.floor(d*x):vo;p>vo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vo}`);const m=[];let S=0;for(let E=0;E<vo;++E){const C=E/x,w=Math.exp(-C*C/2);m.push(w),E===0?S+=w:E<p&&(S+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;c.envMap.value=t.texture,c.samples.value=p,c.weights.value=m,c.latitudinal.value=r==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:y}=this;c.dTheta.value=g,c.mipInt.value=y-n;const v=this._sizeLods[o],A=3*v*(o>y-Xo?o-y+Xo:0),T=4*(this._cubeSize-v);ir(e,A,T,3*v,2*v),l.setRenderTarget(e),l.render(u,ta)}}function Kp(i){const t=[],e=[],n=[];let o=i;const s=i-Xo+1+_l.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-Xo?l=_l[r-i+Xo-1]:r===0&&(l=0),n.push(l);const h=1/(a-2),d=-h,u=1+h,c=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,p=2,m=1,S=new Float32Array(x*g*f),y=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let T=0;T<f;T++){const E=T%3*2/3-1,C=T>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(w,x*g*T),y.set(c,p*g*T);const _=[T,T,T,T,T,T];v.set(_,m*g*T)}const A=new un;A.setAttribute("position",new Ye(S,x)),A.setAttribute("uv",new Ye(y,p)),A.setAttribute("faceIndex",new Ye(v,m)),t.push(A),o>Xo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sl(i,t,e){const n=new wo(i,t,e);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function jp(i,t,e){const n=new Float32Array(vo),o=new q(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:vo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function wl(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function bl(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function Qp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===Ea||l===Aa,d=l===Jo||l===Ko;if(h||d){let u=t.get(a);const c=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new yl(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return h&&f&&f.height>0||d&&f&&o(f)?(e===null&&(e=new yl(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let l=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&l++;return l===h}function s(a){const l=a.target;l.removeEventListener("dispose",s);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function tm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function em(i,t,e,n){const o={},s=new WeakMap;function r(u){const c=u.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);c.removeEventListener("dispose",r),delete o[c.id];const f=s.get(c);f&&(t.remove(f),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(u,c){return o[c.id]===!0||(c.addEventListener("dispose",r),o[c.id]=!0,e.memory.geometries++),c}function l(u){const c=u.attributes;for(const f in c)t.update(c[f],i.ARRAY_BUFFER)}function h(u){const c=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let y=0,v=S.length;y<v;y+=3){const A=S[y+0],T=S[y+1],E=S[y+2];c.push(A,T,T,E,E,A)}}else if(g!==void 0){const S=g.array;x=g.version;for(let y=0,v=S.length/3-1;y<v;y+=3){const A=y+0,T=y+1,E=y+2;c.push(A,T,T,E,E,A)}}else return;const p=new(w0(c)?A0:E0)(c,1);p.version=x;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function d(u){const c=s.get(u);if(c){const f=u.index;f!==null&&c.version<f.version&&h(u)}else h(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function nm(i,t,e){let n;function o(c){n=c}let s,r;function a(c){s=c.type,r=c.bytesPerElement}function l(c,f){i.drawElements(n,f,s,c*r),e.update(f,n,1)}function h(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,c*r,g),e.update(f,n,g))}function d(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,c,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(c,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)h(c[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,c,0,x,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*x[S];e.update(m,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function im(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function om(i,t,e){const n=new WeakMap,o=new Tn;function s(r,a,l){const h=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let c=n.get(a);if(c===void 0||c.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;c!==void 0&&c.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let A=a.attributes.position.count*v,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*T*4*u),C=new b0(E,A,T,u);C.type=Ti,C.needsUpdate=!0;const w=v*4;for(let b=0;b<u;b++){const D=m[b],F=S[b],U=y[b],H=A*T*4*b;for(let V=0;V<D.count;V++){const O=V*w;g===!0&&(o.fromBufferAttribute(D,V),E[H+O+0]=o.x,E[H+O+1]=o.y,E[H+O+2]=o.z,E[H+O+3]=0),x===!0&&(o.fromBufferAttribute(F,V),E[H+O+4]=o.x,E[H+O+5]=o.y,E[H+O+6]=o.z,E[H+O+7]=0),p===!0&&(o.fromBufferAttribute(U,V),E[H+O+8]=o.x,E[H+O+9]=o.y,E[H+O+10]=o.z,E[H+O+11]=U.itemSize===4?o.w:1)}}c={count:u,texture:C,size:new ce(A,T)},n.set(a,c),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function sm(i,t,e,n){let o=new WeakMap;function s(l){const h=n.render.frame,d=l.geometry,u=t.get(l,d);if(o.get(u)!==h&&(t.update(u),o.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const c=l.skeleton;o.get(c)!==h&&(c.update(),o.set(c,h))}return u}function r(){o=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:r}}const V0=new Zn,Tl=new L0(1,1),W0=new b0,X0=new Vd,Y0=new P0,El=[],Al=[],Cl=new Float32Array(16),Rl=new Float32Array(9),Pl=new Float32Array(4);function as(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=El[o];if(s===void 0&&(s=new Float32Array(o),El[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function Wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wr(i,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2fv(this.addr,t),Xn(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;i.uniform3fv(this.addr,t),Xn(e,t)}}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4fv(this.addr,t),Xn(e,t)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Pl.set(n),i.uniformMatrix2fv(this.addr,!1,Pl),Xn(e,n)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Rl.set(n),i.uniformMatrix3fv(this.addr,!1,Rl),Xn(e,n)}}function hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,n))return;Cl.set(n),i.uniformMatrix4fv(this.addr,!1,Cl),Xn(e,n)}}function fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2iv(this.addr,t),Xn(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3iv(this.addr,t),Xn(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4iv(this.addr,t),Xn(e,t)}}function xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2uiv(this.addr,t),Xn(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3uiv(this.addr,t),Xn(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4uiv(this.addr,t),Xn(e,t)}}function ym(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(Tl.compareFunction=S0,s=Tl):s=V0,e.setTexture2D(t||s,o)}function Sm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||X0,o)}function wm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||Y0,o)}function bm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||W0,o)}function Tm(i){switch(i){case 5126:return rm;case 35664:return am;case 35665:return cm;case 35666:return lm;case 35674:return dm;case 35675:return um;case 35676:return hm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return xm;case 36294:return _m;case 36295:return vm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return bm}}function Em(i,t){i.uniform1fv(this.addr,t)}function Am(i,t){const e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function Cm(i,t){const e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function Rm(i,t){const e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function Pm(i,t){const e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Im(i,t){const e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lm(i,t){const e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dm(i,t){i.uniform1iv(this.addr,t)}function Um(i,t){i.uniform2iv(this.addr,t)}function Fm(i,t){i.uniform3iv(this.addr,t)}function Nm(i,t){i.uniform4iv(this.addr,t)}function Om(i,t){i.uniform1uiv(this.addr,t)}function zm(i,t){i.uniform2uiv(this.addr,t)}function Bm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){const n=this.cache,o=t.length,s=wr(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||V0,s[r])}function km(i,t,e){const n=this.cache,o=t.length,s=wr(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||X0,s[r])}function Vm(i,t,e){const n=this.cache,o=t.length,s=wr(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||Y0,s[r])}function Wm(i,t,e){const n=this.cache,o=t.length,s=wr(e,o);Wn(n,s)||(i.uniform1iv(this.addr,s),Xn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||W0,s[r])}function Xm(i){switch(i){case 5126:return Em;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Pm;case 35675:return Im;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Fm;case 35669:case 35673:return Nm;case 5125:return Om;case 36294:return zm;case 36295:return Bm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Il(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){const n=i.name,o=n.length;for(sa.lastIndex=0;;){const s=sa.exec(n),r=sa.lastIndex;let a=s[1];const l=s[2]==="]",h=s[3];if(l&&(a=a|0),h===void 0||h==="["&&r+2===o){Il(e,h===void 0?new Ym(a,i,t):new $m(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new qm(a),Il(e,u)),e=u}}}class pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Zm(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function Ll(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jm=37297;let Km=0;function jm(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Dl=new sn;function Qm(i){xn._getMatrix(Dl,xn.workingColorSpace,i);const t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(xn.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case bn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ul(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+jm(i.getShaderSource(t),r)}else return o}function t1(i,t){const e=Qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e1(i,t){let e;switch(t){case gd:e="Linear";break;case xd:e="Reinhard";break;case _d:e="Cineon";break;case d0:e="ACESFilmic";break;case Md:e="AgX";break;case yd:e="Neutral";break;case vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new q;function n1(){xn.getLuminanceCoefficients(or);const i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function o1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function xs(i){return i!==""}function Fl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(r1,c1)}const a1=new Map;function c1(i,t){let e=cn[t];if(e===void 0){const n=a1.get(t);if(n!==void 0)e=cn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}const l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ol(i){return i.replace(l1,d1)}function d1(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function zl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===a0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===c0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function h1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jo:case Ko:t="ENVMAP_TYPE_CUBE";break;case Mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ko:t="ENVMAP_MODE_REFRACTION";break}return t}function p1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case l0:t="ENVMAP_BLENDING_MULTIPLY";break;case pd:t="ENVMAP_BLENDING_MIX";break;case md:t="ENVMAP_BLENDING_ADD";break}return t}function m1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g1(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=u1(e),h=h1(e),d=f1(e),u=p1(e),c=m1(e),f=i1(e),g=o1(s),x=o.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),m.length>0&&(m+=`
`)):(p=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),m=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==to?"#define TONE_MAPPING":"",e.toneMapping!==to?cn.tonemapping_pars_fragment:"",e.toneMapping!==to?e1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",cn.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),r=rc(r),r=Fl(r,e),r=Nl(r,e),a=rc(a),a=Fl(a,e),a=Nl(a,e),r=Ol(r),a=Ol(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=S+p+r,v=S+m+a,A=Ll(o,o.VERTEX_SHADER,y),T=Ll(o,o.FRAGMENT_SHADER,v);o.attachShader(x,A),o.attachShader(x,T),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function E(b){if(i.debug.checkShaderErrors){const D=o.getProgramInfoLog(x).trim(),F=o.getShaderInfoLog(A).trim(),U=o.getShaderInfoLog(T).trim();let H=!0,V=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,x,A,T);else{const O=Ul(o,A,"vertex"),B=Ul(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+O+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||U==="")&&(V=!1);V&&(b.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:p},fragmentShader:{log:U,prefix:m}})}o.deleteShader(A),o.deleteShader(T),C=new pr(o,x),w=s1(o,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(x,Jm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let x1=0;class _1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v1(t),e.set(t,n)),n}}class v1{constructor(t){this.id=x1++,this.code=t,this.usedTimes=0}}function M1(i,t,e,n,o,s,r){const a=new _c,l=new _1,h=new Set,d=[],u=o.logarithmicDepthBuffer,c=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function p(w,_,b,D,F){const U=D.fog,H=F.geometry,V=w.isMeshStandardMaterial?D.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),B=O&&O.mapping===Mr?O.image.height:null,X=g[w.type];w.precision!==null&&(f=o.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=tt!==void 0?tt.length:0;let lt=0;H.morphAttributes.position!==void 0&&(lt=1),H.morphAttributes.normal!==void 0&&(lt=2),H.morphAttributes.color!==void 0&&(lt=3);let J,k,rt,K;if(X){const qt=wi[X];J=qt.vertexShader,k=qt.fragmentShader}else J=w.vertexShader,k=w.fragmentShader,l.update(w),rt=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);const ht=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),It=F.isInstancedMesh===!0,bt=F.isBatchedMesh===!0,Rt=!!w.map,xt=!!w.matcap,$=!!O,I=!!w.aoMap,ft=!!w.lightMap,dt=!!w.bumpMap,St=!!w.normalMap,At=!!w.displacementMap,Nt=!!w.emissiveMap,Ft=!!w.metalnessMap,N=!!w.roughnessMap,R=w.anisotropy>0,nt=w.clearcoat>0,gt=w.dispersion>0,yt=w.iridescence>0,mt=w.sheen>0,Xt=w.transmission>0,Dt=R&&!!w.anisotropyMap,Wt=nt&&!!w.clearcoatMap,ee=nt&&!!w.clearcoatNormalMap,Ct=nt&&!!w.clearcoatRoughnessMap,zt=yt&&!!w.iridescenceMap,Gt=yt&&!!w.iridescenceThicknessMap,le=mt&&!!w.sheenColorMap,Ht=mt&&!!w.sheenRoughnessMap,ut=!!w.specularMap,Ut=!!w.specularColorMap,Bt=!!w.specularIntensityMap,G=Xt&&!!w.transmissionMap,ct=Xt&&!!w.thicknessMap,Z=!!w.gradientMap,st=!!w.alphaMap,et=w.alphaTest>0,_t=!!w.alphaHash,Et=!!w.extensions;let te=to;w.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(te=i.toneMapping);const Yt={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:J,fragmentShader:k,defines:w.defines,customVertexShaderID:rt,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:bt,batchingColor:bt&&F._colorsTexture!==null,instancing:It,instancingColor:It&&F.instanceColor!==null,instancingMorph:It&&F.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ts,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:xt,envMap:$,envMapMode:$&&O.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:ft,bumpMap:dt,normalMap:St,displacementMap:c&&At,emissiveMap:Nt,normalMapObjectSpace:St&&w.normalMapType===Td,normalMapTangentSpace:St&&w.normalMapType===y0,metalnessMap:Ft,roughnessMap:N,anisotropy:R,anisotropyMap:Dt,clearcoat:nt,clearcoatMap:Wt,clearcoatNormalMap:ee,clearcoatRoughnessMap:Ct,dispersion:gt,iridescence:yt,iridescenceMap:zt,iridescenceThicknessMap:Gt,sheen:mt,sheenColorMap:le,sheenRoughnessMap:Ht,specularMap:ut,specularColorMap:Ut,specularIntensityMap:Bt,transmission:Xt,transmissionMap:G,thicknessMap:ct,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Yo&&w.alphaToCoverage===!1,alphaMap:st,alphaTest:et,alphaHash:_t,combine:w.combine,mapUv:Rt&&x(w.map.channel),aoMapUv:I&&x(w.aoMap.channel),lightMapUv:ft&&x(w.lightMap.channel),bumpMapUv:dt&&x(w.bumpMap.channel),normalMapUv:St&&x(w.normalMap.channel),displacementMapUv:At&&x(w.displacementMap.channel),emissiveMapUv:Nt&&x(w.emissiveMap.channel),metalnessMapUv:Ft&&x(w.metalnessMap.channel),roughnessMapUv:N&&x(w.roughnessMap.channel),anisotropyMapUv:Dt&&x(w.anisotropyMap.channel),clearcoatMapUv:Wt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(w.sheenRoughnessMap.channel),specularMapUv:ut&&x(w.specularMap.channel),specularColorMapUv:Ut&&x(w.specularColorMap.channel),specularIntensityMapUv:Bt&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:ct&&x(w.thicknessMap.channel),alphaMapUv:st&&x(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(St||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Rt||st),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&xn.getTransfer(w.map.colorSpace)===bn,decodeVideoTextureEmissive:Nt&&w.emissiveMap.isVideoTexture===!0&&xn.getTransfer(w.emissiveMap.colorSpace)===bn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yn,flipSided:w.side===Qn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Yt.vertexUv1s=h.has(1),Yt.vertexUv2s=h.has(2),Yt.vertexUv3s=h.has(3),h.clear(),Yt}function m(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const b in w.defines)_.push(b),_.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(S(_,w),y(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function S(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const _=g[w.type];let b;if(_){const D=wi[_];b=nu.clone(D.uniforms)}else b=w.uniforms;return b}function A(w,_){let b;for(let D=0,F=d.length;D<F;D++){const U=d[D];if(U.cacheKey===_){b=U,++b.usedTimes;break}}return b===void 0&&(b=new g1(i,_,w,s),d.push(b)),b}function T(w){if(--w.usedTimes===0){const _=d.indexOf(w);d[_]=d[d.length-1],d.pop(),w.destroy()}}function E(w){l.remove(w)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:d,dispose:C}}function y1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function S1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,c,f,g,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:c,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=c,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,c,f,g,x,p){const m=r(u,c,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?o.push(m):e.push(m)}function l(u,c,f,g,x,p){const m=r(u,c,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?o.unshift(m):e.unshift(m)}function h(u,c){e.length>1&&e.sort(u||S1),n.length>1&&n.sort(c||Bl),o.length>1&&o.sort(c||Bl)}function d(){for(let u=t,c=i.length;u<c;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:d,sort:h}}function w1(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new Gl,i.set(n,[r])):o>=s.length?(r=new Gl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function b1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new rn};break;case"SpotLight":e={position:new q,direction:new q,color:new rn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new rn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new rn,groundColor:new rn};break;case"RectAreaLight":e={color:new rn,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function T1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let E1=0;function A1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){const t=new b1,e=T1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new q);const o=new q,s=new wn,r=new wn;function a(h){let d=0,u=0,c=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,S=0,y=0,v=0,A=0,T=0,E=0;h.sort(A1);for(let w=0,_=h.length;w<_;w++){const b=h[w],D=b.color,F=b.intensity,U=b.distance,H=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=D.r*F,u+=D.g*F,c+=D.b*F;else if(b.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(b.sh.coefficients[V],F);E++}else if(b.isDirectionalLight){const V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,B=e.get(b);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=b.shadow.matrix,S++}n.directional[f]=V,f++}else if(b.isSpotLight){const V=t.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(D).multiplyScalar(F),V.distance=U,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,n.spot[x]=V;const O=b.shadow;if(b.map&&(n.spotLightMap[A]=b.map,A++,O.updateMatrices(b),b.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,b.castShadow){const B=e.get(b);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=H,v++}x++}else if(b.isRectAreaLight){const V=t.get(b);V.color.copy(D).multiplyScalar(F),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=V,p++}else if(b.isPointLight){const V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){const O=b.shadow,B=e.get(b);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=b.shadow.matrix,y++}n.point[g]=V,g++}else if(b.isHemisphereLight){const V=t.get(b);V.skyColor.copy(b.color).multiplyScalar(F),V.groundColor.copy(b.groundColor).multiplyScalar(F),n.hemi[m]=V,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=c;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==A||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=A,C.numLightProbes=E,n.version=E1++)}function l(h,d){let u=0,c=0,f=0,g=0,x=0;const p=d.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){const y=h[m];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(p),u++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),r.identity(),s.copy(y.matrixWorld),s.premultiply(p),r.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const v=n.point[c];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),c++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Hl(i){const t=new C1(i),e=[],n=[];function o(d){h.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function R1(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new Hl(i),t.set(o,[a])):s>=r.length?(a=new Hl(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;function L1(i,t,e){let n=new yc;const o=new ce,s=new ce,r=new Tn,a=new Zu({depthPacking:bd}),l=new Ju,h={},d=e.maxTextureSize,u={[io]:Qn,[Qn]:io,[yn]:yn},c=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:P1,fragmentShader:I1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new un;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new z(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a0;let m=this.type;this.render=function(T,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Qi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==Oi&&this.type===Oi,U=m===Oi&&this.type!==Oi;for(let H=0,V=T.length;H<V;H++){const O=T[H],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const X=B.getFrameExtents();if(o.multiply(X),s.copy(B.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/X.x),o.x=s.x*X.x,B.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/X.y),o.y=s.y*X.y,B.mapSize.y=s.y)),B.map===null||F===!0||U===!0){const it=this.type!==Oi?{minFilter:li,magFilter:li}:{};B.map!==null&&B.map.dispose(),B.map=new wo(o.x,o.y,it),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const tt=B.getViewportCount();for(let it=0;it<tt;it++){const lt=B.getViewport(it);r.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),D.viewport(r),B.updateMatrices(O,it),n=B.getFrustum(),v(E,C,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Oi&&S(B,C),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,_,b)};function S(T,E){const C=t.update(x);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wo(o.x,o.y)),c.uniforms.shadow_pass.value=T.map.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,C,c,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,C,f,x,null)}function y(T,E,C,w){let _=null;const b=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)_=b;else if(_=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=_.uuid,F=E.uuid;let U=h[D];U===void 0&&(U={},h[D]=U);let H=U[F];H===void 0&&(H=_.clone(),U[F]=H,E.addEventListener("dispose",A)),_=H}if(_.visible=E.visible,_.wireframe=E.wireframe,w===Oi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=C}return _}function v(T,E,C,w,_){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Oi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const F=t.update(T),U=T.material;if(Array.isArray(U)){const H=F.groups;for(let V=0,O=H.length;V<O;V++){const B=H[V],X=U[B.materialIndex];if(X&&X.visible){const tt=y(T,X,w,_);T.onBeforeShadow(i,T,E,C,F,tt,B),i.renderBufferDirect(C,null,F,tt,T,B),T.onAfterShadow(i,T,E,C,F,tt,B)}}}else if(U.visible){const H=y(T,U,w,_);T.onBeforeShadow(i,T,E,C,F,H,null),i.renderBufferDirect(C,null,F,H,T,null),T.onAfterShadow(i,T,E,C,F,H,null)}}const D=T.children;for(let F=0,U=D.length;F<U;F++)v(D[F],E,C,w,_)}function A(T){T.target.removeEventListener("dispose",A);for(const C in h){const w=h[C],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}const D1={[va]:Ma,[ya]:ba,[Sa]:Ta,[Zo]:wa,[Ma]:va,[ba]:ya,[Ta]:Sa,[wa]:Zo};function U1(i,t){function e(){let G=!1;const ct=new Tn;let Z=null;const st=new Tn(0,0,0,0);return{setMask:function(et){Z!==et&&!G&&(i.colorMask(et,et,et,et),Z=et)},setLocked:function(et){G=et},setClear:function(et,_t,Et,te,Yt){Yt===!0&&(et*=te,_t*=te,Et*=te),ct.set(et,_t,Et,te),st.equals(ct)===!1&&(i.clearColor(et,_t,Et,te),st.copy(ct))},reset:function(){G=!1,Z=null,st.set(-1,0,0,0)}}}function n(){let G=!1,ct=!1,Z=null,st=null,et=null;return{setReversed:function(_t){if(ct!==_t){const Et=t.get("EXT_clip_control");ct?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);const te=et;et=null,this.setClear(te)}ct=_t},getReversed:function(){return ct},setTest:function(_t){_t?ht(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!G&&(i.depthMask(_t),Z=_t)},setFunc:function(_t){if(ct&&(_t=D1[_t]),st!==_t){switch(_t){case va:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case Zo:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=_t}},setLocked:function(_t){G=_t},setClear:function(_t){et!==_t&&(ct&&(_t=1-_t),i.clearDepth(_t),et=_t)},reset:function(){G=!1,Z=null,st=null,et=null,ct=!1}}}function o(){let G=!1,ct=null,Z=null,st=null,et=null,_t=null,Et=null,te=null,Yt=null;return{setTest:function(qt){G||(qt?ht(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(qt){ct!==qt&&!G&&(i.stencilMask(qt),ct=qt)},setFunc:function(qt,fe,Jt){(Z!==qt||st!==fe||et!==Jt)&&(i.stencilFunc(qt,fe,Jt),Z=qt,st=fe,et=Jt)},setOp:function(qt,fe,Jt){(_t!==qt||Et!==fe||te!==Jt)&&(i.stencilOp(qt,fe,Jt),_t=qt,Et=fe,te=Jt)},setLocked:function(qt){G=qt},setClear:function(qt){Yt!==qt&&(i.clearStencil(qt),Yt=qt)},reset:function(){G=!1,ct=null,Z=null,st=null,et=null,_t=null,Et=null,te=null,Yt=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,h=new WeakMap;let d={},u={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,y=null,v=null,A=null,T=null,E=new rn(0,0,0),C=0,w=!1,_=null,b=null,D=null,F=null,U=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,O=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=O>=2);let X=null,tt={};const it=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),J=new Tn().fromArray(it),k=new Tn().fromArray(lt);function rt(G,ct,Z,st){const et=new Uint8Array(4),_t=i.createTexture();i.bindTexture(G,_t),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<Z;Et++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(ct+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return _t}const K={};K[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),r.setFunc(Zo),dt(!1),St(Pc),ht(i.CULL_FACE),I(Qi);function ht(G){d[G]!==!0&&(i.enable(G),d[G]=!0)}function vt(G){d[G]!==!1&&(i.disable(G),d[G]=!1)}function It(G,ct){return u[G]!==ct?(i.bindFramebuffer(G,ct),u[G]=ct,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function bt(G,ct){let Z=f,st=!1;if(G){Z=c.get(ct),Z===void 0&&(Z=[],c.set(ct,Z));const et=G.textures;if(Z.length!==et.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Et=et.length;_t<Et;_t++)Z[_t]=i.COLOR_ATTACHMENT0+_t;Z.length=et.length,st=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,st=!0);st&&i.drawBuffers(Z)}function Rt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const xt={[xo]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[j0]:i.FUNC_REVERSE_SUBTRACT};xt[Q0]=i.MIN,xt[td]=i.MAX;const $={[ed]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[dd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(G,ct,Z,st,et,_t,Et,te,Yt,qt){if(G===Qi){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),G!==J0){if(G!==p||qt!==w){if((m!==xo||v!==xo)&&(i.blendEquation(i.FUNC_ADD),m=xo,v=xo),qt)switch(G){case Yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ic:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ic:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,y=null,A=null,T=null,E.set(0,0,0),C=0,p=G,w=qt}return}et=et||ct,_t=_t||Z,Et=Et||st,(ct!==m||et!==v)&&(i.blendEquationSeparate(xt[ct],xt[et]),m=ct,v=et),(Z!==S||st!==y||_t!==A||Et!==T)&&(i.blendFuncSeparate($[Z],$[st],$[_t],$[Et]),S=Z,y=st,A=_t,T=Et),(te.equals(E)===!1||Yt!==C)&&(i.blendColor(te.r,te.g,te.b,Yt),E.copy(te),C=Yt),p=G,w=!1}function ft(G,ct){G.side===yn?vt(i.CULL_FACE):ht(i.CULL_FACE);let Z=G.side===Qn;ct&&(Z=!Z),dt(Z),G.blending===Yo&&G.transparent===!1?I(Qi):I(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);const st=G.stencilWrite;a.setTest(st),st&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Nt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(G){_!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),_=G)}function St(G){G!==q0?(ht(i.CULL_FACE),G!==b&&(G===Pc?i.cullFace(i.BACK):G===Z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),b=G}function At(G){G!==D&&(V&&i.lineWidth(G),D=G)}function Nt(G,ct,Z){G?(ht(i.POLYGON_OFFSET_FILL),(F!==ct||U!==Z)&&(i.polygonOffset(ct,Z),F=ct,U=Z)):vt(i.POLYGON_OFFSET_FILL)}function Ft(G){G?ht(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function N(G){G===void 0&&(G=i.TEXTURE0+H-1),X!==G&&(i.activeTexture(G),X=G)}function R(G,ct,Z){Z===void 0&&(X===null?Z=i.TEXTURE0+H-1:Z=X);let st=tt[Z];st===void 0&&(st={type:void 0,texture:void 0},tt[Z]=st),(st.type!==G||st.texture!==ct)&&(X!==Z&&(i.activeTexture(Z),X=Z),i.bindTexture(G,ct||K[G]),st.type=G,st.texture=ct)}function nt(){const G=tt[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ct(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(G){J.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),J.copy(G))}function Ht(G){k.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),k.copy(G))}function ut(G,ct){let Z=h.get(ct);Z===void 0&&(Z=new WeakMap,h.set(ct,Z));let st=Z.get(G);st===void 0&&(st=i.getUniformBlockIndex(ct,G.name),Z.set(G,st))}function Ut(G,ct){const st=h.get(ct).get(G);l.get(ct)!==st&&(i.uniformBlockBinding(ct,st,G.__bindingPointIndex),l.set(ct,st))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},X=null,tt={},u={},c=new WeakMap,f=[],g=null,x=!1,p=null,m=null,S=null,y=null,v=null,A=null,T=null,E=new rn(0,0,0),C=0,w=!1,_=null,b=null,D=null,F=null,U=null,J.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ht,disable:vt,bindFramebuffer:It,drawBuffers:bt,useProgram:Rt,setBlending:I,setMaterial:ft,setFlipSided:dt,setCullFace:St,setLineWidth:At,setPolygonOffset:Nt,setScissorTest:Ft,activeTexture:N,bindTexture:R,unbindTexture:nt,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:zt,texImage3D:Gt,updateUBOMapping:ut,uniformBlockBinding:Ut,texStorage2D:ee,texStorage3D:Ct,texSubImage2D:mt,texSubImage3D:Xt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Wt,scissor:le,viewport:Ht,reset:Bt}}function F1(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ce,d=new WeakMap;let u;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return f?new OffscreenCanvas(N,R):ys("canvas")}function x(N,R,nt){let gt=1;const yt=Ft(N);if((yt.width>nt||yt.height>nt)&&(gt=nt/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const mt=Math.floor(gt*yt.width),Xt=Math.floor(gt*yt.height);u===void 0&&(u=g(mt,Xt));const Dt=R?g(mt,Xt):u;return Dt.width=mt,Dt.height=Xt,Dt.getContext("2d").drawImage(N,0,0,mt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+Xt+")."),Dt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function p(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,R,nt,gt,yt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let mt=R;if(R===i.RED&&(nt===i.FLOAT&&(mt=i.R32F),nt===i.HALF_FLOAT&&(mt=i.R16F),nt===i.UNSIGNED_BYTE&&(mt=i.R8)),R===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.R8UI),nt===i.UNSIGNED_SHORT&&(mt=i.R16UI),nt===i.UNSIGNED_INT&&(mt=i.R32UI),nt===i.BYTE&&(mt=i.R8I),nt===i.SHORT&&(mt=i.R16I),nt===i.INT&&(mt=i.R32I)),R===i.RG&&(nt===i.FLOAT&&(mt=i.RG32F),nt===i.HALF_FLOAT&&(mt=i.RG16F),nt===i.UNSIGNED_BYTE&&(mt=i.RG8)),R===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RG16UI),nt===i.UNSIGNED_INT&&(mt=i.RG32UI),nt===i.BYTE&&(mt=i.RG8I),nt===i.SHORT&&(mt=i.RG16I),nt===i.INT&&(mt=i.RG32I)),R===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),nt===i.UNSIGNED_INT&&(mt=i.RGB32UI),nt===i.BYTE&&(mt=i.RGB8I),nt===i.SHORT&&(mt=i.RGB16I),nt===i.INT&&(mt=i.RGB32I)),R===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(mt=i.RGBA32UI),nt===i.BYTE&&(mt=i.RGBA8I),nt===i.SHORT&&(mt=i.RGBA16I),nt===i.INT&&(mt=i.RGBA32I)),R===i.RGB&&nt===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),R===i.RGBA){const Xt=yt?mr:xn.getTransfer(gt);nt===i.FLOAT&&(mt=i.RGBA32F),nt===i.HALF_FLOAT&&(mt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(mt=Xt===bn?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(N,R){let nt;return N?R===null||R===So||R===jo?nt=i.DEPTH24_STENCIL8:R===Ti?nt=i.DEPTH32F_STENCIL8:R===Ms&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===So||R===jo?nt=i.DEPTH_COMPONENT24:R===Ti?nt=i.DEPTH_COMPONENT32F:R===Ms&&(nt=i.DEPTH_COMPONENT16),nt}function A(N,R){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==li&&N.minFilter!==bi?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function T(N){const R=N.target;R.removeEventListener("dispose",T),C(R),R.isVideoTexture&&d.delete(R)}function E(N){const R=N.target;R.removeEventListener("dispose",E),_(R)}function C(N){const R=n.get(N);if(R.__webglInit===void 0)return;const nt=N.source,gt=c.get(nt);if(gt){const yt=gt[R.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&w(N),Object.keys(gt).length===0&&c.delete(nt)}n.remove(N)}function w(N){const R=n.get(N);i.deleteTexture(R.__webglTexture);const nt=N.source,gt=c.get(nt);delete gt[R.__cacheKey],r.memory.textures--}function _(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(R.__webglFramebuffer[gt]))for(let yt=0;yt<R.__webglFramebuffer[gt].length;yt++)i.deleteFramebuffer(R.__webglFramebuffer[gt][yt]);else i.deleteFramebuffer(R.__webglFramebuffer[gt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[gt])}else{if(Array.isArray(R.__webglFramebuffer))for(let gt=0;gt<R.__webglFramebuffer.length;gt++)i.deleteFramebuffer(R.__webglFramebuffer[gt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let gt=0;gt<R.__webglColorRenderbuffer.length;gt++)R.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[gt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const nt=N.textures;for(let gt=0,yt=nt.length;gt<yt;gt++){const mt=n.get(nt[gt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),r.memory.textures--),n.remove(nt[gt])}n.remove(N)}let b=0;function D(){b=0}function F(){const N=b;return N>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),b+=1,N}function U(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function H(N,R){const nt=n.get(N);if(N.isVideoTexture&&At(N),N.isRenderTargetTexture===!1&&N.version>0&&nt.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(nt,N,R);return}}e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+R)}function V(N,R){const nt=n.get(N);if(N.version>0&&nt.__version!==N.version){k(nt,N,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+R)}function O(N,R){const nt=n.get(N);if(N.version>0&&nt.__version!==N.version){k(nt,N,R);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+R)}function B(N,R){const nt=n.get(N);if(N.version>0&&nt.__version!==N.version){rt(nt,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+R)}const X={[Gi]:i.REPEAT,[Mo]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},tt={[li]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[Rs]:i.NEAREST_MIPMAP_LINEAR,[bi]:i.LINEAR,[br]:i.LINEAR_MIPMAP_NEAREST,[yo]:i.LINEAR_MIPMAP_LINEAR},it={[Ed]:i.NEVER,[Ld]:i.ALWAYS,[Ad]:i.LESS,[S0]:i.LEQUAL,[Cd]:i.EQUAL,[Id]:i.GEQUAL,[Rd]:i.GREATER,[Pd]:i.NOTEQUAL};function lt(N,R){if(R.type===Ti&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===bi||R.magFilter===br||R.magFilter===Rs||R.magFilter===yo||R.minFilter===bi||R.minFilter===br||R.minFilter===Rs||R.minFilter===yo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,X[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,X[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,X[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,tt[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,tt[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,it[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===li||R.minFilter!==Rs&&R.minFilter!==yo||R.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function J(N,R){let nt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",T));const gt=R.source;let yt=c.get(gt);yt===void 0&&(yt={},c.set(gt,yt));const mt=U(R);if(mt!==N.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,nt=!0),yt[mt].usedTimes++;const Xt=yt[N.__cacheKey];Xt!==void 0&&(yt[N.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(R)),N.__cacheKey=mt,N.__webglTexture=yt[mt].texture}return nt}function k(N,R,nt){let gt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(gt=i.TEXTURE_3D);const yt=J(N,R),mt=R.source;e.bindTexture(gt,N.__webglTexture,i.TEXTURE0+nt);const Xt=n.get(mt);if(mt.version!==Xt.__version||yt===!0){e.activeTexture(i.TEXTURE0+nt);const Dt=xn.getPrimaries(xn.workingColorSpace),Wt=R.colorSpace===Ki?null:xn.getPrimaries(R.colorSpace),ee=R.colorSpace===Ki||Dt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Ct=x(R.image,!1,o.maxTextureSize);Ct=Nt(R,Ct);const zt=s.convert(R.format,R.colorSpace),Gt=s.convert(R.type);let le=y(R.internalFormat,zt,Gt,R.colorSpace,R.isVideoTexture);lt(gt,R);let Ht;const ut=R.mipmaps,Ut=R.isVideoTexture!==!0,Bt=Xt.__version===void 0||yt===!0,G=mt.dataReady,ct=A(R,Ct);if(R.isDepthTexture)le=v(R.format===Qo,R.type),Bt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,le,Ct.width,Ct.height):e.texImage2D(i.TEXTURE_2D,0,le,Ct.width,Ct.height,0,zt,Gt,null));else if(R.isDataTexture)if(ut.length>0){Ut&&Bt&&e.texStorage2D(i.TEXTURE_2D,ct,le,ut[0].width,ut[0].height);for(let Z=0,st=ut.length;Z<st;Z++)Ht=ut[Z],Ut?G&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ht.width,Ht.height,zt,Gt,Ht.data):e.texImage2D(i.TEXTURE_2D,Z,le,Ht.width,Ht.height,0,zt,Gt,Ht.data);R.generateMipmaps=!1}else Ut?(Bt&&e.texStorage2D(i.TEXTURE_2D,ct,le,Ct.width,Ct.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct.width,Ct.height,zt,Gt,Ct.data)):e.texImage2D(i.TEXTURE_2D,0,le,Ct.width,Ct.height,0,zt,Gt,Ct.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ut&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,le,ut[0].width,ut[0].height,Ct.depth);for(let Z=0,st=ut.length;Z<st;Z++)if(Ht=ut[Z],R.format!==Si)if(zt!==null)if(Ut){if(G)if(R.layerUpdates.size>0){const et=xl(Ht.width,Ht.height,R.format,R.type);for(const _t of R.layerUpdates){const Et=Ht.data.subarray(_t*et/Ht.data.BYTES_PER_ELEMENT,(_t+1)*et/Ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,_t,Ht.width,Ht.height,1,zt,Et)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ht.width,Ht.height,Ct.depth,zt,Ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,le,Ht.width,Ht.height,Ct.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ht.width,Ht.height,Ct.depth,zt,Gt,Ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,le,Ht.width,Ht.height,Ct.depth,0,zt,Gt,Ht.data)}else{Ut&&Bt&&e.texStorage2D(i.TEXTURE_2D,ct,le,ut[0].width,ut[0].height);for(let Z=0,st=ut.length;Z<st;Z++)Ht=ut[Z],R.format!==Si?zt!==null?Ut?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ht.width,Ht.height,zt,Ht.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,le,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?G&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ht.width,Ht.height,zt,Gt,Ht.data):e.texImage2D(i.TEXTURE_2D,Z,le,Ht.width,Ht.height,0,zt,Gt,Ht.data)}else if(R.isDataArrayTexture)if(Ut){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,le,Ct.width,Ct.height,Ct.depth),G)if(R.layerUpdates.size>0){const Z=xl(Ct.width,Ct.height,R.format,R.type);for(const st of R.layerUpdates){const et=Ct.data.subarray(st*Z/Ct.data.BYTES_PER_ELEMENT,(st+1)*Z/Ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,Ct.width,Ct.height,1,zt,Gt,et)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,zt,Gt,Ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,le,Ct.width,Ct.height,Ct.depth,0,zt,Gt,Ct.data);else if(R.isData3DTexture)Ut?(Bt&&e.texStorage3D(i.TEXTURE_3D,ct,le,Ct.width,Ct.height,Ct.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,zt,Gt,Ct.data)):e.texImage3D(i.TEXTURE_3D,0,le,Ct.width,Ct.height,Ct.depth,0,zt,Gt,Ct.data);else if(R.isFramebufferTexture){if(Bt)if(Ut)e.texStorage2D(i.TEXTURE_2D,ct,le,Ct.width,Ct.height);else{let Z=Ct.width,st=Ct.height;for(let et=0;et<ct;et++)e.texImage2D(i.TEXTURE_2D,et,le,Z,st,0,zt,Gt,null),Z>>=1,st>>=1}}else if(ut.length>0){if(Ut&&Bt){const Z=Ft(ut[0]);e.texStorage2D(i.TEXTURE_2D,ct,le,Z.width,Z.height)}for(let Z=0,st=ut.length;Z<st;Z++)Ht=ut[Z],Ut?G&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,zt,Gt,Ht):e.texImage2D(i.TEXTURE_2D,Z,le,zt,Gt,Ht);R.generateMipmaps=!1}else if(Ut){if(Bt){const Z=Ft(Ct);e.texStorage2D(i.TEXTURE_2D,ct,le,Z.width,Z.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Gt,Ct)}else e.texImage2D(i.TEXTURE_2D,0,le,zt,Gt,Ct);p(R)&&m(gt),Xt.__version=mt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function rt(N,R,nt){if(R.image.length!==6)return;const gt=J(N,R),yt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+nt);const mt=n.get(yt);if(yt.version!==mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+nt);const Xt=xn.getPrimaries(xn.workingColorSpace),Dt=R.colorSpace===Ki?null:xn.getPrimaries(R.colorSpace),Wt=R.colorSpace===Ki||Xt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const ee=R.isCompressedTexture||R.image[0].isCompressedTexture,Ct=R.image[0]&&R.image[0].isDataTexture,zt=[];for(let st=0;st<6;st++)!ee&&!Ct?zt[st]=x(R.image[st],!0,o.maxCubemapSize):zt[st]=Ct?R.image[st].image:R.image[st],zt[st]=Nt(R,zt[st]);const Gt=zt[0],le=s.convert(R.format,R.colorSpace),Ht=s.convert(R.type),ut=y(R.internalFormat,le,Ht,R.colorSpace),Ut=R.isVideoTexture!==!0,Bt=mt.__version===void 0||gt===!0,G=yt.dataReady;let ct=A(R,Gt);lt(i.TEXTURE_CUBE_MAP,R);let Z;if(ee){Ut&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ut,Gt.width,Gt.height);for(let st=0;st<6;st++){Z=zt[st].mipmaps;for(let et=0;et<Z.length;et++){const _t=Z[et];R.format!==Si?le!==null?Ut?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et,0,0,_t.width,_t.height,le,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et,ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et,0,0,_t.width,_t.height,le,Ht,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et,ut,_t.width,_t.height,0,le,Ht,_t.data)}}}else{if(Z=R.mipmaps,Ut&&Bt){Z.length>0&&ct++;const st=Ft(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ut,st.width,st.height)}for(let st=0;st<6;st++)if(Ct){Ut?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,zt[st].width,zt[st].height,le,Ht,zt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ut,zt[st].width,zt[st].height,0,le,Ht,zt[st].data);for(let et=0;et<Z.length;et++){const Et=Z[et].image[st].image;Ut?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et+1,0,0,Et.width,Et.height,le,Ht,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et+1,ut,Et.width,Et.height,0,le,Ht,Et.data)}}else{Ut?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,le,Ht,zt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ut,le,Ht,zt[st]);for(let et=0;et<Z.length;et++){const _t=Z[et];Ut?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et+1,0,0,le,Ht,_t.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,et+1,ut,le,Ht,_t.image[st])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),mt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function K(N,R,nt,gt,yt,mt){const Xt=s.convert(nt.format,nt.colorSpace),Dt=s.convert(nt.type),Wt=y(nt.internalFormat,Xt,Dt,nt.colorSpace),ee=n.get(R),Ct=n.get(nt);if(Ct.__renderTarget=R,!ee.__hasExternalTextures){const zt=Math.max(1,R.width>>mt),Gt=Math.max(1,R.height>>mt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,mt,Wt,zt,Gt,R.depth,0,Xt,Dt,null):e.texImage2D(yt,mt,Wt,zt,Gt,0,Xt,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),St(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,yt,Ct.__webglTexture,0,dt(R)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,yt,Ct.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(N,R,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){const gt=R.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,mt=v(R.stencilBuffer,yt),Xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=dt(R);St(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,mt,R.width,R.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,mt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,mt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,N)}else{const gt=R.textures;for(let yt=0;yt<gt.length;yt++){const mt=gt[yt],Xt=s.convert(mt.format,mt.colorSpace),Dt=s.convert(mt.type),Wt=y(mt.internalFormat,Xt,Dt,mt.colorSpace),ee=dt(R);nt&&St(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Wt,R.width,R.height):St(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=n.get(R.depthTexture);gt.__renderTarget=R,(!gt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),H(R.depthTexture,0);const yt=gt.__webglTexture,mt=dt(R);if(R.depthTexture.format===$o)St(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(R.depthTexture.format===Qo)St(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function It(N){const R=n.get(N),nt=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),gt){const yt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),R.__depthDisposeCallback=yt}R.__boundDepthTexture=gt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");vt(R.__webglFramebuffer,N)}else if(nt){R.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[gt]),R.__webglDepthbuffer[gt]===void 0)R.__webglDepthbuffer[gt]=i.createRenderbuffer(),ht(R.__webglDepthbuffer[gt],N,!1);else{const yt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ht(R.__webglDepthbuffer,N,!1);else{const gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(N,R,nt){const gt=n.get(N);R!==void 0&&K(gt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&It(N)}function Rt(N){const R=N.texture,nt=n.get(N),gt=n.get(R);N.addEventListener("dispose",E);const yt=N.textures,mt=N.isWebGLCubeRenderTarget===!0,Xt=yt.length>1;if(Xt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=R.version,r.memory.textures++),mt){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let Wt=0;Wt<R.mipmaps.length;Wt++)nt.__webglFramebuffer[Dt][Wt]=i.createFramebuffer()}else nt.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let Dt=0,Wt=yt.length;Dt<Wt;Dt++){const ee=n.get(yt[Dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),r.memory.textures++)}if(N.samples>0&&St(N)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<yt.length;Dt++){const Wt=yt[Dt];nt.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);const ee=s.convert(Wt.format,Wt.colorSpace),Ct=s.convert(Wt.type),zt=y(Wt.internalFormat,ee,Ct,Wt.colorSpace,N.isXRRenderTarget===!0),Gt=dt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,zt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(nt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),lt(i.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)K(nt.__webglFramebuffer[Dt][Wt],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Wt);else K(nt.__webglFramebuffer[Dt],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(R)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let Dt=0,Wt=yt.length;Dt<Wt;Dt++){const ee=yt[Dt],Ct=n.get(ee);e.bindTexture(i.TEXTURE_2D,Ct.__webglTexture),lt(i.TEXTURE_2D,ee),K(nt.__webglFramebuffer,N,ee,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),p(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Dt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,gt.__webglTexture),lt(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)K(nt.__webglFramebuffer[Wt],N,R,i.COLOR_ATTACHMENT0,Dt,Wt);else K(nt.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,Dt,0);p(R)&&m(Dt),e.unbindTexture()}N.depthBuffer&&It(N)}function xt(N){const R=N.textures;for(let nt=0,gt=R.length;nt<gt;nt++){const yt=R[nt];if(p(yt)){const mt=S(N),Xt=n.get(yt).__webglTexture;e.bindTexture(mt,Xt),m(mt),e.unbindTexture()}}}const $=[],I=[];function ft(N){if(N.samples>0){if(St(N)===!1){const R=N.textures,nt=N.width,gt=N.height;let yt=i.COLOR_BUFFER_BIT;const mt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(N),Dt=R.length>1;if(Dt)for(let Wt=0;Wt<R.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Wt=0;Wt<R.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Wt]);const ee=n.get(R[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,yt,i.NEAREST),l===!0&&($.length=0,I.length=0,$.push(i.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&($.push(mt),I.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let Wt=0;Wt<R.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Wt]);const ee=n.get(R[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function dt(N){return Math.min(o.maxSamples,N.samples)}function St(N){const R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function At(N){const R=r.render.frame;d.get(N)!==R&&(d.set(N,R),N.update())}function Nt(N,R){const nt=N.colorSpace,gt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||nt!==ts&&nt!==Ki&&(xn.getTransfer(nt)===bn?(gt!==Si||yt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),R}function Ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=bt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=K,this.useMultisampledRTT=St}function N1(i,t){function e(n,o=Ki){let s;const r=xn.getTransfer(o);if(n===Hi)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===p0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===h0)return i.BYTE;if(n===f0)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===So)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===m0)return i.ALPHA;if(n===g0)return i.RGB;if(n===Si)return i.RGBA;if(n===x0)return i.LUMINANCE;if(n===_0)return i.LUMINANCE_ALPHA;if(n===$o)return i.DEPTH_COMPONENT;if(n===Qo)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===v0)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===cr||n===lr||n===dr||n===ur)if(r===bn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===cr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===cr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Pa||n===Ia||n===La)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ra)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ua||n===Fa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Da||n===Ua)return r===bn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Oa||n===za||n===Ba||n===Ga||n===Ha||n===ka||n===Va||n===Wa||n===Xa||n===Ya||n===$a||n===qa||n===Za)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Na)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return r===bn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===Ja||n===Ka)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===hr)return r===bn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===M0||n===ja||n===Qa||n===tc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===hr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class B1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new Zn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ki({vertexShader:O1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G1 extends ns{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,h=null,d=null,u=null,c=null,f=null,g=null;const x=new B1,p=e.getContextAttributes();let m=null,S=null;const y=[],v=[],A=new ce;let T=null;const E=new ci;E.viewport=new Tn;const C=new ci;C.viewport=new Tn;const w=[E,C],_=new sh;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let rt=y[k];return rt===void 0&&(rt=new Xr,y[k]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(k){let rt=y[k];return rt===void 0&&(rt=new Xr,y[k]=rt),rt.getGripSpace()},this.getHand=function(k){let rt=y[k];return rt===void 0&&(rt=new Xr,y[k]=rt),rt.getHandSpace()};function F(k){const rt=v.indexOf(k.inputSource);if(rt===-1)return;const K=y[rt];K!==void 0&&(K.update(k.inputSource,k.frame,h||r),K.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){o.removeEventListener("select",F),o.removeEventListener("selectstart",F),o.removeEventListener("selectend",F),o.removeEventListener("squeeze",F),o.removeEventListener("squeezestart",F),o.removeEventListener("squeezeend",F),o.removeEventListener("end",U),o.removeEventListener("inputsourceschange",H);for(let k=0;k<y.length;k++){const rt=v[k];rt!==null&&(v[k]=null,y[k].disconnect(rt))}b=null,D=null,x.reset(),t.setRenderTarget(m),f=null,c=null,u=null,o=null,S=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(k){if(o=k,o!==null){if(m=t.getRenderTarget(),o.addEventListener("select",F),o.addEventListener("selectstart",F),o.addEventListener("selectend",F),o.addEventListener("squeeze",F),o.addEventListener("squeezestart",F),o.addEventListener("squeezeend",F),o.addEventListener("end",U),o.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ht=null,vt=null;p.depth&&(vt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?Qo:$o,ht=p.stencil?jo:So);const It={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=new XRWebGLBinding(o,e),c=u.createProjectionLayer(It),o.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),S=new wo(c.textureWidth,c.textureHeight,{format:Si,type:Hi,depthTexture:new L0(c.textureWidth,c.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,K),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new wo(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await o.requestReferenceSpace(a),J.setContext(o),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(k){for(let rt=0;rt<k.removed.length;rt++){const K=k.removed[rt],ht=v.indexOf(K);ht>=0&&(v[ht]=null,y[ht].disconnect(K))}for(let rt=0;rt<k.added.length;rt++){const K=k.added[rt];let ht=v.indexOf(K);if(ht===-1){for(let It=0;It<y.length;It++)if(It>=v.length){v.push(K),ht=It;break}else if(v[It]===null){v[It]=K,ht=It;break}if(ht===-1)break}const vt=y[ht];vt&&vt.connect(K)}}const V=new q,O=new q;function B(k,rt,K){V.setFromMatrixPosition(rt.matrixWorld),O.setFromMatrixPosition(K.matrixWorld);const ht=V.distanceTo(O),vt=rt.projectionMatrix.elements,It=K.projectionMatrix.elements,bt=vt[14]/(vt[10]-1),Rt=vt[14]/(vt[10]+1),xt=(vt[9]+1)/vt[5],$=(vt[9]-1)/vt[5],I=(vt[8]-1)/vt[0],ft=(It[8]+1)/It[0],dt=bt*I,St=bt*ft,At=ht/(-I+ft),Nt=At*-I;if(rt.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Nt),k.translateZ(At),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),vt[10]===-1)k.projectionMatrix.copy(rt.projectionMatrix),k.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Ft=bt+At,N=Rt+At,R=dt-Nt,nt=St+(ht-Nt),gt=xt*Rt/N*Ft,yt=$*Rt/N*Ft;k.projectionMatrix.makePerspective(R,nt,gt,yt,Ft,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function X(k,rt){rt===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(rt.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(o===null)return;let rt=k.near,K=k.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(K=x.depthFar)),_.near=C.near=E.near=rt,_.far=C.far=E.far=K,(b!==_.near||D!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,D=_.far),E.layers.mask=k.layers.mask|2,C.layers.mask=k.layers.mask|4,_.layers.mask=E.layers.mask|C.layers.mask;const ht=k.parent,vt=_.cameras;X(_,ht);for(let It=0;It<vt.length;It++)X(vt[It],ht);vt.length===2?B(_,E,C):_.projectionMatrix.copy(E.projectionMatrix),tt(k,_,ht)};function tt(k,rt,K){K===null?k.matrix.copy(rt.matrixWorld):(k.matrix.copy(K.matrixWorld),k.matrix.invert(),k.matrix.multiply(rt.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(rt.projectionMatrix),k.projectionMatrixInverse.copy(rt.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ec*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(k){l=k,c!==null&&(c.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let it=null;function lt(k,rt){if(d=rt.getViewerPose(h||r),g=rt,d!==null){const K=d.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ht=!1;K.length!==_.cameras.length&&(_.cameras.length=0,ht=!0);for(let bt=0;bt<K.length;bt++){const Rt=K[bt];let xt=null;if(f!==null)xt=f.getViewport(Rt);else{const I=u.getViewSubImage(c,Rt);xt=I.viewport,bt===0&&(t.setRenderTargetTextures(S,I.colorTexture,c.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(S))}let $=w[bt];$===void 0&&($=new ci,$.layers.enable(bt),$.viewport=new Tn,w[bt]=$),$.matrix.fromArray(Rt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Rt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(xt.x,xt.y,xt.width,xt.height),bt===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ht===!0&&_.cameras.push($)}const vt=o.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&u){const bt=u.getDepthInformation(K[0]);bt&&bt.isValid&&bt.texture&&x.init(t,bt,o.renderState)}}for(let K=0;K<y.length;K++){const ht=v[K],vt=y[K];ht!==null&&vt!==void 0&&vt.update(ht,rt,h||r)}it&&it(k,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const J=new k0;J.setAnimationLoop(lt),this.setAnimationLoop=function(k){it=k},this.dispose=function(){}}}const uo=new Ai,H1=new wn;function k1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,C0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,S,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m)):m.isMeshStandardMaterial?(s(p,m),c(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,y):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),y=S.envMap,v=S.envMapRotation;y&&(p.envMap.value=y,uo.copy(v),uo.x*=-1,uo.y*=-1,uo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),p.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(uo)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function c(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function V1(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const v=y.program;n.uniformBlockBinding(S,v)}function h(S,y){let v=o[S.id];v===void 0&&(g(S),v=d(S),o[S.id]=v,S.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(S,A);const T=t.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function d(S){const y=u();S.__bindingPointIndex=y;const v=i.createBuffer(),A=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(S){const y=o[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,E=v.length;T<E;T++){const C=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,_=C.length;w<_;w++){const b=C[w];if(f(b,T,w,A)===!0){const D=b.__offset,F=Array.isArray(b.value)?b.value:[b.value];let U=0;for(let H=0;H<F.length;H++){const V=F[H],O=x(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+U,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,v,A){const T=S.value,E=y+"_"+v;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{const C=A[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return A[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(S){const y=S.uniforms;let v=0;const A=16;for(let E=0,C=y.length;E<C;E++){const w=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,b=w.length;_<b;_++){const D=w[_],F=Array.isArray(D.value)?D.value:[D.value];for(let U=0,H=F.length;U<H;U++){const V=F[U],O=x(V),B=v%A,X=B%O.boundary,tt=B+X;v+=X,tt!==0&&A-tt<O.storage&&(v+=A-tt),D.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=O.storage}}}const T=v%A;return T>0&&(v+=A-T),S.__size=v,S.__cache={},this}function x(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){const y=S.target;y.removeEventListener("dispose",p);const v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(o[y.id]),delete o[y.id],delete s[y.id]}function m(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:h,dispose:m}}class W1{constructor(t={}){const{canvas:e=Ud(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=to,this.toneMappingExposure=1;const v=this;let A=!1,T=0,E=0,C=null,w=-1,_=null;const b=new Tn,D=new Tn;let F=null;const U=new rn(0);let H=0,V=e.width,O=e.height,B=1,X=null,tt=null;const it=new Tn(0,0,V,O),lt=new Tn(0,0,V,O);let J=!1;const k=new yc;let rt=!1,K=!1;this.transmissionResolutionScale=1;const ht=new wn,vt=new wn,It=new q,bt=new Tn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function $(){return C===null?B:1}let I=n;function ft(P,j){return e.getContext(P,j)}try{const P={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cc}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",_t,!1),I===null){const j="webgl2";if(I=ft(j,P),I===null)throw ft(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let dt,St,At,Nt,Ft,N,R,nt,gt,yt,mt,Xt,Dt,Wt,ee,Ct,zt,Gt,le,Ht,ut,Ut,Bt,G;function ct(){dt=new tm(I),dt.init(),Ut=new N1(I,dt),St=new $p(I,dt,t,Ut),At=new U1(I,dt),St.reverseDepthBuffer&&c&&At.buffers.depth.setReversed(!0),Nt=new im(I),Ft=new y1,N=new F1(I,dt,At,Ft,St,Ut,Nt),R=new Zp(v),nt=new Qp(v),gt=new ch(I),Bt=new Xp(I,gt),yt=new em(I,gt,Nt,Bt),mt=new sm(I,yt,gt,Nt),le=new om(I,St,N),Ct=new qp(Ft),Xt=new M1(v,R,nt,dt,St,Bt,Ct),Dt=new k1(v,Ft),Wt=new w1,ee=new R1(dt),Gt=new Wp(v,R,nt,At,mt,f,l),zt=new L1(v,mt,St),G=new V1(I,Nt,St,At),Ht=new Yp(I,dt,Nt),ut=new nm(I,dt,Nt),Nt.programs=Xt.programs,v.capabilities=St,v.extensions=dt,v.properties=Ft,v.renderLists=Wt,v.shadowMap=zt,v.state=At,v.info=Nt}ct();const Z=new G1(v,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const P=dt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=dt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(V,O,!1))},this.getSize=function(P){return P.set(V,O)},this.setSize=function(P,j,ot=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=P,O=j,e.width=Math.floor(P*B),e.height=Math.floor(j*B),ot===!0&&(e.style.width=P+"px",e.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(V*B,O*B).floor()},this.setDrawingBufferSize=function(P,j,ot){V=P,O=j,B=ot,e.width=Math.floor(P*ot),e.height=Math.floor(j*ot),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(it)},this.setViewport=function(P,j,ot,W){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,j,ot,W),At.viewport(b.copy(it).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(lt)},this.setScissor=function(P,j,ot,W){P.isVector4?lt.set(P.x,P.y,P.z,P.w):lt.set(P,j,ot,W),At.scissor(D.copy(lt).multiplyScalar(B).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(P){At.setScissorTest(J=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){tt=P},this.getClearColor=function(P){return P.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ot=!0){let W=0;if(P){let L=!1;if(C!==null){const Y=C.texture.format;L=Y===mc||Y===pc||Y===fc}if(L){const Y=C.texture.type,Q=Y===Hi||Y===So||Y===Ms||Y===jo||Y===dc||Y===uc,at=Gt.getClearColor(),pt=Gt.getClearAlpha(),Ot=at.r,Pt=at.g,Lt=at.b;Q?(g[0]=Ot,g[1]=Pt,g[2]=Lt,g[3]=pt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ot,x[1]=Pt,x[2]=Lt,x[3]=pt,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}j&&(W|=I.DEPTH_BUFFER_BIT),ot&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Gt.dispose(),Wt.dispose(),ee.dispose(),Ft.dispose(),R.dispose(),nt.dispose(),mt.dispose(),Bt.dispose(),G.dispose(),Xt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ae),Z.removeEventListener("sessionend",ye),ne.stop()};function st(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=Nt.autoReset,j=zt.enabled,ot=zt.autoUpdate,W=zt.needsUpdate,L=zt.type;ct(),Nt.autoReset=P,zt.enabled=j,zt.autoUpdate=ot,zt.needsUpdate=W,zt.type=L}function _t(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Et(P){const j=P.target;j.removeEventListener("dispose",Et),te(j)}function te(P){Yt(P),Ft.remove(P)}function Yt(P){const j=Ft.get(P).programs;j!==void 0&&(j.forEach(function(ot){Xt.releaseProgram(ot)}),P.isShaderMaterial&&Xt.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ot,W,L,Y){j===null&&(j=Rt);const Q=L.isMesh&&L.matrixWorld.determinant()<0,at=wt(P,j,ot,W,L);At.setMaterial(W,Q);let pt=ot.index,Ot=1;if(W.wireframe===!0){if(pt=yt.getWireframeAttribute(ot),pt===void 0)return;Ot=2}const Pt=ot.drawRange,Lt=ot.attributes.position;let $t=Pt.start*Ot,Te=(Pt.start+Pt.count)*Ot;Y!==null&&($t=Math.max($t,Y.start*Ot),Te=Math.min(Te,(Y.start+Y.count)*Ot)),pt!==null?($t=Math.max($t,0),Te=Math.min(Te,pt.count)):Lt!=null&&($t=Math.max($t,0),Te=Math.min(Te,Lt.count));const we=Te-$t;if(we<0||we===1/0)return;Bt.setup(L,W,at,ot,pt);let Ce,Ee=Ht;if(pt!==null&&(Ce=gt.get(pt),Ee=ut,Ee.setIndex(Ce)),L.isMesh)W.wireframe===!0?(At.setLineWidth(W.wireframeLinewidth*$()),Ee.setMode(I.LINES)):Ee.setMode(I.TRIANGLES);else if(L.isLine){let se=W.linewidth;se===void 0&&(se=1),At.setLineWidth(se*$()),L.isLineSegments?Ee.setMode(I.LINES):L.isLineLoop?Ee.setMode(I.LINE_LOOP):Ee.setMode(I.LINE_STRIP)}else L.isPoints?Ee.setMode(I.POINTS):L.isSprite&&Ee.setMode(I.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const se=L._multiDrawStarts,Ke=L._multiDrawCounts,Tt=L._multiDrawCount,re=pt?gt.get(pt).bytesPerElement:1,De=Ft.get(W).currentProgram.getUniforms();for(let Le=0;Le<Tt;Le++)De.setValue(I,"_gl_DrawID",Le),Ee.render(se[Le]/re,Ke[Le])}else if(L.isInstancedMesh)Ee.renderInstances($t,we,L.count);else if(ot.isInstancedBufferGeometry){const se=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ke=Math.min(ot.instanceCount,se);Ee.renderInstances($t,we,Ke)}else Ee.render($t,we)};function qt(P,j,ot){P.transparent===!0&&P.side===yn&&P.forceSinglePass===!1?(P.side=Qn,P.needsUpdate=!0,xe(P,j,ot),P.side=io,P.needsUpdate=!0,xe(P,j,ot),P.side=yn):xe(P,j,ot)}this.compile=function(P,j,ot=null){ot===null&&(ot=P),m=ee.get(ot),m.init(j),y.push(m),ot.traverseVisible(function(L){L.isLight&&L.layers.test(j.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),P!==ot&&P.traverseVisible(function(L){L.isLight&&L.layers.test(j.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),m.setupLights();const W=new Set;return P.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const Y=L.material;if(Y)if(Array.isArray(Y))for(let Q=0;Q<Y.length;Q++){const at=Y[Q];qt(at,ot,L),W.add(at)}else qt(Y,ot,L),W.add(Y)}),m=y.pop(),W},this.compileAsync=function(P,j,ot=null){const W=this.compile(P,j,ot);return new Promise(L=>{function Y(){if(W.forEach(function(Q){Ft.get(Q).currentProgram.isReady()&&W.delete(Q)}),W.size===0){L(P);return}setTimeout(Y,10)}dt.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let fe=null;function Jt(P){fe&&fe(P)}function ae(){ne.stop()}function ye(){ne.start()}const ne=new k0;ne.setAnimationLoop(Jt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(P){fe=P,Z.setAnimationLoop(P),P===null?ne.stop():ne.start()},Z.addEventListener("sessionstart",ae),Z.addEventListener("sessionend",ye),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(j),j=Z.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,j,C),m=ee.get(P,y.length),m.init(j),y.push(m),vt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k.setFromProjectionMatrix(vt),K=this.localClippingEnabled,rt=Ct.init(this.clippingPlanes,K),p=Wt.get(P,S.length),p.init(),S.push(p),Z.enabled===!0&&Z.isPresenting===!0){const Y=v.xr.getDepthSensingMesh();Y!==null&&ie(Y,j,-1/0,v.sortObjects)}ie(P,j,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(X,tt),xt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,xt&&Gt.addToRenderList(p,P),this.info.render.frame++,rt===!0&&Ct.beginShadows();const ot=m.state.shadowsArray;zt.render(ot,P,j),rt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,L=p.transmissive;if(m.setupLights(),j.isArrayCamera){const Y=j.cameras;if(L.length>0)for(let Q=0,at=Y.length;Q<at;Q++){const pt=Y[Q];Re(W,L,P,pt)}xt&&Gt.render(P);for(let Q=0,at=Y.length;Q<at;Q++){const pt=Y[Q];pe(p,P,pt,pt.viewport)}}else L.length>0&&Re(W,L,P,j),xt&&Gt.render(P),pe(p,P,j);C!==null&&E===0&&(N.updateMultisampleRenderTarget(C),N.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(v,P,j),Bt.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(m=y[y.length-1],rt===!0&&Ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function ie(P,j,ot,W){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ot=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||k.intersectsSprite(P)){W&&bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(vt);const Q=mt.update(P),at=P.material;at.visible&&p.push(P,Q,at,ot,bt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||k.intersectsObject(P))){const Q=mt.update(P),at=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),bt.copy(P.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),bt.copy(Q.boundingSphere.center)),bt.applyMatrix4(P.matrixWorld).applyMatrix4(vt)),Array.isArray(at)){const pt=Q.groups;for(let Ot=0,Pt=pt.length;Ot<Pt;Ot++){const Lt=pt[Ot],$t=at[Lt.materialIndex];$t&&$t.visible&&p.push(P,Q,$t,ot,bt.z,Lt)}}else at.visible&&p.push(P,Q,at,ot,bt.z,null)}}const Y=P.children;for(let Q=0,at=Y.length;Q<at;Q++)ie(Y[Q],j,ot,W)}function pe(P,j,ot,W){const L=P.opaque,Y=P.transmissive,Q=P.transparent;m.setupLightsView(ot),rt===!0&&Ct.setGlobalState(v.clippingPlanes,ot),W&&At.viewport(b.copy(W)),L.length>0&&kt(L,j,ot),Y.length>0&&kt(Y,j,ot),Q.length>0&&kt(Q,j,ot),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Re(P,j,ot,W){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new wo(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Es:Hi,minFilter:yo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xn.workingColorSpace}));const Y=m.state.transmissionRenderTarget[W.id],Q=W.viewport||b;Y.setSize(Q.z*v.transmissionResolutionScale,Q.w*v.transmissionResolutionScale);const at=v.getRenderTarget();v.setRenderTarget(Y),v.getClearColor(U),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),xt&&Gt.render(ot);const pt=v.toneMapping;v.toneMapping=to;const Ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),rt===!0&&Ct.setGlobalState(v.clippingPlanes,W),kt(P,ot,W),N.updateMultisampleRenderTarget(Y),N.updateRenderTargetMipmap(Y),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Lt=0,$t=j.length;Lt<$t;Lt++){const Te=j[Lt],we=Te.object,Ce=Te.geometry,Ee=Te.material,se=Te.group;if(Ee.side===yn&&we.layers.test(W.layers)){const Ke=Ee.side;Ee.side=Qn,Ee.needsUpdate=!0,Se(we,ot,W,Ce,Ee,se),Ee.side=Ke,Ee.needsUpdate=!0,Pt=!0}}Pt===!0&&(N.updateMultisampleRenderTarget(Y),N.updateRenderTargetMipmap(Y))}v.setRenderTarget(at),v.setClearColor(U,H),Ot!==void 0&&(W.viewport=Ot),v.toneMapping=pt}function kt(P,j,ot){const W=j.isScene===!0?j.overrideMaterial:null;for(let L=0,Y=P.length;L<Y;L++){const Q=P[L],at=Q.object,pt=Q.geometry,Ot=W===null?Q.material:W,Pt=Q.group;at.layers.test(ot.layers)&&Se(at,j,ot,pt,Ot,Pt)}}function Se(P,j,ot,W,L,Y){P.onBeforeRender(v,j,ot,W,L,Y),P.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),L.onBeforeRender(v,j,ot,W,P,Y),L.transparent===!0&&L.side===yn&&L.forceSinglePass===!1?(L.side=Qn,L.needsUpdate=!0,v.renderBufferDirect(ot,j,W,L,P,Y),L.side=io,L.needsUpdate=!0,v.renderBufferDirect(ot,j,W,L,P,Y),L.side=yn):v.renderBufferDirect(ot,j,W,L,P,Y),P.onAfterRender(v,j,ot,W,L,Y)}function xe(P,j,ot){j.isScene!==!0&&(j=Rt);const W=Ft.get(P),L=m.state.lights,Y=m.state.shadowsArray,Q=L.state.version,at=Xt.getParameters(P,L.state,Y,j,ot),pt=Xt.getProgramCacheKey(at);let Ot=W.programs;W.environment=P.isMeshStandardMaterial?j.environment:null,W.fog=j.fog,W.envMap=(P.isMeshStandardMaterial?nt:R).get(P.envMap||W.environment),W.envMapRotation=W.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Ot===void 0&&(P.addEventListener("dispose",Et),Ot=new Map,W.programs=Ot);let Pt=Ot.get(pt);if(Pt!==void 0){if(W.currentProgram===Pt&&W.lightsStateVersion===Q)return Xe(P,at),Pt}else at.uniforms=Xt.getUniforms(P),P.onBeforeCompile(at,v),Pt=Xt.acquireProgram(at,pt),Ot.set(pt,Pt),W.uniforms=at.uniforms;const Lt=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Lt.clippingPlanes=Ct.uniform),Xe(P,at),W.needsLights=oe(P),W.lightsStateVersion=Q,W.needsLights&&(Lt.ambientLightColor.value=L.state.ambient,Lt.lightProbe.value=L.state.probe,Lt.directionalLights.value=L.state.directional,Lt.directionalLightShadows.value=L.state.directionalShadow,Lt.spotLights.value=L.state.spot,Lt.spotLightShadows.value=L.state.spotShadow,Lt.rectAreaLights.value=L.state.rectArea,Lt.ltc_1.value=L.state.rectAreaLTC1,Lt.ltc_2.value=L.state.rectAreaLTC2,Lt.pointLights.value=L.state.point,Lt.pointLightShadows.value=L.state.pointShadow,Lt.hemisphereLights.value=L.state.hemi,Lt.directionalShadowMap.value=L.state.directionalShadowMap,Lt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Lt.spotShadowMap.value=L.state.spotShadowMap,Lt.spotLightMatrix.value=L.state.spotLightMatrix,Lt.spotLightMap.value=L.state.spotLightMap,Lt.pointShadowMap.value=L.state.pointShadowMap,Lt.pointShadowMatrix.value=L.state.pointShadowMatrix),W.currentProgram=Pt,W.uniformsList=null,Pt}function Pe(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Xe(P,j){const ot=Ft.get(P);ot.outputColorSpace=j.outputColorSpace,ot.batching=j.batching,ot.batchingColor=j.batchingColor,ot.instancing=j.instancing,ot.instancingColor=j.instancingColor,ot.instancingMorph=j.instancingMorph,ot.skinning=j.skinning,ot.morphTargets=j.morphTargets,ot.morphNormals=j.morphNormals,ot.morphColors=j.morphColors,ot.morphTargetsCount=j.morphTargetsCount,ot.numClippingPlanes=j.numClippingPlanes,ot.numIntersection=j.numClipIntersection,ot.vertexAlphas=j.vertexAlphas,ot.vertexTangents=j.vertexTangents,ot.toneMapping=j.toneMapping}function wt(P,j,ot,W,L){j.isScene!==!0&&(j=Rt),N.resetTextureUnits();const Y=j.fog,Q=W.isMeshStandardMaterial?j.environment:null,at=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ts,pt=(W.isMeshStandardMaterial?nt:R).get(W.envMap||Q),Ot=W.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Pt=!!ot.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!ot.morphAttributes.position,$t=!!ot.morphAttributes.normal,Te=!!ot.morphAttributes.color;let we=to;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=v.toneMapping);const Ce=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ee=Ce!==void 0?Ce.length:0,se=Ft.get(W),Ke=m.state.lights;if(rt===!0&&(K===!0||P!==_)){const Ie=P===_&&W.id===w;Ct.setState(W,P,Ie)}let Tt=!1;W.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Ke.state.version||se.outputColorSpace!==at||L.isBatchedMesh&&se.batching===!1||!L.isBatchedMesh&&se.batching===!0||L.isBatchedMesh&&se.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&se.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&se.instancing===!1||!L.isInstancedMesh&&se.instancing===!0||L.isSkinnedMesh&&se.skinning===!1||!L.isSkinnedMesh&&se.skinning===!0||L.isInstancedMesh&&se.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&se.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&se.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&se.instancingMorph===!1&&L.morphTexture!==null||se.envMap!==pt||W.fog===!0&&se.fog!==Y||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Ct.numPlanes||se.numIntersection!==Ct.numIntersection)||se.vertexAlphas!==Ot||se.vertexTangents!==Pt||se.morphTargets!==Lt||se.morphNormals!==$t||se.morphColors!==Te||se.toneMapping!==we||se.morphTargetsCount!==Ee)&&(Tt=!0):(Tt=!0,se.__version=W.version);let re=se.currentProgram;Tt===!0&&(re=xe(W,j,L));let De=!1,Le=!1,qe=!1;const ue=re.getUniforms(),be=se.uniforms;if(At.useProgram(re.program)&&(De=!0,Le=!0,qe=!0),W.id!==w&&(w=W.id,Le=!0),De||_!==P){At.buffers.depth.getReversed()?(ht.copy(P.projectionMatrix),Nd(ht),Od(ht),ue.setValue(I,"projectionMatrix",ht)):ue.setValue(I,"projectionMatrix",P.projectionMatrix),ue.setValue(I,"viewMatrix",P.matrixWorldInverse);const jt=ue.map.cameraPosition;jt!==void 0&&jt.setValue(I,It.setFromMatrixPosition(P.matrixWorld)),St.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,Le=!0,qe=!0)}if(L.isSkinnedMesh){ue.setOptional(I,L,"bindMatrix"),ue.setOptional(I,L,"bindMatrixInverse");const Ie=L.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ue.setValue(I,"boneTexture",Ie.boneTexture,N))}L.isBatchedMesh&&(ue.setOptional(I,L,"batchingTexture"),ue.setValue(I,"batchingTexture",L._matricesTexture,N),ue.setOptional(I,L,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",L._indirectTexture,N),ue.setOptional(I,L,"batchingColorTexture"),L._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",L._colorsTexture,N));const ke=ot.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&le.update(L,ot,re),(Le||se.receiveShadow!==L.receiveShadow)&&(se.receiveShadow=L.receiveShadow,ue.setValue(I,"receiveShadow",L.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(be.envMap.value=pt,be.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&j.environment!==null&&(be.envMapIntensity.value=j.environmentIntensity),Le&&(ue.setValue(I,"toneMappingExposure",v.toneMappingExposure),se.needsLights&&Zt(be,qe),Y&&W.fog===!0&&Dt.refreshFogUniforms(be,Y),Dt.refreshMaterialUniforms(be,W,B,O,m.state.transmissionRenderTarget[P.id]),pr.upload(I,Pe(se),be,N)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(pr.upload(I,Pe(se),be,N),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(I,"center",L.center),ue.setValue(I,"modelViewMatrix",L.modelViewMatrix),ue.setValue(I,"normalMatrix",L.normalMatrix),ue.setValue(I,"modelMatrix",L.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ie=W.uniformsGroups;for(let jt=0,Ne=Ie.length;jt<Ne;jt++){const Vt=Ie[jt];G.update(Vt,re),G.bind(Vt,re)}}return re}function Zt(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function oe(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,j,ot){Ft.get(P.texture).__webglTexture=j,Ft.get(P.depthTexture).__webglTexture=ot;const W=Ft.get(P);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=ot===void 0,W.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,j){const ot=Ft.get(P);ot.__webglFramebuffer=j,ot.__useDefaultFramebuffer=j===void 0};const Ae=I.createFramebuffer();this.setRenderTarget=function(P,j=0,ot=0){C=P,T=j,E=ot;let W=!0,L=null,Y=!1,Q=!1;if(P){const pt=Ft.get(P);if(pt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(pt.__webglFramebuffer===void 0)N.setupRenderTarget(P);else if(pt.__hasExternalTextures)N.rebindTextures(P,Ft.get(P.texture).__webglTexture,Ft.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Lt=P.depthTexture;if(pt.__boundDepthTexture!==Lt){if(Lt!==null&&Ft.has(Lt)&&(P.width!==Lt.image.width||P.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(P)}}const Ot=P.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Q=!0);const Pt=Ft.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Pt[j])?L=Pt[j][ot]:L=Pt[j],Y=!0):P.samples>0&&N.useMultisampledRTT(P)===!1?L=Ft.get(P).__webglMultisampledFramebuffer:Array.isArray(Pt)?L=Pt[ot]:L=Pt,b.copy(P.viewport),D.copy(P.scissor),F=P.scissorTest}else b.copy(it).multiplyScalar(B).floor(),D.copy(lt).multiplyScalar(B).floor(),F=J;if(ot!==0&&(L=Ae),At.bindFramebuffer(I.FRAMEBUFFER,L)&&W&&At.drawBuffers(P,L),At.viewport(b),At.scissor(D),At.setScissorTest(F),Y){const pt=Ft.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt.__webglTexture,ot)}else if(Q){const pt=Ft.get(P.texture),Ot=j;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,pt.__webglTexture,ot,Ot)}else if(P!==null&&ot!==0){const pt=Ft.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pt.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(P,j,ot,W,L,Y,Q){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Q!==void 0&&(at=at[Q]),at){At.bindFramebuffer(I.FRAMEBUFFER,at);try{const pt=P.texture,Ot=pt.format,Pt=pt.type;if(!St.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-W&&ot>=0&&ot<=P.height-L&&I.readPixels(j,ot,W,L,Ut.convert(Ot),Ut.convert(Pt),Y)}finally{const pt=C!==null?Ft.get(C).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(P,j,ot,W,L,Y,Q){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Ft.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Q!==void 0&&(at=at[Q]),at){const pt=P.texture,Ot=pt.format,Pt=pt.type;if(!St.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=P.width-W&&ot>=0&&ot<=P.height-L){At.bindFramebuffer(I.FRAMEBUFFER,at);const Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,Y.byteLength,I.STREAM_READ),I.readPixels(j,ot,W,L,Ut.convert(Ot),Ut.convert(Pt),0);const $t=C!==null?Ft.get(C).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,$t);const Te=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Fd(I,Te,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Y),I.deleteBuffer(Lt),I.deleteSync(Te),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,j=null,ot=0){P.isTexture!==!0&&(po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1]);const W=Math.pow(2,-ot),L=Math.floor(P.image.width*W),Y=Math.floor(P.image.height*W),Q=j!==null?j.x:0,at=j!==null?j.y:0;N.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,ot,0,0,Q,at,L,Y),At.unbindTexture()};const Ge=I.createFramebuffer(),Fe=I.createFramebuffer();this.copyTextureToTexture=function(P,j,ot=null,W=null,L=0,Y=null){P.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1],j=arguments[2],Y=arguments[3]||0,ot=null),Y===null&&(L!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=L,L=0):Y=0);let Q,at,pt,Ot,Pt,Lt,$t,Te,we;const Ce=P.isCompressedTexture?P.mipmaps[Y]:P.image;if(ot!==null)Q=ot.max.x-ot.min.x,at=ot.max.y-ot.min.y,pt=ot.isBox3?ot.max.z-ot.min.z:1,Ot=ot.min.x,Pt=ot.min.y,Lt=ot.isBox3?ot.min.z:0;else{const ke=Math.pow(2,-L);Q=Math.floor(Ce.width*ke),at=Math.floor(Ce.height*ke),P.isDataArrayTexture?pt=Ce.depth:P.isData3DTexture?pt=Math.floor(Ce.depth*ke):pt=1,Ot=0,Pt=0,Lt=0}W!==null?($t=W.x,Te=W.y,we=W.z):($t=0,Te=0,we=0);const Ee=Ut.convert(j.format),se=Ut.convert(j.type);let Ke;j.isData3DTexture?(N.setTexture3D(j,0),Ke=I.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(N.setTexture2DArray(j,0),Ke=I.TEXTURE_2D_ARRAY):(N.setTexture2D(j,0),Ke=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment);const Tt=I.getParameter(I.UNPACK_ROW_LENGTH),re=I.getParameter(I.UNPACK_IMAGE_HEIGHT),De=I.getParameter(I.UNPACK_SKIP_PIXELS),Le=I.getParameter(I.UNPACK_SKIP_ROWS),qe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ot),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);const ue=P.isDataArrayTexture||P.isData3DTexture,be=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){const ke=Ft.get(P),Ie=Ft.get(j),jt=Ft.get(ke.__renderTarget),Ne=Ft.get(Ie.__renderTarget);At.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Vt=0;Vt<pt;Vt++)ue&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.get(P).__webglTexture,L,Lt+Vt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.get(j).__webglTexture,Y,we+Vt)),I.blitFramebuffer(Ot,Pt,Q,at,$t,Te,Q,at,I.DEPTH_BUFFER_BIT,I.NEAREST);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(L!==0||P.isRenderTargetTexture||Ft.has(P)){const ke=Ft.get(P),Ie=Ft.get(j);At.bindFramebuffer(I.READ_FRAMEBUFFER,Ge),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fe);for(let jt=0;jt<pt;jt++)ue?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ke.__webglTexture,L,Lt+jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,L),be?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.__webglTexture,Y,we+jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ie.__webglTexture,Y),L!==0?I.blitFramebuffer(Ot,Pt,Q,at,$t,Te,Q,at,I.COLOR_BUFFER_BIT,I.NEAREST):be?I.copyTexSubImage3D(Ke,Y,$t,Te,we+jt,Ot,Pt,Q,at):I.copyTexSubImage2D(Ke,Y,$t,Te,Ot,Pt,Q,at);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else be?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(Ke,Y,$t,Te,we,Q,at,pt,Ee,se,Ce.data):j.isCompressedArrayTexture?I.compressedTexSubImage3D(Ke,Y,$t,Te,we,Q,at,pt,Ee,Ce.data):I.texSubImage3D(Ke,Y,$t,Te,we,Q,at,pt,Ee,se,Ce):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Y,$t,Te,Q,at,Ee,se,Ce.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Y,$t,Te,Ce.width,Ce.height,Ee,Ce.data):I.texSubImage2D(I.TEXTURE_2D,Y,$t,Te,Q,at,Ee,se,Ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,re),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Le),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe),Y===0&&j.generateMipmaps&&I.generateMipmap(Ke),At.unbindTexture()},this.copyTextureToTexture3D=function(P,j,ot=null,W=null,L=0){return P.isTexture!==!0&&(po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,W=arguments[1]||null,P=arguments[2],j=arguments[3],L=arguments[4]||0),po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,j,ot,W,L)},this.initRenderTarget=function(P){Ft.get(P).__webglFramebuffer===void 0&&N.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?N.setTextureCube(P,0):P.isData3DTexture?N.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?N.setTexture2DArray(P,0):N.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,At.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=xn._getUnpackColorSpace()}}function Ii(i){let t=i>>>0;return function(){t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function he(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function He(i,t=!0){return i.wrapS=Gi,i.wrapT=Gi,i.anisotropy=8,t&&(i.colorSpace=dn),i.needsUpdate=!0,i}function Ts(i,t,e={}){const o=Ii(i),s=he(512,512),r=he(512,512),a=s.getContext("2d"),l=r.getContext("2d");a.fillStyle=t.mortar,a.fillRect(0,0,512,512),l.fillStyle="#383838",l.fillRect(0,0,512,512);const h=e.rows||14,d=512/h,u=e.gap||3.5;for(let c=0;c<h;c++){const f=c*d,g=d-u;let x=-o()*48;for(;x<560;){const p=e.ashlar?58+o()*54:38+o()*64,m=p-u,S=e.ashlar?(o()-.5)*1.6:(o()-.5)*4.5,y=e.ashlar?(o()-.5)*1.5:(o()-.5)*5,v=t.stones[Math.floor(o()*t.stones.length)],A=.86+o()*.28,T=Math.min(255,Math.max(0,Math.round(v[0]*A))),E=Math.min(255,Math.max(0,Math.round(v[1]*A))),C=Math.min(255,Math.max(0,Math.round(v[2]*A))),w=_=>{const b=x+_,D=f+S+u*.5,F=Math.max(8,g+y),U=e.ashlar?2.5:5.5;a.beginPath(),a.roundRect(b,D,m,F,U),a.fillStyle=`rgb(${T},${E},${C})`,a.fill();const H=a.createLinearGradient(b,D,b,D+F);H.addColorStop(0,"rgba(255,248,236,0.12)"),H.addColorStop(.75,"rgba(0,0,0,0)"),H.addColorStop(1,"rgba(0,0,0,0.22)"),a.fillStyle=H,a.fill();for(let O=0;O<5;O++){const B=b+o()*m,X=D+o()*F,tt=1+o()*3;a.fillStyle=o()>.5?"rgba(255,250,240,0.06)":"rgba(30,28,22,0.09)",a.fillRect(B,X,tt,tt)}const V=Math.round(145+o()*90);l.beginPath(),l.roundRect(b,D,m,F,U),l.fillStyle=`rgb(${V},${V},${V})`,l.fill()};w(0),x<0&&w(512),x+m>512&&w(-512),x+=p}}for(let c=0;c<3600;c++){const f=o()*512,g=o()*512,x=.04+o()*.07;a.fillStyle=o()>.5?`rgba(255,248,230,${x})`:`rgba(25,22,18,${x})`,a.fillRect(f,g,1.5,1.5)}return{map:He(new de(s),!0),bumpMap:He(new de(r),!1)}}function ac(i,t="slate"){const n=Ii(i),o=he(512,512),s=he(512,512),r=o.getContext("2d"),a=s.getContext("2d");if(t==="slate"){r.fillStyle="#2d3135",r.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const l=18,h=512/l;for(let d=0;d<l;d++){const u=d*h;let c=-30+d%2*18;for(;c<542;){const f=34+n()*26,g=h-2,x=66+Math.floor(n()*34),p=Math.floor(n()*10),m=Math.floor(n()*12),S=x+p,y=x+3+Math.floor(p*.5),v=x+m;r.fillStyle=`rgb(${S},${y},${v})`,r.fillRect(c,u,f-2,g),n()>.86&&(r.fillStyle=`rgba(116, 128, 72, ${.18+n()*.22})`,r.fillRect(c+n()*6,u+n()*6,f*.45,g*.45)),r.fillStyle="rgba(10, 12, 14, 0.45)",r.fillRect(c,u+g-3,f-2,3);const A=Math.round(130+n()*90);a.fillStyle=`rgb(${A},${A},${A})`,a.fillRect(c,u,f-2,g-2),c+=f}}}else{r.fillStyle="#5a3a29",r.fillRect(0,0,512,512),a.fillStyle="#404040",a.fillRect(0,0,512,512);const l=16,h=10,d=512/l,u=512/h;for(let c=0;c<h;c++)for(let f=0;f<l;f++){const g=f*d,x=c*u,p=n(),m=Math.round(145+p*38),S=Math.round(86+p*26),y=Math.round(56+p*18),v=r.createLinearGradient(g,x,g+d,x);v.addColorStop(0,`rgb(${m-32},${S-20},${y-14})`),v.addColorStop(.45,`rgb(${m+12},${S+8},${y+5})`),v.addColorStop(1,`rgb(${m-40},${S-26},${y-18})`),r.fillStyle=v,r.fillRect(g,x,d,u-2),r.fillStyle="rgba(20,10,5,0.4)",r.fillRect(g,x+u-4,d,4);const A=a.createLinearGradient(g,x,g+d,x);A.addColorStop(0,"#3a3a3a"),A.addColorStop(.5,"#eaeaea"),A.addColorStop(1,"#3a3a3a"),a.fillStyle=A,a.fillRect(g,x,d,u-2)}}return{map:He(new de(o),!0),bumpMap:He(new de(s),!1)}}function X1(){const t=Ii(99123),e=he(256,256),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,256,256);for(let s=0;s<6e3;s++){const r=Math.round(90+t()*80);n.fillStyle=`rgb(${r},${r},${r})`;const a=1+t()*3;n.fillRect(t()*256,t()*256,a,a)}const o=He(new de(e),!1);return o.repeat.set(90,90),o}function Y1(){const t=[{mortar:"#8f8574",stones:[[176,162,141],[163,148,127],[184,173,152],[149,136,118]],opts:{rows:14,ashlar:!0,gap:3}},{mortar:"#77746d",stones:[[145,142,134],[130,127,120],[158,154,145],[120,118,112]],opts:{rows:15,ashlar:!1,gap:3.5}},{mortar:"#b2a896",stones:[[192,181,163],[176,165,148],[162,153,138],[200,190,174]],opts:{rows:13,ashlar:!1,gap:4.5}},{mortar:"#696054",stones:[[126,114,99],[112,102,89],[140,126,109],[104,94,82]],opts:{rows:16,ashlar:!1,gap:3.5}}].map((r,a)=>{const{map:l,bumpMap:h}=Ts(1e3+a*137,r,r.opts);return{map:l,bumpMap:h,createMaterial(d=1,u=1){const c=l.clone(),f=h.clone();return c.repeat.set(d,u),f.repeat.set(d,u),c.needsUpdate=!0,f.needsUpdate=!0,new Mt({map:c,bumpMap:f,bumpScale:.08,roughness:.92,metalness:.02})}}}),e=ac(3001,"slate"),n=ac(3009,"tile"),o=[e,n],s=Ts(777,{mortar:"#887f70",stones:[[168,157,139],[154,144,127],[179,169,151],[146,137,121]]},{rows:18,ashlar:!0,gap:2.5});return{stones:t,roofs:o,churchStone:s,groundDetailBump:X1(),darkTimber:new Mt({color:4928805,roughness:.88,metalness:.02}),oakDoor:new Mt({color:3876376,roughness:.85,metalness:.05}),lintelStone:new Mt({color:10787465,roughness:.9,metalness:.02}),darkGlass:new Mt({color:1778730,roughness:.25,metalness:.35}),iron:new Mt({color:2500650,roughness:.55,metalness:.72}),shutterColors:[new Mt({color:3492666,roughness:.82}),new Mt({color:6044712,roughness:.82}),new Mt({color:3819862,roughness:.82})],belfryDark:new Mt({color:1381394,roughness:.95}),highlightLineMat:new I0({color:15052138,transparent:!0,opacity:.9}),...$1(),...Z1(),...J1(),...K1(),...j1(),...Q1(),...tg()}}function $1(){const i=Ii(220194),t=512,e=he(t,t),n=he(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#904847",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let _=0;_<65;_++){const b=i()*t,D=i()*t,F=36+i()*68,U=o.createRadialGradient(b,D,4,b,D,F),H=i()>.45;U.addColorStop(0,H?"rgba(164, 86, 80, 0.16)":"rgba(104, 48, 48, 0.18)"),U.addColorStop(1,"rgba(144, 72, 71, 0)"),o.fillStyle=U,o.fillRect(b-F,D-F,F*2,F*2)}for(let _=0;_<18e3;_++){const b=i()*t,D=i()*t,F=1.2+i()*3.1,U=i();U>.62?(o.fillStyle=`rgba(176, 98, 92, ${.22+i()*.25})`,s.fillStyle=`rgb(${200+Math.floor(i()*55)},${200+Math.floor(i()*55)},${200+Math.floor(i()*55)})`):U<.34?(o.fillStyle=`rgba(92, 42, 42, ${.25+i()*.28})`,s.fillStyle=`rgb(${40+Math.floor(i()*55)},${40+Math.floor(i()*55)},${40+Math.floor(i()*55)})`):(o.fillStyle=`rgba(146, 74, 72, ${.18+i()*.2})`,s.fillStyle=`rgb(${120+Math.floor(i()*45)},${120+Math.floor(i()*45)},${120+Math.floor(i()*45)})`),o.fillRect(b,D,F,F),s.fillRect(b,D,F,F)}const r=He(new de(e),!0),a=He(new de(n),!1),l=he(512,64),h=l.getContext("2d");h.fillStyle="#eee9dd",h.fillRect(0,0,512,64),h.fillStyle="#b9b09e",h.fillRect(0,0,512,5),h.fillRect(0,59,512,5);for(let _=16;_<512;_+=32)h.fillStyle="#6f645d",h.beginPath(),h.arc(_,32,6.5,0,Math.PI*2),h.fill(),h.fillStyle="#dfd8ca",h.beginPath(),h.arc(_,32,2.8,0,Math.PI*2),h.fill(),h.fillStyle="#7e736b",h.beginPath(),h.moveTo(_+16,22),h.lineTo(_+21,32),h.lineTo(_+16,42),h.lineTo(_+11,32),h.closePath(),h.fill();const d=He(new de(l),!0);d.repeat.set(9,1);const u=he(256,64),c=u.getContext("2d");c.clearRect(0,0,256,64),c.fillStyle="#efeae0",c.fillRect(0,0,256,36),c.fillStyle="#cfc7b7",c.fillRect(0,32,256,5),c.fillStyle="#efeae0";for(let _=0;_<256;_+=16)c.fillRect(_+2,36,9,19);const f=He(new de(u),!0);f.repeat.set(16,1);const g=he(512,384),x=he(512,384),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#6f472c",p.fillRect(0,0,512,384),m.fillStyle="#707070",m.fillRect(0,0,512,384);const S=32,y=512/S;for(let _=0;_<S;_++){const b=_*y,D=.88+i()*.24,F=Math.min(255,Math.round(126*D)),U=Math.min(255,Math.round(82*D)),H=Math.min(255,Math.round(52*D));p.fillStyle=`rgb(${F},${U},${H})`,p.fillRect(b+1,0,y-2.5,384),p.fillStyle="rgba(28, 16, 8, 0.55)",p.fillRect(b+y-2,0,2,384),m.fillStyle="#c8c8c8",m.fillRect(b+1,0,y-2.5,384),m.fillStyle="#242424",m.fillRect(b+y-2,0,2,384)}p.fillStyle="#26170d",p.fillRect(253,0,6,384);const v=p.createLinearGradient(0,310,0,384);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(20,14,10,0.38)"),p.fillStyle=v,p.fillRect(0,310,512,74),p.fillStyle="#737679";for(const _ of[76,300])p.fillRect(0,_,130,12),p.fillRect(382,_,130,12),p.fillStyle="#404244",p.fillRect(0,_+10,130,3),p.fillRect(382,_+10,130,3),p.fillStyle="#737679";const A=new de(g);A.colorSpace=dn,A.anisotropy=8;const T=new de(x),E=he(256,160),C=E.getContext("2d");C.clearRect(0,0,256,160),C.fillStyle="#9b9a94",C.beginPath(),C.moveTo(18,160),C.lineTo(14,108),C.quadraticCurveTo(40,74,82,82),C.quadraticCurveTo(118,52,162,66),C.quadraticCurveTo(212,58,224,106),C.quadraticCurveTo(240,132,236,160),C.closePath(),C.fill();for(let _=0;_<900;_++){const b=20+i()*210,D=65+i()*94;C.fillStyle=i()>.5?"rgba(215,212,202,0.12)":"rgba(65,64,60,0.16)",C.fillRect(b,D,2.5,2.5)}const w=new de(E);return w.colorSpace=dn,{c01Stucco:{map:r,bumpMap:a},c01FriezeMat:new Mt({map:d,roughness:.88,metalness:0}),c01DentilMat:new Mt({map:f,transparent:!0,alphaTest:.25,roughness:.85,metalness:0}),c01CreamPlaster:new Mt({color:15525852,roughness:.85,metalness:.01}),c01WarmWood:new Mt({color:8080170,roughness:.72,metalness:.04}),c01BlueTrim:new Mt({color:2506598,roughness:.8,metalness:.05}),c01GarageGateMat:new Mt({map:A,bumpMap:T,bumpScale:.06,roughness:.78,metalness:.06}),c01WeatheredPatchMat:new Mt({map:w,transparent:!0,depthWrite:!1,roughness:.96,metalness:0}),c01PlaqueMat:q1()}}function q1(){const i=he(128,84),t=i.getContext("2d");t.fillStyle="#f2ead8",t.fillRect(0,0,128,84),t.strokeStyle="#3d5875",t.lineWidth=6,t.strokeRect(5,5,118,74),t.fillStyle="#2d455e",t.font="bold 28px Georgia, serif",t.textAlign="center",t.fillText("Nº 22",64,52);const e=new de(i);return e.colorSpace=dn,new Mt({map:e,roughness:.55,metalness:.05})}function Z1(){const i=Ii(2101894),t=512,e=he(t,t),n=he(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#aba69a",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[140,144,148],[154,152,144],[168,159,142],[176,158,128],[130,134,138],[162,160,152]];let a=0;for(;a<t;){const W=18+Math.floor(i()*19),L=2.6+i()*1.4;let Y=-i()*44;for(;Y<t+44;){const Q=22+i()*54,at=(i()-.5)*4.5,pt=(i()-.5)*2.5,Ot=r[Math.floor(i()*r.length)],Pt=.88+i()*.22,Lt=Math.min(255,Math.max(0,Math.round(Ot[0]*Pt))),$t=Math.min(255,Math.max(0,Math.round(Ot[1]*Pt))),Te=Math.min(255,Math.max(0,Math.round(Ot[2]*Pt))),we=Math.round(148+i()*92),Ce=Ee=>{const se=Y+Ee+L*.5,Ke=a+pt+L*.5,Tt=Math.max(10,Q-L),re=Math.max(10,W-L+at),De=2.5+i()*3.5;o.beginPath(),o.roundRect(se,Ke,Tt,re,De),o.fillStyle=`rgb(${Lt},${$t},${Te})`,o.fill();const Le=o.createLinearGradient(se,Ke,se,Ke+re);Le.addColorStop(0,"rgba(255,252,242,0.14)"),Le.addColorStop(.68,"rgba(0,0,0,0)"),Le.addColorStop(1,"rgba(22,22,20,0.24)"),o.fillStyle=Le,o.fill(),s.beginPath(),s.roundRect(se,Ke,Tt,re,De),s.fillStyle=`rgb(${we},${we},${we})`,s.fill()};Ce(0),Y<0&&Ce(t),Y+Q>t&&Ce(-t),Y+=Q}a+=W}for(let W=0;W<4200;W++){const L=i()*t,Y=i()*t,Q=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${Q})`:`rgba(26,26,24,${Q})`,o.fillRect(L,Y,1.6,1.6)}const l=He(new de(e),!0),h=He(new de(n),!1),d=he(512,512),u=he(512,512),c=d.getContext("2d"),f=u.getContext("2d");c.fillStyle="#363f47",c.fillRect(0,0,512,512),f.fillStyle="#404040",f.fillRect(0,0,512,512);const g=20,x=14,p=512/g,m=512/x;for(let W=0;W<x;W++)for(let L=0;L<g;L++){const Y=L*p,Q=W*m,at=.88+i()*.24,pt=Math.round(62*at),Ot=Math.round(72*at),Pt=Math.round(80*at),Lt=c.createLinearGradient(Y,Q,Y+p,Q);Lt.addColorStop(0,`rgb(${pt-14},${Ot-15},${Pt-16})`),Lt.addColorStop(.5,`rgb(${pt+12},${Ot+14},${Pt+16})`),Lt.addColorStop(1,`rgb(${pt-16},${Ot-17},${Pt-18})`),c.fillStyle=Lt,c.fillRect(Y,Q,p,m-1.5),c.fillStyle="rgba(12,16,20,0.48)",c.fillRect(Y,Q+m-3,p,3);const $t=f.createLinearGradient(Y,Q,Y+p,Q);$t.addColorStop(0,"#363636"),$t.addColorStop(.5,"#e8e8e8"),$t.addColorStop(1,"#363636"),f.fillStyle=$t,f.fillRect(Y,Q,p,m-2)}const S=He(new de(d),!0),y=He(new de(u),!1),v=he(256,256),A=he(256,256),T=v.getContext("2d"),E=A.getContext("2d");T.fillStyle="#703d24",T.fillRect(0,0,256,256),E.fillStyle="#404040",E.fillRect(0,0,256,256);const C=28,w=256/C;for(let W=0;W<C;W++){const L=W*w,Y=.9+i()*.2;T.fillStyle=`rgb(${Math.round(145*Y)},${Math.round(82*Y)},${Math.round(52*Y)})`,T.fillRect(0,L+1,256,w-2.2),T.fillStyle="rgba(32,14,8,0.55)",T.fillRect(0,L+w-1.8,256,1.8),E.fillStyle="#d4d4d4",E.fillRect(0,L+1,256,w-2.2)}const _=new de(v);_.colorSpace=dn;const b=new de(A),D=he(256,128),F=D.getContext("2d");F.fillStyle="#788e71",F.fillRect(0,0,256,128);for(let W=0;W<20;W++){const L=W*6.4,Y=.92+i()*.16;F.fillStyle=`rgb(${Math.round(142*Y)},${Math.round(166*Y)},${Math.round(134*Y)})`,F.fillRect(0,L+.8,256,4.4),F.fillStyle="rgba(42,56,38,0.45)",F.fillRect(0,L+5.2,256,1.2)}F.fillStyle="#5c6b56",F.fillRect(52,0,5,128),F.fillRect(199,0,5,128);const U=new de(D);U.colorSpace=dn;const H=he(256,256),V=H.getContext("2d");V.fillStyle="#c97324",V.fillRect(0,0,256,256);const O=12,B=256/O;for(let W=0;W<O;W++){const L=.9+i()*.2;V.fillStyle=`rgb(${Math.min(255,Math.round(201*L))},${Math.min(255,Math.round(115*L))},${Math.min(255,Math.round(36*L))})`,V.fillRect(W*B+1,0,B-2.2,256),V.fillStyle="rgba(72, 34, 10, 0.42)",V.fillRect(W*B+B-2.2,0,2.2,256)}const X=new de(H);X.colorSpace=dn,X.wrapS=Gi,X.wrapT=Gi;const tt=he(512,512),it=he(512,512),lt=tt.getContext("2d"),J=it.getContext("2d");lt.fillStyle="#9fa19e",lt.fillRect(0,0,512,512),J.fillStyle="#808080",J.fillRect(0,0,512,512);for(let W=0;W<85;W++){const L=i()*512,Y=i()*512,Q=32+i()*88,at=lt.createRadialGradient(L,Y,4,L,Y,Q),pt=i()>.5?"rgba(195,197,192,0.14)":i()>.35?"rgba(118,120,115,0.16)":"rgba(92,102,80,0.10)";at.addColorStop(0,pt),at.addColorStop(1,"rgba(0,0,0,0)"),lt.fillStyle=at,lt.fillRect(L-Q,Y-Q,Q*2,Q*2)}for(let W=0;W<42;W++){const L=i()*512,Y=2+i()*9,Q=90+i()*280,at=i()*(512-Q*.3),pt=lt.createLinearGradient(L,at,L,at+Q);pt.addColorStop(0,"rgba(72,74,70,0.16)"),pt.addColorStop(.7,"rgba(72,74,70,0.06)"),pt.addColorStop(1,"rgba(0,0,0,0)"),lt.fillStyle=pt,lt.fillRect(L,at,Y,Q)}for(let W=0;W<4600;W++){const L=i()*512,Y=i()*512,Q=.04+i()*.07;lt.fillStyle=i()>.5?`rgba(232,232,228,${Q})`:`rgba(54,55,52,${Q})`,lt.fillRect(L,Y,1.8,1.8);const at=Math.round(108+i()*44);J.fillStyle=`rgb(${at},${at},${at})`,J.fillRect(L,Y,1.8,1.8)}const k=He(new de(tt),!0),rt=He(new de(it),!1),K=he(512,512),ht=he(512,512),vt=K.getContext("2d"),It=ht.getContext("2d");vt.fillStyle="#9b9992",vt.fillRect(0,0,512,512),It.fillStyle="#808080",It.fillRect(0,0,512,512);for(let W=0;W<70;W++){const L=i()*512,Y=i()*512,Q=28+i()*76,at=vt.createRadialGradient(L,Y,4,L,Y,Q);at.addColorStop(0,i()>.5?"rgba(182,178,168,0.16)":"rgba(98,96,88,0.15)"),at.addColorStop(1,"rgba(0,0,0,0)"),vt.fillStyle=at,vt.fillRect(L-Q,Y-Q,Q*2,Q*2)}for(let W=0;W<5200;W++){const L=i()*512,Y=i()*512,Q=.04+i()*.06;vt.fillStyle=i()>.5?`rgba(220,218,210,${Q})`:`rgba(52,50,46,${Q})`,vt.fillRect(L,Y,2,2);const at=Math.round(104+i()*52);It.fillStyle=`rgb(${at},${at},${at})`,It.fillRect(L,Y,2,2)}const bt=He(new de(K),!0),Rt=He(new de(ht),!1),xt=he(256,256),$=xt.getContext("2d");$.fillStyle="#5e493e",$.fillRect(0,0,256,256);const I=4,ft=256/I;for(let W=0;W<I;W++)for(let L=0;L<I;L++){const Y=.91+i()*.16,Q=Math.min(255,Math.round(200*Y)),at=Math.min(255,Math.round(122*Y)),pt=Math.min(255,Math.round(82*Y));$.fillStyle=`rgb(${Q},${at},${pt})`,$.fillRect(L*ft+3,W*ft+3,ft-6,ft-6),$.fillStyle="rgba(255,220,190,0.08)",$.fillRect(L*ft+4,W*ft+4,ft-8,8)}const dt=He(new de(xt),!0);dt.repeat.set(3.5,2.2);const St=he(512,512),At=he(512,512),Nt=St.getContext("2d"),Ft=At.getContext("2d");Nt.fillStyle="#564f47",Nt.fillRect(0,0,512,512),Ft.fillStyle="#383838",Ft.fillRect(0,0,512,512);const N=16,R=11,nt=512/N,gt=512/R;for(let W=0;W<R;W++)for(let L=0;L<N;L++){const Y=L*nt,Q=W*gt,at=.88+i()*.24,pt=Math.round(132*at),Ot=Math.round(122*at),Pt=Math.round(112*at),Lt=Nt.createLinearGradient(Y,Q,Y+nt,Q);Lt.addColorStop(0,`rgb(${pt-24},${Ot-22},${Pt-20})`),Lt.addColorStop(.48,`rgb(${pt+16},${Ot+14},${Pt+12})`),Lt.addColorStop(1,`rgb(${pt-26},${Ot-24},${Pt-22})`),Nt.fillStyle=Lt,Nt.fillRect(Y,Q,nt-1,gt-2),i()>.78&&(Nt.fillStyle=`rgba(98,108,68,${.12+i()*.16})`,Nt.fillRect(Y+3,Q+2,nt*.55,gt*.5)),Nt.fillStyle="rgba(22,18,15,0.52)",Nt.fillRect(Y,Q+gt-3.5,nt,3.5);const $t=Ft.createLinearGradient(Y,Q,Y+nt,Q);$t.addColorStop(0,"#444444"),$t.addColorStop(.5,"#e8e8e8"),$t.addColorStop(1,"#444444"),Ft.fillStyle=$t,Ft.fillRect(Y,Q,nt-1,gt-2)}const yt=He(new de(St),!0),mt=He(new de(At),!1),Xt=he(256,256),Dt=Xt.getContext("2d");Dt.fillStyle="#382a20",Dt.fillRect(0,0,256,256),Dt.fillStyle="#dcdad2",Dt.fillRect(14,14,228,228);for(const W of[14,134]){const Y=Dt.createLinearGradient(W,0,W+108,0);Y.addColorStop(0,"#bebcb4"),Y.addColorStop(.18,"#eceae3"),Y.addColorStop(.36,"#cbcac2"),Y.addColorStop(.54,"#f0eee8"),Y.addColorStop(.72,"#c8c6be"),Y.addColorStop(.88,"#e8e6de"),Y.addColorStop(1,"#b6b4ac"),Dt.fillStyle=Y,Dt.fillRect(W,14,108,228);const Q=Dt.createLinearGradient(0,14,0,74);Q.addColorStop(0,"rgba(60,64,70,0.22)"),Q.addColorStop(1,"rgba(60,64,70,0)"),Dt.fillStyle=Q,Dt.fillRect(W,14,108,60)}Dt.fillStyle="#3a2b20",Dt.fillRect(122,10,12,236);const Wt=new de(Xt);Wt.colorSpace=dn;const ee=he(512,512),Ct=he(512,512),zt=ee.getContext("2d"),Gt=Ct.getContext("2d");zt.fillStyle="#7b7466",zt.fillRect(0,0,512,512),Gt.fillStyle="#383838",Gt.fillRect(0,0,512,512);const le=[[168,162,148],[182,174,158],[152,146,134],[175,166,148],[142,138,126]];let Ht=0;for(;Ht<512;){const W=48+Math.floor(i()*34);let L=-i()*48;for(;L<560;){const Y=52+i()*68,Q=le[Math.floor(i()*le.length)],at=.9+i()*.18,pt=Ot=>{const Pt=L+Ot+3,Lt=Ht+3,$t=Math.max(20,Y-6),Te=Math.max(20,W-6);zt.beginPath(),zt.moveTo(Pt+i()*6,Lt+i()*5),zt.lineTo(Pt+$t-i()*6,Lt+i()*5),zt.lineTo(Pt+$t-i()*5,Lt+Te-i()*6),zt.lineTo(Pt+i()*5,Lt+Te-i()*6),zt.closePath(),zt.fillStyle=`rgb(${Math.round(Q[0]*at)},${Math.round(Q[1]*at)},${Math.round(Q[2]*at)})`,zt.fill(),Gt.beginPath(),Gt.roundRect(Pt,Lt,$t,Te,6);const we=Math.round(150+i()*70);Gt.fillStyle=`rgb(${we},${we},${we})`,Gt.fill()};pt(0),L<0&&pt(512),L+Y>512&&pt(-512),L+=Y}Ht+=W}const ut=He(new de(ee),!0),Ut=He(new de(Ct),!1),Bt=he(512,512),G=Bt.getContext("2d");G.fillStyle="#5a8e36",G.fillRect(0,0,512,512);for(let W=0;W<8;W++)G.fillStyle=W%2===0?"rgba(116,166,64,0.16)":"rgba(54,96,30,0.14)",G.fillRect(W*64,0,64,512);for(let W=0;W<45;W++){const L=i()*512,Y=i()*512,Q=35+i()*75,at=G.createRadialGradient(L,Y,4,L,Y,Q);at.addColorStop(0,i()>.5?"rgba(128,176,66,0.14)":"rgba(48,88,28,0.14)"),at.addColorStop(1,"rgba(0,0,0,0)"),G.fillStyle=at,G.fillRect(L-Q,Y-Q,Q*2,Q*2)}for(let W=0;W<6e3;W++){const L=i()*512,Y=i()*512;G.fillStyle=i()>.48?"rgba(148,198,82,0.22)":"rgba(38,72,22,0.24)",G.fillRect(L,Y,1.5+i()*2,2.5+i()*4.5)}const ct=He(new de(Bt),!0),Z=he(512,512),st=he(512,512),et=Z.getContext("2d"),_t=st.getContext("2d");et.fillStyle="#243a1a",et.fillRect(0,0,512,512),_t.fillStyle="#404040",_t.fillRect(0,0,512,512);const Et=["#1e3d14","#2d591e","#3e7326","#579231","#6fa83d"];for(let W=0;W<2400;W++){const L=i()*512,Y=i()*512,Q=7+i()*14,at=(pt,Ot)=>{et.save(),et.translate(L+pt,Y+Ot),et.rotate(i()*Math.PI*2),et.fillStyle=Et[Math.floor(i()*Et.length)],et.beginPath(),et.moveTo(0,-Q),et.bezierCurveTo(Q*.9,-Q*.35,Q*.85,Q*.72,0,Q*.95),et.bezierCurveTo(-Q*.85,Q*.72,-Q*.9,-Q*.35,0,-Q),et.fill(),et.restore();const Pt=130+Math.floor(i()*115);_t.fillStyle=`rgb(${Pt},${Pt},${Pt})`,_t.beginPath(),_t.arc(L+pt,Y+Ot,Q*.65,0,Math.PI*2),_t.fill()};at(0,0),L<20&&at(512,0),L>492&&at(-512,0),Y<20&&at(0,512),Y>492&&at(0,-512)}const te=He(new de(Z),!0),Yt=He(new de(st),!1),qt=he(512,512),fe=he(512,512),Jt=qt.getContext("2d"),ae=fe.getContext("2d");Jt.clearRect(0,0,512,512),ae.fillStyle="#404040",ae.fillRect(0,0,512,512);for(let W=0;W<1800;W++){const L=i()*Math.PI*2,Y=Math.pow(i(),.68)*198,Q=256+Math.cos(L)*Y*(1+.12*Math.sin(L*3)),at=256+Math.sin(L)*Y*(.94+.1*Math.cos(L*2));if(Q<26||Q>486||at<26||at>486)continue;const pt=9+i()*16,Ot=Et[Math.floor(i()*Et.length)];Jt.save(),Jt.translate(Q,at),Jt.rotate(i()*Math.PI*2),Jt.fillStyle=Ot,Jt.beginPath(),Jt.moveTo(0,-pt),Jt.lineTo(pt*.42,-pt*.25),Jt.lineTo(pt*.95,-pt*.05),Jt.lineTo(pt*.52,pt*.45),Jt.lineTo(0,pt*.92),Jt.lineTo(-pt*.52,pt*.45),Jt.lineTo(-pt*.95,-pt*.05),Jt.lineTo(-pt*.42,-pt*.25),Jt.closePath(),Jt.fill(),Jt.restore();const Pt=135+Math.floor(i()*110);ae.fillStyle=`rgb(${Pt},${Pt},${Pt})`,ae.beginPath(),ae.arc(Q,at,pt*.6,0,Math.PI*2),ae.fill()}const ye=new de(qt);ye.colorSpace=dn,ye.anisotropy=8;const ne=new de(fe),ie=he(512,512),pe=he(512,512),Re=ie.getContext("2d"),kt=pe.getContext("2d");Re.fillStyle="#574b3f",Re.fillRect(0,0,512,512),kt.fillStyle="#888888",kt.fillRect(0,0,512,512);for(let W=0;W<160;W++){const L=i()*512,Y=3+i()*11,Q=i()>.35;Re.fillStyle=Q?`rgba(38,31,24,${.32+i()*.36})`:`rgba(116,104,88,${.18+i()*.25})`,kt.fillStyle=Q?"rgb(42,42,42)":"rgb(185,185,185)";let at=L;for(let pt=0;pt<512;pt+=22)at+=(i()-.5)*6,Re.fillRect(at,pt,Y,24),kt.fillRect(at,pt,Y,24)}const Se=He(new de(ie),!0),xe=He(new de(pe),!1),Pe=he(512,512),Xe=he(512,512),wt=Pe.getContext("2d"),Zt=Xe.getContext("2d");wt.clearRect(0,0,512,512),Zt.fillStyle="#404040",Zt.fillRect(0,0,512,512),wt.strokeStyle="rgba(58,44,30,0.65)",wt.lineWidth=5;for(let W=0;W<8;W++){const L=W/8*Math.PI*2+i()*.4;wt.beginPath(),wt.moveTo(256,256),wt.quadraticCurveTo(256+Math.cos(L+.2)*90,256+Math.sin(L+.2)*90,256+Math.cos(L)*180,256+Math.sin(L)*180),wt.stroke()}const oe=["#2f5a18","#467b21","#5f9a2b","#79b437","#90c447"];for(let W=0;W<650;W++){const L=i()*Math.PI*2,Y=Math.pow(i(),.58)*234,Q=256+Math.cos(L)*Y*(1+.14*Math.cos(L*4)),at=256+Math.sin(L)*Y*(1+.12*Math.sin(L*3));if(Q<12||Q>500||at<12||at>500)continue;const pt=13+i()*17,Ot=7+i()*10,Pt=oe[Math.floor(i()*oe.length)];wt.save(),wt.translate(Q,at),wt.rotate(i()*Math.PI*2),wt.fillStyle=Pt,wt.beginPath(),wt.ellipse(0,0,pt,Ot,0,0,Math.PI*2),wt.fill(),wt.strokeStyle="rgba(28,50,14,0.22)",wt.lineWidth=1.2,wt.beginPath(),wt.moveTo(-pt*.85,0),wt.lineTo(pt*.85,0),wt.stroke(),wt.restore();const Lt=140+Math.floor(i()*105);Zt.fillStyle=`rgb(${Lt},${Lt},${Lt})`,Zt.beginPath(),Zt.arc(Q,at,pt*.6,0,Math.PI*2),Zt.fill()}const Ae=new de(Pe);Ae.colorSpace=dn,Ae.anisotropy=8;const Ge=new de(Xe),Fe=he(256,256),P=Fe.getContext("2d");P.clearRect(0,0,256,256);for(let W=0;W<180;W++){const L=i()*Math.PI*2,Y=Math.pow(i(),.7)*108,Q=128+Math.cos(L)*Y,at=128+Math.sin(L)*Y;P.fillStyle=Et[Math.floor(i()*3)],P.beginPath(),P.ellipse(Q,at,8+i()*6,6+i()*4,i()*Math.PI,0,Math.PI*2),P.fill()}const j=["#8f62a8","#a97ec2","#c29ed6"];for(let W=0;W<240;W++){const L=i()*Math.PI*2,Y=Math.pow(i(),.65)*98,Q=128+Math.cos(L)*Y,at=120+Math.sin(L)*Y*.92;P.fillStyle=j[Math.floor(i()*j.length)],P.beginPath(),P.arc(Q,at,4+i()*5.5,0,Math.PI*2),P.fill()}const ot=new de(Fe);return ot.colorSpace=dn,ot.anisotropy=4,{c14Stone:{map:l,bumpMap:h},c14DarkRoof:{map:S,bumpMap:y},c14GreyPlaster:{map:k,bumpMap:rt},c14BridgeTileRoof:{map:yt,bumpMap:mt},c14CutStone:new Mt({color:11249046,roughness:.87,metalness:.02}),c14ConcreteRamp:new Mt({map:bt,bumpMap:Rt,bumpScale:.06,roughness:.92,metalness:.01}),c14TerracottaTile:new Mt({map:dt,roughness:.8,metalness:.02}),c14CurtainWindow:new Mt({map:Wt,roughness:.48,metalness:.08}),c14Flagstone:new Mt({map:ut,bumpMap:Ut,bumpScale:.07,roughness:.94,metalness:.01}),c14GardenGrass:new Mt({map:ct,roughness:.94,metalness:0}),c14IvyWallMat:new Mt({map:te,bumpMap:Yt,bumpScale:.1,roughness:.9,metalness:0}),c14GardenIvyCard:new Mt({map:ye,bumpMap:ne,bumpScale:.08,alphaTest:.25,transparent:!1,side:yn,roughness:.86,metalness:0}),c14TreeBark:new Mt({map:Se,bumpMap:xe,bumpScale:.14,roughness:.95,metalness:0}),c14TreeLeafCard:new Mt({map:Ae,bumpMap:Ge,bumpScale:.07,alphaTest:.3,transparent:!1,side:yn,roughness:.84,metalness:0}),c14LilacBloomCard:new Mt({map:ot,alphaTest:.25,transparent:!1,side:yn,roughness:.82,metalness:0}),c14RusticRailWood:new Mt({color:5388583,roughness:.9,metalness:.02}),c14WarmSlats:new Mt({map:_,bumpMap:b,bumpScale:.05,roughness:.78,metalness:.02}),c14SageBlind:new Mt({map:U,roughness:.84,metalness:0}),c14SteelFlue:new Mt({color:14476266,metalness:.85,roughness:.22}),c14BlueBeam:new Mt({color:6782144,roughness:.72,metalness:.04}),c14BlueUnderside:new Mt({color:9017796,roughness:.86,metalness:.01}),c14HoneyWood:new Mt({map:X,roughness:.68,metalness:.04}),c14TimberLintel:new Mt({color:8147762,roughness:.86,metalness:.02}),c14SkylightGlass:new Mt({color:7308700,roughness:.16,metalness:.55}),c14CypressGreen:new Mt({color:3496232,roughness:.88,metalness:0}),c14FlowerMix:new Mt({color:13383730,roughness:.82,metalness:0}),c14FlowerViolet:new Mt({color:9063308,roughness:.82,metalness:0}),c14DoghouseBlue:new Mt({color:2779573,roughness:.7,metalness:.04})}}function J1(){const i=Ii(1101894),t=512,e=he(t,t),n=he(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#dec18d",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let V=0;V<60;V++){const O=i()*t,B=i()*t,X=42+i()*78,tt=o.createRadialGradient(O,B,4,O,B,X),it=i()>.45;tt.addColorStop(0,it?"rgba(232, 208, 162, 0.14)":"rgba(196, 162, 110, 0.14)"),tt.addColorStop(1,"rgba(222, 193, 141, 0)"),o.fillStyle=tt,o.fillRect(O-X,B-X,X*2,X*2)}for(let V=0;V<6e3;V++){const O=i()*t,B=i()*t,X=1+i()*1.8,tt=.04+i()*.07;o.fillStyle=i()>.5?`rgba(244, 228, 192, ${tt})`:`rgba(176, 144, 96, ${tt})`,o.fillRect(O,B,X,X);const it=i()>.5?138+Math.floor(i()*24):108+Math.floor(i()*20);s.fillStyle=`rgb(${it},${it},${it})`,s.fillRect(O,B,X,X)}const r=He(new de(e),!0),a=He(new de(n),!1),l=512,h=he(l,l),d=he(l,l),u=h.getContext("2d"),c=d.getContext("2d");u.fillStyle="#9f8f74",u.fillRect(0,0,l,l),c.fillStyle="#3c3c3c",c.fillRect(0,0,l,l);const f=[[176,151,112],[194,168,125],[160,138,104],[184,158,116],[145,126,97],[202,179,138]];let g=0;for(;g<l;){const V=17+Math.floor(i()*19),O=2.4+i()*1.4;let B=-i()*44;for(;B<l+44;){const X=20+i()*52,tt=(i()-.5)*4.2,it=(i()-.5)*2.4,lt=f[Math.floor(i()*f.length)],J=.88+i()*.22,k=Math.min(255,Math.max(0,Math.round(lt[0]*J))),rt=Math.min(255,Math.max(0,Math.round(lt[1]*J))),K=Math.min(255,Math.max(0,Math.round(lt[2]*J))),ht=Math.round(145+i()*95),vt=It=>{const bt=B+It+O*.5,Rt=g+it+O*.5,xt=Math.max(10,X-O),$=Math.max(10,V-O+tt),I=2.2+i()*3.2;u.beginPath(),u.roundRect(bt,Rt,xt,$,I),u.fillStyle=`rgb(${k},${rt},${K})`,u.fill();const ft=u.createLinearGradient(bt,Rt,bt,Rt+$);ft.addColorStop(0,"rgba(255,248,228,0.16)"),ft.addColorStop(.68,"rgba(0,0,0,0)"),ft.addColorStop(1,"rgba(38,28,16,0.24)"),u.fillStyle=ft,u.fill(),c.beginPath(),c.roundRect(bt,Rt,xt,$,I),c.fillStyle=`rgb(${ht},${ht},${ht})`,c.fill()};vt(0),B<0&&vt(l),B+X>l&&vt(-l),B+=X}g+=V}for(let V=0;V<4200;V++){const O=i()*l,B=i()*l,X=.04+i()*.07;u.fillStyle=i()>.5?`rgba(255,248,228,${X})`:`rgba(42,32,18,${X})`,u.fillRect(O,B,1.6,1.6)}const x=He(new de(h),!0),p=He(new de(d),!1),m=he(512,64),S=m.getContext("2d");S.fillStyle="#f1eee6",S.fillRect(0,0,512,64),S.fillStyle="#cbc5b8",S.fillRect(0,0,512,5),S.fillRect(0,59,512,5);for(let V=0;V<512;V+=32)S.fillStyle="#d5cfc2",S.beginPath(),S.moveTo(V+16,14),S.lineTo(V+28,32),S.lineTo(V+16,50),S.lineTo(V+4,32),S.closePath(),S.fill(),S.fillStyle="#f1eee6",S.beginPath(),S.arc(V+16,32,5,0,Math.PI*2),S.fill();const y=He(new de(m),!0);y.repeat.set(10,1);const v=he(256,64),A=v.getContext("2d");A.clearRect(0,0,256,64),A.fillStyle="#f1eee6",A.fillRect(0,0,256,30),A.fillStyle="#cbc5b8",A.fillRect(0,26,256,4);for(let V=0;V<256;V+=14)A.fillStyle="#f1eee6",A.fillRect(V+2,30,8,24),A.fillStyle="#b9b2a4",A.fillRect(V+2,52,8,4);const T=He(new de(v),!0);T.repeat.set(20,1);const E=he(512,384),C=E.getContext("2d"),w=C.createLinearGradient(0,0,0,384);w.addColorStop(0,"#475662"),w.addColorStop(.28,"#627380"),w.addColorStop(.65,"#8495a1"),w.addColorStop(1,"#7a8b96"),C.fillStyle=w,C.fillRect(0,0,512,384);const _=C.createLinearGradient(0,0,88,0);_.addColorStop(0,"#8c9da9"),_.addColorStop(1,"rgba(71, 86, 98, 0)"),C.fillStyle=_,C.fillRect(0,0,88,384);const b=C.createLinearGradient(512,0,424,0);b.addColorStop(0,"#8c9da9"),b.addColorStop(1,"rgba(71, 86, 98, 0)"),C.fillStyle=b,C.fillRect(424,0,88,384),C.fillStyle="rgba(22, 30, 36, 0.35)",C.fillRect(72,118,368,266);for(const V of[104,294]){C.fillStyle="#2a1d15",C.fillRect(V,128,114,256),C.fillStyle="#172028",C.fillRect(V+12,146,41,148),C.fillRect(V+61,146,41,148);const O=C.createLinearGradient(V+12,146,V+53,294);O.addColorStop(0,"rgba(160,185,205,0.16)"),O.addColorStop(.5,"rgba(255,255,255,0.03)"),O.addColorStop(1,"rgba(10,16,22,0)"),C.fillStyle=O,C.fillRect(V+12,146,41,148),C.fillRect(V+61,146,41,148),C.fillStyle="#2a1d15",C.fillRect(V+12,222,90,6),C.fillStyle="#221710",C.fillRect(V+14,308,86,62)}C.fillStyle="#53626d",C.fillRect(218,118,76,266);const D=new de(E);D.colorSpace=dn,D.anisotropy=8;const F=he(128,64),U=F.getContext("2d");U.fillStyle="#e2d7c2",U.fillRect(0,0,128,64),U.strokeStyle="#9c9282",U.lineWidth=4,U.strokeRect(3,3,122,58),U.fillStyle="#2c241d",U.font="bold 38px Georgia, serif",U.textAlign="center",U.textBaseline="middle",U.fillText("11A",64,34);const H=new de(F);return H.colorSpace=dn,{c12OchrePlaster:{map:r,bumpMap:a},c12WarmStone:{map:x,bumpMap:p},c12WhiteTrim:new Mt({color:15855334,roughness:.84,metalness:.01}),c12QuoinRed:new Mt({color:11025192,roughness:.86,metalness:.01}),c12RevealBlueGrey:new Mt({color:9281194,roughness:.88,metalness:.01}),c12ImpostaMat:new Mt({map:y,roughness:.84,metalness:.01}),c12DentilMat:new Mt({map:T,transparent:!0,alphaTest:.25,roughness:.84,metalness:0}),c12LoggiaVaultMat:new Mt({map:D,roughness:.78,metalness:.04}),c12Plaque11A:new Mt({map:H,roughness:.65,metalness:.02}),c12GutterMetal:new Mt({color:11975614,roughness:.42,metalness:.55}),c12DarkTimber:new Mt({color:4927519,roughness:.82,metalness:.03}),c12DoorStone:new Mt({color:11314326,roughness:.88,metalness:.02})}}function K1(){const i=Ii(401894),t=512,e=he(t,t),n=he(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#f1ede1",o.fillRect(0,0,t,t),s.fillStyle="#808080",s.fillRect(0,0,t,t);for(let U=0;U<55;U++){const H=i()*t,V=i()*t,O=44+i()*82,B=o.createRadialGradient(H,V,4,H,V,O),X=i()>.45;B.addColorStop(0,X?"rgba(255, 252, 244, 0.16)":"rgba(220, 213, 198, 0.16)"),B.addColorStop(1,"rgba(241, 237, 225, 0)"),o.fillStyle=B,o.fillRect(H-O,V-O,O*2,O*2)}for(let U=0;U<4500;U++){const H=i()*t,V=i()*t,O=1+i()*1.6,B=.03+i()*.05;o.fillStyle=i()>.5?`rgba(255,253,248,${B})`:`rgba(196,188,172,${B})`,o.fillRect(H,V,O,O);const X=i()>.5?136+Math.floor(i()*18):112+Math.floor(i()*16);s.fillStyle=`rgb(${X},${X},${X})`,s.fillRect(H,V,O,O)}const r=He(new de(e),!0),a=He(new de(n),!1),l=he(t,t),h=he(t,t),d=l.getContext("2d"),u=h.getContext("2d");d.fillStyle="#b77c69",d.fillRect(0,0,t,t),u.fillStyle="#808080",u.fillRect(0,0,t,t);for(let U=0;U<70;U++){const H=i()*t,V=i()*t,O=32+i()*64,B=d.createRadialGradient(H,V,4,H,V,O),X=i()>.45;B.addColorStop(0,X?"rgba(202, 146, 126, 0.2)":"rgba(150, 96, 80, 0.2)"),B.addColorStop(1,"rgba(183, 124, 105, 0)"),d.fillStyle=B,d.fillRect(H-O,V-O,O*2,O*2)}for(let U=0;U<14e3;U++){const H=i()*t,V=i()*t,O=1.2+i()*2.8,B=i();B>.62?(d.fillStyle=`rgba(216, 166, 146, ${.18+i()*.22})`,u.fillStyle=`rgb(${195+Math.floor(i()*50)},${195+Math.floor(i()*50)},${195+Math.floor(i()*50)})`):B<.35?(d.fillStyle=`rgba(128, 78, 66, ${.2+i()*.22})`,u.fillStyle=`rgb(${48+Math.floor(i()*48)},${48+Math.floor(i()*48)},${48+Math.floor(i()*48)})`):(d.fillStyle=`rgba(176, 118, 100, ${.16+i()*.16})`,u.fillStyle=`rgb(${120+Math.floor(i()*35)},${120+Math.floor(i()*35)},${120+Math.floor(i()*35)})`),d.fillRect(H,V,O,O),u.fillRect(H,V,O,O)}const c=He(new de(l),!0),f=He(new de(h),!1),g=he(256,256),x=g.getContext("2d");x.fillStyle="#8b684d",x.fillRect(0,0,256,256);const p=26,m=256/p;for(let U=0;U<p;U++){const H=U*m,V=.92+i()*.16;x.fillStyle=`rgb(${Math.round(150*V)},${Math.round(115*V)},${Math.round(88*V)})`,x.fillRect(0,H+1,256,m-2.2),x.fillStyle="rgba(42, 26, 16, 0.45)",x.fillRect(0,H+m-1.6,256,1.6)}const S=new de(g);S.colorSpace=dn;const y=he(256,384),v=y.getContext("2d");v.fillStyle="#cfc8bc",v.fillRect(0,0,256,384);const A=8,T=256/A;for(let U=0;U<A;U++){const H=.95+i()*.1;v.fillStyle=`rgb(${Math.round(207*H)},${Math.round(200*H)},${Math.round(188*H)})`,v.fillRect(U*T+1,0,T-2,384),v.fillStyle="rgba(85, 78, 68, 0.35)",v.fillRect(U*T+T-2,0,2,384)}v.fillStyle="rgba(55, 48, 40, 0.55)",v.fillRect(126,0,4,384),v.fillStyle="#33302d",v.fillRect(108,188,10,32),v.fillRect(138,188,10,32);const E=new de(y);E.colorSpace=dn;const C=he(256,128),w=C.getContext("2d");w.fillStyle="#efe6d4",w.fillRect(0,0,256,128),w.strokeStyle="#8a5f42",w.lineWidth=10,w.strokeRect(5,5,246,118),w.strokeStyle="#b98f6d",w.lineWidth=3,w.strokeRect(14,14,228,100),w.fillStyle="#5b3a24",w.font="italic bold 36px Georgia, serif",w.textAlign="center",w.textBaseline="middle",w.fillText("Casa",128,46),w.font="italic bold 42px Georgia, serif",w.fillText("Tomás",128,86);const _=new de(C);_.colorSpace=dn;const b=he(96,64),D=b.getContext("2d");D.fillStyle="#2d2a26",D.fillRect(0,0,96,64),D.strokeStyle="#dfd8ca",D.lineWidth=4,D.strokeRect(4,4,88,56),D.fillStyle="#f5f0e6",D.font="bold 40px Georgia, serif",D.textAlign="center",D.textBaseline="middle",D.fillText("4",48,34);const F=new de(b);return F.colorSpace=dn,{c15IvoryStucco:{map:r,bumpMap:a},c15SalmonPlinth:{map:c,bumpMap:f},c15EaveSoffit:new Mt({color:11893592,roughness:.86,metalness:.01}),c15CorbelWood:new Mt({color:6964784,roughness:.84,metalness:.02}),c15ColumnWhite:new Mt({color:16052712,roughness:.68,metalness:.02}),c15PorchConcrete:new Mt({color:11512220,roughness:.92,metalness:.02}),c15LightWood:new Mt({color:10187855,roughness:.78,metalness:.02}),c15RolledBlind:new Mt({map:S,roughness:.82,metalness:.02}),c15PaleDoor:new Mt({map:E,roughness:.76,metalness:.02}),c15NamePlaque:new Mt({map:_,roughness:.52,metalness:.04}),c15NumberPlaque:new Mt({map:F,roughness:.6,metalness:.08}),c15Foliage:new Mt({color:4548918,roughness:.88,metalness:0}),c15PotClay:new Mt({color:11556924,roughness:.85,metalness:.01})}}function j1(){const i=Ii(701894),t=512,e=he(t,t),n=he(t,t),o=e.getContext("2d"),s=n.getContext("2d");o.fillStyle="#8f887b",o.fillRect(0,0,t,t),s.fillStyle="#3c3c3c",s.fillRect(0,0,t,t);const r=[[148,144,132],[162,155,138],[134,132,124],[170,158,136],[122,120,114],[156,152,140]];let a=0;for(;a<t;){const I=18+Math.floor(i()*18),ft=2.5+i()*1.4;let dt=-i()*42;for(;dt<t+42;){const St=22+i()*50,At=(i()-.5)*4,Nt=(i()-.5)*2.2,Ft=r[Math.floor(i()*r.length)],N=.88+i()*.22,R=Math.min(255,Math.max(0,Math.round(Ft[0]*N))),nt=Math.min(255,Math.max(0,Math.round(Ft[1]*N))),gt=Math.min(255,Math.max(0,Math.round(Ft[2]*N))),yt=Math.round(145+i()*92),mt=Xt=>{const Dt=dt+Xt+ft*.5,Wt=a+Nt+ft*.5,ee=Math.max(10,St-ft),Ct=Math.max(10,I-ft+At),zt=2.5+i()*3.2;o.beginPath(),o.roundRect(Dt,Wt,ee,Ct,zt),o.fillStyle=`rgb(${R},${nt},${gt})`,o.fill();const Gt=o.createLinearGradient(Dt,Wt,Dt,Wt+Ct);Gt.addColorStop(0,"rgba(255,252,240,0.14)"),Gt.addColorStop(.68,"rgba(0,0,0,0)"),Gt.addColorStop(1,"rgba(22,22,18,0.24)"),o.fillStyle=Gt,o.fill(),s.beginPath(),s.roundRect(Dt,Wt,ee,Ct,zt),s.fillStyle=`rgb(${yt},${yt},${yt})`,s.fill()};mt(0),dt<0&&mt(t),dt+St>t&&mt(-t),dt+=St}a+=I}for(let I=0;I<4e3;I++){const ft=i()*t,dt=i()*t,St=.04+i()*.07;o.fillStyle=i()>.5?`rgba(255,250,238,${St})`:`rgba(26,24,20,${St})`,o.fillRect(ft,dt,1.6,1.6)}const l=He(new de(e),!0),h=He(new de(n),!1),d=he(512,512),u=he(512,512),c=d.getContext("2d"),f=u.getContext("2d");c.fillStyle="#5e6a73",c.fillRect(0,0,512,512),f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let I=0;I<60;I++){const ft=i()*512,dt=i()*512,St=36+i()*72,At=c.createRadialGradient(ft,dt,4,ft,dt,St);At.addColorStop(0,i()>.5?"rgba(116, 130, 140, 0.16)":"rgba(66, 76, 84, 0.18)"),At.addColorStop(1,"rgba(94, 106, 115, 0)"),c.fillStyle=At,c.fillRect(ft-St,dt-St,St*2,St*2)}for(let I=0;I<8e3;I++){const ft=i()*512,dt=i()*512,St=1+i()*2.2;c.fillStyle=i()>.5?"rgba(155,168,176,0.06)":"rgba(42,48,54,0.08)",c.fillRect(ft,dt,St,St);const At=i()>.5?145:108;f.fillStyle=`rgb(${At},${At},${At})`,f.fillRect(ft,dt,St,St)}const g=He(new de(d),!0),x=He(new de(u),!1),p=he(512,512),m=he(512,512),S=p.getContext("2d"),y=m.getContext("2d");S.fillStyle="#d79944",S.fillRect(0,0,512,512),y.fillStyle="#808080",y.fillRect(0,0,512,512);for(let I=0;I<65;I++){const ft=i()*512,dt=i()*512,St=40+i()*80,At=S.createRadialGradient(ft,dt,4,ft,dt,St);At.addColorStop(0,i()>.45?"rgba(232, 174, 88, 0.18)":"rgba(182, 122, 46, 0.18)"),At.addColorStop(1,"rgba(215, 153, 68, 0)"),S.fillStyle=At,S.fillRect(ft-St,dt-St,St*2,St*2)}for(let I=0;I<6e3;I++){const ft=i()*512,dt=i()*512;S.fillStyle=i()>.5?"rgba(248, 214, 150, 0.06)":"rgba(148, 96, 30, 0.07)",S.fillRect(ft,dt,1.6,1.6);const St=i()>.5?140:112;y.fillStyle=`rgb(${St},${St},${St})`,y.fillRect(ft,dt,1.6,1.6)}const v=He(new de(p),!0),A=He(new de(m),!1),T=he(512,512),E=he(512,512),C=T.getContext("2d"),w=E.getContext("2d");C.fillStyle="#9e8874",C.fillRect(0,0,512,512),w.fillStyle="#404040",w.fillRect(0,0,512,512);const _=22,b=12,D=512/_,F=512/b;for(let I=0;I<b;I++)for(let ft=0;ft<_;ft++){const dt=ft*D,St=I*F,At=.88+i()*.24,Nt=Math.min(255,Math.round(158*At)),Ft=Math.min(255,Math.round(136*At)),N=Math.min(255,Math.round(116*At)),R=C.createLinearGradient(dt,St,dt+D,St);R.addColorStop(0,`rgb(${Nt-28},${Ft-24},${N-22})`),R.addColorStop(.5,`rgb(${Math.min(255,Nt+18)},${Math.min(255,Ft+16)},${Math.min(255,N+14)})`),R.addColorStop(1,`rgb(${Nt-32},${Ft-28},${N-25})`),C.fillStyle=R,C.fillRect(dt,St,D,F-1.8),C.fillStyle="rgba(42,32,22,0.52)",C.fillRect(dt,St+F-3.2,D,3.2);const nt=w.createLinearGradient(dt,St,dt+D,St);nt.addColorStop(0,"#2e2e2e"),nt.addColorStop(.5,"#f0f0f0"),nt.addColorStop(1,"#2e2e2e"),w.fillStyle=nt,w.fillRect(dt,St,D,F-2.2)}const U=He(new de(T),!0),H=He(new de(E),!1),V=he(256,64),O=V.getContext("2d");O.fillStyle="#33261e",O.fillRect(0,0,256,64),O.fillStyle="#8d4124",O.fillRect(8,8,240,48),O.strokeStyle="#c97848",O.lineWidth=3,O.strokeRect(14,14,228,36);const B=new de(V);B.colorSpace=dn;const X=he(256,256),tt=X.getContext("2d");tt.fillStyle="#8b7b69",tt.fillRect(0,0,256,256);const it=12,lt=256/it;for(let I=0;I<it;I++){const ft=.85+i()*.28;tt.fillStyle=`rgb(${Math.round(138*ft)},${Math.round(122*ft)},${Math.round(104*ft)})`,tt.fillRect(I*lt+1,0,lt-2.2,256),tt.fillStyle="rgba(38,30,22,0.58)",tt.fillRect(I*lt+lt-2.2,0,2.2,256)}tt.fillStyle="rgba(26,20,16,0.72)",tt.fillRect(126,0,4,256),tt.fillStyle="#6f6152",tt.fillRect(0,48,256,16),tt.fillRect(0,196,256,16);const J=new de(X);J.colorSpace=dn;const k=he(512,512),rt=he(512,512),K=k.getContext("2d"),ht=rt.getContext("2d");K.clearRect(0,0,512,512),ht.fillStyle="#404040",ht.fillRect(0,0,512,512);const vt=["#1f3d16","#2d5420","#3f7029","#568c32","#6fa33d"];for(let I=0;I<2400;I++){const ft=i(),dt=i(),St=(ft-.52)/(.48-(1-dt)*.14+Math.sin(dt*9)*.05),At=dt<.08+Math.sin(ft*14)*.04;if(Math.abs(St)>1&&i()>.15||At&&i()>.25||ft<.24&&dt<.35&&i()>.35)continue;const Nt=ft*512,Ft=dt*512,N=7+i()*14,R=vt[Math.floor(i()*vt.length)];K.save(),K.translate(Nt,Ft),K.rotate(i()*Math.PI*2),K.fillStyle=R,K.beginPath(),K.moveTo(0,-N),K.bezierCurveTo(N*.9,-N*.4,N*.85,N*.7,0,N*.9),K.bezierCurveTo(-N*.85,N*.7,-N*.9,-N*.4,0,-N),K.fill(),K.restore();const nt=135+Math.floor(i()*110);ht.fillStyle=`rgb(${nt},${nt},${nt})`,ht.beginPath(),ht.arc(Nt,Ft,N*.7,0,Math.PI*2),ht.fill()}const It=new de(k);It.colorSpace=dn,It.anisotropy=8;const bt=new de(rt),Rt=he(256,144),xt=Rt.getContext("2d");xt.fillStyle="#8b5d3b",xt.fillRect(0,0,256,144),xt.strokeStyle="#52341e",xt.lineWidth=10,xt.strokeRect(5,5,246,134),xt.strokeStyle="#c89e72",xt.lineWidth=3,xt.strokeRect(16,16,224,112),xt.fillStyle="#efe4ce",xt.font="italic bold 30px Georgia, serif",xt.textAlign="center",xt.textBaseline="middle",xt.fillText("Casa Rural",128,54),xt.font="bold 26px Georgia, serif",xt.fillText("C/ Única, 7",128,96);const $=new de(Rt);return $.colorSpace=dn,{c02Stone:{map:l,bumpMap:h},c02SlatePlaster:{map:g,bumpMap:x},c02EastOchre:{map:v,bumpMap:A},c02TileRoof:{map:U,bumpMap:H},c02GalleryCream:new Mt({color:15591386,roughness:.88,metalness:.01}),c02SpandrelPlaque:new Mt({map:B,roughness:.72,metalness:.04}),c02BarnDoor:new Mt({map:J,roughness:.9,metalness:.01}),c02IvyMat:new Mt({map:It,bumpMap:bt,bumpScale:.08,alphaTest:.25,transparent:!1,side:yn,roughness:.86,metalness:0}),c02IvyClusterMat:new Mt({color:3894055,roughness:.88,metalness:0}),c02IvyBrightMat:new Mt({color:5474353,roughness:.86,metalness:0}),c02TrumpetRedMat:new Mt({color:13912100,roughness:.78,metalness:0}),c02GeraniumRedMat:new Mt({color:13118251,roughness:.8,metalness:0}),c02VineWoodMat:new Mt({color:5259314,roughness:.92,metalness:0}),c02WelcomeSign:new Mt({map:$,roughness:.76,metalness:.02}),c02DarkWood:new Mt({color:4139292,roughness:.78,metalness:.04})}}function Q1(){const i=Ii(130016),t=Ts(1301,{mortar:"#c8c1b4",stones:[[224,216,202],[214,204,186],[202,193,176],[232,226,212],[184,176,162]]},{rows:20,gap:2.8,ashlar:!1}),e=512,n=he(e,e),o=he(e,e),s=n.getContext("2d"),r=o.getContext("2d");s.fillStyle="#ded7c8",s.fillRect(0,0,e,e),r.fillStyle="#808080",r.fillRect(0,0,e,e);for(let _=0;_<65;_++){const b=i()*e,D=i()*e,F=40+i()*95,U=i()>.45,H=s.createRadialGradient(b,D,4,b,D,F);H.addColorStop(0,U?"rgba(244,238,226,0.11)":"rgba(150,140,122,0.10)"),H.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=H,s.fillRect(b-F,D-F,F*2,F*2)}for(let _=0;_<2400;_++){const b=i()*e,D=i()*e,F=.03+i()*.05;s.fillStyle=i()>.5?`rgba(255,250,240,${F})`:`rgba(110,102,88,${F})`,s.fillRect(b,D,2,2);const U=Math.round(118+i()*20);r.fillStyle=`rgb(${U},${U},${U})`,r.fillRect(b,D,2,2)}const a={map:He(new de(n),!0),bumpMap:He(new de(o),!1)},l=Ts(1304,{mortar:"#6b665d",stones:[[166,160,149],[152,146,135],[180,173,161],[138,132,122]]},{rows:10,gap:3,ashlar:!0}),h=he(e,e),d=he(e,e),u=h.getContext("2d"),c=d.getContext("2d");u.fillStyle="#9c9890",u.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let _=0;_<80;_++){const b=i()*e,D=i()*e,F=35+i()*90,U=u.createRadialGradient(b,D,4,b,D,F),H=i()>.5?"rgba(122,118,108,0.16)":i()>.4?"rgba(182,178,168,0.13)":"rgba(104,108,82,0.11)";U.addColorStop(0,H),U.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=U,u.fillRect(b-F,D-F,F*2,F*2)}for(let _=0;_<48;_++){const b=i()*e,D=2+i()*8,F=120+i()*340,U=i()*(e-F*.4),H=u.createLinearGradient(b,U,b,U+F);H.addColorStop(0,"rgba(72,68,62,0.14)"),H.addColorStop(.65,"rgba(72,68,62,0.06)"),H.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=H,u.fillRect(b,U,D,F)}for(let _=0;_<2800;_++){const b=i()*e,D=i()*e,F=.04+i()*.06;u.fillStyle=i()>.5?`rgba(220,216,206,${F})`:`rgba(60,58,52,${F})`,u.fillRect(b,D,2,2);const U=Math.round(110+i()*40);c.fillStyle=`rgb(${U},${U},${U})`,c.fillRect(b,D,2,2)}const f={map:He(new de(h),!0),bumpMap:He(new de(d),!1)},g=he(e,e),x=he(e,e),p=g.getContext("2d"),m=x.getContext("2d");p.fillStyle="#4f463d",p.fillRect(0,0,e,e),m.fillStyle="#3c3c3c",m.fillRect(0,0,e,e);const S=16,y=12,v=e/S,A=e/y;for(let _=0;_<y;_++)for(let b=0;b<S;b++){const D=b*v,F=_*A,U=i(),H=Math.round(114+U*34),V=Math.round(92+U*26),O=Math.round(78+U*22),B=p.createLinearGradient(D,F,D+v,F);B.addColorStop(0,`rgb(${H-24},${V-20},${O-16})`),B.addColorStop(.45,`rgb(${H+10},${V+8},${O+6})`),B.addColorStop(1,`rgb(${H-26},${V-22},${O-18})`),p.fillStyle=B,p.fillRect(D,F,v-1,A-2),i()>.82&&(p.fillStyle=`rgba(116, 118, 76, ${.14+i()*.16})`,p.fillRect(D+2,F+2,v*.55,A*.55)),p.fillStyle="rgba(20,16,14,0.42)",p.fillRect(D,F+A-3,v,3);const X=m.createLinearGradient(D,F,D+v,F);X.addColorStop(0,"#505050"),X.addColorStop(.5,"#d8d8d8"),X.addColorStop(1,"#484848"),m.fillStyle=X,m.fillRect(D,F,v,A-2)}const T={map:He(new de(g),!0),bumpMap:He(new de(x),!1)},E=he(256,256),C=E.getContext("2d");C.fillStyle="#9a6f50",C.fillRect(0,0,256,256);for(let _=0;_<256;_+=8){const b=.92+i()*.14;C.fillStyle=`rgb(${Math.round(154*b)},${Math.round(111*b)},${Math.round(80*b)})`,C.fillRect(0,_,256,6),C.fillStyle="rgba(42, 26, 18, 0.52)",C.fillRect(0,_+6,256,2)}const w=He(new de(E),!0);return{c13Limestone:t,c13SidePlaster:a,c13AshlarStair:l,c13BarnPlaster:f,c13WarmRoof:T,c13RolledShutter:new Mt({map:w,roughness:.84,metalness:.02}),c13CutStone:new Mt({color:14341318,roughness:.86,metalness:.02}),c13DormerPlaster:new Mt({color:12745314,roughness:.88,metalness:.01}),c13WoodFrame:new Mt({color:10250306,roughness:.78,metalness:.02}),c13EntranceDoor:new Mt({color:9866880,roughness:.84,metalness:.03}),c13GreenShutter:new Mt({color:8823662,roughness:.84,metalness:.02}),c13BarnWood:new Mt({color:8217936,roughness:.9,metalness:.02}),c13PlinthGrey:new Mt({color:10920344,roughness:.9,metalness:.02}),c13MeterBox:new Mt({color:14210510,roughness:.75,metalness:.08})}}function tg(){const i=Ii(600009),t=Ts(601,{mortar:"#a9a296",stones:[[172,167,156],[156,152,144],[184,173,154],[140,141,138],[194,185,168]]},{rows:17,gap:3,ashlar:!1}),e=he(256,384),n=e.getContext("2d");n.fillStyle="#7e5336",n.fillRect(0,0,256,384);const o=10,s=256/o;for(let g=0;g<o;g++){const x=.9+i()*.18;n.fillStyle=`rgb(${Math.round(126*x)},${Math.round(83*x)},${Math.round(54*x)})`,n.fillRect(g*s+1,0,s-2,384);for(let p=0;p<6;p++){const m=g*s+2+i()*(s-4);n.fillStyle=i()>.5?"rgba(255,224,190,0.06)":"rgba(30,18,10,0.12)",n.fillRect(m,0,1.5,384)}n.fillStyle="rgba(34, 20, 12, 0.45)",n.fillRect(g*s+s-2,0,2,384)}n.fillStyle="rgba(24, 14, 8, 0.65)",n.fillRect(126,0,4,384),n.fillStyle="rgba(32, 18, 10, 0.22)",n.fillRect(0,56,256,4),n.fillRect(0,322,256,4);const r=new de(e);r.colorSpace=dn,r.anisotropy=8;const a=he(256,256),l=a.getContext("2d");l.fillStyle="#67b34e",l.fillRect(0,0,256,256),l.strokeStyle="#f4f8f2",l.lineWidth=10,l.strokeRect(14,14,228,228),l.fillStyle="#ffffff",l.font='bold 116px "Instrument Sans", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText("CR",128,114),l.font='bold 26px "Instrument Sans", Arial, sans-serif',l.fillText("CASA RURAL",128,186);const h=new de(a);h.colorSpace=dn,h.anisotropy=8;const d=he(384,180),u=d.getContext("2d");u.fillStyle="#e5dfd0",u.fillRect(0,0,384,180);for(let g=0;g<650;g++){const x=i()*384,p=i()*180,m=.03+i()*.06;u.fillStyle=i()>.5?`rgba(255,252,244,${m})`:`rgba(128,120,104,${m})`,u.fillRect(x,p,2,2)}u.strokeStyle="rgba(138,130,114,0.45)",u.lineWidth=8,u.strokeRect(6,6,372,168),u.fillStyle="rgba(118,110,98,0.34)",u.fillRect(68,56,248,8),u.fillRect(92,84,200,6),u.fillRect(116,110,152,6);const c=new de(d);c.colorSpace=dn;const f=ac(609,"slate");return{c06RubbleStone:t,c06RoofSlate:f,c06WoodShutter:new Mt({map:r,roughness:.82,metalness:.02}),c06CRPlaque:new Mt({map:h,roughness:.42,metalness:.08}),c06WallPlaque:new Mt({map:c,roughness:.85,metalness:.02}),c06CutStone:new Mt({color:13222580,roughness:.86,metalness:.02}),c06BenchTop:new Mt({color:12762288,roughness:.88,metalness:.02}),c06DoorWood:new Mt({color:7227181,roughness:.82,metalness:.02}),c06Kickplate:new Mt({color:2435116,roughness:.42,metalness:.55}),c06WhiteBox:new Mt({color:15460318,roughness:.72,metalness:.04}),c06RailTop:new Mt({color:12101773,roughness:.5,metalness:.45})}}function eg(i,t,e){const o=Math.max(256,Math.min(1024,Math.round(e/Math.max(t,1)*1024))),s=he(1024,o),r=s.getContext("2d");r.fillStyle="#5c554c",r.fillRect(0,0,1024,o);const a=i.naturalWidth/Math.max(i.naturalHeight,1),l=1024/o;let h=0,d=0,u=i.naturalWidth,c=i.naturalHeight;a>l?(u=i.naturalHeight*l,h=(i.naturalWidth-u)*.5):(c=i.naturalWidth/l,d=(i.naturalHeight-c)*.5),r.drawImage(i,h,d,u,c,0,0,1024,o);const f=r.createLinearGradient(0,o*.82,0,o);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.22)"),r.fillStyle=f,r.fillRect(0,o*.82,1024,o*.18);const g=new de(s);return g.colorSpace=dn,g.anisotropy=8,g.needsUpdate=!0,new Mt({map:g,roughness:.88,metalness:.02})}function xi(i,t,e){const n=i.map.clone(),o=i.bumpMap.clone();return n.repeat.set(t,e),o.repeat.set(t,e),n.needsUpdate=!0,o.needsUpdate=!0,new Mt({map:n,bumpMap:o,bumpScale:.09,roughness:.86,metalness:.04})}function ng(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint16Array(e.buffer)}function kl(i){const t=ng(i.data),e=new Float32Array(t.length),{minY:n,scale:o,cols:s,rows:r,originY:a}=i;for(let c=0;c<t.length;c++)e[c]=n+t[c]*o-a;const{minX:l,maxX:h,minZ:d,maxZ:u}=i.bboxLocal;return{cols:s,rows:r,minX:l,maxX:h,minZ:d,maxZ:u,width:h-l,depth:u-d,minY:i.minY,maxY:i.maxY,originY:a,heights:e,sample(c,f){const g=(c-l)/(h-l)*(s-1),x=(f-d)/(u-d)*(r-1),p=Math.max(0,Math.min(s-1.0001,g)),m=Math.max(0,Math.min(r-1.0001,x)),S=Math.floor(p),y=Math.floor(m),v=Math.min(s-1,S+1),A=Math.min(r-1,y+1),T=p-S,E=m-y,C=e[y*s+S],w=e[y*s+v],_=e[A*s+S],b=e[A*s+v],D=C+(w-C)*T,F=_+(b-_)*T;return D+(F-D)*E}}}function Vl(i,t){return new Promise((e,n)=>{i.load(t,o=>{o.colorSpace=dn,o.anisotropy=8,e(o)},void 0,n)})}function Wl(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}async function ig(i,t){const[e,n]=await Promise.all([fetch("./data/elev_inner.json").then(T=>T.json()),fetch("./data/elev_outer.json").then(T=>T.json())]),o=kl(e),s=kl(n),r=new th,[a,l]=await Promise.all([Vl(r,"./data/ortho_inner.jpg"),Vl(r,"./data/ortho_outer.jpg")]),h=o.width*.5,d=o.depth*.5,u=Math.min(h,d)-35,c=Math.min(h,d);function f(T,E){const C=Math.max(Math.abs(T),Math.abs(E));if(C<=u)return o.sample(T,E);if(C>=c)return s.sample(T,E);const w=Wl(u,c,C),_=o.sample(T,E),b=s.sample(T,E);return _+(b-_)*w}const g=new qn(o.width,o.depth,o.cols-1,o.rows-1);g.rotateX(-Math.PI/2);const x=g.attributes.position;for(let T=0;T<x.count;T++){const E=x.getX(T),C=x.getZ(T);x.setY(T,f(E,C))}g.computeVertexNormals();const p=new Mt({map:a,bumpMap:t.groundDetailBump,bumpScale:.08,roughness:.96,metalness:0}),m=new z(g,p);m.receiveShadow=!0,m.name="terrain_inner",i.add(m);const S=new qn(s.width,s.depth,s.cols-1,s.rows-1);S.rotateX(-Math.PI/2);const y=S.attributes.position;for(let T=0;T<y.count;T++){const E=y.getX(T),C=y.getZ(T);let w=s.sample(E,C);const _=Math.max(Math.abs(E),Math.abs(C));if(_<c+20){const b=(1-Wl(u-20,c+20,_))*4;w-=b}y.setY(T,w)}S.computeVertexNormals();const v=new Mt({map:l,roughness:.98,metalness:0}),A=new z(S,v);return A.receiveShadow=!1,A.name="terrain_outer",i.add(A),{originY:e.originY,innerBounds:e.bboxLocal,outerBounds:n.bboxLocal,getElevation:f,innerMesh:m,outerMesh:A}}function M(i,t,e,n,o,s,r,a,l=!1,h=!0){const d=new z(new _e(t,e,n),o);return d.position.set(s,r,a),d.castShadow=l,d.receiveShadow=h,i.add(d),d}function Rn(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,h]=t,d=Math.hypot(l-r,h-a),u=n-e,c=new un,f=new Float32Array([r,e,a,r,n,a,l,n,h,r,e,a,l,n,h,l,e,h]),g=s?1:d/o,x=s?1:u/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ye(f,3)),c.setAttribute("uv",new Ye(p,2)),c.computeVertexNormals(),c}function gi(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function si(i,t,e){const n=e.exterior;i.push({buildingId:t,exterior:n,holes:e.holes||[],minX:Math.min(...n.map(o=>o[0])),maxX:Math.max(...n.map(o=>o[0])),minZ:Math.min(...n.map(o=>o[1])),maxZ:Math.max(...n.map(o=>o[1]))})}function Dn(i,t,e,n,o){const s=Math.hypot(t[0]-i[0],t[1]-i[1]),r=Math.atan2(e,n);return{fYaw:r,flen:s,placeOnFacade:(h,d,u=0)=>{const c=t[0]+(i[0]-t[0])*h+e*u,f=t[1]+(i[1]-t[1])*h+n*u,g=new ge;return g.position.set(c,d,f),g.rotation.y=r,g},groundAtS:h=>{const d=t[0]+(i[0]-t[0])*h,u=t[1]+(i[1]-t[1])*h;return o(d,u)}}}function Ei(i,t,e,n,o,s,r,a,l=!1){const d=t.lenU*.5+.48,u=t.lenV*.5+.48,c=Math.min(3.5,Math.max(1.5,t.lenV*.5*n)),f=(ht,vt,It)=>[t.cx+ht*t.ux+vt*t.vx,It,t.cz+ht*t.uz+vt*t.vz],g=f(-d,0,e+c),x=f(+d,0,e+c),p=f(-d,-u,e-.14),m=f(+d,-u,e-.14),S=f(-d,+u,e-.14),y=f(+d,+u,e-.14),v=Math.hypot(u,c+.14),A=d*2/3.2,T=v/2.5,E=new un,C=new Float32Array([...p,...m,...x,...p,...x,...g,...y,...S,...g,...y,...g,...x]),w=new Float32Array([0,0,A,0,A,T,0,0,A,T,0,T,0,0,A,0,A,T,0,0,A,T,0,T]);E.setAttribute("position",new Ye(C,3)),E.setAttribute("uv",new Ye(w,2)),E.computeVertexNormals();const _=o.clone();_.side=yn;const b=new z(E,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const D=new Qt(.12,.12,d*2+.1,6);D.rotateZ(Math.PI/2);const F=new z(D,r.darkTimber);F.position.set(t.cx,e+c+.05,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),i.add(F);const U=t.lenU*.5-.03,H=t.lenV*.5,V=f(-U,-H,e),O=f(-U,+H,e),B=f(-U,0,e+c),X=f(+U,+H,e),tt=f(+U,-H,e),it=f(+U,0,e+c),lt=new un,J=new Float32Array([...O,...V,...B,...tt,...X,...it]),k=new Float32Array([0,0,H*2/3.5,0,H/3.5,c/3.5,0,0,H*2/3.5,0,H/3.5,c/3.5]);lt.setAttribute("position",new Ye(J,3)),lt.setAttribute("uv",new Ye(k,2)),lt.computeVertexNormals();const rt=s.clone();rt.side=yn;const K=new z(lt,rt);if(K.castShadow=!0,K.receiveShadow=!0,i.add(K),l){const ht=f(0,a*(u-.02),e-.16),vt=new z(new Qt(.06,.06,d*2,8),r.iron);vt.rotation.z=Math.PI/2,vt.position.set(ht[0],ht[1],ht[2]),vt.rotation.y=Math.atan2(-t.uz,t.ux),i.add(vt);const It=f(t.lenU*.34,a*.85,e+c*.72),bt=new ge;bt.position.set(It[0],It[1],It[2]);const Rt=new z(new Qt(.38,.44,2,10),r.c01CreamPlaster);Rt.position.y=.85,Rt.castShadow=!0,bt.add(Rt);const xt=new z(new Pn(.56,.65,10),_);xt.position.y=2.05,xt.castShadow=!0,bt.add(xt);const $=new z(new Vn(.09,7,7),r.lintelStone);$.position.y=2.4,bt.add($),i.add(bt)}}function As(i,t,e,n,o=3.2){const s=new Mn;t.forEach(([d,u],c)=>{c===0?s.moveTo(d,-u):s.lineTo(d,-u)}),s.closePath();const r=new zn(s,{depth:.32,bevelEnabled:!0,bevelThickness:.12,bevelSize:.24,bevelSegments:2});r.rotateX(-Math.PI/2);const a=r.attributes.position,l=r.attributes.uv;for(let d=0;d<a.count;d++)l.setXY(d,a.getX(d)/o,a.getZ(d)/o);l.needsUpdate=!0;const h=new z(r,n);h.position.y=e-.04,h.castShadow=!0,h.receiveShadow=!0,i.add(h)}function og(i,t){M(i,1.24,.16,.1,t.c01CreamPlaster,0,1.76*.5-.16*.5,.05,!0),M(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.76*.5+.16*.5,.06,!0),M(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),M(i,.16,1.76-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),M(i,.2,.18,.13,t.c01CreamPlaster,0,1.76*.5-.04,.065);const s=1.24-.16*2,r=1.76-.16*2;M(i,s,r,.04,t.c01WarmWood,0,0,.025);const a=(s-.14)*.5,l=r-.24;M(i,a,l,.03,t.darkGlass,-a*.5-.025,-.02,.042),M(i,a,l,.03,t.darkGlass,a*.5+.025,-.02,.042),M(i,s-.04,.06,.05,t.c01WarmWood,0,.26,.05),M(i,.055,r-.06,.05,t.c01WarmWood,0,0,.05),M(i,s,.14,.06,t.c01WarmWood,0,r*.5-.07,.045);const h=-r*.5+.44;M(i,s+.08,.04,.04,t.iron,0,h,.11),M(i,s+.08,.03,.03,t.iron,0,-r*.5+.04,.11);for(let d=-2;d<=2;d++)M(i,.024,.42,.024,t.iron,d*.18,-r*.5+.24,.11)}function sg(i,t){M(i,1.24,.16,.1,t.c01CreamPlaster,0,1.88*.5-.16*.5,.05,!0),M(i,1.24,.16,.12,t.c01CreamPlaster,0,-1.88*.5+.16*.5,.06,!0),M(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,-1.24*.5+.16*.5,0,.05,!0),M(i,.16,1.88-.16*2,.1,t.c01CreamPlaster,1.24*.5-.16*.5,0,.05,!0),M(i,.2,.18,.13,t.c01CreamPlaster,0,1.88*.5-.04,.065);const s=1.24-.16*2,r=1.88-.16*2;M(i,s,r*.52,.035,t.c01CreamPlaster,0,-r*.24,.025);const a=r*.44,l=r*.28;M(i,s,a,.045,t.c01WarmWood,0,l,.03),M(i,s-.16,a-.18,.035,t.darkGlass,0,l,.046),M(i,s+.04,.08,.09,t.c01WarmWood,0,l-a*.5,.055)}function rg(i,t){M(i,1.98,.18,.1,t.c01CreamPlaster,0,2.18*.5-.18*.5,.05,!0),M(i,.18,2.18-.18,.1,t.c01CreamPlaster,-1.98*.5+.18*.5,-.18*.5,.05,!0),M(i,.18,2.18-.18,.1,t.c01CreamPlaster,1.98*.5-.18*.5,-.18*.5,.05,!0);const r=1.98-.18*2,a=2.18-.18,l=.08;M(i,r,a,.04,t.c01CreamPlaster,0,-.18*.5,.02),M(i,l,a,.42,t.c01CreamPlaster,-r*.5+l*.5,-.18*.5,.42*.5,!0),M(i,l,a,.42,t.c01CreamPlaster,r*.5-l*.5,-.18*.5,.42*.5,!0),M(i,r,l,.42,t.c01CreamPlaster,0,2.18*.5-.18-l*.5,.42*.5,!0);const h=1.12,d=a-.12;M(i,h,d,.05,t.c01WarmWood,0,-.18*.5-.04,.05);const u=(h-.16)*.5,c=d*.56;M(i,u,c,.04,t.darkGlass,-u*.5-.025,.16,.068),M(i,u,c,.04,t.darkGlass,u*.5+.025,.16,.068),M(i,h-.04,.06,.06,t.c01WarmWood,0,.16,.072),M(i,.055,d,.06,t.c01WarmWood,0,-.18*.5-.04,.072);const f=1.98+.16,g=.68;M(i,f,.14,g,t.lintelStone,0,-2.18*.5-.05,g*.5,!0);const x=.94,p=-2.18*.5+.02,m=g-.07;M(i,f-.06,.045,.045,t.iron,0,p+x,m),M(i,f-.06,.04,.04,t.iron,0,p+.12,m),M(i,f-.06,.04,.04,t.iron,0,p+x-.14,m);const S=11;for(let y=0;y<S;y++){const v=y/(S-1),A=(v-.5)*(f-.16),T=Math.sin(v*Math.PI)*.06,E=new z(new _e(.026,x,.026),t.iron);E.position.set(A,p+x*.5,m+T),i.add(E)}for(const y of[-1.03,f*.5-.04])M(i,.04,.045,g-.06,t.iron,y,p+x,g*.5),M(i,.035,.035,g-.06,t.iron,y,p+.12,g*.5),M(i,.026,x,.026,t.iron,y,p+x*.5,g*.5)}function ag(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.7;if(!(y+1>o))for(let v=0;v<m;v++){const A=(v+1)/(m+1),T=new ge;T.position.set(a+u*A+g*.03,y,l+c*A+x*.03),T.rotation.y=p,M(T,1.05,1.38,.08,r.c01CreamPlaster,0,0,.03),M(T,.78,1.08,.05,r.c01WarmWood,0,0,.06),M(T,.62,.9,.04,r.darkGlass,0,0,.075),i.add(T)}}}function cg(i,t,e,n,o,s){const r=new Map;let a=null,l=null,h=-1/0;const d=t.parts.find(et=>et.id.endsWith("_part2"))||t.parts[0],u=t.parts.find(et=>et.id.endsWith("_part4"));let c=-1,f=-1;for(let et=0;et<d.exterior.length;et++){const _t=d.exterior[et],Et=d.exterior[(et+1)%d.exterior.length],te=Et[0]-_t[0],Yt=Et[1]-_t[1],qt=Math.hypot(te,Yt);-te/(qt||1)<-.7&&qt>f&&(f=qt,c=et)}const g=d.exterior[c],x=d.exterior[(c+1)%d.exterior.length],p=x[0]-g[0],m=x[1]-g[1],S=Math.hypot(p,m),y=m/S,v=-p/S,A=e(x[0],x[1]),T=e(g[0],g[1]),E=Math.max(A,T)+9.45,C=new Mt({map:n.c01Stucco.map,bumpMap:n.c01Stucco.bumpMap,bumpScale:.14,roughness:.94,metalness:.01}),w=xi(n.roofs[1],1,1);for(const et of t.parts){const _t=et.exterior;if(!_t||_t.length<3)continue;const Et=_t.map(([Jt,ae])=>e(Jt,ae)),te=Math.min(...Et),Yt=Math.max(...Et),qt=te-3.6;let fe;et===d||et===u?fe=E:et.floors<=2?fe=Math.min(E-.6,Yt+.35+et.floors*2.8):fe=Math.min(E-.15,Yt+.35+et.floors*2.85),fe>h&&(h=fe),si(s,t.id,et);for(let Jt=0;Jt<_t.length;Jt++){const ae=_t[Jt],ye=_t[(Jt+1)%_t.length],ne=Math.hypot(ye[0]-ae[0],ye[1]-ae[1]);if(ne<.05)continue;const ie=et===d&&Jt===c,pe=`${et.id}_e${Jt}`,Re=(ye[1]-ae[1])/ne,kt=-(ye[0]-ae[0])/ne,Se=(ae[0]+ye[0])*.5,xe=(ae[1]+ye[1])*.5,Pe=e(Se,xe),Xe=Rn(ae,ye,qt,fe,3.2,!1),wt=new z(Xe,C);wt.castShadow=!0,wt.receiveShadow=!0,wt.userData={buildingId:t.id,wallKey:pe,isMainFacade:ie},i.add(wt),o.push(wt);const Zt=Rn(ae,ye,Pe-.15,fe,3.2,!0),oe=new z(Zt,new Mt({visible:!1}));oe.position.set(Re*.04,0,kt*.04),oe.visible=!1,oe.userData={buildingId:t.id,wallKey:pe,isPhotoOverlay:!0},i.add(oe);const Ae=new ge;if(Ae.userData={buildingId:t.id,wallKey:pe,isFacadeDetail:!0,isMainDetail:ie},!ie&&ne>=3.6&&!(et===d&&Jt===1||et===u&&Jt===2)){const P=(e(ae[0],ae[1])+e(ye[0],ye[1]))*.5;ag(Ae,ae,ye,P,fe,Math.min(et.floors,3),n)}i.add(Ae);const Ge={wallKey:pe,label:ie?`Fachada principal (Norte) · ${ne.toFixed(1).replace(".",",")} m`:gi(Re,kt,ne),mesh:wt,overlayMesh:oe,decGroup:Ae,width:ne,height:fe-(Pe-.15),midX:Se,midZ:xe,midGroundY:Pe,nx:Re,nz:kt,hasPhoto:!1,photoDataUrl:null};r.set(pe,Ge),ie&&(a=Ge)}}const _=a.decGroup,{placeOnFacade:b,groundAtS:D}=Dn(g,x,y,v,e),F=(E+Math.min(A,T)-1.2)*.5,U=E-(Math.min(A,T)-1.2),H=b(.013,F,.04);M(H,.44,U,.1,n.c01CreamPlaster,0,0,0,!0),_.add(H);const V=b(.987,F,.04);M(V,.44,U,.1,n.c01CreamPlaster,0,0,0,!0),_.add(V);const O=b(.026,F,.11),B=new z(new Qt(.042,.042,U,8),n.lintelStone);O.add(B),_.add(O);const X=b(.5,E-.24,.05);M(X,S+.06,.48,.12,n.c01CreamPlaster,0,0,0),_.add(X);const tt=b(.5,E-.56,.055),it=new z(new qn(S-.1,.26),n.c01DentilMat);tt.add(it),_.add(tt);const lt=b(.5,E-3.3,.055);M(lt,S-.2,.22,.06,n.c01FriezeMat,0,0,0),_.add(lt);const J=D(.11),k=b(.11,J+.72,.045),rt=new z(new qn(2.35,1.45),n.c01WeatheredPatchMat);k.add(rt),_.add(k);const K=E-4.72,ht=E-1.92,vt=[{s:.095,kind:"std"},{s:.245,kind:"balcony"},{s:.42,kind:"std"},{s:.525,kind:"half"},{s:.7,kind:"std"},{s:.855,kind:"balcony"}];for(const et of vt)for(const _t of[K,ht]){const Et=b(et.s,_t,.02);et.kind==="std"?og(Et,n):et.kind==="half"?sg(Et,n):rg(Et,n),_.add(Et)}const It=b(.34,E-4.45,.04);M(It,.05,.28,.05,n.iron,0,-.05,.04),M(It,.045,.045,.42,n.iron,0,.04,.23);const bt=new z(new Pn(.16,.14,4),n.iron);bt.rotation.y=Math.PI/4,bt.position.set(0,-.02,.42),It.add(bt);const Rt=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),xt=new z(new _e(.16,.22,.16),Rt);xt.position.set(0,-.18,.42),It.add(xt);const $=new Ri(16758880,0,18,1.7);$.position.set(0,-.22,.55),It.add($),_.add(It),l={glassMat:Rt,light:$};const I=D(.23),ft=b(.23,I+1.48,.03);M(ft,.36,.44,.06,n.belfryDark,0,0,.01),_.add(ft);const dt=D(.32),St=b(.32,dt+1.24,.06);M(St,.24,.34,.14,n.iron,0,0,.06,!0),_.add(St);const At=D(.425),Nt=1.38,Ft=2.22,N=b(.425,At,.03);M(N,Nt+.46,Ft+.14,.2,n.lintelStone,0,(Ft+.14)*.5-.14,.04,!0);const R=(Nt+.46)*.5,nt=new Mn;nt.moveTo(-R,0),nt.quadraticCurveTo(0,.42,R,0),nt.closePath();const gt=new z(new zn(nt,{depth:.2,bevelEnabled:!1}),n.lintelStone);gt.position.set(0,Ft-.02,-.06),gt.castShadow=!0,N.add(gt),M(N,.18,.24,.23,n.lintelStone,0,Ft+.14,.045),M(N,Nt+.08,Ft-.04,.08,n.c01BlueTrim,0,(Ft-.04)*.5-.1,.13),M(N,Nt-.12,Ft-.12,.08,n.oakDoor,0,(Ft-.12)*.5-.1,.16),M(N,Nt+.55,.22,.48,n.lintelStone,0,.04,.22,!0),_.add(N);const yt=D(.505),mt=b(.505,yt+2.28,.05);M(mt,.44,.3,.04,n.c01PlaqueMat,0,0,.01),_.add(mt);const Xt=D(.555),Dt=b(.555,Xt,.26);M(Dt,2.05,.54,.42,n.lintelStone,0,.2,0,!0),M(Dt,2.18,.11,.52,n.c01CreamPlaster,0,.5,.04,!0),_.add(Dt);const Wt=D(.725),ee=3.25,Ct=2.38,zt=b(.725,Wt,.04);M(zt,ee+.18,Ct+.12,.14,n.lintelStone,0,Ct*.5-.12,.01),M(zt,ee,Ct,.08,n.c01GarageGateMat,0,Ct*.5-.14,.06,!0),_.add(zt);const Gt=(g[0]-x[0])/S,le=(g[1]-x[1])/S,Ht=-y,ut=-v,Ut=[...d.exterior,...u?u.exterior:[]];let Bt=1/0,G=-1/0,ct=1/0,Z=-1/0;for(const[et,_t]of Ut){const Et=et*Gt+_t*le,te=et*Ht+_t*ut;Et<Bt&&(Bt=Et),Et>G&&(G=Et),te<ct&&(ct=te),te>Z&&(Z=te)}const st={cx:(Bt+G)*.5*Gt+(ct+Z)*.5*Ht,cz:(Bt+G)*.5*le+(ct+Z)*.5*ut,ux:Gt,uz:le,vx:Ht,vz:ut,lenU:G-Bt,lenV:Z-ct};Ei(i,st,E,.42,w,C,n,-1,!0);for(const et of t.parts){if(et===d||et===u)continue;const _t=et.exterior.map(([Yt,qt])=>e(Yt,qt)),Et=Math.max(..._t),te=et.floors<=2?Math.min(E-.6,Et+.35+et.floors*2.8):Math.min(E-.15,Et+.35+et.floors*2.85);As(i,et.exterior,te,w,3.2)}return{walls:r,mainFacade:a,buildingMaxY:h,lanternRef:l,customStyleLabel:"Arquitectura real modelada en 3D (revoco teja y balcones)"}}function ra(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function lg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<4.5)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=f>12?4:Math.max(1,Math.floor((f-1.5)/4.2));for(let S=1;S<Math.min(s,2);S++){const y=n+S*3.05+.55;if(!(y+.9>o))for(let v=0;v<m;v++){const A=(v+1)/(m+1),T=new ge;T.position.set(a+u*A+g*.03,y,l+c*A+x*.03),T.rotation.y=p,M(T,1,1.38,.08,r.lintelStone,0,0,.03),M(T,.76,1.12,.05,r.c02DarkWood,0,0,.055),M(T,.6,.94,.04,r.darkGlass,0,0,.072),i.add(T)}}}function Xl(i,t,e,n,o,s,r,a,l){const h=t*.5,d=new Mn;d.moveTo(-h,0),d.quadraticCurveTo(0,e*2,h,0),d.lineTo(h,n),d.lineTo(-h,n),d.closePath();const u=new zn(d,{depth:o,bevelEnabled:!1,curveSegments:16}),c=new z(u,s);return c.position.set(r,a,l-o*.5),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function dg(i,t,e,n,o,s,r,a,l){const h=-t.lenV*.5+1.05,d=-.5,u=d-h,c=(h+d)*.5,f=1.48,g=n+.05,x=n+1.72,p=n+Math.min(o-.52,2.48),m=x-g,S=new ge;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const y=u*.5;M(S,f,m,u,r,0,g+m*.5,0,!0,!0);const v=.96,A=.92,T=n+1.12;M(S,v+.14,A+.14,.08,a.c02DarkWood,0,T,y+.03),M(S,v,A,.06,a.darkGlass,0,T,y+.06),M(S,v,.18,.07,a.c02DarkWood,0,T+A*.5-.09,y+.072);const E=new Mn;E.moveTo(-f*.5-.02,x-.03),E.lineTo(f*.5+.02,x-.03),E.lineTo(0,p),E.closePath();const C=r.clone();C.side=yn;const w=new z(new di(E),C);w.position.z=y+.04,w.castShadow=!0,S.add(w);const _=f*.5+.28,b=y+.34,D=-u*.5-.12,F=x-.08,U=new un,H=new Float32Array([-_,F,D,-_,F,b,0,p+.06,b,-_,F,D,0,p+.06,b,0,p+.06,D,_,F,b,_,F,D,0,p+.06,D,_,F,b,0,p+.06,D,0,p+.06,b]),V=new Float32Array([0,0,1,0,1,.55,0,0,1,.55,0,.55,0,0,1,0,1,.55,0,0,1,.55,0,.55]);U.setAttribute("position",new Ye(H,3)),U.setAttribute("uv",new Ye(V,2)),U.computeVertexNormals();const O=s.clone();O.side=yn;const B=new z(U,O);B.castShadow=!0,B.receiveShadow=!0,S.add(B);const X=new z(new Qt(.06,.06,b-D+.08,6),a.iron);X.rotation.x=Math.PI/2,X.position.set(0,p+.09,(b+D)*.5),S.add(X),i.add(S)}function ug(i,t,e,n,o,s,r,a){const h=t.lenU*.5+.55,d=t.lenV*.5+.55,u=(lt,J,k)=>[t.cx+lt*t.ux+J*t.vx,k,t.cz+lt*t.uz+J*t.vz],c=u(-h,0,e+n),f=u(+h,0,e+n),g=u(-h,-d,e-.14),x=u(+h,-d,e-.14),p=u(-h,+d,e-.14),m=u(+h,+d,e-.14),S=Math.hypot(d,n+.14),y=h*2/3,v=S/2.4,A=new un,T=new Float32Array([...g,...x,...f,...g,...f,...c,...m,...p,...c,...m,...c,...f]),E=new Float32Array([0,0,y,0,y,v,0,0,y,v,0,v,0,0,y,0,y,v,0,0,y,v,0,v]);A.setAttribute("position",new Ye(T,3)),A.setAttribute("uv",new Ye(E,2)),A.computeVertexNormals();const C=o.clone();C.side=yn;const w=new z(A,C);w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new Qt(.11,.11,h*2+.12,6);_.rotateZ(Math.PI/2);const b=new z(_,a.c02DarkWood);b.position.set(t.cx,e+n+.05,t.cz),b.rotation.y=Math.atan2(-t.uz,t.ux),i.add(b);const D=t.lenU*.5-.02,F=t.lenV*.5,U=new un;U.setAttribute("position",new Ye(new Float32Array([...u(-D,+F,e),...u(-D,-F,e),...u(-D,0,e+n)]),3)),U.setAttribute("uv",new Ye(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),U.computeVertexNormals();const H=r.clone();H.side=yn;const V=new z(U,H);V.castShadow=!0,V.receiveShadow=!0,i.add(V);const O=new un;O.setAttribute("position",new Ye(new Float32Array([...u(+D,-F,e),...u(+D,+F,e),...u(+D,0,e+n)]),3)),O.setAttribute("uv",new Ye(new Float32Array([0,0,F*2/3.5,0,F/3.5,n/3.5]),2)),O.computeVertexNormals();const B=s.clone();B.side=yn;const X=new z(O,B);X.castShadow=!0,X.receiveShadow=!0,i.add(X);const tt=u(0,-(d-.04),e-.16),it=new z(new Qt(.055,.055,h*2,8),a.iron);it.rotation.z=Math.PI/2,it.rotation.y=Math.atan2(-t.uz,t.ux),it.position.set(...tt),i.add(it)}function hg(i,t,e){const n=new ge;M(n,.05,.28,.05,e.iron,0,-.04,.03),M(n,.04,.04,t,e.iron,0,.06,t*.5);const o=new z(new _e(.03,.24,.03),e.iron);o.position.set(0,-.03,t*.36),o.rotation.x=.72,n.add(o);const s=t-.04,r=new z(new Pn(.18,.15,4),e.iron);r.rotation.y=Math.PI/4,r.position.set(0,0,s),n.add(r);const a=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),l=new z(new _e(.17,.23,.17),a);l.position.set(0,-.16,s),n.add(l);const h=new Ri(16758880,0,18,1.7);return h.position.set(0,-.2,s+.16),n.add(h),i.add(n),{glassMat:a,light:h}}function fg(i,t,e,n,o){const s=new ge;s.position.set(t,e,n);const r=new z(new Qt(.14,.2,.65,8),o.iron);r.position.y=.32,r.castShadow=!0,s.add(r);const a=new z(new Qt(.06,.08,3.05,8),o.iron);a.position.y=2.15,a.castShadow=!0,s.add(a);const l=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new z(new Qt(.2,.14,.34,4),l);h.rotation.y=Math.PI/4,h.position.y=3.82,s.add(h);const d=new z(new Pn(.26,.18,4),o.iron);d.rotation.y=Math.PI/4,d.position.y=4.08,s.add(d);const u=new Ri(16758880,0,20,1.7);return u.position.set(0,3.72,0),s.add(u),i.add(s),{glassMat:l,light:u}}function Yl(i,t,e,n,o,s){const r=new ge;r.position.set(t,e,n),r.rotation.y=o,M(r,.42,.035,.4,s,0,.44,0),M(r,.42,.38,.035,s,0,.65,-.18);for(const a of[-.18,.18])for(const l of[-.17,.17])M(r,.03,.44,.03,s,a,.22,l);i.add(r)}function pg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(ut=>ut.id.endsWith("_part1")),u=t.parts.find(ut=>ut.id.endsWith("_part2")),c=t.parts.find(ut=>ut.id.endsWith("_part3")),f=t.parts.find(ut=>ut.id.endsWith("_part4")),g=t.parts.find(ut=>ut.id.endsWith("_part5")),x=t.parts.find(ut=>ut.id.endsWith("_part6"))||t.parts[0],p=t.parts.find(ut=>ut.id.endsWith("_part7")),m=new Mt({map:n.c02Stone.map,bumpMap:n.c02Stone.bumpMap,bumpScale:.12,roughness:.92,metalness:.02}),S=new Mt({map:n.c02SlatePlaster.map,bumpMap:n.c02SlatePlaster.bumpMap,bumpScale:.06,roughness:.88,metalness:.02}),y=new Mt({map:n.c02EastOchre.map,bumpMap:n.c02EastOchre.bumpMap,bumpScale:.05,roughness:.88,metalness:.01}),v=xi(n.c02TileRoof,1,1),A=xi(n.roofs[0],1,1);let T=-1,E=-1;for(let ut=0;ut<x.exterior.length;ut++){const Ut=x.exterior[ut],Bt=x.exterior[(ut+1)%x.exterior.length],G=Bt[0]-Ut[0],ct=Bt[1]-Ut[1],Z=Math.hypot(G,ct);-G/(Z||1)>.7&&Z>E&&(E=Z,T=ut)}const C=x.exterior[T],w=x.exterior[(T+1)%x.exterior.length],_=(w[1]-C[1])/E,b=-(w[0]-C[0])/E,D=10.58,F=13.78,U=17.28,V=Math.min(...[g,x].filter(Boolean).flatMap(ut=>ut.exterior.map(([Ut,Bt])=>e(Ut,Bt))))-3.6;h=Math.max(h,U);for(const ut of[g,x,p].filter(Boolean))si(s,t.id,ut);for(const ut of[x,g].filter(Boolean)){const Ut=ut.exterior;for(let Bt=0;Bt<Ut.length;Bt++){const G=Ut[Bt],ct=Ut[(Bt+1)%Ut.length],Z=Math.hypot(ct[0]-G[0],ct[1]-G[1]);if(Z<.05)continue;const st=ut===x&&Bt===T,et=ut===x&&(Bt===3||Bt===4)||ut===g&&Bt===3,_t=ut===x&&Bt===2||ut===g&&Bt===0,Et=`${ut.id}_e${Bt}`,te=(ct[1]-G[1])/Z,Yt=-(ct[0]-G[0])/Z,qt=(G[0]+ct[0])*.5,fe=(G[1]+ct[1])*.5,Jt=e(qt,fe);let ae;if(st){const Re=Rn(G,ct,V,F,3.4,!1);ae=new z(Re,m),ae.castShadow=!0,ae.receiveShadow=!0,ae.userData={buildingId:t.id,wallKey:Et,isMainFacade:!0},i.add(ae),o.push(ae);const kt=Rn(G,ct,F,U,3.4,!1),Se=new z(kt,n.c02GalleryCream);Se.castShadow=!0,Se.receiveShadow=!0,Se.userData={buildingId:t.id,wallKey:Et,isMainFacade:!0},i.add(Se),o.push(Se)}else{const Re=et?y:m,kt=Rn(G,ct,V,U,3.5,!1);ae=new z(kt,Re),ae.castShadow=!0,ae.receiveShadow=!0,ae.userData={buildingId:t.id,wallKey:Et,isMainFacade:!1},i.add(ae),o.push(ae)}const ye=Rn(G,ct,Jt-.15,U,3.5,!0),ne=new z(ye,new Mt({visible:!1}));ne.position.set(te*.04,0,Yt*.04),ne.visible=!1,ne.userData={buildingId:t.id,wallKey:Et,isPhotoOverlay:!0},i.add(ne);const ie=new ge;if(ie.userData={buildingId:t.id,wallKey:Et,isFacadeDetail:!0,isMainDetail:st},!st&&!et&&!_t&&Z>=4.5){const Re=(e(G[0],G[1])+e(ct[0],ct[1]))*.5;lg(ie,G,ct,Re,U,2,n)}i.add(ie);const pe={wallKey:Et,label:st?`Fachada principal (Sur) · ${Z.toFixed(1).replace(".",",")} m`:gi(te,Yt,Z),mesh:ae,overlayMesh:ne,decGroup:ie,width:Z,height:U-(Jt-.15),midX:qt,midZ:fe,midGroundY:Jt,nx:te,nz:Yt,hasPhoto:!1,photoDataUrl:null};r.set(Et,pe),st&&(a=pe)}}const O=a.decGroup,{fYaw:B,placeOnFacade:X}=Dn(C,w,_,b,e),tt=[.205,.4,.6,.795],it=[.115,.302,.5,.698,.885],lt=1.18,J=X(.5,D-.75,.68);M(J,E+.12,1.5,1.48,n.lintelStone,0,0,0,!1,!0),O.add(J);const k=X(.5,F,.68);M(k,E+.16,.24,1.48,m,0,0,0,!0,!0),O.add(k);const rt=X(.5,U-.12,.68);M(rt,E+.16,.14,1.46,n.c02GalleryCream,0,0,0),O.add(rt);const K=X(.025,(D+F)*.5,lt*.5+.08);M(K,.92,F-D+.1,lt+.18,m,0,0,0,!0,!0),O.add(K);const ht=X(.025,(F+U)*.5,lt*.5+.08);M(ht,.88,U-F,.42,S,0,0,lt*.5-.08,!0,!0),O.add(ht);const vt=X(.972,(D+U-1.35)*.5,lt*.5+.1);M(vt,1.08,U-1.35-D,lt+.2,m,0,0,0,!0,!0),M(vt,1.08,1.35,.34,S,0,(U-D-1.35)*.5,lt*.5-.04,!0);const It=new z(new Qt(.045,.045,U-D,8),n.iron);It.position.set(.42,.68,lt*.5+.14),vt.add(It),O.add(vt);for(let ut=0;ut<tt.length;ut++){const Ut=tt[ut],Bt=X(Ut,D,lt);M(Bt,.52,.18,.52,n.lintelStone,0,.09,0,!0);const G=new z(new Qt(.2,.22,2.02,12),m);G.position.y=1.19,G.castShadow=!0,G.receiveShadow=!0,Bt.add(G),M(Bt,.5,.16,.5,n.lintelStone,0,2.28,0,!0),(ut===1||ut===2)&&M(Bt,.26,.28,.06,n.c02GalleryCream,0,2.95,.19),O.add(Bt);const ct=X(Ut,F+.12,lt),Z=new z(new Qt(.085,.095,1.98,10),n.c02DarkWood);Z.position.y=.99,Z.castShadow=!0,ct.add(Z),M(ct,.34,.14,.22,n.c02DarkWood,0,1.98,0,!0),O.add(ct)}const bt=[.045,...tt,.955];for(let ut=0;ut<5;ut++){const Ut=bt[ut],Bt=bt[ut+1],G=(Ut+Bt)*.5,ct=(Bt-Ut)*E+.08,Z=X(G,D+2.34,lt);Xl(Z,ct,.22,.86,.34,m,0,0,0),O.add(Z);const st=X(G,F+2.02,lt);Xl(st,ct+.02,.28,1.48,.28,S,0,0,0),M(st,1.12,.24,.05,n.c02SpandrelPlaque,0,1.06,.155),O.add(st);const et=X(G,F+.12,lt+.02),_t=ct-.16,Et=.96;M(et,_t,.038,.038,n.iron,0,Et,0),M(et,_t,.03,.03,n.iron,0,.1,0);const te=Math.max(9,Math.round(_t*4.5));for(let Yt=0;Yt<te;Yt++){const qt=(Yt/(te-1)-.5)*(_t-.08);if(M(et,.02,Et,.02,n.iron,qt,Et*.5,0),Yt%2===1&&Yt<te-1){const fe=new z(new Ci(.065,.011,6,10),n.iron);fe.position.set(qt,.24,0),et.add(fe)}}if(ut<4)for(const Yt of[-_t*.24,_t*.24]){M(et,.58,.16,.18,n.c15PotClay,Yt,Et-.06,.08);for(let qt=-2;qt<=2;qt++){const fe=new z(new eo(.085,0),n.c02IvyClusterMat);if(fe.position.set(Yt+qt*.1,Et+.06,.09),et.add(fe),Math.abs(qt)<=1){const Jt=new z(new eo(.048,0),n.c02GeraniumRedMat);Jt.position.set(Yt+qt*.13,Et+.12,.12),et.add(Jt)}}}ut>=3&&Yl(et,.25,0,-.45,-.35,n.c02GalleryCream),O.add(et)}for(let ut=0;ut<it.length;ut++){const Ut=it[ut],Bt=X(Ut,F+1.28,.02);M(Bt,1.38,2.28,.06,n.c02DarkWood,0,0,.03),M(Bt,.56,1.68,.04,n.darkGlass,-.32,.14,.055),M(Bt,.56,1.68,.04,n.darkGlass,.32,.14,.055),M(Bt,1.32,.04,.05,n.c02DarkWood,0,.2,.072),M(Bt,.05,2.2,.055,n.c02DarkWood,0,0,.072),O.add(Bt);const G=X(Ut,D,.02);if(ut===2){const ct=new Mn;ct.moveTo(-.68,0),ct.lineTo(-.68,1.65),ct.absarc(0,1.65,.68,Math.PI,0,!0),ct.lineTo(.68,0),ct.closePath();const Z=new z(new zn(ct,{depth:.08,bevelEnabled:!1,curveSegments:14}),n.c02DarkWood);Z.position.z=.01,G.add(Z),M(G,1,.45,.03,n.c02GalleryCream,0,1.85,.095)}else if(ut===0)M(G,1.08,1.98,.06,n.belfryDark,0,1.02,.03);else{M(G,1.02,1.56,.08,n.c02DarkWood,0,1.48,.035),M(G,.84,1.38,.04,n.darkGlass,0,1.48,.065);for(let ct=-2;ct<=2;ct++)M(G,.02,1.42,.02,n.iron,ct*.17,1.48,.1);Yl(G,.72,0,.46,.25,n.iron)}O.add(G)}const Rt=X(.96,D,lt+.26),xt=new z(new Qt(.62,.65,.36,12,1,!1,-Math.PI*.5,Math.PI),m);xt.position.y=.16,xt.castShadow=!0,Rt.add(xt);const $=ra(20207),I=(ut,Ut,Bt,G,ct,Z,st=0)=>{const et=new z(new qn(ct,ct*.92),Z);et.position.set(Ut,Bt,G),et.rotation.set(($()-.5)*.35,($()-.5)*.55,st),et.castShadow=!0,ut.add(et);const _t=new z(new qn(ct*.85,ct*.85),Z);_t.position.set(Ut,Bt,G+.05),_t.rotation.set(.32+($()-.5)*.35,.72+($()-.5)*.5,st+.6),ut.add(_t)},ft=new z(new Qt(.055,.09,3.35,7),n.c02VineWoodMat);ft.position.set(.12,1.78,.04),ft.rotation.z=.12,Rt.add(ft);const dt=new z(new Qt(.038,.055,4.8,6),n.c02VineWoodMat);dt.position.set(-2.05,3.62,.06),dt.rotation.z=Math.PI*.5-.06,Rt.add(dt);for(let ut=0;ut<28;ut++){const Ut=-.55-ut*.21+($()-.5)*.28,Bt=3.55+Math.sin(ut*.7)*.36+(ut<5?-ut*.18:0),G=.08+($()-.5)*.14;I(Rt,Ut,Bt,G,.78+$()*.42,n.c02IvyMat,$()*Math.PI)}for(let ut=0;ut<18;ut++){const Ut=.55+ut*.2,Bt=.2+($()-.5)*.4;I(Rt,Bt,Ut,.1+($()-.5)*.1,.65+$()*.38,n.c02IvyMat,$()*Math.PI)}const St=X(.98,D+3.52,lt+.32);l.push(hg(St,.62,n)),O.add(St),O.add(Rt);const At=(C[0]-w[0])/E,Nt=(C[1]-w[1])/E,Ft=-_,N=-b,R=[g,x,p].filter(Boolean).flatMap(ut=>ut.exterior);let nt=1/0,gt=-1/0,yt=1/0,mt=-1/0;for(const[ut,Ut]of R){const Bt=ut*At+Ut*Nt,G=ut*Ft+Ut*N;Bt<nt&&(nt=Bt),Bt>gt&&(gt=Bt),G<yt&&(yt=G),G>mt&&(mt=G)}const Xt={cx:(nt+gt)*.5*At+(yt+mt)*.5*Ft,cz:(nt+gt)*.5*Nt+(yt+mt)*.5*N,ux:At,uz:Nt,vx:Ft,vz:N,lenU:gt-nt,lenV:mt-yt},Dt=3.45;ug(i,Xt,U,Dt,v,y,m,n);for(const ut of it)dg(i,Xt,(ut-.5)*E,U,Dt,v,S,n,B);const ee=(r.get(`${x.id}_e4`)||a).decGroup,Ct=[13.53,-24.11],zt=[10.98,-13.51],Gt=Math.hypot(zt[0]-Ct[0],zt[1]-Ct[1]),le=Dn(Ct,zt,(zt[1]-Ct[1])/Gt,-(zt[0]-Ct[0])/Gt,e);for(let ut=0;ut<14;ut++){const Ut=le.placeOnFacade(.025,D+.3+ut*.48,.04);M(Ut,ut%2===0?.5:.32,.42,.08,m,0,0,0,!0),ee.add(Ut)}for(const[ut,Ut]of[[.28,!1],[.56,!0]]){const Bt=le.placeOnFacade(ut,D+1.55,.03);M(Bt,1.06,1.62,.09,m,0,0,.03),M(Bt,.82,1.38,.05,n.darkGlass,0,0,.06);for(let Z=-2;Z<=2;Z++)M(Bt,.02,1.38,.02,n.iron,Z*.16,0,.095);ee.add(Bt);const G=le.placeOnFacade(ut,F+1.48,.03);M(G,1.08,1.88,.09,m,0,0,.03),M(G,.84,1.64,.05,n.darkGlass,0,0,.06),M(G,1.06,.04,.04,n.iron,0,-.35,.1);for(let Z=-2;Z<=2;Z++)M(G,.02,.5,.02,n.iron,Z*.18,-.6,.1);ee.add(G);const ct=le.placeOnFacade(Ut?.52:.34,U+1.35,.03);if(!Ut)M(ct,.72,1.02,.08,m,0,0,.03),M(ct,.52,.84,.05,n.darkGlass,0,0,.055);else{M(ct,1.08,1.72,.08,m,0,0,.03),M(ct,.86,1.5,.05,n.c02DarkWood,0,0,.055),M(ct,1.24,.12,.44,n.lintelStone,0,-.88,.2,!0),M(ct,1.2,.035,.035,n.iron,0,-.02,.38);for(let Z=-4;Z<=4;Z++)M(ct,.02,.88,.02,n.iron,Z*.13,-.45,.38)}ee.add(ct)}for(let ut=0;ut<18;ut++){const Ut=.02+ut%6*.055,Bt=D+3.1+Math.floor(ut/6)*.52+($()-.5)*.26,G=le.placeOnFacade(Ut,Bt,.12);I(G,0,0,0,.72+$()*.36,n.c02IvyMat,$()*Math.PI),ee.add(G)}const Ht=le.placeOnFacade(-.14,D+.65,1.55);Ht.rotation.y+=Math.PI*.5,M(Ht,3,.04,.04,n.iron,0,.5,0),M(Ht,3,.035,.035,n.iron,0,-.45,0);for(let ut=0;ut<15;ut++)M(Ht,.022,1,.022,n.iron,(ut/14-.5)*2.85,.02,0);for(let ut=0;ut<14;ut++)I(Ht,(ut/13-.5)*2.75,.16+($()-.5)*.28,($()-.5)*.12,.72+$()*.3,n.c02IvyMat,$()*Math.PI);if(ee.add(Ht),c){const ut=c.exterior,Ut=Math.min(...ut.map(([ae,ye])=>e(ae,ye))),Bt=12.6;si(s,t.id,c);for(let ae=0;ae<ut.length;ae++){const ye=ut[ae],ne=ut[(ae+1)%ut.length],ie=Math.hypot(ne[0]-ye[0],ne[1]-ye[1]);if(ie<.05)continue;const pe=`${c.id}_e${ae}`,Re=Rn(ye,ne,Ut-2.6,Bt,3,!1),kt=new z(Re,m);kt.castShadow=!0,kt.receiveShadow=!0,kt.userData={buildingId:t.id,wallKey:pe,isMainFacade:!1},i.add(kt),o.push(kt);const Se=Rn(ye,ne,Ut,Bt,3,!0),xe=new z(Se,new Mt({visible:!1}));xe.visible=!1,xe.userData={buildingId:t.id,wallKey:pe,isPhotoOverlay:!0},i.add(xe);const Pe=(ne[1]-ye[1])/ie,Xe=-(ne[0]-ye[0])/ie;r.set(pe,{wallKey:pe,label:gi(Pe,Xe,ie),mesh:kt,overlayMesh:xe,decGroup:new ge,width:ie,height:Bt-Ut,midX:(ye[0]+ne[0])*.5,midZ:(ye[1]+ne[1])*.5,midGroundY:e((ye[0]+ne[0])*.5,(ye[1]+ne[1])*.5),nx:Pe,nz:Xe,hasPhoto:!1,photoDataUrl:null})}const G=new Mn;ut.forEach(([ae,ye],ne)=>{ne===0?G.moveTo(ae,-ye):G.lineTo(ae,-ye)}),G.closePath();const ct=new z(new di(G),n.c02IvyClusterMat);ct.rotation.x=-Math.PI/2,ct.position.y=Bt+.04,ct.receiveShadow=!0,i.add(ct);const Z=ra(33007);for(let ae=0;ae<54;ae++){const ye=ae<34?3:0,ne=ut[ye],ie=ut[(ye+1)%ut.length],pe=Z(),Re=ne[0]+(ie[0]-ne[0])*pe+(Z()-.5)*.28,kt=ne[1]+(ie[1]-ne[1])*pe+(Z()-.5)*.28,Se=Bt-.06+Z()*.42;I(i,Re,Se,kt,.68+Z()*.46,n.c02IvyMat,Z()*Math.PI)}for(let ae=0;ae<16;ae++){const ye=1.65+(Z()-.5)*1.3,ne=-7.8+(Z()-.5)*1.7,ie=Bt+.35+Z()*1.05;I(i,ye,ie,ne,.66+Z()*.34,n.c02IvyMat,Z()*Math.PI);const pe=new z(new ji(.08+Z()*.04,1),n.c02TrumpetRedMat);pe.position.set(ye+.14,ie+.08,ne+.12),i.add(pe)}const st=new ge;st.position.set(2.35,Bt-.1,-6.2),st.rotation.y=.36,M(st,.08,1.85,.08,n.c02DarkWood,-.52,.5,0,!0),M(st,.08,1.85,.08,n.c02DarkWood,.52,.5,0,!0),M(st,1.32,.74,.06,n.c02WelcomeSign,0,1.25,.04,!0),i.add(st);const et=e(2.8,-3.5);l.push(fg(i,2.8,et-.15,-3.5,n));const _t=[-3.62,-2.53],Et=[-10,-3.6],te=Math.hypot(Et[0]-_t[0],Et[1]-_t[1]),Yt=new ge,qt=(_t[0]+Et[0])*.5,fe=(_t[1]+Et[1])*.5,Jt=e(qt,fe);Yt.position.set(qt,Jt+.55,fe),Yt.rotation.y=Math.atan2(1.0700000000000003,Et[0]-_t[0]),M(Yt,te,.04,.04,n.iron,0,.45,0),M(Yt,te,.035,.035,n.iron,0,-.35,0);for(let ae=0;ae<24;ae++)M(Yt,.022,.96,.022,n.iron,(ae/23-.5)*te,.02,0);for(const ae of[-te*.5,0,te*.5])M(Yt,.09,1.25,.09,n.c02DarkWood,ae,-.05,0,!0);i.add(Yt)}if(f){const ut=f.exterior,Ut=Math.min(...ut.map(([ne,ie])=>e(ne,ie))),G=Math.max(...ut.map(([ne,ie])=>e(ne,ie)))+4.25;h=Math.max(h,G),si(s,t.id,f);for(let ne=0;ne<ut.length;ne++){const ie=ut[ne],pe=ut[(ne+1)%ut.length],Re=Math.hypot(pe[0]-ie[0],pe[1]-ie[1]);if(Re<.05)continue;const kt=`${f.id}_e${ne}`,Se=Rn(ie,pe,Ut-3.6,G,3.3,!1),xe=new z(Se,m);xe.castShadow=!0,xe.receiveShadow=!0,xe.userData={buildingId:t.id,wallKey:kt,isMainFacade:!1},i.add(xe),o.push(xe);const Pe=Rn(ie,pe,Ut,G,3.3,!0),Xe=new z(Pe,new Mt({visible:!1}));Xe.visible=!1,Xe.userData={buildingId:t.id,wallKey:kt,isPhotoOverlay:!0},i.add(Xe);const wt=new ge;wt.userData={buildingId:t.id,wallKey:kt,isFacadeDetail:!0,isMainDetail:!1},i.add(wt);const Zt=(pe[1]-ie[1])/Re,oe=-(pe[0]-ie[0])/Re;r.set(kt,{wallKey:kt,label:gi(Zt,oe,Re),mesh:xe,overlayMesh:Xe,decGroup:wt,width:Re,height:G-Ut,midX:(ie[0]+pe[0])*.5,midZ:(ie[1]+pe[1])*.5,midGroundY:e((ie[0]+pe[0])*.5,(ie[1]+pe[1])*.5),nx:Zt,nz:oe,hasPhoto:!1,photoDataUrl:null})}const ct=ut[5],Z=ut[0],st=Math.hypot(Z[0]-ct[0],Z[1]-ct[1]),et=(Z[0]-ct[0])/st,_t=(Z[1]-ct[1])/st,Et=-_t,te=et;let Yt=1/0,qt=-1/0,fe=1/0,Jt=-1/0;for(const[ne,ie]of ut){const pe=ne*et+ie*_t,Re=ne*Et+ie*te;pe<Yt&&(Yt=pe),pe>qt&&(qt=pe),Re<fe&&(fe=Re),Re>Jt&&(Jt=Re)}const ae={cx:(Yt+qt)*.5*et+(fe+Jt)*.5*Et,cz:(Yt+qt)*.5*_t+(fe+Jt)*.5*te,ux:et,uz:_t,vx:Et,vz:te,lenU:qt-Yt,lenV:Jt-fe};Ei(i,ae,G,.56,A,m,n,-1,!1);const ye=r.get(`${f.id}_e5`);if(ye){const ne=ye.decGroup,ie=Dn(ct,Z,(Z[1]-ct[1])/st,-(Z[0]-ct[0])/st,e),pe=ie.groundAtS(.14),Re=ie.placeOnFacade(.14,pe,.03);M(Re,2.32,.24,.14,n.c02DarkWood,0,2.52,.04,!0),M(Re,2.05,2.48,.07,n.c02BarnDoor,0,1.22,.03,!0),ne.add(Re);const kt=ie.groundAtS(.4),Se=G-(kt-.15),xe=st*.5,Pe=ie.placeOnFacade(.4,kt-.1+Se*.5,.065),Xe=new z(new qn(xe,Se+.15),n.c02IvyMat);Xe.receiveShadow=!0,Pe.add(Xe),ne.add(Pe);const wt=ra(44007);for(let oe=0;oe<28;oe++){const Ae=.18+wt()*.44,Ge=ie.groundAtS(Ae),Fe=.1+wt()*.85;if(Ae<.27&&Fe<.52&&wt()>.35)continue;const P=Ge+Fe*(G-Ge),j=ie.placeOnFacade(Ae,P,.09+wt()*.11),ot=new z(new qn(.95+wt()*.45,.9+wt()*.45),n.c02IvyMat);ot.rotation.set((wt()-.5)*.24,(wt()-.5)*.38,wt()*Math.PI),ot.castShadow=!0,ot.receiveShadow=!0,j.add(ot),ne.add(j)}const Zt=ie.placeOnFacade(.84,G-1.15,.03);M(Zt,.78,.14,.12,n.lintelStone,0,.38,.04),M(Zt,.6,.66,.07,n.belfryDark,0,0,.03),ne.add(Zt)}}for(const ut of[d,u].filter(Boolean)){const Ut=ut.exterior,Bt=Ut.map(([st,et])=>e(st,et)),G=Math.min(...Bt),Z=Math.max(...Bt)+2.85;si(s,t.id,ut);for(let st=0;st<Ut.length;st++){const et=Ut[st],_t=Ut[(st+1)%Ut.length],Et=Math.hypot(_t[0]-et[0],_t[1]-et[1]);if(Et<.05)continue;const te=`${ut.id}_e${st}`,Yt=Rn(et,_t,G-3,Z,3.4,!1),qt=new z(Yt,m);qt.castShadow=!0,qt.receiveShadow=!0,qt.userData={buildingId:t.id,wallKey:te,isMainFacade:!1},i.add(qt),o.push(qt);const fe=Rn(et,_t,G,Z,3.4,!0),Jt=new z(fe,new Mt({visible:!1}));Jt.visible=!1,Jt.userData={buildingId:t.id,wallKey:te,isPhotoOverlay:!0},i.add(Jt);const ae=(_t[1]-et[1])/Et,ye=-(_t[0]-et[0])/Et;r.set(te,{wallKey:te,label:gi(ae,ye,Et),mesh:qt,overlayMesh:Jt,decGroup:new ge,width:Et,height:Z-G,midX:(et[0]+_t[0])*.5,midZ:(et[1]+_t[1])*.5,midGroundY:e((et[0]+_t[0])*.5,(et[1]+_t[1])*.5),nx:ae,nz:ye,hasPhoto:!1,photoDataUrl:null})}As(i,Ut,Z,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(h,U+3.6),lanternRefs:l,customFocus:{x:8.5,z:1.5,lookX:-2.5,lookZ:-14,pitch:.13},customStyleLabel:"Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)"}}function Ji(i,t,e,n,o,s,r,a,l){const[h,d]=t,[u,c]=e,f=u-h,g=c-d,x=Math.hypot(f,g),p=g/x,m=-f/x,y=Dn(t,e,p,m,l).placeOnFacade(n,o,.02);M(y,s+.22,.14,.12,a.c06CutStone,0,r*.5+.06,.04,!0),M(y,s+.22,.12,.16,a.c06CutStone,0,-r*.5-.05,.06,!0),M(y,s,r,.06,a.belfryDark,0,0,.02),M(y,s-.12,r-.1,.04,a.c06WoodShutter,0,0,.042),i.add(y)}function mg(i,t,e){const n=new ge;M(n,.06,.34,.05,e.iron,0,-.05,.03),M(n,.04,.04,t,e.iron,0,.08,t*.5);const o=new z(new _e(.028,.32,.028),e.iron);o.position.set(0,-.05,t*.36),o.rotation.x=.76,n.add(o);const s=new z(new Ci(.07,.012,6,12),e.iron);s.rotation.y=Math.PI/2,s.position.set(0,-.01,t*.24),n.add(s);const r=t-.04,a=new z(new Pn(.19,.16,4),e.iron);a.rotation.y=Math.PI/4,a.position.set(0,.02,r),n.add(a);const l=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),h=new z(new Qt(.115,.08,.27,4),l);h.rotation.y=Math.PI/4,h.position.set(0,-.15,r),n.add(h);const d=new z(new Qt(.085,.04,.06,4),e.iron);d.rotation.y=Math.PI/4,d.position.set(0,-.31,r),n.add(d);const u=new Ri(16758880,0,20,1.65);return u.position.set(0,-.22,r+.22),n.add(u),i.add(n),{glassMat:l,light:u}}function gg(i,t,e,n,o){M(i,.17,.1,.54,o,t,e+.1,n,!0),M(i,.15,.1,.39,o,t,e,n-.075,!0),M(i,.14,.09,.24,o,t,e-.09,n-.15,!0)}function $l(i,t,e,n,o,s,r="z"){const l=[[0,0,.24,.08075],[.24,.08075,.54,.095],[.54,.095,.82,.04275],[.82,.04275,1,0]];for(const[h,d,u,c]of l){const f=e+h*n,g=e+u*n,x=g-f,p=c-d,m=Math.hypot(x,p),S=new z(new _e(.018,m+.008,.018),s),y=(f+g)*.5,v=(d+c)*.5;r==="z"?(S.position.set(t,y,o+v),S.rotation.x=Math.atan2(p,x)):(S.position.set(t+(r==="x+"?v:-v),y,o),S.rotation.z=(r==="x+"?-1:1)*Math.atan2(p,x)),i.add(S)}}function ql(i,t,e,n,o,s=!1){M(i,t,.12,e,o.c06CutStone,0,-.06,e*.5+.02,!0,!0);for(let u=0;u<n;u++){const f=((n===1?.5:u/(n-1))-.5)*(t-.42);gg(i,f,-.26,e*.46,o.c06CutStone)}const r=.96,a=e-.04,l=t-.08,h=s?o.c06RailTop:o.iron;M(i,l,.036,.036,h,0,r,a),M(i,l,.022,.022,o.iron,0,r-.16,a+.038),M(i,l,.026,.026,o.iron,0,.24,a+.08),M(i,l,.03,.03,o.iron,0,.04,a);const d=Math.max(10,Math.round(l*6.8));for(let u=0;u<d;u++){const c=(u/(d-1)-.5)*(l-.06);if($l(i,c,.02,r-.02,a,o.iron,"z"),u<d-1&&u%2===0){const f=c+(l-.06)/((d-1)*2),g=new z(new Ci(.048,.008,5,10),o.iron);g.position.set(f,.13,a+.048),i.add(g)}}for(const u of[-1,1]){const c=u*(l*.5-.01),f=u>0?"x+":"x-";M(i,.03,.034,e-.06,h,c,r,e*.5+.01),M(i,.026,.026,e-.06,o.iron,c,.04,e*.5+.01);for(let g=0;g<4;g++){const x=.14+g/3*(e-.2);$l(i,c,.02,r-.02,x,o.iron,f)}}}function aa(i,t,e,n,o,s=.34,r=.22){M(i,t+s,r,.14,o.c06CutStone,0,e*.5+r*.45,.04,!0),n&&M(i,t+.24,.11,.18,o.c06CutStone,0,-e*.5-.05,.06,!0),M(i,t+.08,e+.04,.06,o.belfryDark,0,0,.022),M(i,t,e,.045,o.c06WoodShutter,0,0,.046),M(i,.022,e-.06,.02,o.belfryDark,0,0,.066)}function xg(i,t,e,n,o){const s=new ge;s.position.set(t,e,n);const r=new z(new Qt(.24,.3,3,12),o.c06CutStone);r.position.y=.7,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new z(new Qt(.36,.32,.11,12),o.c06CutStone);a.position.y=2.02,a.castShadow=!0,s.add(a);const l=new z(new Qt(.22,.23,.28,12),o.belfryDark);l.position.y=2.21,s.add(l);const h=new z(new Qt(.38,.35,.11,12),o.c06CutStone);h.position.y=2.4,h.castShadow=!0,s.add(h);for(let c=0;c<4;c++){const f=c/4*Math.PI*2,g=new z(new _e(.06,.3,.06),o.c06CutStone);g.position.set(Math.cos(f)*.23,2.21,Math.sin(f)*.23),s.add(g)}const d=new z(new Pn(.42,.42,12),o.c06CutStone);d.position.y=2.66,d.castShadow=!0,s.add(d);const u=new z(new Pn(.11,.44,10),o.c06CutStone);u.position.y=3.04,u.castShadow=!0,s.add(u),i.add(s)}function _g(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=t.parts[0];si(s,t.id,h);const d=[14.35,-11.4],u=[22.35,-9.35],c=[17.25,-22.74],f=[25.33,-20.74],g=e(d[0],d[1]),x=e(u[0],u[1]),p=(g+x)*.5,m=Math.min(g,x,e(c[0],c[1]),e(f[0],f[1])),S=m-3.6,y=g+7.35,v=y+4.4,A=new Mt({map:n.c06RubbleStone.map,bumpMap:n.c06RubbleStone.bumpMap,bumpScale:.13,roughness:.91,metalness:.02}),T=xi(n.c06RoofSlate,1,1),E=(st,et,_t,Et,te,Yt=!1)=>{const qt=Math.hypot(Et[0]-_t[0],Et[1]-_t[1]),fe=(Et[1]-_t[1])/qt,Jt=-(Et[0]-_t[0])/qt,ae=(_t[0]+Et[0])*.5,ye=(_t[1]+Et[1])*.5,ne=e(ae,ye),ie=Rn(_t,Et,S,y,te,!1),pe=new z(ie,A);pe.castShadow=!0,pe.receiveShadow=!0,pe.userData={buildingId:t.id,wallKey:st,isMainFacade:Yt},i.add(pe),o.push(pe);const Re=Rn(_t,Et,ne-.15,y,te,!0),kt=new z(Re,new Mt({visible:!1}));kt.position.set(fe*.04,0,Jt*.04),kt.visible=!1,kt.userData={buildingId:t.id,wallKey:st,isPhotoOverlay:!0},i.add(kt);const Se=new ge;Se.userData={buildingId:t.id,wallKey:st,isFacadeDetail:!0,isMainDetail:Yt},i.add(Se);const xe={wallKey:st,label:et,mesh:pe,overlayMesh:kt,decGroup:Se,width:qt,height:y-(ne-.15),midX:ae,midZ:ye,midGroundY:ne,nx:fe,nz:Jt,hasPhoto:!1,photoDataUrl:null};return r.set(st,xe),xe},C=Math.hypot(d[0]-u[0],d[1]-u[1]);a=E("main_front_south",`Fachada principal (Sur) · ${C.toFixed(1).replace(".",",")} m`,u,d,3.6,!0);const w=E("side_west","Fachada lateral Oeste · 11,7 m",d,c,3.6),_=E("rear_north","Fachada trasera (Norte) · 8,3 m",c,f,3.6),b=E("side_east","Fachada lateral Este · 11,8 m",f,u,3.6);Ji(w.decGroup,d,c,.25,p+3.85,.86,1.12,n,e),Ji(w.decGroup,d,c,.25,p+6.05,.84,1.04,n,e),Ji(_.decGroup,c,f,.3,p+3.85,.9,1.18,n,e),Ji(_.decGroup,c,f,.7,p+3.85,.9,1.18,n,e),Ji(_.decGroup,c,f,.3,p+6.1,.86,1.1,n,e),Ji(_.decGroup,c,f,.7,p+6.1,.86,1.1,n,e),Ji(b.decGroup,f,u,.62,p+3.85,.86,1.12,n,e),Ji(b.decGroup,f,u,.62,p+6.05,.84,1.06,n,e);const D=Math.hypot(u[0]-f[0],u[1]-f[1]),U=Dn(f,u,(u[1]-f[1])/D,-(u[0]-f[0])/D,e).placeOnFacade(.055,x+3.96,.04);l.push(mg(U,.68,n)),b.decGroup.add(U);const H=a.decGroup,V=d[0]-u[0],B=(d[1]-u[1])/C,X=-V/C,tt=Dn(u,d,B,X,e),it=Math.floor((y-m)/.48);for(let st=0;st<it;st++){const et=m+.24+st*.48;if(et>y-.15)continue;const Et=st%2===0?.46:.28,te=tt.placeOnFacade(0,et,.02);M(te,Et,.38,.06,n.c06CutStone,Et*.5-.02,0,.01),H.add(te);const Yt=tt.placeOnFacade(1,et,.02);M(Yt,Et,.38,.06,n.c06CutStone,-Et*.5+.02,0,.01),H.add(Yt)}const lt=tt.placeOnFacade(.012,(y+g)*.5,.1);lt.add(new z(new Qt(.04,.04,y-g+.2,8),n.iron)),H.add(lt);const J=tt.groundAtS(.27),k=tt.placeOnFacade(.27,J,.02),rt=1.12,K=2.08;for(const st of[-1,1])M(k,.22,K+.06,.16,n.c06CutStone,st*(rt*.5+.11),K*.5,.05,!0),M(k,.28,.24,.22,n.c06CutStone,st*(rt*.5+.11),.1,.07,!0);M(k,1.68,.28,.18,n.c06CutStone,0,K+.14,.06,!0),M(k,rt+.04,K+.02,.06,n.belfryDark,0,K*.5,.01),M(k,rt,K,.045,n.c06DoorWood,0,K*.5,.032);const ht=K*.38;M(k,rt,ht,.03,n.c06Kickplate,0,ht*.5,.055),M(k,.26,.84,.025,n.darkGlass,0,ht+.62,.058),M(k,.04,.16,.04,n.iron,.36,.96,.072),M(k,1.62,.08,.92,n.c06BenchTop,0,-.02,.46,!1,!0),H.add(k);const vt=tt.groundAtS(.095),It=tt.placeOnFacade(.095,vt+1.82,.02);M(It,.42,.42,.04,n.c06CRPlaque,0,0,.02),H.add(It);const bt=tt.placeOnFacade(.095,vt+1.24,.02);M(bt,.3,.3,.06,n.iron,0,0,.008),M(bt,.26,.26,.05,n.c06BenchTop,0,0,.022),H.add(bt);const Rt=tt.placeOnFacade(.085,vt+3.25,.03);M(Rt,.34,.46,.14,n.c06WhiteBox,0,0,.06,!0),M(Rt,.025,1.38,.025,n.iron,.05,.9,.02),M(Rt,.72,.025,.025,n.iron,-.3,1.58,.02),M(Rt,.025,.56,.025,n.iron,-.14,-.34,.02),M(Rt,.22,.025,.025,n.iron,-.04,-.6,.02),H.add(Rt);const xt=tt.placeOnFacade(.405,J+1.42,.03);M(xt,.24,.32,.12,n.iron,0,0,.06,!0),H.add(xt);const $=.66,I=tt.groundAtS($),ft=3.55,dt=I+.56,St=tt.placeOnFacade($,0,.3);M(St,ft,.13,.48,n.c06BenchTop,0,dt,0,!0,!0);for(const st of[-1.36,0,1.36]){const et=dt-.06,_t=m-.25;M(St,.24,et-_t,.38,n.c06CutStone,st,(et+_t)*.5,0,!0,!0)}H.add(St);const At=tt.placeOnFacade(.28,p+3.92,.02);M(At,1.06,.5,.05,n.c06WallPlaque,0,0,.02),H.add(At);const Nt=p+2.86,Ft=tt.placeOnFacade(.585,Nt,.01);ql(Ft,3.68,.58,5,n,!0),H.add(Ft);for(const st of[.46,.7]){const et=tt.placeOnFacade(st,Nt+1.01,.01);aa(et,.98,2.02,!1,n,.34,.22),H.add(et)}const N=p+5.28,R=tt.placeOnFacade(.46,N,.01);ql(R,1.74,.54,3,n,!1),H.add(R);const nt=tt.placeOnFacade(.46,N+.99,.01);aa(nt,.98,1.98,!1,n,.44,.22),H.add(nt);const gt=1.16,yt=tt.placeOnFacade(.7,N+1.98-gt*.5,.01);aa(yt,.92,gt,!0,n,.34,.2),H.add(yt);const mt=-B,Xt=-X,Dt=-Xt,Wt=mt,ee=[d,u,c,f];let Ct=1/0,zt=-1/0,Gt=1/0,le=-1/0;for(const[st,et]of ee){const _t=st*mt+et*Xt,Et=st*Dt+et*Wt;_t<Ct&&(Ct=_t),_t>zt&&(zt=_t),Et<Gt&&(Gt=Et),Et>le&&(le=Et)}const Ht={cx:(Ct+zt)*.5*mt+(Gt+le)*.5*Dt,cz:(Ct+zt)*.5*Xt+(Gt+le)*.5*Wt,ux:mt,uz:Xt,vx:Dt,vz:Wt,lenU:zt-Ct,lenV:le-Gt};Ei(i,Ht,y,.51,T,A,n,-1,!1);const ut=Math.min(3.5,Math.max(1.5,Ht.lenV*.5*.51)),Ut=(st,et,_t)=>[Ht.cx+st*Ht.ux+et*Ht.vx,_t,Ht.cz+st*Ht.uz+et*Ht.vz],Bt=-Ht.lenU*.5-.44,G=Ht.lenV*.5+.48,ct=Ut(Bt,0,y+ut+.04);for(const st of[-1,1]){const et=Ut(Bt,st*G,y-.14),_t=new q(...et),Et=new q(...ct),te=new q().subVectors(Et,_t),Yt=new z(new _e(.18,te.length()+.1,.24),n.darkTimber);Yt.position.copy(_t).add(Et).multiplyScalar(.5),Yt.quaternion.setFromUnitVectors(new q(0,1,0),te.normalize()),i.add(Yt)}const Z=Ut(-Ht.lenU*.5+1.85,2.78,y+ut*.62);return xg(i,Z[0],Z[1],Z[2],n),{walls:r,mainFacade:a,buildingMaxY:v,lanternRefs:l,customFocus:{x:14.2,z:.2,lookX:18.35,lookZ:-10.38,pitch:.22},customStyleLabel:"Arquitectura real modelada en 3D (Casa Rural nº 9: piedra del Sobrarbe, balcones de forja panzuda, banco corrido y chimenea espantabrujas)"}}function vg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.6;if(!(y+.95>o))for(let v=0;v<m;v++){const A=(v+1)/(m+1),T=new ge;T.position.set(a+u*A+g*.03,y,l+c*A+x*.03),T.rotation.y=p,M(T,1,1.38,.08,r.c12DoorStone,0,0,.03),M(T,.74,1.12,.05,r.c12DarkTimber,0,0,.06),M(T,.58,.92,.04,r.darkGlass,0,0,.078),i.add(T)}}}function ca(i,t,e,n,o){const a=t*.5,l=e*.5,h=t-.14*2,d=e-.14*2;M(i,.14,e-.14,.09,o.c12WhiteTrim,-a+.14*.5,-.14*.5,.055,!0),M(i,.14,e-.14,.09,o.c12WhiteTrim,a-.14*.5,-.14*.5,.055,!0),M(i,t+.04,.14,.11,o.c12WhiteTrim,0,-l+.14*.5,.065,!0);const u=new Mn;u.moveTo(-a,0),u.quadraticCurveTo(0,.11,a,0),u.lineTo(a,.14+.02),u.quadraticCurveTo(0,.11+.14+.02,-a,.14+.02),u.closePath();const c=new z(new zn(u,{depth:.09,bevelEnabled:!1,curveSegments:14}),o.c12WhiteTrim);c.position.set(0,l-.14,.01),c.castShadow=!0,i.add(c);const f=new Mn;f.moveTo(-h*.5,-d*.5),f.lineTo(h*.5,-d*.5),f.lineTo(h*.5,d*.5),f.quadraticCurveTo(0,d*.5+.11,-h*.5,d*.5),f.closePath();const g=new z(new di(f,12),o.c12RevealBlueGrey);g.position.set(0,0,.032),i.add(g),M(i,.11,d,.065,o.c12RevealBlueGrey,-h*.5+.055,0,.058),M(i,.11,d,.065,o.c12RevealBlueGrey,h*.5-.055,0,.058),M(i,h,.09,.065,o.c12RevealBlueGrey,0,-d*.5+.045,.058);const x=h-.18,p=d-.14;M(i,x,p,.035,o.c12DarkTimber,0,-.02,.048);const m=(x-.11)*.5,S=p-.14;if(M(i,m,S,.028,o.darkGlass,-m*.5-.018,-.02,.06),M(i,m,S,.028,o.darkGlass,m*.5+.018,-.02,.06),M(i,.04,p-.04,.042,o.c12DarkTimber,0,-.02,.068),M(i,x-.04,.04,.04,o.c12DarkTimber,0,p*.22,.068),n){const y=Math.min(.56,p*.34),v=-d*.5+.04,A=.115;M(i,h-.02,.032,.032,o.iron,0,v+y,A),M(i,h-.02,.026,.026,o.iron,0,v+.04,A);const T=Math.max(5,Math.round(h*6.5));for(let E=0;E<T;E++){const w=(E/(T-1)-.5)*(h-.14);M(i,.02,y,.02,o.iron,w,v+y*.5,A)}}}function Mg(i,t,e,n){const r=t*.5,a=e*.5,l=t-.14*2,h=e-.14;M(i,.14,e-.14,.095,n.c12WhiteTrim,-r+.14*.5,-.14*.5,.055,!0),M(i,.14,e-.14,.095,n.c12WhiteTrim,r-.14*.5,-.14*.5,.055,!0);const d=new Mn;d.moveTo(-r,0),d.quadraticCurveTo(0,.14,r,0),d.lineTo(r,.14+.03),d.quadraticCurveTo(0,.14+.14+.03,-r,.14+.03),d.closePath();const u=new z(new zn(d,{depth:.095,bevelEnabled:!1,curveSegments:16}),n.c12WhiteTrim);u.position.set(0,a-.14,.01),u.castShadow=!0,i.add(u);const c=new Mn;c.moveTo(-l*.5,-a),c.lineTo(l*.5,-a),c.lineTo(l*.5,a-.14),c.quadraticCurveTo(0,a-.14+.14,-l*.5,a-.14),c.closePath();const f=new z(new di(c,14),n.c12RevealBlueGrey);f.position.set(0,0,.032),i.add(f),M(i,.14,h,.075,n.c12RevealBlueGrey,-l*.5+.07,-.14*.5,.06),M(i,.14,h,.075,n.c12RevealBlueGrey,l*.5-.07,-.14*.5,.06);const g=l-.24,x=h-.12;M(i,g,x,.04,n.c12DarkTimber,0,-.14*.5-.04,.048);const p=(g-.12)*.5;M(i,p,x*.62,.03,n.darkGlass,-p*.5-.018,.14,.062),M(i,p,x*.62,.03,n.darkGlass,p*.5+.018,.14,.062),M(i,.04,x,.045,n.c12DarkTimber,0,-.14*.5-.04,.07);const m=t+.14,S=.36;M(i,m,.11,S,n.c12DoorStone,0,-a-.04,S*.5+.02,!0);const y=1,v=-a+.02,A=S-.03;M(i,m-.04,.038,.038,n.iron,0,v+y,A),M(i,m-.04,.03,.03,n.iron,0,v+.09,A);const T=11;for(let E=0;E<T;E++){const C=(E/(T-1)-.5)*(m-.14);M(i,.022,y,.022,n.iron,C,v+y*.5,A)}for(const E of[-.77,m*.5-.03])M(i,.032,.038,S-.05,n.iron,E,v+y,S*.5+.01),M(i,.028,.028,S-.05,n.iron,E,v+.09,S*.5+.01)}function yg(i,t){const h=.41999999999999993,d=1.14-.16,u=new Mn;u.moveTo(-1.52,-1.14),u.lineTo(-1.52,h+.04),u.bezierCurveTo(-1.52,1.14+.06,-1.52*.45,1.14+.14,0,1.14+.14),u.bezierCurveTo(1.52*.45,1.14+.14,1.52,1.14+.06,1.52,h+.04),u.lineTo(1.52,-1.14),u.lineTo(1.36,-1.14),u.lineTo(1.36,h),u.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),u.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,h),u.lineTo(-1.36,-1.14),u.closePath();const c=new z(new zn(u,{depth:.1,bevelEnabled:!1,curveSegments:22}),t.c12WhiteTrim);c.position.set(0,0,.02),c.castShadow=!0,c.receiveShadow=!0,i.add(c);const f=new Mn;f.moveTo(-1.36,-1.14),f.lineTo(1.36,-1.14),f.lineTo(1.36,h),f.bezierCurveTo(1.36,d-.02,1.36*.44,d+.12,0,d+.12),f.bezierCurveTo(-1.36*.44,d+.12,-1.36,d-.02,-1.36,h),f.closePath();const g=new di(f,22),x=g.attributes.position,p=g.attributes.uv,m=d+.12- -1.14;for(let b=0;b<x.count;b++){const D=(x.getX(b)+1.36)/2.72,F=(x.getY(b)+1.14)/m;p.setXY(b,D,F)}p.needsUpdate=!0;const S=new z(g,t.c12LoggiaVaultMat);S.position.set(0,0,.036),i.add(S),M(i,.09,h+1.14,.12,t.c12RevealBlueGrey,-1.36+.045,(-1.14+h)*.5,.068),M(i,.09,h+1.14,.12,t.c12RevealBlueGrey,1.36-.045,(-1.14+h)*.5,.068);const y=3.14,v=.62;M(i,y,.14,v,t.c12DoorStone,0,-1.14-.05,v*.5+.02,!0),M(i,y+.06,.06,v+.04,t.c12DoorStone,0,-1.14-.02,v*.5+.02,!0);const A=7;for(let b=0;b<A;b++){const F=-1.36+b/(A-1)*2.72;M(i,.16,.16,.46,t.c12DoorStone,F,-1.14-.18,.25,!0),M(i,.14,.16,.28,t.c12DoorStone,F,-1.14-.3,.16,!0)}const T=.96,E=-1.14+.02,C=v-.05;M(i,y-.06,.042,.042,t.iron,0,E+T,C),M(i,y-.06,.032,.032,t.iron,0,E+T-.15,C),M(i,y-.06,.032,.032,t.iron,0,E+.12,C);const w=17;for(let b=0;b<w;b++){const D=b/(w-1),F=(D-.5)*(y-.16),U=Math.sin(D*Math.PI)*.065;if(M(i,.024,T,.024,t.iron,F,E+T*.5,C+U),b%2===1&&b<w-1){const H=new z(new Ci(.068,.012,6,12),t.iron);H.position.set(F,E+T-.075,C+U),i.add(H)}}const _=new z(new Ci(.22,.016,6,16),t.iron);_.position.set(0,E+T*.52,C+.075),i.add(_);for(const b of[-1.53,y*.5-.04])M(i,.038,.042,v-.06,t.iron,b,E+T,v*.5+.01),M(i,.032,.032,v-.06,t.iron,b,E+.12,v*.5+.01),M(i,.024,T,.024,t.iron,b,E+T*.5,v*.5+.01)}function Zl(i,t,e,n,o,s,r,a,l){const h=-t.lenV*.5+.92,d=-.35,u=d-h,c=(h+d)*.5,f=1.56,g=n+.05,x=n+1.88,p=n+Math.min(o-.55,2.78),m=x-g,S=new ge;S.position.set(t.cx+e*t.ux+c*t.vx,0,t.cz+e*t.uz+c*t.vz),S.rotation.y=l;const y=u*.5;M(S,f,m,u,s,0,g+m*.5,0,!0,!0);const v=1.24,A=1.06,T=n+1.28;M(S,v+.16,A+.16,.1,a.c12DarkTimber,0,T,y+.04,!0),M(S,v,A,.06,a.darkGlass,0,T,y+.08),M(S,.05,A,.075,a.c12DarkTimber,0,T,y+.095),M(S,v+.22,.1,.14,a.c12DarkTimber,0,T-A*.5-.05,y+.08);const E=f*.5+.04,C=new di((()=>{const K=new Mn;return K.moveTo(-E,x-.04),K.lineTo(E,x-.04),K.lineTo(0,p),K.closePath(),K})()),w=a.c12DarkTimber.clone();w.side=yn;const _=new z(C,w);_.position.z=y+.05,_.castShadow=!0,S.add(_);const b=_.clone();b.position.z=-u*.5,S.add(b);const D=.62,F=1.18,U=x-.12,H=y+D,V=-u*.5-.18,O=new un,B=new Float32Array([-F,U,V,-F,U,H,0,p+.08,H,-F,U,V,0,p+.08,H,0,p+.08,V,F,U,H,F,U,V,0,p+.08,V,F,U,H,0,p+.08,V,0,p+.08,H]),X=new Float32Array([0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7,0,0,1.2,0,1.2,.7,0,0,1.2,.7,0,.7]);O.setAttribute("position",new Ye(B,3)),O.setAttribute("uv",new Ye(X,2)),O.computeVertexNormals();const tt=r.clone();tt.side=yn;const it=new z(O,tt);it.castShadow=!0,it.receiveShadow=!0,S.add(it);const lt=H-V,J=new z(new Qt(.075,.075,lt+.14,6),a.c12DarkTimber);J.rotation.x=Math.PI/2,J.position.set(0,p+.12,(H+V)*.5),S.add(J);const k=Math.hypot(F,p+.08-U),rt=Math.atan2(p+.08-U,F);for(const K of[-1,1]){const ht=new z(new _e(k+.08,.14,.08),a.c12DarkTimber);ht.position.set(K*F*.5,(U+p+.08)*.5-.04,H+.01),ht.rotation.z=-K*rt,ht.castShadow=!0,S.add(ht);const vt=new z(new _e(.14,.16,.58),a.c12DarkTimber);vt.position.set(K*(f*.5+.12),x-.18,y+.28),vt.castShadow=!0,S.add(vt);const It=new z(new _e(.11,.42,.11),a.c12DarkTimber);It.position.set(K*(f*.5+.08),x-.42,y+.18),It.rotation.x=-.58,S.add(It)}i.add(S)}function Jl(i,t,e,n,o,s,r){const a=new ge;a.position.set(t,o,s),M(a,.05,.26,.05,r.iron,0,-.04,.03),M(a,.04,.04,n,r.iron,e*.06,.06,n*.5);const l=new z(new _e(.03,.24,.03),r.iron);l.position.set(e*.04,-.03,n*.36),l.rotation.x=.72,a.add(l);const h=e*.06,d=n-.04,u=new z(new Pn(.17,.14,4),r.iron);u.rotation.y=Math.PI/4,u.position.set(h,0,d),a.add(u);const c=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),f=new z(new _e(.16,.21,.16),c);f.position.set(h,-.15,d),a.add(f);const g=new Ri(16758880,0,18,1.7);return g.position.set(h,-.19,d+.14),a.add(g),i.add(a),{glassMat:c,light:g}}function Sg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(L=>L.id.endsWith("_part1")),u=t.parts.find(L=>L.id.endsWith("_part2")),c=t.parts.find(L=>L.id.endsWith("_part3")),f=t.parts.find(L=>L.id.endsWith("_part4"))||t.parts[0],g=t.parts.find(L=>L.id.endsWith("_part5")),x=t.parts.find(L=>L.id.endsWith("_part6")),p=new Set([f,g,x].filter(Boolean));let m=-1,S=-1;for(let L=0;L<f.exterior.length;L++){const Y=f.exterior[L],Q=f.exterior[(L+1)%f.exterior.length],at=Q[0]-Y[0],pt=Q[1]-Y[1],Ot=Math.hypot(at,pt);-at/(Ot||1)>.7&&Ot>S&&(S=Ot,m=L)}const y=f.exterior[m],v=f.exterior[(m+1)%f.exterior.length],A=v[0]-y[0],T=v[1]-y[1],E=Math.hypot(A,T),C=T/E,w=-A/E,_=e(v[0],v[1]),b=e(y[0],y[1]),D=Math.max(_,b)+9.55,U=Math.min(...[...p].flatMap(L=>L.exterior.map(([Y,Q])=>e(Y,Q))))-3.6,V=(u?Math.max(...u.exterior.map(([L,Y])=>e(L,Y))):8.73)+5.75,B=(c?Math.max(...c.exterior.map(([L,Y])=>e(L,Y))):8.89)+1.55,tt=(d?Math.max(...d.exterior.map(([L,Y])=>e(L,Y))):7.99)+4.9,it=new Mt({map:n.c12OchrePlaster.map,bumpMap:n.c12OchrePlaster.bumpMap,bumpScale:.055,roughness:.9,metalness:.01}),lt=new Mt({map:n.c12WarmStone.map,bumpMap:n.c12WarmStone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),J=xi(n.roofs[1],1,1);for(const L of t.parts){const Y=L.exterior;if(!Y||Y.length<3)continue;const Q=Y.map(([Lt,$t])=>e(Lt,$t)),at=Math.min(...Q),pt=p.has(L),Ot=pt?U:at-3.6;let Pt;pt?Pt=D:L===u?Pt=V:L===c?Pt=B:L===d?Pt=tt:Pt=at+4.5,Pt>h&&(h=Pt),si(s,t.id,L);for(let Lt=0;Lt<Y.length;Lt++){const $t=Y[Lt],Te=Y[(Lt+1)%Y.length],we=Math.hypot(Te[0]-$t[0],Te[1]-$t[1]);if(we<.05)continue;const Ce=L===f&&Lt===m,Ee=`${L.id}_e${Lt}`,se=(Te[1]-$t[1])/we,Ke=-(Te[0]-$t[0])/we,Tt=($t[0]+Te[0])*.5,re=($t[1]+Te[1])*.5,De=e(Tt,re),Le=Ce?3.2:3.6,qe=Ce?it:lt,ue=Rn($t,Te,Ot,Pt,Le,!1),be=new z(ue,qe);be.castShadow=!0,be.receiveShadow=!0,be.userData={buildingId:t.id,wallKey:Ee,isMainFacade:Ce},i.add(be),o.push(be);const ke=Rn($t,Te,De-.15,Pt,Le,!0),Ie=new z(ke,new Mt({visible:!1}));Ie.position.set(se*.04,0,Ke*.04),Ie.visible=!1,Ie.userData={buildingId:t.id,wallKey:Ee,isPhotoOverlay:!0},i.add(Ie);const jt=new ge;if(jt.userData={buildingId:t.id,wallKey:Ee,isFacadeDetail:!0,isMainDetail:Ce},!Ce&&!(L===f&&Lt===3||L===g&&(Lt===0||Lt===2)||L===x&&Lt===0||L===c&&(Lt===1||Lt===2||Lt===3)||L===u&&(Lt===4||Lt===5)||L===d&&(Lt===1||Lt===2||Lt===3))&&!(L===f&&Lt===0||L===g&&Lt===3||L===x&&Lt===3)&&!(L===u&&Lt===1)&&!(L===c&&Lt===0)&&!(L===f&&Lt===2)&&we>=3.8&&L!==c){const Qe=(e($t[0],$t[1])+e(Te[0],Te[1]))*.5;vg(jt,$t,Te,Qe,Pt,Math.min(L.floors,3),n)}i.add(jt);const Be={wallKey:Ee,label:Ce?`Fachada principal (Sur) · ${we.toFixed(1).replace(".",",")} m`:gi(se,Ke,we),mesh:be,overlayMesh:Ie,decGroup:jt,width:we,height:Pt-(De-.15),midX:Tt,midZ:re,midGroundY:De,nx:se,nz:Ke,hasPhoto:!1,photoDataUrl:null};r.set(Ee,Be),Ce&&(a=Be)}}const k=a.decGroup,{fYaw:rt,placeOnFacade:K,groundAtS:ht}=Dn(y,v,C,w,e),vt=Math.min(_,b)-.55,It=D-.36,bt=24,Rt=(It-vt)/bt;for(let L=0;L<bt;L++){const Y=L%2===0?n.c12QuoinRed:n.c12WhiteTrim,Q=vt+(L+.5)*Rt,at=Rt*.99,pt=K(0,Q,0);M(pt,.62,at,.09,Y,.31,0,.04,!0),M(pt,.09,at,.3,Y,-.02,0,-.1,!0),k.add(pt);const Ot=K(1,Q,0);M(Ot,.62,at,.09,Y,-.31,0,.04,!0),M(Ot,.09,at,.3,Y,.02,0,-.1,!0),k.add(Ot)}const xt=D-6.32,$=D-3.22,I=K(.5,xt,.035);M(I,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),k.add(I);const ft=K(.5,$,.035);M(ft,E-1.2,.22,.06,n.c12ImpostaMat,0,0,0),k.add(ft);const dt=K(.5,D-.14,.24);M(dt,E+.88,.16,.56,n.c12WhiteTrim,0,0,0),k.add(dt);const St=K(.5,D-.42,.06),At=new z(new qn(E-.1,.3),n.c12DentilMat);St.add(At),k.add(St);const Nt=K(.5,D-.18,.48),Ft=new z(new Qt(.055,.055,E+.96,8),n.c12GutterMetal);Ft.rotation.z=Math.PI/2,Nt.add(Ft),k.add(Nt);const N=ht(.946),R=D-.36,nt=R-(N-.1),gt=K(.946,(R+N-.1)*.5,.11);gt.add(new z(new Qt(.045,.045,nt,8),n.c12GutterMetal)),k.add(gt);const yt=K(.946,D-.27,.29),mt=new z(new Qt(.042,.042,.42,8),n.c12GutterMetal);mt.rotation.x=1.12,yt.add(mt),k.add(yt);const Xt=ht(.015),Dt=R-(Xt-.1),Wt=K(.015,(R+Xt-.1)*.5,.1);Wt.add(new z(new Qt(.036,.036,Dt,8),n.c12GutterMetal)),k.add(Wt);const ee=D-4.76,Ct=D-1.78,zt=[{s:.13,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.265,gw:1.04,gh:1.46,uw:1.04,uh:1.96},{s:.685,gw:1.12,gh:1.48,uw:1.12,uh:1.96},{s:.84,gw:1.44,gh:1.52,uw:1.46,uh:2.02}];for(const L of zt){const Y=K(L.s,ht(L.s)+1.48,.02);ca(Y,L.gw,L.gh,!1,n),k.add(Y);const Q=K(L.s,ee,.02);ca(Q,L.uw,L.uh,!0,n),k.add(Q);const at=K(L.s,Ct,.02);ca(at,L.uw,L.uh,!0,n),k.add(at)}const Gt=.475,le=ht(Gt),Ht=K(Gt,le,.02),ut=1.22,Ut=2.34;M(Ht,.2,Ut+.14,.14,n.c12DoorStone,-ut*.5-.1,(Ut+.14)*.5-.12,.06,!0),M(Ht,.2,Ut+.14,.14,n.c12DoorStone,ut*.5+.1,(Ut+.14)*.5-.12,.06,!0),M(Ht,ut+.4,.22,.15,n.c12DoorStone,0,Ut+.02,.065,!0),M(Ht,ut,Ut,.05,n.belfryDark,0,Ut*.5-.1,.032),M(Ht,ut-.1,Ut-.08,.05,n.c12DarkTimber,0,Ut*.5-.1,.045),M(Ht,ut*.5-.12,Ut*.42,.03,n.belfryDark,-ut*.24,Ut*.65,.062),M(Ht,ut*.5-.12,Ut*.42,.03,n.belfryDark,ut*.24,Ut*.65,.062),M(Ht,ut+.46,.18,.34,n.c12DoorStone,0,.02,.14,!0),M(Ht,.36,.18,.04,n.c12Plaque11A,0,Ut+.28,.055),k.add(Ht);const Bt=K(Gt,xt+1.38,.02);Mg(Bt,1.46,2.46,n),k.add(Bt);const G=K(Gt,$+1.32,.02);yg(G,n),k.add(G);const ct=(y[0]-v[0])/E,Z=(y[1]-v[1])/E,st=-C,et=-w,_t=[...p].flatMap(L=>L.exterior);let Et=1/0,te=-1/0,Yt=1/0,qt=-1/0;for(const[L,Y]of _t){const Q=L*ct+Y*Z,at=L*st+Y*et;Q<Et&&(Et=Q),Q>te&&(te=Q),at<Yt&&(Yt=at),at>qt&&(qt=at)}const fe={cx:(Et+te)*.5*ct+(Yt+qt)*.5*st,cz:(Et+te)*.5*Z+(Yt+qt)*.5*et,ux:ct,uz:Z,vx:st,vz:et,lenU:te-Et,lenV:qt-Yt},Jt=Math.min(3.5,Math.max(1.5,fe.lenV*.5*.64));Ei(i,fe,D,.64,J,lt,n,-1,!1),Zl(i,fe,(.24-.5)*fe.lenU,D,Jt,lt,J,n,rt),Zl(i,fe,(.77-.5)*fe.lenU,D,Jt,lt,J,n,rt);const ye=(g&&r.get(`${g.id}_e3`)||a).decGroup,ne=[33.54,-37.32],ie=[31.21,-27.17],pe=Math.hypot(ie[0]-ne[0],ie[1]-ne[1]),Re=(ie[1]-ne[1])/pe,kt=-(ie[0]-ne[0])/pe,Se=Dn(ne,ie,Re,kt,e),xe=Se.groundAtS(.42),Pe=D+2.45,Xe=Se.placeOnFacade(.42,(Pe+xe-.1)*.5,.1);Xe.add(new z(new Qt(.045,.045,Pe-(xe-.1),8),n.c12GutterMetal)),ye.add(Xe);const wt=.62,Zt=Se.groundAtS(wt),oe=Se.placeOnFacade(wt,Zt,.03);M(oe,1.32,.2,.16,n.c12DoorStone,0,2.18,.05,!0),M(oe,1.04,2.12,.08,n.belfryDark,0,1.02,.03),M(oe,.96,2.04,.05,n.c12DarkTimber,0,1,.045),ye.add(oe);const Ae=Se.groundAtS(.77),Ge=Se.placeOnFacade(.77,Ae+1.35,.03);M(Ge,.4,.9,.08,n.c12DoorStone,0,0,.02),M(Ge,.26,.78,.08,n.belfryDark,0,0,.035),ye.add(Ge);const Fe=Se.placeOnFacade(wt,ee,.03);M(Fe,1.12,.16,.14,n.c12DoorStone,0,.9,.05,!0),M(Fe,1.12,.14,.18,n.c12DoorStone,0,-.88,.06,!0),M(Fe,.88,1.66,.07,n.belfryDark,0,0,.025),M(Fe,.78,1.56,.04,n.darkGlass,0,0,.04),M(Fe,.92,.03,.03,n.iron,0,-.45,.1),ye.add(Fe);const P=Se.placeOnFacade(wt,Ct-.1,.03);M(P,1.32,.18,.15,n.c12DoorStone,0,1.08,.05,!0),M(P,1.1,2.04,.07,n.belfryDark,0,0,.025),M(P,1,1.94,.04,n.c12DarkTimber,0,0,.042),M(P,1.32,.11,.4,n.c12DoorStone,0,-1.04,.2,!0),M(P,1.26,.036,.036,n.iron,0,-.06,.36),M(P,1.26,.03,.03,n.iron,0,-.92,.36);for(let L=0;L<9;L++){const Y=(L/8-.5)*1.18;M(P,.022,.94,.022,n.iron,Y,-.52,.36)}for(const L of[-.61,.61])M(P,.03,.036,.36,n.iron,L,-.06,.18);ye.add(P);const j=Se.placeOnFacade(.56,D+1.25,.03);M(j,.78,.14,.12,n.c12DoorStone,0,.55,.04),M(j,.6,.98,.07,n.belfryDark,0,0,.03),ye.add(j);const ot=Se.placeOnFacade(.96,Se.groundAtS(.96)+3.45,.04);l.push(Jl(ot,0,1,.58,0,0,n)),ye.add(ot);const W=r.get(`${f.id}_e2`);if(W){const L=f.exterior[2],Y=f.exterior[3],Q=Math.hypot(Y[0]-L[0],Y[1]-L[1]),at=Dn(L,Y,(Y[1]-L[1])/Q,-(Y[0]-L[0])/Q,e),pt=at.placeOnFacade(.75,at.groundAtS(.75)+3.85,.04);l.push(Jl(pt,0,-1,.56,0,0,n)),W.decGroup.add(pt)}if(u){const L=u.exterior[5],Y=u.exterior[0],Q=Math.hypot(Y[0]-L[0],Y[1]-L[1]),at=(Y[0]-L[0])/Q,pt=(Y[1]-L[1])/Q,Ot=-pt,Pt=at;let Lt=1/0,$t=-1/0,Te=1/0,we=-1/0;for(const[se,Ke]of u.exterior){const Tt=se*at+Ke*pt,re=se*Ot+Ke*Pt;Tt<Lt&&(Lt=Tt),Tt>$t&&($t=Tt),re<Te&&(Te=re),re>we&&(we=re)}const Ce={cx:(Lt+$t)*.5*at+(Te+we)*.5*Ot,cz:(Lt+$t)*.5*pt+(Te+we)*.5*Pt,ux:at,uz:pt,vx:Ot,vz:Pt,lenU:$t-Lt,lenV:we-Te};Ei(i,Ce,V,.62,J,lt,n,-1,!1);const Ee=r.get(`${u.id}_e1`);if(Ee){const se=u.exterior[1],Ke=u.exterior[2],Tt=Math.hypot(Ke[0]-se[0],Ke[1]-se[1]),re=Dn(se,Ke,(Ke[1]-se[1])/Tt,-(Ke[0]-se[0])/Tt,e);for(const qe of[.28,.72]){const ue=re.groundAtS(qe),be=re.placeOnFacade(qe,ue+3.05,.03);M(be,1.06,.16,.12,n.c12DoorStone,0,1,.04),M(be,.94,1.85,.07,n.belfryDark,0,0,.03),M(be,.88,1.78,.05,n.c12DarkTimber,0,0,.045),Ee.decGroup.add(be);const ke=re.placeOnFacade(qe,ue+.9,.03);M(ke,.94,1.45,.07,n.belfryDark,0,0,.03),Ee.decGroup.add(ke)}const De=re.placeOnFacade(.5,V+.85,.03);M(De,.28,.72,.07,n.belfryDark,0,0,.03),Ee.decGroup.add(De);const Le=re.placeOnFacade(.5,re.groundAtS(.5)+.65,.35);M(Le,Tt*.82,.04,.04,n.iron,0,.5,0),M(Le,Tt*.82,.035,.035,n.iron,0,-.35,0);for(let qe=0;qe<19;qe++){const ue=(qe/18-.5)*(Tt*.8);M(Le,.022,.88,.022,n.iron,ue,.08,0)}Ee.decGroup.add(Le)}}if(c){const L=new Mn;c.exterior.forEach(([pt,Ot],Pt)=>{Pt===0?L.moveTo(pt,-Ot):L.lineTo(pt,-Ot)}),L.closePath();const Y=new di(L);Y.rotateX(-Math.PI/2);const Q=new z(Y,n.c12DoorStone);Q.position.y=B+.02,Q.receiveShadow=!0,i.add(Q);const at=r.get(`${c.id}_e0`);if(at){const pt=c.exterior[0],Ot=c.exterior[1],Pt=Math.hypot(Ot[0]-pt[0],Ot[1]-pt[1]),$t=Dn(pt,Ot,(Ot[1]-pt[1])/Pt,-(Ot[0]-pt[0])/Pt,e).placeOnFacade(.5,B+.56,.08);M($t,Pt-.14,.04,.04,n.iron,0,.52,0),M($t,Pt-.14,.035,.035,n.iron,0,-.46,0);const Te=15;for(let we=0;we<Te;we++){const Ce=(we/(Te-1)-.5)*(Pt-.24);M($t,.024,1.06,.024,n.iron,Ce,.02,0)}at.decGroup.add($t)}}return d&&As(i,d.exterior,tt,J,3.2),{walls:r,mainFacade:a,buildingMaxY:Math.max(h,D+3.4),lanternRefs:l,customFocus:{x:30.8,z:-18.5,lookX:24,lookZ:-30.5,pitch:.26},customStyleLabel:"Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)"}}function wg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.8||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.8)/4.2)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.5;if(!(y+.95>o))for(let v=0;v<m;v++){const A=(v+1)/(m+1),T=new ge;T.position.set(a+u*A+g*.03,y,l+c*A+x*.03),T.rotation.y=p,M(T,1,1.32,.08,r.c13CutStone,0,0,.02),M(T,.74,1.08,.05,r.c13WoodFrame,0,0,.055),M(T,.58,.92,.04,r.darkGlass,0,0,.072),i.add(T)}}}function bg(i,t,e,n){const o=new ge;M(o,.06,.34,.05,n.iron,0,-.05,.03),M(o,.04,.04,e,n.iron,t*.04,.08,e*.5);const s=new z(new _e(.028,.32,.028),n.iron);s.position.set(t*.03,-.05,e*.36),s.rotation.x=.76,o.add(s);const r=t*.04,a=e-.04,l=new z(new Ci(.07,.012,6,12),n.iron);l.rotation.y=Math.PI/2,l.position.set(r,-.01,e*.24),o.add(l);const h=new z(new Pn(.19,.16,4),n.iron);h.rotation.y=Math.PI/4,h.position.set(r,.02,a),o.add(h);const d=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),u=new z(new Qt(.11,.08,.26,4),d);u.rotation.y=Math.PI/4,u.position.set(r,-.15,a),o.add(u);const c=new z(new Qt(.085,.04,.06,4),n.iron);c.rotation.y=Math.PI/4,c.position.set(r,-.3,a),o.add(c);const f=new Ri(16758880,0,20,1.65);return f.position.set(r,-.22,a+.2),o.add(f),i.add(o),{glassMat:d,light:f}}function Tg(i,t,e,n,o){M(i,.16,.1,.56,o,t,e+.1,n,!0),M(i,.15,.1,.4,o,t,e,n-.08,!0),M(i,.14,.09,.24,o,t,e-.09,n-.16,!0)}function Kl(i,t,e,n,o,s,r){M(i,t,.12,e,r.c13CutStone,0,-.06,e*.5+.02,!0,!0);for(let g=0;g<s;g++){const x=s===2?g===0?-t*.31:t*.31:(g-1)*(t*.33);Tg(i,x,-.26,e*.48,r.c13CutStone)}const a=o*.5;M(i,n+.22,.14,.12,r.c13CutStone,0,o+.06,.04,!0),M(i,n+.08,o+.04,.06,r.belfryDark,0,a,.025),M(i,.06,o,.07,r.c13WoodFrame,-n*.5+.03,a,.04),M(i,.06,o,.07,r.c13WoodFrame,n*.5-.03,a,.04);const l=o*.88,h=r.c13RolledShutter.clone();h.map=r.c13RolledShutter.map.clone(),h.map.repeat.set(1,1.8),h.map.needsUpdate=!0,M(i,n-.1,l,.05,h,0,o-l*.5,.045),M(i,n-.1,o-l+.04,.04,r.darkGlass,0,(o-l)*.5,.042);const d=.96,u=e-.02,c=t-.06;M(i,c,.034,.034,r.iron,0,d,u),M(i,c,.024,.024,r.iron,0,d-.16,u),M(i,c,.026,.026,r.iron,0,.19,u),M(i,c,.028,.028,r.iron,0,.04,u);const f=Math.max(9,Math.round(c*6.5));for(let g=0;g<f;g++){const x=(g/(f-1)-.5)*(c-.06);if(M(i,.018,d-.04,.018,r.iron,x,d*.5,u),g<f-1&&g%2===0){const p=x+(c-.06)/((f-1)*2),m=new z(new Ci(.052,.008,5,10),r.iron);m.position.set(p,.115,u),i.add(m)}}for(const g of[-c*.5+.01,c*.5-.01]){M(i,.026,.032,e-.04,r.iron,g,d,e*.5+.01),M(i,.022,.024,e-.04,r.iron,g,.19,e*.5+.01);for(let x=0;x<4;x++){const p=.14+x/3*(e-.2);M(i,.018,d-.04,.018,r.iron,g,d*.5,p)}}}function la(i,t,e,n,o){if(M(i,t+.18,.12,.16,o.c13CutStone,0,-e*.5-.05,.06,!0),M(i,t+.18,.13,.11,o.c13CutStone,0,e*.5+.06,.035,!0),M(i,t,e,.06,o.belfryDark,0,0,.022),M(i,t-.04,.06,.06,o.c13WoodFrame,0,e*.5-.03,.045),M(i,t-.04,.06,.06,o.c13WoodFrame,0,-e*.5+.03,.045),M(i,.06,e-.06,.06,o.c13WoodFrame,-t*.5+.03,0,.045),M(i,.06,e-.06,.06,o.c13WoodFrame,t*.5-.03,0,.045),M(i,t-.14,e-.12,.03,o.darkGlass,0,0,.04),M(i,.04,e-.12,.045,o.c13WoodFrame,0,0,.056),M(i,t-.14,.036,.045,o.c13WoodFrame,0,-e*.08,.056),n>0){const s=e*n,r=o.c13RolledShutter.clone();r.map=o.c13RolledShutter.map.clone(),r.map.repeat.set(1,Math.max(.6,n*1.6)),r.map.needsUpdate=!0,M(i,t-.08,s,.045,r,0,e*.5-s*.5,.064)}}function Eg(i,t,e,n,o,s){const a=t.lenU*.5+.58,l=t.lenV*.5+.58,h=Math.max(1.2,a-l),d=(It,bt,Rt)=>[t.cx+It*t.ux+bt*t.vx,Rt,t.cz+It*t.uz+bt*t.vz],u=d(-h,0,e+n),c=d(+h,0,e+n),f=d(-a,+l,e-.14),g=d(-a,-l,e-.14),x=d(+a,+l,e-.14),p=d(+a,-l,e-.14),m=Math.hypot(l,n+.14),S=a*2/3,y=h*2/3,v=l*2/3,A=m/2.4,T=(S-y)*.5,E=new un,C=new Float32Array([...g,...f,...u,...x,...p,...c,...f,...x,...c,...f,...c,...u,...p,...g,...u,...p,...u,...c]),w=new Float32Array([0,0,v,0,v*.5,A,0,0,v,0,v*.5,A,0,0,S,0,T+y,A,0,0,T+y,A,T,A,0,0,S,0,T+y,A,0,0,T+y,A,T,A]);E.setAttribute("position",new Ye(C,3)),E.setAttribute("uv",new Ye(w,2)),E.computeVertexNormals();const _=o.clone();_.side=yn;const b=new z(E,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const D=(It,bt,Rt,xt=s.iron)=>{const $=new q(...It),I=new q(...bt),ft=new q().subVectors(I,$),dt=new z(new Qt(Rt,Rt,ft.length()+.08,6),xt);dt.position.copy($).add(I).multiplyScalar(.5),dt.quaternion.setFromUnitVectors(new q(0,1,0),ft.normalize()),i.add(dt)};D(u,c,.11,s.darkTimber),D(u,g,.075,s.darkTimber),D(u,f,.075,s.darkTimber),D(c,p,.075,s.darkTimber),D(c,x,.075,s.darkTimber),D(g,f,.06,s.iron),D(f,x,.055,s.iron);const F=new ge;F.position.set(t.cx,e-.11,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),M(F,t.lenU+.58*1.9,.12,t.lenV+.58*1.9,s.darkTimber,0,0,0,!1,!0),i.add(F);const U=-a+1.45,H=d(U,.05,e+.56),V=new ge;V.position.set(H[0],H[1],H[2]),V.rotation.y=Math.atan2(-t.ux,-t.uz);const O=1.72,B=1.24,X=1.9;M(V,O,B,X,s.c13DormerPlaster,0,B*.5,-X*.35,!0,!0);const tt=X*.15;M(V,1.02,.86,.06,s.c13WoodFrame,0,B*.52,tt+.01),M(V,.82,.68,.04,s.darkGlass,0,B*.52,tt+.032),M(V,.035,.68,.05,s.c13WoodFrame,0,B*.52,tt+.048),M(V,1.12,.09,.12,s.c13CutStone,0,B*.52-.45,tt+.04);const it=O*.5+.24,lt=.52;for(const It of[-1,1]){const bt=Math.hypot(it,lt),Rt=new z(new _e(bt,.09,X+.42),_);Rt.position.set(It*it*.5,B+lt*.5,-X*.32),Rt.rotation.z=-It*Math.atan2(lt,it),Rt.castShadow=!0,V.add(Rt)}const J=new Mn;J.moveTo(-O*.5,0),J.lineTo(O*.5,0),J.lineTo(0,lt-.04),J.closePath();const k=new z(new di(J),s.c13DormerPlaster);k.position.set(0,B,tt+.01),V.add(k),i.add(V);const rt=d(-h+.6,-2.55,e+1.35),K=new z(new Qt(.11,.13,.9,8),s.iron);K.position.set(rt[0],rt[1],rt[2]),K.castShadow=!0,i.add(K);const ht=d(.6,-l+1.2,e+2.65),vt=new z(new Qt(.02,.025,2.2,6),s.iron);vt.position.set(ht[0],ht[1],ht[2]),i.add(vt);for(const[It,bt]of[[.75,.9],[.45,.6]]){const Rt=new z(new _e(bt,.022,.022),s.iron);Rt.position.set(ht[0],ht[1]+It,ht[2]),i.add(Rt)}}function Ag(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(kt=>kt.id.endsWith("_part1")),u=t.parts.find(kt=>kt.id.endsWith("_part2")),c=t.parts.find(kt=>kt.id.endsWith("_part3")),f=t.parts.find(kt=>kt.id.endsWith("_part4")),g=new Set([d,u,f].filter(Boolean));for(const kt of t.parts)kt.exterior&&kt.exterior.length>=3&&si(s,t.id,kt);const x=d.exterior[3],p=u.exterior[4],m=p[0]-x[0],S=p[1]-x[1],y=Math.hypot(m,S),v=S/y,A=-m/y,T=x[0],E=x[1],C=m/y,w=S/y,_=(kt,Se,xe)=>[T+kt*C+Se*v,xe,E+kt*w+Se*A],b=e(x[0],x[1]),D=e(p[0],p[1]),F=(b+D)*.5,U=Math.max(D,b)+7.6;h=U+3.2;const V=Math.min(...[...g].flatMap(kt=>kt.exterior.map(([Se,xe])=>e(Se,xe))))-3.6,O=19.45,B=22.35,X=-1.6,tt=5.95,it=-9.6,lt=kt=>kt>=X?B-(kt-X)/(tt-X)*(B-O):B-(X-kt)/(X-it)*(B-O),J=new Mt({map:n.c13Limestone.map,bumpMap:n.c13Limestone.bumpMap,bumpScale:.12,roughness:.9,metalness:.02}),k=new Mt({map:n.c13SidePlaster.map,bumpMap:n.c13SidePlaster.bumpMap,bumpScale:.04,roughness:.92,metalness:.01}),rt=new Mt({map:n.c13AshlarStair.map,bumpMap:n.c13AshlarStair.bumpMap,bumpScale:.11,roughness:.88,metalness:.02}),K=new Mt({map:n.c13BarnPlaster.map,bumpMap:n.c13BarnPlaster.bumpMap,bumpScale:.07,roughness:.93,metalness:.01}),ht=xi(n.c13WarmRoof,1,1),vt=(kt,Se,xe,Pe,Xe,wt,Zt,oe,Ae=!1)=>{const Ge=Math.hypot(Pe[0]-xe[0],Pe[1]-xe[1]),Fe=(Pe[1]-xe[1])/Ge,P=-(Pe[0]-xe[0])/Ge,j=(xe[0]+Pe[0])*.5,ot=(xe[1]+Pe[1])*.5,W=e(j,ot),L=Rn(xe,Pe,Xe,wt,oe,!1),Y=new z(L,Zt);Y.castShadow=!0,Y.receiveShadow=!0,Y.userData={buildingId:t.id,wallKey:kt,isMainFacade:Ae},i.add(Y),o.push(Y);const Q=Rn(xe,Pe,W-.15,wt,oe,!0),at=new z(Q,new Mt({visible:!1}));at.position.set(Fe*.04,0,P*.04),at.visible=!1,at.userData={buildingId:t.id,wallKey:kt,isPhotoOverlay:!0},i.add(at);const pt=new ge;pt.userData={buildingId:t.id,wallKey:kt,isFacadeDetail:!0,isMainDetail:Ae},i.add(pt);const Ot={wallKey:kt,label:Se,mesh:Y,overlayMesh:at,decGroup:pt,width:Ge,height:wt-(W-.15),midX:j,midZ:ot,midGroundY:W,nx:Fe,nz:P,hasPhoto:!1,photoDataUrl:null};return r.set(kt,Ot),Ot};a=vt("main_front_nne",`Fachada principal (Norte) · ${y.toFixed(1).replace(".",",")} m`,x,p,V,U,J,3.6,!0);const It=new Map([[d,new Set([3,4,5])],[f,new Set([1,2,3,4])],[u,new Set([2,3,4])]]);for(const kt of[d,f,u]){const Se=kt.exterior,xe=It.get(kt);for(let Pe=0;Pe<Se.length;Pe++){if(xe.has(Pe))continue;const Xe=Se[Pe],wt=Se[(Pe+1)%Se.length],Zt=Math.hypot(wt[0]-Xe[0],wt[1]-Xe[1]);if(Zt<.05)continue;const oe=(wt[1]-Xe[1])/Zt,Ae=-(wt[0]-Xe[0])/Zt,Ge=kt===d&&(Pe===1||Pe===2),Fe=vt(`${kt.id}_e${Pe}`,Ge?`Fachada lateral Oeste · ${Zt.toFixed(1).replace(".",",")} m`:gi(oe,Ae,Zt),Xe,wt,V,U,Ge?k:J,Ge?4.4:3.6,!1);if(Ge){const P=Dn(Xe,wt,oe,Ae,e),j=(e(Xe[0],Xe[1])+e(wt[0],wt[1]))*.5,ot=P.placeOnFacade(.5,j+.15,.025);M(ot,Zt+.04,1.3,.04,n.c13PlinthGrey,0,0,0),Fe.decGroup.add(ot);const W=Math.max(4,Math.round(Zt/.85));for(let L=0;L<W;L++){const Y=(L+.5)/W,Q=P.placeOnFacade(Y,U-.34,.18);M(Q,.16,.22,.38,n.c13CutStone,0,.06,0,!0),M(Q,.14,.16,.22,n.c13CutStone,0,-.09,-.08,!0),Fe.decGroup.add(Q)}if(Pe===2){const Y=P.groundAtS(.42);for(const Pt of[Y+2.05,Y+5.15]){const Lt=P.placeOnFacade(.42,Pt,.02);M(Lt,.92,1.38,.08,n.c13CutStone,0,0,.02),M(Lt,.72,1.18,.06,n.belfryDark,0,0,.04),M(Lt,.62,1.06,.04,n.darkGlass,0,0,.056),Fe.decGroup.add(Lt)}const Q=P.groundAtS(.06),at=P.placeOnFacade(.06,Q+3.95,.04);l.push(bg(at,0,.62,n)),Fe.decGroup.add(at);const pt=P.placeOnFacade(.09,Q+2.05,.03);M(pt,.34,.44,.14,n.c13MeterBox,0,0,.06,!0),Fe.decGroup.add(pt);const Ot=P.placeOnFacade(.06,Q+3.6,.04);Ot.add(new z(new Qt(.025,.025,7.6,6),n.iron)),Fe.decGroup.add(Ot)}}else if(Zt>=4){const P=(e(Xe[0],Xe[1])+e(wt[0],wt[1]))*.5;wg(Fe.decGroup,Xe,wt,P,U,3,n)}}}const bt=a.decGroup,Rt=Dn(x,p,v,A,e),xt=F+3.68,$=F+1.3,I=Rt.placeOnFacade(.5,xt,.04);M(I,y+.12,.24,.09,n.c13CutStone,0,0,0,!0),bt.add(I);const ft=Rt.placeOnFacade(.5,U-.16,.06);M(ft,y+.18,.22,.13,n.c13CutStone,0,0,0,!0),bt.add(ft);const dt=xt+.28,St=Rt.placeOnFacade(.19,dt,.01);Kl(St,1.48,.58,1.02,2.24,2,n),bt.add(St);const At=Rt.placeOnFacade(.49,dt+1.47,.01);la(At,1.04,1.54,.18,n),bt.add(At);const Nt=Rt.placeOnFacade(.78,dt,.01);Kl(Nt,2.08,.64,1.3,2.26,3,n),bt.add(Nt);const Ft=Rt.placeOnFacade(.19,$+1.05,.01);la(Ft,.84,2.1,0,n),bt.add(Ft);const N=Rt.placeOnFacade(.49,$,.01);M(N,1.24,.16,.12,n.c13CutStone,0,2.22,.04,!0),M(N,1.08,2.18,.06,n.belfryDark,0,1.09,.025),M(N,.98,1.98,.045,n.c13EntranceDoor,0,.99,.045),M(N,.025,1.94,.02,n.belfryDark,0,.99,.068),M(N,.04,.14,.04,n.iron,-.34,.98,.082),M(N,.98,.22,.035,n.darkGlass,0,2.02,.045),M(N,1.18,.1,.24,n.c13CutStone,0,.02,.1,!0),bt.add(N);const R=Rt.placeOnFacade(.78,$+.84,.01);la(R,1.12,1.58,.4,n),bt.add(R);const nt=Rt.placeOnFacade(.91,b+1.05,.02);M(nt,.42,.42,.06,n.c13CutStone,0,0,.01),M(nt,.34,.34,.04,n.c13MeterBox,0,0,.035),bt.add(nt);const gt=new ge,yt=1.38,mt=Math.min(b,D)-.55,Xt=(.08-.5)*y,Dt=(.34-.5)*y,Wt=(.56-.5)*y,ee=(.76-.5)*y,Ct=$+.56,zt=$-.88,Gt=new Mn;Gt.moveTo(Xt,mt),Gt.lineTo(ee,mt),Gt.lineTo(ee,zt),Gt.lineTo(Wt,Ct),Gt.lineTo(Dt,Ct),Gt.lineTo(Xt,zt+.14),Gt.closePath();const le=new zn(Gt,{depth:.28,bevelEnabled:!1}),Ht=le.attributes.position,ut=le.attributes.uv;for(let kt=0;kt<Ht.count;kt++)ut.setXY(kt,Ht.getX(kt)/3,Ht.getY(kt)/2.2);ut.needsUpdate=!0;const Ut=new z(le,rt);Ut.position.z=yt-.28,Ut.castShadow=!0,Ut.receiveShadow=!0,gt.add(Ut);const Bt=(kt,Se,xe,Pe)=>{const Xe=xe-kt,wt=Pe-Se,Zt=Math.hypot(Xe,wt),oe=new z(new _e(Zt+.08,.11,.34),n.c13CutStone);oe.position.set((kt+xe)*.5,(Se+Pe)*.5+.04,yt-.14),oe.rotation.z=Math.atan2(wt,Xe),oe.castShadow=!0,oe.receiveShadow=!0,gt.add(oe)};Bt(Xt,zt+.14,Dt,Ct),Bt(Dt,Ct,Wt,Ct),Bt(Wt,Ct,ee,zt);const G=Wt-Dt;M(gt,G+.04,$-mt,yt-.26,rt,(Dt+Wt)*.5,($+mt)*.5,(yt-.26)*.5,!0,!0),M(gt,G+.06,.09,yt-.24,n.c13CutStone,(Dt+Wt)*.5,$-.02,(yt-.24)*.5,!1,!0);const ct=7,Z=(ee-Wt)/ct,st=($-b)/ct;for(let kt=0;kt<ct;kt++){const Se=Wt+(kt+.5)*Z,xe=$-(kt+1)*st;M(gt,Z+.04,xe-mt,yt-.26,n.c13CutStone,Se,(xe+mt)*.5,(yt-.26)*.5,!0,!0)}const et=6,_t=(Dt-Xt)/et,Et=($-D)/et;for(let kt=0;kt<et;kt++){const Se=Dt-(kt+.5)*_t,xe=$-(kt+1)*Et;M(gt,_t+.04,xe-mt,yt-.26,n.c13CutStone,Se,(xe+mt)*.5,(yt-.26)*.5,!0,!0)}M(gt,.38,zt+.16-mt,.38,n.c13CutStone,ee+.04,(zt+.16+mt)*.5,yt-.16,!0,!0),M(gt,.44,.09,.44,n.c13CutStone,ee+.04,zt+.2,yt-.16,!0);const te=Rt.placeOnFacade(.5,0,0);te.add(gt),bt.add(te);const Yt=-v,qt=-A,fe=-C,Jt=-w,ae=[...g].flatMap(kt=>kt.exterior);let ye=1/0,ne=-1/0,ie=1/0,pe=-1/0;for(const[kt,Se]of ae){const xe=kt*Yt+Se*qt,Pe=kt*fe+Se*Jt;xe<ye&&(ye=xe),xe>ne&&(ne=xe),Pe<ie&&(ie=Pe),Pe>pe&&(pe=Pe)}const Re={cx:(ye+ne)*.5*Yt+(ie+pe)*.5*fe,cz:(ye+ne)*.5*qt+(ie+pe)*.5*Jt,ux:Yt,uz:qt,vx:fe,vz:Jt,lenU:ne-ye,lenV:pe-ie};if(Eg(i,Re,U,2.55,ht,n),c){const kt=c.exterior,xe=Math.min(...kt.map(([Vt,me])=>e(Vt,me)))-3.6;for(let Vt=0;Vt<kt.length;Vt++){if(Vt===1)continue;const me=kt[Vt],Ze=kt[(Vt+1)%kt.length],ze=Math.hypot(Ze[0]-me[0],Ze[1]-me[1]);if(ze<.05)continue;const Be=(Ze[1]-me[1])/ze,Qe=-(Ze[0]-me[0])/ze;if(Vt===2){const gn=lt(0);vt(`${c.id}_e2`,gi(Be,Qe,ze),me,Ze,xe,gn,J,3.6);continue}if(Vt===3){const gn=lt(5.32),on=Dn(me,Ze,Be,Qe,e),Cn=on.groundAtS(.5),Ue=18.02,nn=vt(`${c.id}_e3`,`Pajar / cobertizo (Oeste) · ${ze.toFixed(1).replace(".",",")} m`,me,Ze,Ue,gn,K,4),an=1.35,fn=[me[0]-Be*an,me[1]-Qe*an],En=[Ze[0]-Be*an,Ze[1]-Qe*an],_n=Rn(fn,En,xe,Ue+.05,3.5,!1),Kt=new z(_n,J);Kt.receiveShadow=!0,Kt.castShadow=!0,i.add(Kt);for(const[Fn,Yn]of[[me,fn],[En,Ze]]){const ti=Rn(Fn,Yn,xe,Ue+.05,3.5,!1),_i=new z(ti,rt);_i.material=rt.clone(),_i.material.side=yn,i.add(_i)}const je=on.placeOnFacade(.5,Ue,-.45);M(je,ze+.14,.24,1.55,n.darkTimber,0,-.1,0,!0,!0),M(je,ze+.18,.09,.36,ht,0,.05,.62,!0),nn.decGroup.add(je);const An=on.placeOnFacade(.76,Ue+1.5,.02);M(An,2.55,3.1,.06,J,0,0,0),nn.decGroup.add(An);const vn=on.placeOnFacade(.31,Ue+.88,.03);M(vn,.88,1.76,.08,n.belfryDark,0,0,.01),M(vn,.78,1.66,.05,n.c13BarnWood,0,0,.045,!0),M(vn,.96,.14,.12,n.darkTimber,0,.92,.04),nn.decGroup.add(vn);const On=on.placeOnFacade(.72,Ue+1.08,.05);M(On,1.88,2.18,.09,n.belfryDark,0,0,.01),M(On,.9,2.08,.05,n.c13BarnWood,-.45,0,.045);const Un=new ge;Un.position.set(.92,0,.08),Un.rotation.y=-.28,M(Un,.84,2.06,.055,n.c13GreenShutter,.42,0,0,!0),M(Un,.84,.08,.07,n.c13WoodFrame,.42,.72,.01),M(Un,.84,.08,.07,n.c13WoodFrame,.42,-.72,.01),On.add(Un),M(On,2.04,.16,.14,n.darkTimber,0,1.15,.04),nn.decGroup.add(On);const Hn=new Mt({color:13617332,roughness:.72}),Ln=on.placeOnFacade(.22,Cn+1.55,-an+.04);M(Ln,.76,.84,.06,n.c13CutStone,0,0,.01),M(Ln,.56,.64,.04,Hn,0,0,.04),nn.decGroup.add(Ln);const Sn=on.placeOnFacade(.68,Cn+1.05,-an+.04);M(Sn,1.12,2.08,.07,n.c13BarnWood,0,0,.03),M(Sn,.58,.68,.06,n.c13CutStone,-.98,.42,.02),M(Sn,.42,.52,.05,Hn,-.98,.42,.045),nn.decGroup.add(Sn);const kn=on.placeOnFacade(.06,(Ue+xe)*.5,-.25);M(kn,.62,Ue-xe,.72,J,0,0,0,!0,!0),nn.decGroup.add(kn);const ui=[_(10.66,5.32,gn-.05),_(10.93,0,gn-.05),_(10.93,0,lt(0)+.04)],$e=new un;$e.setAttribute("position",new Ye(new Float32Array([...ui[0],...ui[1],...ui[2]]),3)),$e.setAttribute("uv",new Ye(new Float32Array([0,0,1.8,0,1.8,.9]),2)),$e.computeVertexNormals();const ln=J.clone();ln.side=yn;const mn=new z($e,ln);mn.castShadow=!0,mn.receiveShadow=!0,i.add(mn);continue}const en=vt(`${c.id}_e${Vt}`,gi(Be,Qe,ze),me,Ze,xe,O,J,3.6);if(Vt===4){const gn=Dn(me,Ze,Be,Qe,e),on=O,Cn=O-1.25,Ue=gn.placeOnFacade(.5,(on+Cn)*.5,.025);M(Ue,ze+.04,on-Cn,.04,K,0,0,0),en.decGroup.add(Ue);for(const nn of[.34,.68]){const an=gn.groundAtS(nn),fn=gn.placeOnFacade(nn,an+1.55,.03);M(fn,.96,.96,.08,n.c13CutStone,0,0,.01),M(fn,.72,.72,.06,n.belfryDark,0,0,.04),en.decGroup.add(fn)}}}const Pe=new un,Xe=new Float32Array([..._(22.92,5.84,O),..._(23.07,-9.28,O),..._(23,X,B)]);Pe.setAttribute("position",new Ye(Xe,3)),Pe.setAttribute("uv",new Ye(new Float32Array([0,0,4.2,0,2.1,1]),2)),Pe.computeVertexNormals();const wt=J.clone();wt.side=yn,i.add(new z(Pe,wt));const Zt=new un,oe=new Float32Array([..._(9.43,0,O),..._(9.71,-9.41,O),..._(9.6,X,B)]);Zt.setAttribute("position",new Ye(oe,3)),Zt.setAttribute("uv",new Ye(new Float32Array([0,0,2.6,0,1.3,1]),2)),Zt.computeVertexNormals(),i.add(new z(Zt,wt));const Ae=(Vt,me,Ze,ze,Be,Qe)=>{const en=_(Vt,Ze,Be),gn=_(me,Ze,Be),on=_(me,ze,Qe),Cn=_(Vt,ze,Qe),Ue=new un;Ue.setAttribute("position",new Ye(new Float32Array([...en,...gn,...on,...en,...on,...Cn]),3));const nn=Math.abs(me-Vt)/3,an=Math.hypot(ze-Ze,Qe-Be)/2.4;Ue.setAttribute("uv",new Ye(new Float32Array([0,0,nn,0,nn,an,0,0,nn,an,0,an]),2)),Ue.computeVertexNormals();const fn=ht.clone();fn.side=yn;const En=new z(Ue,fn);En.castShadow=!0,En.receiveShadow=!0,i.add(En)};Ae(10.45,23.45,tt+.25,X,O-.14,B),Ae(10.45,23.45,X,it-.2,B,O-.14),Ae(9.35,10.65,.25,X,lt(.25),B),Ae(9.35,10.65,X,it-.2,B,O-.14);const Ge=new q(..._(9.35,X,B+.05)),Fe=new q(..._(23.45,X,B+.05)),P=new q().subVectors(Fe,Ge),j=new z(new Qt(.11,.11,P.length(),6),n.darkTimber);j.position.copy(Ge).add(Fe).multiplyScalar(.5),j.quaternion.setFromUnitVectors(new q(0,1,0),P.normalize()),i.add(j);const ot=1.25,W=10.66,L=9.46,Y=5.26,Q=5.32,at=18,pt=e(..._(Y,Q,0).filter((Vt,me)=>me!==1)),Ot=Math.min(pt,e(..._(W,Q,0).filter((Vt,me)=>me!==1)))-.6,Pt=new ge,Lt=_(Y,Q,0);Pt.position.set(Lt[0],0,Lt[2]),Pt.rotation.y=Math.atan2(-w,C);const $t=W-Y,Te=W-L,we=L-Y,Ce=new Mn;Ce.moveTo(0,Ot),Ce.lineTo($t,Ot),Ce.lineTo($t,at),Ce.lineTo(we,at),Ce.lineTo(0,pt+.14),Ce.closePath();const Ee=new zn(Ce,{depth:ot,bevelEnabled:!1}),se=Ee.attributes.position,Ke=Ee.attributes.uv;for(let Vt=0;Vt<se.count;Vt++)Ke.setXY(Vt,se.getX(Vt)/3.8,se.getY(Vt)/3.4);Ke.needsUpdate=!0;const Tt=new z(Ee,K);Tt.castShadow=!0,Tt.receiveShadow=!0,Pt.add(Tt);const re=14,De=we/re,Le=(at-pt)/re;for(let Vt=0;Vt<re;Vt++){const me=pt+(Vt+1)*Le;M(Pt,De+.04,.11,ot-.04,n.c13CutStone,(Vt+.5)*De,me-.02,ot*.5,!1,!0)}M(Pt,Te+.04,.11,ot+.02,n.c13CutStone,we+Te*.5,at-.02,ot*.5,!0,!0);const qe=.96,ue=.04,be=(Vt,me,Ze,ze,Be=.032)=>{const Qe=Ze-Vt,en=ze-me,gn=new z(new _e(Math.hypot(Qe,en)+.04,Be,Be),n.iron);gn.position.set((Vt+Ze)*.5,(me+ze)*.5,ue),gn.rotation.z=Math.atan2(en,Qe),gn.castShadow=!0,Pt.add(gn)};be(0,pt+.14+qe,we,at+qe,.038),be(0,pt+.28,we,at+.14,.026),be(we,at+qe,$t,at+qe,.038),be(we,at+.14,$t,at+.14,.026);const ke=24;for(let Vt=0;Vt<ke;Vt++){const me=Vt/(ke-1)*$t,Ze=me<=we?pt+.14+me/we*(at-pt):at;M(Pt,.022,qe,.022,n.iron,me,Ze+qe*.5,ue)}M(Pt,.28,1.48,.28,n.c13CutStone,-.14,pt+.38,ue+.12,!0);const Ie=ot+.04,jt=1.12,Ne=Ie+jt*.5;M(Pt,.032,.036,jt,n.iron,-.14,pt+.98,Ne),M(Pt,.032,.032,jt,n.iron,-.14,pt+.12,Ne);for(let Vt=0;Vt<8;Vt++){const me=Ie+.06+Vt/7*(jt-.12);M(Pt,.02,1.16,.02,n.iron,-.14,pt+.42,me)}i.add(Pt)}return{walls:r,mainFacade:a,buildingMaxY:h,lanternRefs:l,customFocus:{x:-11.4,z:28.6,lookX:-5,lookZ:42,pitch:.24},customStyleLabel:"Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)"}}function sr(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function rr(i,t){const e=Math.max(0,Math.min(1,t));if(i.length===1)return[i[0][0],i[0][1]];const n=[];let o=0;for(let a=0;a<i.length-1;a++){const l=Math.hypot(i[a+1][0]-i[a][0],i[a+1][1]-i[a][1]);n.push(l),o+=l}const s=e*o;let r=0;for(let a=0;a<n.length;a++){if(r+n[a]>=s||a===n.length-1){const l=n[a]>1e-6?(s-r)/n[a]:0;return[i[a][0]+(i[a+1][0]-i[a][0])*l,i[a][1]+(i[a+1][1]-i[a][1])*l]}r+=n[a]}return[i[i.length-1][0],i[i.length-1][1]]}function da(i,t,e,n,o,s,r,a,l,h){const d=i[0],u=i[i.length-1],c=t[0],f=t[t.length-1],g=[],x=[],p=[];for(let v=0;v<=s;v++){const A=v/s,T=rr(e,A),E=rr(n,A);for(let C=0;C<=o;C++){const w=C/o,_=rr(i,w),b=rr(t,w),D=(1-A)*_[0]+A*b[0]+(1-w)*T[0]+w*E[0]-((1-w)*(1-A)*d[0]+w*(1-A)*u[0]+(1-w)*A*c[0]+w*A*f[0]),F=(1-A)*_[1]+A*b[1]+(1-w)*T[1]+w*E[1]-((1-w)*(1-A)*d[1]+w*(1-A)*u[1]+(1-w)*A*c[1]+w*A*f[1]),U=typeof r=="function"?r(D,F):r,H=a(D,F)+U;g.push(D,H,F),x.push(D/h,F/h)}}const m=o+1;for(let v=0;v<s;v++)for(let A=0;A<o;A++){const T=v*m+A,E=T+1,C=T+m,w=C+1;p.push(T,C,w,T,w,E)}const S=new un;S.setAttribute("position",new hn(g,3)),S.setAttribute("uv",new hn(x,2)),S.setIndex(p),S.computeVertexNormals();const y=new z(S,l);return y.receiveShadow=!0,y.castShadow=!1,y}function Cg(i,t,e,n,o,s,r,a,l,h,d,u=2.8){const c=e[0]-t[0],f=e[1]-t[1],g=Math.hypot(c,f);if(g<.1)return;const x=-f/g,p=c/g,m=s*.5,S=Math.max(2,Math.ceil(g/1.9)),y=[],v=[],A=(F,U,H,V,O,B,X,tt)=>{y.push(...F,...U,...H,...F,...H,...V),v.push(O,B,X,B,X,tt,O,B,X,tt,O,tt)},T=[];for(let F=0;F<=S;F++){const U=F/S,H=t[0]+c*U,V=t[1]+f*U,O=l(H,V),B=O+n+(o-n)*U,X=O-r;T.push({t:U,u:U*g/u,topY:B,botY:X,fX:H+x*m,fZ:V+p*m,bX:H-x*m,bZ:V-p*m})}for(let F=0;F<S;F++){const U=T[F],H=T[F+1],V=(U.topY-U.botY)/u,O=(H.topY-H.botY)/u;A([U.fX,U.botY,U.fZ],[H.fX,H.botY,H.fZ],[H.fX,H.topY,H.fZ],[U.fX,U.topY,U.fZ],U.u,0,H.u,O),A([H.bX,H.botY,H.bZ],[U.bX,U.botY,U.bZ],[U.bX,U.topY,U.bZ],[H.bX,H.topY,H.bZ],H.u,0,U.u,V),A([U.fX,U.topY,U.fZ],[H.fX,H.topY,H.fZ],[H.bX,H.topY,H.bZ],[U.bX,U.topY,U.bZ],U.u,0,H.u,s/u)}const E=T[0],C=T[S];A([E.bX,E.botY,E.bZ],[E.fX,E.botY,E.fZ],[E.fX,E.topY,E.fZ],[E.bX,E.topY,E.bZ],0,0,s/u,(E.topY-E.botY)/u),A([C.fX,C.botY,C.fZ],[C.bX,C.botY,C.bZ],[C.bX,C.topY,C.bZ],[C.fX,C.topY,C.fZ],0,0,s/u,(C.topY-C.botY)/u);const w=new un;w.setAttribute("position",new hn(y,3)),w.setAttribute("uv",new hn(v,2)),w.computeVertexNormals();const _=new z(w,a);_.castShadow=!0,_.receiveShadow=!0,i.add(_);const b=m+.04,D=[[t[0]+x*b,t[1]+p*b],[e[0]+x*b,e[1]+p*b],[e[0]-x*b,e[1]-p*b],[t[0]-x*b,t[1]-p*b]];si(h,d,{exterior:D,holes:[]})}function Go(i=!0){const t=[],e=new qn(1,1);t.push(e);const n=new qn(1,1);if(n.rotateY(Math.PI*.44),t.push(n),i){const u=new qn(.95,.95);u.rotateX(Math.PI*.36),u.rotateY(Math.PI*.22),t.push(u)}let o=0;for(const u of t)o+=u.toNonIndexed().attributes.position.count;const s=new Float32Array(o*3),r=new Float32Array(o*3),a=new Float32Array(o*2);let l=0,h=0;for(const u of t){const c=u.toNonIndexed();s.set(c.attributes.position.array,l),r.set(c.attributes.normal.array,l),a.set(c.attributes.uv.array,h),l+=c.attributes.position.array.length,h+=c.attributes.uv.array.length}const d=new un;return d.setAttribute("position",new Ye(s,3)),d.setAttribute("normal",new Ye(r,3)),d.setAttribute("uv",new Ye(a,2)),d}function ho(i,t,e,n,o,s){const r=new q(...t),l=new q(...e).clone().sub(r),h=l.length();if(h<.05)return;const d=new Qt(o,n,h,7),u=new z(d,s);u.position.copy(r).addScaledVector(l,.5),u.quaternion.setFromUnitVectors(new q(0,1,0),l.normalize()),u.castShadow=!0,u.receiveShadow=!0,i.add(u)}function ua(i,t){return{ring:i,minX:Math.min(...i.map(e=>e[0])),maxX:Math.max(...i.map(e=>e[0])),minZ:Math.min(...i.map(e=>e[1])),maxZ:Math.max(...i.map(e=>e[1])),heightAt:t}}function Rg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/3.8)));for(let S=1;S<Math.min(s,3);S++){const y=n+S*2.95+.65;if(!(y+.95>o))for(let v=0;v<m;v++){const A=(v+1)/(m+1),T=new ge;T.position.set(a+u*A+g*.03,y,l+c*A+x*.03),T.rotation.y=p,M(T,1.02,1.32,.08,r.c14CutStone,0,0,.03),M(T,.78,1.06,.06,r.c14WarmSlats,0,0,.06),i.add(T)}}}function Pg(i,t,e,n,o,s){const r=new ge;r.position.set(t,e,n);const a=new z(new Qt(.48,.72,3.2,14),o);a.position.y=1.1,a.castShadow=!0,a.receiveShadow=!0,r.add(a);const l=new z(new Qt(.42,.44,.44,12),s);l.position.y=2.86,r.add(l);const h=new z(new Qt(.56,.5,.14,14),o);h.position.y=2.64,r.add(h);for(let p=0;p<6;p++){const m=p/6*Math.PI*2,S=Math.cos(m)*.47,y=Math.sin(m)*.47;for(const v of[-.42,.42]){const A=new z(new _e(.08,.48,.08),o);A.position.set(S,2.86,y),A.rotation.y=-m,A.rotation.x=v,r.add(A)}}const d=new z(new Qt(.78,.84,.18,14),o);d.position.y=3.16,d.castShadow=!0,r.add(d);const u=new z(new Qt(.42,.78,.22,14),o);u.position.y=3.34,u.castShadow=!0,r.add(u);const c=new z(new Qt(.14,.18,.24,10),o);c.position.y=3.55,r.add(c);const f=new z(new Qt(.075,.12,.26,10),o);f.position.y=3.78,r.add(f);const g=new z(new Pn(.13,.36,10),o);g.position.y=4.06,r.add(g);const x=new z(new Vn(.08,8,8),o);x.position.y=4.24,r.add(x),i.add(r)}function Ig(i,t,e,n,o,s){const r=new Map;let a=null;const l=[],h=[];let d=-1/0;const u=t.parts.find(Tt=>Tt.id.endsWith("_part1"))||t.parts[0],c=t.parts.find(Tt=>Tt.id.endsWith("_part2")),f=t.parts.find(Tt=>Tt.id.endsWith("_part3")),g=t.parts.find(Tt=>Tt.id.endsWith("_part4")),x=t.parts.find(Tt=>Tt.id.endsWith("_part5")),p=t.parts.find(Tt=>Tt.id.endsWith("_part6")),m=t.parts.find(Tt=>Tt.id.endsWith("_part7")),S=new Set([u,c,f].filter(Boolean));let y=-1,v=-1;for(let Tt=0;Tt<u.exterior.length;Tt++){const re=u.exterior[Tt],De=u.exterior[(Tt+1)%u.exterior.length],Le=De[0]-re[0],qe=De[1]-re[1],ue=Math.hypot(Le,qe);qe/(ue||1)<-.7&&ue>v&&(v=ue,y=Tt)}const A=u.exterior[y],T=u.exterior[(y+1)%u.exterior.length],E=T[0]-A[0],C=T[1]-A[1],w=Math.hypot(E,C),_=C/w,b=-E/w,D=e(T[0],T[1]),F=e(A[0],A[1]),U=Math.max(D,F)+9.15,H=12.15,V=14.98,O=14.52,B=15.58,X=new Mt({map:n.c14Stone.map,bumpMap:n.c14Stone.bumpMap,bumpScale:.14,roughness:.92,metalness:.02}),tt=new Mt({map:n.c14GreyPlaster.map,bumpMap:n.c14GreyPlaster.bumpMap,bumpScale:.08,roughness:.9,metalness:.02}),it=n.c14HoneyWood.clone(),lt=n.c14HoneyWood.map.clone();lt.wrapS=Gi,lt.wrapT=Gi,lt.needsUpdate=!0,it.map=lt;const J=xi(n.c14DarkRoof,1,1),k=xi(n.c14BridgeTileRoof,1,1);for(const Tt of t.parts){const re=Tt.exterior;if(!re||re.length<3)continue;const De=re.map(([Ie,jt])=>e(Ie,jt)),Le=Math.min(...De),qe=Math.max(...De),ue=Tt===x,be=ue?H:Le-3.6;let ke;S.has(Tt)?ke=U:Tt===g?ke=V:ue?ke=O:Tt===p?ke=B:ke=qe+3,ke>d&&(d=ke),ue||si(s,t.id,Tt);for(let Ie=0;Ie<re.length;Ie++){const jt=re[Ie],Ne=re[(Ie+1)%re.length],Vt=Math.hypot(Ne[0]-jt[0],Ne[1]-jt[1]);if(Vt<.05||ue&&(Ie===1||Ie===3))continue;const me=Tt===u&&Ie===y,Ze=ue&&Ie===0,ze=`${Tt.id}_e${Ie}`,Be=(Ne[1]-jt[1])/Vt,Qe=-(Ne[0]-jt[0])/Vt,en=(jt[0]+Ne[0])*.5,gn=(jt[1]+Ne[1])*.5,on=e(en,gn),Cn=Rn(jt,Ne,be,ke,3.6,!1),Ue=new z(Cn,Ze?it:X);Ue.castShadow=!0,Ue.receiveShadow=!0,Ue.userData={buildingId:t.id,wallKey:ze,isMainFacade:me},i.add(Ue),o.push(Ue);const nn=Rn(jt,Ne,ue?H:on-.15,ke,3.6,!0),an=new z(nn,new Mt({visible:!1}));an.position.set(Be*.04,0,Qe*.04),an.visible=!1,an.userData={buildingId:t.id,wallKey:ze,isPhotoOverlay:!0},i.add(an);const fn=new ge;if(fn.userData={buildingId:t.id,wallKey:ze,isFacadeDetail:!0,isMainDetail:me},!me&&!ue&&Vt>=3.6&&!(Tt===u&&Ie===4||Tt===c&&(Ie===1||Ie===3)||Tt===f&&(Ie===0||Ie===2||Ie===6)||Tt===g&&(Ie===0||Ie===1||Ie===3)||Tt===p&&(Ie===2||Ie===4||Ie===5)||Tt===m&&Ie===0)){const Kt=(e(jt[0],jt[1])+e(Ne[0],Ne[1]))*.5;Rg(fn,jt,Ne,Kt,ke,Math.min(Tt.floors,3),n)}i.add(fn);const En={wallKey:ze,label:me?`Fachada principal (Oeste) · ${Vt.toFixed(1).replace(".",",")} m`:gi(Be,Qe,Vt),mesh:Ue,overlayMesh:an,decGroup:fn,width:Vt,height:ke-(ue?H:on-.15),midX:en,midZ:gn,midGroundY:on,nx:Be,nz:Qe,hasPhoto:!1,photoDataUrl:null};r.set(ze,En),me&&(a=En)}}const rt=a.decGroup,{placeOnFacade:K,groundAtS:ht}=Dn(A,T,_,b,e),vt=D-.3,It=U-.35,bt=13,Rt=(It-vt)/bt;for(let Tt=0;Tt<bt;Tt++){const re=Tt%2===0?.44:.28,De=vt+(Tt+.5)*Rt,Le=K(.018,De,.035);M(Le,re,Rt*.86,.08,n.c14CutStone,0,0,0,!0),rt.add(Le)}const xt=It-vt,$=K(.015,(vt+It)*.5,.12),I=new z(new Qt(.044,.044,xt,8),n.iron);$.add(I),rt.add($);const ft=K(.03,U-3.55,.05);M(ft,.05,.24,.05,n.iron,0,-.04,.04),M(ft,.04,.04,.56,n.iron,-.08,.06,.28);const dt=new z(new Pn(.18,.14,4),n.iron);dt.rotation.y=Math.PI/4,dt.position.set(-.08,0,.52),ft.add(dt);const St=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),At=new z(new _e(.16,.2,.16),St);At.position.set(-.08,-.14,.52),ft.add(At);const Nt=new Ri(16758880,0,18,1.7);Nt.position.set(-.08,-.18,.65),ft.add(Nt),rt.add(ft),l.push({glassMat:St,light:Nt});for(let Tt=0;Tt<18;Tt++){const re=.04+Tt/17*.92,De=K(re,U-.28,.18);M(De,.17,.18,.44,n.c14CutStone,0,.06,.02,!0),M(De,.16,.14,.28,n.c14CutStone,0,-.08,-.05,!0),rt.add(De)}const Ft=U-4.7,N=U-1.85,R=ht(.19),nt=K(.19,R+1.15,.03);M(nt,.22,.62,.08,n.c14CutStone,0,0,.01),M(nt,.12,.5,.09,n.belfryDark,0,0,.02),rt.add(nt);const gt=K(.14,Ft,.02);M(gt,1.06,.22,.16,n.c14CutStone,0,.88,.05,!0),M(gt,1.04,.12,.2,n.c14CutStone,0,-.84,.07,!0),M(gt,.88,1.58,.06,n.c14WarmSlats,0,0,.03),rt.add(gt);const yt=ht(.4),mt=K(.4,yt,.03);M(mt,1.52,2.24,.08,n.belfryDark,0,1.02,.02),M(mt,.32,1.52,.26,n.c14CutStone,-.9,.72,.08,!0),M(mt,.32,1.52,.26,n.c14CutStone,.9,.72,.08,!0),M(mt,.42,.15,.32,n.c14CutStone,-.9,1.5,.09,!0),M(mt,.42,.15,.32,n.c14CutStone,.9,1.5,.09,!0);const Xt=new Mn;Xt.absarc(0,0,1.06,0,Math.PI,!1),Xt.lineTo(-.74,0),Xt.absarc(0,0,.74,Math.PI,0,!0),Xt.closePath();const Dt=new zn(Xt,{depth:.26,bevelEnabled:!1,curveSegments:20}),Wt=new z(Dt,n.c14CutStone);Wt.position.set(0,1.52,-.05),Wt.castShadow=!0,Wt.receiveShadow=!0,mt.add(Wt),M(mt,2.26,.16,.26,n.c14CutStone,0,2.66,.08,!0);const ee=new Mn;ee.moveTo(-.21,0),ee.lineTo(.21,0),ee.lineTo(.21,.09),ee.lineTo(.195,.11),ee.lineTo(.155,.52),ee.absarc(0,.52,.155,0,Math.PI,!1),ee.lineTo(-.195,.11),ee.lineTo(-.21,.09),ee.closePath();const Ct=new zn(ee,{depth:.042,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:4,curveSegments:16});for(const Tt of[-.88,.88]){const re=new z(Ct,n.c14CutStone);re.position.set(Tt,2.735,-.036),re.castShadow=!0,re.receiveShadow=!0,mt.add(re)}M(mt,.34,.34,.06,n.c14CutStone,0,2.98,-.005,!0),rt.add(mt);const zt=K(.4,Ft,.02);M(zt,1.4,.22,.16,n.c14CutStone,0,.92,.05,!0),M(zt,1.4,.14,.22,n.c14CutStone,0,-.88,.07,!0),M(zt,1.22,1.66,.05,n.c01WarmWood,0,0,.025),M(zt,.48,.96,.04,n.darkGlass,-.28,-.26,.042),M(zt,.48,.96,.04,n.darkGlass,.28,-.26,.042),M(zt,.06,1.04,.06,n.c01WarmWood,0,-.26,.05),M(zt,1.2,.56,.065,n.c14SageBlind,0,.5,.06),M(zt,1.22,.032,.032,n.iron,0,-.58,.11),rt.add(zt);const Gt=K(.4,N,.02),le=1.26,Ht=1.2,ut=.24;M(Gt,le,ut,.14,n.c14CutStone,0,Ht*.5-ut*.5,.05,!0),M(Gt,le,ut,.16,n.c14CutStone,0,-Ht*.5+ut*.5,.06,!0),M(Gt,ut,Ht-ut*2,.14,n.c14CutStone,-le*.5+ut*.5,0,.05,!0),M(Gt,ut,Ht-ut*2,.14,n.c14CutStone,le*.5-ut*.5,0,.05,!0),M(Gt,.78,.72,.04,n.darkGlass,0,0,.03),M(Gt,.05,.72,.055,n.c01WarmWood,0,0,.048),M(Gt,.78,.05,.055,n.c01WarmWood,0,0,.048),M(Gt,.58,.16,.09,n.c14CutStone,0,-.92,.04),rt.add(Gt);const Ut=.485,Bt=.99,G=(Ut+Bt)*.5,Z=(Bt-Ut)*w*.5,st=ht(Ut),et=ht(Bt),_t=(st+et)*.5,Et=(et-st)*.5,te=K(G,_t,0),Yt=new Mn;Yt.moveTo(-Z,-Et-.5),Yt.lineTo(Z,Et-.5),Yt.lineTo(Z,Et+.46),Yt.lineTo(-Z,-Et+.46),Yt.closePath();const qt=new zn(Yt,{depth:.46,bevelEnabled:!1}),fe=qt.attributes.uv;for(let Tt=0;Tt<fe.count;Tt++)fe.setXY(Tt,fe.getX(Tt)/3.6,fe.getY(Tt)/3.6);fe.needsUpdate=!0;const Jt=new z(qt,X);Jt.position.z=-.02,Jt.castShadow=!0,Jt.receiveShadow=!0,te.add(Jt);const ae=new Mn;ae.moveTo(-Z-.025,-Et+.45),ae.lineTo(Z+.025,Et+.45),ae.lineTo(Z+.025,Et+.55),ae.lineTo(-Z-.025,-Et+.55),ae.closePath();const ye=new zn(ae,{depth:.52,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2}),ne=new z(ye,n.c14CutStone);ne.position.z=-.02,ne.castShadow=!0,ne.receiveShadow=!0,te.add(ne),rt.add(te);const ie=K(.77,Ft,.02);M(ie,1.14,.22,.16,n.c14CutStone,0,.88,.05,!0),M(ie,1.12,.12,.2,n.c14CutStone,0,-.84,.07,!0),M(ie,.96,1.58,.06,n.c14WarmSlats,0,0,.03),M(ie,.98,.032,.032,n.iron,0,-.58,.11),rt.add(ie);const pe=K(.77,N-.05,.02),Re=1.52,kt=2.18;M(pe,.16,kt-.25,.14,n.c14CutStone,-Re*.5-.04,-.1,.05,!0),M(pe,.16,kt-.25,.14,n.c14CutStone,Re*.5+.04,-.1,.05,!0);const Se=new Mn;Se.moveTo(-.88,0),Se.quadraticCurveTo(0,.34,Re*.5+.12,0),Se.lineTo(Re*.5+.12,.22),Se.quadraticCurveTo(0,.56,-.88,.22),Se.closePath();const xe=new z(new zn(Se,{depth:.16,bevelEnabled:!1}),n.c14CutStone);xe.position.set(0,kt*.5-.24,-.02),xe.castShadow=!0,pe.add(xe),M(pe,Re-.08,kt-.12,.06,n.c14WarmSlats,0,-.06,.03),M(pe,Re+.24,.12,.24,n.c14CutStone,0,-kt*.5,.09,!0);const Pe=1.02,Xe=-kt*.5+.06;M(pe,Re+.04,.04,.04,n.iron,0,Xe+Pe,.12),M(pe,Re+.04,.035,.035,n.iron,0,Xe+.08,.12);for(let Tt=0;Tt<11;Tt++){const re=(Tt/10-.5)*(Re-.08);M(pe,.024,Pe,.024,n.iron,re,Xe+Pe*.5,.12)}rt.add(pe);const wt=(A[0]-T[0])/w,Zt=(A[1]-T[1])/w,oe=-_,Ae=-b,Ge=[...S].flatMap(Tt=>Tt.exterior);let Fe=1/0,P=-1/0,j=1/0,ot=-1/0;for(const[Tt,re]of Ge){const De=Tt*wt+re*Zt,Le=Tt*oe+re*Ae;De<Fe&&(Fe=De),De>P&&(P=De),Le<j&&(j=Le),Le>ot&&(ot=Le)}const W={cx:(Fe+P)*.5*wt+(j+ot)*.5*oe,cz:(Fe+P)*.5*Zt+(j+ot)*.5*Ae,ux:wt,uz:Zt,vx:oe,vz:Ae,lenU:P-Fe,lenV:ot-j};Ei(i,W,U,.44,J,X,n,-1,!1);const L=W.lenV*.5+.48,Y=W.lenU*.5+.48,Q=Math.min(3.5,Math.max(1.5,W.lenV*.5*.44)),at=(Tt,re,De)=>[W.cx+Tt*wt+re*oe,De,W.cz+Tt*Zt+re*Ae],pt=at(0,-L+.02,U-.14),Ot=new z(new Qt(.06,.06,Y*2,8),n.iron);Ot.rotation.z=Math.PI/2,Ot.rotation.y=Math.atan2(-Zt,wt),Ot.position.set(pt[0],pt[1],pt[2]),i.add(Ot);const Pt=-W.lenU*.29,Lt=-W.lenV*.24,$t=at(Pt,Lt,U+Q*.46);Pg(i,$t[0],$t[1],$t[2],n.c14CutStone,n.belfryDark);const Te=W.lenU*.17,we=-W.lenV*.22,Ce=at(Te,we,U+Q*.5),Ee=new ge;Ee.position.set(Ce[0],Ce[1],Ce[2]);const se=new z(new Qt(.1,.1,2.85,10),n.c14SteelFlue);se.position.y=1.1,se.castShadow=!0,Ee.add(se);const Ke=new z(new Pn(.22,.16,10),n.c14SteelFlue);if(Ke.position.y=2.66,Ee.add(Ke),i.add(Ee),g&&x){const Tt=g.exterior[0],re=g.exterior[1],De=Math.hypot(re[0]-Tt[0],re[1]-Tt[1]),Le=r.get(`${g.id}_e0`);if(Le){const Ue=Dn(Tt,re,(re[1]-Tt[1])/De,-(re[0]-Tt[0])/De,e),nn=Ue.placeOnFacade(.34,V-1.38,.03);M(nn,.72,.78,.1,n.c14CutStone,0,0,.03,!0),M(nn,.54,.6,.07,n.belfryDark,0,0,.05),M(nn,.84,.09,.18,n.c14CutStone,0,-.43,.08,!0),Le.decGroup.add(nn);const an=Ue.groundAtS(.8),fn=Ue.placeOnFacade(.8,an+.65,.03);M(fn,1.12,.16,.14,n.c14TimberLintel,0,.68,.04,!0),M(fn,.94,1.24,.07,n.c14TimberLintel,0,0,.03),M(fn,.34,.44,.05,n.belfryDark,-.2,.22,.06),M(fn,.34,.44,.05,n.belfryDark,.2,.22,.06),Le.decGroup.add(fn);const En=Ue.groundAtS(.62),_n=Ue.placeOnFacade(.62,En+.36,.34);M(_n,1.28,.72,.62,n.c14CutStone,0,0,0,!0,!0),M(_n,1.04,.18,.4,n.belfryDark,0,.32,0),Le.decGroup.add(_n);const Kt=Ue.groundAtS(.985),je=Ue.placeOnFacade(.985,(O+Kt)*.5,.12);je.add(new z(new Qt(.048,.048,O-Kt+.2,8),n.iron)),Le.decGroup.add(je)}const qe=x.exterior,ue=qe[0],be=qe[1],ke=qe[2],Ie=qe[3],jt=Math.hypot(be[0]-ue[0],be[1]-ue[1]),Ne=Math.hypot(ke[0]-be[0],ke[1]-be[1]),Vt=(ue[0]+be[0]+ke[0]+Ie[0])*.25,me=(ue[1]+be[1]+ke[1]+Ie[1])*.25,Ze=Math.atan2(-(ue[1]-be[1]),ue[0]-be[0]),ze=r.get(`${x.id}_e0`);if(ze){const Ue=Dn(ue,be,(be[1]-ue[1])/jt,-(be[0]-ue[0])/jt,e),nn=Ue.placeOnFacade(.5,13.55,.03);M(nn,.92,.96,.08,n.c14TimberLintel,0,0,.02,!0),M(nn,.78,.82,.07,it,0,0,.055,!0),M(nn,.14,.04,.04,n.iron,.32,.24,.095),M(nn,.14,.04,.04,n.iron,.32,-.24,.095),ze.decGroup.add(nn);const an=Ue.placeOnFacade(.5,O-.14,.28),fn=new z(new Qt(.05,.05,jt+.65,8),n.iron);fn.rotation.z=Math.PI/2,an.add(fn),ze.decGroup.add(an)}const Be=new ge;Be.position.set(Vt,0,me),Be.rotation.y=Ze,M(Be,jt+.2,.16,Ne+.15,n.c14TimberLintel,0,H+.04,0,!0,!0);for(let Ue=0;Ue<5;Ue++){const nn=(Ue/4-.5)*(Ne-.45);M(Be,jt+.22,.2,.18,n.darkTimber,0,H-.08,nn,!0)}M(Be,jt+.26,.26,.24,n.c14TimberLintel,0,H+.14,Ne*.5-.06,!0),M(Be,jt+.26,.26,.24,n.c14TimberLintel,0,H+.14,-Ne*.5+.06,!0),i.add(Be);const Qe=(ue[0]-be[0])/jt,en=(ue[1]-be[1])/jt,gn=-en,on=Qe,Cn=(Ue,nn=0)=>{let an=1/0,fn=-1/0,En=1/0,_n=-1/0;for(const[Kt,je]of Ue){const An=Kt*Qe+je*en,vn=Kt*gn+je*on;An<an&&(an=An),An>fn&&(fn=An),vn<En&&(En=vn),vn>_n&&(_n=vn)}return{cx:(an+fn)*.5*Qe+(En+_n)*.5*gn,cz:(an+fn)*.5*en+(En+_n)*.5*on,ux:Qe,uz:en,vx:gn,vz:on,lenU:fn-an+nn,lenV:_n-En}};Ei(i,Cn(g.exterior,.15),V,.46,k,X,n,-1,!1),Ei(i,Cn(x.exterior,.35),O,.46,k,X,n,-1,!1)}if(f&&g){const Tt=g.exterior[1],re=g.exterior[0],De=Math.hypot(re[0]-Tt[0],re[1]-Tt[1]),Le=(re[0]-Tt[0])/De,qe=(re[1]-Tt[1])/De,ue=-qe,be=Le,ke=42.15,Ie=-20.53,jt=($e,ln)=>[ke+$e*Le+ln*ue,Ie+$e*qe+ln*be],Ne=($e,ln)=>{const mn=$e-ke,Fn=ln-Ie;return[mn*Le+Fn*qe,mn*ue+Fn*be]},Vt=new ge;Vt.position.set(ke,0,Ie),Vt.rotation.y=Math.atan2(-qe,Le),i.add(Vt);const me=11.45,Ze=jt(2.28,7.8),ze=e(Ze[0],Ze[1])+.04;M(Vt,1.71,1.82,2.86,X,.6,9.51,5.48,!0,!0),M(Vt,1.92,.14,3.04,n.c14ConcreteRamp,.68,10.55,5.48,!0,!0),M(Vt,1.87,2.43,2.95,tt,.685,11.835,5.48,!0,!0),M(Vt,.1,1.48,1.52,n.c14TimberLintel,1.62,11.88,5.48,!0),M(Vt,.08,1.36,1.38,n.c14CurtainWindow,1.645,11.88,5.48),M(Vt,.2,.1,1.58,n.c14TerracottaTile,1.68,11.12,5.48,!0);const Be=new Mn;Be.moveTo(-6.955,13.03),Be.lineTo(-4.005,13.03),Be.lineTo(-5.48,13.86),Be.closePath();const Qe=new z(new di(Be),tt);Qe.rotation.y=Math.PI/2,Qe.position.x=1.622,Qe.castShadow=!0,Qe.receiveShadow=!0,Vt.add(Qe);const en=[[-.25,13.02,3.72],[1.94,13.02,3.72],[1.94,13.88,5.48],[-.25,13.88,5.48],[1.94,13.02,7.23],[-.25,13.02,7.23],[-.25,13.88,5.48],[1.94,13.88,5.48]],gn=new un;gn.setAttribute("position",new hn([...en[0],...en[1],...en[2],...en[0],...en[2],...en[3],...en[4],...en[5],...en[6],...en[4],...en[6],...en[7]],3)),gn.setAttribute("uv",new hn([0,0,1.1,0,1.1,.9,0,0,1.1,.9,0,.9,0,0,1.1,0,1.1,.9,0,0,1.1,.9,0,.9],2)),gn.computeVertexNormals();const on=k.clone();on.side=yn;const Cn=new z(gn,on);Cn.castShadow=!0,Cn.receiveShadow=!0,Vt.add(Cn);const Ue=new z(new Qt(.065,.065,2.24,6),n.darkTimber);Ue.rotation.z=Math.PI/2,Ue.position.set(.845,13.9,5.48),Vt.add(Ue),si(s,t.id,{exterior:[jt(-.25,4.15),jt(1.42,4.15),jt(1.42,6.8),jt(-.25,6.8)],holes:[]}),M(Vt,4.78,.22,2.6,n.c14ConcreteRamp,2.29,me-.11,1.2,!0,!0),M(Vt,4.7,.02,2.52,n.c14TerracottaTile,2.28,me+.01,1.2,!1,!0),M(Vt,3.05,.22,1.2,n.c14ConcreteRamp,1.425,me-.11,3.08,!0,!0),M(Vt,2.98,.02,1.16,n.c14TerracottaTile,1.42,me+.01,3.08,!1,!0),M(Vt,4.6,.12,2.4,n.darkTimber,2.25,me-.26,1.18,!0),M(Vt,.48,me-8.5,.48,X,1.65,(me+8.5)*.5,2.42,!0,!0),M(Vt,1.36,1.28,.18,tt,2.29,11.87,3.24,!0,!0),M(Vt,1.4,.07,.24,n.c14ConcreteRamp,2.29,12.52,3.24,!0),M(Vt,.18,1.28,1.3,tt,2.92,11.87,3.08,!0,!0),M(Vt,.24,.07,1.34,n.c14ConcreteRamp,2.92,12.52,3.08,!0);const nn=($e,ln,mn,Fn)=>{const Yn=new ge;Yn.position.set($e,me+.02,ln),Fn||(Yn.rotation.y=Math.PI/2),M(Yn,mn,.04,.04,n.iron,0,1,0),M(Yn,mn,.035,.035,n.iron,0,.1,0),M(Yn,mn,.025,.025,n.iron,0,.42,0),M(Yn,mn,.025,.025,n.iron,0,.68,0);const ti=Math.max(6,Math.round(mn/.14));for(let _i=0;_i<=ti;_i++){const Oe=(_i/ti-.5)*mn;if(M(Yn,.02,1,.02,n.iron,Oe,.5,0),_i<ti&&_i%2===0){const Me=new z(new _e(.14,.14,.02),n.iron);Me.position.set(Oe+mn/ti/2,.55,0),Me.rotation.z=Math.PI/4,Yn.add(Me)}}Vt.add(Yn)};nn(3.8,2.46,1.76,!0),nn(4.66,1.23,2.46,!1),M(Vt,.12,2.15,1.08,n.c14TimberLintel,.08,me+1.08,1.85),M(Vt,.08,2.02,.9,n.darkTimber,.12,me+1.01,1.85),M(Vt,.05,.95,.34,n.darkGlass,.15,me+1.32,1.85);const an=new z(new Qt(.044,.044,6.2,8),n.iron);an.position.set(.12,me+2.8,.12),Vt.add(an);for(const[$e,ln]of[[2.2,.14],[5.4,.28]])M(Vt,.1,1.36,1.02,n.c14CutStone,ln,14.35,$e),M(Vt,.08,1.14,.82,n.c14HoneyWood,ln+.03,14.35,$e),M(Vt,.05,.94,.62,n.darkGlass,ln+.06,14.35,$e);const fn=new z(new Qt(.36,.36,.04,10),n.iron);fn.position.set(3.2,me+.72,1.25),Vt.add(fn);const En=new z(new Qt(.03,.04,.72,6),n.iron);En.position.set(3.2,me+.36,1.25),Vt.add(En);for(const[$e,ln,mn]of[[2.62,1.2,1.5],[3.75,1.15,-1.5],[3.2,.65,0]]){const Fn=new ge;Fn.position.set($e,me+.02,ln),Fn.rotation.y=mn,M(Fn,.42,.04,.4,n.iron,0,.44,0),M(Fn,.42,.44,.04,n.iron,0,.66,-.18),Vt.add(Fn)}const _n=new Mn;_n.moveTo(-7.8,8.4),_n.lineTo(-3.55,8.4),_n.lineTo(-3.55,me),_n.lineTo(-7.8,ze),_n.closePath();const Kt=new zn(_n,{depth:1.33,bevelEnabled:!1});Kt.rotateY(Math.PI/2);const je=Kt.attributes.position,An=Kt.attributes.uv;for(let $e=0;$e<je.count;$e++)An.setXY($e,(je.getX($e)+je.getZ($e))*.35,je.getY($e)*.35);An.needsUpdate=!0;const vn=new z(Kt,n.c14ConcreteRamp);vn.position.set(1.62,0,0),vn.castShadow=!0,vn.receiveShadow=!0,Vt.add(vn);const On=7.8-3.65,Un=me-ze,Hn=Math.hypot(On,Un),Ln=Math.atan2(Un,On);for(let $e=0;$e<5;$e++){const ln=$e/4,mn=7.8-ln*On,Fn=ze+ln*Un;M(Vt,.1,.96,.1,n.c14RusticRailWood,2.9,Fn+.48,mn,!0)}for(const $e of[.46,.88]){const ln=new z(new _e(.065,.09,Hn),n.c14RusticRailWood);ln.position.set(2.9,(ze+me)*.5+$e,(7.8+3.65)*.5),ln.rotation.x=Ln,ln.castShadow=!0,Vt.add(ln)}M(Vt,.78,1.98,4.3,X,3.34,9.56,5.7,!0,!0),M(Vt,.86,.1,4.38,n.c14CutStone,3.34,10.58,5.7,!0,!0);const Sn=sr(14088),kn=Go(!1);for(let $e=0;$e<14;$e++){const ln=3.85+Sn()*3.7,mn=new z(kn,n.c14GardenIvyCard),Fn=.62+Sn()*.36;if(mn.scale.set(Fn,Fn*.9,Fn),mn.position.set(3.22+(Sn()-.5)*.32,10.76+Sn()*.25,ln),mn.rotation.y=Sn()*Math.PI,Vt.add(mn),$e%3===0){const Yn=new z(new ji(.11+Sn()*.05,0),$e%6===0?n.c14FlowerMix:n.c14FlowerViolet);Yn.position.set(3.24+(Sn()-.5)*.24,10.86+Sn()*.18,ln),Vt.add(Yn)}}for(const $e of[4.25,5.6,7.1]){const ln=new z(new Qt(.16,.11,.24,8),n.c15PotClay);ln.position.set(3.52,10.75,$e),ln.castShadow=!0,Vt.add(ln);const mn=new z(kn,n.c14GardenIvyCard);mn.scale.set(.42,.36,.42),mn.position.set(3.52,10.97,$e),mn.rotation.y=$e*1.3,Vt.add(mn)}const ui=$e=>Math.max(0,Math.min(1,(7.85-$e)/(7.85-3.55)));h.push(ua([jt(1.55,3.4),jt(3.05,3.4),jt(3.05,8.05),jt(1.55,8.05)],($e,ln)=>ze+(me-ze)*ui(Ne($e,ln)[1])),ua([jt(-.15,2.35),jt(2.98,2.35),jt(2.98,3.75),jt(-.15,3.75)],()=>me),ua([jt(-.15,-.15),jt(4.72,-.15),jt(4.72,2.55),jt(-.15,2.55)],()=>me))}{const Tt=new ge;Tt.name="c14_garden_and_courtyard",i.add(Tt),Tt.add(da([[42.2,-20.4],[50.25,-17.95]],[[42.2,-9.2],[48.75,-11.97]],[[42.2,-20.4],[42.2,-9.2]],[[50.25,-17.95],[49.69,-15.29],[48.75,-11.97]],8,10,.045,e,n.c14Flagstone,3.2)),x&&Tt.add(da([[48.95,-24.55],[51.6,-23.7]],[[47.65,-18.78],[50.29,-17.94]],[[48.95,-24.55],[47.65,-18.78]],[[51.6,-23.7],[50.29,-17.94]],4,7,.045,e,n.c14Flagstone,3.2));const re=[[42.3,-9.2],[40.6,-2],[39.5,4.8],[39.4,9.8]];Tt.add(da([[42.3,-9.2],[48.75,-11.97],[67.66,-6.61]],[[39.4,9.8],[45.2,10.2],[55.5,10.9],[62.2,11.2]],re,[[67.66,-6.61],[68.6,-6.2],[68.2,-1.2],[66,5.2],[62.2,11.2]],20,18,(Kt,je)=>.11+.24*Math.exp(-((Kt-60.5)**2+(je-10.2)**2)/14),e,n.c14GardenGrass,6.5));const De=[{a:[42.3,-9.2],b:[40.6,-2],hA:2.05,hB:2.05,ivy:!0},{a:[40.6,-2],b:[39.5,4.8],hA:2.05,hB:1.95,ivy:!0},{a:[39.5,4.8],b:[39.4,9.8],hA:1.95,hB:1.75,ivy:!0},{a:[39.4,9.8],b:[45.2,10.2],hA:1.7,hB:1.65,ivy:!0},{a:[45.2,10.2],b:[48,10.4],hA:1.68,hB:1.68,ivy:!1},{a:[48,10.4],b:[55.5,10.9],hA:1.65,hB:1.65,ivy:!0},{a:[55.5,10.9],b:[62.2,11.2],hA:1.65,hB:1.65,ivy:!0},{a:[62.2,11.2],b:[66,5.2],hA:1.65,hB:1.65,ivy:!0},{a:[66,5.2],b:[68.2,-1.2],hA:1.65,hB:1.65,ivy:!0},{a:[68.2,-1.2],b:[68.6,-6.2],hA:1.65,hB:1.6,ivy:!0}];for(const Kt of De)Cg(Tt,Kt.a,Kt.b,Kt.hA,Kt.hB,.58,1.1,Kt.ivy?n.c14IvyWallMat:X,e,s,t.id,2.8);const Le=e(46.6,11),qe=new ge;qe.position.set(46.6,Le,11.35),qe.rotation.y=-.07,M(qe,2.7,2.15,1.8,X,0,1,0,!0,!0);const ue=new z(new _e(3.05,.12,2.25),k);ue.position.set(0,2.22,-.06),ue.rotation.x=.28,ue.castShadow=!0,qe.add(ue),Tt.add(qe);const be=sr(14772),ke=[];for(const Kt of De){if(!Kt.ivy)continue;const je=Kt.b[0]-Kt.a[0],An=Kt.b[1]-Kt.a[1],vn=Math.hypot(je,An),On=-An/vn,Un=je/vn,Hn=Math.max(10,Math.round(vn*4.4));for(let Ln=0;Ln<Hn;Ln++){const Sn=(Ln+be()*.85)/Hn,kn=Kt.a[0]+je*Sn,ui=Kt.a[1]+An*Sn,$e=e(kn,ui),ln=Kt.hA+(Kt.hB-Kt.hA)*Sn,mn=Ln%3,Fn=mn===0?(be()-.5)*.34:mn===1?-.34-be()*.16:.32+be()*.16,Yn=mn===0?.86+be()*.2:.32+be()*.56;ke.push({x:kn+On*Fn,y:$e+ln*Yn,z:ui+Un*Fn,sx:1.2+be()*.72,sy:.76+be()*.42,ry:be()*Math.PI*2,rx:(be()-.5)*.22,shade:.9+be()*.38})}}const Ie=Go(!0),jt=new Vo(Ie,n.c14GardenIvyCard,ke.length);jt.castShadow=!0,jt.receiveShadow=!0;const Ne=new Bn,Vt=new rn;ke.forEach((Kt,je)=>{Ne.position.set(Kt.x,Kt.y,Kt.z),Ne.rotation.set(Kt.rx,Kt.ry,0),Ne.scale.set(Kt.sx,Kt.sy,Kt.sx),Ne.updateMatrix(),jt.setMatrixAt(je,Ne.matrix),Vt.setRGB(Kt.shade*.98,Kt.shade*1.08,Kt.shade*.88),jt.setColorAt(je,Vt)}),jt.instanceMatrix.needsUpdate=!0,jt.instanceColor&&(jt.instanceColor.needsUpdate=!0),Tt.add(jt);const me=Go(!0);for(const[Kt,je,An]of[[47.3,9.6,1.45],[61.5,10.4,1.7]]){const vn=e(Kt,je),On=7;for(let Un=0;Un<On;Un++){const Hn=Un/On*Math.PI*2,Ln=.25+be()*.45,Sn=new z(Un%2===0?me:Ie,Un%2===0?n.c14LilacBloomCard:n.c14GardenIvyCard),kn=An*(.7+be()*.45);Sn.scale.set(kn,kn*1.05,kn),Sn.position.set(Kt+Math.cos(Hn)*Ln,vn+.95+be()*1.15,je+Math.sin(Hn)*Ln),Sn.rotation.y=be()*Math.PI,Sn.castShadow=!0,Tt.add(Sn)}}const Ze=sr(14991),ze=71.4,Be=1.6,Qe=e(ze,Be),en=new ge;en.position.set(ze,Qe,Be),Tt.add(en),ho(en,[0,-.8,0],[.15,4.4,-.1],.82,.5,n.c14TreeBark);for(let Kt=0;Kt<3;Kt++){const je=Kt/3*Math.PI*2+.4;ho(en,[Math.cos(je)*1.1,-.35,Math.sin(je)*1.1],[Math.cos(je)*.25,1.5,Math.sin(je)*.25],.38,.24,n.c14TreeBark)}const gn=[{end:[-5.8,7.6,1.2],r0:.36,r1:.14},{end:[-3.9,9.8,-3.8],r0:.34,r1:.14},{end:[-2.4,11.4,2.8],r0:.32,r1:.12},{end:[1.8,12.2,-1.6],r0:.35,r1:.14},{end:[4.6,9.4,2.5],r0:.32,r1:.13},{end:[4,8.8,-3.9],r0:.3,r1:.12}],on=[];for(const Kt of gn){const je=[Kt.end[0]*.48,4.1+(Kt.end[1]-4.1)*.52,Kt.end[2]*.48];ho(en,[.15,4.1,-.1],je,Kt.r0,(Kt.r0+Kt.r1)*.52,n.c14TreeBark),ho(en,je,Kt.end,(Kt.r0+Kt.r1)*.52,Kt.r1,n.c14TreeBark),on.push({x:ze+Kt.end[0],y:Qe+Kt.end[1],z:Be+Kt.end[2],rad:3.1});for(let An=0;An<2;An++){const vn=[Kt.end[0]+(Ze()-.5)*3.8,Kt.end[1]+.8+Ze()*2.2,Kt.end[2]+(Ze()-.5)*3.8];ho(en,je,vn,Kt.r1*1.1,.08,n.c14TreeBark),on.push({x:ze+vn[0],y:Qe+vn[1],z:Be+vn[2],rad:2.8})}}on.push({x:ze-.5,y:Qe+12.6,z:Be+.2,rad:3.6}),on.push({x:ze-2.8,y:Qe+10.6,z:Be+.4,rad:3.4}),on.push({x:ze+1.8,y:Qe+10.8,z:Be+.8,rad:3.3}),on.push({x:ze-.2,y:Qe+8.6,z:Be-2.4,rad:3.2}),si(s,t.id,{exterior:[[ze-.65,Be-.65],[ze+.65,Be-.65],[ze+.65,Be+.65],[ze-.65,Be+.65]],holes:[]});const Cn=71.8,Ue=10.6,nn=e(Cn,Ue),an=new ge;an.position.set(Cn,nn,Ue),ho(an,[0,-.5,0],[0,3.2,0],.34,.2,n.c14TreeBark);for(const[Kt,je,An]of[[-2,5.4,1.2],[1.8,5.6,-1],[-.4,6.2,-1.6],[1.2,5.2,1.8]])ho(an,[0,2.8,0],[Kt,je,An],.16,.06,n.c14TreeBark),on.push({x:Cn+Kt,y:nn+je,z:Ue+An,rad:2.2});Tt.add(an),on.push({x:71.5,y:e(71.5,-5)+2.8,z:-5,rad:2.6});const fn=[];for(const Kt of on){const je=Kt.rad>=3?8:5;for(let An=0;An<je;An++){const vn=Ze()*Math.PI*2,On=Math.pow(Ze(),.6)*Kt.rad,Un=(Ze()-.42)*Kt.rad*.9,Hn=2+Ze()*1.45,Ln=Un>.2?1.08+Ze()*.22:.84+Ze()*.24;fn.push({x:Kt.x+Math.cos(vn)*On,y:Kt.y+Un,z:Kt.z+Math.sin(vn)*On,s:Hn,rx:(Ze()-.5)*.5,ry:Ze()*Math.PI*2,rz:(Ze()-.5)*.35,shade:Ln})}}const En=Go(!0),_n=new Vo(En,n.c14TreeLeafCard,fn.length);_n.castShadow=!0,_n.receiveShadow=!0,fn.forEach((Kt,je)=>{Ne.position.set(Kt.x,Kt.y,Kt.z),Ne.rotation.set(Kt.rx,Kt.ry,Kt.rz),Ne.scale.set(Kt.s,Kt.s*.92,Kt.s),Ne.updateMatrix(),_n.setMatrixAt(je,Ne.matrix),Vt.setRGB(Kt.shade*.98,Kt.shade*1.08,Kt.shade*.85),_n.setColorAt(je,Vt)}),_n.instanceMatrix.needsUpdate=!0,_n.instanceColor&&(_n.instanceColor.needsUpdate=!0),Tt.add(_n)}if(p){const Tt=p.exterior,re=Tt[2],De=Tt[3],Le=De[0]-re[0],qe=De[1]-re[1],ue=Math.hypot(Le,qe),be=qe/ue,ke=-Le/ue,Ie=Math.atan2(be,ke),jt=Dn(re,De,be,ke,e),Ne=r.get(`${p.id}_e2`).decGroup,Vt=9.52,me=12.02,Ze=(re[0]-De[0])/ue,ze=(re[1]-De[1])/ue,Be=-be,Qe=-ke;let en=1/0,gn=-1/0,on=1/0,Cn=-1/0;for(const[Oe,Me]of Tt){const Ve=Oe*Ze+Me*ze,Je=Oe*Be+Me*Qe;Ve<en&&(en=Ve),Ve>gn&&(gn=Ve),Je<on&&(on=Je),Je>Cn&&(Cn=Je)}const Ue={cx:(en+gn)*.5*Ze+(on+Cn)*.5*Be,cz:(en+gn)*.5*ze+(on+Cn)*.5*Qe,ux:Ze,uz:ze,vx:Be,vz:Qe,lenU:gn-en,lenV:Cn-on},nn=Ue.lenV*.5+.48,an=Math.min(3.5,Math.max(1.5,Ue.lenV*.5*.58));Ei(i,Ue,B,.58,J,X,n,-1,!1);const fn=[Ue.cx+(-nn+.03)*Be,B-.16,Ue.cz+(-nn+.03)*Qe],En=new z(new Qt(.055,.055,Ue.lenU+.96,8),n.iron);En.rotation.z=Math.PI/2,En.rotation.y=Math.atan2(-ze,Ze),En.position.set(...fn),i.add(En);const _n=jt.placeOnFacade(.018,(B+Vt)*.5,.12);_n.add(new z(new Qt(.045,.045,B-Vt,8),n.iron)),Ne.add(_n);const Kt=Math.atan2(an+.14,nn),je=[{s:.16,w:1.05,h:1.15},{s:.3,w:1.05,h:1.15},{s:.5,w:1.05,h:1.15},{s:.65,w:.66,h:.72}];for(const Oe of je){const Me=(Oe.s-.5)*ue,Ve=-nn*.44,Je=B-.14+(an+.14)*(1-Math.abs(Ve)/nn),We=new ge;We.position.set(Ue.cx+Me*Ze+Ve*Be,Je+.06,Ue.cz+Me*ze+Ve*Qe),We.rotation.order="YXZ",We.rotation.y=Ie,We.rotation.x=Kt,M(We,Oe.w+.16,.1,Oe.h+.16,n.iron,0,0,0),M(We,Oe.w,.08,Oe.h,n.c14SkylightGlass,0,.04,0),i.add(We)}const An=[[.015,.155],[.225,.415],[.415,.605],[.675,.975]];for(const[Oe,Me]of An){const Ve=(Oe+Me)*.5,Je=(Me-Oe)*ue,We=jt.placeOnFacade(Ve,me,1.04);M(We,Je,.16,2.08,n.c14CutStone,0,0,0,!0,!0),M(We,Je-.04,.06,2,n.c14BlueUnderside,0,-.1,0),M(We,Je+.04,.24,.16,n.c14BlueBeam,0,-.06,1.04,!0),M(We,Je+.06,.08,.2,n.c14BlueBeam,0,.02,1.05,!0),Ne.add(We)}for(const Oe of[.19,.64]){const Me=jt.placeOnFacade(Oe,me,.95);M(Me,1.44,.16,1.9,n.c14CutStone,0,0,0,!0,!0),M(Me,1.44,.06,1.84,n.c14BlueUnderside,0,-.1,0),Ne.add(Me)}const vn=[.025,.155,.225,.415,.605,.675,.965],On=(Oe,Me,Ve,Je,We=1,ei=n.c14FlowerMix)=>{const ni=new z(new Qt(.15*We,.11*We,.22*We,8),n.c15PotClay);ni.position.set(Me,Ve+.11*We,Je),ni.castShadow=!0,Oe.add(ni);const hi=new z(new ji(.18*We,0),n.c14CypressGreen);hi.position.set(Me,Ve+.28*We,Je),Oe.add(hi);const Vi=new z(new ji(.09*We,0),ei);Vi.position.set(Me+.06*We,Ve+.36*We,Je+.06*We),Oe.add(Vi)};for(let Oe=0;Oe<vn.length;Oe++){const Me=vn[Oe],Ve=jt.placeOnFacade(Me,Vt-.35,1.86),Je=me+1.04-(Vt-.35);M(Ve,.46,Je,.46,X,0,Je*.5,0,!0,!0),M(Ve,.54,.1,.54,n.c14CutStone,0,Je+.04,0,!0),On(Ve,0,Je+.09,0,.92,Oe%2===0?n.c14FlowerMix:n.c14FlowerViolet),Ne.add(Ve)}const Un=[[.025,.155],[.225,.415],[.415,.605],[.675,.965]];for(const[Oe,Me]of Un){const Ve=(Oe+Me)*.5,Je=(Me-Oe)*ue-.44,We=jt.placeOnFacade(Ve,me+.08,1.9),ei=.96;M(We,Je,.038,.038,n.iron,0,ei,0),M(We,Je,.03,.03,n.iron,0,.08,0);const ni=Math.max(8,Math.round(Je*4.8));for(let fi=0;fi<ni;fi++){const Cs=(fi/(ni-1)-.5)*(Je-.08);M(We,.02,ei,.02,n.iron,Cs,ei*.5,0)}M(We,.62,.16,.18,n.c15PotClay,0,ei-.05,.1);for(let fi=-2;fi<=2;fi++){const Cs=new z(new ji(.09,0),n.c14CypressGreen);if(Cs.position.set(fi*.11,ei+.06,.1),We.add(Cs),Math.abs(fi)<=1){const Rc=new z(new ji(.055,0),n.c14FlowerMix);Rc.position.set(fi*.14,ei+.12,.13),We.add(Rc)}}const hi=new z(new Qt(.32,.32,.04,10),n.iron);hi.position.set(0,.72,-.78),We.add(hi);const Vi=new z(new Qt(.03,.04,.72,6),n.iron);Vi.position.set(0,.36,-.78),We.add(Vi);for(const fi of[-.55,.55])M(We,.38,.035,.36,n.iron,fi,.44,-.78),M(We,.38,.38,.035,n.iron,fi,.64,-.95);Ne.add(We)}for(const Oe of[.025,.965]){const Me=jt.placeOnFacade(Oe,me+.08,.95);M(Me,.038,.038,1.85,n.iron,0,.96,0),M(Me,.03,.03,1.85,n.iron,0,.08,0);for(let Ve=0;Ve<7;Ve++)M(Me,.02,.96,.02,n.iron,0,.48,(Ve/6-.5)*1.75);Ne.add(Me)}const Hn=me-Vt,Ln=1.48,Sn=11;for(const Oe of[.19,.64]){const Me=jt.placeOnFacade(Oe,Vt,1.88);for(let We=0;We<Sn;We++){const ei=We/(Sn-1),ni=(Sn-We)*(Hn/Sn)-.08,hi=ei*Ln;M(Me,1.24,ni+.12,Ln/Sn+.06,X,0,(ni-.06)*.5,hi,!0,!0),M(Me,1.28,.07,Ln/Sn+.08,n.c14CutStone,0,ni,hi,!0,!0)}const Ve=Math.hypot(Hn,Ln),Je=Math.atan2(Hn,Ln);for(const We of[-.63,.63]){const ei=new z(new _e(.038,.038,Ve),n.iron);ei.position.set(We,Hn*.5+.9,Ln*.5),ei.rotation.x=Je,Me.add(ei);const ni=new z(new _e(.08,.16,Ve),n.c14BlueBeam);ni.position.set(We,Hn*.5-.06,Ln*.5),ni.rotation.x=Je,Me.add(ni);for(let hi=0;hi<=3;hi++){const Vi=hi/3;M(Me,.028,.92,.028,n.iron,We,Hn*(1-Vi)+.45,Vi*Ln)}}Ne.add(Me)}for(const Oe of[.145,.32,.505,.87]){const Me=jt.placeOnFacade(Oe,me,.02);M(Me,1.85,.18,.14,n.c14TimberLintel,0,2.22,.04,!0),M(Me,1.18,2.12,.06,n.c14HoneyWood,0,1.06,.03),M(Me,.46,1.56,.04,n.darkGlass,-.26,1.16,.055),M(Me,.46,1.56,.04,n.darkGlass,.26,1.16,.055),M(Me,.48,2.05,.06,n.c14HoneyWood,-.84,1.06,.065,!0),M(Me,.48,2.05,.06,n.c14HoneyWood,.84,1.06,.065,!0),Ne.add(Me)}const kn=jt.placeOnFacade(.66,me+1.42,.02);M(kn,1.52,.16,.14,n.c14TimberLintel,0,.68,.04,!0),M(kn,1.28,1.14,.06,n.c14HoneyWood,0,0,.03),M(kn,.5,.96,.04,n.darkGlass,-.29,0,.055),M(kn,.5,.96,.04,n.darkGlass,.29,0,.055),M(kn,1.38,.1,.16,n.c14CutStone,0,-.6,.06),Ne.add(kn);const ui=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28});for(const Oe of[.06,.24,.42,.59,.76,.94]){const Me=jt.placeOnFacade(Oe,me+2.05,.04);M(Me,.05,.24,.05,n.iron,0,-.04,.03),M(Me,.04,.04,.34,n.iron,0,.06,.17);const Ve=new z(new Pn(.14,.12,4),n.iron);Ve.rotation.y=Math.PI/4,Ve.position.set(0,0,.32),Me.add(Ve);const Je=new z(new _e(.13,.18,.13),ui);Je.position.set(0,-.13,.32),Me.add(Je),Ne.add(Me)}for(const Oe of[.16,.5,.84]){const Me=new Ri(16758880,0,18,1.7),Ve=jt.placeOnFacade(Oe,me+1.85,.7);Ve.add(Me),Ne.add(Ve),l.push({glassMat:ui,light:Me})}const $e=jt.placeOnFacade(.5,Vt-.75,1.78);M($e,ue+.25,1.5,3.6,X,0,0,0,!1,!0),M($e,ue+.3,.12,3.64,n.c14CutStone,0,.72,0,!1,!0),Ne.add($e);for(const Oe of[.28,.49,.77]){const Me=jt.placeOnFacade(Oe,Vt,.02);M(Me,1.06,2.08,.06,n.c14TimberLintel,0,1.04,.03),M(Me,.88,1.98,.05,n.c14HoneyWood,0,1,.048),Ne.add(Me)}const ln=jt.placeOnFacade(.89,Vt,.52);M(ln,.82,.62,.76,n.c14CutStone,0,.31,0,!0),M(ln,.34,.44,.08,n.belfryDark,0,.22,.38);const mn=new z(new Pn(.68,.36,4),n.c14DoghouseBlue);mn.rotation.y=Math.PI/4,mn.scale.set(1.12,1,1),mn.position.y=.78,ln.add(mn),Ne.add(ln);const Fn=[[.015,.15],[.23,.6],[.68,.98]];for(const[Oe,Me]of Fn){const Ve=(Oe+Me)*.5,Je=(Me-Oe)*ue,We=jt.placeOnFacade(Ve,Vt+.14,3.45);M(We,Je,1.25,.36,X,0,0,0,!0,!0),M(We,Je+.08,.1,.44,n.c14CutStone,0,.66,0,!0,!0),On(We,-Je*.25,.71,0,1.05,n.c14FlowerMix),On(We,Je*.22,.71,0,.95,n.c14FlowerViolet),Ne.add(We)}const Yn=Go(!0),ti=sr(14025);for(let Oe=0;Oe<8;Oe++){const Me=jt.placeOnFacade(.025+(ti()-.5)*.04,Vt+.35+Oe/7*1.45,2.08+ti()*.24),Ve=new z(Yn,n.c14GardenIvyCard),Je=.52+ti()*.3;Ve.scale.set(Je,Je*.92,Je),Ve.rotation.set((ti()-.5)*.35,ti()*Math.PI*2,(ti()-.5)*.25),Me.add(Ve),Ne.add(Me)}const _i=Go(!1);for(const Oe of[.06,.11,.29,.36,.49,.55,.74,.85]){const Me=jt.groundAtS(Oe),Ve=jt.placeOnFacade(Oe,Me+.45,3.92),Je=new z(_i,n.c14LilacBloomCard);Je.scale.set(.62,.72,.62),Je.rotation.y=ti()*Math.PI,Ve.add(Je),Ne.add(Ve)}for(const Oe of[.145,.59]){const Me=jt.placeOnFacade(Oe,Vt,1.15),Ve=new z(new Pn(.32,1.55,8),n.c14CypressGreen);Ve.position.y=.85,Ve.castShadow=!0,Me.add(Ve),Ne.add(Me)}for(const Oe of[.05,.44,.93]){const Me=jt.placeOnFacade(Oe,Vt+.95,3.45);M(Me,.1,.28,.1,n.iron,0,0,0);const Ve=new z(new _e(.16,.18,.16),ui);Ve.position.y=.22,Me.add(Ve);const Je=new z(new Pn(.18,.12,4),n.iron);Je.rotation.y=Math.PI/4,Je.position.y=.36,Me.add(Je),Ne.add(Me)}}if(m){const Tt=m.exterior.map(([De,Le])=>e(De,Le)),re=Math.max(...Tt)+3;As(i,m.exterior,re,J,3.4)}return{walls:r,mainFacade:a,buildingMaxY:d,lanternRefs:l,walkSurfaces:h,customStyleLabel:"Arquitectura real modelada en 3D (portada espantabrujas, balcón con rampa, puente de madera, apartamentos, jardín con muro de hiedra y gran árbol)"}}function Lg(i,t,e,n,o,s,r){const[a,l]=t,[h,d]=e,u=h-a,c=d-l,f=Math.hypot(u,c);if(f<3.6||s<1)return;const g=c/f,x=-u/f,p=Math.atan2(g,x),m=Math.max(1,Math.min(3,Math.floor((f-1.6)/4.2)));for(let S=1;S<Math.min(s,2);S++){const y=n+S*2.85+.55;if(!(y+.9>o))for(let v=0;v<m;v++){const A=(v+1)/(m+1),T=new ge;T.position.set(a+u*A+g*.03,y,l+c*A+x*.03),T.rotation.y=p,M(T,1,1.32,.08,r.lintelStone,0,0,.03),M(T,.76,1.06,.05,r.darkTimber,0,0,.055),M(T,.6,.88,.04,r.darkGlass,0,0,.072),i.add(T)}}}function Dg(i,t,e,n,o,s){const[r,a]=t,[l,h]=e,d=l-r,u=h-a,c=Math.hypot(d,u);if(c<4.5)return;const f=u/c,g=-d/c,x=Math.atan2(f,g),p=c>11?3:2;for(const m of[n+2.1,n+4.85])if(!(m+1.1>o))for(let S=0;S<p;S++){const y=(S+1)/(p+1),v=new ge;v.position.set(r+d*y+f*.03,m,a+u*y+g*.03),v.rotation.y=x,M(v,.94,1.5,.06,s.c15LightWood,0,0,.03),M(v,.76,1.32,.05,s.darkGlass,0,0,.048),M(v,.04,1.32,.06,s.c15LightWood,0,0,.06),M(v,1.08,.12,.22,s.c15SalmonPlinthMat,0,-.8,.08,!0),i.add(v)}}function ar(i,t,e,n,o,s){const r=new ge;r.position.set(t,e,n);const a=new z(new Qt(.19*o,.13*o,.28*o,8),s.c15PotClay);a.position.y=.14*o,a.castShadow=!0,r.add(a);const l=[[0,.42,0,.26],[-.14,.36,.1,.19],[.15,.38,-.06,.2],[.02,.54,.06,.17]];for(const[h,d,u,c]of l){const f=new z(new eo(c*o,0),s.c15Foliage);f.position.set(h*o,d*o,u*o),f.castShadow=!0,r.add(f)}i.add(r)}function jl(i,t,e,n){const o=new ge;M(o,.05,.28,.05,n.iron,0,-.04,.03),M(o,.04,.04,e,n.iron,t*.08,.06,e*.5);const s=new z(new _e(.03,.26,.03),n.iron);s.position.set(t*.05,-.03,e*.38),s.rotation.x=.72,o.add(s);const r=t*.08,a=e-.04,l=new z(new Pn(.18,.15,4),n.iron);l.rotation.y=Math.PI/4,l.position.set(r,0,a),o.add(l);const h=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.18,roughness:.28}),d=new z(new _e(.17,.23,.17),h);d.position.set(r,-.16,a),o.add(d);const u=new Ri(16758880,0,18,1.7);return u.position.set(r,-.2,a+.16),o.add(u),i.add(o),{glassMat:h,light:u}}function Ug(i,t,e,n,o,s){const a=t.lenU*.5+.68,l=t.lenV*.5+.68,h=Math.max(.8,a-l),d=(H,V,O)=>[t.cx+H*t.ux+V*t.vx,O,t.cz+H*t.uz+V*t.vz],u=d(-h,0,e+n),c=d(+h,0,e+n),f=d(-a,-l,e-.16),g=d(+a,-l,e-.16),x=d(-a,+l,e-.16),p=d(+a,+l,e-.16),m=Math.hypot(l,n+.16),S=a*2/3.2,y=h*2/3.2,v=l*2/3.2,A=m/2.6,T=(S-y)*.5,E=new un,C=new Float32Array([...f,...g,...c,...f,...c,...u,...p,...x,...u,...p,...u,...c,...x,...f,...u,...g,...p,...c]),w=new Float32Array([0,0,S,0,T+y,A,0,0,T+y,A,T,A,0,0,S,0,T+y,A,0,0,T+y,A,T,A,0,0,v,0,v*.5,A,0,0,v,0,v*.5,A]);E.setAttribute("position",new Ye(C,3)),E.setAttribute("uv",new Ye(w,2)),E.computeVertexNormals();const _=o.clone();_.side=yn;const b=new z(E,_);b.castShadow=!0,b.receiveShadow=!0,i.add(b);const D=(H,V,O)=>{const B=new q(...H),X=new q(...V),tt=new q().subVectors(X,B),it=tt.length(),lt=new z(new Qt(O,O,it+.08,6),s.iron);lt.position.copy(B).add(X).multiplyScalar(.5),lt.quaternion.setFromUnitVectors(new q(0,1,0),tt.normalize()),i.add(lt)};D(u,c,.11),D(u,f,.075),D(u,x,.075),D(c,g,.075),D(c,p,.075),D(f,g,.065),D(x,p,.065),D(f,x,.065),D(g,p,.065);const F=new ge;F.position.set(t.cx,0,t.cz),F.rotation.y=Math.atan2(-t.uz,t.ux),M(F,t.lenU+1.24,.14,t.lenV+1.24,s.c15EaveSoffit,0,e-.1,0,!1,!0);const U=(H,V,O,B)=>{for(let X=0;X<H;X++){const it=((X+.5)/H-.5)*(V-.5),lt=new ge;O==="u"?(lt.position.set(it,e-.24,B*(t.lenV*.5+.26)),M(lt,.13,.15,.62,s.c15CorbelWood,0,.04,B*.04,!0),M(lt,.12,.14,.38,s.c15CorbelWood,0,-.09,-B*.08,!0)):(lt.position.set(B*(t.lenU*.5+.26),e-.24,it),M(lt,.62,.15,.13,s.c15CorbelWood,B*.04,.04,0,!0),M(lt,.38,.14,.12,s.c15CorbelWood,-B*.08,-.09,0,!0)),F.add(lt)}};U(15,t.lenU,"u",-1),U(15,t.lenU,"u",1),U(10,t.lenV,"v",-1),U(10,t.lenV,"v",1);for(const H of[-h+.25,h-.25]){const V=new ge;V.position.set(H,e+n-.25,0),M(V,.72,1.75,.62,s.darkTimber,0,.65,0,!0),M(V,.78,.28,.68,s.belfryDark,0,1.38,0);const O=new z(new Pn(.62,.36,4),s.iron);O.rotation.y=Math.PI/4,O.scale.set(1.15,1,.95),O.position.y=1.66,O.castShadow=!0,V.add(O),F.add(V)}i.add(F)}function Ho(i,t,e,n,o,s=!0){M(i,t,e,.04,o.c15LightWood,0,0,.025);const r=t-.14,a=e-.14;if(M(i,r,a,.032,o.darkGlass,0,0,.042),M(i,.04,a,.04,o.c15LightWood,0,0,.056),M(i,r,.035,.04,o.c15LightWood,0,-.05,.056),n>0){const l=a*n;M(i,r+.02,l,.045,o.c15RolledBlind,0,a*.5-l*.5,.062)}s&&M(i,t+.12,.1,.16,o.c15SalmonPlinthMat,0,-e*.5-.04,.06,!0)}function Fg(i,t,e,n,o,s){const r=new Map;let a=null;const l=[];let h=-1/0;const d=t.parts.find(wt=>wt.id.endsWith("_part1"))||t.parts[0];t.parts.find(wt=>wt.id.endsWith("_part2"));const u=t.parts.find(wt=>wt.id.endsWith("_part3")),c=t.parts.find(wt=>wt.id.endsWith("_part4")),f=t.parts.find(wt=>wt.id.endsWith("_part5")),g=t.parts.find(wt=>wt.id.endsWith("_part6")),x=new Mt({map:n.c15SalmonPlinth.map,bumpMap:n.c15SalmonPlinth.bumpMap,bumpScale:.1,roughness:.9,metalness:.01}),p={...n,c15SalmonPlinthMat:x},m=new Mt({map:n.c15IvoryStucco.map,bumpMap:n.c15IvoryStucco.bumpMap,bumpScale:.04,roughness:.88,metalness:.01}),S=xi(n.c14DarkRoof,1,1),y=n.stones[1],v=new Mt({map:y.map,bumpMap:y.bumpMap,bumpScale:.09,roughness:.92,metalness:.02}),A=xi(n.roofs[0],1,1);let T=-1,E=-1,C=-1,w=-1;for(let wt=0;wt<d.exterior.length;wt++){const Zt=d.exterior[wt],oe=d.exterior[(wt+1)%d.exterior.length],Ae=oe[0]-Zt[0],Ge=oe[1]-Zt[1],Fe=Math.hypot(Ae,Ge),P=Ge/(Fe||1),j=-Ae/(Fe||1);P>.7&&Fe>E&&(E=Fe,T=wt),j<-.7&&Fe>w&&(w=Fe,C=wt)}const _=d.exterior[T],b=d.exterior[(T+1)%d.exterior.length],D=(b[1]-_[1])/E,F=-(b[0]-_[0])/E,U=d.exterior[C],H=d.exterior[(C+1)%d.exterior.length],V=(H[1]-U[1])/w,O=-(H[0]-U[0])/w,B=e(b[0],b[1]),X=e(_[0],_[1]),tt=Math.max(B,X)+.36,it=tt+6.35,lt=tt+3.16,k=Math.min(...d.exterior.map(([wt,Zt])=>e(wt,Zt)))-3.6;{const wt=d.exterior;h=Math.max(h,it),si(s,t.id,{exterior:wt,holes:[]});for(let Zt=0;Zt<wt.length;Zt++){const oe=wt[Zt],Ae=wt[(Zt+1)%wt.length],Ge=Math.hypot(Ae[0]-oe[0],Ae[1]-oe[1]);if(Ge<.05)continue;const Fe=Zt===T,P=Zt===C,j=`${d.id}_e${Zt}`,ot=(Ae[1]-oe[1])/Ge,W=-(Ae[0]-oe[0])/Ge,L=(oe[0]+Ae[0])*.5,Y=(oe[1]+Ae[1])*.5,Q=e(L,Y),at=Rn(oe,Ae,k,it,3.6,!1),pt=new z(at,m);pt.castShadow=!0,pt.receiveShadow=!0,pt.userData={buildingId:t.id,wallKey:j,isMainFacade:Fe},i.add(pt),o.push(pt);const Ot=Rn(oe,Ae,Q-.15,it,3.6,!0),Pt=new z(Ot,new Mt({visible:!1}));Pt.position.set(ot*.04,0,W*.04),Pt.visible=!1,Pt.userData={buildingId:t.id,wallKey:j,isPhotoOverlay:!0},i.add(Pt);const Lt=new ge;if(Lt.userData={buildingId:t.id,wallKey:j,isFacadeDetail:!0,isMainDetail:Fe},!Fe&&!P&&Ge>=4.5){const Te=Dn(oe,Ae,ot,W,e),we=15.22,Ce=Math.min(e(oe[0],oe[1]),e(Ae[0],Ae[1]))-.5,Ee=Te.placeOnFacade(.5,(we+Ce)*.5,.055);M(Ee,Ge+.08,we-Ce,.09,x,0,0,0),Lt.add(Ee);const se=(e(oe[0],oe[1])+e(Ae[0],Ae[1]))*.5;Dg(Lt,oe,Ae,se,it,p)}i.add(Lt);const $t={wallKey:j,label:Fe?`Fachada principal (Este) · ${Ge.toFixed(1).replace(".",",")} m`:P?`Cara Norte · ${Ge.toFixed(1).replace(".",",")} m`:gi(ot,W,Ge),mesh:pt,overlayMesh:Pt,decGroup:Lt,width:Ge,height:it-(Q-.15),midX:L,midZ:Y,midGroundY:Q,nx:ot,nz:W,hasPhoto:!1,photoDataUrl:null};r.set(j,$t),Fe&&(a=$t)}}const rt=(H[0]-U[0])/w,K=(H[1]-U[1])/w,ht=-V,vt=-O;let It=1/0,bt=-1/0,Rt=1/0,xt=-1/0;for(const[wt,Zt]of d.exterior){const oe=wt*rt+Zt*K,Ae=wt*ht+Zt*vt;oe<It&&(It=oe),oe>bt&&(bt=oe),Ae<Rt&&(Rt=Ae),Ae>xt&&(xt=Ae)}const $={cx:(It+bt)*.5*rt+(Rt+xt)*.5*ht,cz:(It+bt)*.5*K+(Rt+xt)*.5*vt,ux:rt,uz:K,vx:ht,vz:vt,lenU:bt-It,lenV:xt-Rt};Ug(i,$,it,3.25,S,p);const I=a.decGroup,ft=Dn(_,b,D,F,e),dt=E*.96,St=1.9,At=2.4,Nt=ft.placeOnFacade(.48,tt-At*.5,St*.5);M(Nt,dt,At,St,n.c15PorchConcrete,0,0,0,!0,!0),M(Nt,dt+.08,.1,St+.08,n.lintelStone,0,At*.5-.04,0,!0,!0),I.add(Nt);const Ft=ft.placeOnFacade(.23,tt,St);for(let wt=0;wt<3;wt++){const Zt=-(wt+1)*.17+.08,oe=.22+wt*.32;M(Ft,2.05,.24,.36,n.c15PorchConcrete,0,Zt,oe,!0,!0)}I.add(Ft);const N=ft.placeOnFacade(.925,tt-.25,St*.65);M(N,.98,.72,.98,v,0,0,0,!0,!0),ar(N,0,.3,0,1.35,p),I.add(N);for(const[wt,Zt,oe]of[[.13,St-.25,1],[.33,St-.25,1.08],[.83,St-.3,1.15]]){const Ae=ft.placeOnFacade(wt,tt,Zt);ar(Ae,0,0,0,oe,p),I.add(Ae)}const R=ft.placeOnFacade(.59,tt,.42);M(R,1.32,.06,.42,n.c15LightWood,0,.46,0,!0),M(R,1.32,.42,.05,n.c15LightWood,0,.74,-.18,!0);for(const wt of[-.56,.56])M(R,.06,.48,.4,n.iron,wt,.24,0,!0),M(R,.05,.38,.05,n.iron,wt,.62,-.17);I.add(R);const nt=lt-.22-tt,gt=.94,yt=nt-gt-.22;for(const wt of[.06,.4]){const Zt=ft.placeOnFacade(wt,tt,1.56);M(Zt,.44,gt,.44,x,0,gt*.5,0,!0,!0),M(Zt,.5,.08,.5,x,0,gt-.04,0,!0),M(Zt,.38,.08,.38,n.c15ColumnWhite,0,gt+.04,0,!0);const oe=new z(new Qt(.145,.165,yt,16),n.c15ColumnWhite);oe.position.y=gt+.08+yt*.5,oe.castShadow=!0,oe.receiveShadow=!0,Zt.add(oe),M(Zt,.36,.08,.36,n.c15ColumnWhite,0,gt+.08+yt+.04,0,!0),M(Zt,.42,.09,.42,n.c15ColumnWhite,0,gt+.08+yt+.11,0,!0),I.add(Zt)}const mt=E*.94,Xt=1.72,Dt=ft.placeOnFacade(.48,lt-.12,Xt*.5);M(Dt,mt,.24,Xt,x,0,0,0,!0,!0),M(Dt,mt-.08,.05,Xt-.08,n.c15ColumnWhite,0,-.13,0);const Wt=.98,ee=.12+Wt,Ct=.2,zt=Xt*.5-.06;M(Dt,mt-.04,.042,.042,n.iron,0,ee,zt),M(Dt,mt-.04,.032,.032,n.iron,0,Ct,zt),M(Dt,mt-.04,.025,.025,n.iron,0,ee-.14,zt);const Gt=42;for(let wt=0;wt<Gt;wt++){const Zt=(wt/(Gt-1)-.5)*(mt-.12);M(Dt,.022,Wt,.022,n.iron,Zt,.12+Wt*.5,zt)}for(const wt of[-(mt*.5-.04),mt*.5-.04]){M(Dt,.04,.042,Xt-.08,n.iron,wt,ee,0),M(Dt,.032,.032,Xt-.08,n.iron,wt,Ct,0);for(let Zt=0;Zt<7;Zt++){const oe=(Zt/6-.5)*(Xt-.14);M(Dt,.022,Wt,.022,n.iron,wt,.12+Wt*.5,oe)}}I.add(Dt);const le=ft.placeOnFacade(.18,tt+1.58,.02);Ho(le,.94,1.66,0,p,!0),ar(le,-.22,-.82,.16,.52,p),I.add(le);const Ht=1.22,ut=1.82,Ut=ft.placeOnFacade(.46,tt,.02),Bt=new Mn;Bt.moveTo(-Ht*.5,0),Bt.lineTo(-Ht*.5,ut),Bt.absarc(0,ut,Ht*.5,Math.PI,0,!0),Bt.lineTo(Ht*.5,0),Bt.closePath();const G=new z(new zn(Bt,{depth:.06,bevelEnabled:!1,curveSegments:16}),n.c15PaleDoor);G.position.z=.01,Ut.add(G);const ct=new Mn;ct.moveTo(-Ht*.44,ut+.04),ct.absarc(0,ut+.04,Ht*.44,Math.PI,0,!0),ct.closePath();const Z=new z(new di(ct,14),n.darkGlass);Z.position.z=.075,Ut.add(Z),M(Ut,Ht+.3,.09,.24,n.lintelStone,0,.04,.1,!0),I.add(Ut);const st=ft.placeOnFacade(.56,tt+1.48,.04);M(st,.24,.32,.12,n.iron,0,0,.05,!0),M(st,.28,.18,.03,n.c15NumberPlaque,0,.42,.01),I.add(st);const et=ft.placeOnFacade(.72,tt+1.58,.02);Ho(et,1.04,1.72,0,p,!0),ar(et,.2,-.84,.16,.54,p),I.add(et);const _t=ft.placeOnFacade(.91,tt+2.22,.04);M(_t,.68,.34,.04,n.c15NamePlaque,0,0,.015),I.add(_t);const Et=[{s:.19,w:1.06,h:2.16,blind:.58},{s:.45,w:1.1,h:2.16,blind:.45},{s:.75,w:1.28,h:2.22,blind:.72}];for(const wt of Et){const Zt=ft.placeOnFacade(wt.s,lt+wt.h*.5,.02);Ho(Zt,wt.w,wt.h,wt.blind,p,!1),I.add(Zt)}const Yt=r.get(`${d.id}_e4`).decGroup,qt=Dn(U,H,V,O,e),fe=14.08,Jt=15.22,ae=Math.min(e(U[0],U[1]),e(H[0],H[1]))-.6,ye=qt.placeOnFacade(.5,(fe+ae)*.5,.065);M(ye,w+.12,fe-ae,.13,v,0,0,0,!1,!0),Yt.add(ye);const ne=qt.placeOnFacade(.5,(Jt+fe)*.5,.035);M(ne,w+.08,Jt-fe,.07,x,0,0,0,!1,!0),M(ne,w+.1,.06,.095,x,0,(Jt-fe)*.5+.02,.01),Yt.add(ne);for(const wt of[.25,.75]){const Zt=qt.placeOnFacade(wt,16.35,.02);Ho(Zt,.84,1.66,0,p,!1),Yt.add(Zt);const oe=qt.placeOnFacade(wt,18.72,.02);Ho(oe,1.04,2.02,.35,p,!1),M(oe,1.26,.15,.36,x,0,-1.06,.18,!0);const Ae=.96,Ge=-.98,Fe=.32;M(oe,1.2,.038,.038,n.iron,0,Ge+Ae,Fe),M(oe,1.2,.03,.03,n.iron,0,Ge+.08,Fe);for(let P=0;P<9;P++){const j=(P/8-.5)*1.1;if(M(oe,.022,Ae,.022,n.iron,j,Ge+Ae*.5,Fe),P%2===1&&P<8){const ot=new z(new Ci(.065,.011,6,10),n.iron);ot.position.set(j,Ge+Ae*.5,Fe),oe.add(ot)}}for(const P of[-.58,.58])M(oe,.03,.036,.32,n.iron,P,Ge+Ae,.16),M(oe,.028,.028,.32,n.iron,P,Ge+.08,.16);Yt.add(oe)}const ie=qt.placeOnFacade(.5,17.55,.02),pe=.66,Re=.88,kt=new Mn;kt.moveTo(-pe*.5,-Re*.5),kt.lineTo(-pe*.5,Re*.5),kt.absarc(0,Re*.5,pe*.5,Math.PI,0,!0),kt.lineTo(pe*.5,-Re*.5),kt.closePath();const Se=new z(new zn(kt,{depth:.06,bevelEnabled:!1,curveSegments:14}),n.darkGlass);Se.position.z=.02,ie.add(Se),M(ie,.86,.24,.3,x,0,-Re*.5-.14,.14,!0),M(ie,.92,.06,.34,x,0,-Re*.5-.04,.15,!0),Yt.add(ie);const xe=qt.placeOnFacade(.5,19.65,.02);Ho(xe,.66,.86,.25,p,!1),M(xe,.84,.22,.28,x,0,-.54,.13,!0),M(xe,.9,.06,.32,x,0,-.44,.14,!0),Yt.add(xe);const Pe=qt.placeOnFacade(.025,it-2.3,.04);l.push(jl(Pe,-1,.62,p)),Yt.add(Pe);const Xe=qt.placeOnFacade(.97,it-2.5,.04);l.push(jl(Xe,1,.58,p)),Yt.add(Xe);for(const wt of[u,c,f,g].filter(Boolean)){const Zt=wt.exterior;if(!Zt||Zt.length<3)continue;const oe=Zt.map(([j,ot])=>e(j,ot)),Ae=Math.min(...oe),Ge=Math.max(...oe),Fe=Ae-3.6,P=Ge+.4+Math.max(1,wt.floors)*2.8;P>h&&(h=P),si(s,t.id,wt);for(let j=0;j<Zt.length;j++){const ot=Zt[j],W=Zt[(j+1)%Zt.length],L=Math.hypot(W[0]-ot[0],W[1]-ot[1]);if(L<.05)continue;const Y=`${wt.id}_e${j}`,Q=(W[1]-ot[1])/L,at=-(W[0]-ot[0])/L,pt=(ot[0]+W[0])*.5,Ot=(ot[1]+W[1])*.5,Pt=e(pt,Ot),Lt=Rn(ot,W,Fe,P,3.5,!1),$t=new z(Lt,v);$t.castShadow=!0,$t.receiveShadow=!0,$t.userData={buildingId:t.id,wallKey:Y,isMainFacade:!1},i.add($t),o.push($t);const Te=Rn(ot,W,Pt-.15,P,3.5,!0),we=new z(Te,new Mt({visible:!1}));we.position.set(Q*.035,0,at*.035),we.visible=!1,we.userData={buildingId:t.id,wallKey:Y,isPhotoOverlay:!0},i.add(we);const Ce=new ge;if(Ce.userData={buildingId:t.id,wallKey:Y,isFacadeDetail:!0,isMainDetail:!1},wt===c&&L>=3.8){const Ee=(e(ot[0],ot[1])+e(W[0],W[1]))*.5;Lg(Ce,ot,W,Ee,P,wt.floors,p)}if(wt===g&&j===2){const Ee=Dn(ot,W,Q,at,e),se=Ee.groundAtS(.5),Ke=Ee.placeOnFacade(.5,se,.03);M(Ke,2.55,.24,.16,n.darkTimber,0,2.85,.05,!0),M(Ke,2.25,2.85,.09,n.belfryDark,0,1.35,.03),Ce.add(Ke)}i.add(Ce),r.set(Y,{wallKey:Y,label:gi(Q,at,L),mesh:$t,overlayMesh:we,decGroup:Ce,width:L,height:P-(Pt-.15),midX:pt,midZ:Ot,midGroundY:Pt,nx:Q,nz:at,hasPhoto:!1,photoDataUrl:null})}if(wt===c||wt===g){const j=wt===c?[Zt[3],Zt[4]]:[Zt[1],Zt[2]],ot=j[1][0]-j[0][0],W=j[1][1]-j[0][1],L=Math.hypot(ot,W)||1,Y=ot/L,Q=W/L,at=-Q,pt=Y;let Ot=1/0,Pt=-1/0,Lt=1/0,$t=-1/0;for(const[we,Ce]of Zt){const Ee=we*Y+Ce*Q,se=we*at+Ce*pt;Ee<Ot&&(Ot=Ee),Ee>Pt&&(Pt=Ee),se<Lt&&(Lt=se),se>$t&&($t=se)}const Te={cx:(Ot+Pt)*.5*Y+(Lt+$t)*.5*at,cz:(Ot+Pt)*.5*Q+(Lt+$t)*.5*pt,ux:Y,uz:Q,vx:at,vz:pt,lenU:Pt-Ot,lenV:$t-Lt};Ei(i,Te,P,.44,A,v,n,-1,!1)}else As(i,Zt,P,A,3.2)}return{walls:r,mainFacade:a,buildingMaxY:Math.max(h,it+3.4),lanternRefs:l,customFocus:{x:-36.5,z:11.5,lookX:-50.5,lookZ:22,pitch:.14},customStyleLabel:"Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)"}}const $0={"C-01":cg,"C-02":pg,"C-06":_g,"C-12":Sg,"C-13":Ag,"C-14":Ig,"C-15":Fg};function Ng(i){return!!(i&&$0[i.id])}function Og(i,t,e,n,o,s){return $0[t.id](i,t,e,n,o,s)}function zg(i){let t=0;for(let e=0;e<i.length;e++){const[n,o]=i[e],[s,r]=i[(e+1)%i.length];t+=n*r-s*o}return Math.abs(t)*.5}function ha(i,t,e){let n=!1;for(let o=0,s=e.length-1;o<e.length;s=o++){const[r,a]=e[o],[l,h]=e[s];a>t!=h>t&&i<(l-r)*(t-a)/(h-a||1e-12)+r&&(n=!n)}return n}function Ql(i,t,e,n,o,s){const r=o-e,a=s-n,l=r*r+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const h=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l));return Math.hypot(i-(e+h*r),t-(n+h*a))}function Bg(i){let t=-1,e=1,n=0;for(let g=0;g<i.length;g++){const[x,p]=i[g],[m,S]=i[(g+1)%i.length],y=m-x,v=S-p,A=Math.hypot(y,v);A>t&&(t=A,e=y/A,n=v/A)}const o=-n,s=e;let r=1/0,a=-1/0,l=1/0,h=-1/0;for(const[g,x]of i){const p=g*e+x*n,m=g*o+x*s;p<r&&(r=p),p>a&&(a=p),m<l&&(l=m),m>h&&(h=m)}const d=a-r,u=h-l,c=(r+a)*.5*e+(l+h)*.5*o,f=(r+a)*.5*n+(l+h)*.5*s;return u>d?{cx:c,cz:f,ux:o,uz:s,vx:-e,vz:-n,lenU:u,lenV:d,area:d*u}:{cx:c,cz:f,ux:e,uz:n,vx:o,vz:s,lenU:d,lenV:u,area:d*u}}function fa(i,t,e,n,o=3.5,s=!1){const[r,a]=i,[l,h]=t,d=Math.hypot(l-r,h-a),u=n-e,c=new un,f=new Float32Array([r,e,a,r,n,a,l,n,h,r,e,a,l,n,h,l,e,h]),g=s?1:d/o,x=s?1:u/o,p=s?new Float32Array([1,0,1,1,0,1,1,0,0,1,0,0]):new Float32Array([0,0,0,x,g,x,0,0,g,x,g,0]);return c.setAttribute("position",new Ye(f,3)),c.setAttribute("uv",new Ye(p,2)),c.computeVertexNormals(),c}function t0(i,t,e){let n="Norte";return Math.abs(i)>Math.abs(t)?n=i>0?"Este":"Oeste":n=t<0?"Norte":"Sur",`Cara ${n} · ${e.toFixed(1).replace(".",",")} m`}function Gg(i,t,e,n,o,s,r,a){const h=t.lenU*.5+.42,d=t.lenV*.5+.42,u=Math.min(3.4,Math.max(1.25,t.lenV*.5*n)),c=(rt,K,ht)=>[t.cx+rt*t.ux+K*t.vx,ht,t.cz+rt*t.uz+K*t.vz],f=c(-h,0,e+u),g=c(+h,0,e+u),x=c(-h,-d,e-.16),p=c(+h,-d,e-.16),m=c(-h,+d,e-.16),S=c(+h,+d,e-.16),y=Math.hypot(d,u+.16),v=h*2/3.2,A=y/2.6,T=new un,E=new Float32Array([...x,...p,...g,...x,...g,...f,...S,...m,...f,...S,...f,...g]),C=new Float32Array([0,0,v,0,v,A,0,0,v,A,0,A,0,0,v,0,v,A,0,0,v,A,0,A]);T.setAttribute("position",new Ye(E,3)),T.setAttribute("uv",new Ye(C,2)),T.computeVertexNormals();const w=new z(T,o);w.material.side=yn,w.castShadow=!0,w.receiveShadow=!0,i.add(w);const _=new Qt(.11,.11,h*2+.12,6);_.rotateZ(Math.PI/2);const b=new z(_,r.darkTimber);b.position.set(t.cx,e+u+.04,t.cz),b.rotation.y=Math.atan2(-t.uz,t.ux),i.add(b);const D=t.lenU*.5-.02,F=t.lenV*.5,U=c(-D,-F,e),H=c(-D,+F,e),V=c(-D,0,e+u),O=c(+D,+F,e),B=c(+D,-F,e),X=c(+D,0,e+u),tt=new un,it=new Float32Array([...H,...U,...V,...B,...O,...X]),lt=new Float32Array([0,0,F*2/3.5,0,F/3.5,u/3.5,0,0,F*2/3.5,0,F/3.5,u/3.5]);tt.setAttribute("position",new Ye(it,3)),tt.setAttribute("uv",new Ye(lt,2)),tt.computeVertexNormals();const J=s.clone();J.side=yn;const k=new z(tt,J);if(k.castShadow=!0,k.receiveShadow=!0,i.add(k),a){const rt=c(t.lenU*.22,t.lenV*.16,e+u*.65),K=new ge;K.position.set(rt[0],rt[1],rt[2]);const ht=new z(new Qt(.42,.48,2.25,10),r.lintelStone);ht.position.y=.9,ht.castShadow=!0,K.add(ht);const vt=new z(new Pn(.62,.72,10),o);vt.position.y=2.3,vt.castShadow=!0,K.add(vt);const It=new z(new Vn(.11,7,7),r.lintelStone);It.position.y=2.7,K.add(It),i.add(K)}}function Hg(i,t,e,n,o,s){const r=new Mn;t.forEach(([f,g],x)=>{x===0?r.moveTo(f,-g):r.lineTo(f,-g)}),r.closePath();for(const f of e){const g=new vr;f.forEach(([x,p],m)=>{m===0?g.moveTo(x,-p):g.lineTo(x,-p)}),g.closePath(),r.holes.push(g)}const a=new zn(r,{depth:.36,bevelEnabled:!0,bevelThickness:.14,bevelSize:.28,bevelSegments:2});a.rotateX(-Math.PI/2);const l=a.attributes.position,h=a.attributes.uv;for(let f=0;f<l.count;f++)h.setXY(f,l.getX(f)/3.4,l.getZ(f)/3.4);h.needsUpdate=!0;const d=new z(a,o);d.position.y=n-.04,d.castShadow=!0,d.receiveShadow=!0,i.add(d);const u=new zn(r,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.18,bevelSegments:1});u.rotateX(-Math.PI/2);const c=new z(u,s.darkTimber);c.position.y=n-.14,i.add(c)}function kg(i,t,e,n,o,s,r,a,l,h){const[d,u]=t,[c,f]=e,g=c-d,x=f-u,p=Math.hypot(g,x);if(p<3.4)return;const m=x/p,S=-g/p,y=Math.atan2(m,S),v=(E,C,w=.05)=>{const _=d+g*E+m*w,b=u+x*E+S*w,D=new ge;return D.position.set(_,C,b),D.rotation.y=y,D};if(r){const E=v(.5,n,.04),C=h?1.85:1.15,w=h?2.75:2.15,_=C+.44,b=new z(new _e(_,w+.18,.24),a.lintelStone);b.position.set(0,(w+.18)*.5-.15,.04),E.add(b);const D=new z(new Qt(_*.5,_*.5,.24,14,1,!1,0,Math.PI),a.lintelStone);D.rotation.z=Math.PI/2,D.rotation.x=Math.PI/2,D.position.set(0,w-.02,.04),E.add(D);const F=new z(new _e(C,w-.05,.08),a.oakDoor);F.position.set(0,(w-.05)*.5-.15,.15),E.add(F);const U=new z(new Qt(C*.5,C*.5,.08,12,1,!1,0,Math.PI),a.oakDoor);U.rotation.z=Math.PI/2,U.rotation.x=Math.PI/2,U.position.set(0,w-.16,.15),E.add(U),i.add(E)}if(h||s<1)return;const A=Math.max(1,Math.min(4,Math.floor((p-1.4)/3.4))),T=Math.min(s,4);for(let E=1;E<T;E++){const C=n+E*2.85+.55;if(!(C+.85>o))for(let w=0;w<A;w++){const _=(w+1)/(A+1),b=v(_,C,.04),D=.82,F=1.18,U=new z(new _e(D+.24,.12,.24),a.lintelStone);U.position.set(0,-F*.5-.04,.08),b.add(U);const H=new z(new _e(D+.28,.16,.2),a.lintelStone);H.position.set(0,F*.5+.06,.05),b.add(H);const V=new z(new _e(D,F,.06),a.darkGlass);V.position.set(0,0,.03),b.add(V);const O=new z(new _e(.05,F,.09),a.darkTimber);O.position.set(0,0,.05),b.add(O);const B=new z(new _e(D,.05,.09),a.darkTimber);B.position.set(0,.12,.05),b.add(B);const X=.32,tt=new z(new _e(X,F-.04,.05),l);tt.position.set(-D*.5-X*.5-.02,0,.07),b.add(tt);const it=new z(new _e(X,F-.04,.05),l);if(it.position.set(D*.5+X*.5+.02,0,.07),b.add(it),r&&E===1&&w===Math.floor(A/2)){const lt=new z(new _e(1.7,.1,.65),a.lintelStone);lt.position.set(0,-F*.5-.08,.32),b.add(lt);const J=new z(new _e(1.7,.05,.05),a.iron);J.position.set(0,-F*.5+.78,.6),b.add(J);for(let K=-3;K<=3;K++){const ht=new z(new _e(.035,.86,.035),a.iron);ht.position.set(K*.25,-F*.5+.35,.6),b.add(ht)}const k=new z(new _e(.04,.05,.6),a.iron);k.position.set(-.83,-F*.5+.78,.32),b.add(k);const rt=k.clone();rt.position.x=.83,b.add(rt)}i.add(b)}}}function Vg(i,t,e,n){const r=t.cx-t.ux*(t.lenU*.42),a=t.cz-t.uz*(t.lenU*.42),l=new ge;l.position.set(r,e-2,a),l.rotation.y=Math.atan2(-t.uz,t.ux);const h=n.churchStone.map.clone(),d=n.churchStone.bumpMap.clone();h.repeat.set(1.3,4),d.repeat.set(1.3,4),h.needsUpdate=!0,d.needsUpdate=!0;const u=new Mt({map:h,bumpMap:d,bumpScale:.09,roughness:.9}),c=new z(new _e(4.3,13.8+2,4.3),u);c.position.y=(13.8+2)*.5,c.castShadow=!0,c.receiveShadow=!0,l.add(c);const f=new z(new _e(4.3+.32,.28,4.3+.32),n.lintelStone);f.position.y=13.8-1.15,l.add(f);const g=13.8+.25;for(let y=0;y<4;y++){const v=new ge;v.rotation.y=y*Math.PI/2;for(const A of[-.82,.82]){const T=new z(new _e(.92,1.55,.14),n.belfryDark);T.position.set(A,g,4.3*.5+.02),v.add(T);const E=new z(new Qt(.46,.46,.14,10,1,!1,0,Math.PI),n.belfryDark);E.rotation.z=Math.PI/2,E.rotation.x=Math.PI/2,E.position.set(A,g+.77,4.3*.5+.02),v.add(E)}l.add(v)}const x=xi(n.roofs[0],2,2),p=new z(new Pn(4.3*.79,4.4,4),x);p.rotation.y=Math.PI/4,p.position.y=13.8+2+2.2-.12,p.castShadow=!0,l.add(p);const m=new z(new _e(.11,1.65,.11),n.iron);m.position.y=13.8+2+4.4+.45,l.add(m);const S=new z(new _e(.95,.11,.11),n.iron);S.position.y=13.8+2+4.4+.8,l.add(S),i.add(l)}function Wg(i,t,e,n){const o=new ge;o.name="village_buildings",i.add(o);const s=new Map,r=[],a=[],l=[],h=[];for(const d of t.buildings){const u=new ge;u.name=`building_${d.id}`,u.userData={buildingId:d.id};let c=null,f=new Map,g=-1/0,x=null,p=null;if(Ng(d)){const T=Og(u,d,e,n,r,a);f=T.walls,c=T.mainFacade,g=T.buildingMaxY,x=T.customStyleLabel,p=T.customFocus||null,T.lanternRef&&h.push(T.lanternRef),T.lanternRefs&&h.push(...T.lanternRefs),T.walkSurfaces&&l.push(...T.walkSurfaces)}else{const T=d.isChurch?n.churchStone:n.stones[d.stoneVariant%n.stones.length],E=n.roofs[d.roofVariant%n.roofs.length],C=n.shutterColors[d.stoneVariant%n.shutterColors.length],w=[...d.parts].sort((_,b)=>{if(d.isChurch)return b.area-_.area;const D=_.floors*100+_.area;return b.floors*100+b.area-D})[0];for(const _ of d.parts){const b=_.exterior;if(!b||b.length<3)continue;const D=b.map(([it,lt])=>e(it,lt)),F=Math.min(...D),U=Math.max(...D),H=D.reduce((it,lt)=>it+lt,0)/D.length,V=F-3.6;let O,B=!0;if(d.isChurch)O=H+6.8;else if(_.floors===0)O=U+1.35,B=!1;else if(d.condition==="declined")O=H+Math.max(2.1,_.floors*2.05),B=!1;else{const it=d.use==="2_agriculture"||d.use==="3_industrial"?2.65:2.95;O=U+.4+_.floors*it}O>g&&(g=O),a.push({buildingId:d.id,exterior:b,holes:_.holes||[],minX:Math.min(...b.map(it=>it[0])),maxX:Math.max(...b.map(it=>it[0])),minZ:Math.min(...b.map(it=>it[1])),maxZ:Math.max(...b.map(it=>it[1]))});let X=-1;if(_===w&&_.floors>=1&&d.condition!=="declined"){if(d.entrance){let it=1/0;for(let lt=0;lt<b.length;lt++){const J=b[lt],k=b[(lt+1)%b.length];if(Math.hypot(k[0]-J[0],k[1]-J[1])<2.2)continue;const K=Ql(d.entrance[0],d.entrance[1],J[0],J[1],k[0],k[1]);K<it&&(it=K,X=lt)}}if(X===-1){let it=-1;for(let lt=0;lt<b.length;lt++){const J=b[lt],k=b[(lt+1)%b.length],rt=Math.hypot(k[0]-J[0],k[1]-J[1]);rt>it&&(it=rt,X=lt)}}}const tt=new Mt({map:T.map,bumpMap:T.bumpMap,bumpScale:.08,roughness:.92,metalness:.02});for(let it=0;it<b.length;it++){const lt=b[it],J=b[(it+1)%b.length],k=Math.hypot(J[0]-lt[0],J[1]-lt[1]);if(k<.05)continue;const rt=it===X,K=`${_.id}_e${it}`,ht=(J[1]-lt[1])/k,vt=-(J[0]-lt[0])/k,It=(lt[0]+J[0])*.5,bt=(lt[1]+J[1])*.5,Rt=e(It,bt),xt=fa(lt,J,V,O,3.5,!1),$=new z(xt,tt);$.castShadow=!0,$.receiveShadow=!0,$.userData={buildingId:d.id,wallKey:K,isMainFacade:rt},u.add($),r.push($);const I=fa(lt,J,Rt-.15,O,3.5,!0),ft=new z(I,new Mt({visible:!1}));ft.position.set(ht*.035,0,vt*.035),ft.visible=!1,ft.userData={buildingId:d.id,wallKey:K,isPhotoOverlay:!0},u.add(ft);const dt=new ge;if(dt.userData={buildingId:d.id,wallKey:K,isFacadeDetail:!0,isMainDetail:rt},_.floors>=1&&d.condition!=="declined"&&k>=3.4){const At=(e(lt[0],lt[1])+e(J[0],J[1]))*.5;kg(dt,lt,J,At,O,_.floors,rt,n,C,d.isChurch)}u.add(dt);const St={wallKey:K,label:rt?`Fachada principal · ${t0(ht,vt,k)}`:t0(ht,vt,k),mesh:$,overlayMesh:ft,decGroup:dt,width:k,height:O-(Rt-.15),midX:It,midZ:bt,midGroundY:Rt,nx:ht,nz:vt,hasPhoto:!1,photoDataUrl:null};f.set(K,St),rt&&(c=St)}for(const it of _.holes||[])for(let lt=0;lt<it.length;lt++){const J=it[lt],k=it[(lt+1)%it.length];if(Math.hypot(k[0]-J[0],k[1]-J[1])<.05)continue;const rt=fa(J,k,V,O,3.5,!1),K=new z(rt,tt);K.castShadow=!0,K.receiveShadow=!0,K.userData={buildingId:d.id},u.add(K),r.push(K)}if(B){const it=Bg(b),lt=zg(b),J=it.area>0?lt/it.area:0,k=xi(E,1,1);if((!_.holes||_.holes.length===0)&&J>.72){const rt=d.isChurch?.62:.44,K=!d.isChurch&&_===w&&d.use==="1_residential";Gg(u,it,O,rt,k,tt,n,K)}else Hg(u,b,_.holes||[],O,k,n);d.isChurch&&_===w&&Vg(u,it,H,n)}else{const it=new Mn;b.forEach(([k,rt],K)=>{K===0?it.moveTo(k,-rt):it.lineTo(k,-rt)}),it.closePath();const lt=new di(it);lt.rotateX(-Math.PI/2);const J=new z(lt,n.lintelStone);J.position.y=O+.02,J.receiveShadow=!0,u.add(J)}}}const m=new oo().setFromObject(u),S=new q,y=new q;m.getSize(S),m.getCenter(y);const v=new Cu(new _e(S.x+.65,S.y+.65,S.z+.65)),A=new pu(v,n.highlightLineMat);A.position.copy(y),A.visible=!1,i.add(A),o.add(u),s.set(d.id,{data:d,group:u,highlightMesh:A,walls:f,mainFacade:c,customStyleLabel:x,customFocus:p,centerX:y.x,centerZ:y.z,topY:g})}return{buildingsGroup:o,buildingsMap:s,clickableMeshes:r,collisionPolys:a,getSurfaceElevation(d,u,c=null){const f=e(d,u);if(c===null||l.length===0)return f;let g=f;for(const x of l){if(d<x.minX||d>x.maxX||u<x.minZ||u>x.maxZ||!ha(d,u,x.ring))continue;const p=x.heightAt(d,u);p<=c+.78&&p>g&&(g=p)}return g},setLanternGlow(d){for(const u of h)u.glassMat.emissiveIntensity=.18+d*2.4,u.light.intensity=d*12},isBlocked(d,u,c=.65){for(const f of a)if(!(d<f.minX-c||d>f.maxX+c||u<f.minZ-c||u>f.maxZ+c)){if(ha(d,u,f.exterior)){let g=!1;for(const x of f.holes)if(ha(d,u,x)){g=!0;break}if(!g)return!0}for(let g=0;g<f.exterior.length;g++){const x=f.exterior[g],p=f.exterior[(g+1)%f.exterior.length];if(Ql(d,u,x[0],x[1],p[0],p[1])<c)return!0}}return!1}}}function e0(i){let t=0;for(const r of i){const a=r.index?r.toNonIndexed():r;t+=a.attributes.position.count}const e=new Float32Array(t*3),n=new Float32Array(t*3);let o=0;for(const r of i){const a=r.index?r.toNonIndexed():r;a.attributes.normal||a.computeVertexNormals();const l=a.attributes.position.array,h=a.attributes.normal.array;e.set(l,o),n.set(h,o),o+=l.length}const s=new un;return s.setAttribute("position",new Ye(e,3)),s.setAttribute("normal",new Ye(n,3)),s}function Xg(i,t,e,n){const o=new ge;o.name="vegetation_and_props",i.add(o);const s=(t.trees||[]).filter(p=>Math.hypot(p.x-71.5,p.z-3.5)>=10.5),r=s.filter(p=>p.t===0),a=s.filter(p=>p.t!==0);if(r.length>0){const p=new Qt(.16,.34,4.2,6);p.translate(0,2.1,0);const m=new Mt({color:6045228,roughness:.95}),S=new Pn(2.3,3.6,7);S.translate(0,4.2,0);const y=new Pn(1.85,3.3,7);y.translate(0,6.2,0);const v=new Pn(1.25,2.8,7);v.translate(0,8,0);const A=e0([S,y,v]),T=new Mt({color:3099442,roughness:.9,flatShading:!0}),E=new Vo(p,m,r.length),C=new Vo(A,T,r.length);E.castShadow=!1,C.castShadow=!0,C.receiveShadow=!0;const w=new Bn,_=new rn;r.forEach((b,D)=>{const F=e(b.x,b.z)-.35;w.position.set(b.x,F,b.z),w.rotation.set(0,b.r||0,0),w.scale.set(b.s*.95,b.s*1.12,b.s*.95),w.updateMatrix(),E.setMatrixAt(D,w.matrix),C.setMatrixAt(D,w.matrix);const U=.85+D*37%100/300;_.setRGB(.18*U,.3*U,.19*U),C.setColorAt(D,_)}),E.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),o.add(E),o.add(C)}if(a.length>0){const p=new Qt(.18,.32,3,6);p.translate(0,1.5,0);const m=new Mt({color:5193262,roughness:.96}),S=new eo(2.2,0);S.translate(0,4.2,0);const y=new eo(1.55,0);y.translate(1.1,3.8,.4);const v=new eo(1.45,0);v.translate(-1,3.7,-.5);const A=e0([S,y,v]),T=new Mt({color:16777215,roughness:.92,flatShading:!0}),E=new Vo(p,m,a.length),C=new Vo(A,T,a.length);C.castShadow=!0,C.receiveShadow=!0;const w=new Bn,_=new rn;a.forEach((b,D)=>{const F=e(b.x,b.z)-.35;w.position.set(b.x,F,b.z),w.rotation.set(0,b.r||0,0),w.scale.set(b.s*.92,b.s*.88,b.s*.92),w.updateMatrix(),E.setMatrixAt(D,w.matrix),C.setMatrixAt(D,w.matrix);const U=D*53%100/100;_.setRGB(.27+U*.14,.38+U*.1,.18+U*.04),C.setColorAt(D,_)}),E.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),o.add(E),o.add(C)}const l=new Mt({color:2369064,roughness:.55,metalness:.7}),h=new Mt({color:16770224,emissive:16757575,emissiveIntensity:.15,roughness:.3}),d=[],u=[[-25,22],[-12,12],[2,2],[12,-14],[20,-34],[18,-56],[8,-76],[-16,40]],c=[];for(const[p,m]of u){let S=p,y=m;if(n(S,y,1.3)){let _=!1;for(let b=2;b<=12&&!_;b+=2)for(let D=0;D<8;D++){const F=D/8*Math.PI*2,U=p+Math.cos(F)*b,H=m+Math.sin(F)*b;if(!n(U,H,1.3)){S=U,y=H,_=!0;break}}if(!_)continue}const v=e(S,y),A=new ge;A.position.set(S,v,y);const T=new z(new Qt(.055,.085,3.6,8),l);T.position.y=1.8,T.castShadow=!0,A.add(T);const E=new z(new _e(.55,.06,.06),l);E.position.set(.25,3.55,0),A.add(E);const C=new z(new Pn(.24,.18,4),l);C.rotation.y=Math.PI/4,C.position.set(.48,3.5,0),A.add(C);const w=new z(new _e(.22,.28,.22),h);if(w.position.set(.48,3.28,0),A.add(w),c.length<4){const _=new Ri(16758880,0,22,1.6);_.position.set(.48,3.25,0),A.add(_),d.push(_)}o.add(A),c.push([S,y])}const f=t.spawn,g=[[3,-4.5],[-3.2,-4],[3.8,3],[-3.8,3]];let x=null;for(const[p,m]of g){const S=f.x+p,y=f.z+m;if(!n(S,y,1.2)){x=[S,y];break}}if(x){const[p,m]=x,S=e(p,m),y=new ge;y.position.set(p,S,m),y.rotation.y=f.yaw+Math.PI*.12;const v=new Mt({color:4928804,roughness:.9}),A=new z(new Qt(.06,.075,2,8),v);A.position.y=1,A.castShadow=!0,y.add(A);const T=document.createElement("canvas");T.width=512,T.height=192;const E=T.getContext("2d");E.fillStyle="#3d2c1e",E.fillRect(0,0,T.width,T.height),E.strokeStyle="#c8a97a",E.lineWidth=8,E.strokeRect(12,12,T.width-24,T.height-24),E.fillStyle="#f5ebd6",E.font="bold 46px Georgia, serif",E.textAlign="center",E.fillText("LIGÜERRE DE ARA",256,88),E.fillStyle="#d9b578",E.font="600 26px system-ui, sans-serif",E.fillText("FISCAL · SOBRARBE · 723 m",256,138);const C=new de(T);C.colorSpace=dn;const w=new Mt({map:C,roughness:.78}),_=new z(new _e(1.55,.58,.08),v);_.position.y=1.75,_.castShadow=!0,y.add(_);const b=new z(new qn(1.5,.54),w);b.position.set(0,1.75,.045),y.add(b);const D=new z(new qn(1.5,.54),w);D.position.set(0,1.75,-.045),D.rotation.y=Math.PI,y.add(D),o.add(y)}return{setLanternGlow(p){h.emissiveIntensity=.15+p*2.2;for(const m of d)m.intensity=p*14}}}const ko=1.68,pa=1.5,ma=4.4,n0=2.2,Yg=9.5,ga=-.2,i0=.42,o0=18,s0=.65,$g=.85,qg=6.95,r0=21,Zg=.12;function Jg(i,t,e,n,o,s,r={}){const a=r.character||null,l=r.onModeChange||null,h=o.x,d=o.z,u=e(h,d),c={mode:"third",lastWalkMode:"third",pos:new q(h,u+ko,d),currentGroundY:u,groundPos:{x:h,z:d},footY:u,velY:0,isGrounded:!0,jumpOffset:0,jumpBuffer:0,landImpact:0,yaw:o.yaw||0,charYaw:o.yaw||0,pitch:ga,cameraDist:ma,currentCamDist:ma,camPos:new q,bobPhase:0,pointerLocked:!1,dragging:!1,dragMoved:0,lastX:0,lastY:0,keys:new Set,transition:null};i.rotation.order="YXZ";const f=new q(0,1,0),g={pos:new q,safeDist:ma};function x(J,k=c.mode){return k==="third"?Math.max(-1.15,Math.min(.55,J)):Math.max(-1.42,Math.min(1.42,J))}function p(J){return J==="walk"?c.lastWalkMode||"third":J==="third"||J==="first"||J==="drone"?J:c.lastWalkMode||"third"}function m(J,k){let rt=(k-J+Math.PI)%(Math.PI*2)-Math.PI;return rt<-Math.PI&&(rt+=Math.PI*2),rt}function S(J,k,rt,K=null){const vt=e(J-.35,k,K),It=e(J+.35,k,K),bt=e(J,k-.35,K),Rt=e(J,k+.35,K);return rt.set(vt-It,2*.35,bt-Rt).normalize()}function y(J,k){const rt=Math.cos(k);return{x:-Math.sin(J)*rt,y:Math.sin(k),z:-Math.cos(J)*rt}}function v(J,k,rt,K,ht,vt){const It=y(K,ht);let bt=0;for(let Rt=1;Rt<=o0;Rt++){const xt=.08+.92*Rt/o0,$=vt*xt,I=J-It.x*$,ft=k-It.y*$,dt=rt-It.z*$;if(n(I,dt,i0)||ft<e(I,dt,null)+i0)return Math.max(s0,bt||s0);bt=$}return vt}function A(J,k,rt,K,ht,vt,It=null){const Rt=e(J,k,It)+pa,xt=v(J,Rt,k,rt,K,ht),$=y(rt,K),I=J-$.x*xt,ft=k-$.z*xt,dt=Math.max(Rt-$.y*xt,e(I,ft,null)+.35);return vt.pos.set(I,dt,ft),vt.safeDist=xt,vt}function T(J,k,rt=.85){let K=Math.max(-460,Math.min(460,J)),ht=Math.max(-460,Math.min(460,k));if(!n(K,ht,rt))return{x:K,z:ht};for(let vt=2;vt<=24;vt+=2)for(let It=0;It<12;It++){const bt=It/12*Math.PI*2,Rt=Math.max(-460,Math.min(460,K+Math.cos(bt)*vt)),xt=Math.max(-460,Math.min(460,ht+Math.sin(bt)*vt));if(!n(Rt,xt,rt))return{x:Rt,z:xt}}return{x:o.x,z:o.z}}function E(){const J=document.getElementById("crosshair");J&&J.classList.toggle("hidden",!(c.pointerLocked&&c.mode==="first"))}function C(J){c.footY=J,c.velY=0,c.isGrounded=!0,c.jumpOffset=0,c.jumpBuffer=0,c.landImpact=0}function w(){(c.mode==="third"||c.mode==="first")&&(c.jumpBuffer=Zg)}function _(J,k,rt){if(!a)return;const K=c.mode==="drone",ht=K?c.groundPos.x:c.pos.x,vt=K?c.groundPos.z:c.pos.z,It=K?null:c.currentGroundY,bt=K?e(ht,vt,null):c.currentGroundY;S(ht,vt,f,It),a.setPose(ht,bt,vt,c.charYaw,f),a.update(J,{speed:k,maxWalkSpeed:5.6,isSprinting:rt,jumpOffset:K?0:c.jumpOffset,jumpVel:K?0:c.velY,isGrounded:K?!0:c.isGrounded,landImpact:K?0:c.landImpact});const Rt=c.mode==="first"||c.mode==="third"&&c.currentCamDist<$g;a.setVisible(!Rt)}function b(J){const k=p(J);if(c.mode===k)return;const rt=c.mode;if(c.mode=k,(k==="third"||k==="first")&&(c.lastWalkMode=k),c.transition=null,E(),k==="drone"){const K=rt==="drone"?c.groundPos.x:c.pos.x,ht=rt==="drone"?c.groundPos.z:c.pos.z;c.groundPos.x=K,c.groundPos.z=ht,C(e(K,ht,null));const vt=new q(K-45,Math.max(e(K,ht,null)+58,75),ht+65),It=0,bt=-10,Rt=It-vt.x,xt=bt-vt.z,$=Math.atan2(-Rt,-xt),I=Math.hypot(Rt,xt),ft=e(It,bt,null)-vt.y,dt=x(Math.atan2(ft,I),"drone");c.transition={kind:"drone",fromPos:i.position.clone(),toPos:vt,fromYaw:c.yaw,toYaw:$,fromPitch:c.pitch,toPitch:dt,t:0,dur:.9};return}if(rt==="drone"){const K=Math.max(-440,Math.min(440,c.pos.x)),ht=Math.max(-440,Math.min(440,c.pos.z)),vt=T(K,ht,.9),It=e(vt.x,vt.z,null);c.currentGroundY=It;const bt=k==="third"?ga:-.02;c.groundPos.x=vt.x,c.groundPos.z=vt.z,C(It),c.charYaw=c.yaw;const Rt=new q(vt.x,It+ko,vt.z),xt=k==="third"?A(vt.x,vt.z,c.yaw,bt,c.cameraDist,g,It).pos.clone():Rt.clone();c.pos.copy(Rt),c.currentCamDist=k==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:xt,fromYaw:c.yaw,toYaw:c.yaw,fromPitch:c.pitch,toPitch:bt,t:0,dur:.75};return}if(k==="third"){c.charYaw=c.yaw;const K=c.pitch>-.08&&c.pitch<.14?ga:x(c.pitch,"third");Math.abs(K-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:K,t:0,dur:.3})}else{const K=Math.max(-.5,x(c.pitch,"first"));Math.abs(K-c.pitch)>.01&&(c.transition={kind:"pitch",fromPitch:c.pitch,toPitch:K,t:0,dur:.25})}}function D(J,k,rt=null,K=null,ht=!1){const vt=c.mode;ht&&c.mode==="drone"&&(c.mode=c.lastWalkMode||"third",E(),l&&l(c.mode,!1));const It=Math.max(-460,Math.min(460,J)),bt=Math.max(-460,Math.min(460,k)),Rt=c.mode==="drone"?{x:It,z:bt}:T(It,bt,.85),xt=e(Rt.x,Rt.z,null);c.mode!=="drone"&&(c.currentGroundY=xt);const $=rt!==null?rt:c.yaw;let I=c.pitch;if(K!==null&&(I=c.mode==="third"?Math.max(-.65,Math.min(.25,K-.14)):K),I=x(I,c.mode),c.mode==="drone"){const St=Math.max(xt+28,c.pos.y);c.transition={kind:"drone",fromPos:i.position.clone(),toPos:new q(Rt.x,St,Rt.z),fromYaw:c.yaw,toYaw:$,fromPitch:c.pitch,toPitch:I,t:0,dur:.6};return}c.groundPos.x=Rt.x,c.groundPos.z=Rt.z,C(xt);const ft=c.charYaw;rt!==null&&vt==="drone"&&(c.charYaw=$);const dt=new q(Rt.x,xt+ko,Rt.z);if(vt==="drone"){const St=c.mode==="third"?A(Rt.x,Rt.z,$,I,c.cameraDist,g,xt).pos.clone():dt.clone();c.pos.copy(dt),c.currentCamDist=c.mode==="third"?g.safeDist:0,c.transition={kind:"cam-to-ground",fromPos:i.position.clone(),toPos:St,fromYaw:c.yaw,toYaw:$,fromPitch:c.pitch,toPitch:I,t:0,dur:.65};return}c.transition={kind:"player",fromPos:c.pos.clone(),toPos:dt,fromYaw:c.yaw,toYaw:$,fromCharYaw:ft,toCharYaw:$,fromPitch:c.pitch,toPitch:I,t:0,dur:.6}}function F(){if(t.requestPointerLock)try{t.requestPointerLock()}catch{}}const U=J=>{if(J.target&&(J.target.tagName==="INPUT"||J.target.tagName==="TEXTAREA"))return;if(J.code==="Space"){J.preventDefault(),J.target&&J.target.tagName==="BUTTON"&&J.target.blur(),J.repeat||w(),c.keys.add(J.code);return}if((J.code==="KeyV"||!J.ctrlKey&&!J.metaKey&&!J.altKey&&J.key&&J.key.toLowerCase()==="v")&&!J.repeat){c.mode==="drone"?b("third"):b(c.mode==="third"?"first":"third"),l&&l(c.mode,!0);return}["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(J.code)&&J.preventDefault(),c.keys.add(J.code)},H=J=>c.keys.delete(J.code);window.addEventListener("keydown",U),window.addEventListener("keyup",H),window.addEventListener("blur",()=>{c.keys.clear(),c.jumpBuffer=0});const V=()=>{c.pointerLocked=document.pointerLockElement===t,document.body.classList.toggle("pointer-locked",c.pointerLocked),E()};document.addEventListener("pointerlockchange",V);const O=J=>{J.button!==0&&J.pointerType==="mouse"||(c.dragging=!0,c.dragMoved=0,c.lastX=J.clientX,c.lastY=J.clientY)},B=J=>{if(c.pointerLocked){c.yaw-=J.movementX*.0024,c.pitch=x(c.pitch-J.movementY*.0024),c.transition=null;return}if(!c.dragging)return;const k=J.clientX-c.lastX,rt=J.clientY-c.lastY;c.lastX=J.clientX,c.lastY=J.clientY,c.dragMoved+=Math.hypot(k,rt),c.dragMoved>3&&(c.yaw-=k*.0042,c.pitch=x(c.pitch-rt*.0042),c.transition=null)},X=J=>{const k=c.dragging&&c.dragMoved<6;c.dragging=!1,k&&s&&s(J.clientX,J.clientY)};t.addEventListener("pointerdown",O),window.addEventListener("pointermove",B),window.addEventListener("pointerup",X),t.addEventListener("dblclick",()=>F());const tt=J=>{if(c.mode==="third"){J.preventDefault(),c.cameraDist=Math.max(n0,Math.min(Yg,c.cameraDist+Math.sign(J.deltaY)*.55));return}if(c.mode!=="drone")return;J.preventDefault();const k=new q(-Math.sin(c.yaw),0,-Math.cos(c.yaw)),rt=-Math.sign(J.deltaY)*10;c.pos.addScaledVector(k,rt*.6),c.pos.y=Math.max(e(c.pos.x,c.pos.z,null)+4,Math.min(900,c.pos.y+Math.sign(J.deltaY)*4))};t.addEventListener("wheel",tt,{passive:!1});function it(J){const k=Math.max(0,Math.min(.05,J)),rt=c.pos.x,K=c.pos.z;let ht=null;if(c.transition){c.transition.t+=k;const At=Math.min(1,c.transition.t/c.transition.dur),Nt=1-Math.pow(1-At,3);c.transition.kind==="pitch"?c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Nt:c.transition.kind==="cam-to-ground"?(ht=c.camPos.lerpVectors(c.transition.fromPos,c.transition.toPos,Nt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*Nt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Nt):(c.pos.lerpVectors(c.transition.fromPos,c.transition.toPos,Nt),c.yaw=c.transition.fromYaw+m(c.transition.fromYaw,c.transition.toYaw)*Nt,c.pitch=c.transition.fromPitch+(c.transition.toPitch-c.transition.fromPitch)*Nt,c.transition.kind==="player"&&c.transition.fromCharYaw!==void 0&&(c.charYaw=c.transition.fromCharYaw+m(c.transition.fromCharYaw,c.transition.toCharYaw)*Nt)),At>=1&&(c.transition=null)}const vt=(c.keys.has("KeyW")||c.keys.has("ArrowUp")?1:0)-(c.keys.has("KeyS")||c.keys.has("ArrowDown")?1:0),It=(c.keys.has("KeyD")||c.keys.has("ArrowRight")?1:0)-(c.keys.has("KeyA")||c.keys.has("ArrowLeft")?1:0),bt=c.keys.has("ShiftLeft")||c.keys.has("ShiftRight"),Rt=-Math.sin(c.yaw),xt=-Math.cos(c.yaw),$=Math.cos(c.yaw),I=-Math.sin(c.yaw),ft=c.mode==="third"||c.mode==="first",dt=vt!==0||It!==0;if(dt){c.transition=null,ht=null;const At=Math.hypot(vt,It)||1,Nt=(Rt*vt+$*It)/At,Ft=(xt*vt+I*It)/At,N=ft?bt?12.5:5.6:bt?95:38,R=Nt*N*k,nt=Ft*N*k;if(ft){const gt=Math.max(-465,Math.min(465,c.pos.x+R)),yt=Math.max(-465,Math.min(465,c.pos.z+nt));if(n(gt,yt,.7)?n(gt,c.pos.z,.7)?n(c.pos.x,yt,.7)||(c.pos.z=yt):c.pos.x=gt:(c.pos.x=gt,c.pos.z=yt),c.groundPos.x=c.pos.x,c.groundPos.z=c.pos.z,c.isGrounded&&(c.bobPhase+=k*(bt?12:7.5)),c.mode==="third"){const mt=Math.atan2(-Nt,-Ft),Xt=1-Math.exp(-12*k);c.charYaw+=m(c.charYaw,mt)*Xt}else c.charYaw=c.yaw}else c.pos.x=Math.max(-3200,Math.min(3200,c.pos.x+R)),c.pos.z=Math.max(-3200,Math.min(3200,c.pos.z+nt))}let St=0;if(ft){const At=Math.max(c.currentGroundY,c.footY),Nt=e(c.pos.x,c.pos.z,At);if(c.currentGroundY=Nt,c.landImpact=Math.max(0,c.landImpact-k*5.2),c.transition&&c.transition.kind!=="pitch"&&(c.jumpBuffer>0?(c.transition=null,ht=null):C(Nt)),(!c.transition||c.transition.kind==="pitch")&&(c.isGrounded&&(c.footY=Nt,c.velY=0,c.jumpBuffer>0&&(c.isGrounded=!1,c.velY=qg,c.jumpBuffer=0,c.landImpact=0)),!c.isGrounded&&(c.footY+=c.velY*k-.5*r0*k*k,c.velY-=r0*k,c.footY<Nt&&c.velY>0&&(c.footY=Nt),c.footY<=Nt&&c.velY<=0))){const R=-c.velY;c.footY=Nt,c.velY=0,c.isGrounded=!0,c.landImpact=Math.min(1,Math.max(.32,R/9.5))}c.jumpBuffer=Math.max(0,c.jumpBuffer-k),c.jumpOffset=Math.max(0,c.footY-Nt);const Ft=c.mode==="first"&&dt&&c.isGrounded?Math.sin(c.bobPhase)*.045:0,N=c.mode==="first"?-c.landImpact*.075:0;if(c.pos.y=c.footY+ko+Ft+N,(!c.transition||c.transition.kind==="pitch")&&(St=Math.hypot(c.pos.x-rt,c.pos.z-K)/Math.max(k,1e-4)),ht)i.position.copy(ht);else if(c.mode==="third"){const R=Nt+c.jumpOffset*.75+pa,nt=v(c.pos.x,R,c.pos.z,c.yaw,c.pitch,c.cameraDist),gt=nt<c.currentCamDist?22:7;c.currentCamDist+=(nt-c.currentCamDist)*(1-Math.exp(-gt*k)),Math.abs(nt-c.currentCamDist)<.005&&(c.currentCamDist=nt);const yt=y(c.yaw,c.pitch),mt=c.pos.x-yt.x*c.currentCamDist,Xt=c.pos.z-yt.z*c.currentCamDist,Dt=Math.max(R-yt.y*c.currentCamDist,e(mt,Xt,null)+.35);i.position.set(mt,Dt,Xt)}else if(c.currentCamDist>.02){c.currentCamDist+=(0-c.currentCamDist)*(1-Math.exp(-16*k)),c.currentCamDist<.02&&(c.currentCamDist=0);const R=Math.min(1,c.currentCamDist/Math.max(n0,.1)),nt=c.footY+ko+(pa-ko)*R,gt=y(c.yaw,c.pitch),yt=c.pos.x-gt.x*c.currentCamDist,mt=c.pos.z-gt.z*c.currentCamDist,Xt=Math.max(nt-gt.y*c.currentCamDist,e(yt,mt,null)+.35);i.position.set(yt,Xt,mt)}else c.currentCamDist=0,i.position.copy(c.pos)}else{const At=(c.keys.has("Space")||c.keys.has("KeyE")?1:0)-(c.keys.has("KeyQ")||c.keys.has("KeyC")?1:0);At!==0&&(c.transition=null,c.pos.y+=At*(bt?75:32)*k);const Nt=e(c.pos.x,c.pos.z,null)+4;c.pos.y<Nt&&(c.pos.y=Nt),c.pos.y>1200&&(c.pos.y=1200),i.position.copy(c.pos)}i.rotation.y=c.yaw,i.rotation.x=c.pitch,_(k,St,bt&&St>7)}const lt=A(c.pos.x,c.pos.z,c.yaw,c.pitch,c.cameraDist,g,c.currentGroundY);return c.currentCamDist=lt.safeDist,i.position.copy(lt.pos),i.rotation.y=c.yaw,i.rotation.x=c.pitch,_(0,0,!1),{state:c,update:it,setMode:b,teleport:D,requestPointerLock:F,setVirtualKey(J,k){J==="Space"&&k&&!c.keys.has("Space")&&w(),k?c.keys.add(J):c.keys.delete(J)},getHeadingDegrees(){let J=-c.yaw*180/Math.PI;return J=(J%360+360)%360,Math.round(J)}}}const Kg=new q(0,1,0);function In(i,t,e){return i+(t-i)*e}function fo(i,t,e){return Math.max(t,Math.min(e,i))}function jg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,128*.08,128/2,128/2,128*.5);n.addColorStop(0,"rgba(18, 20, 22, 0.48)"),n.addColorStop(.55,"rgba(18, 20, 22, 0.22)"),n.addColorStop(1,"rgba(18, 20, 22, 0.0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const o=new de(t);return o.needsUpdate=!0,o}function tn(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Qg(){const i=new ge;i.name="pyrenean_hiker";const t=new ge;t.position.set(0,.04,0);const e=new vc({map:jg(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new z(new Tc(.46,20),e);n.rotation.x=-Math.PI/2,t.add(n),i.add(t);const o=new ge;o.name="hiker_body",i.add(o);const s=new Mt({color:12868150,roughness:.82,metalness:.02}),r=new Mt({color:2896952,roughness:.86,metalness:.04}),a=new Mt({color:15261387,roughness:.9}),l=new Mt({color:6055512,roughness:.88,metalness:.02}),h=new Mt({color:4739396,roughness:.92}),d=new Mt({color:3877406,roughness:.84}),u=new Mt({color:13146962,roughness:.38,metalness:.65}),c=new Mt({color:14659725,roughness:.72}),f=new Mt({color:4665635,roughness:.9}),g=new Mt({color:1972760,roughness:.35}),x=new Mt({color:5135431,roughness:.86}),p=new Mt({color:12748102,roughness:.8}),m=new Mt({color:4613707,roughness:.86}),S=new Mt({color:3691068,roughness:.88}),y=new Mt({color:13736018,roughness:.78}),v=new Mt({color:8886679,roughness:.9}),A=new Mt({color:5145512,roughness:.35,metalness:.45}),T=new Mt({color:6505003,roughness:.82}),E=new Mt({color:10054983,roughness:.84}),C=new Mt({color:2039067,roughness:.96}),w=.89,_=new ge;_.position.set(0,w,0),o.add(_);const b=tn(new z(new Qt(.155,.165,.15,14),l));b.scale.set(1.16,1,.78),b.position.set(0,-.02,0),_.add(b);const D=tn(new z(new Qt(.162,.162,.042,16),d));D.scale.set(1.18,1,.8),D.position.set(0,.035,0),_.add(D);const F=tn(new z(new _e(.056,.048,.022),u));F.position.set(0,.035,-.132),_.add(F);const U=new ge;U.position.set(0,.04,0),_.add(U);const H=tn(new z(new Qt(.185,.155,.44,14),s));H.scale.set(1.18,1,.72),H.position.set(0,.22,0),U.add(H);const V=tn(new z(new Qt(.162,.164,.055,14),s));V.scale.set(1.18,1,.74),V.position.set(0,.015,0),U.add(V);const O=tn(new z(new Qt(.182,.19,.135,14),r));O.scale.set(1.19,1,.74),O.position.set(0,.375,0),U.add(O);const B=tn(new z(new _o(.088,.3,6,12),r));B.rotation.z=Math.PI/2,B.scale.set(1,1,.92),B.position.set(0,.4,.004),U.add(B);const X=tn(new z(new Qt(.098,.118,.08,14),r));X.position.set(0,.465,.005),U.add(X);const tt=tn(new z(new Qt(.082,.092,.045,14),a));tt.position.set(0,.495,.002),U.add(tt);const it=new z(new _e(.016,.42,.014),r);it.position.set(0,.22,-.125),it.rotation.x=.048,U.add(it);const lt=new z(new _e(.075,.014,.012),d);lt.position.set(.095,.295,-.13),U.add(lt);for(const G of[-1,1]){const ct=tn(new z(new _e(.044,.36,.022),y));ct.position.set(G*.112,.255,-.133),ct.rotation.x=.045,U.add(ct);const Z=tn(new z(new _e(.046,.026,.22),y));Z.position.set(G*.112,.456,.01),Z.rotation.x=-.12,U.add(Z);const st=new z(new _e(.048,.024,.028),d);st.position.set(G*.112,.155,-.131),U.add(st)}const J=new z(new _e(.22,.02,.018),d);J.position.set(0,.31,-.143),U.add(J);const k=new ge;k.name="backpack",k.position.set(0,.255,.205),U.add(k);const rt=tn(new z(new _e(.3,.38,.175),m));k.add(rt);for(const G of[-1,1]){const ct=tn(new z(new Qt(.084,.084,.36,10),m));ct.scale.set(.42,1,1),ct.position.set(G*.138,0,0),k.add(ct)}const K=tn(new z(new Qt(.095,.095,.32,12),S));K.rotation.z=Math.PI/2,K.scale.set(.85,1,1.05),K.position.set(0,.185,.006),k.add(K);const ht=tn(new z(new _e(.22,.19,.055),S));ht.position.set(0,-.04,.102),k.add(ht);for(const G of[-1,1]){const ct=tn(new z(new _e(.028,.29,.016),y));ct.position.set(G*.082,.06,.13),k.add(ct);const Z=new z(new _e(.036,.028,.022),u);Z.position.set(G*.082,-.02,.134),k.add(Z);const st=tn(new z(new _e(.028,.018,.13),y));st.position.set(G*.082,.242,.045),st.rotation.x=.22,k.add(st)}const vt=tn(new z(new Qt(.056,.056,.34,12),v));vt.rotation.z=Math.PI/2,vt.position.set(0,-.225,.032),k.add(vt);for(const G of[-1,1]){const ct=tn(new z(new Qt(.061,.061,.022,12),y));ct.rotation.z=Math.PI/2,ct.position.set(G*.085,-.225,.032),k.add(ct)}const It=tn(new z(new _e(.045,.13,.115),r));It.position.set(.17,-.09,.005),k.add(It);const bt=tn(new z(new Qt(.036,.036,.135,12),A));bt.position.set(.174,-.015,.005),k.add(bt);const Rt=new z(new Qt(.021,.024,.028,10),d);Rt.position.set(.174,.064,.005),k.add(Rt);const xt=new z(new _e(.085,.018,.018),d);xt.position.set(0,.258,-.03),k.add(xt);const $=new ge;$.position.set(0,.5,0),U.add($);const I=tn(new z(new Qt(.056,.064,.11,12),c));I.position.set(0,.04,0),$.add(I);const ft=tn(new z(new Vn(.125,16,14),c));ft.scale.set(.94,1.06,.98),ft.position.set(0,.16,-.005),$.add(ft);for(const G of[-1,1]){const ct=tn(new z(new Vn(.026,8,8),c));ct.scale.set(.6,1.1,.85),ct.position.set(G*.114,.155,.005),$.add(ct)}const dt=tn(new z(new Vn(.022,8,8),c));dt.scale.set(.85,1.05,1.2),dt.position.set(0,.152,-.122),$.add(dt);for(const G of[-1,1]){const ct=new z(new Vn(.013,8,8),g);ct.position.set(G*.042,.175,-.112),$.add(ct);const Z=new z(new _e(.032,.01,.012),f);Z.position.set(G*.042,.201,-.112),Z.rotation.z=G*-.08,$.add(Z)}const St=new z(new _e(.038,.009,.01),new Mt({color:10775638,roughness:.78}));St.position.set(0,.116,-.114),$.add(St);const At=tn(new z(new Vn(.125,14,12,0,Math.PI*2,0,Math.PI*.62),f));At.scale.set(.96,.96,.96),At.rotation.x=1.06,At.position.set(0,.154,.008),$.add(At);const Nt=tn(new z(new Vn(.138,16,12,0,Math.PI*2,0,Math.PI*.54),x));Nt.scale.set(.99,.92,1.06),Nt.position.set(0,.207,.004),Nt.rotation.x=.02,$.add(Nt);const Ft=tn(new z(new Qt(.138,.139,.028,16),p));Ft.scale.set(.99,1,1.06),Ft.position.set(0,.209,.004),Ft.rotation.x=.02,$.add(Ft);const N=tn(new z(new Qt(.122,.129,.016,14,1,!1,Math.PI*.58,Math.PI*.84),x));N.scale.set(1.02,1,1.48),N.position.set(0,.199,-.02),N.rotation.x=.08,$.add(N);const R=new z(new Vn(.016,8,6),p);R.position.set(0,.333,.006),$.add(R);function nt(G){const ct=new ge;ct.position.set(G*.235,.4,0),U.add(ct);const Z=tn(new z(new Vn(.058,12,10),r));ct.add(Z);const st=tn(new z(new _o(.056,.21,6,10),s));st.position.set(0,-.14,0),ct.add(st);const et=new ge;et.position.set(0,-.26,0),ct.add(et);const _t=tn(new z(new Vn(.054,12,10),s));et.add(_t);const Et=tn(new z(new _o(.05,.18,6,10),s));Et.position.set(0,-.095,0),et.add(Et);const te=tn(new z(new Qt(.05,.045,.036,10),r));te.position.set(0,-.192,0),et.add(te);const Yt=tn(new z(new Vn(.045,10,8),c));return Yt.scale.set(.84,1.12,.94),Yt.position.set(0,-.24,-.004),et.add(Yt),{shoulder:ct,elbow:et}}const gt=nt(-1),yt=nt(1);function mt(G){const ct=new ge;ct.position.set(G*.105,-.02,0),_.add(ct);const Z=tn(new z(new Vn(.074,12,10),l));ct.add(Z);const st=tn(new z(new _o(.074,.3,6,10),l));st.position.set(0,-.21,0),ct.add(st);const et=new ge;et.position.set(0,-.41,0),ct.add(et);const _t=tn(new z(new Vn(.068,12,10),l));et.add(_t);const Et=tn(new z(new _e(.092,.08,.036),h));Et.position.set(0,.012,-.056),et.add(Et);const te=tn(new z(new _o(.062,.28,6,10),l));te.position.set(0,-.16,0),et.add(te);const Yt=tn(new z(new Qt(.066,.068,.048,12),E));Yt.position.set(0,-.322,.002),et.add(Yt);const qt=tn(new z(new _e(.116,.1,.145),T));qt.position.set(0,-.378,-.008),et.add(qt);const fe=tn(new z(new Vn(.064,10,8),T));fe.scale.set(.92,.72,1.38),fe.position.set(0,-.398,-.092),et.add(fe);const Jt=tn(new z(new _e(.126,.04,.248),C));return Jt.position.set(0,-.44,-.05),et.add(Jt),{hip:ct,knee:et}}const Xt=mt(-1),Dt=mt(1);let Wt=0,ee=0,Ct=0,zt=0,Gt=0;const le=new os,Ht=new q(0,1,0);function ut(G,ct,Z,st,et){i.position.set(G,ct,Z),o.rotation.y=st,et?(Ht.copy(et).normalize(),le.setFromUnitVectors(Kg,Ht),t.quaternion.copy(le)):t.quaternion.identity()}function Ut(G,{speed:ct=0,maxWalkSpeed:Z=5.6,isSprinting:st=!1,jumpOffset:et=0,jumpVel:_t=0,isGrounded:Et=!0,landImpact:te=0}={}){const Yt=Math.max(0,Math.min(.1,G)),qt=1-Math.exp(-10*Yt);Wt+=(ct-Wt)*qt;const fe=st||Wt>Z*1.15?1:0;ee+=(fe-ee)*(1-Math.exp(-8*Yt));const Jt=fo(Wt/1.2,0,1),ae=Math.max(0,et);o.position.y=ae;const ye=fo(ae/1.35,0,1);n.scale.setScalar(In(1,.7,ye)),e.opacity=In(1,.32,ye);const ne=Et?14:18;Gt+=((Et?0:1)-Gt)*(1-Math.exp(-ne*Yt)),Ct+=Wt*Yt*1.48*(1-Gt),zt+=Yt;const ie=fo(te,0,1)*(1-Gt),pe=In(.56,.92,ee)*Jt,Re=In(.58,1.05,ee)*Jt,kt=Math.sin(Ct)*pe+.42*ie,Se=Math.sin(Ct+Math.PI)*pe+.42*ie,xe=-(Math.max(0,Math.cos(Ct))*Re+.06*Jt)-.84*ie,Pe=-(Math.max(0,Math.cos(Ct+Math.PI))*Re+.06*Jt)-.84*ie,Xe=In(.44,.8,ee)*Jt,wt=Math.sin(Ct+Math.PI)*Xe,Zt=Math.sin(Ct)*Xe,oe=-.075-.03*ee*Jt-.1*ie,Ae=.075+.03*ee*Jt+.1*ie,Ge=In(.32,.68,ee),Fe=.14+(.14+Math.max(0,Math.sin(Ct+Math.PI))*Ge)*Jt,P=.14+(.14+Math.max(0,Math.sin(Ct))*Ge)*Jt,j=(Math.abs(Math.cos(Ct))*.032-.018)*Jt,ot=Math.sin(zt*2.1)*.008*(1-Jt),W=w+j-.076*ie,L=Math.cos(Ct)*.032*Jt,Y=-In(.06,.16,ee)*Jt-.12*ie,Q=Math.sin(Ct)*.09*Jt,at=fo(_t/6.95,-1,1),pt=fo((at+.5)/1.5,0,1),Ot=fo(Wt/3,0,1),Pt=Math.sin(Ct)>=0?1:-1,Lt=In(.32,.62,pt),$t=Lt+Pt*.24*Ot,Te=Lt-Pt*.24*Ot,we=In(-.48,-1.06,pt),Ce=we-(Pt>0?.14:0)*Ot,Ee=we-(Pt<0?.14:0)*Ot,se=In(.45,.92,fo((at+.6)/1.6,0,1)),Ke=se-Pt*.24*Ot,Tt=se+Pt*.24*Ot,re=.34+.14*Math.max(0,at),De=In(.55,.88,pt),Le=w+.03*Math.max(0,at),qe=Pt*.03*Ot,ue=-.13-.08*Ot,be=Pt*.08*Ot;Xt.hip.rotation.x=In(kt,$t,Gt),Dt.hip.rotation.x=In(Se,Te,Gt),Xt.knee.rotation.x=In(xe,Ce,Gt),Dt.knee.rotation.x=In(Pe,Ee,Gt),gt.shoulder.rotation.x=In(wt,Ke,Gt),yt.shoulder.rotation.x=In(Zt,Tt,Gt),gt.shoulder.rotation.z=In(oe,-re,Gt),yt.shoulder.rotation.z=In(Ae,re,Gt),gt.elbow.rotation.x=In(Fe,De,Gt),yt.elbow.rotation.x=In(P,De,Gt),_.position.y=In(W,Le,Gt),_.rotation.z=In(L,qe,Gt),U.position.y=.04+ot*(1-Gt),U.rotation.x=In(Y,ue,Gt),U.rotation.y=In(Q,be,Gt);const ke=Math.sin(zt*.65)*.06*(1-Jt);$.rotation.x=-U.rotation.x*.72+Math.sin(zt*1.1)*.015*(1-Jt)*(1-Gt),$.rotation.y=-U.rotation.y*.65+ke*(1-Gt)}function Bt(G){i.visible=G}return{group:i,setPose:ut,update:Ut,setVisible:Bt}}function t2(i,t,e){const n=i.getContext("2d"),o=t.minimapBbox,s=new Image;let r=!1;s.onload=()=>{r=!0},s.src="./data/ortho_minimap.jpg";function a(d,u){const c=(d-o.minX)/(o.maxX-o.minX),f=(u-o.minZ)/(o.maxZ-o.minZ);return[c*i.width,f*i.height]}function l(d,u){const c=i.getBoundingClientRect(),f=d/c.width,g=u/c.height;return[o.minX+f*(o.maxX-o.minX),o.minZ+g*(o.maxZ-o.minZ)]}i.addEventListener("click",d=>{const u=i.getBoundingClientRect(),[c,f]=l(d.clientX-u.left,d.clientY-u.top);e(c,f)});function h(d,u,c,f){const g=i.width,x=i.height;n.clearRect(0,0,g,x),r?(n.drawImage(s,0,0,g,x),n.fillStyle="rgba(12, 16, 18, 0.22)",n.fillRect(0,0,g,x)):(n.fillStyle="#252c28",n.fillRect(0,0,g,x));for(const E of t.buildings){const C=E.id===f;for(const w of E.parts)!w.exterior||w.exterior.length<3||(n.beginPath(),w.exterior.forEach(([_,b],D)=>{const[F,U]=a(_,b);D===0?n.moveTo(F,U):n.lineTo(F,U)}),n.closePath(),C?(n.fillStyle="rgba(217, 155, 82, 0.78)",n.strokeStyle="#ffffff",n.lineWidth=1.5):E.isChurch?(n.fillStyle="rgba(229, 173, 106, 0.65)",n.strokeStyle="rgba(255, 245, 224, 0.9)",n.lineWidth=1):(n.fillStyle="rgba(235, 226, 210, 0.42)",n.strokeStyle="rgba(20, 22, 24, 0.6)",n.lineWidth=.7),n.fill(),n.stroke())}const[p,m]=a(d,u),S=Math.max(8,Math.min(g-8,p)),y=Math.max(8,Math.min(x-8,m)),v=-Math.sin(c),A=-Math.cos(c),T=Math.atan2(A,v);n.save(),n.translate(S,y),n.rotate(T),n.beginPath(),n.moveTo(0,0),n.arc(0,0,22,-.45,.45),n.closePath(),n.fillStyle="rgba(217, 155, 82, 0.38)",n.fill(),n.restore(),n.beginPath(),n.arc(S,y,4.6,0,Math.PI*2),n.fillStyle="#d99b52",n.fill(),n.lineWidth=1.8,n.strokeStyle="#ffffff",n.stroke()}return{render:h}}const e2=["N","NE","E","SE","S","SO","O","NO"];function n2(i){const t=document.getElementById("loading-overlay"),e=document.getElementById("loading-status"),n=document.getElementById("loading-bar-fill"),o=document.getElementById("hud-header"),s=document.getElementById("hud-minimap-wrap"),r=document.getElementById("hud-toolbar"),a=document.getElementById("controls-hint"),l=document.getElementById("touch-controls"),h=document.getElementById("hud-alt"),d=document.getElementById("hud-compass"),u=document.getElementById("hud-deg"),c=document.getElementById("hud-zone"),f=document.getElementById("minimap-toggle-btn"),g=document.getElementById("poi-list"),x=document.getElementById("mode-third-btn"),p=document.getElementById("mode-first-btn"),m=document.getElementById("mode-drone-btn"),S=[...document.querySelectorAll(".time-btn")],y=document.getElementById("inspect-toggle-btn"),v=document.getElementById("immersive-btn"),A=document.getElementById("house-inspector"),T=document.getElementById("insp-close-btn"),E=document.getElementById("insp-id"),C=document.getElementById("insp-id-inline"),w=document.getElementById("insp-label"),_=document.getElementById("insp-ref"),b=document.getElementById("insp-use"),D=document.getElementById("insp-floors"),F=document.getElementById("insp-year"),U=document.getElementById("insp-wall"),H=document.getElementById("insp-style"),V=document.getElementById("insp-photo-input"),O=document.getElementById("insp-reset-photo-btn"),B=document.getElementById("insp-focus-btn"),X=document.getElementById("insp-photo-preview-wrap"),tt=document.getElementById("insp-photo-preview"),it=document.getElementById("toast");let lt=null,J=null,k=null;function rt($,I=2800){it.textContent=$,it.classList.remove("hidden"),clearTimeout(lt),lt=setTimeout(()=>it.classList.add("hidden"),I)}function K($,I){n.style.width=`${$}%`,I&&(e.textContent=I)}function ht($){g.innerHTML="";for(const I of $){const ft=document.createElement("button");ft.type="button",ft.className="poi-btn",ft.textContent=I.name,ft.addEventListener("click",()=>i.onTeleportPoi(I)),g.appendChild(ft)}o.classList.remove("hidden"),s.classList.remove("hidden"),r.classList.remove("hidden"),a.classList.remove("hidden"),("ontouchstart"in window||window.innerWidth<=720)&&l.classList.remove("hidden"),t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),500)}function vt($,I,ft,dt){h.textContent=`${Math.round($)} m`;const St=Math.round(I/45)%8;d.textContent=e2[St],u.textContent=`${I}°`,c.textContent=ft==="drone"?"Vista aérea":dt}function It($){x.classList.toggle("active",$==="third"),p.classList.toggle("active",$==="first"),m.classList.toggle("active",$==="drone")}function bt($){y.setAttribute("aria-pressed",$?"true":"false")}function Rt($,I=null){const ft=I||$.mainFacade;J=$.data.id,k=ft?ft.wallKey:null;const dt=$.data;E.textContent=dt.id,C.textContent=dt.id,w.textContent=dt.label,_.textContent=dt.ref,b.textContent=dt.useLabel,D.textContent=dt.maxFloors===0?"Patio / muro":`${dt.maxFloors} ${dt.maxFloors===1?"planta":"plantas"}`,F.textContent=dt.year?`${dt.year}`:"—",U.textContent=ft?ft.label:"Sin pared editable";const St=!!(ft&&ft.hasPhoto);H.textContent=St?"Foto de prueba aplicada en esta pared":$.customStyleLabel?$.customStyleLabel:dt.condition==="declined"?"Ruina de piedra tradicional":"Piedra tradicional pirenaica",O.disabled=!St,ft&&ft.photoDataUrl?(tt.src=ft.photoDataUrl,X.classList.remove("hidden")):X.classList.add("hidden"),A.classList.remove("hidden"),window.innerWidth<=900&&(s.classList.add("collapsed"),f.textContent="+")}function xt(){J=null,k=null,A.classList.add("hidden")}f.addEventListener("click",()=>{const $=s.classList.toggle("collapsed");f.textContent=$?"+":"−"}),x.addEventListener("click",()=>{It("third"),i.onModeChange("third")}),p.addEventListener("click",()=>{It("first"),i.onModeChange("first")}),m.addEventListener("click",()=>{It("drone"),i.onModeChange("drone")});for(const $ of S)$.addEventListener("click",()=>{S.forEach(I=>I.classList.remove("active")),$.classList.add("active"),i.onTimeChange($.dataset.time)});y.addEventListener("click",()=>{i.onToggleInspect()}),v.addEventListener("click",()=>{i.onRequestImmersive(),rt("Modo inmersivo: mueve el ratón libremente (ESC para salir)")}),T.addEventListener("click",()=>{xt(),i.onCloseInspector()}),V.addEventListener("change",$=>{const I=$.target.files&&$.target.files[0];!I||!J||(i.onApplyPhoto(J,k,I),V.value="")}),O.addEventListener("click",()=>{J&&i.onResetPhoto(J,k)}),B.addEventListener("click",()=>{J&&i.onFocusBuilding(J)});for(const $ of l.querySelectorAll(".touch-btn")){const I=$.dataset.key;$.addEventListener("pointerdown",dt=>{dt.preventDefault(),i.onVirtualKey(I,!0)});const ft=()=>i.onVirtualKey(I,!1);$.addEventListener("pointerup",ft),$.addEventListener("pointercancel",ft),$.addEventListener("pointerleave",ft)}return{setProgress:K,finishLoading:ht,updateTelemetry:vt,setModeActive:It,setInspectMode:bt,openInspector:Rt,closeInspector:xt,showToast:rt}}const oi={dawn:{zenith:3886456,horizon:15247484,fog:14461321,fogDensity:18e-5,sunColor:16757629,sunIntensity:1.55,sunPos:[2200,480,-1400],hemiSky:14264470,hemiGround:4932152,hemiIntensity:.68,exposure:1,lantern:.8},morning:{zenith:3962547,horizon:14149618,fog:13360616,fogDensity:13e-5,sunColor:16774108,sunIntensity:2.35,sunPos:[1800,1450,950],hemiSky:13361909,hemiGround:6052680,hemiIntensity:.85,exposure:1.05,lantern:0},noon:{zenith:3108016,horizon:13492720,fog:13229032,fogDensity:11e-5,sunColor:16777215,sunIntensity:2.6,sunPos:[350,2600,900],hemiSky:14479615,hemiGround:6447698,hemiIntensity:.92,exposure:1,lantern:0},dusk:{zenith:2503772,horizon:14649439,fog:10909803,fogDensity:17e-5,sunColor:16751196,sunIntensity:1.9,sunPos:[-2100,480,650],hemiSky:11963792,hemiGround:4537139,hemiIntensity:.82,exposure:1.12,lantern:1}};function i2(){const i=new ki({side:Qn,depthWrite:!1,uniforms:{topColor:{value:new rn(oi.morning.zenith)},bottomColor:{value:new rn(oi.morning.horizon)},sunDir:{value:new q(.6,.5,.3).normalize()},sunColor:{value:new rn(16773590)}},vertexShader:`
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
    `}),t=new z(new Vn(9500,32,18),i);return t.name="sky_dome",{mesh:t,mat:i}}async function o2(){const i=document.getElementById("scene-canvas");let t=null,e=null,n=null,o=null,s=!1;const r=n2({onModeChange:O=>{t&&t.setMode(O)},onTimeChange:O=>p(O),onTeleportPoi:O=>{t&&(t.teleport(O.x,O.z,O.yaw,O.pitch,!0),r.setModeActive(t.state.mode),r.showToast(`Ubicación: ${O.name}`))},onToggleInspect:()=>{if(s=!s,r.setInspectMode(s),e)for(const[O,B]of e.buildingsMap.entries())B.highlightMesh.visible=s||O===o;r.showToast(s?"Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto":"Resaltado de casas desactivado")},onRequestImmersive:()=>{t&&t.requestPointerLock()},onCloseInspector:()=>{if(o=null,e)for(const O of e.buildingsMap.values())O.highlightMesh.visible=s},onApplyPhoto:(O,B,X)=>C(O,B,X),onResetPhoto:(O,B)=>w(O,B),onFocusBuilding:O=>_(O),onVirtualKey:(O,B)=>{t&&t.setVirtualKey(O,B)}}),a=new W1({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=c0,a.toneMapping=d0,a.toneMappingExposure=oi.morning.exposure;const l=new cu;l.background=new rn(oi.morning.horizon);const h=new Mc(oi.morning.fog,oi.morning.fogDensity);l.fog=h;const d=new ci(62,window.innerWidth/window.innerHeight,.3,16e3),u=i2();l.add(u.mesh);const c=new eh(oi.morning.hemiSky,oi.morning.hemiGround,oi.morning.hemiIntensity);l.add(c);const f=new oh(oi.morning.sunColor,oi.morning.sunIntensity);f.position.set(...oi.morning.sunPos),f.castShadow=!0,f.shadow.mapSize.width=2048,f.shadow.mapSize.height=2048,f.shadow.camera.near=200,f.shadow.camera.far=6e3;const g=240;f.shadow.camera.left=-g,f.shadow.camera.right=g,f.shadow.camera.top=g,f.shadow.camera.bottom=-g,f.shadow.bias=-45e-5,l.add(f);let x=null;function p(O){const B=oi[O]||oi.morning;u.mat.uniforms.topColor.value.setHex(B.zenith),u.mat.uniforms.bottomColor.value.setHex(B.horizon),u.mat.uniforms.sunDir.value.set(...B.sunPos).normalize(),u.mat.uniforms.sunColor.value.setHex(B.sunColor),l.background.setHex(B.horizon),h.color.setHex(B.fog),h.density=B.fogDensity,f.color.setHex(B.sunColor),f.intensity=B.sunIntensity,f.position.set(...B.sunPos),c.color.setHex(B.hemiSky),c.groundColor.setHex(B.hemiGround),c.intensity=B.hemiIntensity,a.toneMappingExposure=B.exposure,x&&x.setLanternGlow(B.lantern),e&&e.setLanternGlow&&e.setLanternGlow(B.lantern)}r.setProgress(18,"Generando texturas de piedra y losa pirenaica…");const m=Y1();r.setProgress(38,"Descargando relieve IGN (Peña Canciás y Valle del Ara)…");const S=await ig(l,m);r.setProgress(68,"Cargando huellas reales del Catastro…");const y=await fetch("./data/village.json").then(O=>O.json());r.setProgress(82,"Levantando casas tradicionales e Iglesia de la Asunción…"),e=Wg(l,y,S.getElevation,m),r.setProgress(92,"Plantando pinares y quejigales reales…"),x=Xg(l,y,S.getElevation,e.isBlocked),p("morning");const v=new rh,A=new ce;function T(O,B=null){const X=e.buildingsMap.get(O);if(!X)return;o=O;for(const[it,lt]of e.buildingsMap.entries())lt.highlightMesh.visible=s||it===O;const tt=B&&X.walls&&X.walls.get(B)||X.mainFacade;r.openInspector(X,tt)}function E(O,B){const X=i.getBoundingClientRect();A.x=(O-X.left)/X.width*2-1,A.y=-((B-X.top)/X.height)*2+1,v.setFromCamera(A,d);const tt=v.intersectObjects(e.clickableMeshes,!1);if(tt.length>0){const it=tt[0];if(it.distance<280){const lt=it.object.userData&&it.object.userData.buildingId,J=it.object.userData&&it.object.userData.wallKey;lt&&T(lt,J||null)}}}function C(O,B,X){const tt=e.buildingsMap.get(O),it=tt&&B&&tt.walls&&tt.walls.get(B)||tt&&tt.mainFacade;if(!tt||!it){r.showToast("Esta pared no admite foto de vista previa");return}const lt=new FileReader;lt.onload=()=>{const J=lt.result,k=new Image;k.onload=()=>{const rt=eg(k,it.width,it.height);it.overlayMesh.material=rt,it.overlayMesh.visible=!0,it.decGroup&&(it.decGroup.visible=!1),it.hasPhoto=!0,it.photoDataUrl=J,r.openInspector(tt,it),r.showToast(`Foto aplicada en ${tt.data.id} (${it.label})`)},k.src=J},lt.readAsDataURL(X)}function w(O,B){const X=e.buildingsMap.get(O),tt=X&&B&&X.walls&&X.walls.get(B)||X&&X.mainFacade;!X||!tt||(tt.overlayMesh.visible=!1,tt.decGroup&&(tt.decGroup.visible=!0),tt.hasPhoto=!1,tt.photoDataUrl=null,r.openInspector(X,tt),r.showToast(`Restaurado acabado original en ${X.data.id}`))}function _(O){const B=e.buildingsMap.get(O);if(!(!B||!t)){if(B.customFocus){const X=B.customFocus,tt=Math.atan2(-(X.lookX-X.x),-(X.lookZ-X.z));t.teleport(X.x,X.z,tt,X.pitch??.16,!0)}else if(B.mainFacade){const X=B.mainFacade,tt=Math.max(10,Math.min(20,X.width*1.12)),it=X.midX+X.nx*tt,lt=X.midZ+X.nz*tt,J=Math.atan2(-(X.midX-it),-(X.midZ-lt));t.teleport(it,lt,J,.08,!0)}else t.teleport(B.centerX+12,B.centerZ+12,null,.04,!0);r.setModeActive(t.state.mode)}}const b=Qg();l.add(b.group),t=Jg(d,i,e.getSurfaceElevation,e.isBlocked,y.spawn,E,{character:b,onModeChange:(O,B)=>{r.setModeActive(O),B&&r.showToast(O==="third"?"Vista: 3ª persona (tecla V)":"Vista: 1ª persona (tecla V)")}});const D=document.getElementById("minimap-canvas");n=t2(D,y,(O,B)=>{t.teleport(O,B,null,null,!1),r.showToast("Desplazado al punto seleccionado en el mapa")}),window.addEventListener("resize",()=>{d.aspect=window.innerWidth/window.innerHeight,d.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight)}),r.setProgress(100,"¡Listo para pasear!"),r.finishLoading(y.pois);function F(O,B){let X="Ligüerre de Ara",tt=1/0;for(const it of y.pois){const lt=Math.hypot(O-it.x,B-it.z);lt<tt&&(tt=lt,X=it.name)}return tt>180?"Entorno del valle":X}window.__LIGUERRE__={villageMeta:y.meta,buildingsCount:y.buildings.length,treesCount:y.trees.length,selectBuilding(O,B=null){T(O,B)},focusBuilding(O){T(O,null),_(O)},selectFirstResidential(){const O=y.buildings.find(B=>B.use==="1_residential")||y.buildings[0];return O&&T(O.id),O?O.id:null},setMode(O){t.setMode(O),r.setModeActive(t.state.mode)},getState(){return{mode:t.state.mode,x:Math.round(t.state.pos.x*10)/10,y:Math.round((t.state.pos.y+S.originY)*10)/10,z:Math.round(t.state.pos.z*10)/10,charYaw:Math.round(t.state.charYaw*1e3)/1e3,cameraDist:Math.round(t.state.currentCamDist*100)/100,jumpOffset:Math.round(t.state.jumpOffset*100)/100,isGrounded:t.state.isGrounded,characterVisible:b.group.visible,selectedBuildingId:o}}};let U=performance.now(),H=0;function V(O){requestAnimationFrame(V);const B=Math.min(.05,(O-U)*.001);if(U=O,t.update(B),u.mesh.position.copy(d.position),H+=B,H>.08){H=0;const X=t.state.pos.x,tt=t.state.pos.z,it=t.state.pos.y+S.originY;r.updateTelemetry(it,t.getHeadingDegrees(),t.state.mode,F(X,tt)),n.render(X,tt,t.state.yaw,o)}a.render(l,d)}requestAnimationFrame(V)}o2().catch(i=>{console.error("Error inicializando Ligüerre de Ara 3D:",i);const t=document.getElementById("loading-status");t&&(t.textContent=`Error al cargar la escena: ${i.message}`)});
