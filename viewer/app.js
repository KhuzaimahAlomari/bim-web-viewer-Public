var zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hf=0,xu=1,Vf=2;var yu=1,Gf=2,Zi=3,Ei=0,En=1,Fn=2,gs=0,lr=1,vu=2,bu=3,Mu=4,Wf=5,Us=100,qf=101,Xf=102,$f=103,Yf=104,Zf=200,Jf=201,jf=202,Kf=203,Ll=204,Dl=205,Qf=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,op=213,ap=214,nc=0,ic=1,sc=2,cr=3,rc=4,oc=5,ac=6,lc=7,Su=0,lp=1,cp=2,Bi=0,hp=1,up=2,dp=3,fp=4,pp=5,mp=6,cc=7;var Eu=300,_r=301,xr=302,hc=303,uc=304,ya=306,Ul=1e3,Ds=1001,Nl=1002,Dn=1003,gp=1004;var va=1005;var Di=1006,dc=1007;var Vs=1008;var Ji=1009,Tu=1010,wu=1011,fo=1012,fc=1013,_s=1014,Ti=1015,po=1016,pc=1017,mc=1018,mo=1020,Au=35902,Cu=1021,Ru=1022,Un=1023,Pu=1024,Iu=1025,no=1026,go=1027,Lu=1028,ba=1029,Du=1030,gc=1031;var _c=1033,Ma=33776,Sa=33777,Ea=33778,Ta=33779,xc=35840,yc=35841,vc=35842,bc=35843,Mc=36196,Sc=37492,Ec=37496,Tc=37808,wc=37809,Ac=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Bc=37820,Oc=37821,wa=36492,kc=36494,zc=36495,Uu=36283,Hc=36284,Vc=36285,Gc=36286;var Ko=2300,Fl=2301,Il=2302,au=2400,lu=2401,cu=2402;var _p=3200,Wc=3201;var Nu=0,xp=1,xs="",_i="srgb",hr="srgb-linear",Qo="linear",$e="srgb";var ar=7680;var hu=519,yp=512,vp=513,bp=514,Fu=515,Mp=516,Sp=517,Ep=518,Tp=519,uu=35044;var yr="300 es",Wi=2e3,ta=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Jo=Math.PI/180,io=180/Math.PI;function _o(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Bu(i,t){return(i%t+t)%t}function vg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bg(i,t,e){return i!==t?(e-i)/(t-i):0}function jo(i,t,e){return(1-e)*i+e*t}function Mg(i,t,e,n){return jo(i,t,1-Math.exp(-e*n))}function Sg(i,t=1){return t-Math.abs(Bu(i,t*2)-t)}function Eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ag(i,t){return i+Math.random()*(t-i)}function Cg(i){return i*(.5-Math.random())}function Rg(i){i!==void 0&&(hf=i);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pg(i){return i*Jo}function Ig(i){return i*io}function Lg(i){return(i&i-1)===0&&i!==0}function Dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ug(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ng(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function to(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Aa={DEG2RAD:Jo,RAD2DEG:io,generateUUID:_o,clamp:Te,euclideanModulo:Bu,mapLinear:vg,inverseLerp:bg,lerp:jo,damp:Mg,pingpong:Sg,smoothstep:Eg,smootherstep:Tg,randInt:wg,randFloat:Ag,randFloatSpread:Cg,seededRandom:Rg,degToRad:Pg,radToDeg:Ig,isPowerOfTwo:Lg,ceilPowerOfTwo:Dg,floorPowerOfTwo:Ug,setQuaternionFromProperEuler:Ng,normalize:ni,denormalize:to},te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],M=s[4],y=s[7],C=s[2],A=s[5],P=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*m+a*M+l*A,r[6]=o*f+a*y+l*P,r[1]=c*x+h*b+d*C,r[4]=c*m+h*M+d*A,r[7]=c*f+h*y+d*P,r[2]=u*x+p*b+g*C,r[5]=u*m+p*M+g*A,r[8]=u*f+p*y+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new be;function Ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=ea("canvas");return i.style.display="block",i}var uf={};function Ca(i){i in uf||(uf[i]=!0,console.warn(i))}function Ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var df=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Qo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}var Be=Fg();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=ea("canvas")),Vr.width=t.width,Vr.height=t.height;let s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bg=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fh(s[o].image)):r.push(Fh(s[o]))}else r=Fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Og=0,ci=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ds,s=Ds,r=Di,o=Vs,a=Un,l=Ji,c=i.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=_o(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ul:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ul:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=Eu;ci.DEFAULT_ANISOTROPY=1;var Xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,C=(f+1)/2,A=(h+u)/4,P=(d+x)/4,N=(g+m)/4;return M>y&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=P/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=N/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=N/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ci(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new so(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*x,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,f*b);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let y=a*b;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bh.copy(this).projectOnVector(t),this.sub(Bh)}reflect(t){return this.sub(Bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new L,pf=new wi,Ce=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Go),al.subVectors(this.max,Go),Gr.subVectors(t.a,Go),Wr.subVectors(t.b,Go),qr.subVectors(t.c,Go),As.subVectors(Wr,Gr),Cs.subVectors(qr,Wr),er.subVectors(Gr,qr);let e=[0,-As.z,As.y,0,-Cs.z,Cs.y,0,-er.z,er.y,As.z,0,-As.x,Cs.z,0,-Cs.x,er.z,0,-er.x,-As.y,As.x,0,-Cs.y,Cs.x,0,-er.y,er.x,0];return!Oh(e,Gr,Wr,qr,al)||(e=[1,0,0,0,1,0,0,0,1],!Oh(e,Gr,Wr,qr,al))?!1:(ll.crossVectors(As,Cs),e=[ll.x,ll.y,ll.z],Oh(e,Gr,Wr,qr,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cs=[new L,new L,new L,new L,new L,new L,new L,new L],Pi=new L,ol=new Ce,Gr=new L,Wr=new L,qr=new L,As=new L,Cs=new L,er=new L,Go=new L,al=new L,ll=new L,nr=new L;function Oh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),c=e.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kg=new Ce,Wo=new L,kh=new L,jn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(kh)),this.expandByPoint(Wo.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new L,zh=new L,cl=new L,Rs=new L,Hh=new L,hl=new L,Vh=new L,Ui=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zh.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cl),a=Rs.dot(this.direction),l=-Rs.dot(cl),c=Rs.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zh).addScaledVector(cl,u),p}intersectSphere(t,e){hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,r){Hh.subVectors(e,t),hl.subVectors(n,t),Vh.crossVectors(Hh,hl);let o=this.direction.dot(Vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,t);let l=a*this.direction.dot(hl.crossVectors(Rs,hl));if(l<0)return null;let c=a*this.direction.dot(Hh.cross(Rs));if(c<0||l+c>o)return null;let h=-a*Rs.dot(Vh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,Hg)}lookAt(t,e,n){let s=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Ps.crossVectors(n,mi),Ps.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Ps.crossVectors(n,mi)),Ps.normalize(),ul.crossVectors(mi,Ps),s[0]=Ps.x,s[4]=ul.x,s[8]=mi.x,s[1]=Ps.y,s[5]=ul.y,s[9]=mi.y,s[2]=Ps.z,s[6]=ul.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],M=n[7],y=n[11],C=n[15],A=s[0],P=s[4],N=s[8],S=s[12],v=s[1],U=s[5],k=s[9],z=s[13],X=s[2],st=s[6],Q=s[10],gt=s[14],tt=s[3],Et=s[7],Bt=s[11],jt=s[15];return r[0]=o*A+a*v+l*X+c*tt,r[4]=o*P+a*U+l*st+c*Et,r[8]=o*N+a*k+l*Q+c*Bt,r[12]=o*S+a*z+l*gt+c*jt,r[1]=h*A+d*v+u*X+p*tt,r[5]=h*P+d*U+u*st+p*Et,r[9]=h*N+d*k+u*Q+p*Bt,r[13]=h*S+d*z+u*gt+p*jt,r[2]=g*A+x*v+m*X+f*tt,r[6]=g*P+x*U+m*st+f*Et,r[10]=g*N+x*k+m*Q+f*Bt,r[14]=g*S+x*z+m*gt+f*jt,r[3]=b*A+M*v+y*X+C*tt,r[7]=b*P+M*U+y*st+C*Et,r[11]=b*N+M*k+y*Q+C*Bt,r[15]=b*S+M*z+y*gt+C*jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*p-n*l*p)+x*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],b=d*m*c-x*u*c+x*l*p-a*m*p-d*l*f+a*u*f,M=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,y=h*x*c-g*d*c+g*a*p-o*x*p-h*a*f+o*d*f,C=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,A=e*b+n*M+s*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=b*P,t[1]=(x*u*r-d*m*r-x*s*p+n*m*p+d*s*f-n*u*f)*P,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*P,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*p-n*l*p)*P,t[4]=M*P,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*P,t[8]=y*P,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*f-e*d*f)*P,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*P,t[12]=C*P,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*P,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,x=o*h,m=o*d,f=a*d,b=l*c,M=l*h,y=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(x+f))*C,s[1]=(p+y)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(u+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+M)*P,s[9]=(m-b)*P,s[10]=(1-(u+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xr.set(s[0],s[1],s[2]).length(),o=Xr.set(s[4],s[5],s[6]).length(),a=Xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let c=1/r,h=1/o,d=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,e.setFromRotationMatrix(Ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(a===Wi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ta)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,p=(n+s)*h,g,x;if(a===Wi)g=(o+r)*d,x=-2*d;else if(a===ta)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xr=new L,Ii=new ve,zg=new L(0,0,0),Hg=new L(1,1,1),Ps=new L,ul=new L,mi=new L,mf=new ve,gf=new wi,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vg=0,_f=new L,$r=new wi,us=new ve,dl=new L,qo=new L,Gg=new L,Wg=new wi,xf=new L(1,0,0),yf=new L(0,1,0),vf=new L(0,0,1),bf={type:"added"},qg={type:"removed"},Yr={type:"childadded",child:null},Gh={type:"childremoved",child:null},Nn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Ni,n=new wi,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new be}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dl.copy(t):dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(qo,dl,this.up):us.lookAt(dl,qo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(us),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new L(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new L,ds=new L,Wh=new L,fs=new L,Zr=new L,Jr=new L,Mf=new L,qh=new L,Xh=new L,$h=new L,Yh=new Xe,Zh=new Xe,Jh=new Xe,Jn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),ds.subVectors(n,e),Wh.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(ds),l=Li.dot(Wh),c=ds.dot(ds),h=ds.dot(Wh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yh.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),Yh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,n),Jh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yh,r.x),o.addScaledVector(Zh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),ds.subVectors(t,e),Li.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Li.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,n),Jr.subVectors(r,n),qh.subVectors(t,n);let l=Zr.dot(qh),c=Jr.dot(qh);if(l<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let h=Zr.dot(Xh),d=Jr.dot(Xh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Zr,o);$h.subVectors(t,r);let p=Zr.dot($h),g=Jr.dot($h);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Jr,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Mf.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Mf,a);let f=1/(m+x+u);return o=x*f,a=u*f,e.copy(n).addScaledVector(Zr,o).addScaledVector(Jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},fl={h:0,s:0,l:0};function jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Bu(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jh(o,r,t+1/3),this.g=jh(o,r,t),this.b=jh(o,r,t-1/3)}return Be.toWorkingColorSpace(this,s),this}setStyle(t,e=_i){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_i){let n=Pp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return Be.fromWorkingColorSpace($n.copy(this),t),Math.round(Te($n.r*255,0,255))*65536+Math.round(Te($n.g*255,0,255))*256+Math.round(Te($n.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.fromWorkingColorSpace($n.copy(this),e);let n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.fromWorkingColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=_i){Be.fromWorkingColorSpace($n.copy(this),t);let e=$n.r,n=$n.g,s=$n.b;return t!==_i?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(fl);let n=jo(Is.h,fl.h,e),s=jo(Is.s,fl.s,e),r=jo(Is.l,fl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new fe;fe.NAMES=Pp;var Xg=0,Fi=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=lr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ms=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var yn=new L,pl=new te,$g=0,Je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=to(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ni(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=to(e,this.array)),e}setX(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=to(e,this.array)),e}setY(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=to(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=to(e,this.array)),e}setW(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ni(e,this.array),n=ni(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ni(e,this.array),n=ni(n,this.array),s=ni(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ni(e,this.array),n=ni(n,this.array),s=ni(s,this.array),r=ni(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uu&&(t.usage=this.usage),t}};var ia=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xi=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yg=0,Si=new ve,Kh=new Nn,jr=new L,gi=new Ce,Xo=new Ce,Ln=new L,hn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xi(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ce);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(gi.min,Xo.min),gi.expandByPoint(Ln),Ln.addVectors(gi.max,Xo.max),gi.expandByPoint(Ln)):(gi.expandByPoint(Xo.min),gi.expandByPoint(Xo.max))}gi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ln.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),Ln.add(jr)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new L,l[N]=new L;let c=new L,h=new L,d=new L,u=new te,p=new te,g=new te,x=new L,m=new L;function f(N,S,v){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,N),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(U),a[N].add(x),a[S].add(x),a[v].add(x),l[N].add(m),l[S].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,S=b.length;N<S;++N){let v=b[N],U=v.start,k=v.count;for(let z=U,X=U+k;z<X;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new L,y=new L,C=new L,A=new L;function P(N){C.fromBufferAttribute(s,N),A.copy(C);let S=a[N];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(A,S);let U=y.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,U)}for(let N=0,S=b.length;N<S;++N){let v=b[N],U=v.start,k=v.count;for(let z=U,X=U+k;z<X;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Je(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new ve,ir=new Ui,ml=new jn,Ef=new L,gl=new L,_l=new L,xl=new L,Qh=new L,yl=new L,Tf=new L,vl=new L,Re=class extends Nn{constructor(t=new hn,e=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Qh.fromBufferAttribute(d,t),o?yl.addScaledVector(Qh,h):yl.addScaledVector(Qh.sub(e),h))}e.add(yl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(ml.containsPoint(ir.origin)===!1&&(ir.intersectSphere(ml,Ef)===null||ir.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,C=M;y<C;y+=3){let A=a.getX(y),P=a.getX(y+1),N=a.getX(y+2);s=bl(this,f,t,n,c,h,d,A,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=bl(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,C=M;y<C;y+=3){let A=y,P=y+1,N=y+2;s=bl(this,f,t,n,c,h,d,A,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=m,M=m+1,y=m+2;s=bl(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zg(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function bl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,gl),i.getVertexPosition(l,_l),i.getVertexPosition(c,xl);let h=Zg(i,t,e,n,gl,_l,xl,Tf);if(h){let d=new L;Jn.getBarycoord(Tf,gl,_l,xl,d),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,l,c,d,new te)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,d,new te)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Jn.getNormal(gl,_l,xl,u.normal),h.face=u,h.barycoord=d}return h}var Ns=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xi(c,3)),this.setAttribute("normal",new xi(h,3)),this.setAttribute("uv",new xi(d,2));function g(x,m,f,b,M,y,C,A,P,N,S){let v=y/P,U=C/N,k=y/2,z=C/2,X=A/2,st=P+1,Q=N+1,gt=0,tt=0,Et=new L;for(let Bt=0;Bt<Q;Bt++){let jt=Bt*U-z;for(let Ee=0;Ee<st;Ee++){let Ge=Ee*v-k;Et[x]=Ge*b,Et[m]=jt*M,Et[f]=X,c.push(Et.x,Et.y,Et.z),Et[x]=0,Et[m]=0,Et[f]=A>0?1:-1,h.push(Et.x,Et.y,Et.z),d.push(Ee/P),d.push(1-Bt/N),gt+=1}}for(let Bt=0;Bt<N;Bt++)for(let jt=0;jt<P;jt++){let Ee=u+jt+st*Bt,Ge=u+jt+st*(Bt+1),ct=u+(jt+1)+st*(Bt+1),Mt=u+(jt+1)+st*Bt;l.push(Ee,Ge,Mt),l.push(Ge,ct,Mt),tt+=6}a.addGroup(p,tt,S),p+=tt,u+=gt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=vr(i[e]);for(let s in n)t[s]=n[s]}return t}function Jg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Ip={clone:vr,merge:Kn},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ra=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new L,wf=new te,Af=new te,Vn=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Af),e.subVectors(Af,wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,Qr=1,zl=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Kr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Kr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Kr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Kr,Qr,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Kr,Qr,t,e);l.layers=this.layers,this.add(l);let c=new Vn(Kr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oa=class extends ci{constructor(t=[],e=_r,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:gs});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Di),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qi=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ur=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xi=class extends ci{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Dn,h=Dn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tu=new L,t0=new L,e0=new be,Zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tu.subVectors(n,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e0.getNormalMatrix(t),s=this.coplanarPoint(tu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new jn,Ml=new L,dr=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-p,y-f).normalize(),n[1].setComponents(l+r,u+c,m+p,y+f).normalize(),n[2].setComponents(l+o,u+h,m+g,y+b).normalize(),n[3].setComponents(l-o,u-h,m-g,y-b).normalize(),n[4].setComponents(l-a,u-d,m-x,y-M).normalize(),e===Wi)n[5].setComponents(l+a,u+d,m+x,y+M).normalize();else if(e===ta)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eu(i,t){return i-t}function n0(i,t){return i.z-t.z}function i0(i,t){return t.z-i.z}var du=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},li=new ve,s0=new fe(1,1,1),nu=new dr,Sl=new Ce,rr=new jn,$o=new L,Cf=new L,r0=new L,iu=new du,Yn=new Re,El=[];function o0(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function or(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var aa=class extends Re{constructor(t,e,n=e*2,s){super(new hn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Xi(e,t,t,Un,Ti);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Xi(e,t,t,ba,_s);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Xi(e,t,t,Un,Ti);n.colorSpace=Be.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),d=new Je(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Je(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ce);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,li),this.getBoundingBoxAt(r,Sl).applyMatrix4(li),t.union(Sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,li),this.getBoundingSphereAt(r,rr).applyMatrix4(li),t.union(rr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(eu),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;li.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(s0.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(eu),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);o0(d,u,l);let p=d.itemSize;for(let g=d.count,x=c;g<x;g++){let m=l+g;for(let f=0;f<p;f++)u.setComponent(m,f,0)}u.needsUpdate=!0,u.addUpdateRange(l*p,c*p)}if(s){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,p=d;u<p;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,p=r.index,g=p.array,x=t-d;for(let m=h;m<h+u;m++)g[m]=g[m]+x;p.array.copyWithin(e,h,h+u),p.addUpdateRange(e,u),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let p in u){let g=u[p],{array:x,itemSize:m}=g;x.copyWithin(t*m,h*m,(h+d)*m),g.addUpdateRange(t*m,d*m)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Ce,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint($o.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new jn;this.getBoundingBoxAt(t,Sl),Sl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let d=c;o&&(d=o.getX(d)),$o.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared($o))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(eu);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);or(this._multiDrawCounts,s),or(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),or(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),or(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),or(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new hn,this._initializeGeometry(r));let o=this.geometry;r.index&&or(r.index.array,o.index.array);for(let a in r.attributes)or(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Yn.material=this.material,Yn.geometry.index=o.index,Yn.geometry.attributes=o.attributes,Yn.geometry.boundingBox===null&&(Yn.geometry.boundingBox=new Ce),Yn.geometry.boundingSphere===null&&(Yn.geometry.boundingSphere=new jn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=s[c];Yn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Yn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Yn.geometry.boundingBox),this.getBoundingSphereAt(c,Yn.geometry.boundingSphere),Yn.raycast(t,El);for(let d=0,u=El.length;d<u;d++){let p=El[d];p.object=this,p.batchId=a,e.push(p)}El.length=0}Yn.material=null,Yn.geometry.index=null,Yn.geometry.attributes={},Yn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,u=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data;u&&(li.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),nu.setFromProjectionMatrix(li,t.coordinateSystem));let x=0;if(this.sortObjects){li.copy(this.matrixWorld).invert(),$o.setFromMatrixPosition(n.matrixWorld).applyMatrix4(li),Cf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(li);for(let b=0,M=l.length;b<M;b++)if(l[b].visible&&l[b].active){let y=l[b].geometryIndex;this.getMatrixAt(b,li),this.getBoundingSphereAt(y,rr).applyMatrix4(li);let C=!1;if(u&&(C=!nu.intersectsSphere(rr)),!C){let A=d[y],P=r0.subVectors(rr.center,$o).dot(Cf);iu.push(A.start,A.count,P,b)}}let m=iu.list,f=this.customSort;f===null?m.sort(r.transparent?i0:n0):f.call(this,m,n);for(let b=0,M=m.length;b<M;b++){let y=m[b];c[x]=y.start*a,h[x]=y.count,g[x]=y.index,x++}iu.reset()}else for(let m=0,f=l.length;m<f;m++)if(l[m].visible&&l[m].active){let b=l[m].geometryIndex,M=!1;if(u&&(this.getMatrixAt(m,li),this.getBoundingSphereAt(b,rr).applyMatrix4(li),M=!nu.intersectsSphere(rr)),!M){let y=d[b];c[x]=y.start*a,h[x]=y.count,g[x]=m,x++}}p.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,s,r,o){this.onBeforeRender(t,null,s,r,o)}},Fs=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vl=new L,Gl=new L,Rf=new ve,Yo=new Ui,Tl=new jn,su=new L,Pf=new L,fr=class extends Nn{constructor(t=new hn,e=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vl.fromBufferAttribute(e,s-1),Gl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Gl);t.setAttribute("lineDistance",new xi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Rf.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(Rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),b=h.getX(x+1),M=wl(this,t,Yo,l,f,b,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=wl(this,t,Yo,l,x,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=wl(this,t,Yo,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=wl(this,t,Yo,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Vl.fromBufferAttribute(a,s),Gl.fromBufferAttribute(a,r),e.distanceSqToSegment(Vl,Gl,su,Pf)>n)return;su.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(su);if(!(c<t.near||c>t.far))return{distance:c,point:Pf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var If=new L,Lf=new L,ao=class extends fr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)If.fromBufferAttribute(e,s),Lf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+If.distanceTo(Lf);t.setAttribute("lineDistance",new xi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Df=new ve,fu=new Ui,Al=new jn,Cl=new L,lo=class extends Nn{constructor(t=new hn,e=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,t.ray.intersectsSphere(Al)===!1)return;Df.copy(s).invert(),fu.copy(t.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);Cl.fromBufferAttribute(d,m),Uf(Cl,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,x=p;g<x;g++)Cl.fromBufferAttribute(d,g),Uf(Cl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(i,t,e,n,s,r,o){let a=fu.distanceSqToPoint(i);if(a<e){let l=new L;fu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends ci{constructor(t,e,n=_s,s,r,o,a=Dn,l=Dn,c,h=no){if(h!==no&&h!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new so(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var mr=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let b=f*u-o;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let M=b+c*f,y=b+c*(f+1),C=b+1+c*(f+1),A=b+1+c*f;p.push(M,y,A),p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new xi(g,3)),this.setAttribute("normal",new xi(x,3)),this.setAttribute("uv",new xi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ca=class extends Fi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new fe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Bs=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var co=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var ha=class extends Fs{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Rl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function a0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:r=t,a=2*e-n;break;case cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:o=t,l=2*n-e;break;case cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+b*o[c+C]+M*o[l+C]+y*o[d+C];return r}},Xl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},$l=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rl(e,this.TimeBufferType),this.values=Rl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rl(t.times,Array),values:Rl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&a0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Fl;var Os=class extends yi{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ko;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ua=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends yi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ko;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends yi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Lp=new Kl,Ql=class{constructor(t){this.manager=t!==void 0?t:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends Nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ru=new ve,Nf=new L,Ff=new L,tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bf=new ve,Zo=new L,ou=new L,pu=class extends tc{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zo),ou.copy(n.position),ou.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ou),n.updateMatrixWorld(),s.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Bf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},fa=class extends ho{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pa=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mu=class extends tc{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ec=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var zu="\\[\\]\\.:\\/",l0=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",c0="[^"+zu.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",Hu),u0=/(WCOD+)?/.source.replace("WCOD",c0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),p0=new RegExp("^"+h0+u0+d0+f0+"$"),m0=["material","materials","bones","map"],gu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(t){let e=p0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=gu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ob=new Float32Array(1);var Of=new ve,ga=class{constructor(t,e,n=0,s=1/0){this.ray=new Ui(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(t,e=!0,n=[]){return _u(t,this,n,e),n.sort(kf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_u(t[s],this,n,e);return n.sort(kf),n}};function kf(i,t){return i.distance-t.distance}function _u(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_u(r[o],t,e,!0)}}var uo=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zf=new L,Pl=new L,si=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){zf.subVectors(t,this.start),Pl.subVectors(this.end,this.start);let n=Pl.dot(Pl),r=Pl.dot(zf)/n;return e&&(r=Te(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var _a=class extends ao{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new hn;r.setIndex(new Je(n,1)),r.setAttribute("position",new xi(s,3)),super(r,new Fs({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};var xa=class extends $i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Vu(i,t,e,n){let s=g0(n);switch(e){case Cu:return i*t;case Pu:return i*t;case Iu:return i*t*2;case Lu:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case Du:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uu:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g0(i){switch(i){case Ji:case Tu:return{byteLength:1,components:1};case fo:case wu:case po:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case _s:case fc:case Ti:return{byteLength:4,components:1};case Au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function nm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,V0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`struct PhysicalMaterial {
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
}`,__=`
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,Zx=`uniform float rotation;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:v0,alphamap_pars_fragment:b0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:w0,batching_vertex:A0,begin_vertex:C0,beginnormal_vertex:R0,bsdfs:P0,iridescence_fragment:I0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:F0,color_fragment:B0,color_pars_fragment:O0,color_pars_vertex:k0,color_vertex:z0,common:H0,cube_uv_reflection_fragment:V0,defaultnormal_vertex:G0,displacementmap_pars_vertex:W0,displacementmap_vertex:q0,emissivemap_fragment:X0,emissivemap_pars_fragment:$0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:j0,envmap_pars_fragment:K0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:e_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:u_,lights_toon_pars_fragment:d_,lights_phong_fragment:f_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:__,lights_fragment_maps:x_,lights_fragment_end:y_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:S_,map_fragment:E_,map_pars_fragment:T_,map_particle_fragment:w_,map_particle_pars_fragment:A_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:R_,morphinstance_vertex:P_,morphcolor_vertex:I_,morphnormal_vertex:L_,morphtarget_pars_vertex:D_,morphtarget_vertex:U_,normal_fragment_begin:N_,normal_fragment_maps:F_,normal_pars_fragment:B_,normal_pars_vertex:O_,normal_vertex:k_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:G_,iridescence_pars_fragment:W_,opaque_fragment:q_,packing:X_,premultiplied_alpha_fragment:$_,project_vertex:Y_,dithering_fragment:Z_,dithering_pars_fragment:J_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:K_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ox,specularmap_fragment:ax,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:_x,background_frag:xx,backgroundCube_vert:yx,backgroundCube_frag:vx,cube_vert:bx,cube_frag:Mx,depth_vert:Sx,depth_frag:Ex,distanceRGBA_vert:Tx,distanceRGBA_frag:wx,equirect_vert:Ax,equirect_frag:Cx,linedashed_vert:Rx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Ux,meshmatcap_vert:Nx,meshmatcap_frag:Fx,meshnormal_vert:Bx,meshnormal_frag:Ox,meshphong_vert:kx,meshphong_frag:zx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:Gx,meshtoon_frag:Wx,points_vert:qx,points_frag:Xx,shadow_vert:$x,shadow_frag:Yx,sprite_vert:Zx,sprite_frag:Jx},Dt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ji={basic:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Kn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Kn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Kn([Dt.points,Dt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Kn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Kn([Dt.common,Dt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Kn([Dt.sprite,Dt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Kn([Dt.common,Dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Kn([Dt.lights,Dt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ji.physical={uniforms:Kn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var qc={r:0,b:0,g:0},br=new Ni,jx=new ve;function Kx(i,t,e,n,s,r,o){let a=new fe(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,C=g(M);C===null?f(a,l):C&&C.isColor&&(f(C,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===ya)?(h===void 0&&(h=new Re(new Ns(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:vr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),br.copy(y.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(br)),h.material.toneMapped=Be.getTransfer(C.colorSpace)!==$e,(d!==C||u!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Re(new mr(2,2),new ii({name:"BackgroundMaterial",uniforms:vr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Be.getTransfer(C.colorSpace)!==$e,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,y){M.getRGB(qc,ku(i)),n.buffers.color.setClear(qc.r,qc.g,qc.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:x,addToRenderList:m,dispose:b}}function Qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,U,k,z,X){let st=!1,Q=d(z,k,U);r!==Q&&(r=Q,c(r.object)),st=p(v,z,k,X),st&&g(v,z,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(v,U,k,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,U,k){let z=k.wireframe===!0,X=n[v.id];X===void 0&&(X={},n[v.id]=X);let st=X[U.id];st===void 0&&(st={},X[U.id]=st);let Q=st[z];return Q===void 0&&(Q=u(l()),st[z]=Q),Q}function u(v){let U=[],k=[],z=[];for(let X=0;X<e;X++)U[X]=0,k[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:z,object:v,attributes:{},index:null}}function p(v,U,k,z){let X=r.attributes,st=U.attributes,Q=0,gt=k.getAttributes();for(let tt in gt)if(gt[tt].location>=0){let Bt=X[tt],jt=st[tt];if(jt===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(jt=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(jt=v.instanceColor)),Bt===void 0||Bt.attribute!==jt||jt&&Bt.data!==jt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==z}function g(v,U,k,z){let X={},st=U.attributes,Q=0,gt=k.getAttributes();for(let tt in gt)if(gt[tt].location>=0){let Bt=st[tt];Bt===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(Bt=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(Bt=v.instanceColor));let jt={};jt.attribute=Bt,Bt&&Bt.data&&(jt.data=Bt.data),X[tt]=jt,Q++}r.attributes=X,r.attributesNum=Q,r.index=z}function x(){let v=r.newAttributes;for(let U=0,k=v.length;U<k;U++)v[U]=0}function m(v){f(v,0)}function f(v,U){let k=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;k[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),X[v]!==U&&(i.vertexAttribDivisor(v,U),X[v]=U)}function b(){let v=r.newAttributes,U=r.enabledAttributes;for(let k=0,z=U.length;k<z;k++)U[k]!==v[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function M(v,U,k,z,X,st,Q){Q===!0?i.vertexAttribIPointer(v,U,k,X,st):i.vertexAttribPointer(v,U,k,z,X,st)}function y(v,U,k,z){x();let X=z.attributes,st=k.getAttributes(),Q=U.defaultAttributeValues;for(let gt in st){let tt=st[gt];if(tt.location>=0){let Et=X[gt];if(Et===void 0&&(gt==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),gt==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),Et!==void 0){let Bt=Et.normalized,jt=Et.itemSize,Ee=t.get(Et);if(Ee===void 0)continue;let Ge=Ee.buffer,ct=Ee.type,Mt=Ee.bytesPerElement,Gt=ct===i.INT||ct===i.UNSIGNED_INT||Et.gpuType===fc;if(Et.isInterleavedBufferAttribute){let Rt=Et.data,se=Rt.stride,Oe=Et.offset;if(Rt.isInstancedInterleavedBuffer){for(let oe=0;oe<tt.locationSize;oe++)f(tt.location+oe,Rt.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let oe=0;oe<tt.locationSize;oe++)m(tt.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let oe=0;oe<tt.locationSize;oe++)M(tt.location+oe,jt/tt.locationSize,ct,Bt,se*Mt,(Oe+jt/tt.locationSize*oe)*Mt,Gt)}else{if(Et.isInstancedBufferAttribute){for(let Rt=0;Rt<tt.locationSize;Rt++)f(tt.location+Rt,Et.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Rt=0;Rt<tt.locationSize;Rt++)m(tt.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Rt=0;Rt<tt.locationSize;Rt++)M(tt.location+Rt,jt/tt.locationSize,ct,Bt,jt*Mt,jt/tt.locationSize*Rt*Mt,Gt)}}else if(Q!==void 0){let Bt=Q[gt];if(Bt!==void 0)switch(Bt.length){case 2:i.vertexAttrib2fv(tt.location,Bt);break;case 3:i.vertexAttrib3fv(tt.location,Bt);break;case 4:i.vertexAttrib4fv(tt.location,Bt);break;default:i.vertexAttrib1fv(tt.location,Bt)}}}}b()}function C(){N();for(let v in n){let U=n[v];for(let k in U){let z=U[k];for(let X in z)h(z[X].object),delete z[X];delete U[k]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let U=n[v.id];for(let k in U){let z=U[k];for(let X in z)h(z[X].object),delete z[X];delete U[k]}delete n[v.id]}function P(v){for(let U in n){let k=n[U];if(k[v.id]===void 0)continue;let z=k[v.id];for(let X in z)h(z[X].object),delete z[X];delete k[v.id]}}function N(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function ty(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ey(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let N=P===po&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ji&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ti&&!N)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function ny(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,M=b*4,y=f.clippingState||null;l.value=y,y=h(g,u,M,p);for(let C=0;C!==M;++C)y[C]=e[C];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=p;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function iy(i){let t=new WeakMap;function e(o,a){return a===hc?o.mapping=_r:a===uc&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hc||a===uc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var yo=4,Dp=[.125,.215,.35,.446,.526,.582],Er=20,Gu=new pa,Up=new fe,Wu=null,qu=0,Xu=0,$u=!1,Sr=(1+Math.sqrt(5))/2,xo=1/Sr,Np=[new L(-Sr,xo,0),new L(Sr,xo,0),new L(-xo,0,Sr),new L(xo,0,Sr),new L(0,Sr,-xo),new L(0,Sr,xo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],sy=new L,bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=sy}=r;Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wu,qu,Xu),this._renderer.xr.enabled=$u,t.scissorTest=!1,Xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),$u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:po,format:Un,colorSpace:hr,depthBuffer:!1},s=Fp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ry(r)),this._blurMaterial=oy(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Gu)}_sceneToCubeUV(t,e,n,s,r){let l=new Vn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Up),d.toneMapping=Bi,d.autoClear=!1;let g=new ms({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new Re(new Ns,g),m=!1,f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Up),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let y=this._cubeSize;Xc(s,M*y,b>2?y:0,y,y),d.setRenderTarget(s),m&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_r||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Gu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Np[(s-r-1)%Np.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Re(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Er-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Er;m>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let f=[],b=0;for(let P=0;P<Er;++P){let N=P/x,S=Math.exp(-N*N/2);f.push(S),P===0?b+=S:P<m&&(b+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let y=this._sizeLods[s],C=3*y*(s>M-yo?s-M+yo:0),A=4*(this._cubeSize-y);Xc(e,C,A,3*y,2*y),l.setRenderTarget(e),l.render(d,Gu)}};function ry(i){let t=[],e=[],n=[],s=i,r=i-yo+1+Dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-yo?l=Dp[o-i+yo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),M=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,N=A>2?0:-1,S=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];b.set(S,x*g*A),M.set(u,m*g*A);let v=[A,A,A,A,A,A];y.set(v,f*g*A)}let C=new hn;C.setAttribute("position",new Je(b,x)),C.setAttribute("uv",new Je(M,m)),C.setAttribute("faceIndex",new Je(y,f)),t.push(C),s>yo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fp(i,t,e){let n=new Yi(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function oy(i,t,e){let n=new Float32Array(Er),s=new L(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:id(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Bp(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Op(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function ay(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===hc||l===uc,h=l===_r||l===xr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new bo(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new bo(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ly(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cy(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let M=0,y=b.length;M<y;M+=3){let C=b[M+0],A=b[M+1],P=b[M+2];u.push(C,A,A,P,P,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let C=M+0,A=M+1,P=M+2;u.push(C,A,A,P,P,C)}}else return;let m=new(Ou(u)?sa:ia)(u,1);m.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function hy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function uy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dy(i,t,e){let n=new WeakMap,s=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*C*4*d),P=new na(A,y,C,d);P.type=Ti,P.needsUpdate=!0;let N=M*4;for(let v=0;v<d;v++){let U=m[v],k=f[v],z=b[v],X=y*C*4*v;for(let st=0;st<U.count;st++){let Q=st*N;p===!0&&(s.fromBufferAttribute(U,st),A[X+Q+0]=s.x,A[X+Q+1]=s.y,A[X+Q+2]=s.z,A[X+Q+3]=0),g===!0&&(s.fromBufferAttribute(k,st),A[X+Q+4]=s.x,A[X+Q+5]=s.y,A[X+Q+6]=s.z,A[X+Q+7]=0),x===!0&&(s.fromBufferAttribute(z,st),A[X+Q+8]=s.x,A[X+Q+9]=s.y,A[X+Q+10]=s.z,A[X+Q+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new te(y,C)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fy(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var im=new ci,kp=new la(1,1),sm=new na,rm=new kl,om=new oa,zp=[],Hp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);function Mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function py(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),wn(e,n)}}function yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),wn(e,n)}}function vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),wn(e,n)}}function by(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function Ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function Ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kp.compareFunction=Fu,r=kp):r=im,e.setTexture2D(t||r,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rm,s)}function Iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||om,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sm,s)}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return _y;case 35674:return xy;case 35675:return yy;case 35676:return vy;case 5124:case 35670:return by;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return wy;case 36295:return Ay;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ly}}function Uy(i,t){i.uniform1fv(this.addr,t)}function Ny(i,t){let e=Mo(t,this.size,2);i.uniform2fv(this.addr,e)}function Fy(i,t){let e=Mo(t,this.size,3);i.uniform3fv(this.addr,e)}function By(i,t){let e=Mo(t,this.size,4);i.uniform4fv(this.addr,e)}function Oy(i,t){let e=Mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ky(i,t){let e=Mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zy(i,t){let e=Mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hy(i,t){i.uniform1iv(this.addr,t)}function Vy(i,t){i.uniform2iv(this.addr,t)}function Gy(i,t){i.uniform3iv(this.addr,t)}function Wy(i,t){i.uniform4iv(this.addr,t)}function qy(i,t){i.uniform1uiv(this.addr,t)}function Xy(i,t){i.uniform2uiv(this.addr,t)}function $y(i,t){i.uniform3uiv(this.addr,t)}function Yy(i,t){i.uniform4uiv(this.addr,t)}function Zy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||im,r[o])}function Jy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rm,r[o])}function jy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||om,r[o])}function Ky(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sm,r[o])}function Qy(i){switch(i){case 5126:return Uy;case 35664:return Ny;case 35665:return Fy;case 35666:return By;case 35674:return Oy;case 35675:return ky;case 35676:return zy;case 5124:case 35670:return Hy;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return qy;case 36294:return Xy;case 36295:return $y;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Ky}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dy(e.type)}},Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qy(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function qp(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qp(e,c===void 0?new Zu(a,i,t):new Ju(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ju(a),qp(e,d)),e=d}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);tv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ev=37297,nv=0;function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $p=new be;function sv(i){Be._getMatrix($p,Be.workingColorSpace,i);let t=`mat3( ${$p.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Qo:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+iv(i.getShaderSource(t),o)}else return s}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ov(i,t){let e;switch(t){case hp:e="Linear";break;case up:e="Reinhard";break;case dp:e="Cineon";break;case fp:e="ACESFilmic";break;case mp:e="AgX";break;case cc:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new L;function av(){Be.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function cv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ra(i){return i!==""}function Zp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(i){return i.replace(uv,fv)}var dv=new Map;function fv(i,t){let e=Se[t];if(e===void 0){let n=dv.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ku(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function gv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function _v(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case xr:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xr&&(t="ENVMAP_MODE_REFRACTION"),t}function yv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Su:t="ENVMAP_BLENDING_MULTIPLY";break;case lp:t="ENVMAP_BLENDING_MIX";break;case cp:t="ENVMAP_BLENDING_ADD";break}return t}function vv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gv(e),c=_v(e),h=xv(e),d=yv(e),u=vv(e),p=lv(e),g=cv(r),x=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ra).join(`
`),f.length>0&&(f+=`
`)):(m=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),f=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Se.tonemapping_pars_fragment:"",e.toneMapping!==Bi?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=Ku(o),o=Zp(o,e),o=Jp(o,e),a=Ku(a),a=Zp(a,e),a=Jp(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+m+o,y=b+f+a,C=Xp(s,s.VERTEX_SHADER,M),A=Xp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(U){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(A).trim(),st=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,A);else{let gt=Yp(s,C,"vertex"),tt=Yp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+gt+`
`+tt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||X==="")&&(Q=!1);Q&&(U.diagnostics={runnable:st,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(C),s.deleteShader(A),N=new vo(s,x),S=hv(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,ev)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var Mv=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new td(t),e.set(t,n)),n}},td=class{constructor(t){this.id=Mv++,this.code=t,this.usedTimes=0}};function Sv(i,t,e,n,s,r,o){let a=new ro,l=new Qu,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,U,k,z){let X=k.fog,st=z.geometry,Q=S.isMeshStandardMaterial?k.environment:null,gt=(S.isMeshStandardMaterial?e:t).get(S.envMap||Q),tt=gt&&gt.mapping===ya?gt.image.height:null,Et=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Bt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,jt=Bt!==void 0?Bt.length:0,Ee=0;st.morphAttributes.position!==void 0&&(Ee=1),st.morphAttributes.normal!==void 0&&(Ee=2),st.morphAttributes.color!==void 0&&(Ee=3);let Ge,ct,Mt,Gt;if(Et){let $t=ji[Et];Ge=$t.vertexShader,ct=$t.fragmentShader}else Ge=S.vertexShader,ct=S.fragmentShader,l.update(S),Mt=l.getVertexShaderID(S),Gt=l.getFragmentShaderID(S);let Rt=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Oe=z.isInstancedMesh===!0,oe=z.isBatchedMesh===!0,an=!!S.map,ke=!!S.matcap,Pe=!!gt,O=!!S.aoMap,qn=!!S.lightMap,Yt=!!S.bumpMap,yt=!!S.normalMap,Pt=!!S.displacementMap,_e=!!S.emissiveMap,Nt=!!S.metalnessMap,I=!!S.roughnessMap,E=S.anisotropy>0,Z=S.clearcoat>0,ot=S.dispersion>0,pt=S.iridescence>0,lt=S.sheen>0,zt=S.transmission>0,vt=E&&!!S.anisotropyMap,xt=Z&&!!S.clearcoatMap,Jt=Z&&!!S.clearcoatNormalMap,_t=Z&&!!S.clearcoatRoughnessMap,Ht=pt&&!!S.iridescenceMap,ne=pt&&!!S.iridescenceThicknessMap,re=lt&&!!S.sheenColorMap,Ot=lt&&!!S.sheenRoughnessMap,xe=!!S.specularMap,le=!!S.specularColorMap,Le=!!S.specularIntensityMap,V=zt&&!!S.transmissionMap,wt=zt&&!!S.thicknessMap,Y=!!S.gradientMap,it=!!S.alphaMap,Ut=S.alphaTest>0,It=!!S.alphaHash,me=!!S.extensions,Qe=Bi;S.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let tn={shaderID:Et,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:ct,defines:S.defines,customVertexShaderID:Mt,customFragmentShaderID:Gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:oe,batchingColor:oe&&z._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&z.instanceColor!==null,instancingMorph:Oe&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:hr,alphaToCoverage:!!S.alphaToCoverage,map:an,matcap:ke,envMap:Pe,envMapMode:Pe&&gt.mapping,envMapCubeUVHeight:tt,aoMap:O,lightMap:qn,bumpMap:Yt,normalMap:yt,displacementMap:u&&Pt,emissiveMap:_e,normalMapObjectSpace:yt&&S.normalMapType===xp,normalMapTangentSpace:yt&&S.normalMapType===Nu,metalnessMap:Nt,roughnessMap:I,anisotropy:E,anisotropyMap:vt,clearcoat:Z,clearcoatMap:xt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:_t,dispersion:ot,iridescence:pt,iridescenceMap:Ht,iridescenceThicknessMap:ne,sheen:lt,sheenColorMap:re,sheenRoughnessMap:Ot,specularMap:xe,specularColorMap:le,specularIntensityMap:Le,transmission:zt,transmissionMap:V,thicknessMap:wt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===lr&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:Ut,alphaHash:It,combine:S.combine,mapUv:an&&x(S.map.channel),aoMapUv:O&&x(S.aoMap.channel),lightMapUv:qn&&x(S.lightMap.channel),bumpMapUv:Yt&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:Pt&&x(S.displacementMap.channel),emissiveMapUv:_e&&x(S.emissiveMap.channel),metalnessMapUv:Nt&&x(S.metalnessMap.channel),roughnessMapUv:I&&x(S.roughnessMap.channel),anisotropyMapUv:vt&&x(S.anisotropyMap.channel),clearcoatMapUv:xt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:re&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(S.sheenRoughnessMap.channel),specularMapUv:xe&&x(S.specularMap.channel),specularColorMapUv:le&&x(S.specularColorMap.channel),specularIntensityMapUv:Le&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:wt&&x(S.thicknessMap.channel),alphaMapUv:it&&x(S.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(yt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!st.attributes.uv&&(an||it),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:se,skinning:z.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:jt,morphTextureStride:Ee,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:an&&S.map.isVideoTexture===!0&&Be.getTransfer(S.map.colorSpace)===$e,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&Be.getTransfer(S.emissiveMap.colorSpace)===$e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fn,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&S.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)v.push(U),v.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(b(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let v=g[S.type],U;if(v){let k=ji[v];U=Ip.clone(k.uniforms)}else U=S.uniforms;return U}function C(S,v){let U;for(let k=0,z=h.length;k<z;k++){let X=h[k];if(X.cacheKey===v){U=X,++U.usedTimes;break}}return U===void 0&&(U=new bv(i,v,S,r),h.push(U)),U}function A(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:N}}function Ev(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Tv),n.length>1&&n.sort(u||Qp),s.length>1&&s.sort(u||Qp)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new fe};break;case"SpotLight":e={position:new L,direction:new L,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rv=0;function Pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iv(i){let t=new Av,e=Cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ve,o=new ve;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,M=0,y=0,C=0,A=0,P=0;c.sort(Pv);for(let S=0,v=c.length;S<v;S++){let U=c[S],k=U.color,z=U.intensity,X=U.distance,st=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=k.r*z,d+=k.g*z,u+=k.b*z;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(U.sh.coefficients[Q],z);P++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let gt=U.shadow,tt=e.get(U);tt.shadowIntensity=gt.intensity,tt.shadowBias=gt.bias,tt.shadowNormalBias=gt.normalBias,tt.shadowRadius=gt.radius,tt.shadowMapSize=gt.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=U.shadow.matrix,b++}n.directional[p]=Q,p++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(k).multiplyScalar(z),Q.distance=X,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[x]=Q;let gt=U.shadow;if(U.map&&(n.spotLightMap[C]=U.map,C++,gt.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[x]=gt.matrix,U.castShadow){let tt=e.get(U);tt.shadowIntensity=gt.intensity,tt.shadowBias=gt.bias,tt.shadowNormalBias=gt.normalBias,tt.shadowRadius=gt.radius,tt.shadowMapSize=gt.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=st,y++}x++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(k).multiplyScalar(z),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=Q,m++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let gt=U.shadow,tt=e.get(U);tt.shadowIntensity=gt.intensity,tt.shadowBias=gt.bias,tt.shadowNormalBias=gt.normalBias,tt.shadowRadius=gt.radius,tt.shadowMapSize=gt.mapSize,tt.shadowCameraNear=gt.camera.near,tt.shadowCameraFar=gt.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=U.shadow.matrix,M++}n.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(z),Q.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[f]=Q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==b||N.numPointShadows!==M||N.numSpotShadows!==y||N.numSpotMaps!==C||N.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,N.directionalLength=p,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=b,N.numPointShadows=M,N.numSpotShadows=y,N.numSpotMaps=C,N.numLightProbes=P,n.version=Rv++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function em(i){let t=new Iv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new em(i),t.set(s,[a])):r>=o.length?(a=new em(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`;function Nv(i,t,e){let n=new dr,s=new te,r=new te,o=new Xe,a=new co({depthPacking:Wc}),l=new Wl,c={},h=e.maxTextureSize,d={[Ei]:En,[En]:Ei,[Fn]:Fn},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let f=this.type;this.render=function(A,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gs),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=f!==Zi&&this.type===Zi,X=f===Zi&&this.type!==Zi;for(let st=0,Q=A.length;st<Q;st++){let gt=A[st],tt=gt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",gt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Et=tt.getFrameExtents();if(s.multiply(Et),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Et.x),s.x=r.x*Et.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Et.y),s.y=r.y*Et.y,tt.mapSize.y=r.y)),tt.map===null||z===!0||X===!0){let jt=this.type!==Zi?{minFilter:Dn,magFilter:Dn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Yi(s.x,s.y,jt),tt.map.texture.name=gt.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let Bt=tt.getViewportCount();for(let jt=0;jt<Bt;jt++){let Ee=tt.getViewport(jt);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),k.viewport(o),tt.updateMatrices(gt,jt),n=tt.getFrustum(),y(P,N,tt.camera,gt,this.type)}tt.isPointLightShadow!==!0&&this.type===Zi&&b(tt,N),tt.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,U)};function b(A,P){let N=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,N,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,N,p,x,null)}function M(A,P,N,S){let v=null,U=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)v=U;else if(v=N.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let k=v.uuid,z=P.uuid,X=c[k];X===void 0&&(X={},c[k]=X);let st=X[z];st===void 0&&(st=v.clone(),X[z]=st,P.addEventListener("dispose",C)),v=st}if(v.visible=P.visible,v.wireframe=P.wireframe,S===Zi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:d[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=i.properties.get(v);k.light=N}return v}function y(A,P,N,S,v){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Zi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let z=t.update(A),X=A.material;if(Array.isArray(X)){let st=z.groups;for(let Q=0,gt=st.length;Q<gt;Q++){let tt=st[Q],Et=X[tt.materialIndex];if(Et&&Et.visible){let Bt=M(A,Et,S,v);A.onBeforeShadow(i,A,P,N,z,Bt,tt),i.renderBufferDirect(N,null,z,Bt,A,tt),A.onAfterShadow(i,A,P,N,z,Bt,tt)}}}else if(X.visible){let st=M(A,X,S,v);A.onBeforeShadow(i,A,P,N,z,st,null),i.renderBufferDirect(N,null,z,st,A,null),A.onAfterShadow(i,A,P,N,z,st,null)}}let k=A.children;for(let z=0,X=k.length;z<X;z++)y(k[z],P,N,S,v)}function C(A){A.target.removeEventListener("dispose",C);for(let N in c){let S=c[N],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Fv={[nc]:ic,[sc]:ac,[rc]:lc,[cr]:oc,[ic]:nc,[ac]:sc,[lc]:rc,[oc]:cr};function Bv(i,t){function e(){let V=!1,wt=new Xe,Y=null,it=new Xe(0,0,0,0);return{setMask:function(Ut){Y!==Ut&&!V&&(i.colorMask(Ut,Ut,Ut,Ut),Y=Ut)},setLocked:function(Ut){V=Ut},setClear:function(Ut,It,me,Qe,tn){tn===!0&&(Ut*=Qe,It*=Qe,me*=Qe),wt.set(Ut,It,me,Qe),it.equals(wt)===!1&&(i.clearColor(Ut,It,me,Qe),it.copy(wt))},reset:function(){V=!1,Y=null,it.set(-1,0,0,0)}}}function n(){let V=!1,wt=!1,Y=null,it=null,Ut=null;return{setReversed:function(It){if(wt!==It){let me=t.get("EXT_clip_control");It?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),wt=It;let Qe=Ut;Ut=null,this.setClear(Qe)}},getReversed:function(){return wt},setTest:function(It){It?Rt(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(It){Y!==It&&!V&&(i.depthMask(It),Y=It)},setFunc:function(It){if(wt&&(It=Fv[It]),it!==It){switch(It){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=It}},setLocked:function(It){V=It},setClear:function(It){Ut!==It&&(wt&&(It=1-It),i.clearDepth(It),Ut=It)},reset:function(){V=!1,Y=null,it=null,Ut=null,wt=!1}}}function s(){let V=!1,wt=null,Y=null,it=null,Ut=null,It=null,me=null,Qe=null,tn=null;return{setTest:function($t){V||($t?Rt(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function($t){wt!==$t&&!V&&(i.stencilMask($t),wt=$t)},setFunc:function($t,oi,di){(Y!==$t||it!==oi||Ut!==di)&&(i.stencilFunc($t,oi,di),Y=$t,it=oi,Ut=di)},setOp:function($t,oi,di){(It!==$t||me!==oi||Qe!==di)&&(i.stencilOp($t,oi,di),It=$t,me=oi,Qe=di)},setLocked:function($t){V=$t},setClear:function($t){tn!==$t&&(i.clearStencil($t),tn=$t)},reset:function(){V=!1,wt=null,Y=null,it=null,Ut=null,It=null,me=null,Qe=null,tn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,y=null,C=null,A=null,P=new fe(0,0,0),N=0,S=!1,v=null,U=null,k=null,z=null,X=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,gt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Q=gt>=1):tt.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Q=gt>=2);let Et=null,Bt={},jt=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Ge=new Xe().fromArray(jt),ct=new Xe().fromArray(Ee);function Mt(V,wt,Y,it){let Ut=new Uint8Array(4),It=i.createTexture();i.bindTexture(V,It),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<Y;me++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(wt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return It}let Gt={};Gt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Rt(i.DEPTH_TEST),o.setFunc(cr),Yt(!1),yt(xu),Rt(i.CULL_FACE),O(gs);function Rt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function se(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Oe(V,wt){return d[V]!==wt?(i.bindFramebuffer(V,wt),d[V]=wt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=wt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function oe(V,wt){let Y=p,it=!1;if(V){Y=u.get(wt),Y===void 0&&(Y=[],u.set(wt,Y));let Ut=V.textures;if(Y.length!==Ut.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let It=0,me=Ut.length;It<me;It++)Y[It]=i.COLOR_ATTACHMENT0+It;Y.length=Ut.length,it=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,it=!0);it&&i.drawBuffers(Y)}function an(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let ke={[Us]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Xf]:i.FUNC_REVERSE_SUBTRACT};ke[$f]=i.MIN,ke[Yf]=i.MAX;let Pe={[Zf]:i.ZERO,[Jf]:i.ONE,[jf]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[ep]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[tp]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[rp]:i.ONE_MINUS_CONSTANT_COLOR,[op]:i.CONSTANT_ALPHA,[ap]:i.ONE_MINUS_CONSTANT_ALPHA};function O(V,wt,Y,it,Ut,It,me,Qe,tn,$t){if(V===gs){x===!0&&(se(i.BLEND),x=!1);return}if(x===!1&&(Rt(i.BLEND),x=!0),V!==Wf){if(V!==m||$t!==S){if((f!==Us||y!==Us)&&(i.blendEquation(i.FUNC_ADD),f=Us,y=Us),$t)switch(V){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,M=null,C=null,A=null,P.set(0,0,0),N=0,m=V,S=$t}return}Ut=Ut||wt,It=It||Y,me=me||it,(wt!==f||Ut!==y)&&(i.blendEquationSeparate(ke[wt],ke[Ut]),f=wt,y=Ut),(Y!==b||it!==M||It!==C||me!==A)&&(i.blendFuncSeparate(Pe[Y],Pe[it],Pe[It],Pe[me]),b=Y,M=it,C=It,A=me),(Qe.equals(P)===!1||tn!==N)&&(i.blendColor(Qe.r,Qe.g,Qe.b,tn),P.copy(Qe),N=tn),m=V,S=!1}function qn(V,wt){V.side===Fn?se(i.CULL_FACE):Rt(i.CULL_FACE);let Y=V.side===En;wt&&(Y=!Y),Yt(Y),V.blending===lr&&V.transparent===!1?O(gs):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let it=V.stencilWrite;a.setTest(it),it&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function yt(V){V!==Hf?(Rt(i.CULL_FACE),V!==U&&(V===xu?i.cullFace(i.BACK):V===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),U=V}function Pt(V){V!==k&&(Q&&i.lineWidth(V),k=V)}function _e(V,wt,Y){V?(Rt(i.POLYGON_OFFSET_FILL),(z!==wt||X!==Y)&&(i.polygonOffset(wt,Y),z=wt,X=Y)):se(i.POLYGON_OFFSET_FILL)}function Nt(V){V?Rt(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function I(V){V===void 0&&(V=i.TEXTURE0+st-1),Et!==V&&(i.activeTexture(V),Et=V)}function E(V,wt,Y){Y===void 0&&(Et===null?Y=i.TEXTURE0+st-1:Y=Et);let it=Bt[Y];it===void 0&&(it={type:void 0,texture:void 0},Bt[Y]=it),(it.type!==V||it.texture!==wt)&&(Et!==Y&&(i.activeTexture(Y),Et=Y),i.bindTexture(V,wt||Gt[V]),it.type=V,it.texture=wt)}function Z(){let V=Bt[Et];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(V){Ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ge.copy(V))}function Ot(V){ct.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ct.copy(V))}function xe(V,wt){let Y=c.get(wt);Y===void 0&&(Y=new WeakMap,c.set(wt,Y));let it=Y.get(V);it===void 0&&(it=i.getUniformBlockIndex(wt,V.name),Y.set(V,it))}function le(V,wt){let it=c.get(wt).get(V);l.get(wt)!==it&&(i.uniformBlockBinding(wt,it,V.__bindingPointIndex),l.set(wt,it))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Et=null,Bt={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,y=null,C=null,A=null,P=new fe(0,0,0),N=0,S=!1,v=null,U=null,k=null,z=null,X=null,Ge.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Rt,disable:se,bindFramebuffer:Oe,drawBuffers:oe,useProgram:an,setBlending:O,setMaterial:qn,setFlipSided:Yt,setCullFace:yt,setLineWidth:Pt,setPolygonOffset:_e,setScissorTest:Nt,activeTexture:I,bindTexture:E,unbindTexture:Z,compressedTexImage2D:ot,compressedTexImage3D:pt,texImage2D:Ht,texImage3D:ne,updateUBOMapping:xe,uniformBlockBinding:le,texStorage2D:Jt,texStorage3D:_t,texSubImage2D:lt,texSubImage3D:zt,compressedTexSubImage2D:vt,compressedTexSubImage3D:xt,scissor:re,viewport:Ot,reset:Le}}function Ov(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return p?new OffscreenCanvas(I,E):ea("canvas")}function x(I,E,Z){let ot=1,pt=Nt(I);if((pt.width>Z||pt.height>Z)&&(ot=Z/Math.max(pt.width,pt.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(ot*pt.width),zt=Math.floor(ot*pt.height);d===void 0&&(d=g(lt,zt));let vt=E?g(lt,zt):d;return vt.width=lt,vt.height=zt,vt.getContext("2d").drawImage(I,0,0,lt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+lt+"x"+zt+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,E,Z,ot,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let lt=E;if(E===i.RED&&(Z===i.FLOAT&&(lt=i.R32F),Z===i.HALF_FLOAT&&(lt=i.R16F),Z===i.UNSIGNED_BYTE&&(lt=i.R8)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(lt=i.R8UI),Z===i.UNSIGNED_SHORT&&(lt=i.R16UI),Z===i.UNSIGNED_INT&&(lt=i.R32UI),Z===i.BYTE&&(lt=i.R8I),Z===i.SHORT&&(lt=i.R16I),Z===i.INT&&(lt=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(lt=i.RG32F),Z===i.HALF_FLOAT&&(lt=i.RG16F),Z===i.UNSIGNED_BYTE&&(lt=i.RG8)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Z===i.UNSIGNED_INT&&(lt=i.RG32UI),Z===i.BYTE&&(lt=i.RG8I),Z===i.SHORT&&(lt=i.RG16I),Z===i.INT&&(lt=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Z===i.UNSIGNED_INT&&(lt=i.RGB32UI),Z===i.BYTE&&(lt=i.RGB8I),Z===i.SHORT&&(lt=i.RGB16I),Z===i.INT&&(lt=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Z===i.BYTE&&(lt=i.RGBA8I),Z===i.SHORT&&(lt=i.RGBA16I),Z===i.INT&&(lt=i.RGBA32I)),E===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),E===i.RGBA){let zt=pt?Qo:Be.getTransfer(ot);Z===i.FLOAT&&(lt=i.RGBA32F),Z===i.HALF_FLOAT&&(lt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(lt=zt===$e?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(I,E){let Z;return I?E===null||E===_s||E===mo?Z=i.DEPTH24_STENCIL8:E===Ti?Z=i.DEPTH32F_STENCIL8:E===fo&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===mo?Z=i.DEPTH_COMPONENT24:E===Ti?Z=i.DEPTH_COMPONENT32F:E===fo&&(Z=i.DEPTH_COMPONENT16),Z}function C(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dn&&I.minFilter!==Di?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=I.target;E.removeEventListener("dispose",A),N(E),E.isVideoTexture&&h.delete(E)}function P(I){let E=I.target;E.removeEventListener("dispose",P),v(E)}function N(I){let E=n.get(I);if(E.__webglInit===void 0)return;let Z=I.source,ot=u.get(Z);if(ot){let pt=ot[E.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&S(I),Object.keys(ot).length===0&&u.delete(Z)}n.remove(I)}function S(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let Z=I.source,ot=u.get(Z);delete ot[E.__cacheKey],o.memory.textures--}function v(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let pt=0;pt<E.__webglFramebuffer[ot].length;pt++)i.deleteFramebuffer(E.__webglFramebuffer[ot][pt]);else i.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[ot]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Z=I.textures;for(let ot=0,pt=Z.length;ot<pt;ot++){let lt=n.get(Z[ot]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Z[ot])}n.remove(I)}let U=0;function k(){U=0}function z(){let I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function X(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function st(I,E){let Z=n.get(I);if(I.isVideoTexture&&Pt(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){let ot=I.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(Z,I,E);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function Q(I,E){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){ct(Z,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function gt(I,E){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){ct(Z,I,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function tt(I,E){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Mt(Z,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let Et={[Ul]:i.REPEAT,[Ds]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},Bt={[Dn]:i.NEAREST,[gp]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Di]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[Vs]:i.LINEAR_MIPMAP_LINEAR},jt={[yp]:i.NEVER,[Tp]:i.ALWAYS,[vp]:i.LESS,[Fu]:i.LEQUAL,[bp]:i.EQUAL,[Ep]:i.GEQUAL,[Mp]:i.GREATER,[Sp]:i.NOTEQUAL};function Ee(I,E){if(E.type===Ti&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Di||E.magFilter===dc||E.magFilter===va||E.magFilter===Vs||E.minFilter===Di||E.minFilter===dc||E.minFilter===va||E.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Et[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Et[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Et[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Bt[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Bt[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,jt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dn||E.minFilter!==va&&E.minFilter!==Vs||E.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ge(I,E){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A));let ot=E.source,pt=u.get(ot);pt===void 0&&(pt={},u.set(ot,pt));let lt=X(E);if(lt!==I.__cacheKey){pt[lt]===void 0&&(pt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pt[lt].usedTimes++;let zt=pt[I.__cacheKey];zt!==void 0&&(pt[I.__cacheKey].usedTimes--,zt.usedTimes===0&&S(E)),I.__cacheKey=lt,I.__webglTexture=pt[lt].texture}return Z}function ct(I,E,Z){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let pt=Ge(I,E),lt=E.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+Z);let zt=n.get(lt);if(lt.version!==zt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Z);let vt=Be.getPrimaries(Be.workingColorSpace),xt=E.colorSpace===xs?null:Be.getPrimaries(E.colorSpace),Jt=E.colorSpace===xs||vt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let _t=x(E.image,!1,s.maxTextureSize);_t=_e(E,_t);let Ht=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),re=M(E.internalFormat,Ht,ne,E.colorSpace,E.isVideoTexture);Ee(ot,E);let Ot,xe=E.mipmaps,le=E.isVideoTexture!==!0,Le=zt.__version===void 0||pt===!0,V=lt.dataReady,wt=C(E,_t);if(E.isDepthTexture)re=y(E.format===go,E.type),Le&&(le?e.texStorage2D(i.TEXTURE_2D,1,re,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,re,_t.width,_t.height,0,Ht,ne,null));else if(E.isDataTexture)if(xe.length>0){le&&Le&&e.texStorage2D(i.TEXTURE_2D,wt,re,xe[0].width,xe[0].height);for(let Y=0,it=xe.length;Y<it;Y++)Ot=xe[Y],le?V&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ot.width,Ot.height,Ht,ne,Ot.data):e.texImage2D(i.TEXTURE_2D,Y,re,Ot.width,Ot.height,0,Ht,ne,Ot.data);E.generateMipmaps=!1}else le?(Le&&e.texStorage2D(i.TEXTURE_2D,wt,re,_t.width,_t.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ht,ne,_t.data)):e.texImage2D(i.TEXTURE_2D,0,re,_t.width,_t.height,0,Ht,ne,_t.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,re,xe[0].width,xe[0].height,_t.depth);for(let Y=0,it=xe.length;Y<it;Y++)if(Ot=xe[Y],E.format!==Un)if(Ht!==null)if(le){if(V)if(E.layerUpdates.size>0){let Ut=Vu(Ot.width,Ot.height,E.format,E.type);for(let It of E.layerUpdates){let me=Ot.data.subarray(It*Ut/Ot.data.BYTES_PER_ELEMENT,(It+1)*Ut/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,It,Ot.width,Ot.height,1,Ht,me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ot.width,Ot.height,_t.depth,Ht,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,re,Ot.width,Ot.height,_t.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ot.width,Ot.height,_t.depth,Ht,ne,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,re,Ot.width,Ot.height,_t.depth,0,Ht,ne,Ot.data)}else{le&&Le&&e.texStorage2D(i.TEXTURE_2D,wt,re,xe[0].width,xe[0].height);for(let Y=0,it=xe.length;Y<it;Y++)Ot=xe[Y],E.format!==Un?Ht!==null?le?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Ot.width,Ot.height,Ht,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,re,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?V&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ot.width,Ot.height,Ht,ne,Ot.data):e.texImage2D(i.TEXTURE_2D,Y,re,Ot.width,Ot.height,0,Ht,ne,Ot.data)}else if(E.isDataArrayTexture)if(le){if(Le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,re,_t.width,_t.height,_t.depth),V)if(E.layerUpdates.size>0){let Y=Vu(_t.width,_t.height,E.format,E.type);for(let it of E.layerUpdates){let Ut=_t.data.subarray(it*Y/_t.data.BYTES_PER_ELEMENT,(it+1)*Y/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,_t.width,_t.height,1,Ht,ne,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ht,ne,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,re,_t.width,_t.height,_t.depth,0,Ht,ne,_t.data);else if(E.isData3DTexture)le?(Le&&e.texStorage3D(i.TEXTURE_3D,wt,re,_t.width,_t.height,_t.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ht,ne,_t.data)):e.texImage3D(i.TEXTURE_3D,0,re,_t.width,_t.height,_t.depth,0,Ht,ne,_t.data);else if(E.isFramebufferTexture){if(Le)if(le)e.texStorage2D(i.TEXTURE_2D,wt,re,_t.width,_t.height);else{let Y=_t.width,it=_t.height;for(let Ut=0;Ut<wt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,re,Y,it,0,Ht,ne,null),Y>>=1,it>>=1}}else if(xe.length>0){if(le&&Le){let Y=Nt(xe[0]);e.texStorage2D(i.TEXTURE_2D,wt,re,Y.width,Y.height)}for(let Y=0,it=xe.length;Y<it;Y++)Ot=xe[Y],le?V&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ht,ne,Ot):e.texImage2D(i.TEXTURE_2D,Y,re,Ht,ne,Ot);E.generateMipmaps=!1}else if(le){if(Le){let Y=Nt(_t);e.texStorage2D(i.TEXTURE_2D,wt,re,Y.width,Y.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,ne,_t)}else e.texImage2D(i.TEXTURE_2D,0,re,Ht,ne,_t);m(E)&&f(ot),zt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Mt(I,E,Z){if(E.image.length!==6)return;let ot=Ge(I,E),pt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let lt=n.get(pt);if(pt.version!==lt.__version||ot===!0){e.activeTexture(i.TEXTURE0+Z);let zt=Be.getPrimaries(Be.workingColorSpace),vt=E.colorSpace===xs?null:Be.getPrimaries(E.colorSpace),xt=E.colorSpace===xs||zt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,_t=E.image[0]&&E.image[0].isDataTexture,Ht=[];for(let it=0;it<6;it++)!Jt&&!_t?Ht[it]=x(E.image[it],!0,s.maxCubemapSize):Ht[it]=_t?E.image[it].image:E.image[it],Ht[it]=_e(E,Ht[it]);let ne=Ht[0],re=r.convert(E.format,E.colorSpace),Ot=r.convert(E.type),xe=M(E.internalFormat,re,Ot,E.colorSpace),le=E.isVideoTexture!==!0,Le=lt.__version===void 0||ot===!0,V=pt.dataReady,wt=C(E,ne);Ee(i.TEXTURE_CUBE_MAP,E);let Y;if(Jt){le&&Le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,xe,ne.width,ne.height);for(let it=0;it<6;it++){Y=Ht[it].mipmaps;for(let Ut=0;Ut<Y.length;Ut++){let It=Y[Ut];E.format!==Un?re!==null?le?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,It.width,It.height,re,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,xe,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,It.width,It.height,re,Ot,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,xe,It.width,It.height,0,re,Ot,It.data)}}}else{if(Y=E.mipmaps,le&&Le){Y.length>0&&wt++;let it=Nt(Ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,xe,it.width,it.height)}for(let it=0;it<6;it++)if(_t){le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ht[it].width,Ht[it].height,re,Ot,Ht[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,xe,Ht[it].width,Ht[it].height,0,re,Ot,Ht[it].data);for(let Ut=0;Ut<Y.length;Ut++){let me=Y[Ut].image[it].image;le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,me.width,me.height,re,Ot,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,xe,me.width,me.height,0,re,Ot,me.data)}}else{le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,re,Ot,Ht[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,xe,re,Ot,Ht[it]);for(let Ut=0;Ut<Y.length;Ut++){let It=Y[Ut];le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,re,Ot,It.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,xe,re,Ot,It.image[it])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),lt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Gt(I,E,Z,ot,pt,lt){let zt=r.convert(Z.format,Z.colorSpace),vt=r.convert(Z.type),xt=M(Z.internalFormat,zt,vt,Z.colorSpace),Jt=n.get(E),_t=n.get(Z);if(_t.__renderTarget=E,!Jt.__hasExternalTextures){let Ht=Math.max(1,E.width>>lt),ne=Math.max(1,E.height>>lt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,lt,xt,Ht,ne,E.depth,0,zt,vt,null):e.texImage2D(pt,lt,xt,Ht,ne,0,zt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,pt,_t.__webglTexture,0,Yt(E)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,pt,_t.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(I,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ot=E.depthTexture,pt=ot&&ot.isDepthTexture?ot.type:null,lt=y(E.stencilBuffer,pt),zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Yt(E);yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,lt,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{let ot=E.textures;for(let pt=0;pt<ot.length;pt++){let lt=ot[pt],zt=r.convert(lt.format,lt.colorSpace),vt=r.convert(lt.type),xt=M(lt.internalFormat,zt,vt,lt.colorSpace),Jt=Yt(E);Z&&yt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,xt,E.width,E.height):yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(E.depthTexture);ot.__renderTarget=E,(!ot.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),st(E.depthTexture,0);let pt=ot.__webglTexture,lt=Yt(E);if(E.depthTexture.format===no)yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(E.depthTexture.format===go)yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function Oe(I){let E=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let pt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",pt)};ot.addEventListener("dispose",pt),E.__depthDisposeCallback=pt}E.__boundDepthTexture=ot}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");se(E.__webglFramebuffer,I)}else if(Z){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),Rt(E.__webglDepthbuffer[ot],I,!1);else{let pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Rt(E.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(I,E,Z){let ot=n.get(I);E!==void 0&&Gt(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Oe(I)}function an(I){let E=I.texture,Z=n.get(I),ot=n.get(E);I.addEventListener("dispose",P);let pt=I.textures,lt=I.isWebGLCubeRenderTarget===!0,zt=pt.length>1;if(zt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,o.memory.textures++),lt){Z.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[vt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)Z.__webglFramebuffer[vt][xt]=i.createFramebuffer()}else Z.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let vt=0;vt<E.mipmaps.length;vt++)Z.__webglFramebuffer[vt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(zt)for(let vt=0,xt=pt.length;vt<xt;vt++){let Jt=n.get(pt[vt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&yt(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let vt=0;vt<pt.length;vt++){let xt=pt[vt];Z.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[vt]);let Jt=r.convert(xt.format,xt.colorSpace),_t=r.convert(xt.type),Ht=M(xt.internalFormat,Jt,_t,xt.colorSpace,I.isXRRenderTarget===!0),ne=Yt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Ht,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,E);for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)Gt(Z.__webglFramebuffer[vt][xt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,xt);else Gt(Z.__webglFramebuffer[vt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let vt=0,xt=pt.length;vt<xt;vt++){let Jt=pt[vt],_t=n.get(Jt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),Ee(i.TEXTURE_2D,Jt),Gt(Z.__webglFramebuffer,I,Jt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(Jt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),Ee(vt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)Gt(Z.__webglFramebuffer[xt],I,E,i.COLOR_ATTACHMENT0,vt,xt);else Gt(Z.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,vt,0);m(E)&&f(vt),e.unbindTexture()}I.depthBuffer&&Oe(I)}function ke(I){let E=I.textures;for(let Z=0,ot=E.length;Z<ot;Z++){let pt=E[Z];if(m(pt)){let lt=b(I),zt=n.get(pt).__webglTexture;e.bindTexture(lt,zt),f(lt),e.unbindTexture()}}}let Pe=[],O=[];function qn(I){if(I.samples>0){if(yt(I)===!1){let E=I.textures,Z=I.width,ot=I.height,pt=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(I),vt=E.length>1;if(vt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[xt]);let Jt=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,Z,ot,0,0,Z,ot,pt,i.NEAREST),l===!0&&(Pe.length=0,O.length=0,Pe.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pe.push(lt),O.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[xt]);let Jt=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Yt(I){return Math.min(s.maxSamples,I.samples)}function yt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function _e(I,E){let Z=I.colorSpace,ot=I.format,pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==hr&&Z!==xs&&(Be.getTransfer(Z)===$e?(ot!==Un||pt!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function Nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=st,this.setTexture2DArray=Q,this.setTexture3D=gt,this.setTextureCube=tt,this.rebindTextures=oe,this.setupRenderTarget=an,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=qn,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=yt}function kv(i,t){function e(n,s=xs){let r,o=Be.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.BYTE;if(n===wu)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===po)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Ru)return i.RGB;if(n===Un)return i.RGBA;if(n===Pu)return i.LUMINANCE;if(n===Iu)return i.LUMINANCE_ALPHA;if(n===no)return i.DEPTH_COMPONENT;if(n===go)return i.DEPTH_STENCIL;if(n===Lu)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===Ea||n===Ta)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===yc||n===vc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===wc||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===kc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uu||n===Hc||n===Vc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ci,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:zv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new mr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=new ed,m=e.getContextAttributes(),f=null,b=null,M=[],y=[],C=new te,A=null,P=new Vn;P.viewport=new Xe;let N=new Vn;N.viewport=new Xe;let S=[P,N],v=new ec,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Mt=M[ct];return Mt===void 0&&(Mt=new oo,M[ct]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Mt=M[ct];return Mt===void 0&&(Mt=new oo,M[ct]=Mt),Mt.getGripSpace()},this.getHand=function(ct){let Mt=M[ct];return Mt===void 0&&(Mt=new oo,M[ct]=Mt),Mt.getHandSpace()};function z(ct){let Mt=y.indexOf(ct.inputSource);if(Mt===-1)return;let Gt=M[Mt];Gt!==void 0&&(Gt.update(ct.inputSource,ct.frame,c||o),Gt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",st);for(let ct=0;ct<M.length;ct++){let Mt=y[ct];Mt!==null&&(y[ct]=null,M[ct].disconnect(Mt))}U=null,k=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,b=null,Ge.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,Rt=null,se=null;m.depth&&(se=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=m.stencil?go:no,Rt=m.stencil?mo:_s);let Oe={colorFormat:e.RGBA8,depthFormat:se,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Yi(u.textureWidth,u.textureHeight,{format:Un,type:Ji,depthTexture:new la(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Yi(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(ct){for(let Mt=0;Mt<ct.removed.length;Mt++){let Gt=ct.removed[Mt],Rt=y.indexOf(Gt);Rt>=0&&(y[Rt]=null,M[Rt].disconnect(Gt))}for(let Mt=0;Mt<ct.added.length;Mt++){let Gt=ct.added[Mt],Rt=y.indexOf(Gt);if(Rt===-1){for(let Oe=0;Oe<M.length;Oe++)if(Oe>=y.length){y.push(Gt),Rt=Oe;break}else if(y[Oe]===null){y[Oe]=Gt,Rt=Oe;break}if(Rt===-1)break}let se=M[Rt];se&&se.connect(Gt)}}let Q=new L,gt=new L;function tt(ct,Mt,Gt){Q.setFromMatrixPosition(Mt.matrixWorld),gt.setFromMatrixPosition(Gt.matrixWorld);let Rt=Q.distanceTo(gt),se=Mt.projectionMatrix.elements,Oe=Gt.projectionMatrix.elements,oe=se[14]/(se[10]-1),an=se[14]/(se[10]+1),ke=(se[9]+1)/se[5],Pe=(se[9]-1)/se[5],O=(se[8]-1)/se[0],qn=(Oe[8]+1)/Oe[0],Yt=oe*O,yt=oe*qn,Pt=Rt/(-O+qn),_e=Pt*-O;if(Mt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(_e),ct.translateZ(Pt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),se[10]===-1)ct.projectionMatrix.copy(Mt.projectionMatrix),ct.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{let Nt=oe+Pt,I=an+Pt,E=Yt-_e,Z=yt+(Rt-_e),ot=ke*an/I*Nt,pt=Pe*an/I*Nt;ct.projectionMatrix.makePerspective(E,Z,ot,pt,Nt,I),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function Et(ct,Mt){Mt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Mt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Mt=ct.near,Gt=ct.far;x.texture!==null&&(x.depthNear>0&&(Mt=x.depthNear),x.depthFar>0&&(Gt=x.depthFar)),v.near=N.near=P.near=Mt,v.far=N.far=P.far=Gt,(U!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),U=v.near,k=v.far),P.layers.mask=ct.layers.mask|2,N.layers.mask=ct.layers.mask|4,v.layers.mask=P.layers.mask|N.layers.mask;let Rt=ct.parent,se=v.cameras;Et(v,Rt);for(let Oe=0;Oe<se.length;Oe++)Et(se[Oe],Rt);se.length===2?tt(v,P,N):v.projectionMatrix.copy(P.projectionMatrix),Bt(ct,v,Rt)};function Bt(ct,Mt,Gt){Gt===null?ct.matrix.copy(Mt.matrixWorld):(ct.matrix.copy(Gt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Mt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Mt.projectionMatrix),ct.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=io*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let jt=null;function Ee(ct,Mt){if(h=Mt.getViewerPose(c||o),g=Mt,h!==null){let Gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Rt=!1;Gt.length!==v.cameras.length&&(v.cameras.length=0,Rt=!0);for(let oe=0;oe<Gt.length;oe++){let an=Gt[oe],ke=null;if(p!==null)ke=p.getViewport(an);else{let O=d.getViewSubImage(u,an);ke=O.viewport,oe===0&&(t.setRenderTargetTextures(b,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(b))}let Pe=S[oe];Pe===void 0&&(Pe=new Vn,Pe.layers.enable(oe),Pe.viewport=new Xe,S[oe]=Pe),Pe.matrix.fromArray(an.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(an.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ke.x,ke.y,ke.width,ke.height),oe===0&&(v.matrix.copy(Pe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Rt===!0&&v.cameras.push(Pe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let oe=d.getDepthInformation(Gt[0]);oe&&oe.isValid&&oe.texture&&x.init(t,oe,s.renderState)}}for(let Gt=0;Gt<M.length;Gt++){let Rt=y[Gt],se=M[Gt];Rt!==null&&se!==void 0&&se.update(Rt,Mt,c||o)}jt&&jt(ct,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let Ge=new nm;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(ct){jt=ct},this.dispose=function(){}}},Mr=new Ni,Vv=new ve;function Gv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ku(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===En&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===En&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,Mr.copy(y),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(Mr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(b,C);let A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),C=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],y=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,P=y.length;A<P;A++){let N=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,v=N.length;S<v;S++){let U=N[S];if(p(U,A,S,C)===!0){let k=U.__offset,z=Array.isArray(U.value)?U.value:[U.value],X=0;for(let st=0;st<z.length;st++){let Q=z[st],gt=x(Q);typeof Q=="number"||typeof Q=="boolean"?(U.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,k+X,U.__data)):Q.isMatrix3?(U.__data[0]=Q.elements[0],U.__data[1]=Q.elements[1],U.__data[2]=Q.elements[2],U.__data[3]=0,U.__data[4]=Q.elements[3],U.__data[5]=Q.elements[4],U.__data[6]=Q.elements[5],U.__data[7]=0,U.__data[8]=Q.elements[6],U.__data[9]=Q.elements[7],U.__data[10]=Q.elements[8],U.__data[11]=0):(Q.toArray(U.__data,X),X+=gt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,y,C){let A=b.value,P=M+"_"+y;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let N=C[P];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return C[P]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(b){let M=b.uniforms,y=0,C=16;for(let P=0,N=M.length;P<N;P++){let S=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,U=S.length;v<U;v++){let k=S[v],z=Array.isArray(k.value)?k.value:[k.value];for(let X=0,st=z.length;X<st;X++){let Q=z[X],gt=x(Q),tt=y%C,Et=tt%gt.boundary,Bt=tt+Et;y+=Et,Bt!==0&&C-Bt<gt.storage&&(y+=C-Bt),k.__data=new Float32Array(gt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=gt.storage}}}let A=y%C;return A>0&&(y+=C-A),b.__size=y,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Yc=class{constructor(t={}){let{canvas:e=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=_i;let A=0,P=0,N=null,S=-1,v=null,U=new Xe,k=new Xe,z=null,X=new fe(0),st=0,Q=e.width,gt=e.height,tt=1,Et=null,Bt=null,jt=new Xe(0,0,Q,gt),Ee=new Xe(0,0,Q,gt),Ge=!1,ct=new dr,Mt=!1,Gt=!1,Rt=new ve,se=new ve,Oe=new L,oe=new Xe,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Pe(){return N===null?tt:1}let O=n;function qn(w,G){return e.getContext(w,G)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"175"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",It,!1),O===null){let G="webgl2";if(O=qn(G,w),O===null)throw qn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Yt,yt,Pt,_e,Nt,I,E,Z,ot,pt,lt,zt,vt,xt,Jt,_t,Ht,ne,re,Ot,xe,le,Le,V;function wt(){Yt=new ly(O),Yt.init(),le=new kv(O,Yt),yt=new ey(O,Yt,t,le),Pt=new Bv(O,Yt),yt.reverseDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),_e=new uy(O),Nt=new Ev,I=new Ov(O,Yt,Pt,Nt,yt,le,_e),E=new iy(y),Z=new ay(y),ot=new _0(O),Le=new Qx(O,ot),pt=new cy(O,ot,_e,Le),lt=new fy(O,pt,ot,_e),re=new dy(O,yt,I),_t=new ny(Nt),zt=new Sv(y,E,Z,Yt,yt,Le,_t),vt=new Gv(y,Nt),xt=new wv,Jt=new Lv(Yt),ne=new Kx(y,E,Z,Pt,lt,p,l),Ht=new Nv(y,lt,yt),V=new Wv(O,_e,yt,Pt),Ot=new ty(O,Yt,_e),xe=new hy(O,Yt,_e),_e.programs=zt.programs,y.capabilities=yt,y.extensions=Yt,y.properties=Nt,y.renderLists=xt,y.shadowMap=Ht,y.state=Pt,y.info=_e}wt();let Y=new nd(y,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(w){w!==void 0&&(tt=w,this.setSize(Q,gt,!1))},this.getSize=function(w){return w.set(Q,gt)},this.setSize=function(w,G,et=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,gt=G,e.width=Math.floor(w*tt),e.height=Math.floor(G*tt),et===!0&&(e.style.width=w+"px",e.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(Q*tt,gt*tt).floor()},this.setDrawingBufferSize=function(w,G,et){Q=w,gt=G,tt=et,e.width=Math.floor(w*et),e.height=Math.floor(G*et),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(jt)},this.setViewport=function(w,G,et,j){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,G,et,j),Pt.viewport(U.copy(jt).multiplyScalar(tt).round())},this.getScissor=function(w){return w.copy(Ee)},this.setScissor=function(w,G,et,j){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,G,et,j),Pt.scissor(k.copy(Ee).multiplyScalar(tt).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){Pt.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){Et=w},this.setTransparentSort=function(w){Bt=w},this.getClearColor=function(w){return w.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,et=!0){let j=0;if(w){let H=!1;if(N!==null){let mt=N.texture.format;H=mt===_c||mt===gc||mt===ba}if(H){let mt=N.texture.type,At=mt===Ji||mt===_s||mt===fo||mt===mo||mt===pc||mt===mc,kt=ne.getClearColor(),Lt=ne.getClearAlpha(),ae=kt.r,ce=kt.g,Zt=kt.b;At?(g[0]=ae,g[1]=ce,g[2]=Zt,g[3]=Lt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=ae,x[1]=ce,x[2]=Zt,x[3]=Lt,O.clearBufferiv(O.COLOR,0,x))}else j|=O.COLOR_BUFFER_BIT}G&&(j|=O.DEPTH_BUFFER_BIT),et&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ne.dispose(),xt.dispose(),Jt.dispose(),Nt.dispose(),E.dispose(),Z.dispose(),lt.dispose(),Le.dispose(),V.dispose(),zt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Va),Y.removeEventListener("sessionend",ze),ki.stop()};function it(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=_e.autoReset,G=Ht.enabled,et=Ht.autoUpdate,j=Ht.needsUpdate,H=Ht.type;wt(),_e.autoReset=w,Ht.enabled=G,Ht.autoUpdate=et,Ht.needsUpdate=j,Ht.type=H}function It(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function me(w){let G=w.target;G.removeEventListener("dispose",me),Qe(G)}function Qe(w){tn(w),Nt.remove(w)}function tn(w){let G=Nt.get(w).programs;G!==void 0&&(G.forEach(function(et){zt.releaseProgram(et)}),w.isShaderMaterial&&zt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,et,j,H,mt){G===null&&(G=an);let At=H.isMesh&&H.matrixWorld.determinant()<0,kt=bh(w,G,et,j,H);Pt.setMaterial(j,At);let Lt=et.index,ae=1;if(j.wireframe===!0){if(Lt=pt.getWireframeAttribute(et),Lt===void 0)return;ae=2}let ce=et.drawRange,Zt=et.attributes.position,Me=ce.start*ae,He=(ce.start+ce.count)*ae;mt!==null&&(Me=Math.max(Me,mt.start*ae),He=Math.min(He,(mt.start+mt.count)*ae)),Lt!==null?(Me=Math.max(Me,0),He=Math.min(He,Lt.count)):Zt!=null&&(Me=Math.max(Me,0),He=Math.min(He,Zt.count));let en=He-Me;if(en<0||en===1/0)return;Le.setup(H,j,kt,et,Lt);let nn,De=Ot;if(Lt!==null&&(nn=ot.get(Lt),De=xe,De.setIndex(nn)),H.isMesh)j.wireframe===!0?(Pt.setLineWidth(j.wireframeLinewidth*Pe()),De.setMode(O.LINES)):De.setMode(O.TRIANGLES);else if(H.isLine){let ee=j.linewidth;ee===void 0&&(ee=1),Pt.setLineWidth(ee*Pe()),H.isLineSegments?De.setMode(O.LINES):H.isLineLoop?De.setMode(O.LINE_LOOP):De.setMode(O.LINE_STRIP)}else H.isPoints?De.setMode(O.POINTS):H.isSprite&&De.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ca("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))De.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ee=H._multiDrawStarts,mn=H._multiDrawCounts,Ne=H._multiDrawCount,zn=Lt?ot.get(Lt).bytesPerElement:1,ts=Nt.get(j).currentProgram.getUniforms();for(let Qn=0;Qn<Ne;Qn++)ts.setValue(O,"_gl_DrawID",Qn),De.render(ee[Qn]/zn,mn[Qn])}else if(H.isInstancedMesh)De.renderInstances(Me,en,H.count);else if(et.isInstancedBufferGeometry){let ee=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,mn=Math.min(et.instanceCount,ee);De.renderInstances(Me,en,mn)}else De.render(Me,en)};function $t(w,G,et){w.transparent===!0&&w.side===Fn&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,Cr(w,G,et),w.side=Ei,w.needsUpdate=!0,Cr(w,G,et),w.side=Fn):Cr(w,G,et)}this.compile=function(w,G,et=null){et===null&&(et=w),f=Jt.get(et),f.init(G),M.push(f),et.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),w!==et&&w.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let j=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let kt=mt[At];$t(kt,et,H),j.add(kt)}else $t(mt,et,H),j.add(mt)}),f=M.pop(),j},this.compileAsync=function(w,G,et=null){let j=this.compile(w,G,et);return new Promise(H=>{function mt(){if(j.forEach(function(At){Nt.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){H(w);return}setTimeout(mt,10)}Yt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let oi=null;function di(w){oi&&oi(w)}function Va(){ki.stop()}function ze(){ki.start()}let ki=new nm;ki.setAnimationLoop(di),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){oi=w,Y.setAnimationLoop(w),w===null?ki.stop():ki.start()},Y.addEventListener("sessionstart",Va),Y.addEventListener("sessionend",ze),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,G,N),f=Jt.get(w,M.length),f.init(G),M.push(f),se.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ct.setFromProjectionMatrix(se),Gt=this.localClippingEnabled,Mt=_t.init(this.clippingPlanes,Gt),m=xt.get(w,b.length),m.init(),b.push(m),Y.enabled===!0&&Y.isPresenting===!0){let mt=y.xr.getDepthSensingMesh();mt!==null&&No(mt,G,-1/0,y.sortObjects)}No(w,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Et,Bt),ke=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ke&&ne.addToRenderList(m,w),this.info.render.frame++,Mt===!0&&_t.beginShadows();let et=f.state.shadowsArray;Ht.render(et,w,G),Mt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,H=m.transmissive;if(f.setupLights(),G.isArrayCamera){let mt=G.cameras;if(H.length>0)for(let At=0,kt=mt.length;At<kt;At++){let Lt=mt[At];Ga(j,H,w,Lt)}ke&&ne.render(w);for(let At=0,kt=mt.length;At<kt;At++){let Lt=mt[At];Qi(m,w,Lt,Lt.viewport)}}else H.length>0&&Ga(j,H,w,G),ke&&ne.render(w),Qi(m,w,G);N!==null&&P===0&&(I.updateMultisampleRenderTarget(N),I.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(y,w,G),Le.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],Mt===!0&&_t.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function No(w,G,et,j){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)et=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ct.intersectsSprite(w)){j&&oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(se);let At=lt.update(w),kt=w.material;kt.visible&&m.push(w,At,kt,et,oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ct.intersectsObject(w))){let At=lt.update(w),kt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),oe.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),oe.copy(At.boundingSphere.center)),oe.applyMatrix4(w.matrixWorld).applyMatrix4(se)),Array.isArray(kt)){let Lt=At.groups;for(let ae=0,ce=Lt.length;ae<ce;ae++){let Zt=Lt[ae],Me=kt[Zt.materialIndex];Me&&Me.visible&&m.push(w,At,Me,et,oe.z,Zt)}}else kt.visible&&m.push(w,At,kt,et,oe.z,null)}}let mt=w.children;for(let At=0,kt=mt.length;At<kt;At++)No(mt[At],G,et,j)}function Qi(w,G,et,j){let H=w.opaque,mt=w.transmissive,At=w.transparent;f.setupLightsView(et),Mt===!0&&_t.setGlobalState(y.clippingPlanes,et),j&&Pt.viewport(U.copy(j)),H.length>0&&vs(H,G,et),mt.length>0&&vs(mt,G,et),At.length>0&&vs(At,G,et),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ga(w,G,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Yi(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?po:Ji,minFilter:Vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let mt=f.state.transmissionRenderTarget[j.id],At=j.viewport||U;mt.setSize(At.z*y.transmissionResolutionScale,At.w*y.transmissionResolutionScale);let kt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(X),st=y.getClearAlpha(),st<1&&y.setClearColor(16777215,.5),y.clear(),ke&&ne.render(et);let Lt=y.toneMapping;y.toneMapping=Bi;let ae=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),Mt===!0&&_t.setGlobalState(y.clippingPlanes,j),vs(w,et,j),I.updateMultisampleRenderTarget(mt),I.updateRenderTargetMipmap(mt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Zt=0,Me=G.length;Zt<Me;Zt++){let He=G[Zt],en=He.object,nn=He.geometry,De=He.material,ee=He.group;if(De.side===Fn&&en.layers.test(j.layers)){let mn=De.side;De.side=En,De.needsUpdate=!0,Fo(en,et,j,nn,De,ee),De.side=mn,De.needsUpdate=!0,ce=!0}}ce===!0&&(I.updateMultisampleRenderTarget(mt),I.updateRenderTargetMipmap(mt))}y.setRenderTarget(kt),y.setClearColor(X,st),ae!==void 0&&(j.viewport=ae),y.toneMapping=Lt}function vs(w,G,et){let j=G.isScene===!0?G.overrideMaterial:null;for(let H=0,mt=w.length;H<mt;H++){let At=w[H],kt=At.object,Lt=At.geometry,ae=At.group,ce=At.material;ce.allowOverride===!0&&j!==null&&(ce=j),kt.layers.test(et.layers)&&Fo(kt,G,et,Lt,ce,ae)}}function Fo(w,G,et,j,H,mt){w.onBeforeRender(y,G,et,j,H,mt),w.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,G,et,j,w,mt),H.transparent===!0&&H.side===Fn&&H.forceSinglePass===!1?(H.side=En,H.needsUpdate=!0,y.renderBufferDirect(et,G,j,H,w,mt),H.side=Ei,H.needsUpdate=!0,y.renderBufferDirect(et,G,j,H,w,mt),H.side=Fn):y.renderBufferDirect(et,G,j,H,w,mt),w.onAfterRender(y,G,et,j,H,mt)}function Cr(w,G,et){G.isScene!==!0&&(G=an);let j=Nt.get(w),H=f.state.lights,mt=f.state.shadowsArray,At=H.state.version,kt=zt.getParameters(w,H.state,mt,G,et),Lt=zt.getProgramCacheKey(kt),ae=j.programs;j.environment=w.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(w.isMeshStandardMaterial?Z:E).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",me),ae=new Map,j.programs=ae);let ce=ae.get(Lt);if(ce!==void 0){if(j.currentProgram===ce&&j.lightsStateVersion===At)return Wa(w,kt),ce}else kt.uniforms=zt.getUniforms(w),w.onBeforeCompile(kt,y),ce=zt.acquireProgram(kt,Lt),ae.set(Lt,ce),j.uniforms=kt.uniforms;let Zt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=_t.uniform),Wa(w,kt),j.needsLights=Bo(w),j.lightsStateVersion=At,j.needsLights&&(Zt.ambientLightColor.value=H.state.ambient,Zt.lightProbe.value=H.state.probe,Zt.directionalLights.value=H.state.directional,Zt.directionalLightShadows.value=H.state.directionalShadow,Zt.spotLights.value=H.state.spot,Zt.spotLightShadows.value=H.state.spotShadow,Zt.rectAreaLights.value=H.state.rectArea,Zt.ltc_1.value=H.state.rectAreaLTC1,Zt.ltc_2.value=H.state.rectAreaLTC2,Zt.pointLights.value=H.state.point,Zt.pointLightShadows.value=H.state.pointShadow,Zt.hemisphereLights.value=H.state.hemi,Zt.directionalShadowMap.value=H.state.directionalShadowMap,Zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Zt.spotShadowMap.value=H.state.spotShadowMap,Zt.spotLightMatrix.value=H.state.spotLightMatrix,Zt.spotLightMap.value=H.state.spotLightMap,Zt.pointShadowMap.value=H.state.pointShadowMap,Zt.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=ce,j.uniformsList=null,ce}function Rr(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=vo.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Wa(w,G){let et=Nt.get(w);et.outputColorSpace=G.outputColorSpace,et.batching=G.batching,et.batchingColor=G.batchingColor,et.instancing=G.instancing,et.instancingColor=G.instancingColor,et.instancingMorph=G.instancingMorph,et.skinning=G.skinning,et.morphTargets=G.morphTargets,et.morphNormals=G.morphNormals,et.morphColors=G.morphColors,et.morphTargetsCount=G.morphTargetsCount,et.numClippingPlanes=G.numClippingPlanes,et.numIntersection=G.numClipIntersection,et.vertexAlphas=G.vertexAlphas,et.vertexTangents=G.vertexTangents,et.toneMapping=G.toneMapping}function bh(w,G,et,j,H){G.isScene!==!0&&(G=an),I.resetTextureUnits();let mt=G.fog,At=j.isMeshStandardMaterial?G.environment:null,kt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:hr,Lt=(j.isMeshStandardMaterial?Z:E).get(j.envMap||At),ae=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ce=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Zt=!!et.morphAttributes.position,Me=!!et.morphAttributes.normal,He=!!et.morphAttributes.color,en=Bi;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(en=y.toneMapping);let nn=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,De=nn!==void 0?nn.length:0,ee=Nt.get(j),mn=f.state.lights;if(Mt===!0&&(Gt===!0||w!==v)){let bn=w===v&&j.id===S;_t.setState(j,w,bn)}let Ne=!1;j.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==mn.state.version||ee.outputColorSpace!==kt||H.isBatchedMesh&&ee.batching===!1||!H.isBatchedMesh&&ee.batching===!0||H.isBatchedMesh&&ee.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ee.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ee.instancing===!1||!H.isInstancedMesh&&ee.instancing===!0||H.isSkinnedMesh&&ee.skinning===!1||!H.isSkinnedMesh&&ee.skinning===!0||H.isInstancedMesh&&ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ee.instancingMorph===!1&&H.morphTexture!==null||ee.envMap!==Lt||j.fog===!0&&ee.fog!==mt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==_t.numPlanes||ee.numIntersection!==_t.numIntersection)||ee.vertexAlphas!==ae||ee.vertexTangents!==ce||ee.morphTargets!==Zt||ee.morphNormals!==Me||ee.morphColors!==He||ee.toneMapping!==en||ee.morphTargetsCount!==De)&&(Ne=!0):(Ne=!0,ee.__version=j.version);let zn=ee.currentProgram;Ne===!0&&(zn=Cr(j,G,H));let ts=!1,Qn=!1,es=!1,Ue=zn.getUniforms(),gn=ee.uniforms;if(Pt.useProgram(zn.program)&&(ts=!0,Qn=!0,es=!0),j.id!==S&&(S=j.id,Qn=!0),ts||v!==w){Pt.buffers.depth.getReversed()?(Rt.copy(w.projectionMatrix),Cp(Rt),Rp(Rt),Ue.setValue(O,"projectionMatrix",Rt)):Ue.setValue(O,"projectionMatrix",w.projectionMatrix),Ue.setValue(O,"viewMatrix",w.matrixWorldInverse);let Cn=Ue.map.cameraPosition;Cn!==void 0&&Cn.setValue(O,Oe.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&Ue.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ue.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Qn=!0,es=!0)}if(H.isSkinnedMesh){Ue.setOptional(O,H,"bindMatrix"),Ue.setOptional(O,H,"bindMatrixInverse");let bn=H.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ue.setValue(O,"boneTexture",bn.boneTexture,I))}H.isBatchedMesh&&(Ue.setOptional(O,H,"batchingTexture"),Ue.setValue(O,"batchingTexture",H._matricesTexture,I),Ue.setOptional(O,H,"batchingIdTexture"),Ue.setValue(O,"batchingIdTexture",H._indirectTexture,I),Ue.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Ue.setValue(O,"batchingColorTexture",H._colorsTexture,I));let ti=et.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&re.update(H,et,zn),(Qn||ee.receiveShadow!==H.receiveShadow)&&(ee.receiveShadow=H.receiveShadow,Ue.setValue(O,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(gn.envMap.value=Lt,gn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(gn.envMapIntensity.value=G.environmentIntensity),Qn&&(Ue.setValue(O,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&kn(gn,es),mt&&j.fog===!0&&vt.refreshFogUniforms(gn,mt),vt.refreshMaterialUniforms(gn,j,tt,gt,f.state.transmissionRenderTarget[w.id]),vo.upload(O,Rr(ee),gn,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vo.upload(O,Rr(ee),gn,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ue.setValue(O,"center",H.center),Ue.setValue(O,"modelViewMatrix",H.modelViewMatrix),Ue.setValue(O,"normalMatrix",H.normalMatrix),Ue.setValue(O,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let bn=j.uniformsGroups;for(let Cn=0,Pr=bn.length;Cn<Pr;Cn++){let ns=bn[Cn];V.update(ns,zn),V.bind(ns,zn)}}return zn}function kn(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function Bo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,G,et){let j=Nt.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=G,Nt.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:et,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let et=Nt.get(w);et.__webglFramebuffer=G,et.__useDefaultFramebuffer=G===void 0};let qa=O.createFramebuffer();this.setRenderTarget=function(w,G=0,et=0){N=w,A=G,P=et;let j=!0,H=null,mt=!1,At=!1;if(w){let Lt=Nt.get(w);if(Lt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(Lt.__webglFramebuffer===void 0)I.setupRenderTarget(w);else if(Lt.__hasExternalTextures)I.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(Lt.__boundDepthTexture!==Zt){if(Zt!==null&&Nt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(w)}}let ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(At=!0);let ce=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ce[G])?H=ce[G][et]:H=ce[G],mt=!0):w.samples>0&&I.useMultisampledRTT(w)===!1?H=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(ce)?H=ce[et]:H=ce,U.copy(w.viewport),k.copy(w.scissor),z=w.scissorTest}else U.copy(jt).multiplyScalar(tt).floor(),k.copy(Ee).multiplyScalar(tt).floor(),z=Ge;if(et!==0&&(H=qa),Pt.bindFramebuffer(O.FRAMEBUFFER,H)&&j&&Pt.drawBuffers(w,H),Pt.viewport(U),Pt.scissor(k),Pt.setScissorTest(z),mt){let Lt=Nt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,et)}else if(At){let Lt=Nt.get(w.texture),ae=G;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.__webglTexture,et,ae)}else if(w!==null&&et!==0){let Lt=Nt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,et)}S=-1},this.readRenderTargetPixels=function(w,G,et,j,H,mt,At){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(kt=kt[At]),kt){Pt.bindFramebuffer(O.FRAMEBUFFER,kt);try{let Lt=w.texture,ae=Lt.format,ce=Lt.type;if(!yt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-j&&et>=0&&et<=w.height-H&&O.readPixels(G,et,j,H,le.convert(ae),le.convert(ce),mt)}finally{let Lt=N!==null?Nt.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(O.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,G,et,j,H,mt,At){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(kt=kt[At]),kt)if(G>=0&&G<=w.width-j&&et>=0&&et<=w.height-H){Pt.bindFramebuffer(O.FRAMEBUFFER,kt);let Lt=w.texture,ae=Lt.format,ce=Lt.type;if(!yt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(G,et,j,H,le.convert(ae),le.convert(ce),0);let Me=N!==null?Nt.get(N).__webglFramebuffer:null;Pt.bindFramebuffer(O.FRAMEBUFFER,Me);let He=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ap(O,He,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.deleteBuffer(Zt),O.deleteSync(He),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,et=0){let j=Math.pow(2,-et),H=Math.floor(w.image.width*j),mt=Math.floor(w.image.height*j),At=G!==null?G.x:0,kt=G!==null?G.y:0;I.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,At,kt,H,mt),Pt.unbindTexture()};let zi=O.createFramebuffer(),Xa=O.createFramebuffer();this.copyTextureToTexture=function(w,G,et=null,j=null,H=0,mt=null){mt===null&&(H!==0?(Ca("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=H,H=0):mt=0);let At,kt,Lt,ae,ce,Zt,Me,He,en,nn=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(et!==null)At=et.max.x-et.min.x,kt=et.max.y-et.min.y,Lt=et.isBox3?et.max.z-et.min.z:1,ae=et.min.x,ce=et.min.y,Zt=et.isBox3?et.min.z:0;else{let ti=Math.pow(2,-H);At=Math.floor(nn.width*ti),kt=Math.floor(nn.height*ti),w.isDataArrayTexture?Lt=nn.depth:w.isData3DTexture?Lt=Math.floor(nn.depth*ti):Lt=1,ae=0,ce=0,Zt=0}j!==null?(Me=j.x,He=j.y,en=j.z):(Me=0,He=0,en=0);let De=le.convert(G.format),ee=le.convert(G.type),mn;G.isData3DTexture?(I.setTexture3D(G,0),mn=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),mn=O.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),mn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Ne=O.getParameter(O.UNPACK_ROW_LENGTH),zn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ts=O.getParameter(O.UNPACK_SKIP_PIXELS),Qn=O.getParameter(O.UNPACK_SKIP_ROWS),es=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,nn.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,nn.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ae),O.pixelStorei(O.UNPACK_SKIP_ROWS,ce),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Zt);let Ue=w.isDataArrayTexture||w.isData3DTexture,gn=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let ti=Nt.get(w),bn=Nt.get(G),Cn=Nt.get(ti.__renderTarget),Pr=Nt.get(bn.__renderTarget);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let ns=0;ns<Lt;ns++)Ue&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,H,Zt+ns),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(G).__webglTexture,mt,en+ns)),O.blitFramebuffer(ae,ce,At,kt,Me,He,At,kt,O.DEPTH_BUFFER_BIT,O.NEAREST);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Nt.has(w)){let ti=Nt.get(w),bn=Nt.get(G);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,zi),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xa);for(let Cn=0;Cn<Lt;Cn++)Ue?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ti.__webglTexture,H,Zt+Cn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ti.__webglTexture,H),gn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bn.__webglTexture,mt,en+Cn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bn.__webglTexture,mt),H!==0?O.blitFramebuffer(ae,ce,At,kt,Me,He,At,kt,O.COLOR_BUFFER_BIT,O.NEAREST):gn?O.copyTexSubImage3D(mn,mt,Me,He,en+Cn,ae,ce,At,kt):O.copyTexSubImage2D(mn,mt,Me,He,ae,ce,At,kt);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(mn,mt,Me,He,en,At,kt,Lt,De,ee,nn.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(mn,mt,Me,He,en,At,kt,Lt,De,nn.data):O.texSubImage3D(mn,mt,Me,He,en,At,kt,Lt,De,ee,nn):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Me,He,At,kt,De,ee,nn.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Me,He,nn.width,nn.height,De,nn.data):O.texSubImage2D(O.TEXTURE_2D,mt,Me,He,At,kt,De,ee,nn);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ne),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ts),O.pixelStorei(O.UNPACK_SKIP_ROWS,Qn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,es),mt===0&&G.generateMipmaps&&O.generateMipmap(mn),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,G,et=null,j=null,H=0){return Ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,et,j,H)},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&I.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?I.setTextureCube(w,0):w.isData3DTexture?I.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?I.setTexture2DArray(w,0):I.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){A=0,P=0,N=null,Pt.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var am={type:"change"},rd={type:"start"},cm={type:"end"},Jc=new Ui,lm=new Zn,Xv=Math.cos(70*Aa.DEG2RAD),An=new L,hi=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sd=1e-6,jc=class extends xa{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new wi,this._lastTargetPosition=new L,this._quat=new wi().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uo,this._sphericalDelta=new uo,this._scale=1,this._panOffset=new L,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new L,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yv.bind(this),this._onPointerDown=$v.bind(this),this._onPointerUp=Zv.bind(this),this._onContextMenu=nb.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Qv.bind(this),this._onTouchStart=tb.bind(this),this._onTouchMove=eb.bind(this),this._onMouseDown=Jv.bind(this),this._onMouseMove=jv.bind(this),this._interceptControlDown=ib.bind(this),this._interceptControlUp=sb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(am),this.update(),this.state=Ze.NONE}update(t=null){let e=this.object.position;An.copy(e).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hi:n>Math.PI&&(n-=hi),s<-Math.PI?s+=hi:s>Math.PI&&(s-=hi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),e.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=An.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Jc.origin.copy(this.object.position),Jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jc.direction))<Xv?this.object.lookAt(this.target):(lm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jc.intersectPlane(lm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sd||this._lastTargetPosition.distanceToSquared(this.target)>sd?(this.dispatchEvent(am),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hi/60*this.autoRotateSpeed*t:hi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){An.setFromMatrixColumn(e,0),An.multiplyScalar(-t),this._panOffset.add(An)}_panUp(t,e){this.screenSpacePanning===!0?An.setFromMatrixColumn(e,1):(An.setFromMatrixColumn(e,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(t),this._panOffset.add(An)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;An.copy(s).sub(this.target);let r=An.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/e.clientHeight),this._rotateUp(hi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $v(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Yv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Zv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cm),this.state=Ze.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Jv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(rd)}function jv(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(rd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cm))}function Qv(i){this.enabled!==!1&&this._handleKeyDown(i)}function tb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(rd)}function eb(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function nb(i){this.enabled!==!1&&i.preventDefault()}function ib(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kc=class extends ur{constructor(){super();let t=new Ns;t.deleteAttribute("uv");let e=new Bs({side:En}),n=new Bs,s=new fa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Re(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Re(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Re(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Re(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Re(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Re(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Re(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Re(t,So(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new Re(t,So(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Re(t,So(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Re(t,So(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Re(t,So(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Re(t,So(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function So(i){let t=new ms;return t.color.setScalar(i),t}var hm=Math.pow(2,-24),Qc=Symbol("SKIP_GENERATION");function rb(i){return i.index?i.index.count:i.attributes.position.count}function Ki(i){return rb(i)/3}function ob(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function um(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=ob(e,n);i.setIndex(new Je(s,1));for(let r=0;r<e;r++)s[r]=r}}function od(i,t){let e=Ki(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function ad(i,t){if(!i.groups||!i.groups.length)return od(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let l of i.groups){let c=l.start/3,h=(l.start+l.count)/3;n.add(Math.max(r,c)),n.add(Math.min(o,h))}let a=Array.from(n.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],h=a[l+1];e.push({offset:Math.floor(c),count:Math.floor(h-c)})}return e}function dm(i,t){let e=Ki(i),n=ad(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function th(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,d=1/0,u=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let f=t*6,b=(t+e)*6;f<b;f+=6){let M=i[f+0],y=i[f+1],C=M-y,A=M+y;C<r&&(r=C),A>l&&(l=A),M<d&&(d=M),M>g&&(g=M);let P=i[f+2],N=i[f+3],S=P-N,v=P+N;S<o&&(o=S),v>c&&(c=v),P<u&&(u=P),P>x&&(x=P);let U=i[f+4],k=i[f+5],z=U-k,X=U+k;z<a&&(a=z),X>h&&(h=X),U<p&&(p=U),U>m&&(m=U)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,s[0]=d,s[1]=u,s[2]=p,s[3]=g,s[4]=x,s[5]=m}function fm(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Ki(i),a=s.normalized,l;t===null?(l=new Float32Array(o*6),e=0,n=o):(l=t,e=e||0,n=n||o);let c=s.array,h=s.offset||0,d=3;s.isInterleavedBufferAttribute&&(d=s.data.stride);let u=["getX","getY","getZ"];for(let p=e;p<e+n;p++){let g=p*3,x=p*6,m=g+0,f=g+1,b=g+2;r&&(m=r[m],f=r[f],b=r[b]),a||(m=m*d+h,f=f*d+h,b=b*d+h);for(let M=0;M<3;M++){let y,C,A;a?(y=s[u[M]](m),C=s[u[M]](f),A=s[u[M]](b)):(y=c[m+M],C=c[f+M],A=c[b+M]);let P=y;C<P&&(P=C),A<P&&(P=A);let N=y;C>N&&(N=C),A>N&&(N=A);let S=(N-P)/2,v=M*2;l[x+v+0]=P+S,l[x+v+1]=S+(Math.abs(P)+S)*hm}}return l}function je(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function ld(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function cd(i,t){t.set(i)}function hd(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Ia(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Eo(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var ys=32,lb=(i,t)=>i.candidate-t.candidate,Gs=new Array(ys).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),eh=new Float32Array(6);function gm(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=ld(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=ld(i),o!==-1&&(a=cb(e,n,s,o));else if(r===2){let l=Eo(i),c=1.25*s,h=n*6,d=(n+s)*6;for(let u=0;u<3;u++){let p=t[u],m=(t[u+3]-p)/ys;if(s<ys/4){let f=[...Gs];f.length=s;let b=0;for(let y=h;y<d;y+=6,b++){let C=f[b];C.candidate=e[y+2*u],C.count=0;let{bounds:A,leftCacheBounds:P,rightCacheBounds:N}=C;for(let S=0;S<3;S++)N[S]=1/0,N[S+3]=-1/0,P[S]=1/0,P[S+3]=-1/0,A[S]=1/0,A[S+3]=-1/0;Ia(y,e,A)}f.sort(lb);let M=s;for(let y=0;y<M;y++){let C=f[y];for(;y+1<M&&f[y+1].candidate===C.candidate;)f.splice(y+1,1),M--}for(let y=h;y<d;y+=6){let C=e[y+2*u];for(let A=0;A<M;A++){let P=f[A];C>=P.candidate?Ia(y,e,P.rightCacheBounds):(Ia(y,e,P.leftCacheBounds),P.count++)}}for(let y=0;y<M;y++){let C=f[y],A=C.count,P=s-C.count,N=C.leftCacheBounds,S=C.rightCacheBounds,v=0;A!==0&&(v=Eo(N)/l);let U=0;P!==0&&(U=Eo(S)/l);let k=1+1.25*(v*A+U*P);k<c&&(o=u,c=k,a=C.candidate)}}else{for(let M=0;M<ys;M++){let y=Gs[M];y.count=0,y.candidate=p+m+M*m;let C=y.bounds;for(let A=0;A<3;A++)C[A]=1/0,C[A+3]=-1/0}for(let M=h;M<d;M+=6){let A=~~((e[M+2*u]-p)/m);A>=ys&&(A=ys-1);let P=Gs[A];P.count++,Ia(M,e,P.bounds)}let f=Gs[ys-1];cd(f.bounds,f.rightCacheBounds);for(let M=ys-2;M>=0;M--){let y=Gs[M],C=Gs[M+1];hd(y.bounds,C.rightCacheBounds,y.rightCacheBounds)}let b=0;for(let M=0;M<ys-1;M++){let y=Gs[M],C=y.count,A=y.bounds,N=Gs[M+1].rightCacheBounds;C!==0&&(b===0?cd(A,eh):hd(A,eh,eh)),b+=C;let S=0,v=0;b!==0&&(S=Eo(eh)/l);let U=s-b;U!==0&&(v=Eo(N)/l);let k=1+1.25*(S*b+v*U);k<c&&(o=u,c=k,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function cb(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var To=class{constructor(){this.boundingData=new Float32Array(6)}};function _m(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&e[o*6+c]<l;)o++;for(;o<=a&&e[a*6+c]>=l;)a--;if(o<a){for(let h=0;h<3;h++){let d=t[o*3+h];t[o*3+h]=t[a*3+h],t[a*3+h]=d}for(let h=0;h<6;h++){let d=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=d}o++,a--}else return o}}function xm(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&e[o*6+c]<l;)o++;for(;o<=a&&e[a*6+c]>=l;)a--;if(o<a){let h=i[o];i[o]=i[a],i[a]=h;for(let d=0;d<6;d++){let u=e[o*6+d];e[o*6+d]=e[a*6+d],e[a*6+d]=u}o++,a--}else return o}}function cn(i,t){return t[i+15]===65535}function pn(i,t){return t[i+6]}function vn(i,t){return t[i+14]}function Bn(i){return i+8}function On(i,t){return t[i+6]}function nh(i,t){return t[i+7]}var ym,La,ih,vm,hb=Math.pow(2,32);function sh(i){return"count"in i?1:1+sh(i.left)+sh(i.right)}function bm(i,t,e){return ym=new Float32Array(e),La=new Uint32Array(e),ih=new Uint16Array(e),vm=new Uint8Array(e),ud(i,t)}function ud(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)ym[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;vm.set(new Uint8Array(o),i);for(let a=i,l=i+o.byteLength;a<l;a+=32){let c=a/2;cn(c,ih)||(La[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return La[e+6]=o,ih[n+14]=a,ih[n+15]=65535,i+32}else{let o=t.left,a=t.right,l=t.splitAxis,c;if(c=ud(i+32,o),c/4>hb)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return La[e+6]=c/4,c=ud(c,a),La[e+7]=l,c}}function ub(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function db(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:h}=s,d=i._indirectBuffer,u=i.geometry,p=u.index?u.index.array:null,g=h?xm:_m,x=Ki(u),m=new Float32Array(6),f=!1,b=new To;return th(t,e,n,b.boundingData,m),y(b,e,n,m),b;function M(C){c&&c(C/x)}function y(C,A,P,N=null,S=0){if(!f&&S>=r&&(f=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(u))),P<=a||S>=r)return M(A+P),C.offset=A,C.count=P,C;let v=gm(C.boundingData,N,t,A,P,l);if(v.axis===-1)return M(A+P),C.offset=A,C.count=P,C;let U=g(d,p,t,A,P,v);if(U===A||U===A+P)M(A+P),C.offset=A,C.count=P;else{C.splitAxis=v.axis;let k=new To,z=A,X=U-A;C.left=k,th(t,z,X,k.boundingData,m),y(k,z,X,m,S+1);let st=new To,Q=U,gt=P-X;C.right=st,th(t,Q,gt,st.boundingData,m),y(st,Q,gt,m,S+1)}return C}}function Mm(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=ub(e,t.useSharedArrayBuffer),dm(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||um(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=fm(e),r=t.indirect?od(e,t.range):ad(e,t.range);i._roots=r.map(o=>{let a=db(i,s,o.offset,o.count,t),l=sh(a),c=new n(32*l);return bm(0,a,c),c})}var ui=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};ui.prototype.setFromBox=(function(){let i=new L;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);let d=e.dot(i);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var wT=(function(){let i=new ui;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,l=n.satAxes,c=n.satBounds;for(let h=0;h<3;h++){let d=o[h],u=r[h];if(i.setFromPoints(u,a),d.isSeparated(i))return!1}for(let h=0;h<3;h++){let d=c[h],u=l[h];if(i.setFromPoints(u,s),d.isSeparated(i))return!1}}})();var fb=(function(){let i=new L,t=new L,e=new L;return function(s,r,o){let a=s.start,l=i,c=r.start,h=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let d=e.dot(h),u=h.dot(l),p=h.dot(h),g=e.dot(l),m=l.dot(l)*p-u*u,f,b;m!==0?f=(d*u-g*p)/m:f=0,b=(d+f*u)/p,o.x=f,o.y=b}})(),Ua=(function(){let i=new te,t=new L,e=new L;return function(s,r,o,a){fb(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let d;c<0?d=r.start:d=r.end;let u=t,p=e;if(s.closestPointToPoint(d,!0,t),r.closestPointToPoint(h,!0,e),u.distanceToSquared(d)<=p.distanceToSquared(h)){o.copy(u),a.copy(d);return}else{o.copy(h),a.copy(p);return}}}})(),Sm=(function(){let i=new L,t=new L,e=new Zn,n=new si;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:d}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=h,n.end=d,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){let f=x.projectPoint(l,t);if(o.containsPoint(f))return!0}return!1}})();var pb=1e-15;function dd(i){return Math.abs(i)<pb}var Gn=class extends Jn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new ui),this.points=[this.a,this.b,this.c],this.sphere=new jn,this.plane=new Zn,this.needsUpdate=!0}intersectsSphere(t){return Sm(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,s);let d=r[2],u=o[2];d.subVectors(e,n),u.setFromPoints(d,s);let p=r[3],g=o[3];p.subVectors(n,t),g.setFromPoints(p,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Gn.prototype.closestPointToSegment=(function(){let i=new L,t=new L,e=new si;return function(s,r=null,o=null){let{start:a,end:l}=s,c=this.points,h,d=1/0;for(let u=0;u<3;u++){let p=(u+1)%3;e.start.copy(c[u]),e.end.copy(c[p]),Ua(e,s,i,t),h=i.distanceToSquared(t),h<d&&(d=h,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<d&&(d=h,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<d&&(d=h,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(d)}})();Gn.prototype.intersectsTriangle=(function(){let i=new Gn,t=new Array(3),e=new Array(3),n=new ui,s=new ui,r=new L,o=new L,a=new L,l=new L,c=new L,h=new si,d=new si,u=new si,p=new L;function g(x,m,f){let b=x.points,M=0,y=-1;for(let C=0;C<3;C++){let{start:A,end:P}=h;A.copy(b[C]),P.copy(b[(C+1)%3]),h.delta(o);let N=dd(m.distanceToPoint(A));if(dd(m.normal.dot(o))&&N){f.copy(h),M=2;break}let S=m.intersectLine(h,p);if(!S&&N&&p.copy(A),(S||N)&&!dd(p.distanceTo(P))){if(M<=1)(M===1?f.start:f.end).copy(p),N&&(y=M);else if(M>=2){(y===1?f.start:f.end).copy(p),M=2;break}if(M++,M===2&&y===-1)break}}return M}return function(m,f=null,b=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let M=this.plane,y=m.plane;if(Math.abs(M.normal.dot(y.normal))>1-1e-10){let C=this.satBounds,A=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let S=0;S<4;S++){let v=C[S],U=A[S];if(n.setFromPoints(U,e),v.isSeparated(n))return!1}let P=m.satBounds,N=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let S=0;S<4;S++){let v=P[S],U=N[S];if(n.setFromPoints(U,t),v.isSeparated(n))return!1}for(let S=0;S<4;S++){let v=A[S];for(let U=0;U<4;U++){let k=N[U];if(r.crossVectors(v,k),n.setFromPoints(r,t),s.setFromPoints(r,e),n.isSeparated(s))return!1}}return f&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),f.start.set(0,0,0),f.end.set(0,0,0)),!0}else{let C=g(this,y,d);if(C===1&&m.containsPoint(d.end))return f&&(f.start.copy(d.end),f.end.copy(d.end)),!0;if(C!==2)return!1;let A=g(m,M,u);if(A===1&&this.containsPoint(u.end))return f&&(f.start.copy(u.end),f.end.copy(u.end)),!0;if(A!==2)return!1;if(d.delta(a),u.delta(l),a.dot(l)<0){let z=u.start;u.start=u.end,u.end=z}let P=d.start.dot(a),N=d.end.dot(a),S=u.start.dot(a),v=u.end.dot(a),U=N<S,k=P<v;return P!==v&&S!==N&&U===k?!1:(f&&(c.subVectors(d.start,u.start),c.dot(a)>0?f.start.copy(d.start):f.start.copy(u.start),c.subVectors(d.end,u.end),c.dot(a)<0?f.end.copy(d.end):f.end.copy(u.end)),!0)}}})();Gn.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Gn.prototype.distanceToTriangle=(function(){let i=new L,t=new L,e=["a","b","c"],n=new si,s=new si;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let d=0;d<3;d++){let u,p=e[d],g=o[p];this.closestPointToPoint(g,i),u=g.distanceToSquared(i),u<h&&(h=u,a&&a.copy(i),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,i),u=x.distanceToSquared(i),u<h&&(h=u,a&&a.copy(x),l&&l.copy(i))}for(let d=0;d<3;d++){let u=e[d],p=e[(d+1)%3];n.set(this[u],this[p]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];s.set(o[x],o[m]),Ua(n,s,i,t);let f=i.distanceToSquared(t);f<h&&(h=f,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();var un=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new ve,this.invMatrix=new ve,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new ui),this.alignedSatBounds=new Array(3).fill().map(()=>new ui),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};un.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){let u=1*c|2*h|4*d,p=s[u];p.x=c?n.x:e.x,p.y=h?n.y:e.y,p.z=d?n.z:e.z,p.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],d=r[c],u=1<<c,p=s[u];h.subVectors(a,p),d.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();un.prototype.intersectsBox=(function(){let i=new ui;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();un.prototype.intersectsTriangle=(function(){let i=new Gn,t=new Array(3),e=new ui,n=new ui,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){let p=a[u],g=l[u];if(e.setFromPoints(g,t),p.isSeparated(e))return!1}let c=o.satBounds,h=o.satAxes,d=this.points;for(let u=0;u<3;u++){let p=c[u],g=h[u];if(e.setFromPoints(g,d),p.isSeparated(e))return!1}for(let u=0;u<3;u++){let p=l[u];for(let g=0;g<4;g++){let x=h[g];if(s.crossVectors(p,x),e.setFromPoints(s,t),n.setFromPoints(s,d),e.isSeparated(n))return!1}}return!0}})();un.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();un.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();un.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new si),e=new Array(12).fill().map(()=>new si),n=new L,s=new L;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let h=a*a,d=o.min,u=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let f=p[m];s.copy(f).clamp(d,u);let b=f.distanceToSquared(s);if(b<g&&(g=b,l&&l.copy(f),c&&c.copy(s),b<h))return Math.sqrt(b)}let x=0;for(let m=0;m<3;m++)for(let f=0;f<=1;f++)for(let b=0;b<=1;b++){let M=(m+1)%3,y=(m+2)%3,C=f<<M|b<<y,A=1<<m|f<<M|b<<y,P=p[C],N=p[A];t[x].set(P,N);let v=i[m],U=i[M],k=i[y],z=e[x],X=z.start,st=z.end;X[v]=d[v],X[U]=f?d[U]:u[U],X[k]=b?d[k]:u[U],st[v]=u[v],st[U]=f?d[U]:u[U],st[k]=b?d[k]:u[U],x++}for(let m=0;m<=1;m++)for(let f=0;f<=1;f++)for(let b=0;b<=1;b++){s.x=m?u.x:d.x,s.y=f?u.y:d.y,s.z=b?u.z:d.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<g&&(g=M,l&&l.copy(n),c&&c.copy(s),M<h))return Math.sqrt(M)}for(let m=0;m<12;m++){let f=t[m];for(let b=0;b<12;b++){let M=e[b];Ua(f,M,n,s);let y=n.distanceToSquared(s);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(g)}})();var Ws=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var fd=class extends Ws{constructor(){super(()=>new Gn)}},ri=new fd;var pd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Ve=new pd;var qs,Ao,wo=[],oh=new Ws(()=>new Ce);function Em(i,t,e,n,s,r){qs=oh.getPrimitive(),Ao=oh.getPrimitive(),wo.push(qs,Ao),Ve.setBuffer(i._roots[t]);let o=md(0,i.geometry,e,n,s,r);Ve.clearBuffer(),oh.releasePrimitive(qs),oh.releasePrimitive(Ao),wo.pop(),wo.pop();let a=wo.length;return a>0&&(Ao=wo[a-1],qs=wo[a-2]),o}function md(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Ve,h=i*2;if(cn(h,l)){let u=pn(i,c),p=vn(h,l);return je(i,a,qs),n(u,p,!1,o,r+i,qs)}else{let v=function(k){let{uint16Array:z,uint32Array:X}=Ve,st=k*2;for(;!cn(st,z);)k=Bn(k),st=k*2;return pn(k,X)},U=function(k){let{uint16Array:z,uint32Array:X}=Ve,st=k*2;for(;!cn(st,z);)k=On(k,X),st=k*2;return pn(k,X)+vn(st,z)},u=Bn(i),p=On(i,c),g=u,x=p,m,f,b,M;if(s&&(b=qs,M=Ao,je(g,a,b),je(x,a,M),m=s(b),f=s(M),f<m)){g=p,x=u;let k=m;m=f,f=k,b=M}b||(b=qs,je(g,a,b));let y=cn(g*2,l),C=e(b,y,m,o+1,r+g),A;if(C===2){let k=v(g),X=U(g)-k;A=n(k,X,!0,o+1,r+g,b)}else A=C&&md(g,t,e,n,s,r,o+1);if(A)return!0;M=Ao,je(x,a,M);let P=cn(x*2,l),N=e(M,P,f,o+1,r+x),S;if(N===2){let k=v(x),X=U(x)-k;S=n(k,X,!0,o+1,r+x,M)}else S=N&&md(x,t,e,n,s,r,o+1);return!!S}}var Na=new L,_d=new L;function Tm(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(Na.copy(t).clamp(h.min,h.max),Na.distanceToSquared(t)),intersectsBounds:(h,d,u)=>u<a&&u<o,intersectsTriangle:(h,d)=>{h.closestPointToPoint(t,Na);let u=t.distanceToSquared(Na);return u<a&&(_d.copy(Na),a=u,l=d),u<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(_d):e.point=_d.clone(),e.distance=c,e.faceIndex=l,e}var gb=parseInt("175")>=169,Tr=new L,wr=new L,Ar=new L,ah=new te,lh=new te,ch=new te,wm=new L,Am=new L,Cm=new L,Fa=new L;function _b(i,t,e,n,s,r,o,a){let l;if(r===En?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==Fn,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function xb(i,t,e,n,s,r,o,a,l,c,h){Tr.fromBufferAttribute(t,r),wr.fromBufferAttribute(t,o),Ar.fromBufferAttribute(t,a);let d=_b(i,Tr,wr,Ar,Fa,l,c,h);if(d){let u=new L;Jn.getBarycoord(Fa,Tr,wr,Ar,u),n&&(ah.fromBufferAttribute(n,r),lh.fromBufferAttribute(n,o),ch.fromBufferAttribute(n,a),d.uv=Jn.getInterpolation(Fa,Tr,wr,Ar,ah,lh,ch,new te)),s&&(ah.fromBufferAttribute(s,r),lh.fromBufferAttribute(s,o),ch.fromBufferAttribute(s,a),d.uv1=Jn.getInterpolation(Fa,Tr,wr,Ar,ah,lh,ch,new te)),e&&(wm.fromBufferAttribute(e,r),Am.fromBufferAttribute(e,o),Cm.fromBufferAttribute(e,a),d.normal=Jn.getInterpolation(Fa,Tr,wr,Ar,wm,Am,Cm,new L),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:r,b:o,c:a,normal:new L,materialIndex:0};Jn.getNormal(Tr,wr,Ar,p.normal),d.face=p,d.faceIndex=r,gb&&(d.barycoord=u)}return d}function Co(i,t,e,n,s,r,o){let a=n*3,l=a+0,c=a+1,h=a+2,d=i.index;i.index&&(l=d.getX(l),c=d.getX(c),h=d.getX(h));let{position:u,normal:p,uv:g,uv1:x}=i.attributes,m=xb(e,u,p,g,x,l,c,h,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Ke(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Rm(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,d=n+s;h<d;h++)Co(l,t,e,h,r,o,a)}function Pm(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,h=null;for(let d=n,u=n+s;d<u;d++){let p;p=Co(a,t,e,d,null,r,o),p&&p.distance<c&&(h=p,c=p.distance)}return h}function Im(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let u;if(u=h,Ke(o,u*3,l,c),o.needsUpdate=!0,n(o,u,s,r))return!0}return!1}function Lm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,h=i._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(u,p,g=!1){let x=u*2;if(a[x+15]===65535){let f=o[u+6],b=a[x+14],M=1/0,y=1/0,C=1/0,A=-1/0,P=-1/0,N=-1/0;for(let S=3*f,v=3*(f+b);S<v;S++){let U=n[S],k=s.getX(U),z=s.getY(U),X=s.getZ(U);k<M&&(M=k),k>A&&(A=k),z<y&&(y=z),z>P&&(P=z),X<C&&(C=X),X>N&&(N=X)}return l[u+0]!==M||l[u+1]!==y||l[u+2]!==C||l[u+3]!==A||l[u+4]!==P||l[u+5]!==N?(l[u+0]=M,l[u+1]=y,l[u+2]=C,l[u+3]=A,l[u+4]=P,l[u+5]=N,!0):!1}else{let f=u+8,b=o[u+6],M=f+p,y=b+p,C=g,A=!1,P=!1;t?C||(A=t.has(M),P=t.has(y),C=!A&&!P):(A=!0,P=!0);let N=C||A,S=C||P,v=!1;N&&(v=d(f,p,C));let U=!1;S&&(U=d(b,p,C));let k=v||U;if(k)for(let z=0;z<3;z++){let X=f+z,st=b+z,Q=l[X],gt=l[X+3],tt=l[st],Et=l[st+3];l[u+z]=Q<tt?Q:tt,l[u+z+3]=gt>Et?gt:Et}return k}}}function Ai(i,t,e,n,s){let r,o,a,l,c,h,d=1/e.direction.x,u=1/e.direction.y,p=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,f=t[i],b=t[i+3],M=t[i+1],y=t[i+3+1],C=t[i+2],A=t[i+3+2];return d>=0?(r=(f-g)*d,o=(b-g)*d):(r=(b-g)*d,o=(f-g)*d),u>=0?(a=(M-x)*u,l=(y-x)*u):(a=(y-x)*u,l=(M-x)*u),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(C-m)*p,h=(A-m)*p):(c=(A-m)*p,h=(C-m)*p),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=n)}function Dm(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,d=n+s;h<d;h++){let u=c?c[h]:h;Co(l,t,e,u,r,o,a)}}function Um(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,h=null;for(let d=n,u=n+s;d<u;d++){let p;p=Co(a,t,e,l?l[d]:d,null,r,o),p&&p.distance<c&&(h=p,c=p.distance)}return h}function Nm(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let u;if(u=e.resolveTriangleIndex(h),Ke(o,u*3,l,c),o.needsUpdate=!0,n(o,u,s,r))return!0}return!1}function Fm(i,t,e,n,s,r,o){Ve.setBuffer(i._roots[t]),xd(0,i,e,n,s,r,o),Ve.clearBuffer()}function xd(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Ve,h=i*2;if(cn(h,l)){let u=pn(i,c),p=vn(h,l);Rm(t,e,n,u,p,s,r,o)}else{let u=Bn(i);Ai(u,a,n,r,o)&&xd(u,t,e,n,s,r,o);let p=On(i,c);Ai(p,a,n,r,o)&&xd(p,t,e,n,s,r,o)}}var yb=["x","y","z"];function Bm(i,t,e,n,s,r){Ve.setBuffer(i._roots[t]);let o=yd(0,i,e,n,s,r);return Ve.clearBuffer(),o}function yd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Ve,c=i*2;if(cn(c,a)){let d=pn(i,l),u=vn(c,a);return Pm(t,e,n,d,u,s,r)}else{let d=nh(i,l),u=yb[d],g=n.direction[u]>=0,x,m;g?(x=Bn(i),m=On(i,l)):(x=On(i,l),m=Bn(i));let b=Ai(x,o,n,s,r)?yd(x,t,e,n,s,r):null;if(b){let C=b.point[u];if(g?C<=o[m+d]:C>=o[m+d+3])return b}let y=Ai(m,o,n,s,r)?yd(m,t,e,n,s,r):null;return b&&y?b.distance<=y.distance?b:y:b||y||null}}var hh=new Ce,Ro=new Gn,Po=new Gn,Ba=new ve,Om=new un,uh=new un;function km(i,t,e,n){Ve.setBuffer(i._roots[t]);let s=vd(0,i,e,n);return Ve.clearBuffer(),s}function vd(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Ve,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Om.set(e.boundingBox.min,e.boundingBox.max,n),s=Om),cn(l,o)){let h=t.geometry,d=h.index,u=h.attributes.position,p=e.index,g=e.attributes.position,x=pn(i,a),m=vn(l,o);if(Ba.copy(n).invert(),e.boundsTree)return je(i,r,uh),uh.matrix.copy(Ba),uh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:b=>uh.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let M=x*3,y=(m+x)*3;M<y;M+=3)if(Ke(Po,M,d,u),Po.needsUpdate=!0,b.intersectsTriangle(Po))return!0;return!1}});for(let f=x*3,b=(m+x)*3;f<b;f+=3){Ke(Ro,f,d,u),Ro.a.applyMatrix4(Ba),Ro.b.applyMatrix4(Ba),Ro.c.applyMatrix4(Ba),Ro.needsUpdate=!0;for(let M=0,y=p.count;M<y;M+=3)if(Ke(Po,M,p,g),Po.needsUpdate=!0,Ro.intersectsTriangle(Po))return!0}}else{let h=i+8,d=a[i+6];return je(h,r,hh),!!(s.intersectsBox(hh)&&vd(h,t,e,n,s)||(je(d,r,hh),s.intersectsBox(hh)&&vd(d,t,e,n,s)))}}var dh=new ve,bd=new un,Oa=new un,vb=new L,bb=new L,Mb=new L,Sb=new L;function zm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),bd.set(t.boundingBox.min,t.boundingBox.max,e),bd.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,d=t.index,u=ri.getPrimitive(),p=ri.getPrimitive(),g=vb,x=bb,m=null,f=null;s&&(m=Mb,f=Sb);let b=1/0,M=null,y=null;return dh.copy(e).invert(),Oa.matrix.copy(dh),i.shapecast({boundsTraverseOrder:C=>bd.distanceToBox(C),intersectsBounds:(C,A,P)=>P<b&&P<o?(A&&(Oa.min.copy(C.min),Oa.max.copy(C.max),Oa.needsUpdate=!0),!0):!1,intersectsRange:(C,A)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:N=>Oa.distanceToBox(N),intersectsBounds:(N,S,v)=>v<b&&v<o,intersectsRange:(N,S)=>{for(let v=N,U=N+S;v<U;v++){Ke(p,3*v,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let k=C,z=C+A;k<z;k++){Ke(u,3*k,c,l),u.needsUpdate=!0;let X=u.distanceToTriangle(p,g,m);if(X<b&&(x.copy(g),f&&f.copy(m),b=X,M=k,y=v),X<r)return!0}}}});{let P=Ki(t);for(let N=0,S=P;N<S;N++){Ke(p,3*N,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let v=C,U=C+A;v<U;v++){Ke(u,3*v,c,l),u.needsUpdate=!0;let k=u.distanceToTriangle(p,g,m);if(k<b&&(x.copy(g),f&&f.copy(m),b=k,M=v,y=N),k<r)return!0}}}}}),ri.releasePrimitive(u),ri.releasePrimitive(p),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=M,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(dh),x.applyMatrix4(dh),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function Hm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,h=i._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(u,p,g=!1){let x=u*2;if(a[x+15]===65535){let f=o[u+6],b=a[x+14],M=1/0,y=1/0,C=1/0,A=-1/0,P=-1/0,N=-1/0;for(let S=f,v=f+b;S<v;S++){let U=3*i.resolveTriangleIndex(S);for(let k=0;k<3;k++){let z=U+k;z=n?n[z]:z;let X=s.getX(z),st=s.getY(z),Q=s.getZ(z);X<M&&(M=X),X>A&&(A=X),st<y&&(y=st),st>P&&(P=st),Q<C&&(C=Q),Q>N&&(N=Q)}}return l[u+0]!==M||l[u+1]!==y||l[u+2]!==C||l[u+3]!==A||l[u+4]!==P||l[u+5]!==N?(l[u+0]=M,l[u+1]=y,l[u+2]=C,l[u+3]=A,l[u+4]=P,l[u+5]=N,!0):!1}else{let f=u+8,b=o[u+6],M=f+p,y=b+p,C=g,A=!1,P=!1;t?C||(A=t.has(M),P=t.has(y),C=!A&&!P):(A=!0,P=!0);let N=C||A,S=C||P,v=!1;N&&(v=d(f,p,C));let U=!1;S&&(U=d(b,p,C));let k=v||U;if(k)for(let z=0;z<3;z++){let X=f+z,st=b+z,Q=l[X],gt=l[X+3],tt=l[st],Et=l[st+3];l[u+z]=Q<tt?Q:tt,l[u+z+3]=gt>Et?gt:Et}return k}}}function Vm(i,t,e,n,s,r,o){Ve.setBuffer(i._roots[t]),Md(0,i,e,n,s,r,o),Ve.clearBuffer()}function Md(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Ve,h=i*2;if(cn(h,l)){let u=pn(i,c),p=vn(h,l);Dm(t,e,n,u,p,s,r,o)}else{let u=Bn(i);Ai(u,a,n,r,o)&&Md(u,t,e,n,s,r,o);let p=On(i,c);Ai(p,a,n,r,o)&&Md(p,t,e,n,s,r,o)}}var Eb=["x","y","z"];function Gm(i,t,e,n,s,r){Ve.setBuffer(i._roots[t]);let o=Sd(0,i,e,n,s,r);return Ve.clearBuffer(),o}function Sd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Ve,c=i*2;if(cn(c,a)){let d=pn(i,l),u=vn(c,a);return Um(t,e,n,d,u,s,r)}else{let d=nh(i,l),u=Eb[d],g=n.direction[u]>=0,x,m;g?(x=Bn(i),m=On(i,l)):(x=On(i,l),m=Bn(i));let b=Ai(x,o,n,s,r)?Sd(x,t,e,n,s,r):null;if(b){let C=b.point[u];if(g?C<=o[m+d]:C>=o[m+d+3])return b}let y=Ai(m,o,n,s,r)?Sd(m,t,e,n,s,r):null;return b&&y?b.distance<=y.distance?b:y:b||y||null}}var fh=new Ce,Io=new Gn,Lo=new Gn,ka=new ve,Wm=new un,ph=new un;function qm(i,t,e,n){Ve.setBuffer(i._roots[t]);let s=Ed(0,i,e,n);return Ve.clearBuffer(),s}function Ed(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Ve,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Wm.set(e.boundingBox.min,e.boundingBox.max,n),s=Wm),cn(l,o)){let h=t.geometry,d=h.index,u=h.attributes.position,p=e.index,g=e.attributes.position,x=pn(i,a),m=vn(l,o);if(ka.copy(n).invert(),e.boundsTree)return je(i,r,ph),ph.matrix.copy(ka),ph.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:b=>ph.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let M=x,y=m+x;M<y;M++)if(Ke(Lo,3*t.resolveTriangleIndex(M),d,u),Lo.needsUpdate=!0,b.intersectsTriangle(Lo))return!0;return!1}});for(let f=x,b=m+x;f<b;f++){let M=t.resolveTriangleIndex(f);Ke(Io,3*M,d,u),Io.a.applyMatrix4(ka),Io.b.applyMatrix4(ka),Io.c.applyMatrix4(ka),Io.needsUpdate=!0;for(let y=0,C=p.count;y<C;y+=3)if(Ke(Lo,y,p,g),Lo.needsUpdate=!0,Io.intersectsTriangle(Lo))return!0}}else{let h=i+8,d=a[i+6];return je(h,r,fh),!!(s.intersectsBox(fh)&&Ed(h,t,e,n,s)||(je(d,r,fh),s.intersectsBox(fh)&&Ed(d,t,e,n,s)))}}var mh=new ve,Td=new un,za=new un,Tb=new L,wb=new L,Ab=new L,Cb=new L;function Xm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Td.set(t.boundingBox.min,t.boundingBox.max,e),Td.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,d=t.index,u=ri.getPrimitive(),p=ri.getPrimitive(),g=Tb,x=wb,m=null,f=null;s&&(m=Ab,f=Cb);let b=1/0,M=null,y=null;return mh.copy(e).invert(),za.matrix.copy(mh),i.shapecast({boundsTraverseOrder:C=>Td.distanceToBox(C),intersectsBounds:(C,A,P)=>P<b&&P<o?(A&&(za.min.copy(C.min),za.max.copy(C.max),za.needsUpdate=!0),!0):!1,intersectsRange:(C,A)=>{if(t.boundsTree){let P=t.boundsTree;return P.shapecast({boundsTraverseOrder:N=>za.distanceToBox(N),intersectsBounds:(N,S,v)=>v<b&&v<o,intersectsRange:(N,S)=>{for(let v=N,U=N+S;v<U;v++){let k=P.resolveTriangleIndex(v);Ke(p,3*k,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let z=C,X=C+A;z<X;z++){let st=i.resolveTriangleIndex(z);Ke(u,3*st,c,l),u.needsUpdate=!0;let Q=u.distanceToTriangle(p,g,m);if(Q<b&&(x.copy(g),f&&f.copy(m),b=Q,M=z,y=v),Q<r)return!0}}}})}else{let P=Ki(t);for(let N=0,S=P;N<S;N++){Ke(p,3*N,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let v=C,U=C+A;v<U;v++){let k=i.resolveTriangleIndex(v);Ke(u,3*k,c,l),u.needsUpdate=!0;let z=u.distanceToTriangle(p,g,m);if(z<b&&(x.copy(g),f&&f.copy(m),b=z,M=v,y=N),z<r)return!0}}}}}),ri.releasePrimitive(u),ri.releasePrimitive(p),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=M,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(mh),x.applyMatrix4(mh),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function $m(){return typeof SharedArrayBuffer<"u"}var Ha=new Ve.constructor,gh=new Ve.constructor,Xs=new Ws(()=>new Ce),Do=new Ce,Uo=new Ce,wd=new Ce,Ad=new Ce,Cd=!1;function Ym(i,t,e,n){if(Cd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Cd=!0;let s=i._roots,r=t._roots,o,a=0,l=0,c=new ve().copy(e).invert();for(let h=0,d=s.length;h<d;h++){Ha.setBuffer(s[h]),l=0;let u=Xs.getPrimitive();je(0,Ha.float32Array,u),u.applyMatrix4(c);for(let p=0,g=r.length;p<g&&(gh.setBuffer(r[p]),o=Oi(0,0,e,c,n,a,l,0,0,u),gh.clearBuffer(),l+=r[p].length,!o);p++);if(Xs.releasePrimitive(u),Ha.clearBuffer(),a+=s[h].length,o)break}return Cd=!1,o}function Oi(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,h=!1){let d,u;h?(d=gh,u=Ha):(d=Ha,u=gh);let p=d.float32Array,g=d.uint32Array,x=d.uint16Array,m=u.float32Array,f=u.uint32Array,b=u.uint16Array,M=i*2,y=t*2,C=cn(M,x),A=cn(y,b),P=!1;if(A&&C)h?P=s(pn(t,f),vn(t*2,b),pn(i,g),vn(i*2,x),l,o+t,a,r+i):P=s(pn(i,g),vn(i*2,x),pn(t,f),vn(t*2,b),a,r+i,l,o+t);else if(A){let N=Xs.getPrimitive();je(t,m,N),N.applyMatrix4(e);let S=Bn(i),v=On(i,g);je(S,p,Do),je(v,p,Uo);let U=N.intersectsBox(Do),k=N.intersectsBox(Uo);P=U&&Oi(t,S,n,e,s,o,r,l,a+1,N,!h)||k&&Oi(t,v,n,e,s,o,r,l,a+1,N,!h),Xs.releasePrimitive(N)}else{let N=Bn(t),S=On(t,f);je(N,m,wd),je(S,m,Ad);let v=c.intersectsBox(wd),U=c.intersectsBox(Ad);if(v&&U)P=Oi(i,N,e,n,s,r,o,a,l+1,c,h)||Oi(i,S,e,n,s,r,o,a,l+1,c,h);else if(v)if(C)P=Oi(i,N,e,n,s,r,o,a,l+1,c,h);else{let k=Xs.getPrimitive();k.copy(wd).applyMatrix4(e);let z=Bn(i),X=On(i,g);je(z,p,Do),je(X,p,Uo);let st=k.intersectsBox(Do),Q=k.intersectsBox(Uo);P=st&&Oi(N,z,n,e,s,o,r,l,a+1,k,!h)||Q&&Oi(N,X,n,e,s,o,r,l,a+1,k,!h),Xs.releasePrimitive(k)}else if(U)if(C)P=Oi(i,S,e,n,s,r,o,a,l+1,c,h);else{let k=Xs.getPrimitive();k.copy(Ad).applyMatrix4(e);let z=Bn(i),X=On(i,g);je(z,p,Do),je(X,p,Uo);let st=k.intersectsBox(Do),Q=k.intersectsBox(Uo);P=st&&Oi(S,z,n,e,s,o,r,l,a+1,k,!h)||Q&&Oi(S,X,n,e,s,o,r,l,a+1,k,!h),Xs.releasePrimitive(k)}}return P}var _h=new un,Zm=new Ce,Rb={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},xh=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Qc]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let c=new Je(t.index,1,!1);e.setIndex(c)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Rb,[Qc]:!1},e),e.useSharedArrayBuffer&&!$m())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Qc]||(Mm(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ce))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?Hm:Lm)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,l=0){let c=a*2,h=r[c+15]===65535;if(h){let d=s[a+6],u=r[c+14];t(l,h,new Float32Array(n,a*4,6),d,u)}else{let d=a+32/4,u=s[a+6],p=s[a+7];t(l,h,new Float32Array(n,a*4,6),p)||(o(d,l+1),o(u,l+1))}}}raycast(t,e=Ei,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],l=e.isMaterial,c=Array.isArray(e),h=o.groups,d=l?e.side:e,u=this.indirect?Vm:Fm;for(let p=0,g=r.length;p<g;p++){let x=c?e[h[p].materialIndex].side:d,m=a.length;if(u(this,p,x,t,a,n,s),c){let f=h[p].materialIndex;for(let b=m,M=a.length;b<M;b++)a[b].face.materialIndex=f}}return a}raycastFirst(t,e=Ei,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,l=Array.isArray(e),c=null,h=o.groups,d=a?e.side:e,u=this.indirect?Gm:Bm;for(let p=0,g=r.length;p<g;p++){let x=l?e[h[p].materialIndex].side:d,m=u(this,p,x,t,n,s);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=h[p].materialIndex))}return c}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?qm:km;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=ri.getPrimitive(),n=this.indirect?Nm:Im,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let d=o;o=(u,p,g,x,m)=>d(u,p,g,x,m)?!0:n(u,p,this,a,g,x,e)}else o||(a?o=(d,u,p,g)=>n(d,u,this,a,p,g,e):o=(d,u,p)=>p);let l=!1,c=0,h=this._roots;for(let d=0,u=h.length;d<u;d++){let p=h[d];if(l=Em(this,d,r,o,s,c),l)break;c+=p.byteLength}return ri.releasePrimitive(e),l}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=ri.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Ke(o,x*3,a,l)}:g=>{Ke(o,g*3,a,l)},h=ri.getPrimitive(),d=t.geometry.index,u=t.geometry.attributes.position,p=t.indirect?g=>{let x=t.resolveTriangleIndex(g);Ke(h,x*3,d,u)}:g=>{Ke(h,g*3,d,u)};if(r){let g=(x,m,f,b,M,y,C,A)=>{for(let P=f,N=f+b;P<N;P++){p(P),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let S=x,v=x+m;S<v;S++)if(c(S),o.needsUpdate=!0,r(o,h,S,P,M,y,C,A))return!0}return!1};if(s){let x=s;s=function(m,f,b,M,y,C,A,P){return x(m,f,b,M,y,C,A,P)?!0:g(m,f,b,M,y,C,A,P)}}else s=g}return Ym(this,t,e,s)}intersectsBox(t,e){return _h.set(t.min,t.max,e),_h.needsUpdate=!0,this.shapecast({intersectsBounds:n=>_h.intersectsBox(n),intersectsTriangle:n=>_h.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Xm:zm)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return Tm(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{je(0,new Float32Array(n),Zm),t.union(Zm)}),t}};function Rd(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var kA=parseInt("175")>=166,yh=new Ui,Jm=new L,jm=new ve,Pb=Re.prototype.raycast,Ib=aa.prototype.raycast,Km=new L,Wn=new Re,vh=[];function Qm(i,t){this.isBatchedMesh?Lb.call(this,i,t):Db.call(this,i,t)}function Lb(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Wn.material=this.material,Wn.geometry=this.geometry;let o=Wn.geometry.boundsTree,a=Wn.geometry.drawRange;Wn.geometry.boundingSphere===null&&(Wn.geometry.boundingSphere=new jn);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(Wn.geometry.boundsTree=e[h],this.getMatrixAt(l,Wn.matrixWorld).premultiply(r),!Wn.geometry.boundsTree){this.getBoundingBoxAt(h,Wn.geometry.boundingBox),this.getBoundingSphereAt(h,Wn.geometry.boundingSphere);let d=s[h];Wn.geometry.setDrawRange(d.start,d.count)}Wn.raycast(i,vh);for(let d=0,u=vh.length;d<u;d++){let p=vh[d];p.object=this,p.batchId=l,t.push(p)}vh.length=0}Wn.geometry.boundsTree=o,Wn.geometry.drawRange=a,Wn.material=null,Wn.geometry=null}else Ib.call(this,i,t)}function Db(i,t){if(this.geometry.boundsTree){if(this.material===void 0)return;jm.copy(this.matrixWorld).invert(),yh.copy(i.ray).applyMatrix4(jm),Km.setFromMatrixScale(this.matrixWorld),Jm.copy(yh.direction).multiply(Km);let e=Jm.length(),n=i.near/e,s=i.far/e,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=Rd(r.raycastFirst(yh,this.material,n,s),this,i);o&&t.push(o)}else{let o=r.raycast(yh,this.material,n,s);for(let a=0,l=o.length;a<l;a++){let c=Rd(o[a],this,i);c&&t.push(c)}}}else Pb.call(this,i,t)}function tg(i={}){return this.boundsTree=new xh(this,i),this.boundsTree}hn.prototype.computeBoundsTree=tg;Re.prototype.raycast=Qm;{let P=function(){let _=m.clientWidth,T=m.clientHeight;b.setSize(_,T,!1),y.aspect=_/T,y.updateProjectionMatrix(),A=!0},S=function(){b.setClearColor(d(h("--bg")||"#fff")),tt.uBg.value.copy(u(h("--bg")||"#fff")),Ge.uInk.value.copy(u(h("--ink")||"#111")),v=tt.uBg.value.getHSL({}).l<.5,Ge.uEA.value=Rt?.16:v?.32:.38,kn(),A=!0},qn=function(_){Rt=_,I.material=_?oe:jt,I.castShadow=I.receiveShadow=_,O.visible=_,b.shadowMap.enabled=_,b.toneMapping=_?cc:Bi,Ge.uEA.value=_?.16:v?.32:.38,oe.needsUpdate=jt.needsUpdate=!0,i("#t-real").setAttribute("aria-pressed",_),kn()},oi=function(){$t.cmp={ok:u("#2e9e5b"),ahead:u("#1f8fb8"),behind:u("#e0a020"),late:u("#d2402f"),added:u("#3d6fe0"),removed:u("#d2402f")},$t.car=u(h("--car")||"#c1121f"),$t.pru=u(h("--pru")||"#0b4f8a"),$t.prog=u("#2f7fd0"),$t.actT=u("#6fa8dc"),$t.mat=di.map(_=>u(_[1])),$t.tradeHex={Concrete:"#4a78b0",Precast:"#d39233","Electrical Works":"#e0b400","Lighting system":"#f2e27a","Mechanical Works":"#2a9d8f",Earthwork:"#a07850",Asphalt:"#555960",Fence:"#8a63b8","MS-Sub":"#6d5ab8","D&H":"#3fb6a8",WP:"#8c6d46",CMU:"#c0603a",Paint:"#5f9ad1",Finishing:"#a3a8b0",none:"#c9ccd2"},$t.trade=Object.fromEntries(Object.entries($t.tradeHex).map(([_,T])=>[_,u(T)])),$t.carL=d(h("--car")||"#c1121f")},Va=function(_){let T=(_.mat||"").toLowerCase(),F=(_.type||_.name||"").toLowerCase(),R=T+" "+F;return _.cls==="Door"?9:/excav|exc-|backfill/.test(F)?12:/toposolid/.test(F)&&/grading|existing|topo|ground/.test(F.replace("toposolid",""))?20:/road layer 01|asphalt/.test(F)?10:/road layer|subba|base co|gravel|aggregate/.test(F)?11:/bitum|waterproof|membrane/.test(R)?5:/precast/.test(R)?1:/thermal|insulat|polystyrene/.test(R)?6:/concrete|cmu/.test(T)||/agc-str|structural|foundation|duct bank|floor :/.test(F)?/cmu|block/.test(R)?4:/screed/.test(R)?3:/blinding|plain concrete/.test(R)?2:/epoxy|paint/.test(F)?7:/wide flange/.test(F)?8:0:/fpr|fire|sprinkl|fm 200|extinguish/.test(R)?14:/upvc|cpvc|pvc/.test(R)?15:/conduit|duct_bend|el-duct/.test(R)?16:/lighting pole|guard rail|railing|fenc|steel|wide flange/.test(R)||_.cls==="Railing"?8:/light|floodlight|luminaire|camera|security|detector|socket|switch :/.test(R)||_.cls==="FlowTerminal"?18:/electrical equipment|panel|switchgear|transformer|gis|mechanical equipment|reactor|capacitor|battery|charger/.test(R)?17:/cable tray|ladder|duct|pipe|galvan/.test(R)||/^Flow/.test(_.cls)?13:/cmu|block/.test(R)?4:/epoxy|paint/.test(R)?7:/metal|alumin/.test(T)?8:_.cls==="BuildingElementProxy"?19:0},Ga=function(_,T){return!_||!_.as?"not":_.af&&o(_.af)<=T?"done":o(_.as)<=T?"prog":"not"},vs=function(_,T){if(!_||!_.as||o(_.as)>T)return 0;if(_.af&&o(_.af)<=T)return 1;let F=o(_.as),R=_.af?o(_.af):Jt,B=(_.af?100:_.pct||0)/100;return R>F?B*Math.min(1,(T-F+1)/(R-F+1)):B},Fo=function(_,T){if(!_||!_.ps)return 0;let F=o(_.ps),R=o(_.pf);return T<F?0:T>=R?1:(T-F+1)/(R-F+1)},Cr=function(){let _=Qi(),T=0;for(let F of tn){let R=yt[F];R.cost&&(T+=R.cost*vs(Pt[R.act],_))}return T},Rr=function(_){let T=yt[_],F=Pt[T.act],R=T.disc.split("_")[0];if(!ze(T))return"removed";if(!("tw"in T)&&_t[R]&&!F)return"added";if(!F)return"none";let B=Qi(),W=vs(F,B),nt=Fo(F,B);if(W===0&&nt===0)return"future";let ft=W-nt;return ft>=.1?"ahead":ft>=-.05?"ok":ft>=-.3?"behind":"late"},Wa=function(_,T,F){let R=_*4;st[R+3]=T*40,F&&(st[R]=F.r*255,st[R+1]=F.g*255,st[R+2]=F.b*255)},bh=function(_){let T=Pt[yt[_].act];if(!T)return"none";if(ze(yt[_]))return Ga(T,Qi());let F=o(T.ps),R=o(T.pf);return it>R?"done":it>=F?"prog":"not"},kn=function(){if(st){if(oi(),vt){let _=st;Bo("P"),ne.set(st),Bo("A"),re.needsUpdate=!0,st=_}else Bo(zt);X.needsUpdate=!0,A=!0}},Bo=function(_){let T=_==="C"&&xt,F=_==="C"?"C":_,R=Y?new Set(Y.ids):null,B=Y&&Y.act;for(let W=0;W<k;W++){let nt=1,ft=null,ut=yt[W];if(Le==="trade")nt=2,ft=$t.trade[ut.trade]||$t.trade.none,ut.trade||(nt=3);else if(Le==="material")nt=5,ft=$t.mat[ut.mk];else if(Le==="status"){let $=bh(W);$==="prog"?(nt=2,ft=$t.prog):$==="not"||$==="none"?nt=3:(nt=5,ft=$t.mat[ut.mk])}if((nt===5||nt===1)&&(ut.mk===12||ut.mk===20)&&(nt=4,ft=$t.mat[ut.mk]),wt&&(ut.trade&&ut.trade!=="0"?ut.trade:"none")!==wt&&(nt=3),le&&!le.has(W)&&(nt=3),R&&(R.has(W)?(nt=2,ft=Y.kind==="act"?$t.prog:$t.car):V&&(Y.kind==="el"&&B&&ut.act===B?(nt=4,ft=$t.actT):nt=3)),T&&!R){let $=Rr(W);$==="removed"?(nt=4,ft=$t.cmp.removed):$==="future"||$==="none"?nt!==0&&(nt=Le==="material"?nt:3):(nt=2,ft=$t.cmp[$])}(!Xa[ut.disc.split("_")[0]]||!No(ut,F))&&(nt=0),Wa(W,nt,ft)}},j=function(_,T){let F=T||Nt.boundingBox,R=F.getCenter(new L),B=Math.max(F.getSize(new L).length()/2,1.5),W=_?new L(1,.8,1.1).normalize():y.position.clone().sub(C.target).normalize(),nt=B/Math.sin(Aa.degToRad(y.fov/2))*(y.aspect<1?1.3:.78);C.target.copy(R),y.position.copy(R).addScaledVector(W,nt),y.near=Math.max(nt/500,.05),y.far=nt*20,y.updateProjectionMatrix(),C.update(),A=!0},kt=function(){let _=Object.values(Pt).flatMap(B=>[o(B.ps),o(B.pf)]);H=Math.min(..._)-7,mt=Math.max(..._)+7,At.min=H,At.max=mt,At.step=1;let T=B=>(B-H)/(mt-H)*100+"%",F=Object.values(Pt).map(B=>`<i style="left:${T(o(B.ps))}"></i>`).join("");for(let B=new Date(H*864e5);B<=new Date(mt*864e5);B.setUTCMonth(B.getUTCMonth()+1)){let W=Date.UTC(B.getUTCFullYear(),B.getUTCMonth(),1)/864e5;W>=H&&(F+=`<span class="m" style="left:${T(W)}">${new Date(W*864e5).toLocaleDateString("en-GB",{month:"short",timeZone:"UTC"})}</span>`)}l>=H&&l<=mt&&(F+=`<i class="today" style="left:${T(l)}"></i><span class="tl-lab" style="left:${T(l)}">Today</span>`),xt&&Jt>=H&&Jt<=mt&&(F+=`<i class="ddate" style="left:${T(Jt)}"></i><span class="tl-lab dd" style="left:${T(Jt)}">Data date</span>`),i("#ticks").innerHTML=F;let R=mt-H+1;if(Lt=new Float64Array(R),yt.forEach(B=>{if(ze(B))return;let W=Pt[B.act];if(!W||!B.cost)return;let nt=o(W.ps)-H,ft=o(W.pf)-H,ut=ft-nt+1;for(let $=nt;$<=ft;$++)Lt[$]+=B.cost/ut}),ae=new Float64Array(R),xt){yt.forEach(B=>{if(!ze(B)||!B.cost)return;let W=Pt[B.act];if(!W||!W.as)return;let nt=o(W.as),ft=W.af?o(W.af):Jt,ut=B.cost*(W.af?1:(W.pct||0)/100),$=ft-nt+1;if(!($<=0||ut<=0))for(let ht=nt;ht<=Math.min(ft,Jt);ht++)ht-H>=0&&ht-H<R&&(ae[ht-H]+=ut/$)});for(let B=1;B<R;B++)ae[B]+=ae[B-1];ce=yt.reduce((B,W)=>B+(ze(W)&&W.cost||0),0)}for(let B=1;B<R;B++)Lt[B]+=Lt[B-1];Zt=yt.reduce((B,W)=>B+(ze(W)?0:W.cost||0),0)},en=function(_){it=Math.max(H,Math.min(mt,_)),At.value=it,i("#datel").textContent=a(it);let T=Yt.project&&Yt.project.schedule||"baseline";i("#dates").textContent=xt?zt==="P"&&!vt?"Planned \xB7 "+T:`Actual as of ${a(Qi())}${it>Jt?" (data date)":""}`:(it===l?"Today":it<l?"Past":"Planned")+" \xB7 "+T,kn(),mn(),zn(),De(),fn(),Y&&Nr()},nn=function(_){Me=_,Me&&it>=mt&&en(H),i("#playic").innerHTML=Me?'<path d="M3 2h4v12H3zM9 2h4v12H9z"/>':'<path d="M4 2l10 6-10 6z"/>',i("#play").setAttribute("aria-label",Me?"Pause timeline":"Play timeline")},De=function(){let _=i("#legend");if(xt&&zt==="C"&&!vt){let T=(F,R)=>`<span><i style="background:${F}"></i>${R}</span>`;_.innerHTML=T("#2e9e5b","On track")+T("#1f8fb8","Ahead")+T("#e0a020","Behind")+T("#d2402f","Late (>30% behind)")+T("#3d6fe0","Added in Live")+'<span><i style="background:#d2402f;opacity:.35"></i>Removed (Rev0 only)</span>'}else Le==="status"?_.innerHTML='<span><i style="background:linear-gradient(90deg,#b9b3a8 50%,#e2d8c4 50%)"></i>Complete</span><span><i style="background:#2f7fd0"></i>In progress</span><span><i style="background:var(--rule);outline:1px solid var(--mute)"></i>Not started</span><span><i style="background:var(--car)"></i>Selected</span>':_.innerHTML=""},ee=function(){let _=yt.filter($=>!ze($)&&_e[$.ref]).length,T=yt.filter($=>!ze($)&&Pt[$.act]).length,F=zi.map(([$,ht])=>{let K=yt.filter(dt=>dt.disc===$&&!ze(dt));return[$,ht,K.length,K.reduce((dt,Xt)=>dt+(Xt.cost||0),0)]}),R=Yt.project||{},B=$=>$?a(o($)):"\u2013",nt=(($,ht)=>{if(!$||!ht)return null;let[K,dt,Xt]=$.split("-").map(Number),[Ct,Ft,he]=ht.split("-").map(Number);return Math.round(((Ct-K)*12+(Ft-dt)+(he-Xt)/30)*10)/10})(R.p6Start,R.p6Finish);i("#pinfo").innerHTML=[["Project manager",(R.projectManager||"\u2013").replace(/^eng(ineer)?\.?\s+/i,"")],["Date of award",B(R.awardDate)],["Contract signed",B(R.contractDate)],["Completion time",nt!=null?`${e(nt,nt%1?1:0)} months`:"\u2013",R.p6Start?`P6: ${B(R.p6Start)} \u2192 ${B(R.p6Finish)}`:""],["BIM items amount",s(Yt.totals&&Yt.totals.bim||Zt)]].map(([$,ht,K])=>`<div class="pi"><span>${t($)}</span><div><b>${t(ht)}</b>${K?`<small>${t(K)}</small>`:""}</div></div>`).join("");let ft={};yt.forEach(($,ht)=>{if(ze($))return;let K=$.trade&&$.trade!=="0"?$.trade:"none";ft[K]||={n:0,c:0},ft[K].n++,ft[K].c+=$.cost||0});let ut=Math.max(...Object.values(ft).map($=>$.c));i("#trades").innerHTML=Object.entries(ft).sort(($,ht)=>ht[1].c-$[1].c).map(([$,ht])=>`<button class="row" data-tr="${t($)}" aria-pressed="false"><span class="sw" style="background:${$t.tradeHex[$]||$t.tradeHex.none}"></span><span class="t">${$==="none"?"Not linked":t($)}</span><span class="v">${s(ht.c)}</span><span class="meter"><i style="width:${ht.c/ut*100}%;background:${$t.tradeHex[$]||$t.tradeHex.none}"></i></span></button>`).join(""),i("#trades").addEventListener("click",$=>{let ht=$.target.closest(".row");if(ht){wt=wt===ht.dataset.tr?null:ht.dataset.tr;for(let K of i("#trades").children)K.setAttribute("aria-pressed",K.dataset.tr===wt);kn()}}),i("#acts").addEventListener("click",$=>{let ht=$.target.closest(".grow[data-a]");ht&&Sh(ht.dataset.a)}),i("#gtog").addEventListener("click",()=>{let $=i("#gbody"),ht=$.hidden;$.hidden=!ht,i("#gtog").setAttribute("aria-expanded",ht)})},mn=function(){if(!i("#scurve"))return;let _=i("#scurve svg"),T=_.clientWidth,F=_.clientHeight;if(!T||!Lt)return;let R=Math.round(it-H),B=Lt[R]||0;i("#pv").innerHTML=`${s(B)}<small>${e(B/Zt*100,1)}% of ${s(Zt)}</small>`;let W=Lt.length,nt=K=>K/(W-1)*T,ft=K=>F-16-K/Zt*(F-24),ut="";for(let K=0;K<W;K+=2)ut+=(K?"L":"M")+nt(K).toFixed(1)+","+ft(Lt[K]).toFixed(1);let $="";for(let K=0;K<=R;K+=2)$+=(K?"L":"M")+nt(K).toFixed(1)+","+ft(Lt[K]).toFixed(1);let ht=nt(Math.round(l-H));_.innerHTML=`<line x1="0" x2="${T}" y1="${F-16}" y2="${F-16}" style="stroke:var(--rule)"/>
  <path d="${$}L${nt(R)},${F-16}L0,${F-16}Z" style="fill:var(--pru)" opacity=".12"/>
  <path d="${ut}" fill="none" style="stroke:var(--pru)" stroke-width="2"/>
  ${l>=H&&l<=mt?`<line x1="${ht}" x2="${ht}" y1="0" y2="${F-16}" style="stroke:var(--car)" stroke-dasharray="3 3"/>`:""}
  <line x1="${nt(R)}" x2="${nt(R)}" y1="0" y2="${F-16}" style="stroke:var(--ink)"/><circle cx="${nt(R)}" cy="${ft(B)}" r="4" style="fill:var(--pru);stroke:var(--panel)" stroke-width="2"/>
  <text x="0" y="${F-2}" font-size="11" style="fill:var(--mute)">${t(a(H))}</text><text x="${T}" y="${F-2}" font-size="11" style="fill:var(--mute)" text-anchor="end">${t(a(mt))}</text>`},zn=function(){let _=Object.entries(Pt).filter(([Ct,Ft])=>o(Ft.ps)<=it&&o(Ft.pf)>=it).sort((Ct,Ft)=>Ct[1].ps.localeCompare(Ft[1].ps)||Ct[1].pf.localeCompare(Ft[1].pf)),T=Object.entries(Pt).filter(([Ct,Ft])=>o(Ft.pf)<it).sort((Ct,Ft)=>Ft[1].pf.localeCompare(Ct[1].pf)||Ft[1].ps.localeCompare(Ct[1].ps)),F=[..._,...T],R=!1;F.length||(F=Object.entries(Pt).filter(([Ct,Ft])=>o(Ft.ps)>it).sort((Ct,Ft)=>Ct[1].ps.localeCompare(Ft[1].ps)).slice(0,6),R=!0),i("#acth").textContent=R?"Coming up":"Activities to date",i("#actcap").textContent=R?`Nothing started by ${a(it)} \xB7 next to start`:`${_.length} in progress \xB7 ${T.length} complete on ${a(it)} \xB7 tap a bar to highlight it`;let B=Lt&&Lt[Math.max(0,Math.min(Lt.length-1,Math.round(it-H)))]||0;if(i("#ctd").innerHTML=`<span>Cost to date</span><b>${s(B)}</b><small>${e(Ne()?B/Ne()*100:0,1)}% of ${s(Ne())} \xB7 planned${xt?` \xB7 <em class="ctdA">actual ${s(Cr())} (${a(Qi())})</em>`:" (actual pending)"}</small>`,!F.length){i("#acts").innerHTML='<div class="gempty">No activities.</div>';return}let W=it,nt=it;for(let[,Ct]of F)W=Math.min(W,o(Ct.ps)),nt=Math.max(nt,o(Ct.pf));let ft=nt-W;W-=Math.max(3,ft*.06),nt+=Math.max(3,ft*.06);let ut=Ct=>((Ct-W)/(nt-W)*100).toFixed(3)+"%",$=Ct=>(Ct-W)/(nt-W)>.04&&(Ct-W)/(nt-W)<.96,ht=nt-W,K=ht<=45?7:ht<=120?14:0,dt="";if(K){let Ct=Math.ceil(W);for(;new Date(Ct*864e5).getUTCDay()!==1;)Ct++;for(;Ct<=nt;Ct+=K)$(Ct)&&(dt+=`<em style="left:${ut(Ct)}"></em><span style="left:${ut(Ct)}">${new Date(Ct*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"})}</span>`)}else{let Ct=new Date(W*864e5);for(let Ft=Date.UTC(Ct.getUTCFullYear(),Ct.getUTCMonth()+1,1)/864e5;Ft<=nt;Ft=Date.UTC(new Date(Ft*864e5).getUTCFullYear(),new Date(Ft*864e5).getUTCMonth()+1,1)/864e5)$(Ft)&&(dt+=`<em style="left:${ut(Ft)}"></em><span style="left:${ut(Ft)}">${new Date(Ft*864e5).toLocaleDateString("en-GB",{month:"short",year:"2-digit",timeZone:"UTC"})}</span>`)}let Xt=`<i class="gc" style="left:${ut(it+.5)}"></i>`+(l>=W&&l<=nt&&l!==it?`<i class="gtd" style="left:${ut(l+.5)}"></i>`:"");i("#acts").innerHTML=`<div class="grow gax"><span class="gn">Activity</span><span class="gt">${dt}${Xt}</span></div>`+F.map(([Ct,Ft])=>{let he=o(Ft.ps),Fe=o(Ft.pf)+1,Ye=Math.max(0,Math.min(1,(it+.5-he)/(Fe-he))),ie=!R&&Fe<=it,sn=(It[Ct]||[]).reduce((Kt,rt)=>Kt+(yt[rt].cost||0),0);return`<button class="grow" data-a="${t(Ct)}" aria-pressed="${!!(Y&&Y.kind==="act"&&Y.act===Ct)}" title="${t(Ft.name)} \xB7 ${t(Ct)} \xB7 ${s(sn)}${ie?" \xB7 Complete":""} \xB7 ${t(a(he))} \u2192 ${t(a(Fe-1))}"><span class="gn"><span class="t">${ie?'<i class="ck" aria-label="Complete">\u2713</i> ':""}${t(Ft.name)}</span></span><span class="gt"><i class="gb${R?" nx":ie?" dn":""}" style="left:${ut(he)};width:calc(${ut(Fe)} - ${ut(he)})">${R?"":`<i style="width:${(Ye*100).toFixed(1)}%"></i>`}</i>${Xt}</span></button>`}).join("")},ts=function(){document.querySelectorAll("#vseg [data-ver]").forEach(_=>_.setAttribute("aria-pressed",(_.dataset.ver==="S"?vt:!vt&&_.dataset.ver===zt)?"true":"false")),i("#stage").classList.toggle("split",vt)},Qn=function(_){_==="S"?(vt=!vt,!vt&&zt==="C"&&(zt="C")):(vt=!1,zt=_),ts(),P(),Y&&Dr(),en(it)},es=function(_){if(Le!==_){if(Le=_,i("#tleg").hidden=_!=="trade",_!=="trade"&&wt){wt=null;for(let T of i("#trades").children)T.setAttribute("aria-pressed",!1)}for(let T of document.querySelectorAll(".seg:not(.vseg) button"))T.setAttribute("aria-pressed",T.dataset.cm===_);kn(),De()}},gn=function(_){Ue=_;for(let[T,F]of[["sel","#t-sel"],["dist","#t-dist"],["area","#t-area"]])i(F).setAttribute("aria-pressed",T===_);dn=null,Zs(),bn(_==="dist"?"Click two points on the model. Points snap to nearby corners.":_==="area"?"Click the corners of the area, then double-click or press Enter to close it.":"",_==="sel"?1:0)},bn=function(_,T){let F=i("#hint");F.textContent=_,clearTimeout(ti),T>1&&(ti=setTimeout(()=>F.textContent="",T))},ns=function(_){let T=f.getBoundingClientRect();if(!vt)return{x:T.left,w:T.width,s:"R"};let F=T.width/2;return _-T.left<F?{x:T.left,w:F,s:"L"}:{x:T.left+F,w:T.width-F,s:"R"}},$s=function(_,T,F){let R=f.getBoundingClientRect(),B=ns(_),W=y;vt&&(W=y.clone(),W.aspect=B.w/R.height,W.updateProjectionMatrix()),Pr.set((_-B.x)/B.w*2-1,-(T-R.top)/R.height*2+1),Cn.setFromCamera(Pr,W);let nt=vt&&B.s==="L"?ne:st;$s.side=B.s;let ft=Cn.intersectObject(I),ut=Nt.attributes.eid.array,$=null;for(let ht of ft){if(vi&&!Rn.containsPoint(ht.point))continue;let K=ut[ht.face.a],dt=Math.round(nt[K*4+3]/40);if(dt!==0){if(dt===3||dt===4){$||={h:ht,i:K};continue}return{h:ht,i:K}}}return F?null:$},Pd=function(_,T,F){let R=f.getBoundingClientRect(),B=Nt.attributes.position,W=_.point.clone(),nt=14,ft=!1;for(let ut of[_.face.a,_.face.b,_.face.c]){let $=new L().fromBufferAttribute(B,ut),ht=$.clone().project(y),K=Math.hypot((ht.x+1)/2*R.width+R.left-T,(1-ht.y)/2*R.height+R.top-F);K<nt&&(nt=K,W=$,ft=!0)}return{p:W,snapped:ft}},eg=function(_){if(Ue==="sel"){let F=$s(_.clientX,_.clientY,!0),R=F?F.i:-1;R!==Ut&&(Ut=R,tt.uHov.value=R,A=!0,f.style.cursor=R>=0?"pointer":"");return}let T=$s(_.clientX,_.clientY,!0);if(!T){Lr=null,Zs();return}Lr=Pd(T.h,_.clientX,_.clientY),Zs()},ng=function(_){if(Ue==="sel"){let R=$s(_.clientX,_.clientY);Ot=$s.side||"R",R?Nd(R.i,R.h.point):Dr();return}let T=$s(_.clientX,_.clientY,!0);if(!T)return;let F=Pd(T.h,_.clientX,_.clientY);dn||(dn={kind:Ue,pts:[]}),dn.pts.push(F.p.clone()),Ue==="dist"&&dn.pts.length===2&&(Ld(dn),dn=null),Zs()},Mh=function(_){let T=document.createElement("div");return T.className="mlabel",T.innerHTML=_,m.appendChild(T),T},Id=function(_){let T=new L;for(let F=0;F<_.length;F++){let R=_[F],B=_[(F+1)%_.length];T.x+=(R.y-B.y)*(R.z+B.z),T.y+=(R.z-B.z)*(R.x+B.x),T.z+=(R.x-B.x)*(R.y+B.y)}return T.length()/2},Ld=function(_){let T=new qi,F=_.kind==="area"?[..._.pts,_.pts[0]]:_.pts,R=new fr(new hn().setFromPoints(F),ig());R.renderOrder=10,T.add(R);let B=new lo(new hn().setFromPoints(_.pts),new pr({color:$t.carL,size:7,sizeAttenuation:!1,depthTest:!1}));B.renderOrder=11,T.add(B);let W,nt;if(_.kind==="area"){let ft=new hn().setFromPoints(_.pts),ut=[];for(let K=1;K<_.pts.length-1;K++)ut.push(0,K,K+1);ft.setIndex(ut);let $=new Re(ft,new ms({color:$t.carL,transparent:!0,opacity:.18,side:Fn,depthTest:!1}));$.renderOrder=9,T.add($);let ht=_.pts.reduce((K,dt,Xt)=>K+dt.distanceTo(_.pts[(Xt+1)%_.pts.length]),0);W=`${e(Id(_.pts),2)} m\xB2<small>perimeter ${e(ht,2)} m</small>`,nt=_.pts.reduce((K,dt)=>K.add(dt),new L).divideScalar(_.pts.length)}else{let[ft,ut]=_.pts;W=`${e(ft.distanceTo(ut),3)} m<small>\u0394h ${e(Math.abs(ut.y-ft.y),2)} m</small>`,nt=ft.clone().add(ut).multiplyScalar(.5)}M.add(T),Ya.push({obj:T,lab:Mh(W),at:nt}),A=!0},Dd=function(){dn&&dn.kind==="area"&&dn.pts.length>=3&&(Ld(dn),dn=null,Zs())},Zs=function(){Ys&&(M.remove(Ys),Ys=null),Hi&&(Hi.remove(),Hi=null);let _=dn?[...dn.pts]:[];if(Lr&&Ue!=="sel"&&_.push(Lr.p),_.length){if(Ys=new qi,_.length>1){let F=new fr(new hn().setFromPoints(_),new ha({color:$t.carL,dashSize:.3,gapSize:.2,depthTest:!1}));F.computeLineDistances(),F.renderOrder=10,Ys.add(F)}let T=new lo(new hn().setFromPoints(_),new pr({color:$t.carL,size:Lr&&Lr.snapped?11:7,sizeAttenuation:!1,depthTest:!1}));T.renderOrder=11,Ys.add(T),M.add(Ys),dn&&dn.kind==="dist"&&_.length===2&&(Hi=Mh(`${e(_[0].distanceTo(_[1]),3)} m`),Hi.dataset.at=JSON.stringify(_[0].clone().add(_[1]).multiplyScalar(.5).toArray())),dn&&dn.kind==="area"&&_.length>=3&&(Hi=Mh(`${e(Id(_),2)} m\xB2`),Hi.dataset.at=JSON.stringify(_.reduce((F,R)=>F.add(R),new L).divideScalar(_.length).toArray()))}A=!0},Nd=function(_,T){q.pick&&(q.pick=null,fn()),Y={kind:"el",ids:[_],i:_,act:yt[_].act,anchor:T?T.clone():ot[_].getCenter(new L)},is.b1=is.b2=null,kn(),Nr(),zn(),vi&&Ss()},Sh=function(_){if(Y&&Y.kind==="act"&&Y.act===_){Dr();return}q.pick&&(q.pick=null,fn());let T=It[_]||[],F=new Ce;T.forEach(R=>F.union(ot[R])),Y={kind:"act",ids:T,act:_,anchor:F.getCenter(new L).setY(F.max.y)},vi&&(i("#secfit").disabled=!1),is.b1=is.b2=null,kn(),Nr(),zn(),j(!1,F.clone().expandByScalar(2)),innerWidth<=900&&i("#cards").classList.contains("open")&&i("#cardtoggle").click()},Dr=function(){Y=null,typeof q<"u"&&q.pick&&(q.pick=null,fn()),typeof vi<"u"&&vi&&(i("#secfit").disabled=!0),Js.style.display=js.style.display="none",Ud.innerHTML="",kn(),zn()},Eh=function(_,T){let F=Yt.costParts||[];if(!F.length)return"";if(!_)return'<div class="sec">Cost breakdown</div><div class="desc">No breakdown in the BOQ for this line.</div>';let R=_.reduce((B,W)=>B+W,0)||1;return'<div class="sec">Cost breakdown</div><div class="cbk">'+F.map((B,W)=>_[W]>.5?`<div class="cbr"><span>${t(B.label)}</span><b>${n(_[W])}</b><i><i style="width:${(_[W]/R*100).toFixed(1)}%"></i></i><em>${e(_[W]/R*100,1)}%</em></div>`:"").join("")+"</div>"},Nr=function(){if(!Y)return;let _,T,F=R=>typeof R=="number"?e(R,Math.abs(R)<100?3:1):typeof R=="boolean"?R?"Yes":"No":R;if(Y.kind==="el"){let R=yt[Y.i];_=Ur(`${(zi.find(K=>K[0]===R.disc)||[,""])[1]} \xB7 ${R.cls}${R.storey?" \xB7 "+R.storey:""}`,(R.type||R.name||"").replace(/^.*?:\s*/,""),"b1")+`<div class="big"><div><span>Quantity</span><b>${R.q?e(R.q,2)+" "+t(R.u||""):"\u2013"}</b></div></div>`+bs([["Category",R.cat],["System",R.sys],["Family",R.name&&R.name.split(":")[1]],["Material",R.mat||di[R.mk][0]],["IFC GUID",R.guid]])+`<details><summary>All properties</summary>${Object.entries(R.ps).map(([K,dt])=>`<h4>${t(K)}</h4>`+bs(Object.entries(dt).map(([Xt,Ct])=>[Xt,F(Ct)]))).join("")}</details>`;let B=Pt[R.act],W=_e[R.ref],nt=W?W.parent||R.ref:null,ut=(R.u==="LOT"||R.u==="Count")&&nt?yt.reduce((K,dt,Xt)=>{let Ct=_e[dt.ref];return dt.v===R.v&&Ct&&(Ct.parent||dt.ref)===nt&&(K.ids.push(Xt),K.c+=dt.cost||0),K},{ids:[],c:0}):null,$=ut&&ut.ids.length>1?`<div class="reft"><span>BIM items amount \xB7 ${t(nt)}</span><b>SAR ${e(_e[nt]&&_e[nt].bimAmt!=null?_e[nt].bimAmt:ut.c,2)}</b><small>BOQ line ${t(nt)} \xB7 ${e(ut.ids.length)} elements share this reference number${_e[nt]&&_e[nt].bimAmt!=null&&Math.abs(_e[nt].bimAmt-ut.c)>1?` \xB7 modeled ${n(ut.c)}`:""}</small><button type="button" data-refiso="${t(nt)}">${xe===nt?"Show whole model":`Highlight all ${e(ut.ids.length)} in the model`}</button></div>`:"";_+=$;let ht="";if(xt){let K="tw"in R?yt[R.tw]:null,dt=ze(R)?K:R,Xt=ze(R)?R:K,Ct=Qi(),Ft={ok:"On track",ahead:"Ahead of plan",behind:"Behind plan",late:"Late",future:"Not due yet",added:"Added in Live",removed:"Removed in Live",none:"No activity"}[ze(R)?Rr(Y.i):K?Rr(R.tw):"removed"],he=B?Math.round(vs(B,Ct)*100):null,Fe=B?Math.round(Fo(B,Ct)*100):null;ht=`<div class="pav"><div class="pvh"><span class="vtag ${ze(R)?"a":"p"}">${ze(R)?"Actual \xB7 Live model":"Planned \xB7 Rev0 model"}</span><b class="vst">${t(Ft)}</b></div><table class="pvt"><thead><tr><th></th><th>Planned</th><th>Actual</th></tr></thead><tbody><tr><td>BIM amount</td><td>${dt?s(dt.cost||0):"\u2013"}</td><td>${Xt?s(Xt.cost||0):"\u2013"}</td></tr><tr><td>Quantity</td><td>${dt&&dt.q?e(dt.q,2)+" "+t(dt.u||""):"\u2013"}</td><td>${Xt&&Xt.q?e(Xt.q,2)+" "+t(Xt.u||""):"\u2013"}</td></tr>`+(B?`<tr><td>Start</td><td>${a(o(B.ps))}</td><td>${B.as?a(o(B.as)):B.es?"fcst "+a(o(B.es)):"\u2013"}</td></tr><tr><td>Finish</td><td>${a(o(B.pf))}</td><td>${B.af?a(o(B.af)):B.ef?"fcst "+a(o(B.ef)):"\u2013"}</td></tr>${B.af||B.ef?(()=>{let Ye=o(B.af||B.ef)-o(B.pf);return`<tr><td>Finish variance${B.af?"":" (fcst)"}</td><td></td><td class="${Ye>0?"neg":"pos"}">${Ye>0?"+":""}${Ye} d</td></tr>`})():""}<tr><td>% complete (${a(Ct)})</td><td>${Fe}%</td><td>${he}%</td></tr>`:"")+`</tbody></table>${!K&&R.disc.split("_")[0]&&!_t[R.disc.split("_")[0]]?'<small class="pvn">No GUID match: this model was re-exported, so element-level planned/actual pairs are not available.</small>':""}</div>`}T=Ur("Activity \xB7 Cost (5D)",B?B.name:"No activity linked","b2")+ht+`<div class="big"><div><span>BIM amount (this element)</span><b>${s(R.cost||0)}</b></div><div><span>Quantity</span><b>${R.q?e(R.q,2)+" "+t(R.u||""):"\u2013"}</b></div></div>`+$+Eh(R.cb,R.cost)+(B?`<div class="desc">${Fd(R.act)}</div>`+bs([["Activity ID",R.act],["Planned start",a(o(B.ps))],["Planned finish",a(o(B.pf))],["Duration",o(B.pf)-o(B.ps)+1+" days"],["Total float",B.tf!=null?e(B.tf,0)+" days":null],["WBS",B.wbs],["Activity modeled cost",n((It[R.act]||[]).reduce((K,dt)=>K+(yt[dt].cost||0),0))]]):"")+(W?`<div class="sec">BOQ item ${t(R.ref)}${W.parent?" \u2192 line "+t(W.parent):""} \xB7 ${t(W.trade||"")}</div><div class="desc">${t(W.desc)}</div>`+bs([["BOQ quantity",e(W.qty,2)+" "+(W.unit||"")],["BIM quantity (line)",W.bimQty!=null?e(W.bimQty,2)+" "+(W.unit||""):null],["BOQ amount",n(W.amt)],["BIM amount (line)",W.bimAmt!=null?n(W.bimAmt):null],["Status",W.status]]):R.ref?`<div class="sec">BOQ</div><div class="desc">Reference "${t(R.ref)}" is not in the BOQ.</div>`:'<div class="sec">BOQ</div><div class="desc">No AGC_Reference Number on this element.</div>')}else if(Y.kind==="set"){let R=Y.pick,B={},W=0,nt=(Yt.costParts||[]).map(()=>0),ft=!1,ut={};Y.ids.forEach(ht=>{let K=yt[ht],dt=(ss[K.act]||[])[R.k]||0;K.u&&K.q&&(B[K.u]=(B[K.u]||0)+K.q*dt),W+=(K.cost||0)*dt,K.cb&&(ft=!0,K.cb.forEach((Xt,Ct)=>nt[Ct]+=Xt*dt)),ut[K.act]=(ut[K.act]||0)+(R.get(K)||0)*dt});let $=Object.entries(ut).filter(([,ht])=>ht>0).sort((ht,K)=>K[1]-ht[1]);_=Ur(`${R.chart} \xB7 ${we[R.k].label}`,"Planned in this month","b1")+`<div class="big"><div><span>${t(R.label)}</span><b>${t(R.fmt(R.value))}</b></div></div><div class="sec">Quantities in the month</div>`+bs(Object.entries(B).sort((ht,K)=>K[1]-ht[1]).slice(0,8).map(([ht,K])=>[ht,e(K,2)+" "+ht])),T=Ur(`${R.chart} \xB7 ${we[R.k].label}`,`${$.length} activit${$.length===1?"y":"ies"} contributing`,"b2")+`<div class="big"><div><span>BIM amount in the month</span><b>${s(W)}</b></div></div>`+Eh(ft?nt:null,W)+'<div class="sec">Activities \xB7 tap one to highlight it</div><div class="alist">'+$.slice(0,12).map(([ht,K])=>`<button class="arow" data-act="${t(ht)}"><span>${t((Pt[ht]||{}).name||ht)}<small>${t(ht)}</small></span><b>${t(R.fmt(K))}</b></button>`).join("")+($.length>12?`<div class="desc">+ ${$.length-12} more</div>`:"")+"</div>"}else{let R=Pt[Y.act],B=Y.ids,W={},nt=0,ft=new Set,ut=(Yt.costParts||[]).map(()=>0),$=!1;B.forEach(ht=>{let K=yt[ht];nt+=K.cost||0,K.u&&K.q&&(W[K.u]=(W[K.u]||0)+K.q),K.ref&&ft.add(K.ref),K.cb&&($=!0,K.cb.forEach((dt,Xt)=>ut[Xt]+=dt))}),_=Ur("Activity","Quantities","b1")+bs(Object.entries(W).map(([ht,K])=>["Total "+ht,e(K,2)+" "+ht]))+'<div class="sec">BOQ items</div>'+bs([...ft].map(ht=>[ht,(_e[ht]&&_e[ht].desc||"").slice(0,60)])),T=Ur(`Activity \xB7 ${Y.act}`,R.name,"b2")+`<div class="big"><div><span>BIM amount</span><b>${s(nt)}</b></div><div><span>Planned duration</span><b>${o(R.pf)-o(R.ps)+1} days</b></div></div><div class="desc">${Fd(Y.act)}</div>`+Eh($?ut:null,nt)+bs([["Planned start",a(o(R.ps))],["Planned finish",a(o(R.pf))],["Total float",R.tf!=null?e(R.tf,0)+" days":null],["WBS",R.wbs],["P6 status",R.st]])}Js.innerHTML=_,js.innerHTML=T,Js.style.display=js.style.display="block",A=!0},sg=function(){if(!Y)return;let _=m.clientWidth,T=m.clientHeight,F=_,R=0,B=y;vt&&(F=Math.floor(_/2),Ot==="R"&&(R=F,F=_-F),B=y.clone(),B.aspect=F/T,B.updateProjectionMatrix());let W=Y.anchor.clone().project(B),nt=W.z<1;fi={x:R+(W.x+1)/2*F,y:(1-W.y)/2*T},F=_;let ft="";if(innerWidth>700){let ut=($,ht,K,dt)=>{let Xt=$.offsetWidth,Ct=$.offsetHeight,Ft=is[ht]||{x:K(Xt),y:dt(Ct)},he=Math.max(8,Math.min(F-Xt-8,fi.x+Ft.x)),Fe=Math.max(8,Math.min(T-Ct-8,fi.y+Ft.y));$.style.left=he+"px",$.style.top=Fe+"px";let Ye=Math.max(he,Math.min(fi.x,he+Xt)),ie=Math.max(Fe,Math.min(fi.y,Fe+Ct));return`<path d="M${fi.x},${fi.y} L${Ye},${ie}" stroke-width="1.5" fill="none" style="stroke:${ht==="b1"?"var(--car)":"var(--pru)"}"/>`};ft+=ut(Js,"b1",$=>-$-70,$=>-$*.5-60),ft+=ut(js,"b2",()=>70,$=>-$*.5+40)}nt&&(ft+=`<circle cx="${fi.x}" cy="${fi.y}" r="6" style="fill:var(--car);stroke:var(--panel)" stroke-width="2"/><circle cx="${fi.x}" cy="${fi.y}" r="12" fill="none" style="stroke:var(--car)" opacity=".35"/>`),Ud.innerHTML=ft},rg=function(){let _=m.clientWidth,T=m.clientHeight,F=(R,B)=>{let W=B.clone().project(y);R.style.display=W.z<1?"":"none",R.style.left=(W.x+1)/2*_+"px",R.style.top=(1-W.y)/2*T+"px"};for(let R of Ya)F(R.lab,R.at);Hi&&F(Hi,new L().fromArray(JSON.parse(Hi.dataset.at)))},og=function(){ai=Nt.boundingBox.clone().expandByScalar(.5),Rn.copy(ai),i("#secrows").innerHTML=Th.map(([_,T])=>`<div class="srow"><div class="slab"><b>${T}</b><span id="sv-${_}"></span></div>
    <label>From<input type="range" id="s0-${_}" min="${ai.min[_].toFixed(1)}" max="${ai.max[_].toFixed(1)}" step="0.1" value="${ai.min[_].toFixed(1)}" aria-label="${T} from"></label>
    <label>To<input type="range" id="s1-${_}" min="${ai.min[_].toFixed(1)}" max="${ai.max[_].toFixed(1)}" step="0.1" value="${ai.max[_].toFixed(1)}" aria-label="${T} to"></label></div>`).join("");for(let[_]of Th)for(let T of[0,1])i(`#s${T}-${_}`).addEventListener("input",F=>{let R=+F.target.value;T===0?Rn.min[_]=Math.min(R,Rn.max[_]-.1):Rn.max[_]=Math.max(R,Rn.min[_]+.1),Ss()});Ss()},Ss=function(){Q.uSec.value=vi?1:0,Q.uBMin.value.copy(Rn.min),Q.uBMax.value.copy(Rn.max),Ms.visible=vi&&i("#secshow").checked;for(let[_]of Th){i(`#s0-${_}`).value=Rn.min[_],i(`#s1-${_}`).value=Rn.max[_];let T=Rn.max[_]-Rn.min[_];i(`#sv-${_}`).textContent=`${e(T,1)} m of ${e(ai.max[_]-ai.min[_],1)} m`}i("#t-sec").setAttribute("aria-pressed",vi),i("#secpanel").hidden=!vi,i("#secfit").disabled=!Y,A=!0},wh=function(_){vi=_,Ss(),_&&innerWidth<=900&&i("#cards").classList.contains("open")&&i("#cardtoggle").click()},lg=function(){we=[];let _=new Date(H*864e5),T=_.getUTCFullYear(),F=_.getUTCMonth();for(;;){let R=Date.UTC(T,F,1)/864e5,B=Date.UTC(T,F+1,1)/864e5;if(R>mt)break;we.push({d0:R,d1:B,label:new Date(R*864e5).toLocaleDateString("en-GB",{month:"short",year:"2-digit",timeZone:"UTC"})}),++F>11&&(F=0,T++)}for(let[R,B]of Object.entries(Pt)){let W=o(B.ps),nt=o(B.pf)+1,ft=nt-W;if(ss[R]=we.map(ut=>ft>0?Math.max(0,Math.min(nt,ut.d1)-Math.max(W,ut.d0))/ft:0),xt&&B.as){let ut=o(B.as),$=(B.af?o(B.af):Jt)+1,ht=$-ut,K=B.af?1:(B.pct||0)/100;Ht[R]=we.map(dt=>ht>0?K*Math.max(0,Math.min($,dt.d1,Jt+1)-Math.max(ut,dt.d0))/ht:0)}}},Pn=function(_,T){let F=we.map(()=>0);for(let R of _){let B=yt[R],W=ze(B)?Ht[B.act]:ss[B.act];if(!W)continue;let nt=T(B);if(nt)for(let ft=0;ft<W.length;ft++)F[ft]+=nt*W[ft]}return F},Or=function(_,T){if(_.__o=T,!_.__init){_.__init=1,_.innerHTML='<svg></svg><div class="ctip" hidden></div>',new ResizeObserver(()=>kd(_)).observe(_);let F=_.firstChild,R=_.lastChild;F.addEventListener("pointermove",B=>{let W=_.__o,nt=_.__g;if(!nt)return;let ft=W.cols||we,ut=F.getBoundingClientRect(),$=Math.floor((B.clientX-ut.left-nt.L)/nt.bw);if($<0||$>=ft.length){R.hidden=!0;return}let ht=rt=>`<div><span><i style="background:${rt.color}"></i><em>${t(rt.name)}</em></span><b>${rt.pending?"Pending":t((rt.fmt||W.fmt)(rt.v[$]))}</b></div>`,K=W.bars||[],dt=K.filter(rt=>rt.stack&&!rt.pending),Xt=[...K.filter(rt=>!rt.stack||rt.pending),...W.lines||[]],Ct="";if(dt.length>1){let rt=dt.filter(Tt=>Tt.v[$]>0).sort((Tt,Qt)=>Qt.v[$]-Tt.v[$]),Wt=rt.slice(0,8),St=rt.slice(8);Ct=Wt.map(ht).join("")+(St.length?`<div class="mo"><span>+ ${St.length} more</span><b>${t((St[0].fmt||W.fmt)(St.reduce((Tt,Qt)=>Tt+Qt.v[$],0)))}</b></div>`:"")+(rt.length?"":'<div class="mo"><span>No planned values</span></div>')}else Ct=dt.map(ht).join("");R.innerHTML=`<b>${t(ft[$].tip||ft[$].label)}</b>`+Ct+Xt.map(ht).join("")+(W.pick?`<small>${t(W.pickHint||"Click to highlight in the model")}</small>`:""),R.hidden=!1;let Ft=F.querySelector(".hov");Ft&&(Ft.setAttribute("x",nt.L+$*nt.bw),Ft.setAttribute("width",nt.bw),Ft.style.display="");let he=R.offsetWidth,Fe=R.offsetHeight,Ye=innerWidth,ie=innerHeight,sn=B.clientX+14,Kt=B.clientY-Fe-14;sn+he>Ye-6&&(sn=B.clientX-he-14),sn<6&&(sn=6),Kt<6&&(Kt=Math.min(ie-Fe-6,B.clientY+18)),R.style.left=sn+"px",R.style.top=Kt+"px"}),F.addEventListener("pointerleave",()=>{R.hidden=!0;let B=F.querySelector(".hov");B&&(B.style.display="none")}),F.addEventListener("click",B=>{let W=_.__o,nt=_.__g;if(!nt||!W.pick)return;let ft=F.getBoundingClientRect(),ut=Math.floor((B.clientX-ft.left-nt.L)/nt.bw);ut>=0&&ut<(W.cols||we).length&&W.pick(ut)})}kd(_)},kd=function(_){let T=_.__o,F=_.firstChild,R=_.clientWidth,B=_.clientHeight;if(!R||!T)return;let W=T.bars||[],nt=T.lines||[],ft=!!T.right,ut=T.cols||we,$=38,ht=ft?38:8,K=8,dt=20,Xt=ut.length,Ct=R-$-ht,Ft=B-K-dt,he=Ct/Xt;_.__g={L:$,bw:he};let Fe=[...new Set(W.filter(bt=>!bt.pending).map((bt,ye)=>bt.stack||"#"+W.indexOf(bt)))],Ye=bt=>ut.map((ye,ue)=>W.filter((qe,Ie)=>!qe.pending&&(qe.stack||"#"+Ie)===bt).reduce((qe,Ie)=>qe+(Ie.v[ue]||0),0)),ie=T.ymax||Od(Math.max(0,...Fe.flatMap(Ye),...ft?[]:nt.filter(bt=>!bt.hide).flatMap(bt=>bt.v))),sn=ft?Od(Math.max(0,...nt.filter(bt=>!bt.hide).flatMap(bt=>bt.v))):ie,Kt=T.ymin||0,rt=bt=>K+Ft-(bt-Kt)/(ie-Kt)*Ft,Wt=bt=>K+Ft-bt/sn*Ft,St="",Tt=T.cols?T.band??-1:cg(it);Tt>=0&&(St+=`<rect x="${$+Tt*he}" y="${K}" width="${he}" height="${Ft}" style="fill:var(--pru)" opacity=".09"/>`),!T.cols&&q.pick&&q.pick.id===T.id&&(St+=`<rect x="${$+q.pick.k*he+1}" y="${K}" width="${he-2}" height="${Ft}" rx="3" fill="none" style="stroke:var(--car)" stroke-width="2"/>`),F.style.cursor=T.pick?"pointer":"";for(let bt=0;bt<=4;bt++){let ye=Kt+(ie-Kt)*bt/4,ue=rt(ye);St+=`<line x1="${$}" x2="${R-ht}" y1="${ue}" y2="${ue}" style="stroke:var(--rule)"/><text x="${$-5}" y="${ue+4}" text-anchor="end" class="ax">${t((T.axf||Br)(ye))}</text>`,ft&&(St+=`<text x="${R-ht+5}" y="${Wt(sn*bt/4)+4}" class="ax">${t(Br(sn*bt/4))}</text>`)}let Qt=Fe.length,_n=he*.68,at=Qt?_n/Qt:0,qt={};W.forEach((bt,ye)=>{if(bt.pending)return;let ue=Fe.indexOf(bt.stack||"#"+ye),qe=qt[ue]||=ut.map(()=>0);bt.v.forEach((Ie,Hn)=>{if(Ie>0){let xn=rt(qe[Hn]),Mn=rt(qe[Hn]+Ie);St+=`<rect x="${($+Hn*he+(he-_n)/2+ue*at).toFixed(1)}" y="${Mn.toFixed(1)}" width="${Math.max(1,at-1.5).toFixed(1)}" height="${Math.max(0,xn-Mn).toFixed(1)}" rx="${bt.stack?1:2}" fill="${bt.color}" data-s="${ye}"/>`,T.segLabels&&bt.stack&&xn-Mn>14&&at>17&&(St+=`<text x="${($+Hn*he+(he-_n)/2+ue*at+at/2).toFixed(1)}" y="${((xn+Mn)/2+4).toFixed(1)}" text-anchor="middle" class="sv">${t(Br(Ie))}</text>`),qe[Hn]+=Ie}})}),nt.forEach(bt=>{if(bt.hide)return;let ye=ft?Wt:rt,ue=bt.v.map((Ie,Hn)=>Ie==null?null:[$+(Hn+.5)*he,ye(Ie)]),qe="";ue.forEach((Ie,Hn)=>{Ie&&(qe+=(qe&&ue[Hn-1]?"L":"M")+Ie[0].toFixed(1)+","+Ie[1].toFixed(1))}),St+=`<path d="${qe}" fill="none" stroke="${bt.color}" stroke-width="2"${bt.dash?' stroke-dasharray="5 4"':""}/>`+(bt.dots===!1?"":ue.map(Ie=>Ie?`<circle cx="${Ie[0].toFixed(1)}" cy="${Ie[1].toFixed(1)}" r="2.6" fill="${bt.color}"/>`:"").join(""))});let pe=he>54?1:he>27?2:he>18?3:4;ut.forEach((bt,ye)=>{ye%pe===0&&(St+=`<text x="${$+(ye+.5)*he}" y="${B-5}" text-anchor="middle" class="ax">${t(R<340?bt.label.slice(0,3):bt.label)}</text>`)}),T.note&&(St+=`<text x="${$+Ct/2}" y="${K+Ft/2}" text-anchor="middle" class="ax note">${t(T.note)}</text>`),St+=`<rect class="hov" x="0" y="${K}" width="0" height="${Ft}" style="display:none"/>`,F.innerHTML=St},ja=function(_,T,F,R,B,W){let nt=i(_);if(!nt)return;let ft=F.map((dt,Xt)=>({j:Xt,P:dt,t:dt.v.reduce((Ct,Ft)=>Ct+Ft,0)})).sort((dt,Xt)=>Xt.t-dt.t),ut=6,$=zd[_]||ft.length<=ut+1;nt.className="lgs",nt.innerHTML=ft.map((dt,Xt)=>`<button type="button" data-j="${dt.j}"${dt.P.key!=null?` data-key="${t(String(dt.P.key))}"`:""} class="${!$&&Xt>=ut?"hid":""}${W!=null&&String(W)===String(dt.P.key)?" on":""}" title="${t(dt.P.name)} \xB7 ${t(R(dt.t))}${B?" \u2014 click to filter":""}"><i style="background:${dt.P.color}"></i><span>${t(dt.P.name)}</span><b>${t(R(dt.t))}</b></button>`).join("")+`<div class="lgf">${ft.length>ut+1?`<a href="#" class="lgm">${$?"Show top "+ut:"Show all "+ft.length}</a>`:""}<span><i style="background:${ln.act}"></i>${xt?"Actual (Live) to "+a(Jt):"Actual: pending"}</span></div>`;let ht=i(T),K=dt=>ht&&ht.querySelectorAll("rect[data-s]").forEach(Xt=>Xt.style.opacity=dt==null||Xt.dataset.s===String(dt)?"":".18");nt.onmouseover=dt=>{let Xt=dt.target.closest("button[data-j]");K(Xt?Xt.dataset.j:null)},nt.onmouseleave=()=>K(null),nt.onclick=dt=>{if(dt.target.closest("a.lgm")){dt.preventDefault(),zd[_]=!$,ja(_,T,F,R,B,W);return}let Ct=dt.target.closest("button[data-key]");Ct&&B&&B(Ct.dataset.key)}},ug=function(){lg();let _=Qe,T=we.map(()=>0),F=Yt.totals||{},R=Yt.resources||{labour:[],equipment:[],items:{}},B=(Yt.costParts||[]).map(rt=>rt.key),W=B.indexOf("mat"),nt=B.indexOf("sub");Hd={MI:W,SI:nt};let ft=(rt,Wt)=>Wt>=0&&rt.cb&&rt.cb[Wt]||0,ut={};yt.forEach((rt,Wt)=>{if(ze(rt))return;let St=ft(rt,W);if(!St||!ss[rt.act])return;let Tt=di[rt.mk][0],Qt=rt.mat||(rt.type||"").replace(/^.*?:\s*/,"")||"Other";((ut[Tt]||={tot:0,types:{}}).types[Qt]||=[]).push(Wt),ut[Tt].tot+=St});let $={};yt.forEach((rt,Wt)=>{if(ze(rt))return;let St=ft(rt,nt);if(!St||!ss[rt.act])return;let Tt=rt.trade&&rt.trade!=="0"?rt.trade:"Not linked";($[Tt]||={tot:0,ids:[]}).ids.push(Wt),$[Tt].tot+=St});let ht=Object.keys($).sort((rt,Wt)=>$[Wt].tot-$[rt].tot),K=Object.keys(ut).sort((rt,Wt)=>ut[Wt].tot-ut[rt].tot),dt={};yt.forEach((rt,Wt)=>{if(ze(rt)||!rt.q||!rt.u||!ss[rt.act])return;let St=_e[rt.ref],Tt=St?St.parent||rt.ref:"Not linked",Qt=_e[Tt]||{},_n=dt[rt.u]||={tot:0,n:0,it:{}},at=_n.it[Tt]||={r:Tt,name:Tt==="Not linked"?"Not linked to BOQ":`${Tt} \xB7 ${String(Qt.desc||St&&St.desc||(rt.type||"").replace(/^.*?:\s*/,"")||"").trim().slice(0,40)}`,ids:[],tot:0};at.ids.push(Wt),at.tot+=rt.q,_n.tot+=rt.q,_n.n++});let Xt=["M","M\xB2","M\xB3","Count","LOT"],Ct=rt=>{let Wt=Xt.indexOf(rt);return Wt<0?99:Wt},Ft=Object.keys(dt).sort((rt,Wt)=>Ct(rt)-Ct(Wt)||dt[Wt].n-dt[rt].n),he=rt=>Object.entries(R.items||{}).filter(([Wt,St])=>St.linked&&Object.keys(St[rt]||{}).length).map(([Wt,St])=>[Wt,`${Wt} \xB7 ${String(St.desc||"").slice(0,44)}`]),Fe=he("L"),Ye=he("P"),ie=rt=>{let Wt={};return yt.forEach(St=>{!ze(St)&&Ka(St,rt)&&ss[St.act]&&(Wt[St.trade&&St.trade!=="0"?St.trade:"Not linked"]=1)}),Object.keys(Wt).sort((St,Tt)=>(St==="Not linked")-(Tt==="Not linked")||St.localeCompare(Tt))},sn=ie("L"),Kt=ie("P");q={ltr:"all",etr:"all",lwp:"all",ewp:"all",leq:"all",lab:"all",eq:"all",mg:"all",mt:"all",sb:"all",sg_:$,mg_:ut,wpL:Fe,wpE:Ye,trL:sn,trE:Kt,qg:dt,qu:Ft[0]},i("#chlist").innerHTML=`
  <section class="card ch"><h3>Budget spend</h3>
    <div class="kpis"><div><span>Budget amount</span><b>${s(F.bim||0)}</b><small>BIM amount (planned)</small></div>${Ja("amount",xt?Pn(tn,rt=>rt.cost).reduce((rt,Wt)=>rt+Wt,0):0,s,xt?"Live \xB7 to data date "+a(Jt):"")}</div>
    <div class="lg">${Ah([[ln.base,"Planned (Rev0)"],[ln.act,"Actual (Live)"],[ln.baseL,"Planned cumulative",1],[ln.actL,"Actual cumulative",1]])}</div><div class="cv" id="cv-budget"></div></section>
  <section class="card ch"><h3>Labour resources</h3><div class="kpis k3" id="kp-lab"></div><div class="wpt" id="wpt-lab"></div><div class="pks"><label class="cs">Trade <select id="sel-ltr">${Ks([["all",`All trades (${sn.length})`],...sn.map(rt=>[rt,rt])],"all")}</select></label><label class="cs">Work package <select id="sel-lwp">${Ks([["all",`All work packages (${Fe.length})`],...Fe],"all")}</select></label><label class="cs">Crew type <select id="sel-lab">${Ks([["all",`All types (${R.labour.length})`],...R.labour.map((rt,Wt)=>[String(Wt),rt])],"all")}</select></label></div>
    <div class="cv cv-tall" id="cv-lab"></div><div class="lg" id="lg-lab"></div></section>
  <section class="card ch"><h3>Equipment</h3><div class="kpis k3" id="kp-eq"></div><div class="wpt" id="wpt-eq"></div><div class="pks"><label class="cs">Trade <select id="sel-etr">${Ks([["all",`All trades (${Kt.length})`],...Kt.map(rt=>[rt,rt])],"all")}</select></label><label class="cs">Work package <select id="sel-ewp">${Ks([["all",`All work packages (${Ye.length})`],...Ye],"all")}</select></label><label class="cs">Equipment type <select id="sel-eq">${Ks([["all",`All types (${R.equipment.length})`],...R.equipment.map((rt,Wt)=>[String(Wt),rt])],"all")}</select></label></div>
    <div class="cv cv-tall" id="cv-eq"></div><div class="lg" id="lg-eq"></div></section>
  <section class="card ch"><h3>Quantities</h3><div class="kpis" id="kp-qty"></div><div class="useg" id="qu" role="group" aria-label="Unit">${Ft.map(rt=>`<button data-u="${t(rt)}" aria-pressed="${rt===Ft[0]}">${t(rt)}</button>`).join("")}</div>
    <div class="cv cv-tall" id="cv-qty"></div><div class="lg" id="lg-qty"></div></section>
  <section class="card ch"><h3>Subcontract / services</h3><div class="kpis" id="kp-sub"></div><label class="cs">Trade <select id="sel-sb">${Ks([["all",`All trades (${ht.length})`],...ht.map(rt=>[rt,`${rt} \xB7 ${s($[rt].tot)}`])],"all")}</select></label>
    <div class="lg">${Ah([[ln.base,"Planned (Rev0)"],[ln.act,"Actual (Live)"]])}</div><div class="cv" id="cv-sub"></div></section>`,i("#sel-lab").onchange=rt=>{q.lab=rt.target.value,fn()},i("#sel-eq").onchange=rt=>{q.eq=rt.target.value,fn()},i("#qu").addEventListener("click",rt=>{let Wt=rt.target.closest("button[data-u]");Wt&&(q.qu=Wt.dataset.u,i("#qu").querySelectorAll("button").forEach(St=>St.setAttribute("aria-pressed",St===Wt)),fn())}),document.addEventListener("click",rt=>{let Wt=rt.target.closest("a.rst");if(!Wt)return;rt.preventDefault();let St=Wt.dataset.k;Wt.dataset.m!=null?q[St]=+Wt.dataset.m:(q[St]>=0&&(q[St+"Last"]=q[St]),q[St]=-1),fn()}),i("#sel-ltr").onchange=rt=>{q.ltr=rt.target.value,Qa("L",q.ltr),fn()},i("#sel-etr").onchange=rt=>{q.etr=rt.target.value,Qa("P",q.etr),fn()},i("#sel-lwp").onchange=rt=>{q.lwp=rt.target.value,fn()},i("#sel-ewp").onchange=rt=>{q.ewp=rt.target.value,fn()},document.addEventListener("click",rt=>{let Wt=rt.target.closest(".wpt tr[data-wp]");if(!Wt)return;let St=Wt.dataset.k;q[St]=q[St]===Wt.dataset.wp?"all":Wt.dataset.wp;let Tt=i(St==="lwp"?"#sel-lwp":"#sel-ewp");Tt&&(Tt.value=q[St]),fn()}),i("#sel-sb").onchange=rt=>{q.sb=rt.target.value,fn()},q.budget=Pn(_,rt=>rt.cost),q.budgetA=xt?Pn(tn,rt=>rt.cost):we.map(()=>0),q.labT=R.labour.map((rt,Wt)=>Pn(_,St=>St.rl&&St.rl[Wt])),q.eqT=R.equipment.map((rt,Wt)=>Pn(_,St=>St.re&&St.re[Wt])),fn()},Qa=function(_,T){if(xe=null,!T||T==="all"){le=null,kn();return}let F=[],R=ki();if(yt.forEach((B,W)=>{(ze(B)?"A":"P")===R&&Ka(B,_)&&(B.trade&&B.trade!=="0"?B.trade:"Not linked")===T&&F.push(W)}),le=new Set(F),kn(),F.length){let B=new Ce;F.forEach(W=>B.union(ot[W])),j(!1,B.expandByScalar(2))}},dg=function(_){if(!_||xe===_){xe=null,le=null,kn(),Nr();return}let T=[],F=ki();if(yt.forEach((R,B)=>{let W=_e[R.ref];(ze(R)?"A":"P")===F&&W&&(W.parent||R.ref)===_&&T.push(B)}),xe=_,le=new Set(T),kn(),Nr(),T.length){let R=new Ce;T.forEach(B=>R.union(ot[B])),j(!1,R.expandByScalar(2))}},ko=function(_,T,F,R,B,W,nt){if(q.pick&&q.pick.id===_&&q.pick.k===F){Dr();return}let ft=R.filter(ht=>{let K=yt[ht],dt=ss[K.act];return dt&&dt[F]>0&&B(K)});if(!ft.length){bn(`Nothing planned in ${we[F].label} for this chart.`,2500);return}let ut=ft.reduce((ht,K)=>ht+B(yt[K])*ss[yt[K].act][F],0);q.pick={id:_,k:F};let $=new Ce;ft.forEach(ht=>$.union(ot[ht])),Y={kind:"set",ids:ft,anchor:$.getCenter(new L).setY($.max.y),pick:{id:_,chart:T,k:F,get:B,label:W,fmt:nt,value:ut}},is.b1=is.b2=null,kn(),Nr(),zn(),fn(),j(!1,$.clone().expandByScalar(2))},rs=function(_,T){T=T||Vd,Vd=T,bi=_;let F=we[_],R=F.d1-F.d0,B=new Array(R).fill(0),W={},nt=T.fmt,ft=T.parts||[{name:"Planned (Rev0)",color:ln.base,get:T.get}],ut=ft.map((Tt,Qt)=>{let _n=fg[T.key+"#"+Qt]||=(()=>{let qt={};return yt.forEach((pe,bt)=>{if(T.filter?!T.filter.has(bt):ze(pe))return;let ye=Tt.get(pe);ye&&Pt[pe.act]&&(qt[pe.act]=(qt[pe.act]||0)+ye)}),qt})(),at=new Array(R).fill(0);for(let[qt,pe]of Object.entries(_n)){let bt=Pt[qt],ye=o(bt.ps),ue=o(bt.pf)+1,qe=pe/(ue-ye);for(let Ie=Math.max(ye,F.d0);Ie<Math.min(ue,F.d1);Ie++)at[Ie-F.d0]+=qe,B[Ie-F.d0]+=qe,W[qt]=(W[qt]||0)+qe}return at}),$=xt&&T.aget?(()=>{let Tt=new Array(R).fill(0),Qt={};for(let _n of tn){let at=yt[_n],qt=T.aget(at);qt&&Pt[at.act]&&(Qt[at.act]=(Qt[at.act]||0)+qt)}for(let[_n,at]of Object.entries(Qt)){let qt=Pt[_n];if(!qt.as)continue;let pe=o(qt.as),bt=(qt.af?o(qt.af):Jt)+1,ye=at*(qt.af?1:(qt.pct||0)/100)/(bt-pe);for(let ue=Math.max(pe,F.d0);ue<Math.min(bt,F.d1,Jt+1);ue++)Tt[ue-F.d0]+=ye}return Tt})():null,ht=$?$.reduce((Tt,Qt)=>Tt+Qt,0):0,K=$&&F.d0<=Jt,dt=B.reduce((Tt,Qt)=>Tt+Qt,0),Xt=B.indexOf(Math.max(...B)),Ct=B.filter(Tt=>Tt>0).length,Ft=B.map((Tt,Qt)=>{let _n=new Date((F.d0+Qt)*864e5);return{label:String(Qt+1),tip:_n.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})}}),he=new Date(F.d0*864e5).toLocaleDateString("en-GB",{month:"long",year:"numeric",timeZone:"UTC"}),Fe=Fr(T.monthly)[_]-T.monthly[_],Ye=i("#daily");Ye.hidden=!1,i("#dl-t").textContent=`${T.title} \xB7 ${he}`,i("#dl-prev").disabled=_<=0,i("#dl-next").disabled=_>=we.length-1;let ie=T.filt?T.filt(_):null,sn=(Tt,Qt,_n)=>`<option value="all">${_n} (${Tt.length})</option>`+Tt.map(([at,qt])=>`<option value="${t(at)}"${at===Qt?" selected":""}>${t(qt)}</option>`).join("");i("#dl-f").innerHTML=ie?(ie.tr?`<label class="cs">Trade <select data-k="${ie.trk}">${sn(ie.tr.map(Tt=>[Tt,Tt]),ie.ctr,"All in this month")}${ie.ctr!=="all"&&!ie.tr.includes(ie.ctr)?`<option value="${t(ie.ctr)}" selected>${t(ie.ctr)} (none this month)</option>`:""}</select></label>`:"")+`<label class="cs">Work package <select data-k="${ie.wk}">${sn(ie.wp,ie.cw,"All in this month")}${ie.cw!=="all"&&!ie.wp.some(([Tt])=>Tt===ie.cw)?`<option value="${t(ie.cw)}" selected>${t(ie.cw)} (none this month)</option>`:""}</select></label><label class="cs">${ie.tl} <select data-k="${ie.tk}">${sn(ie.ty,ie.ct,"All in this month")}${ie.ct!=="all"&&!ie.ty.some(([Tt])=>Tt===ie.ct)?`<option value="${t(ie.ct)}" selected>${t((ie.tk==="lab"?RS.labour:RS.equipment)[+ie.ct])} (none this month)</option>`:""}</select></label>`:"",i("#dl-f").dataset.kind=T.kind||"",i("#dl-k").innerHTML=`<div><span>Planned in month</span><b>${nt(dt)}</b>${T.sub?`<small>${t(T.sub)}</small>`:""}</div>${$?`<div class="act"><span>Actual in month</span><b>${K?nt(ht):"\u2013"}</b><small>${K?F.d1>Jt+1?"to data date "+a(Jt):"Live":"after data date"}</small></div>`:'<div class="pend"><span>Actual in month</span><b>Pending</b></div>'}<div><span>Peak day</span><b>${dt?nt(B[Xt]):"\u2013"}</b><small>${dt?Ft[Xt].tip+(T.peak?" \xB7 "+T.peak(B[Xt]):""):""}</small></div><div><span>Days with planned work</span><b>${Ct} / ${R}</b>${T.avg&&Ct?`<small>${T.avg(dt/Ct)}</small>`:""}</div>`+(T.prod?T.prod(_):"");let Kt=Object.entries(W).sort((Tt,Qt)=>Qt[1]-Tt[1]).slice(0,6);i("#dl-a").innerHTML=Kt.length?"<h4>Largest activities this month</h4>"+Kt.map(([Tt,Qt])=>`<button class="arow" data-act="${t(Tt)}"><span>${t(Pt[Tt].name)}<small>${t(Tt)}</small></span><b>${nt(Qt)}</b></button>`).join(""):"";let rt=Math.floor(it),Wt=rt>=F.d0&&rt<F.d1?rt-F.d0:-1,St=B.map(()=>0);Or(i("#cv-daily"),{cols:Ft,band:Wt,segLabels:T.segLabels,bars:[...ft.map((Tt,Qt)=>({name:Tt.name,color:Tt.color,v:ut[Qt],fmt:Tt.fmt||nt,stack:T.parts?"s":void 0})),$?{name:"Actual (Live)",color:ln.act,v:$,fmt:nt}:{name:"Actual",color:ln.act,v:St,pending:!0}],lines:[...T.parts?[{name:"Total",color:"var(--mute)",v:B,fmt:nt,hide:!0}]:[],{name:"Cumulative in month",color:ln.baseL,v:Fr(B),dots:!1,fmt:nt},{name:"Project cumulative",color:"var(--mute)",v:Fr(B).map(Tt=>Tt+Fe),fmt:nt,hide:!0},$?{name:"Actual cumulative in month",color:ln.actL,v:Fr($).map((Tt,Qt)=>F.d0+Qt<=Jt?Tt:null),dots:!1,fmt:nt}:{name:"Actual cumulative",color:ln.actL,v:B.map(()=>null),pending:!0}],right:!0,fmt:nt,axf:T.axf||Br}),i("#dl-n").textContent=T.note,i("#dl-lg").innerHTML=Ah([...ft.map(Tt=>[Tt.color,Tt.name+" per day"]),[ln.act,"Actual per day"],[ln.baseL,"Cumulative in month",1],[ln.actL,"Actual cumulative",1]])},tl=function(){i("#daily").hidden=!0,bi=-1},fn=function(){if(!q.budget||!ag)return;let _=we.map(()=>0),T=D=>s(D),F=Qe;Or(i("#cv-budget"),{id:"budget",pickHint:"Click for daily breakdown \xB7 highlights the model",pick:D=>{ko("budget","Budget spend",D,F,J=>J.cost,"Baseline spend",T),rs(D,{aget:J=>J.cost,key:"budget",title:"Budget spend",get:J=>J.cost,monthly:q.budget,fmt:T,note:"Daily baseline = each activity's BIM amount spread evenly over its planned calendar days. Actual daily spend pending."})},bars:[{name:"Planned (Rev0)",color:ln.base,v:q.budget,fmt:T},Oo(q.budgetA,T)],lines:[{name:"Planned cumulative",color:ln.baseL,v:Fr(q.budget),fmt:T},xt?{name:"Actual cumulative",color:ln.actL,v:hg(Fr(q.budgetA)),fmt:T}:{name:"Actual cumulative",color:ln.actL,v:_.map((D,J)=>we[J].d0<=l?0:null),pending:!0}],right:!0,fmt:T,axf:D=>e(D/1e6,D/1e6%1?1:0)+"M"});let R=(D,J)=>J==="all"?D.reduce((Vt,ge)=>Vt.map((We,de)=>We+ge[de]),we.map(()=>0)):D[+J]||we.map(()=>0),B=(D,J)=>!J||J==="all"||(D.trade&&D.trade!=="0"?D.trade:"Not linked")===J,W=(D,J,Vt="P")=>{let ge=!D||D==="all";if(ge&&(!J||J==="all"))return null;let We=[];return yt.forEach((de,Sn)=>{if(!((ze(de)?"A":"P")!==Vt||!B(de,J))){if(!ge){let Mi=_e[de.ref];if(!(Mi&&(Mi.parent||de.ref)===D))return}We.push(Sn)}}),We},nt=W(q.lwp,q.ltr,"A"),ft=W(q.ewp,q.etr,"A"),ut=nt&&new Set(nt.map(D=>yt[D])),$=ft&&new Set(ft.map(D=>yt[D])),ht=W(q.lwp,q.ltr),K=W(q.ewp,q.etr),dt=ht&&new Set(ht.map(D=>yt[D])),Xt=K&&new Set(K.map(D=>yt[D])),Ct=Yt.resources||{labour:[],equipment:[]},Ft=ht?Ct.labour.map((D,J)=>Pn(ht,Vt=>Vt.rl&&Vt.rl[J])):q.labT,he=K?Ct.equipment.map((D,J)=>Pn(K,Vt=>Vt.re&&Vt.re[J])):q.eqT,Fe=R(Ft,q.lab),Ye=R(he,q.eq),ie=q.lab==="all"?(D=>D.rl?Object.values(D.rl).reduce((J,Vt)=>J+Vt,0):0):(D=>D.rl&&D.rl[+q.lab]),sn=dt?(D=>dt.has(D)?ie(D):0):ie,Kt=Yt.resources||{labour:[],equipment:[]},rt=q.lab==="all"?"All crew types":Kt.labour[+q.lab],Wt=q.eq==="all"?"All equipment types":Kt.equipment[+q.eq],St=D=>e(D)+" MH",Tt=D=>e(D,1)+" days",Qt=D=>D.reduce((J,Vt)=>J+Vt,0),at=(q.lab==="all"?Kt.labour.map((D,J)=>J).filter(D=>(Ft[D]||[]).some(J=>J>0)):[+q.lab]).map(D=>({i:D,name:Kt.labour[D],color:Bd[D%Bd.length],v:Ft[D]||we.map(()=>0),get:J=>(!dt||dt.has(J))&&J.rl&&J.rl[D]||0}));at.forEach(D=>{D.key=String(D.i),D.t=D.v.reduce((J,Vt)=>J+Vt,0)}),at.sort((D,J)=>J.t-D.t),ja("#lg-lab","#cv-lab",at,St,D=>{q.lab=q.lab===D?"all":D,i("#sel-lab").value=q.lab,fn()},q.lab);let qt=D=>Pn(F.filter(J=>D(yt[J])),J=>J.cost),pe=D=>(!dt||dt.has(D))&&(q.lab==="all"?D.rl&&Object.keys(D.rl).length:D.rl&&D.rl[+q.lab]>0),bt=D=>(!Xt||Xt.has(D))&&(q.eq==="all"?D.re&&Object.keys(D.re).length:D.re&&D.re[+q.eq]>0),ye=qt(pe),ue=qt(bt),qe=(D,J)=>J>0?D/J:0,Ie=D=>D?D>=100?e(D):D>=10?e(D,1):D>=1?e(D,2):D>=.01?e(D,3):e(D,4):"\u2013",Hn=D=>{let J=(Kt.items||{})[D]||{};return{r:D,d:J.desc||"",q:J.qty||0,u:J.unit||J.boqUnit||"unit"}},xn=q.lwp!=="all"?Hn(q.lwp):null,Mn=q.ewp!=="all"?Hn(q.ewp):null,kr=(D,J)=>{let Vt=Qt(J);return we.map((ge,We)=>D&&Vt?D.q*J[We]/Vt:0)},os=xn?kr(xn,ye):ye,as=Mn?kr(Mn,ue):ue,Es=we.map((D,J)=>qe(os[J],Fe[J])),Ae=we.map((D,J)=>qe(as[J],Ye[J])),pi=xn?(D=>D?Ie(D)+" "+xn.u+" / MH":"\u2013"):(D=>D?"SAR "+e(D)+" / MH":"\u2013"),Ts=Mn?(D=>D?Ie(D)+" "+Mn.u+" / eq-day":"\u2013"):(D=>D?"SAR "+(D>=1e4?e(D/1e3,1)+"k":e(D))+" / eq-day":"\u2013");q.labProd={V:ye,P:Es,fmt:pi},q.eqProd={V:ue,P:Ae,fmt:Ts};let nl=D=>J=>J?"SAR "+(J>=1e4?e(J/1e3,1)+"k":e(J))+" / "+(D==="MH"?"MH":"eq-day"):"\u2013",Vi=(D,J,Vt)=>{let ge=W(D,J==="L"?q.ltr:q.etr)||[],We=J==="L"?(de=>de.rl?Vt==="all"?Object.values(de.rl).reduce((Sn,Mi)=>Sn+Mi,0):de.rl[+Vt]||0:0):(de=>de.re?Vt==="all"?Object.values(de.re).reduce((Sn,Mi)=>Sn+Mi,0):de.re[+Vt]||0:0);return{h:Pn(ge,We),v:Pn(ge.filter(de=>We(yt[de])>0),de=>de.cost)}},ws=(D,J,Vt)=>(D||[]).map(([ge])=>{let We=Kt.items[ge]||{},de=Vi(ge,J,Vt);return{r:ge,d:We.desc||"",q:We.qty||0,u:We.unit||We.boqUnit||"unit",m:de,h:Qt(de.h),tv:Qt(de.v)}}).filter(ge=>ge.h>0),Gi=(D,J,Vt)=>ge=>{let We=null;return ws(D,J,Vt).forEach(de=>{if(!de.q)return;let Sn=ge>=0?de.m.h[ge]:de.h;Sn>0&&(!We||Sn>We.h)&&(We={r:de.r,d:de.d,u:de.u,h:Sn,q:ge>=0?de.tv?de.q*de.m.v[ge]/de.tv:0:de.q,month:ge>=0})}),We},ls=D=>e(D,Math.abs(D-Math.round(D))>1e-6?2:0),ei=D=>(D=String(D||"").trim(),D.length>46?D.slice(0,44)+"\u2026":D),il=(D,J,Vt,ge,We,de,Sn,Mi)=>{let tr=typeof ge=="number",rn=tr?ge:q[ge]??-1,Ho=rn>=0&&rn<we.length,af=Sn==="MH"?(In=>e(In)):(In=>e(In,1)),Lh="\u2013",Vo="",Dh="";if(de){let In=Ho?J[rn]:Qt(J),Uh=Ho?Vt[rn]:Qt(Vt);if(In&&Uh?(Lh=`${Ie(Uh/In)} ${Sn} per ${t(de.u)}`,Vo=`${t(de.r)} \xB7 ${t(ei(de.d))} \xB7 ${ls(In)} ${t(de.u)} \xF7 ${af(Uh)} ${Sn}`):Vo=`${t(de.r)} \xB7 ${de.q?"no planned hours"+(Ho?" this month":""):"no BIM quantity in the BOQ"}`,tr){let lf=Qt(J),cf=Qt(Vt);Dh=lf&&cf?`all period ${Ie(cf/lf)} ${Sn} per ${t(de.u)}`:""}}else{let In=Mi?Mi(Ho?rn:-1):null;In?(Lh=`${Ie(In.h/In.q)} ${Sn} per ${t(In.u)}`,Vo=`${t(In.r)} \xB7 ${t(ei(In.d))} \xB7 largest item${In.month?" this month":""} \xB7 ${ls(In.q)} ${t(In.u)} \xF7 ${af(In.h)} ${Sn}`):Vo="No item with a BIM quantity"}let yg=tr?We:`${Ho?`<b class="pm">${t(we[rn].label)}</b> \xB7 <a href="#" class="rst" data-k="${ge}">show all period</a>`:"Average, all period"+(q[ge+"Last"]>=0?` \xB7 <a href="#" class="rst" data-k="${ge}" data-m="${q[ge+"Last"]}">back to ${t(we[q[ge+"Last"]].label)}</a>`:"")} \xB7 ${We}`;return`<div class="pd${tr?" pdw":""}"><span>${D}${tr?" \xB7 this month":""} \xB7 ${Sn==="MH"?"MH":"equipment-days"} per unit</span><b>${Lh}</b><small>${Vo}</small>${Dh?`<small>${Dh}</small>`:""}<small>${yg}</small></div>`},qd=D=>!ut||ut.has(D)?q.lab==="all"?D.rl?Object.values(D.rl).reduce((J,Vt)=>J+Vt,0):0:D.rl&&D.rl[+q.lab]:0,Xd=D=>!$||$.has(D)?q.eq==="all"?D.re?Object.values(D.re).reduce((J,Vt)=>J+Vt,0):0:D.re&&D.re[+q.eq]:0,$d=xt?Pn(tn,qd):we.map(()=>0),Yd=xt?Pn(tn,Xd):we.map(()=>0),pg=Qt($d),mg=Qt(Yd),Zd=t(rt)+(q.ltr!=="all"?" \xB7 "+t(q.ltr):"")+(xn?" \xB7 "+t(q.lwp):""),Jd=t(Wt)+(q.etr!=="all"?" \xB7 "+t(q.etr):"")+(Mn?" \xB7 "+t(q.ewp):"");i("#kp-lab").innerHTML=`<div><span>Planned man-hours</span><b>${St(Qt(Fe))}</b><small>${t(rt)}${q.ltr!=="all"?" \xB7 "+t(q.ltr):""}</small></div>${Ja("man-hours",pg,St)}`+il("Labour productivity",os,Fe,"labM",Zd,xn,"MH",xn?null:Gi(q.wpL,"L",q.lab)),i("#kp-eq").innerHTML=`<div><span>Planned equipment-days</span><b>${Tt(Qt(Ye))}</b><small>${t(Wt)}${q.etr!=="all"?" \xB7 "+t(q.etr):""}</small></div>${Ja("equipment-days",mg,Tt)}`+il("Equipment productivity",as,Ye,"eqM",Jd,Mn,"eq-days",Mn?null:Gi(q.wpE,"P",q.eq));let jd=(D,J,Vt,ge,We,de,Sn)=>{let Mi=ws(J,Vt,ge),tr=de==="MH"?(rn=>e(rn)):(rn=>e(rn,1));i(D).innerHTML=Mi.length?`<table class="pt"><thead><tr><th>Item</th><th>Name</th><th>Qty</th><th>${de==="MH"?"MH":"Eq-days"}</th><th>${de==="MH"?"MH":"Days"} / unit</th></tr></thead><tbody>`+Mi.map(rn=>`<tr data-wp="${t(rn.r)}" data-k="${Sn}" class="${We===rn.r?"on":""}" title="${t(rn.r+" \xB7 "+rn.d)} \u2014 click to focus"><td>${t(rn.r)}<small class="nm2">${t(rn.d)}</small></td><td class="nm">${t(rn.d)}</td><td>${rn.q?ls(rn.q)+" "+t(rn.u):"\u2013"}</td><td>${tr(rn.h)}</td><td><b>${rn.q?Ie(rn.h/rn.q):"\u2013"}</b></td></tr>`).join("")+"</tbody></table>":'<p class="pnote">No work packages for this selection.</p>'};jd("#wpt-lab",q.wpL,"L",q.lab,q.lwp,"MH","lwp"),jd("#wpt-eq",q.wpE,"P",q.eq,q.ewp,"eq-days","ewp"),q.openLab=D=>rs(D,{aget:qd,kind:"lab",key:"lab:"+q.lab+":"+q.lwp,title:"Labour \xB7 "+rt+(xn?" \xB7 "+q.lwp:""),get:sn,prod:J=>il("Labour productivity",os,Fe,J,Zd,xn,"MH",xn?null:Gi(q.wpL,"L",q.lab)),filt:J=>({tr:q.trL.filter(Vt=>{let ge=W("all",Vt)||[];return Pn(ge.filter(We=>Ka(yt[We],"L")),ie)[J]>0}),ctr:q.ltr,trk:"ltr",wp:q.wpL.filter(([Vt])=>Vi(Vt,"L",q.lab).h[J]>0),ty:Kt.labour.map((Vt,ge)=>[String(ge),Vt]).filter(([Vt])=>(Ft[+Vt]||[])[J]>0),cw:q.lwp,ct:q.lab,wk:"lwp",tk:"lab",tl:"Crew type"}),parts:at.map(J=>({name:J.name,color:J.color,get:J.get,fmt:St})),segLabels:!0,monthly:Fe,fmt:St,peak:J=>"\u2248 "+e(J/8)+" workers (8 h)",avg:J=>"avg "+St(J)+" / working day",note:"Daily baseline = each activity's planned man-hours by crew type spread evenly over its planned calendar days. Workers \u2248 MH \xF7 8 h. Actual pending."}),Or(i("#cv-lab"),{id:"lab",segLabels:!0,pickHint:"Click for daily breakdown \xB7 highlights the model",pick:D=>{q.labM=D,ko("lab","Labour",D,F,sn,"Baseline man-hours",St),fn(),q.openLab(D)},bars:[...at.map(D=>({name:D.name,color:D.color,v:D.v,stack:"s",fmt:St})),Oo($d,St)],lines:[...at.length>1?[{name:"Total",color:"var(--mute)",v:Fe,fmt:St,hide:!0}]:[],{name:"Productivity",color:"#c4584a",v:Es,fmt:pi,hide:!0}],fmt:St,note:Fe.some(D=>D>0)?"":"No labour data"});let Ch=q.eq==="all"?(D=>D.re?Object.values(D.re).reduce((J,Vt)=>J+Vt,0):0):(D=>D.re&&D.re[+q.eq]),Kd=Xt?(D=>Xt.has(D)?Ch(D):0):Ch,zr=(q.eq==="all"?Kt.equipment.map((D,J)=>J).filter(D=>(he[D]||[]).some(J=>J>0)):[+q.eq]).map((D,J)=>({i:D,name:Kt.equipment[D],color:Za[D%Za.length],v:he[D]||we.map(()=>0),get:Vt=>(!Xt||Xt.has(Vt))&&Vt.re&&Vt.re[D]||0}));zr.forEach(D=>{D.key=String(D.i),D.t=D.v.reduce((J,Vt)=>J+Vt,0)}),zr.sort((D,J)=>J.t-D.t),ja("#lg-eq","#cv-eq",zr,Tt,D=>{q.eq=q.eq===D?"all":D,i("#sel-eq").value=q.eq,fn()},q.eq),q.openEq=D=>rs(D,{aget:Xd,kind:"eq",key:"eq:"+q.eq+":"+q.ewp,title:"Equipment \xB7 "+Wt+(Mn?" \xB7 "+q.ewp:""),get:Kd,prod:J=>il("Equipment productivity",as,Ye,J,Jd,Mn,"eq-days",Mn?null:Gi(q.wpE,"P",q.eq)),filt:J=>({tr:q.trE.filter(Vt=>{let ge=W("all",Vt)||[];return Pn(ge.filter(We=>Ka(yt[We],"P")),Ch)[J]>0}),ctr:q.etr,trk:"etr",wp:q.wpE.filter(([Vt])=>Vi(Vt,"P",q.eq).h[J]>0),ty:Kt.equipment.map((Vt,ge)=>[String(ge),Vt]).filter(([Vt])=>(he[+Vt]||[])[J]>0),cw:q.ewp,ct:q.eq,wk:"ewp",tk:"eq",tl:"Equipment type"}),parts:zr.map(J=>({name:J.name,color:J.color,get:J.get,fmt:Tt})),segLabels:!0,monthly:Ye,fmt:Tt,peak:J=>"\u2248 "+e(J,1)+" units on site",avg:J=>"avg \u2248 "+e(J,1)+" units / working day",note:"Daily baseline = each activity's planned equipment-days by type spread evenly over its planned calendar days, so one day's value \u2248 number of units on site. Actual pending."}),Or(i("#cv-eq"),{id:"eq",segLabels:!0,pickHint:"Click for daily breakdown \xB7 highlights the model",pick:D=>{q.eqM=D,ko("eq","Equipment",D,F,Kd,"Baseline equipment-days",Tt),fn(),q.openEq(D)},bars:[...zr.map(D=>({name:D.name,color:D.color,v:D.v,stack:"s",fmt:Tt})),Oo(Yd,Tt)],lines:[...zr.length>1?[{name:"Total",color:"var(--mute)",v:Ye,fmt:Tt,hide:!0}]:[],{name:"Productivity",color:"#c4584a",v:Ae,fmt:Ts,hide:!0}],fmt:Tt,note:Ye.some(D=>D>0)?"":"No equipment data"});let gg=(D,J,Vt,ge,We)=>i(D).innerHTML=`<div><span>Planned ${J}</span><b>${s(Vt)}</b><small>${t(ge)}</small></div>`+Ja(J,We||0,s),Qd="Click for daily breakdown \xB7 highlights the model",tf=q.qg[q.qu]||{it:{},tot:0,n:0},Rh=Object.values(tf.it).sort((D,J)=>J.tot-D.tot),_g=Rh.slice(0,12),Ph=Rh.slice(12),Ri=D=>e(D,D>=100?0:1)+" "+q.qu,Hr=_g.map((D,J)=>({name:D.name,color:Za[J%Za.length],ids:D.ids})).concat(Ph.length?[{name:`Other (${Ph.length} items)`,color:"#8a8f98",ids:Ph.flatMap(D=>D.ids)}]:[]);Hr.forEach(D=>{D.set=new Set(D.ids.map(J=>yt[J])),D.v=Pn(D.ids,J=>J.q),D.get=J=>D.set.has(J)?J.q:0});let ef=xt?Pn(tn.filter(D=>yt[D].u===q.qu),D=>D.q):we.map(()=>0),nf=Hr.flatMap(D=>D.ids),sf=D=>D.u===q.qu&&D.q||0,sl=we.map((D,J)=>Hr.reduce((Vt,ge)=>Vt+ge.v[J],0));i("#kp-qty").innerHTML=`<div><span>Planned quantity</span><b>${Ri(Qt(sl))}</b><small>${e(tf.n)} elements \xB7 ${Rh.length} BOQ items</small></div>${xt?`<div class="act"><span>Installed (actual)</span><b>${Ri(Qt(ef))}</b><small>Live \xB7 to data date ${a(Jt)}</small></div>`:`<div class="pend"><span>Installed (actual)</span><b>Pending</b><small>0 ${t(q.qu)} reported</small></div>`}`,ja("#lg-qty","#cv-qty",Hr,Ri,null,null),Or(i("#cv-qty"),{id:"qty",segLabels:!0,pickHint:Qd,pick:D=>{ko("qty","Quantities",D,nf,sf,"Planned quantity",Ri),rs(D,{aget:J=>J.u===q.qu&&J.q||0,key:"qty:"+q.qu,title:"Quantities \xB7 "+q.qu,get:sf,filter:new Set(nf),parts:Hr.map(J=>({name:J.name,color:J.color,get:J.get,fmt:Ri})),segLabels:!0,monthly:sl,fmt:Ri,avg:J=>"avg "+Ri(J)+" / working day",note:"Daily baseline = each element's AGC_Quantities spread evenly over its activity's planned calendar days, stacked by BOQ item. Installed quantities pending."})},bars:[...Hr.map(D=>({name:D.name,color:D.color,v:D.v,stack:"s",fmt:Ri})),Oo(ef,Ri)],lines:[{name:"Total",color:"var(--mute)",v:sl,fmt:Ri,hide:!0}],fmt:Ri,axf:Br,note:sl.some(D=>D>0)?"":"No quantities in "+q.qu});let Ih=q.sb==="all"?Object.values(q.sg_).flatMap(D=>D.ids):(q.sg_[q.sb]||{ids:[]}).ids,xg=new Set(Ih),zo=D=>D.cb&&D.cb[Hd.SI]||0,rl=Pn(Ih,zo),rf=q.sb==="all"?"All trades":q.sb,of=xt?Pn(tn.filter(D=>q.sb==="all"||(yt[D].trade&&yt[D].trade!=="0"?yt[D].trade:"Not linked")===q.sb),zo):we.map(()=>0);gg("#kp-sub","subcontract cost",rl.reduce((D,J)=>D+J,0),rf,Qt(of)),Or(i("#cv-sub"),{id:"sub",pickHint:Qd,pick:D=>{ko("sub","Subcontract",D,Ih,zo,"Baseline subcontract cost",T),rs(D,{aget:J=>q.sb==="all"||(J.trade&&J.trade!=="0"?J.trade:"Not linked")===q.sb?zo(J):0,key:"sub:"+q.sb,title:"Subcontract \xB7 "+rf,get:J=>zo(J),filter:xg,monthly:rl,fmt:T,note:"Daily baseline = each activity's BOQ SUBCON/SERVICES amount spread evenly over its planned calendar days. Actual pending."})},bars:[{name:"Planned (Rev0)",color:ln.base,v:rl,fmt:T},Oo(of,T)],fmt:T,axf:Br,note:rl.some(D=>D>0)?"":"No subcontract cost"})},Qs=function(_,T=!0){let F=Math.max(340,el.clientWidth*.78);Ci=Math.round(Math.min(F,Math.max(320,_))),el.style.setProperty("--cw",Ci+"px");let R=Ci>520;if(i("#cwbtn span").textContent=R?"Narrow":"Expand",i("#cwbtn").setAttribute("aria-label",R?"Narrow the report column":"Widen the report column"),i("#cwbtn svg").innerHTML=R?'<path d="M1 3l5 5-5 5M15 3l-5 5 5 5"/>':'<path d="M6 3L1 8l5 5M10 3l5 5-5 5"/>',T)try{localStorage.setItem("bim-cw",Ci)}catch{}},Wd=function(_){if(requestAnimationFrame(Wd),$a&&(eg($a),$a=null),Me&&_-He>60&&(He=_,it>=mt?nn(!1):en(it+2)),C.update(),A){if(A=!1,vt){let T=m.clientWidth,F=m.clientHeight,R=Math.floor(T/2),B=y.aspect;y.aspect=R/F,y.updateProjectionMatrix(),b.setScissorTest(!0),b.setViewport(0,0,R,F),b.setScissor(0,0,R,F),tt.st.value=re,b.render(M,y),b.setViewport(R,0,T-R,F),b.setScissor(R,0,T-R,F),tt.st.value=X,b.render(M,y),b.setScissorTest(!1),b.setViewport(0,0,T,F),y.aspect=B,y.updateProjectionMatrix()}else tt.st.value=X,b.render(M,y);sg(),rg()}},i=_=>document.querySelector(_),t=_=>String(_??"").replace(/[&<>"']/g,T=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[T]),e=(_,T=0)=>_==null||_===""||isNaN(_)?"\u2013":Number(_).toLocaleString("en-US",{minimumFractionDigits:T,maximumFractionDigits:T}),n=_=>"SAR "+e(_),s=_=>_>=1e6?"SAR "+e(_/1e6,2)+"M":"SAR "+e(_/1e3,0)+"k",o=_=>{if(!_)return null;let[T,F,R]=_.slice(0,10).split("-").map(Number);return Date.UTC(T,F-1,R)/864e5},a=_=>new Date(_*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),l=(()=>{let _=new Date;return Date.UTC(_.getFullYear(),_.getMonth(),_.getDate())/864e5})(),c=document.createElement("i");c.style.display="none",document.body.appendChild(c);let h=_=>(c.style.color=`var(${_})`,getComputedStyle(c).color),d=_=>{let T=new fe;try{T.setStyle(_)}catch{}return T},u=_=>{let T=new fe;try{T.setStyle(_)}catch{}return T.convertLinearToSRGB()},p=i("#loadtxt"),g=i("#loadbar");async function x(_,T,F,R){let B=await fetch(_,{cache:"no-cache"});if(!B.ok)throw new Error(_+" "+B.status);let W=+B.headers.get("content-length")||0,nt=B.body.getReader(),ft=[],ut=0;for(;;){let{done:K,value:dt}=await nt.read();if(K)break;ft.push(dt),ut+=dt.length,p.textContent=`${T} \xB7 ${e(ut/1048576,1)} MB`,W&&(g.style.width=R+F*ut/W+"%")}let $=new Uint8Array(ut),ht=0;for(let K of ft)$.set(K,ht),ht+=K.length;if(!($[0]===31&&$[1]===139)&&/\.txt$/.test(_)){let K=atob(new TextDecoder().decode($).trim());$=new Uint8Array(K.length);for(let dt=0;dt<K.length;dt++)$[dt]=K.charCodeAt(dt)}return $[0]===31&&$[1]===139&&($=new Uint8Array(await new Response(new Blob([$]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),$.buffer}let m=i("#stage"),f=i("#c"),b=new Yc({canvas:f,antialias:!0,logarithmicDepthBuffer:!1});b.setPixelRatio(Math.min(devicePixelRatio,2));let M=new ur,y=new Vn(45,1,.1,5e3),C=new jc(y,f);C.enableDamping=!0,C.dampingFactor=.12,C.screenSpacePanning=!0;let A=!0;C.addEventListener("change",()=>A=!0),new ResizeObserver(P).observe(m);let v=!1;new MutationObserver(S).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",S);let k=0,z=64,X,st,Q={uSec:{value:0},uBMin:{value:new L},uBMax:{value:new L}},gt="uniform float uSec; uniform vec3 uBMin; uniform vec3 uBMax; bool outBox(vec3 w){ return uSec>0.5&&(any(lessThan(w,uBMin))||any(greaterThan(w,uBMax))); }",tt={st:{value:null},uPass:{value:0},uBg:{value:new fe("#fff")},uHov:{value:-1},...Q},Et=`attribute float eid; uniform sampler2D st; uniform float uHov;
varying vec3 vN; varying vec3 vC; varying float vM; varying float vH; varying vec3 vW;
void main(){ int i=int(eid+0.5); vec4 s=texelFetch(st, ivec2(i%64, i/64), 0);
 float m=floor(s.a*255.0/40.0+0.5); vM=m; vH=abs(eid-uHov)<0.5?1.0:0.0;
 vC=m>1.5&&!(m>2.5&&m<3.5) ? s.rgb : color;
 vN=(modelViewMatrix*vec4(position,1.0)).xyz; vW=(modelMatrix*vec4(position,1.0)).xyz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
 if(m<0.5) gl_Position=vec4(2.0,2.0,2.0,1.0); }`,Bt=`out highp vec4 oC; uniform float uPass; uniform vec3 uBg; varying vec3 vN; varying vec3 vC; varying float vM; varying float vH; varying vec3 vW;
${gt}
void main(){ if(outBox(vW)) discard; bool g=vM>2.5&&vM<4.5; if(uPass<0.5&&g) discard; if(uPass>0.5&&!g) discard;
 vec3 n=normalize(cross(dFdx(vN),dFdy(vN))); if(n.z<0.0) n=-n;
 float d=max(dot(n,normalize(vec3(0.35,0.75,0.55))),0.0); float h=0.5+0.5*n.y;
 vec3 c=vC*(0.62+0.3*d+0.14*h); float a=1.0;
 if(uSec>0.5&&!gl_FrontFacing&&!g) c=vec3(0.30,0.29,0.29);
 if(vH>0.5) c=mix(c,vec3(1.0,0.85,0.3),0.28);
 if(g){ if(vM>3.5){ a=0.55; } else { c=mix(c,uBg,0.72); a=0.22; } }
 oC=vec4(c,a); }`,jt=new ii({glslVersion:yr,vertexShader:Et,fragmentShader:Bt,uniforms:{...tt,uPass:{value:0}},vertexColors:!0,side:Fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),Ee=new ii({glslVersion:yr,vertexShader:Et,fragmentShader:Bt,uniforms:{...tt,uPass:{value:1}},vertexColors:!0,side:Fn,transparent:!0,depthWrite:!1}),Ge={st:tt.st,...Q,uInk:{value:new fe("#111")},uEA:{value:.38},uCar:{value:new fe("#c1121f")}},ct=new ii({glslVersion:yr,uniforms:Ge,transparent:!0,depthWrite:!1,vertexShader:`attribute float eid; uniform sampler2D st; varying float vM; varying float vS; varying vec3 vW;
  void main(){ vW=(modelMatrix*vec4(position,1.0)).xyz; int i=int(eid+0.5); vec4 s=texelFetch(st, ivec2(i%64,i/64),0); vM=floor(s.a*255.0/40.0+0.5); vS=s.a>0.99?1.0:0.0;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); if(vM<0.5) gl_Position=vec4(2.0,2.0,2.0,1.0); }`,fragmentShader:`out highp vec4 oC; uniform vec3 uInk; uniform float uEA; varying float vM; varying float vS; varying vec3 vW;
  ${gt}
  void main(){ if(outBox(vW)) discard; float a=(vM>3.5&&vM<4.5)?0.35:((vM>2.5&&vM<3.5)?0.06:uEA); oC=vec4(uInk,a); }`}),Mt,Gt,Rt=!0,se={value:null},Oe=`
float h3(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ return 0.5*vn(p)+0.25*vn(p*2.03)+0.125*vn(p*4.01)+0.0625*vn(p*8.07); }
float ln(float v,float per,float w){ float fw=fwidth(v); float d=abs(fract(v/per+0.5)-0.5)*per; float l=1.0-smoothstep(w*0.5,w*0.5+fw,d); return l*clamp(1.0-fw/(per*0.08),0.0,1.0); }
void realMat(inout vec3 c,float id,vec3 p,vec3 n,inout float rough,inout float metal){
 vec3 an=abs(n); bool vert=an.y<0.6; float u=an.x>an.z?p.z:p.x; float v=p.y; vec2 g=vert?vec2(u,v):p.xz;
 float big=fbm(p*0.35), mid=fbm(p*2.5), fine=vn(p*38.0); int k=int(id+0.5);
 if(k==0){ c*=0.91+0.14*big+0.08*mid+0.06*fine-0.07;
   if(vert){ c*=1.0-0.12*max(ln(u,1.2,0.012),ln(v,2.4,0.012)); vec2 fq=fract(vec2(u,v)/0.6)-0.5; c*=1.0-0.3*(1.0-smoothstep(0.02,0.035,length(fq)))*clamp(1.0-fwidth(u)*30.0,0.0,1.0); }
   rough=0.88; }
 else if(k==1){ c*=0.96+0.06*big+0.04*mid+0.03*fine-0.04; rough=0.7; }
 else if(k==2){ c*=0.86+0.2*big+0.12*mid+0.1*fine-0.1; rough=0.96; }
 else if(k==3){ c*=0.94+0.08*big+0.06*fine-0.04; rough=0.8; }
 else if(k==4){ if(vert){ float row=floor(v/0.2); float uu=u+mod(row,2.0)*0.2; vec2 cell=vec2(floor(uu/0.4),row);
     float bh=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453); float m=max(ln(uu,0.4,0.012),ln(v,0.2,0.012));
     c=mix(c*(0.9+0.12*bh+0.08*fine),vec3(0.80,0.78,0.74),m); } else c*=0.92+0.1*fine; rough=0.92; }
 else if(k==5){ c*=0.82+0.3*fine+0.1*big; rough=0.55; }
 else if(k==6){ float m=max(ln(g.x,1.2,0.008),ln(g.y,0.6,0.008)); c=mix(c*(0.95+0.06*fine),c*0.72,m); rough=0.75; }
 else if(k==7){ c*=0.97+0.05*big; rough=0.2; }
 else if(k==8){ c*=0.88+0.16*vn(vec3(p.x*2.0,p.y*90.0,p.z*2.0)); rough=0.36; metal=0.85; }
 else if(k==9){ c*=0.97+0.04*fine; rough=0.42; metal=0.35; }
 else if(k==10){ c*=0.78+0.35*fine+0.08*big; rough=0.85; }
 else if(k==11){ c*=0.8+0.3*vn(p*60.0)+0.1*big; rough=0.97; }
 else if(k==12){ c*=0.85+0.2*big+0.15*fine; rough=1.0; }
 else if(k==13){ c*=0.9+0.1*vn(vec3(p.x*3.0,p.y*3.0,p.z*3.0))+0.05*fine; rough=0.38; metal=0.75; }
 else if(k==14){ c*=0.97+0.04*fine; rough=0.4; metal=0.1; }
 else if(k==15){ rough=0.35; }
 else if(k==16){ c*=0.96+0.06*fine; rough=0.5; }
 else if(k==17){ c*=0.98+0.03*fine; rough=0.45; metal=0.3; }
 else if(k==18){ rough=0.3; metal=0.1; }
 else { c*=0.97+0.04*fine; rough=0.6; }
}
`,oe=new Bs({vertexColors:!0,flatShading:!0,side:Fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});oe.onBeforeCompile=_=>{_.uniforms.st=tt.st,_.uniforms.mt=se,_.uniforms.uHov=tt.uHov,Object.assign(_.uniforms,Q),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float eid; uniform sampler2D st; uniform sampler2D mt; uniform float uHov; varying vec3 vWP; varying vec4 vS; varying float vMat; varying float vHv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
int ii=int(eid+0.5); vS=texelFetch(st,ivec2(ii%64,ii/64),0); vMat=texelFetch(mt,ivec2(ii%64,ii/64),0).r*255.0; vHv=abs(eid-uHov)<0.5?1.0:0.0;
vWP=(modelMatrix*vec4(position,1.0)).xyz;`).replace("#include <project_vertex>",`#include <project_vertex>
float mmv=floor(vS.a*255.0/40.0+0.5); if(mmv<0.5||(mmv>2.5&&mmv<4.5)) gl_Position=vec4(2.0,2.0,2.0,1.0);`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec4 vS; varying float vMat; varying float vHv;
${gt}
${Oe}`).replace("#include <color_fragment>",`if(outBox(vWP)) discard; float mmf=floor(vS.a*255.0/40.0+0.5); vec3 bc=(mmf>0.5&&mmf<1.5)?vColor.rgb:vS.rgb; float rgh=0.75; float mtl=0.0;
if(mmf>4.5) realMat(bc,vMat,vWP,normalize(cross(dFdx(vWP),dFdy(vWP))),rgh,mtl);
if(uSec>0.5&&!gl_FrontFacing) bc=vec3(0.30,0.29,0.29);
bc=pow(clamp(bc,0.0,1.0),vec3(2.2)); if(vHv>0.5) bc=mix(bc,vec3(1.0,0.7,0.15),0.3); diffuseColor.rgb=bc;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rgh;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mtl;")};let an=new co({depthPacking:Wc,side:Fn});an.onBeforeCompile=_=>{_.uniforms.st=tt.st,Object.assign(_.uniforms,Q),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; ${gt}`).replace("#include <clipping_planes_fragment>",`if(outBox(vWP)) discard;
#include <clipping_planes_fragment>`),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float eid; uniform sampler2D st; varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.0)).xyz;`).replace("#include <project_vertex>",`#include <project_vertex>
int ii=int(eid+0.5); float ms=floor(texelFetch(st,ivec2(ii%64,ii/64),0).a*255.0/40.0+0.5); if(ms<0.5||(ms>2.5&&ms<4.5)) gl_Position=vec4(2.0,2.0,2.0,1.0);`)};let ke=new ma(16773596,2.2);ke.castShadow=!0,ke.shadow.mapSize.set(4096,4096),ke.shadow.bias=-6e-4,ke.shadow.normalBias=0;let Pe=new da(15134458,12100223,1),O=new Re(new mr(1,1),new ca({opacity:.2}));O.rotation.x=-Math.PI/2,O.receiveShadow=!0,O.raycast=()=>{},M.add(ke,ke.target,Pe);let Yt,yt,Pt,_e,Nt,I,E,Z,ot=[],pt=new L,lt=50,zt="P",vt=!1,xt=!1,Jt=null,_t={},Ht={},ne=null,re=null,Ot="R",xe=null,le=null,Le="material",V=!0,wt=null,Y=null,it=l,Ut=-1,It={},me={},Qe=[],tn=[],$t={},di=[["Reinforced concrete","#b9b3a8"],["Precast concrete","#e2d8c4"],["Plain / blinding concrete","#9a958c"],["Screed","#d2cab9"],["CMU block","#c99b68"],["Waterproofing","#55585f"],["Insulation","#e9cf5f"],["Epoxy / paint","#6f9fb5"],["Steel","#8d9aa7"],["Doors (metal)","#4f6f8f"],["Asphalt","#3e3f43"],["Base / subbase / gravel","#ad9f84"],["Excavation / backfill","#c9a878"],["Galvanised ducts, trays, pipes","#b4bdc5"],["Fire protection","#b4282c"],["PVC / CPVC pipe","#d3d6d8"],["Conduits / cable ducts","#d9823b"],["Electrical equipment","#cfd1c9"],["Lighting & devices","#f2f2ee"],["Other","#aeb3b8"],["Ground (site grading)","#d9c6a2"]],ze=_=>_.v==="A",ki=()=>vt?Ot==="L"?"P":"A":zt==="P"?"P":"A",No=(_,T)=>xt?T==="P"?!ze(_):T==="A"?ze(_):ze(_)||!("tw"in _)&&_t[_.disc.split("_")[0]]:!0,Qi=()=>Math.min(it,Jt??it),qa=(document.querySelector("meta[name=bim-root]")||{}).content||"../projects/",zi=[],Xa={},w={},G=null;async function et(){let T=new URLSearchParams(location.search).get("project")||location.hash.slice(1)||null,F=JSON.parse(new TextDecoder().decode(await x(qa+"projects.json","Loading project list",0,0)));if(F.projects=F.projects.filter(at=>!at.placeholder),G=T?F.projects.find(at=>at.id===T||at.code===T):F.projects[0],!G){p.innerHTML=`Project \u201C${t(T)}\u201D was not found. Available: `+F.projects.map(at=>`<a href="?project=${encodeURIComponent(at.id)}">${t(at.name)}</a>`).join(", "),g.parentNode.remove();return}let R=qa+encodeURIComponent(G.id)+"/",B={};try{B=JSON.parse(new TextDecoder().decode(await x(R+"summary.json","Loading project summary",0,0)))}catch{}zi=G.models.map(at=>[at.tag,at.name]),zi.forEach(([at])=>Xa[at]=!0),document.title=G.name+" \u2013 4D/5D report",i("#ptitle").textContent=G.name,i("#psub")&&(i("#psub").textContent=`${G.code?G.code+" \xB7 ":""}Federated model: ${zi.map(at=>at[1]).join(" \xB7 ")} \u2014 linked to BOQ and ${B.schedule||"the P6 schedule"}`);let W=zi.map(([at])=>((B.models||[]).find(qt=>qt.tag===at)||{}).bytes||1),nt=W.reduce((at,qt)=>at+qt,0),ft=W.map(at=>at/nt*92),ut=await Promise.all([...zi.map(([at,qt],pe)=>x(`${R}m_${at}.b64.txt`,`Loading ${qt} model`,ft[pe],ft.slice(0,pe).reduce((bt,ye)=>bt+ye,0))),x(R+"data.b64.txt","Loading data",8,92)]),$=ut.pop();if(Yt=JSON.parse(new TextDecoder().decode($)),yt=Yt.els,Pt=Yt.tasks,_e=Yt.boq,k=yt.length,xt=(Yt.versions||[]).includes("A"),Jt=Yt.project&&Yt.project.dataDate?o(Yt.project.dataDate):null,xt){let at={},qt={};yt.forEach(pe=>{if(ze(pe))return;let bt=pe.disc;at[bt]=(at[bt]||0)+1,"tw"in pe&&(qt[bt]=(qt[bt]||0)+1)});for(let pe in at)_t[pe]=(qt[pe]||0)/at[pe]>.5;zt="C"}p.textContent="Preparing geometry\u2026",await new Promise(at=>setTimeout(at,20));let ht=ut.map(at=>{let qt=new DataView(at),pe=qt.getUint32(0,!0),bt=JSON.parse(new TextDecoder().decode(new Uint8Array(at,4,pe))),ye=4+pe+3&-4,ue=(Ae,pi)=>{let Ts=new Ae(at,ye,pi);return ye=ye+pi*Ae.BYTES_PER_ELEMENT+3&-4,Ts},qe=ue(Uint32Array,bt.g*3),Ie=ue(Float32Array,bt.gV*3),Hn=ue(Uint32Array,bt.gI),xn=ue(Uint32Array,bt.gE),Mn=ue(Float32Array,bt.inst*12),kr=ue(Uint32Array,bt.inst*3),os=new Uint32Array(bt.g),as=new Uint32Array(bt.g),Es=new Uint32Array(bt.g);for(let Ae=1;Ae<bt.g;Ae++)os[Ae]=os[Ae-1]+qe[(Ae-1)*3],as[Ae]=as[Ae-1]+qe[(Ae-1)*3+1],Es[Ae]=Es[Ae-1]+qe[(Ae-1)*3+2];return{H:bt,GT:qe,GP:Ie,GI:Hn,GE:xn,IM:Mn,IX:kr,gv:os,gi:as,ge:Es}}),K=0,dt=0,Xt=0,Ct=0;ht.forEach((at,qt)=>{w[zi[qt][0]]=Ct,at.base=Ct,Ct+=at.H.n;for(let pe=0;pe<at.H.inst;pe++){let bt=at.IX[pe*3+1];K+=at.GT[bt*3],dt+=at.GT[bt*3+1],Xt+=at.GT[bt*3+2]}});let Ft=new Float32Array(K*3),he=new Uint8Array(K*3),Fe=new Float32Array(K),Ye=new Uint32Array(dt),ie=new Float32Array(Xt*3),sn=new Float32Array(Xt),Kt=new Float32Array(k*6);for(let at=0;at<k;at++)Kt[at*6]=Kt[at*6+1]=Kt[at*6+2]=1e9,Kt[at*6+3]=Kt[at*6+4]=Kt[at*6+5]=-1e9;let rt=0,Wt=0,St=0;for(let at of ht)for(let qt=0;qt<at.H.inst;qt++){let pe=at.base+at.IX[qt*3],bt=at.IX[qt*3+1],ye=at.IX[qt*3+2],ue=at.IM.subarray(qt*12,qt*12+12),qe=at.GT[bt*3],Ie=at.GT[bt*3+1],Hn=at.GT[bt*3+2],xn=at.gv[bt],Mn=at.gi[bt],kr=at.ge[bt],os=ye>>16&255,as=ye>>8&255,Es=ye&255;for(let Ae=0;Ae<qe;Ae++){let pi=at.GP[(xn+Ae)*3],Ts=at.GP[(xn+Ae)*3+1],nl=at.GP[(xn+Ae)*3+2],Vi=(rt+Ae)*3,ws=ue[0]*pi+ue[3]*Ts+ue[6]*nl+ue[9],Gi=ue[1]*pi+ue[4]*Ts+ue[7]*nl+ue[10],ls=ue[2]*pi+ue[5]*Ts+ue[8]*nl+ue[11];Ft[Vi]=ws,Ft[Vi+1]=Gi,Ft[Vi+2]=ls,he[Vi]=os,he[Vi+1]=as,he[Vi+2]=Es,Fe[rt+Ae]=pe;let ei=pe*6;ws<Kt[ei]&&(Kt[ei]=ws),Gi<Kt[ei+1]&&(Kt[ei+1]=Gi),ls<Kt[ei+2]&&(Kt[ei+2]=ls),ws>Kt[ei+3]&&(Kt[ei+3]=ws),Gi>Kt[ei+4]&&(Kt[ei+4]=Gi),ls>Kt[ei+5]&&(Kt[ei+5]=ls)}for(let Ae=0;Ae<Ie;Ae++)Ye[Wt+Ae]=at.GI[Mn+Ae]+rt;for(let Ae=0;Ae<Hn;Ae++){let pi=rt+at.GE[kr+Ae];ie[(St+Ae)*3]=Ft[pi*3],ie[(St+Ae)*3+1]=Ft[pi*3+1],ie[(St+Ae)*3+2]=Ft[pi*3+2],sn[St+Ae]=pe}rt+=qe,Wt+=Ie,St+=Hn}Nt=new hn,Nt.setAttribute("position",new Je(Ft,3)),Nt.setAttribute("color",new Je(he,3,!0)),Nt.setAttribute("eid",new Je(Fe,1)),Nt.setIndex(new Je(Ye,1)),Nt.computeBoundsTree();let Tt=new hn;Tt.setAttribute("position",new Je(ie,3)),Tt.setAttribute("eid",new Je(sn,1)),z=64;let Qt=Math.ceil(k/z);st=new Uint8Array(z*Qt*4),X=new Xi(st,z,Qt,Un),X.magFilter=X.minFilter=Dn,tt.st.value=X,ne=new Uint8Array(z*Qt*4),re=new Xi(ne,z,Qt,Un),re.magFilter=re.minFilter=Dn,Gt=new Uint8Array(z*Qt*4),Mt=new Xi(Gt,z,Qt,Un),Mt.magFilter=Mt.minFilter=Dn,se.value=Mt,I=new Re(Nt,jt),I.customDepthMaterial=an,E=new Re(Nt,Ee),E.renderOrder=2,E.raycast=()=>{},Z=new ao(Tt,ct),Z.renderOrder=1,Z.raycast=()=>{},M.add(I,Z,E);for(let at=0;at<k;at++){let qt=at*6;ot.push(Kt[qt]>Kt[qt+3]?new Ce(new L,new L):new Ce(new L(Kt[qt],Kt[qt+1],Kt[qt+2]),new L(Kt[qt+3],Kt[qt+4],Kt[qt+5])))}Nt.computeBoundingBox(),Nt.boundingBox.getCenter(pt),lt=Nt.boundingBox.getSize(new L).length()/2,yt.forEach((at,qt)=>{at.mk=Va(at),Gt[qt*4]=at.mk,at.act&&(ze(at)?me[at.act]||=[]:It[at.act]||=[]).push(qt)}),Mt.needsUpdate=!0,yt.forEach((at,qt)=>(ze(at)?tn:Qe).push(qt)),xt&&(i("#vseg").hidden=!1,ts());{let at=Nt.boundingBox,qt=at.getSize(new L),pe=qt.length()/2,bt=-1e9;yt.forEach((ue,qe)=>{(ue.mk===10||ue.mk===11)&&(bt=Math.max(bt,ot[qe].max.y))}),bt<-1e8&&(bt=at.min.y),O.scale.set(pe*4,pe*4,1),O.position.set(pt.x,bt+.01,pt.z),M.add(O),ke.target.position.copy(pt),ke.position.copy(pt).add(new L(-.55,.75,.38).normalize().multiplyScalar(pe*2));let ye=ke.shadow.camera;ye.left=ye.bottom=-pe,ye.right=ye.top=pe,ye.near=pe*.2,ye.far=pe*4,ye.updateProjectionMatrix()}let _n=new bo(b);M.environment=_n.fromScene(new Kc,.04).texture,M.environmentIntensity=.35,qn(!0),kt(),ee(),og(),ug(),S(),j(!0),en(l),P(),i("#load").remove(),bn("Click an element to see its quantities, activity and cost. Drag to orbit, right-drag to pan, scroll to zoom.",6e3)}let H,mt,At=i("#slider"),Lt,ae,ce=0,Zt=0,Me=!1,He=0;At.addEventListener("input",()=>{es("status"),en(+At.value)}),i("#play").addEventListener("click",()=>{Me||es("status"),nn(!Me)}),oi(),i("#scurve")&&new ResizeObserver(mn).observe(i("#scurve"));let Ne=()=>Yt.totals&&Yt.totals.bim||Zt;for(let _ of document.querySelectorAll(".seg:not(.vseg) button"))_.addEventListener("click",()=>es(_.dataset.cm));for(let _ of document.querySelectorAll("#vseg button"))_.addEventListener("click",()=>Qn(_.dataset.ver));let Ue="sel";i("#t-sel").onclick=()=>gn("sel"),i("#t-dist").onclick=()=>gn("dist"),i("#t-area").onclick=()=>gn("area"),i("#t-fit").onclick=()=>j(!1),i("#t-clear").onclick=()=>{for(let _ of Ya)M.remove(_.obj),_.lab.remove();Ya.length=0,dn=null,Zs()},i("#t-real").onclick=()=>qn(!Rt),i("#t-focus").onclick=()=>{V=!V,i("#t-focus").setAttribute("aria-pressed",V),kn()},i("#cardtoggle").onclick=()=>{let _=i("#cards").classList.toggle("open");i("#cardtoggle").setAttribute("aria-expanded",_),i("#cardtoggle").textContent=_?"Close":"Cards"};let ti;addEventListener("keydown",_=>{if(_.target.closest("input,textarea"))return;let T=_.key.toLowerCase();T==="escape"?dn?(dn=null,Zs()):Ue!=="sel"?gn("sel"):Dr():T==="enter"&&Ue==="area"?Dd():T==="l"?gn("dist"):T==="a"?gn("area"):T==="s"?gn("sel"):T==="f"?j(!1):T==="r"?qn(!Rt):T==="b"&&wh(!vi)});let Cn=new ga;Cn.firstHitOnly=!1;let Pr=new te,Ir=null;f.addEventListener("pointerdown",_=>{Ir={x:_.clientX,y:_.clientY,t:performance.now()}}),f.addEventListener("pointerup",_=>{if(!Ir)return;let T=Math.hypot(_.clientX-Ir.x,_.clientY-Ir.y)>5;Ir=null,!(T||_.button!==0)&&ng(_)}),f.addEventListener("dblclick",_=>{if(Ue==="area"){Dd();return}if(Ue!=="sel")return;let T=$s(_.clientX,_.clientY);T&&j(!1,ot[T.i].clone().expandByScalar(1))});let $a=null;f.addEventListener("pointermove",_=>{_.pointerType!=="mouse"||Ir||($a=_)});let Ya=[],dn=null,Lr=null,Ys=null,Hi=null,ig=()=>new Fs({color:$t.carL,depthTest:!1,transparent:!0}),Ud=i("#leaders"),Js=Object.assign(document.createElement("section"),{id:"b1",className:"bub"}),js=Object.assign(document.createElement("section"),{id:"b2",className:"bub"});Js.setAttribute("aria-label","Element and quantities"),js.setAttribute("aria-label","Activity and cost"),m.append(Js,js);let is={b1:null,b2:null};window.__bim={selectEl:(_,T)=>Nd(_,T),find:_=>yt.findIndex(_)};let bs=_=>"<dl>"+_.filter(T=>T&&T[1]!=null&&T[1]!==""&&T[1]!=="\u2013").map(([T,F,R])=>`<dt>${t(T)}</dt><dd>${R?F:t(F)}</dd>`).join("")+"</dl>",Ur=(_,T,F)=>`<header data-b="${F}"><div class="mtabs"><button data-tab="b1" aria-pressed="${F==="b1"}">${Y.kind==="el"?"Element":"Quantities"}</button><button data-tab="b2" aria-pressed="${F==="b2"}">Activity &amp; cost</button></div><div><div class="eb">${t(_)}</div><h3>${t(T)}</h3></div><button class="x" aria-label="Close" data-close>\xD7</button></header>`,Ub=_=>_==null?null:e(_/1e3,2)+" m",Fd=_=>{let T=Pt[_];if(!T)return"";let F=o(T.ps),R=o(T.pf),[B,W]=it>R?["Complete (planned)","#6b7280"]:it>=F?["In progress (planned)","var(--pru)"]:["Not started","#9aa0a8"];return`<span class="pill" style="background:${W}">${B}</span>`};for(let _ of[Js,js])_.addEventListener("click",T=>{let F=T.target.closest("[data-act]");if(F){Sh(F.dataset.act);return}T.target.closest("[data-close]")&&(xe&&(xe=null,le=null,kn()),Dr());let R=T.target.closest("[data-tab]");R&&(m.dataset.tab=R.dataset.tab)}),_.addEventListener("pointerdown",T=>{if(!T.target.closest("header")||T.target.closest("button")||innerWidth<=700)return;T.preventDefault();let R=_.id,B=T.clientX,W=T.clientY,nt={...is[R]||{x:parseFloat(_.style.left)-fi.x,y:parseFloat(_.style.top)-fi.y}},ft=$=>{is[R]={x:nt.x+$.clientX-B,y:nt.y+$.clientY-W},A=!0},ut=()=>{removeEventListener("pointermove",ft),removeEventListener("pointerup",ut)};addEventListener("pointermove",ft),addEventListener("pointerup",ut)});let fi={x:0,y:0},vi=!1,Rn=new Ce,ai=new Ce,Ms=new _a(Rn,741258);Ms.material.depthTest=!1,Ms.material.transparent=!0,Ms.material.opacity=.7,Ms.renderOrder=12,Ms.visible=!1,Ms.raycast=()=>{},M.add(Ms);let Th=[["x","X"],["z","Y"],["y","Height"]];i("#t-sec").onclick=()=>wh(!vi),i("#secclose").onclick=()=>wh(!1),i("#secreset").onclick=()=>{Rn.copy(ai),Ss()},i("#secshow").onchange=Ss,i("#secfit").onclick=()=>{if(!Y)return;let _=new Ce;Y.ids.forEach(T=>_.union(ot[T])),_.expandByScalar(1),Rn.copy(_.intersect(ai.clone())),Ss(),j(!1,Rn.clone())},i("#seclevel").onclick=()=>{let _=C.target.y;Rn.copy(ai),Rn.max.y=Math.max(ai.min.y+.1,_+1.2),Ss()};let we=[],ss={},ag=!0,ln={base:"#4a72ab",act:"#12857c",baseL:"#1f3b63",actL:"#0b5f58",eqp:"#c98a2b"},Za=["#1f3b63","#4a72ab","#9cb6d8","#c98a2b","#e6bd6e","#8c5aa8","#c3a4d6","#3f8f5a","#93c9a3","#c4584a","#e9a197","#5aa3a0","#a8d4d1","#a8892f","#6b6b6b","#b0b0b0","#7a3b2e","#2f6d8c","#d4c24a","#5e4b8b"],Bd=["#1f3b63","#4a72ab","#c98a2b","#8c5aa8","#3f8f5a","#c4584a","#7f9bbf","#a8892f","#5aa3a0","#6b6b6b"],cg=_=>we.findIndex(T=>_>=T.d0&&_<T.d1),Fr=_=>{let T=0;return _.map(F=>T+=F)},hg=_=>_.map((T,F)=>Jt!=null&&we[F]&&we[F].d0>Jt?null:T),Oo=(_,T)=>xt?{name:"Actual (Live)",color:ln.act,v:_.map(F=>F||0),fmt:T}:{name:"Actual",color:ln.act,v:we.map(()=>0),pending:!0},Ja=(_,T,F,R)=>xt?`<div class="act"><span>Actual ${_}</span><b>${F(T)}</b><small>${t(R||"to data date "+a(Jt))}</small></div>`:`<div class="pend"><span>Actual ${_}</span><b>Pending</b><small>none recorded</small></div>`,Od=_=>{if(!(_>0))return 1;let T=_/4,F=10**Math.floor(Math.log10(T));for(let R of[1,2,2.5,5,10])if(T<=R*F)return R*F*4;return 40*F},Br=_=>Math.abs(_)>=1e6?e(_/1e6,1)+"M":Math.abs(_)>=1e4?e(_/1e3,0)+"k":Math.abs(_)>=1e3?e(_/1e3,1)+"k":e(_,_<10&&_%1?1:0),zd={},Ah=_=>_.map(([T,F,R])=>`<span><i style="background:${T}${R?";height:2px":""}"></i>${t(F)}</span>`).join(""),Ks=(_,T)=>_.map(([F,R])=>`<option value="${t(F)}"${F===T?" selected":""}>${t(R)}</option>`).join(""),q={},Hd={},Ka=(_,T)=>T==="L"?!!(_.rl&&Object.keys(_.rl).length):!!(_.re&&Object.keys(_.re).length);document.addEventListener("click",_=>{let T=_.target.closest("button[data-refiso]");T&&(_.stopPropagation(),dg(T.dataset.refiso))},!0);let fg={},bi=-1,Vd=null;i("#dl-x").onclick=tl,i("#dl-f").addEventListener("change",_=>{let T=_.target.dataset.k;if(!T)return;q[T]=_.target.value;let F={ltr:"#sel-ltr",lwp:"#sel-lwp",lab:"#sel-lab",etr:"#sel-etr",ewp:"#sel-ewp",eq:"#sel-eq"}[T];i(F)&&(i(F).value=q[T]),T==="ltr"&&Qa("L",q[T]),T==="etr"&&Qa("P",q[T]);let R=_.currentTarget.dataset.kind,B=bi;fn();let W=R==="lab"?q.openLab:R==="eq"?q.openEq:null;W&&W(B)}),i("#daily").addEventListener("click",_=>{_.target.id==="daily"&&tl();let T=_.target.closest("[data-act]");T&&(tl(),Sh(T.dataset.act))}),i("#dl-prev").onclick=()=>{bi>0&&rs(bi-1)},i("#dl-next").onclick=()=>{bi<we.length-1&&rs(bi+1)},addEventListener("keydown",_=>{if(!(bi<0)){if(_.key==="Escape")tl();else if(_.key==="ArrowLeft"&&bi>0)rs(bi-1);else if(_.key==="ArrowRight"&&bi<we.length-1)rs(bi+1);else return;_.stopPropagation()}},!0);let Nb=_=>((Yt.resources||{}).items||{})[_]&&Yt.resources.items[_].unit||"",el=i(".main"),Ci=340;try{Ci=+localStorage.getItem("bim-cw")||340}catch{}let Gd=()=>Qs(Ci>520?340:el.clientWidth*.62);i("#cwbtn").onclick=Gd,i("#rsz").ondblclick=Gd,i("#rsz").addEventListener("pointerdown",_=>{_.preventDefault();let T=i("#rsz");T.classList.add("on"),T.setPointerCapture(_.pointerId);let F=B=>Qs(el.getBoundingClientRect().right-B.clientX-3,!1),R=()=>{T.classList.remove("on"),T.removeEventListener("pointermove",F),T.removeEventListener("pointerup",R),Qs(Ci)};T.addEventListener("pointermove",F),T.addEventListener("pointerup",R)}),i("#rsz").addEventListener("keydown",_=>{_.key==="ArrowLeft"?(Qs(Ci+40),_.preventDefault()):_.key==="ArrowRight"&&(Qs(Ci-40),_.preventDefault())}),Qs(Ci,!1),addEventListener("resize",()=>Qs(Ci,!1));let Fb=0;requestAnimationFrame(Wd),et().catch(_=>{p.textContent="Could not load the model: "+_.message,console.error(_)})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
