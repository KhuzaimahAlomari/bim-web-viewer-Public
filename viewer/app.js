var Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vf=0,vu=1,Gf=2;var bu=1,Wf=2,Zi=3,Ti=0,En=1,Fn=2,gs=0,hr=1,Mu=2,Su=3,Eu=4,qf=5,Ns=100,Xf=101,$f=102,Yf=103,Zf=104,Jf=200,jf=201,Kf=202,Qf=203,Ll=204,Dl=205,tp=206,ep=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,nc=0,ic=1,sc=2,ur=3,rc=4,oc=5,ac=6,lc=7,Tu=0,cp=1,hp=2,ki=0,up=1,dp=2,fp=3,pp=4,mp=5,gp=6,cc=7;var wu=300,yr=301,vr=302,hc=303,uc=304,ya=306,Ul=1e3,Us=1001,Nl=1002,Dn=1003,_p=1004;var va=1005;var Ni=1006,dc=1007;var Gs=1008;var Ji=1009,Au=1010,Cu=1011,po=1012,fc=1013,_s=1014,wi=1015,mo=1016,pc=1017,mc=1018,go=1020,Ru=35902,Pu=1021,Iu=1022,Un=1023,Lu=1024,Du=1025,io=1026,_o=1027,Uu=1028,ba=1029,Nu=1030,gc=1031;var _c=1033,Ma=33776,Sa=33777,Ea=33778,Ta=33779,xc=35840,yc=35841,vc=35842,bc=35843,Mc=36196,Sc=37492,Ec=37496,Tc=37808,wc=37809,Ac=37810,Cc=37811,Rc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Bc=37820,Oc=37821,wa=36492,kc=36494,zc=36495,Fu=36283,Hc=36284,Vc=36285,Gc=36286;var Ko=2300,Fl=2301,Il=2302,cu=2400,hu=2401,uu=2402;var xp=3200,Wc=3201;var Bu=0,yp=1,xs="",xi="srgb",dr="srgb-linear",Qo="linear",Ye="srgb";var cr=7680;var du=519,vp=512,bp=513,Mp=514,Ou=515,Sp=516,Ep=517,Tp=518,wp=519,fu=35044;var br="300 es",Wi=2e3,ta=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Jo=Math.PI/180,so=180/Math.PI;function xo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function ku(i,t){return(i%t+t)%t}function Eg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tg(i,t,e){return i!==t?(e-i)/(t-i):0}function jo(i,t,e){return(1-e)*i+e*t}function wg(i,t,e,n){return jo(i,t,1-Math.exp(-e*n))}function Ag(i,t=1){return t-Math.abs(ku(i,t*2)-t)}function Cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ig(i,t){return i+Math.random()*(t-i)}function Lg(i){return i*(.5-Math.random())}function Dg(i){i!==void 0&&(uf=i);let t=uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ug(i){return i*Jo}function Ng(i){return i*so}function Fg(i){return(i&i-1)===0&&i!==0}function Bg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Og(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Aa={DEG2RAD:Jo,RAD2DEG:so,generateUUID:xo,clamp:we,euclideanModulo:ku,mapLinear:Eg,inverseLerp:Tg,lerp:jo,damp:wg,pingpong:Ag,smoothstep:Cg,smootherstep:Rg,randInt:Pg,randFloat:Ig,randFloatSpread:Lg,seededRandom:Dg,degToRad:Ug,radToDeg:Ng,isPowerOfTwo:Fg,ceilPowerOfTwo:Bg,floorPowerOfTwo:Og,setQuaternionFromProperEuler:kg,normalize:ni,denormalize:eo},te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],M=s[4],y=s[7],C=s[2],A=s[5],P=s[8];return r[0]=o*x+a*b+l*C,r[3]=o*m+a*M+l*A,r[6]=o*f+a*y+l*P,r[1]=c*x+h*b+d*C,r[4]=c*m+h*M+d*A,r[7]=c*f+h*y+d*P,r[2]=u*x+p*b+g*C,r[5]=u*m+p*M+g*A,r[8]=u*f+p*y+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new be;function zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=ea("canvas");return i.style.display="block",i}var df={};function Ca(i){i in df||(df[i]=!0,console.warn(i))}function Cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Rp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ff=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zg(){let i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Qo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),i}var Fe=zg();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function no(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gr===void 0&&(Gr=ea("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hg=0,ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=xo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vg=0,hi=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Us,s=Us,r=Ni,o=Gs,a=Un,l=Ji,c=i.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=xo(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ul:t.x=t.x-Math.floor(t.x);break;case Us:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ul:t.y=t.y-Math.floor(t.y);break;case Us:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=wu;hi.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,C=(f+1)/2,A=(h+u)/4,P=(d+x)/4,F=(g+m)/4;return M>y&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=P/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=F/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=F/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends hi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends hi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*x,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,f*b);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let y=a*b;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new D,mf=new Ai,Ae=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Go),al.subVectors(this.max,Go),Wr.subVectors(t.a,Go),qr.subVectors(t.b,Go),Xr.subVectors(t.c,Go),Cs.subVectors(qr,Wr),Rs.subVectors(Xr,qr),ir.subVectors(Wr,Xr);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-ir.z,ir.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,ir.z,0,-ir.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-ir.y,ir.x,0];return!zh(e,Wr,qr,Xr,al)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,Wr,qr,Xr,al))?!1:(ll.crossVectors(Cs,Rs),e=[ll.x,ll.y,ll.z],zh(e,Wr,qr,Xr,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cs=[new D,new D,new D,new D,new D,new D,new D,new D],Li=new D,ol=new Ae,Wr=new D,qr=new D,Xr=new D,Cs=new D,Rs=new D,ir=new D,Go=new D,al=new D,ll=new D,sr=new D;function zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gg=new Ae,Wo=new D,Hh=new D,Kn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(Hh)),this.expandByPoint(Wo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new D,Vh=new D,cl=new D,Ps=new D,Gh=new D,hl=new D,Wh=new D,Fi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),Ps.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cl),a=Ps.dot(this.direction),l=-Ps.dot(cl),c=Ps.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vh).addScaledVector(cl,u),p}intersectSphere(t,e){hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,r){Gh.subVectors(e,t),hl.subVectors(n,t),Wh.crossVectors(Gh,hl);let o=this.direction.dot(Wh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,t);let l=a*this.direction.dot(hl.crossVectors(Ps,hl));if(l<0)return null;let c=a*this.direction.dot(Gh.cross(Ps));if(c<0||l+c>o)return null;let h=-a*Ps.dot(Wh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wg,t,qg)}lookAt(t,e,n){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Is.crossVectors(n,gi),Is.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Is.crossVectors(n,gi)),Is.normalize(),ul.crossVectors(gi,Is),s[0]=Is.x,s[4]=ul.x,s[8]=gi.x,s[1]=Is.y,s[5]=ul.y,s[9]=gi.y,s[2]=Is.z,s[6]=ul.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],M=n[7],y=n[11],C=n[15],A=s[0],P=s[4],F=s[8],S=s[12],v=s[1],U=s[5],k=s[9],z=s[13],$=s[2],st=s[6],tt=s[10],xt=s[14],et=s[3],At=s[7],zt=s[11],Qt=s[15];return r[0]=o*A+a*v+l*$+c*et,r[4]=o*P+a*U+l*st+c*At,r[8]=o*F+a*k+l*tt+c*zt,r[12]=o*S+a*z+l*xt+c*Qt,r[1]=h*A+d*v+u*$+p*et,r[5]=h*P+d*U+u*st+p*At,r[9]=h*F+d*k+u*tt+p*zt,r[13]=h*S+d*z+u*xt+p*Qt,r[2]=g*A+x*v+m*$+f*et,r[6]=g*P+x*U+m*st+f*At,r[10]=g*F+x*k+m*tt+f*zt,r[14]=g*S+x*z+m*xt+f*Qt,r[3]=b*A+M*v+y*$+C*et,r[7]=b*P+M*U+y*st+C*At,r[11]=b*F+M*k+y*tt+C*zt,r[15]=b*S+M*z+y*xt+C*Qt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*p-n*l*p)+x*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],b=d*m*c-x*u*c+x*l*p-a*m*p-d*l*f+a*u*f,M=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,y=h*x*c-g*d*c+g*a*p-o*x*p-h*a*f+o*d*f,C=g*d*l-h*x*l-g*a*u+o*x*u+h*a*m-o*d*m,A=e*b+n*M+s*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=b*P,t[1]=(x*u*r-d*m*r-x*s*p+n*m*p+d*s*f-n*u*f)*P,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*P,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*p-n*l*p)*P,t[4]=M*P,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*P,t[8]=y*P,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*f-e*d*f)*P,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*P,t[12]=C*P,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*P,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,g=r*d,x=o*h,m=o*d,f=a*d,b=l*c,M=l*h,y=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(x+f))*C,s[1]=(p+y)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(u+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+M)*P,s[9]=(m-b)*P,s[10]=(1-(u+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),o=$r.set(s[4],s[5],s[6]).length(),a=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);let c=1/r,h=1/o,d=1/a;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,e.setFromRotationMatrix(Di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(a===Wi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ta)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,p=(n+s)*h,g,x;if(a===Wi)g=(o+r)*d,x=-2*d;else if(a===ta)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$r=new D,Di=new ve,Wg=new D(0,0,0),qg=new D(1,1,1),Is=new D,ul=new D,gi=new D,gf=new ve,_f=new Ai,Bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _f.setFromEuler(this),this.setFromQuaternion(_f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xg=0,xf=new D,Yr=new Ai,us=new ve,dl=new D,qo=new D,$g=new D,Yg=new Ai,yf=new D(1,0,0),vf=new D(0,1,0),bf=new D(0,0,1),Mf={type:"added"},Zg={type:"removed"},Zr={type:"childadded",child:null},qh={type:"childremoved",child:null},Nn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Bi,n=new Ai,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new be}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dl.copy(t):dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(qo,dl,this.up):us.lookAt(dl,qo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(us),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,$g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,Yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Nn.DEFAULT_UP=new D(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new D,ds=new D,Xh=new D,fs=new D,Jr=new D,jr=new D,Sf=new D,$h=new D,Yh=new D,Zh=new D,Jh=new $e,jh=new $e,Kh=new $e,jn=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ui.subVectors(s,e),ds.subVectors(n,e),Xh.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(ds),l=Ui.dot(Xh),c=ds.dot(ds),h=ds.dot(Xh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jh.setScalar(0),jh.setScalar(0),Kh.setScalar(0),Jh.fromBufferAttribute(t,e),jh.fromBufferAttribute(t,n),Kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(jh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(t,e,n,s){return Ui.subVectors(n,e),ds.subVectors(t,e),Ui.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ui.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),jr.subVectors(r,n),$h.subVectors(t,n);let l=Jr.dot($h),c=jr.dot($h);if(l<=0&&c<=0)return e.copy(n);Yh.subVectors(t,s);let h=Jr.dot(Yh),d=jr.dot(Yh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Jr,o);Zh.subVectors(t,r);let p=Jr.dot(Zh),g=jr.dot(Zh);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(jr,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Sf.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Sf,a);let f=1/(m+x+u);return o=x*f,a=u*f,e.copy(n).addScaledVector(Jr,o).addScaledVector(jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Qh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=ku(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qh(o,r,t+1/3),this.g=Qh(o,r,t),this.b=Qh(o,r,t-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(t,e=xi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xi){let n=Ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xi){return Fe.fromWorkingColorSpace(Yn.copy(this),t),Math.round(we(Yn.r*255,0,255))*65536+Math.round(we(Yn.g*255,0,255))*256+Math.round(we(Yn.b*255,0,255))}getHexString(t=xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.fromWorkingColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=xi){Fe.fromWorkingColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==xi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(fl);let n=jo(Ls.h,fl.h,e),s=jo(Ls.s,fl.s,e),r=jo(Ls.l,fl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ge;ge.NAMES=Ip;var Jg=0,Oi=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=hr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==Ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ms=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new D,pl=new te,jg=0,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=eo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ni(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=eo(e,this.array)),e}setX(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=eo(e,this.array)),e}setY(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=eo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=eo(e,this.array)),e}setW(t,e){return this.normalized&&(e=ni(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ni(e,this.array),n=ni(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ni(e,this.array),n=ni(n,this.array),s=ni(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ni(e,this.array),n=ni(n,this.array),s=ni(s,this.array),r=ni(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fu&&(t.usage=this.usage),t}};var ia=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yi=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kg=0,Ei=new ve,tu=new Nn,Kr=new D,_i=new Ae,Xo=new Ae,Ln=new D,un=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return tu.lookAt(t),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yi(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(_i.min,Xo.min),_i.expandByPoint(Ln),Ln.addVectors(_i.max,Xo.max),_i.expandByPoint(Ln)):(_i.expandByPoint(Xo.min),_i.expandByPoint(Xo.max))}_i.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ln.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(t,c),Ln.add(Kr)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new D,l[F]=new D;let c=new D,h=new D,d=new D,u=new te,p=new te,g=new te,x=new D,m=new D;function f(F,S,v){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,F),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(U),a[F].add(x),a[S].add(x),a[v].add(x),l[F].add(m),l[S].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,S=b.length;F<S;++F){let v=b[F],U=v.start,k=v.count;for(let z=U,$=U+k;z<$;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new D,y=new D,C=new D,A=new D;function P(F){C.fromBufferAttribute(s,F),A.copy(C);let S=a[F];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(A,S);let U=y.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,U)}for(let F=0,S=b.length;F<S;++F){let v=b[F],U=v.start,k=v.count;for(let z=U,$=U+k;z<$;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Ke(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ef=new ve,rr=new Fi,ml=new Kn,Tf=new D,gl=new D,_l=new D,xl=new D,eu=new D,yl=new D,wf=new D,vl=new D,Ce=class extends Nn{constructor(t=new un,e=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(eu.fromBufferAttribute(d,t),o?yl.addScaledVector(eu,h):yl.addScaledVector(eu.sub(e),h))}e.add(yl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(ml.containsPoint(rr.origin)===!1&&(rr.intersectSphere(ml,Tf)===null||rr.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Ef.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,C=M;y<C;y+=3){let A=a.getX(y),P=a.getX(y+1),F=a.getX(y+2);s=bl(this,f,t,n,c,h,d,A,P,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=bl(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,C=M;y<C;y+=3){let A=y,P=y+1,F=y+2;s=bl(this,f,t,n,c,h,d,A,P,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=m,M=m+1,y=m+2;s=bl(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qg(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function bl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,gl),i.getVertexPosition(l,_l),i.getVertexPosition(c,xl);let h=Qg(i,t,e,n,gl,_l,xl,wf);if(h){let d=new D;jn.getBarycoord(wf,gl,_l,xl,d),s&&(h.uv=jn.getInterpolatedAttribute(s,a,l,c,d,new te)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,l,c,d,new te)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};jn.getNormal(gl,_l,xl,u.normal),h.face=u,h.barycoord=d}return h}var Fs=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yi(c,3)),this.setAttribute("normal",new yi(h,3)),this.setAttribute("uv",new yi(d,2));function g(x,m,f,b,M,y,C,A,P,F,S){let v=y/P,U=C/F,k=y/2,z=C/2,$=A/2,st=P+1,tt=F+1,xt=0,et=0,At=new D;for(let zt=0;zt<tt;zt++){let Qt=zt*U-z;for(let Ee=0;Ee<st;Ee++){let Ge=Ee*v-k;At[x]=Ge*b,At[m]=Qt*M,At[f]=$,c.push(At.x,At.y,At.z),At[x]=0,At[m]=0,At[f]=A>0?1:-1,h.push(At.x,At.y,At.z),d.push(Ee/P),d.push(1-zt/F),xt+=1}}for(let zt=0;zt<F;zt++)for(let Qt=0;Qt<P;Qt++){let Ee=u+Qt+st*zt,Ge=u+Qt+st*(zt+1),ht=u+(Qt+1)+st*(zt+1),St=u+(Qt+1)+st*zt;l.push(Ee,Ge,St),l.push(Ge,ht,St),et+=6}a.addGroup(p,et,S),p+=et,u+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function t0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Lp={clone:Mr,merge:Qn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ra=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ds=new D,Af=new te,Cf=new te,Vn=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Cf),e.subVectors(Cf,Af)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qr=-90,to=1,zl=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Qr,to,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Qr,to,t,e);r.layers=this.layers,this.add(r);let o=new Vn(Qr,to,t,e);o.layers=this.layers,this.add(o);let a=new Vn(Qr,to,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Qr,to,t,e);l.layers=this.layers,this.add(l);let c=new Vn(Qr,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oa=class extends hi{constructor(t=[],e=yr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:gs});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Gs&&(e.minFilter=Ni),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qi=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var fr=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xi=class extends hi{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Dn,h=Dn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nu=new D,s0=new D,r0=new be,Jn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nu.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(nu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),s=this.coplanarPoint(nu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new Kn,Ml=new D,pr=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-p,y-f).normalize(),n[1].setComponents(l+r,u+c,m+p,y+f).normalize(),n[2].setComponents(l+o,u+h,m+g,y+b).normalize(),n[3].setComponents(l-o,u-h,m-g,y-b).normalize(),n[4].setComponents(l-a,u-d,m-x,y-M).normalize(),e===Wi)n[5].setComponents(l+a,u+d,m+x,y+M).normalize();else if(e===ta)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function iu(i,t){return i-t}function o0(i,t){return i.z-t.z}function a0(i,t){return t.z-i.z}var pu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},ci=new ve,l0=new ge(1,1,1),su=new pr,Sl=new Ae,ar=new Kn,$o=new D,Rf=new D,c0=new D,ru=new pu,Zn=new Ce,El=[];function h0(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function lr(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var aa=class extends Ce{constructor(t,e,n=e*2,s){super(new un,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Xi(e,t,t,Un,wi);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Xi(e,t,t,ba,_s);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Xi(e,t,t,Un,wi);n.colorSpace=Fe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),d=new Ke(h,l,c);e.setAttribute(r,d)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Ke(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ci),this.getBoundingBoxAt(r,Sl).applyMatrix4(ci),t.union(Sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,ci),this.getBoundingSphereAt(r,ar).applyMatrix4(ci),t.union(ar)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(iu),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;ci.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(l0.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(iu),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),u=n.getAttribute(h);h0(d,u,l);let p=d.itemSize;for(let g=d.count,x=c;g<x;g++){let m=l+g;for(let f=0;f<p;f++)u.setComponent(m,f,0)}u.needsUpdate=!0,u.addUpdateRange(l*p,c*p)}if(s){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,p=d;u<p;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,p=r.index,g=p.array,x=t-d;for(let m=h;m<h+u;m++)g[m]=g[m]+x;p.array.copyWithin(e,h,h+u),p.addUpdateRange(e,u),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let p in u){let g=u[p],{array:x,itemSize:m}=g;x.copyWithin(t*m,h*m,(h+d)*m),g.addUpdateRange(t*m,d*m)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Ae,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint($o.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new Kn;this.getBoundingBoxAt(t,Sl),Sl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let d=c;o&&(d=o.getX(d)),$o.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared($o))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(iu);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);lr(this._multiDrawCounts,s),lr(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),lr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),lr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),lr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new un,this._initializeGeometry(r));let o=this.geometry;r.index&&lr(r.index.array,o.index.array);for(let a in r.attributes)lr(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Zn.material=this.material,Zn.geometry.index=o.index,Zn.geometry.attributes=o.attributes,Zn.geometry.boundingBox===null&&(Zn.geometry.boundingBox=new Ae),Zn.geometry.boundingSphere===null&&(Zn.geometry.boundingSphere=new Kn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=s[c];Zn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Zn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Zn.geometry.boundingBox),this.getBoundingSphereAt(c,Zn.geometry.boundingSphere),Zn.raycast(t,El);for(let d=0,u=El.length;d<u;d++){let p=El[d];p.object=this,p.batchId=a,e.push(p)}El.length=0}Zn.material=null,Zn.geometry.index=null,Zn.geometry.attributes={},Zn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,u=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data;u&&(ci.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),su.setFromProjectionMatrix(ci,t.coordinateSystem));let x=0;if(this.sortObjects){ci.copy(this.matrixWorld).invert(),$o.setFromMatrixPosition(n.matrixWorld).applyMatrix4(ci),Rf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(ci);for(let b=0,M=l.length;b<M;b++)if(l[b].visible&&l[b].active){let y=l[b].geometryIndex;this.getMatrixAt(b,ci),this.getBoundingSphereAt(y,ar).applyMatrix4(ci);let C=!1;if(u&&(C=!su.intersectsSphere(ar)),!C){let A=d[y],P=c0.subVectors(ar.center,$o).dot(Rf);ru.push(A.start,A.count,P,b)}}let m=ru.list,f=this.customSort;f===null?m.sort(r.transparent?a0:o0):f.call(this,m,n);for(let b=0,M=m.length;b<M;b++){let y=m[b];c[x]=y.start*a,h[x]=y.count,g[x]=y.index,x++}ru.reset()}else for(let m=0,f=l.length;m<f;m++)if(l[m].visible&&l[m].active){let b=l[m].geometryIndex,M=!1;if(u&&(this.getMatrixAt(m,ci),this.getBoundingSphereAt(b,ar).applyMatrix4(ci),M=!su.intersectsSphere(ar)),!M){let y=d[b];c[x]=y.start*a,h[x]=y.count,g[x]=m,x++}}p.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,s,r,o){this.onBeforeRender(t,null,s,r,o)}},Bs=class extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vl=new D,Gl=new D,Pf=new ve,Yo=new Fi,Tl=new Kn,ou=new D,If=new D,mr=class extends Nn{constructor(t=new un,e=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vl.fromBufferAttribute(e,s-1),Gl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Gl);t.setAttribute("lineDistance",new yi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,t.ray.intersectsSphere(Tl)===!1)return;Pf.copy(s).invert(),Yo.copy(t.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),b=h.getX(x+1),M=wl(this,t,Yo,l,f,b,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=wl(this,t,Yo,l,x,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=wl(this,t,Yo,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=wl(this,t,Yo,l,g-1,p,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Vl.fromBufferAttribute(a,s),Gl.fromBufferAttribute(a,r),e.distanceSqToSegment(Vl,Gl,ou,If)>n)return;ou.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ou);if(!(c<t.near||c>t.far))return{distance:c,point:If.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Lf=new D,Df=new D,lo=class extends mr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lf.fromBufferAttribute(e,s),Df.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(Df);t.setAttribute("lineDistance",new yi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gr=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uf=new ve,mu=new Fi,Al=new Kn,Cl=new D,co=class extends Nn{constructor(t=new un,e=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,t.ray.intersectsSphere(Al)===!1)return;Uf.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);Cl.fromBufferAttribute(d,m),Nf(Cl,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,x=p;g<x;g++)Cl.fromBufferAttribute(d,g),Nf(Cl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nf(i,t,e,n,s,r,o){let a=mu.distanceSqToPoint(i);if(a<e){let l=new D;mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends hi{constructor(t,e,n=_s,s,r,o,a=Dn,l=Dn,c,h=io){if(h!==io&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var _r=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let b=f*u-o;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let M=b+c*f,y=b+c*(f+1),C=b+1+c*(f+1),A=b+1+c*f;p.push(M,y,A),p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new yi(g,3)),this.setAttribute("normal",new yi(x,3)),this.setAttribute("uv",new yi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ca=class extends Oi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ge(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Os=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ho=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var ha=class extends Bs{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Rl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends xr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-n;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,l=2*n-e;break;case uu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-u*m+2*u*x-u*g,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let C=0;C!==a;++C)r[C]=f*o[h+C]+b*o[c+C]+M*o[l+C]+y*o[d+C];return r}},Xl=class extends xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},$l=class extends xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rl(e,this.TimeBufferType),this.values=Rl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rl(t.times,Array),values:Rl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&u0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Fl;var ks=class extends vi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ko;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},ua=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends vi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ko;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Dp=new Kl,Ql=class{constructor(t){this.manager=t!==void 0?t:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends Nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},au=new ve,Ff=new D,Bf=new D,tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Of=new ve,Zo=new D,lu=new D,gu=class extends tc{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zo),lu.copy(n.position),lu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(lu),n.updateMatrixWorld(),s.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of)}},fa=class extends uo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pa=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends tc{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ec=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Vu="\\[\\]\\.:\\/",d0=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",f0="[^"+Vu.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Gu),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),x0=new RegExp("^"+p0+m0+g0+_0+"$"),y0=["material","materials","bones","map"],xu=class{constructor(t,e,n){let s=n||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},an=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=x0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=xu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vb=new Float32Array(1);var kf=new ve,ga=class{constructor(t,e,n=0,s=1/0){this.ray=new Fi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(t,e=!0,n=[]){return yu(t,this,n,e),n.sort(zf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yu(t[s],this,n,e);return n.sort(zf),n}};function zf(i,t){return i.distance-t.distance}function yu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yu(r[o],t,e,!0)}}var fo=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hf=new D,Pl=new D,si=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Hf.subVectors(t,this.start),Pl.subVectors(this.end,this.start);let n=Pl.dot(Pl),r=Pl.dot(Hf)/n;return e&&(r=we(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var _a=class extends lo{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new un;r.setIndex(new Ke(n,1)),r.setAttribute("position",new yi(s,3)),super(r,new Bs({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};var xa=class extends $i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wu(i,t,e,n){let s=v0(n);switch(e){case Pu:return i*t;case Lu:return i*t;case Du:return i*t*2;case Uu:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Iu:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case Ji:case Au:return{byteLength:1,components:1};case po:case Cu:case mo:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case _s:case fc:case wi:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function im(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,F0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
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
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,v_=`struct PhysicalMaterial {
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
}`,b_=`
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,Qx=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:M0,alphahash_pars_fragment:S0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:A0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:U0,iridescence_fragment:N0,bumpmap_pars_fragment:F0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:q0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:j0,colorspace_fragment:K0,colorspace_pars_fragment:Q0,envmap_fragment:t_,envmap_common_pars_fragment:e_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:d_,lights_pars_begin:f_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:__,lights_phong_pars_fragment:x_,lights_physical_fragment:y_,lights_physical_pars_fragment:v_,lights_fragment_begin:b_,lights_fragment_maps:M_,lights_fragment_end:S_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:A_,map_fragment:C_,map_pars_fragment:R_,map_particle_fragment:P_,map_particle_pars_fragment:I_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphinstance_vertex:U_,morphcolor_vertex:N_,morphnormal_vertex:F_,morphtarget_pars_vertex:B_,morphtarget_vertex:O_,normal_fragment_begin:k_,normal_fragment_maps:z_,normal_pars_fragment:H_,normal_pars_vertex:V_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:q_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:Y_,opaque_fragment:Z_,packing:J_,premultiplied_alpha_fragment:j_,project_vertex:K_,dithering_fragment:Q_,dithering_pars_fragment:tx,roughnessmap_fragment:ex,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:dx,tonemapping_fragment:fx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:_x,uv_pars_vertex:xx,uv_vertex:yx,worldpos_vertex:vx,background_vert:bx,background_frag:Mx,backgroundCube_vert:Sx,backgroundCube_frag:Ex,cube_vert:Tx,cube_frag:wx,depth_vert:Ax,depth_frag:Cx,distanceRGBA_vert:Rx,distanceRGBA_frag:Px,equirect_vert:Ix,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Ux,meshbasic_vert:Nx,meshbasic_frag:Fx,meshlambert_vert:Bx,meshlambert_frag:Ox,meshmatcap_vert:kx,meshmatcap_frag:zx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Wx,meshphysical_vert:qx,meshphysical_frag:Xx,meshtoon_vert:$x,meshtoon_frag:Yx,points_vert:Zx,points_frag:Jx,shadow_vert:jx,shadow_frag:Kx,sprite_vert:Qx,sprite_frag:ty},Ut={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ji={basic:{uniforms:Qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Qn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Qn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Qn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Qn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Qn([Ut.points,Ut.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Qn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Qn([Ut.common,Ut.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Qn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Qn([Ut.sprite,Ut.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Qn([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Qn([Ut.lights,Ut.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ji.physical={uniforms:Qn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var qc={r:0,b:0,g:0},Sr=new Bi,ey=new ve;function ny(i,t,e,n,s,r,o){let a=new ge(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,C=g(M);C===null?f(a,l):C&&C.isColor&&(f(C,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===ya)?(h===void 0&&(h=new Ce(new Fs(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Mr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Sr.copy(y.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(Sr)),h.material.toneMapped=Fe.getTransfer(C.colorSpace)!==Ye,(d!==C||u!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ce(new _r(2,2),new ii({name:"BackgroundMaterial",uniforms:Mr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Fe.getTransfer(C.colorSpace)!==Ye,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,u=C.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,y){M.getRGB(qc,Hu(i)),n.buffers.color.setClear(qc.r,qc.g,qc.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:x,addToRenderList:m,dispose:b}}function iy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,U,k,z,$){let st=!1,tt=d(z,k,U);r!==tt&&(r=tt,c(r.object)),st=p(v,z,k,$),st&&g(v,z,k,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(v,U,k,z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,U,k){let z=k.wireframe===!0,$=n[v.id];$===void 0&&($={},n[v.id]=$);let st=$[U.id];st===void 0&&(st={},$[U.id]=st);let tt=st[z];return tt===void 0&&(tt=u(l()),st[z]=tt),tt}function u(v){let U=[],k=[],z=[];for(let $=0;$<e;$++)U[$]=0,k[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:z,object:v,attributes:{},index:null}}function p(v,U,k,z){let $=r.attributes,st=U.attributes,tt=0,xt=k.getAttributes();for(let et in xt)if(xt[et].location>=0){let zt=$[et],Qt=st[et];if(Qt===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(Qt=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(Qt=v.instanceColor)),zt===void 0||zt.attribute!==Qt||Qt&&zt.data!==Qt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==z}function g(v,U,k,z){let $={},st=U.attributes,tt=0,xt=k.getAttributes();for(let et in xt)if(xt[et].location>=0){let zt=st[et];zt===void 0&&(et==="instanceMatrix"&&v.instanceMatrix&&(zt=v.instanceMatrix),et==="instanceColor"&&v.instanceColor&&(zt=v.instanceColor));let Qt={};Qt.attribute=zt,zt&&zt.data&&(Qt.data=zt.data),$[et]=Qt,tt++}r.attributes=$,r.attributesNum=tt,r.index=z}function x(){let v=r.newAttributes;for(let U=0,k=v.length;U<k;U++)v[U]=0}function m(v){f(v,0)}function f(v,U){let k=r.newAttributes,z=r.enabledAttributes,$=r.attributeDivisors;k[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),$[v]!==U&&(i.vertexAttribDivisor(v,U),$[v]=U)}function b(){let v=r.newAttributes,U=r.enabledAttributes;for(let k=0,z=U.length;k<z;k++)U[k]!==v[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function M(v,U,k,z,$,st,tt){tt===!0?i.vertexAttribIPointer(v,U,k,$,st):i.vertexAttribPointer(v,U,k,z,$,st)}function y(v,U,k,z){x();let $=z.attributes,st=k.getAttributes(),tt=U.defaultAttributeValues;for(let xt in st){let et=st[xt];if(et.location>=0){let At=$[xt];if(At===void 0&&(xt==="instanceMatrix"&&v.instanceMatrix&&(At=v.instanceMatrix),xt==="instanceColor"&&v.instanceColor&&(At=v.instanceColor)),At!==void 0){let zt=At.normalized,Qt=At.itemSize,Ee=t.get(At);if(Ee===void 0)continue;let Ge=Ee.buffer,ht=Ee.type,St=Ee.bytesPerElement,$t=ht===i.INT||ht===i.UNSIGNED_INT||At.gpuType===fc;if(At.isInterleavedBufferAttribute){let Pt=At.data,ie=Pt.stride,Be=At.offset;if(Pt.isInstancedInterleavedBuffer){for(let oe=0;oe<et.locationSize;oe++)f(et.location+oe,Pt.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let oe=0;oe<et.locationSize;oe++)m(et.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let oe=0;oe<et.locationSize;oe++)M(et.location+oe,Qt/et.locationSize,ht,zt,ie*St,(Be+Qt/et.locationSize*oe)*St,$t)}else{if(At.isInstancedBufferAttribute){for(let Pt=0;Pt<et.locationSize;Pt++)f(et.location+Pt,At.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Pt=0;Pt<et.locationSize;Pt++)m(et.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Pt=0;Pt<et.locationSize;Pt++)M(et.location+Pt,Qt/et.locationSize,ht,zt,Qt*St,Qt/et.locationSize*Pt*St,$t)}}else if(tt!==void 0){let zt=tt[xt];if(zt!==void 0)switch(zt.length){case 2:i.vertexAttrib2fv(et.location,zt);break;case 3:i.vertexAttrib3fv(et.location,zt);break;case 4:i.vertexAttrib4fv(et.location,zt);break;default:i.vertexAttrib1fv(et.location,zt)}}}}b()}function C(){F();for(let v in n){let U=n[v];for(let k in U){let z=U[k];for(let $ in z)h(z[$].object),delete z[$];delete U[k]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let U=n[v.id];for(let k in U){let z=U[k];for(let $ in z)h(z[$].object),delete z[$];delete U[k]}delete n[v.id]}function P(v){for(let U in n){let k=n[U];if(k[v.id]===void 0)continue;let z=k[v.id];for(let $ in z)h(z[$].object),delete z[$];delete k[v.id]}}function F(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function sy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ry(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Un&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let F=P===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ji&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wi&&!F)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function oy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Jn,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,M=b*4,y=f.clippingState||null;l.value=y,y=h(g,u,M,p);for(let C=0;C!==M;++C)y[C]=e[C];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=p;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ay(i){let t=new WeakMap;function e(o,a){return a===hc?o.mapping=yr:a===uc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===hc||a===uc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vo=4,Up=[.125,.215,.35,.446,.526,.582],wr=20,qu=new pa,Np=new ge,Xu=null,$u=0,Yu=0,Zu=!1,Tr=(1+Math.sqrt(5))/2,yo=1/Tr,Fp=[new D(-Tr,yo,0),new D(Tr,yo,0),new D(-yo,0,Tr),new D(yo,0,Tr),new D(0,Tr,-yo),new D(0,Tr,yo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ly=new D,Mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ly}=r;Xu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xu,$u,Yu),this._renderer.xr.enabled=Zu,t.scissorTest=!1,Xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:mo,format:Un,colorSpace:dr,depthBuffer:!1},s=Bp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cy(r)),this._blurMaterial=hy(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,qu)}_sceneToCubeUV(t,e,n,s,r){let l=new Vn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Np),d.toneMapping=ki,d.autoClear=!1;let g=new ms({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new Ce(new Fs,g),m=!1,f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(Np),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let y=this._cubeSize;Xc(s,M*y,b>2?y:0,y,y),d.setRenderTarget(s),m&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===yr||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,qu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fp[(s-r-1)%Fp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ce(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*wr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):wr;m>wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wr}`);let f=[],b=0;for(let P=0;P<wr;++P){let F=P/x,S=Math.exp(-F*F/2);f.push(S),P===0?b+=S:P<m&&(b+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let y=this._sizeLods[s],C=3*y*(s>M-vo?s-M+vo:0),A=4*(this._cubeSize-y);Xc(e,C,A,3*y,2*y),l.setRenderTarget(e),l.render(d,qu)}};function cy(i){let t=[],e=[],n=[],s=i,r=i-vo+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vo?l=Up[o-i+vo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),M=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,F=A>2?0:-1,S=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];b.set(S,x*g*A),M.set(u,m*g*A);let v=[A,A,A,A,A,A];y.set(v,f*g*A)}let C=new un;C.setAttribute("position",new Ke(b,x)),C.setAttribute("uv",new Ke(M,m)),C.setAttribute("faceIndex",new Ke(y,f)),t.push(C),s>vo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bp(i,t,e){let n=new Yi(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hy(i,t,e){let n=new Float32Array(wr),s=new D(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rd(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Op(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function kp(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function uy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===hc||l===uc,h=l===yr||l===vr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Mo(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Mo(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fy(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let M=0,y=b.length;M<y;M+=3){let C=b[M+0],A=b[M+1],P=b[M+2];u.push(C,A,A,P,P,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let C=M+0,A=M+1,P=M+2;u.push(C,A,A,P,P,C)}}else return;let m=new(zu(u)?sa:ia)(u,1);m.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function py(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function my(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gy(i,t,e){let n=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*C*4*d),P=new na(A,y,C,d);P.type=wi,P.needsUpdate=!0;let F=M*4;for(let v=0;v<d;v++){let U=m[v],k=f[v],z=b[v],$=y*C*4*v;for(let st=0;st<U.count;st++){let tt=st*F;p===!0&&(s.fromBufferAttribute(U,st),A[$+tt+0]=s.x,A[$+tt+1]=s.y,A[$+tt+2]=s.z,A[$+tt+3]=0),g===!0&&(s.fromBufferAttribute(k,st),A[$+tt+4]=s.x,A[$+tt+5]=s.y,A[$+tt+6]=s.z,A[$+tt+7]=0),x===!0&&(s.fromBufferAttribute(z,st),A[$+tt+8]=s.x,A[$+tt+9]=s.y,A[$+tt+10]=s.z,A[$+tt+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new te(y,C)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _y(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sm=new hi,zp=new la(1,1),rm=new na,om=new kl,am=new oa,Hp=[],Vp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),qp=new Float32Array(4);function So(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=Vp[t];e===void 0&&(e=new Int32Array(t),Vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),wn(e,n)}}function Sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),wn(e,n)}}function Ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),wn(e,n)}}function Ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function Ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zp.compareFunction=Ou,r=zp):r=sm,e.setTexture2D(t||r,s)}function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||om,s)}function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||am,s)}function Fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rm,s)}function By(i){switch(i){case 5126:return xy;case 35664:return yy;case 35665:return vy;case 35666:return by;case 35674:return My;case 35675:return Sy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return wy;case 35668:case 35672:return Ay;case 35669:case 35673:return Cy;case 5125:return Ry;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Fy}}function Oy(i,t){i.uniform1fv(this.addr,t)}function ky(i,t){let e=So(t,this.size,2);i.uniform2fv(this.addr,e)}function zy(i,t){let e=So(t,this.size,3);i.uniform3fv(this.addr,e)}function Hy(i,t){let e=So(t,this.size,4);i.uniform4fv(this.addr,e)}function Vy(i,t){let e=So(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gy(i,t){let e=So(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wy(i,t){let e=So(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qy(i,t){i.uniform1iv(this.addr,t)}function Xy(i,t){i.uniform2iv(this.addr,t)}function $y(i,t){i.uniform3iv(this.addr,t)}function Yy(i,t){i.uniform4iv(this.addr,t)}function Zy(i,t){i.uniform1uiv(this.addr,t)}function Jy(i,t){i.uniform2uiv(this.addr,t)}function jy(i,t){i.uniform3uiv(this.addr,t)}function Ky(i,t){i.uniform4uiv(this.addr,t)}function Qy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sm,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||om,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||am,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rm,r[o])}function iv(i){switch(i){case 5126:return Oy;case 35664:return ky;case 35665:return zy;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return $y;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return Jy;case 36295:return jy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=By(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function Xp(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),o=Ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xp(e,c===void 0?new ju(a,i,t):new Ku(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Qu(a),Xp(e,d)),e=d}}}var bo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,ov=0;function av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new be;function lv(i){Fe._getMatrix(Yp,Fe.workingColorSpace,i);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Qo:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+av(i.getShaderSource(t),o)}else return s}function cv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hv(i,t){let e;switch(t){case up:e="Linear";break;case dp:e="Reinhard";break;case fp:e="Cineon";break;case pp:e="ACESFilmic";break;case gp:e="AgX";break;case cc:e="Neutral";break;case mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new D;function uv(){Fe.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function fv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ra(i){return i!==""}function Jp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(i){return i.replace(mv,_v)}var gv=new Map;function _v(i,t){let e=Se[t];if(e===void 0){let n=gv.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return td(e)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace(xv,yv)}function yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function bv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case vr:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function Sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tu:t="ENVMAP_BLENDING_MULTIPLY";break;case cp:t="ENVMAP_BLENDING_MIX";break;case hp:t="ENVMAP_BLENDING_ADD";break}return t}function Ev(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=vv(e),c=bv(e),h=Mv(e),d=Sv(e),u=Ev(e),p=dv(e),g=fv(r),x=s.createProgram(),m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ra).join(`
`),f.length>0&&(f+=`
`)):(m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),f=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Se.tonemapping_pars_fragment:"",e.toneMapping!==ki?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),o=td(o),o=Jp(o,e),o=jp(o,e),a=td(a),a=Jp(a,e),a=jp(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===br?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===br?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+m+o,y=b+f+a,C=$p(s,s.VERTEX_SHADER,M),A=$p(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(U){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(C).trim(),$=s.getShaderInfoLog(A).trim(),st=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,A);else{let xt=Zp(s,C,"vertex"),et=Zp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+xt+`
`+et)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||$==="")&&(tt=!1);tt&&(U.diagnostics={runnable:st,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(C),s.deleteShader(A),F=new bo(s,x),S=pv(s,x)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,rv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var wv=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nd(t),e.set(t,n)),n}},nd=class{constructor(t){this.id=wv++,this.code=t,this.usedTimes=0}};function Av(i,t,e,n,s,r,o){let a=new oo,l=new ed,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,U,k,z){let $=k.fog,st=z.geometry,tt=S.isMeshStandardMaterial?k.environment:null,xt=(S.isMeshStandardMaterial?e:t).get(S.envMap||tt),et=xt&&xt.mapping===ya?xt.image.height:null,At=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let zt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Qt=zt!==void 0?zt.length:0,Ee=0;st.morphAttributes.position!==void 0&&(Ee=1),st.morphAttributes.normal!==void 0&&(Ee=2),st.morphAttributes.color!==void 0&&(Ee=3);let Ge,ht,St,$t;if(At){let Jt=ji[At];Ge=Jt.vertexShader,ht=Jt.fragmentShader}else Ge=S.vertexShader,ht=S.fragmentShader,l.update(S),St=l.getVertexShaderID(S),$t=l.getFragmentShaderID(S);let Pt=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Be=z.isInstancedMesh===!0,oe=z.isBatchedMesh===!0,ln=!!S.map,Oe=!!S.matcap,Re=!!xt,O=!!S.aoMap,qn=!!S.lightMap,jt=!!S.bumpMap,bt=!!S.normalMap,It=!!S.displacementMap,xe=!!S.emissiveMap,Bt=!!S.metalnessMap,L=!!S.roughnessMap,E=S.anisotropy>0,J=S.clearcoat>0,at=S.dispersion>0,mt=S.iridescence>0,ct=S.sheen>0,Wt=S.transmission>0,Mt=E&&!!S.anisotropyMap,yt=J&&!!S.clearcoatMap,Yt=J&&!!S.clearcoatNormalMap,vt=J&&!!S.clearcoatRoughnessMap,Ht=mt&&!!S.iridescenceMap,ne=mt&&!!S.iridescenceThicknessMap,se=ct&&!!S.sheenColorMap,Vt=ct&&!!S.sheenRoughnessMap,ye=!!S.specularMap,he=!!S.specularColorMap,Ie=!!S.specularIntensityMap,V=Wt&&!!S.transmissionMap,Ct=Wt&&!!S.thicknessMap,Z=!!S.gradientMap,it=!!S.alphaMap,Nt=S.alphaTest>0,Lt=!!S.alphaHash,_e=!!S.extensions,en=ki;S.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(en=i.toneMapping);let Je={shaderID:At,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:ht,defines:S.defines,customVertexShaderID:St,customFragmentShaderID:$t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:oe,batchingColor:oe&&z._colorsTexture!==null,instancing:Be,instancingColor:Be&&z.instanceColor!==null,instancingMorph:Be&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:dr,alphaToCoverage:!!S.alphaToCoverage,map:ln,matcap:Oe,envMap:Re,envMapMode:Re&&xt.mapping,envMapCubeUVHeight:et,aoMap:O,lightMap:qn,bumpMap:jt,normalMap:bt,displacementMap:u&&It,emissiveMap:xe,normalMapObjectSpace:bt&&S.normalMapType===yp,normalMapTangentSpace:bt&&S.normalMapType===Bu,metalnessMap:Bt,roughnessMap:L,anisotropy:E,anisotropyMap:Mt,clearcoat:J,clearcoatMap:yt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:vt,dispersion:at,iridescence:mt,iridescenceMap:Ht,iridescenceThicknessMap:ne,sheen:ct,sheenColorMap:se,sheenRoughnessMap:Vt,specularMap:ye,specularColorMap:he,specularIntensityMap:Ie,transmission:Wt,transmissionMap:V,thicknessMap:Ct,gradientMap:Z,opaque:S.transparent===!1&&S.blending===hr&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:Nt,alphaHash:Lt,combine:S.combine,mapUv:ln&&x(S.map.channel),aoMapUv:O&&x(S.aoMap.channel),lightMapUv:qn&&x(S.lightMap.channel),bumpMapUv:jt&&x(S.bumpMap.channel),normalMapUv:bt&&x(S.normalMap.channel),displacementMapUv:It&&x(S.displacementMap.channel),emissiveMapUv:xe&&x(S.emissiveMap.channel),metalnessMapUv:Bt&&x(S.metalnessMap.channel),roughnessMapUv:L&&x(S.roughnessMap.channel),anisotropyMapUv:Mt&&x(S.anisotropyMap.channel),clearcoatMapUv:yt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:ye&&x(S.specularMap.channel),specularColorMapUv:he&&x(S.specularColorMap.channel),specularIntensityMapUv:Ie&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:Ct&&x(S.thicknessMap.channel),alphaMapUv:it&&x(S.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(bt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!st.attributes.uv&&(ln||it),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ie,skinning:z.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Qt,morphTextureStride:Ee,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:en,decodeVideoTexture:ln&&S.map.isVideoTexture===!0&&Fe.getTransfer(S.map.colorSpace)===Ye,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(S.emissiveMap.colorSpace)===Ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fn,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_e&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&S.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)v.push(U),v.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(b(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let v=g[S.type],U;if(v){let k=ji[v];U=Lp.clone(k.uniforms)}else U=S.uniforms;return U}function C(S,v){let U;for(let k=0,z=h.length;k<z;k++){let $=h[k];if($.cacheKey===v){U=$,++U.usedTimes;break}}return U===void 0&&(U=new Tv(i,v,S,r),h.push(U)),U}function A(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:F}}function Cv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,p,g,x,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function a(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(d,u,p,g,x,m){let f=o(d,u,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Rv),n.length>1&&n.sort(u||tm),s.length>1&&s.sort(u||tm)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new em,i.set(n,[o])):s>=r.length?(o=new em,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ge};break;case"SpotLight":e={position:new D,direction:new D,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Lv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dv=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){let t=new Iv,e=Lv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ve,o=new ve;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,M=0,y=0,C=0,A=0,P=0;c.sort(Uv);for(let S=0,v=c.length;S<v;S++){let U=c[S],k=U.color,z=U.intensity,$=U.distance,st=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=k.r*z,d+=k.g*z,u+=k.b*z;else if(U.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(U.sh.coefficients[tt],z);P++}else if(U.isDirectionalLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let xt=U.shadow,et=e.get(U);et.shadowIntensity=xt.intensity,et.shadowBias=xt.bias,et.shadowNormalBias=xt.normalBias,et.shadowRadius=xt.radius,et.shadowMapSize=xt.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=U.shadow.matrix,b++}n.directional[p]=tt,p++}else if(U.isSpotLight){let tt=t.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(k).multiplyScalar(z),tt.distance=$,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,n.spot[x]=tt;let xt=U.shadow;if(U.map&&(n.spotLightMap[C]=U.map,C++,xt.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[x]=xt.matrix,U.castShadow){let et=e.get(U);et.shadowIntensity=xt.intensity,et.shadowBias=xt.bias,et.shadowNormalBias=xt.normalBias,et.shadowRadius=xt.radius,et.shadowMapSize=xt.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=st,y++}x++}else if(U.isRectAreaLight){let tt=t.get(U);tt.color.copy(k).multiplyScalar(z),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=tt,m++}else if(U.isPointLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let xt=U.shadow,et=e.get(U);et.shadowIntensity=xt.intensity,et.shadowBias=xt.bias,et.shadowNormalBias=xt.normalBias,et.shadowRadius=xt.radius,et.shadowMapSize=xt.mapSize,et.shadowCameraNear=xt.camera.near,et.shadowCameraFar=xt.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=U.shadow.matrix,M++}n.point[g]=tt,g++}else if(U.isHemisphereLight){let tt=t.get(U);tt.skyColor.copy(U.color).multiplyScalar(z),tt.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[f]=tt,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==b||F.numPointShadows!==M||F.numSpotShadows!==y||F.numSpotMaps!==C||F.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=b,F.numPointShadows=M,F.numSpotShadows=y,F.numSpotMaps=C,F.numLightProbes=P,n.version=Dv++)}function l(c,h){let d=0,u=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function nm(i){let t=new Nv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nm(i),t.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function kv(i,t,e){let n=new pr,s=new te,r=new te,o=new $e,a=new ho({depthPacking:Wc}),l=new Wl,c={},h=e.maxTextureSize,d={[Ti]:En,[En]:Ti,[Fn]:Fn},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Bv,fragmentShader:Ov}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let f=this.type;this.render=function(A,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gs),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=f!==Zi&&this.type===Zi,$=f===Zi&&this.type!==Zi;for(let st=0,tt=A.length;st<tt;st++){let xt=A[st],et=xt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let At=et.getFrameExtents();if(s.multiply(At),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/At.x),s.x=r.x*At.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/At.y),s.y=r.y*At.y,et.mapSize.y=r.y)),et.map===null||z===!0||$===!0){let Qt=this.type!==Zi?{minFilter:Dn,magFilter:Dn}:{};et.map!==null&&et.map.dispose(),et.map=new Yi(s.x,s.y,Qt),et.map.texture.name=xt.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();let zt=et.getViewportCount();for(let Qt=0;Qt<zt;Qt++){let Ee=et.getViewport(Qt);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),k.viewport(o),et.updateMatrices(xt,Qt),n=et.getFrustum(),y(P,F,et.camera,xt,this.type)}et.isPointLightShadow!==!0&&this.type===Zi&&b(et,F),et.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,U)};function b(A,P){let F=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yi(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,F,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,F,p,x,null)}function M(A,P,F,S){let v=null,U=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)v=U;else if(v=F.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let k=v.uuid,z=P.uuid,$=c[k];$===void 0&&($={},c[k]=$);let st=$[z];st===void 0&&(st=v.clone(),$[z]=st,P.addEventListener("dispose",C)),v=st}if(v.visible=P.visible,v.wireframe=P.wireframe,S===Zi?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:d[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=i.properties.get(v);k.light=F}return v}function y(A,P,F,S,v){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Zi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let z=t.update(A),$=A.material;if(Array.isArray($)){let st=z.groups;for(let tt=0,xt=st.length;tt<xt;tt++){let et=st[tt],At=$[et.materialIndex];if(At&&At.visible){let zt=M(A,At,S,v);A.onBeforeShadow(i,A,P,F,z,zt,et),i.renderBufferDirect(F,null,z,zt,A,et),A.onAfterShadow(i,A,P,F,z,zt,et)}}}else if($.visible){let st=M(A,$,S,v);A.onBeforeShadow(i,A,P,F,z,st,null),i.renderBufferDirect(F,null,z,st,A,null),A.onAfterShadow(i,A,P,F,z,st,null)}}let k=A.children;for(let z=0,$=k.length;z<$;z++)y(k[z],P,F,S,v)}function C(A){A.target.removeEventListener("dispose",C);for(let F in c){let S=c[F],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var zv={[nc]:ic,[sc]:ac,[rc]:lc,[ur]:oc,[ic]:nc,[ac]:sc,[lc]:rc,[oc]:ur};function Hv(i,t){function e(){let V=!1,Ct=new $e,Z=null,it=new $e(0,0,0,0);return{setMask:function(Nt){Z!==Nt&&!V&&(i.colorMask(Nt,Nt,Nt,Nt),Z=Nt)},setLocked:function(Nt){V=Nt},setClear:function(Nt,Lt,_e,en,Je){Je===!0&&(Nt*=en,Lt*=en,_e*=en),Ct.set(Nt,Lt,_e,en),it.equals(Ct)===!1&&(i.clearColor(Nt,Lt,_e,en),it.copy(Ct))},reset:function(){V=!1,Z=null,it.set(-1,0,0,0)}}}function n(){let V=!1,Ct=!1,Z=null,it=null,Nt=null;return{setReversed:function(Lt){if(Ct!==Lt){let _e=t.get("EXT_clip_control");Lt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Ct=Lt;let en=Nt;Nt=null,this.setClear(en)}},getReversed:function(){return Ct},setTest:function(Lt){Lt?Pt(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Lt){Z!==Lt&&!V&&(i.depthMask(Lt),Z=Lt)},setFunc:function(Lt){if(Ct&&(Lt=zv[Lt]),it!==Lt){switch(Lt){case nc:i.depthFunc(i.NEVER);break;case ic:i.depthFunc(i.ALWAYS);break;case sc:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case rc:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case ac:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Lt}},setLocked:function(Lt){V=Lt},setClear:function(Lt){Nt!==Lt&&(Ct&&(Lt=1-Lt),i.clearDepth(Lt),Nt=Lt)},reset:function(){V=!1,Z=null,it=null,Nt=null,Ct=!1}}}function s(){let V=!1,Ct=null,Z=null,it=null,Nt=null,Lt=null,_e=null,en=null,Je=null;return{setTest:function(Jt){V||(Jt?Pt(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Jt){Ct!==Jt&&!V&&(i.stencilMask(Jt),Ct=Jt)},setFunc:function(Jt,oi,fi){(Z!==Jt||it!==oi||Nt!==fi)&&(i.stencilFunc(Jt,oi,fi),Z=Jt,it=oi,Nt=fi)},setOp:function(Jt,oi,fi){(Lt!==Jt||_e!==oi||en!==fi)&&(i.stencilOp(Jt,oi,fi),Lt=Jt,_e=oi,en=fi)},setLocked:function(Jt){V=Jt},setClear:function(Jt){Je!==Jt&&(i.clearStencil(Jt),Je=Jt)},reset:function(){V=!1,Ct=null,Z=null,it=null,Nt=null,Lt=null,_e=null,en=null,Je=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,y=null,C=null,A=null,P=new ge(0,0,0),F=0,S=!1,v=null,U=null,k=null,z=null,$=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,xt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(et)[1]),tt=xt>=1):et.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),tt=xt>=2);let At=null,zt={},Qt=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Ge=new $e().fromArray(Qt),ht=new $e().fromArray(Ee);function St(V,Ct,Z,it){let Nt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(V,Lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<Z;_e++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(Ct+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Lt}let $t={};$t[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),$t[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$t[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$t[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(ur),jt(!1),bt(vu),Pt(i.CULL_FACE),O(gs);function Pt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ie(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Be(V,Ct){return d[V]!==Ct?(i.bindFramebuffer(V,Ct),d[V]=Ct,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ct),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function oe(V,Ct){let Z=p,it=!1;if(V){Z=u.get(Ct),Z===void 0&&(Z=[],u.set(Ct,Z));let Nt=V.textures;if(Z.length!==Nt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,_e=Nt.length;Lt<_e;Lt++)Z[Lt]=i.COLOR_ATTACHMENT0+Lt;Z.length=Nt.length,it=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,it=!0);it&&i.drawBuffers(Z)}function ln(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Oe={[Ns]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};Oe[Yf]=i.MIN,Oe[Zf]=i.MAX;let Re={[Jf]:i.ZERO,[jf]:i.ONE,[Kf]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[tp]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(V,Ct,Z,it,Nt,Lt,_e,en,Je,Jt){if(V===gs){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(Pt(i.BLEND),x=!0),V!==qf){if(V!==m||Jt!==S){if((f!==Ns||y!==Ns)&&(i.blendEquation(i.FUNC_ADD),f=Ns,y=Ns),Jt)switch(V){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,M=null,C=null,A=null,P.set(0,0,0),F=0,m=V,S=Jt}return}Nt=Nt||Ct,Lt=Lt||Z,_e=_e||it,(Ct!==f||Nt!==y)&&(i.blendEquationSeparate(Oe[Ct],Oe[Nt]),f=Ct,y=Nt),(Z!==b||it!==M||Lt!==C||_e!==A)&&(i.blendFuncSeparate(Re[Z],Re[it],Re[Lt],Re[_e]),b=Z,M=it,C=Lt,A=_e),(en.equals(P)===!1||Je!==F)&&(i.blendColor(en.r,en.g,en.b,Je),P.copy(en),F=Je),m=V,S=!1}function qn(V,Ct){V.side===Fn?ie(i.CULL_FACE):Pt(i.CULL_FACE);let Z=V.side===En;Ct&&(Z=!Z),jt(Z),V.blending===hr&&V.transparent===!1?O(gs):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let it=V.stencilWrite;a.setTest(it),it&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),xe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function bt(V){V!==Vf?(Pt(i.CULL_FACE),V!==U&&(V===vu?i.cullFace(i.BACK):V===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),U=V}function It(V){V!==k&&(tt&&i.lineWidth(V),k=V)}function xe(V,Ct,Z){V?(Pt(i.POLYGON_OFFSET_FILL),(z!==Ct||$!==Z)&&(i.polygonOffset(Ct,Z),z=Ct,$=Z)):ie(i.POLYGON_OFFSET_FILL)}function Bt(V){V?Pt(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+st-1),At!==V&&(i.activeTexture(V),At=V)}function E(V,Ct,Z){Z===void 0&&(At===null?Z=i.TEXTURE0+st-1:Z=At);let it=zt[Z];it===void 0&&(it={type:void 0,texture:void 0},zt[Z]=it),(it.type!==V||it.texture!==Ct)&&(At!==Z&&(i.activeTexture(Z),At=Z),i.bindTexture(V,Ct||$t[V]),it.type=V,it.texture=Ct)}function J(){let V=zt[At];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function se(V){Ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ge.copy(V))}function Vt(V){ht.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ht.copy(V))}function ye(V,Ct){let Z=c.get(Ct);Z===void 0&&(Z=new WeakMap,c.set(Ct,Z));let it=Z.get(V);it===void 0&&(it=i.getUniformBlockIndex(Ct,V.name),Z.set(V,it))}function he(V,Ct){let it=c.get(Ct).get(V);l.get(Ct)!==it&&(i.uniformBlockBinding(Ct,it,V.__bindingPointIndex),l.set(Ct,it))}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},At=null,zt={},d={},u=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,y=null,C=null,A=null,P=new ge(0,0,0),F=0,S=!1,v=null,U=null,k=null,z=null,$=null,Ge.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pt,disable:ie,bindFramebuffer:Be,drawBuffers:oe,useProgram:ln,setBlending:O,setMaterial:qn,setFlipSided:jt,setCullFace:bt,setLineWidth:It,setPolygonOffset:xe,setScissorTest:Bt,activeTexture:L,bindTexture:E,unbindTexture:J,compressedTexImage2D:at,compressedTexImage3D:mt,texImage2D:Ht,texImage3D:ne,updateUBOMapping:ye,uniformBlockBinding:he,texStorage2D:Yt,texStorage3D:vt,texSubImage2D:ct,texSubImage3D:Wt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:yt,scissor:se,viewport:Vt,reset:Ie}}function Vv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return p?new OffscreenCanvas(L,E):ea("canvas")}function x(L,E,J){let at=1,mt=Bt(L);if((mt.width>J||mt.height>J)&&(at=J/Math.max(mt.width,mt.height)),at<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ct=Math.floor(at*mt.width),Wt=Math.floor(at*mt.height);d===void 0&&(d=g(ct,Wt));let Mt=E?g(ct,Wt):d;return Mt.width=ct,Mt.height=Wt,Mt.getContext("2d").drawImage(L,0,0,ct,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ct+"x"+Wt+")."),Mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,E,J,at,mt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ct=E;if(E===i.RED&&(J===i.FLOAT&&(ct=i.R32F),J===i.HALF_FLOAT&&(ct=i.R16F),J===i.UNSIGNED_BYTE&&(ct=i.R8)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.R8UI),J===i.UNSIGNED_SHORT&&(ct=i.R16UI),J===i.UNSIGNED_INT&&(ct=i.R32UI),J===i.BYTE&&(ct=i.R8I),J===i.SHORT&&(ct=i.R16I),J===i.INT&&(ct=i.R32I)),E===i.RG&&(J===i.FLOAT&&(ct=i.RG32F),J===i.HALF_FLOAT&&(ct=i.RG16F),J===i.UNSIGNED_BYTE&&(ct=i.RG8)),E===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RG8UI),J===i.UNSIGNED_SHORT&&(ct=i.RG16UI),J===i.UNSIGNED_INT&&(ct=i.RG32UI),J===i.BYTE&&(ct=i.RG8I),J===i.SHORT&&(ct=i.RG16I),J===i.INT&&(ct=i.RG32I)),E===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),J===i.UNSIGNED_INT&&(ct=i.RGB32UI),J===i.BYTE&&(ct=i.RGB8I),J===i.SHORT&&(ct=i.RGB16I),J===i.INT&&(ct=i.RGB32I)),E===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),J===i.UNSIGNED_INT&&(ct=i.RGBA32UI),J===i.BYTE&&(ct=i.RGBA8I),J===i.SHORT&&(ct=i.RGBA16I),J===i.INT&&(ct=i.RGBA32I)),E===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),E===i.RGBA){let Wt=mt?Qo:Fe.getTransfer(at);J===i.FLOAT&&(ct=i.RGBA32F),J===i.HALF_FLOAT&&(ct=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ct=Wt===Ye?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(L,E){let J;return L?E===null||E===_s||E===go?J=i.DEPTH24_STENCIL8:E===wi?J=i.DEPTH32F_STENCIL8:E===po&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_s||E===go?J=i.DEPTH_COMPONENT24:E===wi?J=i.DEPTH_COMPONENT32F:E===po&&(J=i.DEPTH_COMPONENT16),J}function C(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==Ni?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function A(L){let E=L.target;E.removeEventListener("dispose",A),F(E),E.isVideoTexture&&h.delete(E)}function P(L){let E=L.target;E.removeEventListener("dispose",P),v(E)}function F(L){let E=n.get(L);if(E.__webglInit===void 0)return;let J=L.source,at=u.get(J);if(at){let mt=at[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S(L),Object.keys(at).length===0&&u.delete(J)}n.remove(L)}function S(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let J=L.source,at=u.get(J);delete at[E.__cacheKey],o.memory.textures--}function v(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(E.__webglFramebuffer[at]))for(let mt=0;mt<E.__webglFramebuffer[at].length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[at][mt]);else i.deleteFramebuffer(E.__webglFramebuffer[at]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[at])}else{if(Array.isArray(E.__webglFramebuffer))for(let at=0;at<E.__webglFramebuffer.length;at++)i.deleteFramebuffer(E.__webglFramebuffer[at]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let at=0;at<E.__webglColorRenderbuffer.length;at++)E.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[at]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=L.textures;for(let at=0,mt=J.length;at<mt;at++){let ct=n.get(J[at]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(J[at])}n.remove(L)}let U=0;function k(){U=0}function z(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function $(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function st(L,E){let J=n.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){let at=L.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(J,L,E);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function tt(L,E){let J=n.get(L);if(L.version>0&&J.__version!==L.version){ht(J,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function xt(L,E){let J=n.get(L);if(L.version>0&&J.__version!==L.version){ht(J,L,E);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function et(L,E){let J=n.get(L);if(L.version>0&&J.__version!==L.version){St(J,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let At={[Ul]:i.REPEAT,[Us]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},zt={[Dn]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Ni]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},Qt={[vp]:i.NEVER,[wp]:i.ALWAYS,[bp]:i.LESS,[Ou]:i.LEQUAL,[Mp]:i.EQUAL,[Tp]:i.GEQUAL,[Sp]:i.GREATER,[Ep]:i.NOTEQUAL};function Ee(L,E){if(E.type===wi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ni||E.magFilter===dc||E.magFilter===va||E.magFilter===Gs||E.minFilter===Ni||E.minFilter===dc||E.minFilter===va||E.minFilter===Gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,At[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,At[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,At[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,zt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,zt[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Qt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dn||E.minFilter!==va&&E.minFilter!==Gs||E.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ge(L,E){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",A));let at=E.source,mt=u.get(at);mt===void 0&&(mt={},u.set(at,mt));let ct=$(E);if(ct!==L.__cacheKey){mt[ct]===void 0&&(mt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),mt[ct].usedTimes++;let Wt=mt[L.__cacheKey];Wt!==void 0&&(mt[L.__cacheKey].usedTimes--,Wt.usedTimes===0&&S(E)),L.__cacheKey=ct,L.__webglTexture=mt[ct].texture}return J}function ht(L,E,J){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let mt=Ge(L,E),ct=E.source;e.bindTexture(at,L.__webglTexture,i.TEXTURE0+J);let Wt=n.get(ct);if(ct.version!==Wt.__version||mt===!0){e.activeTexture(i.TEXTURE0+J);let Mt=Fe.getPrimaries(Fe.workingColorSpace),yt=E.colorSpace===xs?null:Fe.getPrimaries(E.colorSpace),Yt=E.colorSpace===xs||Mt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let vt=x(E.image,!1,s.maxTextureSize);vt=xe(E,vt);let Ht=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),se=M(E.internalFormat,Ht,ne,E.colorSpace,E.isVideoTexture);Ee(at,E);let Vt,ye=E.mipmaps,he=E.isVideoTexture!==!0,Ie=Wt.__version===void 0||mt===!0,V=ct.dataReady,Ct=C(E,vt);if(E.isDepthTexture)se=y(E.format===_o,E.type),Ie&&(he?e.texStorage2D(i.TEXTURE_2D,1,se,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,se,vt.width,vt.height,0,Ht,ne,null));else if(E.isDataTexture)if(ye.length>0){he&&Ie&&e.texStorage2D(i.TEXTURE_2D,Ct,se,ye[0].width,ye[0].height);for(let Z=0,it=ye.length;Z<it;Z++)Vt=ye[Z],he?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Vt.width,Vt.height,Ht,ne,Vt.data):e.texImage2D(i.TEXTURE_2D,Z,se,Vt.width,Vt.height,0,Ht,ne,Vt.data);E.generateMipmaps=!1}else he?(Ie&&e.texStorage2D(i.TEXTURE_2D,Ct,se,vt.width,vt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Ht,ne,vt.data)):e.texImage2D(i.TEXTURE_2D,0,se,vt.width,vt.height,0,Ht,ne,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&Ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,se,ye[0].width,ye[0].height,vt.depth);for(let Z=0,it=ye.length;Z<it;Z++)if(Vt=ye[Z],E.format!==Un)if(Ht!==null)if(he){if(V)if(E.layerUpdates.size>0){let Nt=Wu(Vt.width,Vt.height,E.format,E.type);for(let Lt of E.layerUpdates){let _e=Vt.data.subarray(Lt*Nt/Vt.data.BYTES_PER_ELEMENT,(Lt+1)*Nt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Lt,Vt.width,Vt.height,1,Ht,_e)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Vt.width,Vt.height,vt.depth,Ht,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,se,Vt.width,Vt.height,vt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Vt.width,Vt.height,vt.depth,Ht,ne,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,se,Vt.width,Vt.height,vt.depth,0,Ht,ne,Vt.data)}else{he&&Ie&&e.texStorage2D(i.TEXTURE_2D,Ct,se,ye[0].width,ye[0].height);for(let Z=0,it=ye.length;Z<it;Z++)Vt=ye[Z],E.format!==Un?Ht!==null?he?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Vt.width,Vt.height,Ht,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,se,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Vt.width,Vt.height,Ht,ne,Vt.data):e.texImage2D(i.TEXTURE_2D,Z,se,Vt.width,Vt.height,0,Ht,ne,Vt.data)}else if(E.isDataArrayTexture)if(he){if(Ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,se,vt.width,vt.height,vt.depth),V)if(E.layerUpdates.size>0){let Z=Wu(vt.width,vt.height,E.format,E.type);for(let it of E.layerUpdates){let Nt=vt.data.subarray(it*Z/vt.data.BYTES_PER_ELEMENT,(it+1)*Z/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,vt.width,vt.height,1,Ht,ne,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Ht,ne,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,vt.width,vt.height,vt.depth,0,Ht,ne,vt.data);else if(E.isData3DTexture)he?(Ie&&e.texStorage3D(i.TEXTURE_3D,Ct,se,vt.width,vt.height,vt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Ht,ne,vt.data)):e.texImage3D(i.TEXTURE_3D,0,se,vt.width,vt.height,vt.depth,0,Ht,ne,vt.data);else if(E.isFramebufferTexture){if(Ie)if(he)e.texStorage2D(i.TEXTURE_2D,Ct,se,vt.width,vt.height);else{let Z=vt.width,it=vt.height;for(let Nt=0;Nt<Ct;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,se,Z,it,0,Ht,ne,null),Z>>=1,it>>=1}}else if(ye.length>0){if(he&&Ie){let Z=Bt(ye[0]);e.texStorage2D(i.TEXTURE_2D,Ct,se,Z.width,Z.height)}for(let Z=0,it=ye.length;Z<it;Z++)Vt=ye[Z],he?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ht,ne,Vt):e.texImage2D(i.TEXTURE_2D,Z,se,Ht,ne,Vt);E.generateMipmaps=!1}else if(he){if(Ie){let Z=Bt(vt);e.texStorage2D(i.TEXTURE_2D,Ct,se,Z.width,Z.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,ne,vt)}else e.texImage2D(i.TEXTURE_2D,0,se,Ht,ne,vt);m(E)&&f(at),Wt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function St(L,E,J){if(E.image.length!==6)return;let at=Ge(L,E),mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let ct=n.get(mt);if(mt.version!==ct.__version||at===!0){e.activeTexture(i.TEXTURE0+J);let Wt=Fe.getPrimaries(Fe.workingColorSpace),Mt=E.colorSpace===xs?null:Fe.getPrimaries(E.colorSpace),yt=E.colorSpace===xs||Wt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,Ht=[];for(let it=0;it<6;it++)!Yt&&!vt?Ht[it]=x(E.image[it],!0,s.maxCubemapSize):Ht[it]=vt?E.image[it].image:E.image[it],Ht[it]=xe(E,Ht[it]);let ne=Ht[0],se=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type),ye=M(E.internalFormat,se,Vt,E.colorSpace),he=E.isVideoTexture!==!0,Ie=ct.__version===void 0||at===!0,V=mt.dataReady,Ct=C(E,ne);Ee(i.TEXTURE_CUBE_MAP,E);let Z;if(Yt){he&&Ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ye,ne.width,ne.height);for(let it=0;it<6;it++){Z=Ht[it].mipmaps;for(let Nt=0;Nt<Z.length;Nt++){let Lt=Z[Nt];E.format!==Un?se!==null?he?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,0,0,Lt.width,Lt.height,se,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,ye,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,0,0,Lt.width,Lt.height,se,Vt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt,ye,Lt.width,Lt.height,0,se,Vt,Lt.data)}}}else{if(Z=E.mipmaps,he&&Ie){Z.length>0&&Ct++;let it=Bt(Ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ye,it.width,it.height)}for(let it=0;it<6;it++)if(vt){he?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ht[it].width,Ht[it].height,se,Vt,Ht[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ye,Ht[it].width,Ht[it].height,0,se,Vt,Ht[it].data);for(let Nt=0;Nt<Z.length;Nt++){let _e=Z[Nt].image[it].image;he?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,0,0,_e.width,_e.height,se,Vt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,ye,_e.width,_e.height,0,se,Vt,_e.data)}}else{he?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,se,Vt,Ht[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ye,se,Vt,Ht[it]);for(let Nt=0;Nt<Z.length;Nt++){let Lt=Z[Nt];he?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,0,0,se,Vt,Lt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Nt+1,ye,se,Vt,Lt.image[it])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),ct.__version=mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function $t(L,E,J,at,mt,ct){let Wt=r.convert(J.format,J.colorSpace),Mt=r.convert(J.type),yt=M(J.internalFormat,Wt,Mt,J.colorSpace),Yt=n.get(E),vt=n.get(J);if(vt.__renderTarget=E,!Yt.__hasExternalTextures){let Ht=Math.max(1,E.width>>ct),ne=Math.max(1,E.height>>ct);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ct,yt,Ht,ne,E.depth,0,Wt,Mt,null):e.texImage2D(mt,ct,yt,Ht,ne,0,Wt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,mt,vt.__webglTexture,0,jt(E)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,mt,vt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(L,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let at=E.depthTexture,mt=at&&at.isDepthTexture?at.type:null,ct=y(E.stencilBuffer,mt),Wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=jt(E);bt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,ct,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,L)}else{let at=E.textures;for(let mt=0;mt<at.length;mt++){let ct=at[mt],Wt=r.convert(ct.format,ct.colorSpace),Mt=r.convert(ct.type),yt=M(ct.internalFormat,Wt,Mt,ct.colorSpace),Yt=jt(E);J&&bt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,yt,E.width,E.height):bt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(E.depthTexture);at.__renderTarget=E,(!at.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),st(E.depthTexture,0);let mt=at.__webglTexture,ct=jt(E);if(E.depthTexture.format===io)bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(E.depthTexture.format===_o)bt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function Be(L){let E=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let at=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",mt)};at.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=at}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ie(E.__webglFramebuffer,L)}else if(J){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),Pt(E.__webglDepthbuffer[at],L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pt(E.__webglDepthbuffer,L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,E,J){let at=n.get(L);E!==void 0&&$t(at.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Be(L)}function ln(L){let E=L.texture,J=n.get(L),at=n.get(E);L.addEventListener("dispose",P);let mt=L.textures,ct=L.isWebGLCubeRenderTarget===!0,Wt=mt.length>1;if(Wt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,o.memory.textures++),ct){J.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[Mt]=[];for(let yt=0;yt<E.mipmaps.length;yt++)J.__webglFramebuffer[Mt][yt]=i.createFramebuffer()}else J.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)J.__webglFramebuffer[Mt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let Mt=0,yt=mt.length;Mt<yt;Mt++){let Yt=n.get(mt[Mt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&bt(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Mt=0;Mt<mt.length;Mt++){let yt=mt[Mt];J.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Mt]);let Yt=r.convert(yt.format,yt.colorSpace),vt=r.convert(yt.type),Ht=M(yt.internalFormat,Yt,vt,yt.colorSpace,L.isXRRenderTarget===!0),ne=jt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Ht,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,J.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(J.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)$t(J.__webglFramebuffer[Mt][yt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,yt);else $t(J.__webglFramebuffer[Mt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Mt=0,yt=mt.length;Mt<yt;Mt++){let Yt=mt[Mt],vt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),Ee(i.TEXTURE_2D,Yt),$t(J.__webglFramebuffer,L,Yt,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(Yt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),Ee(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)$t(J.__webglFramebuffer[yt],L,E,i.COLOR_ATTACHMENT0,Mt,yt);else $t(J.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,Mt,0);m(E)&&f(Mt),e.unbindTexture()}L.depthBuffer&&Be(L)}function Oe(L){let E=L.textures;for(let J=0,at=E.length;J<at;J++){let mt=E[J];if(m(mt)){let ct=b(L),Wt=n.get(mt).__webglTexture;e.bindTexture(ct,Wt),f(ct),e.unbindTexture()}}}let Re=[],O=[];function qn(L){if(L.samples>0){if(bt(L)===!1){let E=L.textures,J=L.width,at=L.height,mt=i.COLOR_BUFFER_BIT,ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(L),Mt=E.length>1;if(Mt)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[yt]);let Yt=n.get(E[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,J,at,0,0,J,at,mt,i.NEAREST),l===!0&&(Re.length=0,O.length=0,Re.push(i.COLOR_ATTACHMENT0+yt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Re.push(ct),O.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[yt]);let Yt=n.get(E[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function jt(L){return Math.min(s.maxSamples,L.samples)}function bt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function It(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function xe(L,E){let J=L.colorSpace,at=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==dr&&J!==xs&&(Fe.getTransfer(J)===Ye?(at!==Un||mt!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function Bt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=st,this.setTexture2DArray=tt,this.setTexture3D=xt,this.setTextureCube=et,this.rebindTextures=oe,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=qn,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=bt}function Gv(i,t){function e(n,s=xs){let r,o=Fe.getTransfer(s);if(n===Ji)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.BYTE;if(n===Cu)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===mo)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===Un)return i.RGBA;if(n===Lu)return i.LUMINANCE;if(n===Du)return i.LUMINANCE_ALPHA;if(n===io)return i.DEPTH_COMPONENT;if(n===_o)return i.DEPTH_STENCIL;if(n===Uu)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===Ea||n===Ta)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===yc||n===vc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===wc||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===kc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Hc||n===Vc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===go?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new hi,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:Wv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new _r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=new id,m=e.getContextAttributes(),f=null,b=null,M=[],y=[],C=new te,A=null,P=new Vn;P.viewport=new $e;let F=new Vn;F.viewport=new $e;let S=[P,F],v=new ec,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let St=M[ht];return St===void 0&&(St=new ao,M[ht]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ht){let St=M[ht];return St===void 0&&(St=new ao,M[ht]=St),St.getGripSpace()},this.getHand=function(ht){let St=M[ht];return St===void 0&&(St=new ao,M[ht]=St),St.getHandSpace()};function z(ht){let St=y.indexOf(ht.inputSource);if(St===-1)return;let $t=M[St];$t!==void 0&&($t.update(ht.inputSource,ht.frame,c||o),$t.dispatchEvent({type:ht.type,data:ht.inputSource}))}function $(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",st);for(let ht=0;ht<M.length;ht++){let St=y[ht];St!==null&&(y[ht]=null,M[ht].disconnect(St))}U=null,k=null,x.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,b=null,Ge.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let $t=null,Pt=null,ie=null;m.depth&&(ie=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$t=m.stencil?_o:io,Pt=m.stencil?go:_s);let Be={colorFormat:e.RGBA8,depthFormat:ie,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Yi(u.textureWidth,u.textureHeight,{format:Un,type:Ji,depthTexture:new la(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,$t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let $t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,$t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Yi(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(ht){for(let St=0;St<ht.removed.length;St++){let $t=ht.removed[St],Pt=y.indexOf($t);Pt>=0&&(y[Pt]=null,M[Pt].disconnect($t))}for(let St=0;St<ht.added.length;St++){let $t=ht.added[St],Pt=y.indexOf($t);if(Pt===-1){for(let Be=0;Be<M.length;Be++)if(Be>=y.length){y.push($t),Pt=Be;break}else if(y[Be]===null){y[Be]=$t,Pt=Be;break}if(Pt===-1)break}let ie=M[Pt];ie&&ie.connect($t)}}let tt=new D,xt=new D;function et(ht,St,$t){tt.setFromMatrixPosition(St.matrixWorld),xt.setFromMatrixPosition($t.matrixWorld);let Pt=tt.distanceTo(xt),ie=St.projectionMatrix.elements,Be=$t.projectionMatrix.elements,oe=ie[14]/(ie[10]-1),ln=ie[14]/(ie[10]+1),Oe=(ie[9]+1)/ie[5],Re=(ie[9]-1)/ie[5],O=(ie[8]-1)/ie[0],qn=(Be[8]+1)/Be[0],jt=oe*O,bt=oe*qn,It=Pt/(-O+qn),xe=It*-O;if(St.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(xe),ht.translateZ(It),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),ie[10]===-1)ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let Bt=oe+It,L=ln+It,E=jt-xe,J=bt+(Pt-xe),at=Oe*ln/L*Bt,mt=Re*ln/L*Bt;ht.projectionMatrix.makePerspective(E,J,at,mt,Bt,L),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function At(ht,St){St===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(St.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let St=ht.near,$t=ht.far;x.texture!==null&&(x.depthNear>0&&(St=x.depthNear),x.depthFar>0&&($t=x.depthFar)),v.near=F.near=P.near=St,v.far=F.far=P.far=$t,(U!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),U=v.near,k=v.far),P.layers.mask=ht.layers.mask|2,F.layers.mask=ht.layers.mask|4,v.layers.mask=P.layers.mask|F.layers.mask;let Pt=ht.parent,ie=v.cameras;At(v,Pt);for(let Be=0;Be<ie.length;Be++)At(ie[Be],Pt);ie.length===2?et(v,P,F):v.projectionMatrix.copy(P.projectionMatrix),zt(ht,v,Pt)};function zt(ht,St,$t){$t===null?ht.matrix.copy(St.matrixWorld):(ht.matrix.copy($t.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(St.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=so*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ht)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Qt=null;function Ee(ht,St){if(h=St.getViewerPose(c||o),g=St,h!==null){let $t=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Pt=!1;$t.length!==v.cameras.length&&(v.cameras.length=0,Pt=!0);for(let oe=0;oe<$t.length;oe++){let ln=$t[oe],Oe=null;if(p!==null)Oe=p.getViewport(ln);else{let O=d.getViewSubImage(u,ln);Oe=O.viewport,oe===0&&(t.setRenderTargetTextures(b,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(b))}let Re=S[oe];Re===void 0&&(Re=new Vn,Re.layers.enable(oe),Re.viewport=new $e,S[oe]=Re),Re.matrix.fromArray(ln.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ln.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),oe===0&&(v.matrix.copy(Re.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Pt===!0&&v.cameras.push(Re)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let oe=d.getDepthInformation($t[0]);oe&&oe.isValid&&oe.texture&&x.init(t,oe,s.renderState)}}for(let $t=0;$t<M.length;$t++){let Pt=y[$t],ie=M[$t];Pt!==null&&ie!==void 0&&ie.update(Pt,St,c||o)}Qt&&Qt(ht,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}let Ge=new im;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(ht){Qt=ht},this.dispose=function(){}}},Er=new Bi,Xv=new ve;function $v(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Hu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===En&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===En&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,Er.copy(y),Er.x*=-1,Er.y*=-1,Er.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(Er)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(b,C);let A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),C=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],y=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,P=y.length;A<P;A++){let F=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,v=F.length;S<v;S++){let U=F[S];if(p(U,A,S,C)===!0){let k=U.__offset,z=Array.isArray(U.value)?U.value:[U.value],$=0;for(let st=0;st<z.length;st++){let tt=z[st],xt=x(tt);typeof tt=="number"||typeof tt=="boolean"?(U.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,k+$,U.__data)):tt.isMatrix3?(U.__data[0]=tt.elements[0],U.__data[1]=tt.elements[1],U.__data[2]=tt.elements[2],U.__data[3]=0,U.__data[4]=tt.elements[3],U.__data[5]=tt.elements[4],U.__data[6]=tt.elements[5],U.__data[7]=0,U.__data[8]=tt.elements[6],U.__data[9]=tt.elements[7],U.__data[10]=tt.elements[8],U.__data[11]=0):(tt.toArray(U.__data,$),$+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,y,C){let A=b.value,P=M+"_"+y;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let F=C[P];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return C[P]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function g(b){let M=b.uniforms,y=0,C=16;for(let P=0,F=M.length;P<F;P++){let S=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,U=S.length;v<U;v++){let k=S[v],z=Array.isArray(k.value)?k.value:[k.value];for(let $=0,st=z.length;$<st;$++){let tt=z[$],xt=x(tt),et=y%C,At=et%xt.boundary,zt=et+At;y+=At,zt!==0&&C-zt<xt.storage&&(y+=C-zt),k.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=xt.storage}}}let A=y%C;return A>0&&(y+=C-A),b.__size=y,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Yc=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=xi;let A=0,P=0,F=null,S=-1,v=null,U=new $e,k=new $e,z=null,$=new ge(0),st=0,tt=e.width,xt=e.height,et=1,At=null,zt=null,Qt=new $e(0,0,tt,xt),Ee=new $e(0,0,tt,xt),Ge=!1,ht=new pr,St=!1,$t=!1,Pt=new ve,ie=new ve,Be=new D,oe=new $e,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Re(){return F===null?et:1}let O=n;function qn(w,W){return e.getContext(w,W)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"175"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),O===null){let W="webgl2";if(O=qn(W,w),O===null)throw qn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let jt,bt,It,xe,Bt,L,E,J,at,mt,ct,Wt,Mt,yt,Yt,vt,Ht,ne,se,Vt,ye,he,Ie,V;function Ct(){jt=new dy(O),jt.init(),he=new Gv(O,jt),bt=new ry(O,jt,t,he),It=new Hv(O,jt),bt.reverseDepthBuffer&&u&&It.buffers.depth.setReversed(!0),xe=new my(O),Bt=new Cv,L=new Vv(O,jt,It,Bt,bt,he,xe),E=new ay(y),J=new uy(y),at=new b0(O),Ie=new iy(O,at),mt=new fy(O,at,xe,Ie),ct=new _y(O,mt,at,xe),se=new gy(O,bt,L),vt=new oy(Bt),Wt=new Av(y,E,J,jt,bt,Ie,vt),Mt=new $v(y,Bt),yt=new Pv,Yt=new Fv(jt),ne=new ny(y,E,J,It,ct,p,l),Ht=new kv(y,ct,bt),V=new Yv(O,xe,bt,It),Vt=new sy(O,jt,xe),ye=new py(O,jt,xe),xe.programs=Wt.programs,y.capabilities=bt,y.extensions=jt,y.properties=Bt,y.renderLists=yt,y.shadowMap=Ht,y.state=It,y.info=xe}Ct();let Z=new sd(y,O);this.xr=Z,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(w){w!==void 0&&(et=w,this.setSize(tt,xt,!1))},this.getSize=function(w){return w.set(tt,xt)},this.setSize=function(w,W,nt=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,xt=W,e.width=Math.floor(w*et),e.height=Math.floor(W*et),nt===!0&&(e.style.width=w+"px",e.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(tt*et,xt*et).floor()},this.setDrawingBufferSize=function(w,W,nt){tt=w,xt=W,et=nt,e.width=Math.floor(w*nt),e.height=Math.floor(W*nt),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(Qt)},this.setViewport=function(w,W,nt,K){w.isVector4?Qt.set(w.x,w.y,w.z,w.w):Qt.set(w,W,nt,K),It.viewport(U.copy(Qt).multiplyScalar(et).round())},this.getScissor=function(w){return w.copy(Ee)},this.setScissor=function(w,W,nt,K){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,W,nt,K),It.scissor(k.copy(Ee).multiplyScalar(et).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){It.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){At=w},this.setTransparentSort=function(w){zt=w},this.getClearColor=function(w){return w.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,nt=!0){let K=0;if(w){let H=!1;if(F!==null){let gt=F.texture.format;H=gt===_c||gt===gc||gt===ba}if(H){let gt=F.texture.type,Rt=gt===Ji||gt===_s||gt===po||gt===go||gt===pc||gt===mc,Gt=ne.getClearColor(),Dt=ne.getClearAlpha(),ae=Gt.r,ue=Gt.g,Kt=Gt.b;Rt?(g[0]=ae,g[1]=ue,g[2]=Kt,g[3]=Dt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=ae,x[1]=ue,x[2]=Kt,x[3]=Dt,O.clearBufferiv(O.COLOR,0,x))}else K|=O.COLOR_BUFFER_BIT}W&&(K|=O.DEPTH_BUFFER_BIT),nt&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ne.dispose(),yt.dispose(),Yt.dispose(),Bt.dispose(),E.dispose(),J.dispose(),ct.dispose(),Ie.dispose(),V.dispose(),Wt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Va),Z.removeEventListener("sessionend",ke),Hi.stop()};function it(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=xe.autoReset,W=Ht.enabled,nt=Ht.autoUpdate,K=Ht.needsUpdate,H=Ht.type;Ct(),xe.autoReset=w,Ht.enabled=W,Ht.autoUpdate=nt,Ht.needsUpdate=K,Ht.type=H}function Lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let W=w.target;W.removeEventListener("dispose",_e),en(W)}function en(w){Je(w),Bt.remove(w)}function Je(w){let W=Bt.get(w).programs;W!==void 0&&(W.forEach(function(nt){Wt.releaseProgram(nt)}),w.isShaderMaterial&&Wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,nt,K,H,gt){W===null&&(W=ln);let Rt=H.isMesh&&H.matrixWorld.determinant()<0,Gt=bh(w,W,nt,K,H);It.setMaterial(K,Rt);let Dt=nt.index,ae=1;if(K.wireframe===!0){if(Dt=mt.getWireframeAttribute(nt),Dt===void 0)return;ae=2}let ue=nt.drawRange,Kt=nt.attributes.position,Me=ue.start*ae,ze=(ue.start+ue.count)*ae;gt!==null&&(Me=Math.max(Me,gt.start*ae),ze=Math.min(ze,(gt.start+gt.count)*ae)),Dt!==null?(Me=Math.max(Me,0),ze=Math.min(ze,Dt.count)):Kt!=null&&(Me=Math.max(Me,0),ze=Math.min(ze,Kt.count));let nn=ze-Me;if(nn<0||nn===1/0)return;Ie.setup(H,K,Gt,nt,Dt);let sn,Le=Vt;if(Dt!==null&&(sn=at.get(Dt),Le=ye,Le.setIndex(sn)),H.isMesh)K.wireframe===!0?(It.setLineWidth(K.wireframeLinewidth*Re()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(H.isLine){let ee=K.linewidth;ee===void 0&&(ee=1),It.setLineWidth(ee*Re()),H.isLineSegments?Le.setMode(O.LINES):H.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else H.isPoints?Le.setMode(O.POINTS):H.isSprite&&Le.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ca("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))Le.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ee=H._multiDrawStarts,_n=H._multiDrawCounts,Ne=H._multiDrawCount,zn=Dt?at.get(Dt).bytesPerElement:1,ts=Bt.get(K).currentProgram.getUniforms();for(let ti=0;ti<Ne;ti++)ts.setValue(O,"_gl_DrawID",ti),Le.render(ee[ti]/zn,_n[ti])}else if(H.isInstancedMesh)Le.renderInstances(Me,nn,H.count);else if(nt.isInstancedBufferGeometry){let ee=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,_n=Math.min(nt.instanceCount,ee);Le.renderInstances(Me,nn,_n)}else Le.render(Me,nn)};function Jt(w,W,nt){w.transparent===!0&&w.side===Fn&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,Pr(w,W,nt),w.side=Ti,w.needsUpdate=!0,Pr(w,W,nt),w.side=Fn):Pr(w,W,nt)}this.compile=function(w,W,nt=null){nt===null&&(nt=w),f=Yt.get(nt),f.init(W),M.push(f),nt.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),w!==nt&&w.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let K=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let gt=H.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let Gt=gt[Rt];Jt(Gt,nt,H),K.add(Gt)}else Jt(gt,nt,H),K.add(gt)}),f=M.pop(),K},this.compileAsync=function(w,W,nt=null){let K=this.compile(w,W,nt);return new Promise(H=>{function gt(){if(K.forEach(function(Rt){Bt.get(Rt).currentProgram.isReady()&&K.delete(Rt)}),K.size===0){H(w);return}setTimeout(gt,10)}jt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let oi=null;function fi(w){oi&&oi(w)}function Va(){Hi.stop()}function ke(){Hi.start()}let Hi=new im;Hi.setAnimationLoop(fi),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){oi=w,Z.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},Z.addEventListener("sessionstart",Va),Z.addEventListener("sessionend",ke),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(W),W=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,W,F),f=Yt.get(w,M.length),f.init(W),M.push(f),ie.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ht.setFromProjectionMatrix(ie),$t=this.localClippingEnabled,St=vt.init(this.clippingPlanes,$t),m=yt.get(w,b.length),m.init(),b.push(m),Z.enabled===!0&&Z.isPresenting===!0){let gt=y.xr.getDepthSensingMesh();gt!==null&&Fo(gt,W,-1/0,y.sortObjects)}Fo(w,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(At,zt),Oe=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Oe&&ne.addToRenderList(m,w),this.info.render.frame++,St===!0&&vt.beginShadows();let nt=f.state.shadowsArray;Ht.render(nt,w,W),St===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,H=m.transmissive;if(f.setupLights(),W.isArrayCamera){let gt=W.cameras;if(H.length>0)for(let Rt=0,Gt=gt.length;Rt<Gt;Rt++){let Dt=gt[Rt];Ga(K,H,w,Dt)}Oe&&ne.render(w);for(let Rt=0,Gt=gt.length;Rt<Gt;Rt++){let Dt=gt[Rt];Qi(m,w,Dt,Dt.viewport)}}else H.length>0&&Ga(K,H,w,W),Oe&&ne.render(w),Qi(m,w,W);F!==null&&P===0&&(L.updateMultisampleRenderTarget(F),L.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(y,w,W),Ie.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],St===!0&&vt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Fo(w,W,nt,K){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)nt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ht.intersectsSprite(w)){K&&oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let Rt=ct.update(w),Gt=w.material;Gt.visible&&m.push(w,Rt,Gt,nt,oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ht.intersectsObject(w))){let Rt=ct.update(w),Gt=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),oe.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),oe.copy(Rt.boundingSphere.center)),oe.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(Gt)){let Dt=Rt.groups;for(let ae=0,ue=Dt.length;ae<ue;ae++){let Kt=Dt[ae],Me=Gt[Kt.materialIndex];Me&&Me.visible&&m.push(w,Rt,Me,nt,oe.z,Kt)}}else Gt.visible&&m.push(w,Rt,Gt,nt,oe.z,null)}}let gt=w.children;for(let Rt=0,Gt=gt.length;Rt<Gt;Rt++)Fo(gt[Rt],W,nt,K)}function Qi(w,W,nt,K){let H=w.opaque,gt=w.transmissive,Rt=w.transparent;f.setupLightsView(nt),St===!0&&vt.setGlobalState(y.clippingPlanes,nt),K&&It.viewport(U.copy(K)),H.length>0&&vs(H,W,nt),gt.length>0&&vs(gt,W,nt),Rt.length>0&&vs(Rt,W,nt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ga(w,W,nt,K){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new Yi(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?mo:Ji,minFilter:Gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let gt=f.state.transmissionRenderTarget[K.id],Rt=K.viewport||U;gt.setSize(Rt.z*y.transmissionResolutionScale,Rt.w*y.transmissionResolutionScale);let Gt=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor($),st=y.getClearAlpha(),st<1&&y.setClearColor(16777215,.5),y.clear(),Oe&&ne.render(nt);let Dt=y.toneMapping;y.toneMapping=ki;let ae=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),St===!0&&vt.setGlobalState(y.clippingPlanes,K),vs(w,nt,K),L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Kt=0,Me=W.length;Kt<Me;Kt++){let ze=W[Kt],nn=ze.object,sn=ze.geometry,Le=ze.material,ee=ze.group;if(Le.side===Fn&&nn.layers.test(K.layers)){let _n=Le.side;Le.side=En,Le.needsUpdate=!0,Bo(nn,nt,K,sn,Le,ee),Le.side=_n,Le.needsUpdate=!0,ue=!0}}ue===!0&&(L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt))}y.setRenderTarget(Gt),y.setClearColor($,st),ae!==void 0&&(K.viewport=ae),y.toneMapping=Dt}function vs(w,W,nt){let K=W.isScene===!0?W.overrideMaterial:null;for(let H=0,gt=w.length;H<gt;H++){let Rt=w[H],Gt=Rt.object,Dt=Rt.geometry,ae=Rt.group,ue=Rt.material;ue.allowOverride===!0&&K!==null&&(ue=K),Gt.layers.test(nt.layers)&&Bo(Gt,W,nt,Dt,ue,ae)}}function Bo(w,W,nt,K,H,gt){w.onBeforeRender(y,W,nt,K,H,gt),w.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(y,W,nt,K,w,gt),H.transparent===!0&&H.side===Fn&&H.forceSinglePass===!1?(H.side=En,H.needsUpdate=!0,y.renderBufferDirect(nt,W,K,H,w,gt),H.side=Ti,H.needsUpdate=!0,y.renderBufferDirect(nt,W,K,H,w,gt),H.side=Fn):y.renderBufferDirect(nt,W,K,H,w,gt),w.onAfterRender(y,W,nt,K,H,gt)}function Pr(w,W,nt){W.isScene!==!0&&(W=ln);let K=Bt.get(w),H=f.state.lights,gt=f.state.shadowsArray,Rt=H.state.version,Gt=Wt.getParameters(w,H.state,gt,W,nt),Dt=Wt.getProgramCacheKey(Gt),ae=K.programs;K.environment=w.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(w.isMeshStandardMaterial?J:E).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",_e),ae=new Map,K.programs=ae);let ue=ae.get(Dt);if(ue!==void 0){if(K.currentProgram===ue&&K.lightsStateVersion===Rt)return Wa(w,Gt),ue}else Gt.uniforms=Wt.getUniforms(w),w.onBeforeCompile(Gt,y),ue=Wt.acquireProgram(Gt,Dt),ae.set(Dt,ue),K.uniforms=Gt.uniforms;let Kt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Kt.clippingPlanes=vt.uniform),Wa(w,Gt),K.needsLights=Oo(w),K.lightsStateVersion=Rt,K.needsLights&&(Kt.ambientLightColor.value=H.state.ambient,Kt.lightProbe.value=H.state.probe,Kt.directionalLights.value=H.state.directional,Kt.directionalLightShadows.value=H.state.directionalShadow,Kt.spotLights.value=H.state.spot,Kt.spotLightShadows.value=H.state.spotShadow,Kt.rectAreaLights.value=H.state.rectArea,Kt.ltc_1.value=H.state.rectAreaLTC1,Kt.ltc_2.value=H.state.rectAreaLTC2,Kt.pointLights.value=H.state.point,Kt.pointLightShadows.value=H.state.pointShadow,Kt.hemisphereLights.value=H.state.hemi,Kt.directionalShadowMap.value=H.state.directionalShadowMap,Kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Kt.spotShadowMap.value=H.state.spotShadowMap,Kt.spotLightMatrix.value=H.state.spotLightMatrix,Kt.spotLightMap.value=H.state.spotLightMap,Kt.pointShadowMap.value=H.state.pointShadowMap,Kt.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=ue,K.uniformsList=null,ue}function Ir(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=bo.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Wa(w,W){let nt=Bt.get(w);nt.outputColorSpace=W.outputColorSpace,nt.batching=W.batching,nt.batchingColor=W.batchingColor,nt.instancing=W.instancing,nt.instancingColor=W.instancingColor,nt.instancingMorph=W.instancingMorph,nt.skinning=W.skinning,nt.morphTargets=W.morphTargets,nt.morphNormals=W.morphNormals,nt.morphColors=W.morphColors,nt.morphTargetsCount=W.morphTargetsCount,nt.numClippingPlanes=W.numClippingPlanes,nt.numIntersection=W.numClipIntersection,nt.vertexAlphas=W.vertexAlphas,nt.vertexTangents=W.vertexTangents,nt.toneMapping=W.toneMapping}function bh(w,W,nt,K,H){W.isScene!==!0&&(W=ln),L.resetTextureUnits();let gt=W.fog,Rt=K.isMeshStandardMaterial?W.environment:null,Gt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:dr,Dt=(K.isMeshStandardMaterial?J:E).get(K.envMap||Rt),ae=K.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ue=!!nt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Kt=!!nt.morphAttributes.position,Me=!!nt.morphAttributes.normal,ze=!!nt.morphAttributes.color,nn=ki;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(nn=y.toneMapping);let sn=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Le=sn!==void 0?sn.length:0,ee=Bt.get(K),_n=f.state.lights;if(St===!0&&($t===!0||w!==v)){let Mn=w===v&&K.id===S;vt.setState(K,w,Mn)}let Ne=!1;K.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==_n.state.version||ee.outputColorSpace!==Gt||H.isBatchedMesh&&ee.batching===!1||!H.isBatchedMesh&&ee.batching===!0||H.isBatchedMesh&&ee.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ee.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ee.instancing===!1||!H.isInstancedMesh&&ee.instancing===!0||H.isSkinnedMesh&&ee.skinning===!1||!H.isSkinnedMesh&&ee.skinning===!0||H.isInstancedMesh&&ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ee.instancingMorph===!1&&H.morphTexture!==null||ee.envMap!==Dt||K.fog===!0&&ee.fog!==gt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==vt.numPlanes||ee.numIntersection!==vt.numIntersection)||ee.vertexAlphas!==ae||ee.vertexTangents!==ue||ee.morphTargets!==Kt||ee.morphNormals!==Me||ee.morphColors!==ze||ee.toneMapping!==nn||ee.morphTargetsCount!==Le)&&(Ne=!0):(Ne=!0,ee.__version=K.version);let zn=ee.currentProgram;Ne===!0&&(zn=Pr(K,W,H));let ts=!1,ti=!1,es=!1,De=zn.getUniforms(),xn=ee.uniforms;if(It.useProgram(zn.program)&&(ts=!0,ti=!0,es=!0),K.id!==S&&(S=K.id,ti=!0),ts||v!==w){It.buffers.depth.getReversed()?(Pt.copy(w.projectionMatrix),Rp(Pt),Pp(Pt),De.setValue(O,"projectionMatrix",Pt)):De.setValue(O,"projectionMatrix",w.projectionMatrix),De.setValue(O,"viewMatrix",w.matrixWorldInverse);let Cn=De.map.cameraPosition;Cn!==void 0&&Cn.setValue(O,Be.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&De.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&De.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,ti=!0,es=!0)}if(H.isSkinnedMesh){De.setOptional(O,H,"bindMatrix"),De.setOptional(O,H,"bindMatrixInverse");let Mn=H.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),De.setValue(O,"boneTexture",Mn.boneTexture,L))}H.isBatchedMesh&&(De.setOptional(O,H,"batchingTexture"),De.setValue(O,"batchingTexture",H._matricesTexture,L),De.setOptional(O,H,"batchingIdTexture"),De.setValue(O,"batchingIdTexture",H._indirectTexture,L),De.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&De.setValue(O,"batchingColorTexture",H._colorsTexture,L));let ei=nt.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&se.update(H,nt,zn),(ti||ee.receiveShadow!==H.receiveShadow)&&(ee.receiveShadow=H.receiveShadow,De.setValue(O,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(xn.envMap.value=Dt,xn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&W.environment!==null&&(xn.envMapIntensity.value=W.environmentIntensity),ti&&(De.setValue(O,"toneMappingExposure",y.toneMappingExposure),ee.needsLights&&kn(xn,es),gt&&K.fog===!0&&Mt.refreshFogUniforms(xn,gt),Mt.refreshMaterialUniforms(xn,K,et,xt,f.state.transmissionRenderTarget[w.id]),bo.upload(O,Ir(ee),xn,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(bo.upload(O,Ir(ee),xn,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&De.setValue(O,"center",H.center),De.setValue(O,"modelViewMatrix",H.modelViewMatrix),De.setValue(O,"normalMatrix",H.normalMatrix),De.setValue(O,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Mn=K.uniformsGroups;for(let Cn=0,Lr=Mn.length;Cn<Lr;Cn++){let ns=Mn[Cn];V.update(ns,zn),V.bind(ns,zn)}}return zn}function kn(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Oo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,W,nt){let K=Bt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=W,Bt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:nt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){let nt=Bt.get(w);nt.__webglFramebuffer=W,nt.__useDefaultFramebuffer=W===void 0};let qa=O.createFramebuffer();this.setRenderTarget=function(w,W=0,nt=0){F=w,A=W,P=nt;let K=!0,H=null,gt=!1,Rt=!1;if(w){let Dt=Bt.get(w);if(Dt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(Dt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Dt.__hasExternalTextures)L.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Kt=w.depthTexture;if(Dt.__boundDepthTexture!==Kt){if(Kt!==null&&Bt.has(Kt)&&(w.width!==Kt.image.width||w.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}let ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Rt=!0);let ue=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ue[W])?H=ue[W][nt]:H=ue[W],gt=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?H=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(ue)?H=ue[nt]:H=ue,U.copy(w.viewport),k.copy(w.scissor),z=w.scissorTest}else U.copy(Qt).multiplyScalar(et).floor(),k.copy(Ee).multiplyScalar(et).floor(),z=Ge;if(nt!==0&&(H=qa),It.bindFramebuffer(O.FRAMEBUFFER,H)&&K&&It.drawBuffers(w,H),It.viewport(U),It.scissor(k),It.setScissorTest(z),gt){let Dt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Dt.__webglTexture,nt)}else if(Rt){let Dt=Bt.get(w.texture),ae=W;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,nt,ae)}else if(w!==null&&nt!==0){let Dt=Bt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,nt)}S=-1},this.readRenderTargetPixels=function(w,W,nt,K,H,gt,Rt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Gt=Gt[Rt]),Gt){It.bindFramebuffer(O.FRAMEBUFFER,Gt);try{let Dt=w.texture,ae=Dt.format,ue=Dt.type;if(!bt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-K&&nt>=0&&nt<=w.height-H&&O.readPixels(W,nt,K,H,he.convert(ae),he.convert(ue),gt)}finally{let Dt=F!==null?Bt.get(F).__webglFramebuffer:null;It.bindFramebuffer(O.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,W,nt,K,H,gt,Rt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Gt=Gt[Rt]),Gt)if(W>=0&&W<=w.width-K&&nt>=0&&nt<=w.height-H){It.bindFramebuffer(O.FRAMEBUFFER,Gt);let Dt=w.texture,ae=Dt.format,ue=Dt.type;if(!bt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),O.readPixels(W,nt,K,H,he.convert(ae),he.convert(ue),0);let Me=F!==null?Bt.get(F).__webglFramebuffer:null;It.bindFramebuffer(O.FRAMEBUFFER,Me);let ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Cp(O,ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Kt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.deleteBuffer(Kt),O.deleteSync(ze),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,nt=0){let K=Math.pow(2,-nt),H=Math.floor(w.image.width*K),gt=Math.floor(w.image.height*K),Rt=W!==null?W.x:0,Gt=W!==null?W.y:0;L.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,Rt,Gt,H,gt),It.unbindTexture()};let Vi=O.createFramebuffer(),Xa=O.createFramebuffer();this.copyTextureToTexture=function(w,W,nt=null,K=null,H=0,gt=null){gt===null&&(H!==0?(Ca("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=H,H=0):gt=0);let Rt,Gt,Dt,ae,ue,Kt,Me,ze,nn,sn=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Gt=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,ae=nt.min.x,ue=nt.min.y,Kt=nt.isBox3?nt.min.z:0;else{let ei=Math.pow(2,-H);Rt=Math.floor(sn.width*ei),Gt=Math.floor(sn.height*ei),w.isDataArrayTexture?Dt=sn.depth:w.isData3DTexture?Dt=Math.floor(sn.depth*ei):Dt=1,ae=0,ue=0,Kt=0}K!==null?(Me=K.x,ze=K.y,nn=K.z):(Me=0,ze=0,nn=0);let Le=he.convert(W.format),ee=he.convert(W.type),_n;W.isData3DTexture?(L.setTexture3D(W,0),_n=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),_n=O.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),_n=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let Ne=O.getParameter(O.UNPACK_ROW_LENGTH),zn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ts=O.getParameter(O.UNPACK_SKIP_PIXELS),ti=O.getParameter(O.UNPACK_SKIP_ROWS),es=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,sn.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,sn.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ae),O.pixelStorei(O.UNPACK_SKIP_ROWS,ue),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);let De=w.isDataArrayTexture||w.isData3DTexture,xn=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){let ei=Bt.get(w),Mn=Bt.get(W),Cn=Bt.get(ei.__renderTarget),Lr=Bt.get(Mn.__renderTarget);It.bindFramebuffer(O.READ_FRAMEBUFFER,Cn.__webglFramebuffer),It.bindFramebuffer(O.DRAW_FRAMEBUFFER,Lr.__webglFramebuffer);for(let ns=0;ns<Dt;ns++)De&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,H,Kt+ns),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(W).__webglTexture,gt,nn+ns)),O.blitFramebuffer(ae,ue,Rt,Gt,Me,ze,Rt,Gt,O.DEPTH_BUFFER_BIT,O.NEAREST);It.bindFramebuffer(O.READ_FRAMEBUFFER,null),It.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Bt.has(w)){let ei=Bt.get(w),Mn=Bt.get(W);It.bindFramebuffer(O.READ_FRAMEBUFFER,Vi),It.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xa);for(let Cn=0;Cn<Dt;Cn++)De?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ei.__webglTexture,H,Kt+Cn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ei.__webglTexture,H),xn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,gt,nn+Cn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,gt),H!==0?O.blitFramebuffer(ae,ue,Rt,Gt,Me,ze,Rt,Gt,O.COLOR_BUFFER_BIT,O.NEAREST):xn?O.copyTexSubImage3D(_n,gt,Me,ze,nn+Cn,ae,ue,Rt,Gt):O.copyTexSubImage2D(_n,gt,Me,ze,ae,ue,Rt,Gt);It.bindFramebuffer(O.READ_FRAMEBUFFER,null),It.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xn?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(_n,gt,Me,ze,nn,Rt,Gt,Dt,Le,ee,sn.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(_n,gt,Me,ze,nn,Rt,Gt,Dt,Le,sn.data):O.texSubImage3D(_n,gt,Me,ze,nn,Rt,Gt,Dt,Le,ee,sn):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,Me,ze,Rt,Gt,Le,ee,sn.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,Me,ze,sn.width,sn.height,Le,sn.data):O.texSubImage2D(O.TEXTURE_2D,gt,Me,ze,Rt,Gt,Le,ee,sn);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ne),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ts),O.pixelStorei(O.UNPACK_SKIP_ROWS,ti),O.pixelStorei(O.UNPACK_SKIP_IMAGES,es),gt===0&&W.generateMipmaps&&O.generateMipmap(_n),It.unbindTexture()},this.copyTextureToTexture3D=function(w,W,nt=null,K=null,H=0){return Ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,W,nt,K,H)},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){A=0,P=0,F=null,It.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var lm={type:"change"},ad={type:"start"},hm={type:"end"},Jc=new Fi,cm=new Jn,Jv=Math.cos(70*Aa.DEG2RAD),An=new D,ui=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},od=1e-6,jc=class extends xa{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ai,this._lastTargetPosition=new D,this._quat=new Ai().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fo,this._sphericalDelta=new fo,this._scale=1,this._panOffset=new D,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new D,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Kv.bind(this),this._onPointerDown=jv.bind(this),this._onPointerUp=Qv.bind(this),this._onContextMenu=ob.bind(this),this._onMouseWheel=nb.bind(this),this._onKeyDown=ib.bind(this),this._onTouchStart=sb.bind(this),this._onTouchMove=rb.bind(this),this._onMouseDown=tb.bind(this),this._onMouseMove=eb.bind(this),this._interceptControlDown=ab.bind(this),this._interceptControlUp=lb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lm),this.update(),this.state=Ze.NONE}update(t=null){let e=this.object.position;An.copy(e).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ui:n>Math.PI&&(n-=ui),s<-Math.PI?s+=ui:s>Math.PI&&(s-=ui),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),e.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=An.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Jc.origin.copy(this.object.position),Jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jc.direction))<Jv?this.object.lookAt(this.target):(cm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jc.intersectPlane(cm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>od||8*(1-this._lastQuaternion.dot(this.object.quaternion))>od||this._lastTargetPosition.distanceToSquared(this.target)>od?(this.dispatchEvent(lm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ui/60*this.autoRotateSpeed*t:ui/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){An.setFromMatrixColumn(e,0),An.multiplyScalar(-t),this._panOffset.add(An)}_panUp(t,e){this.screenSpacePanning===!0?An.setFromMatrixColumn(e,1):(An.setFromMatrixColumn(e,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(t),this._panOffset.add(An)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;An.copy(s).sub(this.target);let r=An.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function jv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Kv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hm),this.state=Ze.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case Hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case Hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(ad)}function eb(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(ad),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hm))}function ib(i){this.enabled!==!1&&this._handleKeyDown(i)}function sb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(ad)}function rb(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function ob(i){this.enabled!==!1&&i.preventDefault()}function ab(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kc=class extends fr{constructor(){super();let t=new Fs;t.deleteAttribute("uv");let e=new Os({side:En}),n=new Os,s=new fa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ce(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ce(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ce(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ce(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ce(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Ce(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Ce(t,Eo(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new Ce(t,Eo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Ce(t,Eo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ce(t,Eo(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Ce(t,Eo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Ce(t,Eo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Eo(i){let t=new ms;return t.color.setScalar(i),t}var um=Math.pow(2,-24),Qc=Symbol("SKIP_GENERATION");function cb(i){return i.index?i.index.count:i.attributes.position.count}function Ki(i){return cb(i)/3}function hb(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function dm(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=hb(e,n);i.setIndex(new Ke(s,1));for(let r=0;r<e;r++)s[r]=r}}function ld(i,t){let e=Ki(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function cd(i,t){if(!i.groups||!i.groups.length)return ld(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let l of i.groups){let c=l.start/3,h=(l.start+l.count)/3;n.add(Math.max(r,c)),n.add(Math.min(o,h))}let a=Array.from(n.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],h=a[l+1];e.push({offset:Math.floor(c),count:Math.floor(h-c)})}return e}function fm(i,t){let e=Ki(i),n=cd(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function th(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,d=1/0,u=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let f=t*6,b=(t+e)*6;f<b;f+=6){let M=i[f+0],y=i[f+1],C=M-y,A=M+y;C<r&&(r=C),A>l&&(l=A),M<d&&(d=M),M>g&&(g=M);let P=i[f+2],F=i[f+3],S=P-F,v=P+F;S<o&&(o=S),v>c&&(c=v),P<u&&(u=P),P>x&&(x=P);let U=i[f+4],k=i[f+5],z=U-k,$=U+k;z<a&&(a=z),$>h&&(h=$),U<p&&(p=U),U>m&&(m=U)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,s[0]=d,s[1]=u,s[2]=p,s[3]=g,s[4]=x,s[5]=m}function pm(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Ki(i),a=s.normalized,l;t===null?(l=new Float32Array(o*6),e=0,n=o):(l=t,e=e||0,n=n||o);let c=s.array,h=s.offset||0,d=3;s.isInterleavedBufferAttribute&&(d=s.data.stride);let u=["getX","getY","getZ"];for(let p=e;p<e+n;p++){let g=p*3,x=p*6,m=g+0,f=g+1,b=g+2;r&&(m=r[m],f=r[f],b=r[b]),a||(m=m*d+h,f=f*d+h,b=b*d+h);for(let M=0;M<3;M++){let y,C,A;a?(y=s[u[M]](m),C=s[u[M]](f),A=s[u[M]](b)):(y=c[m+M],C=c[f+M],A=c[b+M]);let P=y;C<P&&(P=C),A<P&&(P=A);let F=y;C>F&&(F=C),A>F&&(F=A);let S=(F-P)/2,v=M*2;l[x+v+0]=P+S,l[x+v+1]=S+(Math.abs(P)+S)*um}}return l}function Qe(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function hd(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function ud(i,t){t.set(i)}function dd(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Ia(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function To(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var ys=32,db=(i,t)=>i.candidate-t.candidate,Ws=new Array(ys).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),eh=new Float32Array(6);function _m(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=hd(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=hd(i),o!==-1&&(a=fb(e,n,s,o));else if(r===2){let l=To(i),c=1.25*s,h=n*6,d=(n+s)*6;for(let u=0;u<3;u++){let p=t[u],m=(t[u+3]-p)/ys;if(s<ys/4){let f=[...Ws];f.length=s;let b=0;for(let y=h;y<d;y+=6,b++){let C=f[b];C.candidate=e[y+2*u],C.count=0;let{bounds:A,leftCacheBounds:P,rightCacheBounds:F}=C;for(let S=0;S<3;S++)F[S]=1/0,F[S+3]=-1/0,P[S]=1/0,P[S+3]=-1/0,A[S]=1/0,A[S+3]=-1/0;Ia(y,e,A)}f.sort(db);let M=s;for(let y=0;y<M;y++){let C=f[y];for(;y+1<M&&f[y+1].candidate===C.candidate;)f.splice(y+1,1),M--}for(let y=h;y<d;y+=6){let C=e[y+2*u];for(let A=0;A<M;A++){let P=f[A];C>=P.candidate?Ia(y,e,P.rightCacheBounds):(Ia(y,e,P.leftCacheBounds),P.count++)}}for(let y=0;y<M;y++){let C=f[y],A=C.count,P=s-C.count,F=C.leftCacheBounds,S=C.rightCacheBounds,v=0;A!==0&&(v=To(F)/l);let U=0;P!==0&&(U=To(S)/l);let k=1+1.25*(v*A+U*P);k<c&&(o=u,c=k,a=C.candidate)}}else{for(let M=0;M<ys;M++){let y=Ws[M];y.count=0,y.candidate=p+m+M*m;let C=y.bounds;for(let A=0;A<3;A++)C[A]=1/0,C[A+3]=-1/0}for(let M=h;M<d;M+=6){let A=~~((e[M+2*u]-p)/m);A>=ys&&(A=ys-1);let P=Ws[A];P.count++,Ia(M,e,P.bounds)}let f=Ws[ys-1];ud(f.bounds,f.rightCacheBounds);for(let M=ys-2;M>=0;M--){let y=Ws[M],C=Ws[M+1];dd(y.bounds,C.rightCacheBounds,y.rightCacheBounds)}let b=0;for(let M=0;M<ys-1;M++){let y=Ws[M],C=y.count,A=y.bounds,F=Ws[M+1].rightCacheBounds;C!==0&&(b===0?ud(A,eh):dd(A,eh,eh)),b+=C;let S=0,v=0;b!==0&&(S=To(eh)/l);let U=s-b;U!==0&&(v=To(F)/l);let k=1+1.25*(S*b+v*U);k<c&&(o=u,c=k,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function fb(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var wo=class{constructor(){this.boundingData=new Float32Array(6)}};function xm(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&e[o*6+c]<l;)o++;for(;o<=a&&e[a*6+c]>=l;)a--;if(o<a){for(let h=0;h<3;h++){let d=t[o*3+h];t[o*3+h]=t[a*3+h],t[a*3+h]=d}for(let h=0;h<6;h++){let d=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=d}o++,a--}else return o}}function ym(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2;for(;;){for(;o<=a&&e[o*6+c]<l;)o++;for(;o<=a&&e[a*6+c]>=l;)a--;if(o<a){let h=i[o];i[o]=i[a],i[a]=h;for(let d=0;d<6;d++){let u=e[o*6+d];e[o*6+d]=e[a*6+d],e[a*6+d]=u}o++,a--}else return o}}function hn(i,t){return t[i+15]===65535}function gn(i,t){return t[i+6]}function bn(i,t){return t[i+14]}function Bn(i){return i+8}function On(i,t){return t[i+6]}function nh(i,t){return t[i+7]}var vm,La,ih,bm,pb=Math.pow(2,32);function sh(i){return"count"in i?1:1+sh(i.left)+sh(i.right)}function Mm(i,t,e){return vm=new Float32Array(e),La=new Uint32Array(e),ih=new Uint16Array(e),bm=new Uint8Array(e),fd(i,t)}function fd(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)vm[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;bm.set(new Uint8Array(o),i);for(let a=i,l=i+o.byteLength;a<l;a+=32){let c=a/2;hn(c,ih)||(La[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return La[e+6]=o,ih[n+14]=a,ih[n+15]=65535,i+32}else{let o=t.left,a=t.right,l=t.splitAxis,c;if(c=fd(i+32,o),c/4>pb)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return La[e+6]=c/4,c=fd(c,a),La[e+7]=l,c}}function mb(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function gb(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:h}=s,d=i._indirectBuffer,u=i.geometry,p=u.index?u.index.array:null,g=h?ym:xm,x=Ki(u),m=new Float32Array(6),f=!1,b=new wo;return th(t,e,n,b.boundingData,m),y(b,e,n,m),b;function M(C){c&&c(C/x)}function y(C,A,P,F=null,S=0){if(!f&&S>=r&&(f=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(u))),P<=a||S>=r)return M(A+P),C.offset=A,C.count=P,C;let v=_m(C.boundingData,F,t,A,P,l);if(v.axis===-1)return M(A+P),C.offset=A,C.count=P,C;let U=g(d,p,t,A,P,v);if(U===A||U===A+P)M(A+P),C.offset=A,C.count=P;else{C.splitAxis=v.axis;let k=new wo,z=A,$=U-A;C.left=k,th(t,z,$,k.boundingData,m),y(k,z,$,m,S+1);let st=new wo,tt=U,xt=P-$;C.right=st,th(t,tt,xt,st.boundingData,m),y(st,tt,xt,m,S+1)}return C}}function Sm(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=mb(e,t.useSharedArrayBuffer),fm(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||dm(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=pm(e),r=t.indirect?ld(e,t.range):cd(e,t.range);i._roots=r.map(o=>{let a=gb(i,s,o.offset,o.count,t),l=sh(a),c=new n(32*l);return Mm(0,a,c),c})}var di=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};di.prototype.setFromBox=(function(){let i=new D;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);let d=e.dot(i);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var PT=(function(){let i=new di;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,l=n.satAxes,c=n.satBounds;for(let h=0;h<3;h++){let d=o[h],u=r[h];if(i.setFromPoints(u,a),d.isSeparated(i))return!1}for(let h=0;h<3;h++){let d=c[h],u=l[h];if(i.setFromPoints(u,s),d.isSeparated(i))return!1}}})();var _b=(function(){let i=new D,t=new D,e=new D;return function(s,r,o){let a=s.start,l=i,c=r.start,h=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let d=e.dot(h),u=h.dot(l),p=h.dot(h),g=e.dot(l),m=l.dot(l)*p-u*u,f,b;m!==0?f=(d*u-g*p)/m:f=0,b=(d+f*u)/p,o.x=f,o.y=b}})(),Ua=(function(){let i=new te,t=new D,e=new D;return function(s,r,o,a){_b(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let d;c<0?d=r.start:d=r.end;let u=t,p=e;if(s.closestPointToPoint(d,!0,t),r.closestPointToPoint(h,!0,e),u.distanceToSquared(d)<=p.distanceToSquared(h)){o.copy(u),a.copy(d);return}else{o.copy(h),a.copy(p);return}}}})(),Em=(function(){let i=new D,t=new D,e=new Jn,n=new si;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:d}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=d,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=h,n.end=d,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){let f=x.projectPoint(l,t);if(o.containsPoint(f))return!0}return!1}})();var xb=1e-15;function pd(i){return Math.abs(i)<xb}var Gn=class extends jn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new di),this.points=[this.a,this.b,this.c],this.sphere=new Kn,this.plane=new Jn,this.needsUpdate=!0}intersectsSphere(t){return Em(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,s);let d=r[2],u=o[2];d.subVectors(e,n),u.setFromPoints(d,s);let p=r[3],g=o[3];p.subVectors(n,t),g.setFromPoints(p,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Gn.prototype.closestPointToSegment=(function(){let i=new D,t=new D,e=new si;return function(s,r=null,o=null){let{start:a,end:l}=s,c=this.points,h,d=1/0;for(let u=0;u<3;u++){let p=(u+1)%3;e.start.copy(c[u]),e.end.copy(c[p]),Ua(e,s,i,t),h=i.distanceToSquared(t),h<d&&(d=h,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<d&&(d=h,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<d&&(d=h,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(d)}})();Gn.prototype.intersectsTriangle=(function(){let i=new Gn,t=new Array(3),e=new Array(3),n=new di,s=new di,r=new D,o=new D,a=new D,l=new D,c=new D,h=new si,d=new si,u=new si,p=new D;function g(x,m,f){let b=x.points,M=0,y=-1;for(let C=0;C<3;C++){let{start:A,end:P}=h;A.copy(b[C]),P.copy(b[(C+1)%3]),h.delta(o);let F=pd(m.distanceToPoint(A));if(pd(m.normal.dot(o))&&F){f.copy(h),M=2;break}let S=m.intersectLine(h,p);if(!S&&F&&p.copy(A),(S||F)&&!pd(p.distanceTo(P))){if(M<=1)(M===1?f.start:f.end).copy(p),F&&(y=M);else if(M>=2){(y===1?f.start:f.end).copy(p),M=2;break}if(M++,M===2&&y===-1)break}}return M}return function(m,f=null,b=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let M=this.plane,y=m.plane;if(Math.abs(M.normal.dot(y.normal))>1-1e-10){let C=this.satBounds,A=this.satAxes;e[0]=m.a,e[1]=m.b,e[2]=m.c;for(let S=0;S<4;S++){let v=C[S],U=A[S];if(n.setFromPoints(U,e),v.isSeparated(n))return!1}let P=m.satBounds,F=m.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let S=0;S<4;S++){let v=P[S],U=F[S];if(n.setFromPoints(U,t),v.isSeparated(n))return!1}for(let S=0;S<4;S++){let v=A[S];for(let U=0;U<4;U++){let k=F[U];if(r.crossVectors(v,k),n.setFromPoints(r,t),s.setFromPoints(r,e),n.isSeparated(s))return!1}}return f&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),f.start.set(0,0,0),f.end.set(0,0,0)),!0}else{let C=g(this,y,d);if(C===1&&m.containsPoint(d.end))return f&&(f.start.copy(d.end),f.end.copy(d.end)),!0;if(C!==2)return!1;let A=g(m,M,u);if(A===1&&this.containsPoint(u.end))return f&&(f.start.copy(u.end),f.end.copy(u.end)),!0;if(A!==2)return!1;if(d.delta(a),u.delta(l),a.dot(l)<0){let z=u.start;u.start=u.end,u.end=z}let P=d.start.dot(a),F=d.end.dot(a),S=u.start.dot(a),v=u.end.dot(a),U=F<S,k=P<v;return P!==v&&S!==F&&U===k?!1:(f&&(c.subVectors(d.start,u.start),c.dot(a)>0?f.start.copy(d.start):f.start.copy(u.start),c.subVectors(d.end,u.end),c.dot(a)<0?f.end.copy(d.end):f.end.copy(u.end)),!0)}}})();Gn.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Gn.prototype.distanceToTriangle=(function(){let i=new D,t=new D,e=["a","b","c"],n=new si,s=new si;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let d=0;d<3;d++){let u,p=e[d],g=o[p];this.closestPointToPoint(g,i),u=g.distanceToSquared(i),u<h&&(h=u,a&&a.copy(i),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,i),u=x.distanceToSquared(i),u<h&&(h=u,a&&a.copy(x),l&&l.copy(i))}for(let d=0;d<3;d++){let u=e[d],p=e[(d+1)%3];n.set(this[u],this[p]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];s.set(o[x],o[m]),Ua(n,s,i,t);let f=i.distanceToSquared(t);f<h&&(h=f,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();var dn=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new ve,this.invMatrix=new ve,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new di),this.alignedSatBounds=new Array(3).fill().map(()=>new di),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};dn.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){let u=1*c|2*h|4*d,p=s[u];p.x=c?n.x:e.x,p.y=h?n.y:e.y,p.z=d?n.z:e.z,p.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],d=r[c],u=1<<c,p=s[u];h.subVectors(a,p),d.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();dn.prototype.intersectsBox=(function(){let i=new di;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();dn.prototype.intersectsTriangle=(function(){let i=new Gn,t=new Array(3),e=new di,n=new di,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){let p=a[u],g=l[u];if(e.setFromPoints(g,t),p.isSeparated(e))return!1}let c=o.satBounds,h=o.satAxes,d=this.points;for(let u=0;u<3;u++){let p=c[u],g=h[u];if(e.setFromPoints(g,d),p.isSeparated(e))return!1}for(let u=0;u<3;u++){let p=l[u];for(let g=0;g<4;g++){let x=h[g];if(s.crossVectors(p,x),e.setFromPoints(s,t),n.setFromPoints(s,d),e.isSeparated(n))return!1}}return!0}})();dn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();dn.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();dn.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new si),e=new Array(12).fill().map(()=>new si),n=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let h=a*a,d=o.min,u=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let f=p[m];s.copy(f).clamp(d,u);let b=f.distanceToSquared(s);if(b<g&&(g=b,l&&l.copy(f),c&&c.copy(s),b<h))return Math.sqrt(b)}let x=0;for(let m=0;m<3;m++)for(let f=0;f<=1;f++)for(let b=0;b<=1;b++){let M=(m+1)%3,y=(m+2)%3,C=f<<M|b<<y,A=1<<m|f<<M|b<<y,P=p[C],F=p[A];t[x].set(P,F);let v=i[m],U=i[M],k=i[y],z=e[x],$=z.start,st=z.end;$[v]=d[v],$[U]=f?d[U]:u[U],$[k]=b?d[k]:u[U],st[v]=u[v],st[U]=f?d[U]:u[U],st[k]=b?d[k]:u[U],x++}for(let m=0;m<=1;m++)for(let f=0;f<=1;f++)for(let b=0;b<=1;b++){s.x=m?u.x:d.x,s.y=f?u.y:d.y,s.z=b?u.z:d.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<g&&(g=M,l&&l.copy(n),c&&c.copy(s),M<h))return Math.sqrt(M)}for(let m=0;m<12;m++){let f=t[m];for(let b=0;b<12;b++){let M=e[b];Ua(f,M,n,s);let y=n.distanceToSquared(s);if(y<g&&(g=y,l&&l.copy(n),c&&c.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(g)}})();var qs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var md=class extends qs{constructor(){super(()=>new Gn)}},ri=new md;var gd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Ve=new gd;var Xs,Co,Ao=[],oh=new qs(()=>new Ae);function Tm(i,t,e,n,s,r){Xs=oh.getPrimitive(),Co=oh.getPrimitive(),Ao.push(Xs,Co),Ve.setBuffer(i._roots[t]);let o=_d(0,i.geometry,e,n,s,r);Ve.clearBuffer(),oh.releasePrimitive(Xs),oh.releasePrimitive(Co),Ao.pop(),Ao.pop();let a=Ao.length;return a>0&&(Co=Ao[a-1],Xs=Ao[a-2]),o}function _d(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Ve,h=i*2;if(hn(h,l)){let u=gn(i,c),p=bn(h,l);return Qe(i,a,Xs),n(u,p,!1,o,r+i,Xs)}else{let v=function(k){let{uint16Array:z,uint32Array:$}=Ve,st=k*2;for(;!hn(st,z);)k=Bn(k),st=k*2;return gn(k,$)},U=function(k){let{uint16Array:z,uint32Array:$}=Ve,st=k*2;for(;!hn(st,z);)k=On(k,$),st=k*2;return gn(k,$)+bn(st,z)},u=Bn(i),p=On(i,c),g=u,x=p,m,f,b,M;if(s&&(b=Xs,M=Co,Qe(g,a,b),Qe(x,a,M),m=s(b),f=s(M),f<m)){g=p,x=u;let k=m;m=f,f=k,b=M}b||(b=Xs,Qe(g,a,b));let y=hn(g*2,l),C=e(b,y,m,o+1,r+g),A;if(C===2){let k=v(g),$=U(g)-k;A=n(k,$,!0,o+1,r+g,b)}else A=C&&_d(g,t,e,n,s,r,o+1);if(A)return!0;M=Co,Qe(x,a,M);let P=hn(x*2,l),F=e(M,P,f,o+1,r+x),S;if(F===2){let k=v(x),$=U(x)-k;S=n(k,$,!0,o+1,r+x,M)}else S=F&&_d(x,t,e,n,s,r,o+1);return!!S}}var Na=new D,yd=new D;function wm(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(Na.copy(t).clamp(h.min,h.max),Na.distanceToSquared(t)),intersectsBounds:(h,d,u)=>u<a&&u<o,intersectsTriangle:(h,d)=>{h.closestPointToPoint(t,Na);let u=t.distanceToSquared(Na);return u<a&&(yd.copy(Na),a=u,l=d),u<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(yd):e.point=yd.clone(),e.distance=c,e.faceIndex=l,e}var vb=parseInt("175")>=169,Ar=new D,Cr=new D,Rr=new D,ah=new te,lh=new te,ch=new te,Am=new D,Cm=new D,Rm=new D,Fa=new D;function bb(i,t,e,n,s,r,o,a){let l;if(r===En?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==Fn,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Mb(i,t,e,n,s,r,o,a,l,c,h){Ar.fromBufferAttribute(t,r),Cr.fromBufferAttribute(t,o),Rr.fromBufferAttribute(t,a);let d=bb(i,Ar,Cr,Rr,Fa,l,c,h);if(d){let u=new D;jn.getBarycoord(Fa,Ar,Cr,Rr,u),n&&(ah.fromBufferAttribute(n,r),lh.fromBufferAttribute(n,o),ch.fromBufferAttribute(n,a),d.uv=jn.getInterpolation(Fa,Ar,Cr,Rr,ah,lh,ch,new te)),s&&(ah.fromBufferAttribute(s,r),lh.fromBufferAttribute(s,o),ch.fromBufferAttribute(s,a),d.uv1=jn.getInterpolation(Fa,Ar,Cr,Rr,ah,lh,ch,new te)),e&&(Am.fromBufferAttribute(e,r),Cm.fromBufferAttribute(e,o),Rm.fromBufferAttribute(e,a),d.normal=jn.getInterpolation(Fa,Ar,Cr,Rr,Am,Cm,Rm,new D),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:r,b:o,c:a,normal:new D,materialIndex:0};jn.getNormal(Ar,Cr,Rr,p.normal),d.face=p,d.faceIndex=r,vb&&(d.barycoord=u)}return d}function Ro(i,t,e,n,s,r,o){let a=n*3,l=a+0,c=a+1,h=a+2,d=i.index;i.index&&(l=d.getX(l),c=d.getX(c),h=d.getX(h));let{position:u,normal:p,uv:g,uv1:x}=i.attributes,m=Mb(e,u,p,g,x,l,c,h,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function tn(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Pm(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,d=n+s;h<d;h++)Ro(l,t,e,h,r,o,a)}function Im(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,h=null;for(let d=n,u=n+s;d<u;d++){let p;p=Ro(a,t,e,d,null,r,o),p&&p.distance<c&&(h=p,c=p.distance)}return h}function Lm(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let u;if(u=h,tn(o,u*3,l,c),o.needsUpdate=!0,n(o,u,s,r))return!0}return!1}function Dm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,h=i._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(u,p,g=!1){let x=u*2;if(a[x+15]===65535){let f=o[u+6],b=a[x+14],M=1/0,y=1/0,C=1/0,A=-1/0,P=-1/0,F=-1/0;for(let S=3*f,v=3*(f+b);S<v;S++){let U=n[S],k=s.getX(U),z=s.getY(U),$=s.getZ(U);k<M&&(M=k),k>A&&(A=k),z<y&&(y=z),z>P&&(P=z),$<C&&(C=$),$>F&&(F=$)}return l[u+0]!==M||l[u+1]!==y||l[u+2]!==C||l[u+3]!==A||l[u+4]!==P||l[u+5]!==F?(l[u+0]=M,l[u+1]=y,l[u+2]=C,l[u+3]=A,l[u+4]=P,l[u+5]=F,!0):!1}else{let f=u+8,b=o[u+6],M=f+p,y=b+p,C=g,A=!1,P=!1;t?C||(A=t.has(M),P=t.has(y),C=!A&&!P):(A=!0,P=!0);let F=C||A,S=C||P,v=!1;F&&(v=d(f,p,C));let U=!1;S&&(U=d(b,p,C));let k=v||U;if(k)for(let z=0;z<3;z++){let $=f+z,st=b+z,tt=l[$],xt=l[$+3],et=l[st],At=l[st+3];l[u+z]=tt<et?tt:et,l[u+z+3]=xt>At?xt:At}return k}}}function Ci(i,t,e,n,s){let r,o,a,l,c,h,d=1/e.direction.x,u=1/e.direction.y,p=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,f=t[i],b=t[i+3],M=t[i+1],y=t[i+3+1],C=t[i+2],A=t[i+3+2];return d>=0?(r=(f-g)*d,o=(b-g)*d):(r=(b-g)*d,o=(f-g)*d),u>=0?(a=(M-x)*u,l=(y-x)*u):(a=(y-x)*u,l=(M-x)*u),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(C-m)*p,h=(A-m)*p):(c=(A-m)*p,h=(C-m)*p),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=n)}function Um(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,d=n+s;h<d;h++){let u=c?c[h]:h;Ro(l,t,e,u,r,o,a)}}function Nm(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,h=null;for(let d=n,u=n+s;d<u;d++){let p;p=Ro(a,t,e,l?l[d]:d,null,r,o),p&&p.distance<c&&(h=p,c=p.distance)}return h}function Fm(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let u;if(u=e.resolveTriangleIndex(h),tn(o,u*3,l,c),o.needsUpdate=!0,n(o,u,s,r))return!0}return!1}function Bm(i,t,e,n,s,r,o){Ve.setBuffer(i._roots[t]),vd(0,i,e,n,s,r,o),Ve.clearBuffer()}function vd(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Ve,h=i*2;if(hn(h,l)){let u=gn(i,c),p=bn(h,l);Pm(t,e,n,u,p,s,r,o)}else{let u=Bn(i);Ci(u,a,n,r,o)&&vd(u,t,e,n,s,r,o);let p=On(i,c);Ci(p,a,n,r,o)&&vd(p,t,e,n,s,r,o)}}var Sb=["x","y","z"];function Om(i,t,e,n,s,r){Ve.setBuffer(i._roots[t]);let o=bd(0,i,e,n,s,r);return Ve.clearBuffer(),o}function bd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Ve,c=i*2;if(hn(c,a)){let d=gn(i,l),u=bn(c,a);return Im(t,e,n,d,u,s,r)}else{let d=nh(i,l),u=Sb[d],g=n.direction[u]>=0,x,m;g?(x=Bn(i),m=On(i,l)):(x=On(i,l),m=Bn(i));let b=Ci(x,o,n,s,r)?bd(x,t,e,n,s,r):null;if(b){let C=b.point[u];if(g?C<=o[m+d]:C>=o[m+d+3])return b}let y=Ci(m,o,n,s,r)?bd(m,t,e,n,s,r):null;return b&&y?b.distance<=y.distance?b:y:b||y||null}}var hh=new Ae,Po=new Gn,Io=new Gn,Ba=new ve,km=new dn,uh=new dn;function zm(i,t,e,n){Ve.setBuffer(i._roots[t]);let s=Md(0,i,e,n);return Ve.clearBuffer(),s}function Md(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Ve,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),km.set(e.boundingBox.min,e.boundingBox.max,n),s=km),hn(l,o)){let h=t.geometry,d=h.index,u=h.attributes.position,p=e.index,g=e.attributes.position,x=gn(i,a),m=bn(l,o);if(Ba.copy(n).invert(),e.boundsTree)return Qe(i,r,uh),uh.matrix.copy(Ba),uh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:b=>uh.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let M=x*3,y=(m+x)*3;M<y;M+=3)if(tn(Io,M,d,u),Io.needsUpdate=!0,b.intersectsTriangle(Io))return!0;return!1}});for(let f=x*3,b=(m+x)*3;f<b;f+=3){tn(Po,f,d,u),Po.a.applyMatrix4(Ba),Po.b.applyMatrix4(Ba),Po.c.applyMatrix4(Ba),Po.needsUpdate=!0;for(let M=0,y=p.count;M<y;M+=3)if(tn(Io,M,p,g),Io.needsUpdate=!0,Po.intersectsTriangle(Io))return!0}}else{let h=i+8,d=a[i+6];return Qe(h,r,hh),!!(s.intersectsBox(hh)&&Md(h,t,e,n,s)||(Qe(d,r,hh),s.intersectsBox(hh)&&Md(d,t,e,n,s)))}}var dh=new ve,Sd=new dn,Oa=new dn,Eb=new D,Tb=new D,wb=new D,Ab=new D;function Hm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Sd.set(t.boundingBox.min,t.boundingBox.max,e),Sd.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,d=t.index,u=ri.getPrimitive(),p=ri.getPrimitive(),g=Eb,x=Tb,m=null,f=null;s&&(m=wb,f=Ab);let b=1/0,M=null,y=null;return dh.copy(e).invert(),Oa.matrix.copy(dh),i.shapecast({boundsTraverseOrder:C=>Sd.distanceToBox(C),intersectsBounds:(C,A,P)=>P<b&&P<o?(A&&(Oa.min.copy(C.min),Oa.max.copy(C.max),Oa.needsUpdate=!0),!0):!1,intersectsRange:(C,A)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:F=>Oa.distanceToBox(F),intersectsBounds:(F,S,v)=>v<b&&v<o,intersectsRange:(F,S)=>{for(let v=F,U=F+S;v<U;v++){tn(p,3*v,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let k=C,z=C+A;k<z;k++){tn(u,3*k,c,l),u.needsUpdate=!0;let $=u.distanceToTriangle(p,g,m);if($<b&&(x.copy(g),f&&f.copy(m),b=$,M=k,y=v),$<r)return!0}}}});{let P=Ki(t);for(let F=0,S=P;F<S;F++){tn(p,3*F,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let v=C,U=C+A;v<U;v++){tn(u,3*v,c,l),u.needsUpdate=!0;let k=u.distanceToTriangle(p,g,m);if(k<b&&(x.copy(g),f&&f.copy(m),b=k,M=v,y=F),k<r)return!0}}}}}),ri.releasePrimitive(u),ri.releasePrimitive(p),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=M,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(dh),x.applyMatrix4(dh),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function Vm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,h=i._roots;for(let u=0,p=h.length;u<p;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),d(0,c),c+=r.byteLength;function d(u,p,g=!1){let x=u*2;if(a[x+15]===65535){let f=o[u+6],b=a[x+14],M=1/0,y=1/0,C=1/0,A=-1/0,P=-1/0,F=-1/0;for(let S=f,v=f+b;S<v;S++){let U=3*i.resolveTriangleIndex(S);for(let k=0;k<3;k++){let z=U+k;z=n?n[z]:z;let $=s.getX(z),st=s.getY(z),tt=s.getZ(z);$<M&&(M=$),$>A&&(A=$),st<y&&(y=st),st>P&&(P=st),tt<C&&(C=tt),tt>F&&(F=tt)}}return l[u+0]!==M||l[u+1]!==y||l[u+2]!==C||l[u+3]!==A||l[u+4]!==P||l[u+5]!==F?(l[u+0]=M,l[u+1]=y,l[u+2]=C,l[u+3]=A,l[u+4]=P,l[u+5]=F,!0):!1}else{let f=u+8,b=o[u+6],M=f+p,y=b+p,C=g,A=!1,P=!1;t?C||(A=t.has(M),P=t.has(y),C=!A&&!P):(A=!0,P=!0);let F=C||A,S=C||P,v=!1;F&&(v=d(f,p,C));let U=!1;S&&(U=d(b,p,C));let k=v||U;if(k)for(let z=0;z<3;z++){let $=f+z,st=b+z,tt=l[$],xt=l[$+3],et=l[st],At=l[st+3];l[u+z]=tt<et?tt:et,l[u+z+3]=xt>At?xt:At}return k}}}function Gm(i,t,e,n,s,r,o){Ve.setBuffer(i._roots[t]),Ed(0,i,e,n,s,r,o),Ve.clearBuffer()}function Ed(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Ve,h=i*2;if(hn(h,l)){let u=gn(i,c),p=bn(h,l);Um(t,e,n,u,p,s,r,o)}else{let u=Bn(i);Ci(u,a,n,r,o)&&Ed(u,t,e,n,s,r,o);let p=On(i,c);Ci(p,a,n,r,o)&&Ed(p,t,e,n,s,r,o)}}var Cb=["x","y","z"];function Wm(i,t,e,n,s,r){Ve.setBuffer(i._roots[t]);let o=Td(0,i,e,n,s,r);return Ve.clearBuffer(),o}function Td(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Ve,c=i*2;if(hn(c,a)){let d=gn(i,l),u=bn(c,a);return Nm(t,e,n,d,u,s,r)}else{let d=nh(i,l),u=Cb[d],g=n.direction[u]>=0,x,m;g?(x=Bn(i),m=On(i,l)):(x=On(i,l),m=Bn(i));let b=Ci(x,o,n,s,r)?Td(x,t,e,n,s,r):null;if(b){let C=b.point[u];if(g?C<=o[m+d]:C>=o[m+d+3])return b}let y=Ci(m,o,n,s,r)?Td(m,t,e,n,s,r):null;return b&&y?b.distance<=y.distance?b:y:b||y||null}}var fh=new Ae,Lo=new Gn,Do=new Gn,ka=new ve,qm=new dn,ph=new dn;function Xm(i,t,e,n){Ve.setBuffer(i._roots[t]);let s=wd(0,i,e,n);return Ve.clearBuffer(),s}function wd(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Ve,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),qm.set(e.boundingBox.min,e.boundingBox.max,n),s=qm),hn(l,o)){let h=t.geometry,d=h.index,u=h.attributes.position,p=e.index,g=e.attributes.position,x=gn(i,a),m=bn(l,o);if(ka.copy(n).invert(),e.boundsTree)return Qe(i,r,ph),ph.matrix.copy(ka),ph.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:b=>ph.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let M=x,y=m+x;M<y;M++)if(tn(Do,3*t.resolveTriangleIndex(M),d,u),Do.needsUpdate=!0,b.intersectsTriangle(Do))return!0;return!1}});for(let f=x,b=m+x;f<b;f++){let M=t.resolveTriangleIndex(f);tn(Lo,3*M,d,u),Lo.a.applyMatrix4(ka),Lo.b.applyMatrix4(ka),Lo.c.applyMatrix4(ka),Lo.needsUpdate=!0;for(let y=0,C=p.count;y<C;y+=3)if(tn(Do,y,p,g),Do.needsUpdate=!0,Lo.intersectsTriangle(Do))return!0}}else{let h=i+8,d=a[i+6];return Qe(h,r,fh),!!(s.intersectsBox(fh)&&wd(h,t,e,n,s)||(Qe(d,r,fh),s.intersectsBox(fh)&&wd(d,t,e,n,s)))}}var mh=new ve,Ad=new dn,za=new dn,Rb=new D,Pb=new D,Ib=new D,Lb=new D;function $m(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ad.set(t.boundingBox.min,t.boundingBox.max,e),Ad.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,d=t.index,u=ri.getPrimitive(),p=ri.getPrimitive(),g=Rb,x=Pb,m=null,f=null;s&&(m=Ib,f=Lb);let b=1/0,M=null,y=null;return mh.copy(e).invert(),za.matrix.copy(mh),i.shapecast({boundsTraverseOrder:C=>Ad.distanceToBox(C),intersectsBounds:(C,A,P)=>P<b&&P<o?(A&&(za.min.copy(C.min),za.max.copy(C.max),za.needsUpdate=!0),!0):!1,intersectsRange:(C,A)=>{if(t.boundsTree){let P=t.boundsTree;return P.shapecast({boundsTraverseOrder:F=>za.distanceToBox(F),intersectsBounds:(F,S,v)=>v<b&&v<o,intersectsRange:(F,S)=>{for(let v=F,U=F+S;v<U;v++){let k=P.resolveTriangleIndex(v);tn(p,3*k,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let z=C,$=C+A;z<$;z++){let st=i.resolveTriangleIndex(z);tn(u,3*st,c,l),u.needsUpdate=!0;let tt=u.distanceToTriangle(p,g,m);if(tt<b&&(x.copy(g),f&&f.copy(m),b=tt,M=z,y=v),tt<r)return!0}}}})}else{let P=Ki(t);for(let F=0,S=P;F<S;F++){tn(p,3*F,d,h),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let v=C,U=C+A;v<U;v++){let k=i.resolveTriangleIndex(v);tn(u,3*k,c,l),u.needsUpdate=!0;let z=u.distanceToTriangle(p,g,m);if(z<b&&(x.copy(g),f&&f.copy(m),b=z,M=v,y=F),z<r)return!0}}}}}),ri.releasePrimitive(u),ri.releasePrimitive(p),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=M,s&&(s.point?s.point.copy(f):s.point=f.clone(),s.point.applyMatrix4(mh),x.applyMatrix4(mh),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function Ym(){return typeof SharedArrayBuffer<"u"}var Ha=new Ve.constructor,gh=new Ve.constructor,$s=new qs(()=>new Ae),Uo=new Ae,No=new Ae,Cd=new Ae,Rd=new Ae,Pd=!1;function Zm(i,t,e,n){if(Pd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Pd=!0;let s=i._roots,r=t._roots,o,a=0,l=0,c=new ve().copy(e).invert();for(let h=0,d=s.length;h<d;h++){Ha.setBuffer(s[h]),l=0;let u=$s.getPrimitive();Qe(0,Ha.float32Array,u),u.applyMatrix4(c);for(let p=0,g=r.length;p<g&&(gh.setBuffer(r[p]),o=zi(0,0,e,c,n,a,l,0,0,u),gh.clearBuffer(),l+=r[p].length,!o);p++);if($s.releasePrimitive(u),Ha.clearBuffer(),a+=s[h].length,o)break}return Pd=!1,o}function zi(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,h=!1){let d,u;h?(d=gh,u=Ha):(d=Ha,u=gh);let p=d.float32Array,g=d.uint32Array,x=d.uint16Array,m=u.float32Array,f=u.uint32Array,b=u.uint16Array,M=i*2,y=t*2,C=hn(M,x),A=hn(y,b),P=!1;if(A&&C)h?P=s(gn(t,f),bn(t*2,b),gn(i,g),bn(i*2,x),l,o+t,a,r+i):P=s(gn(i,g),bn(i*2,x),gn(t,f),bn(t*2,b),a,r+i,l,o+t);else if(A){let F=$s.getPrimitive();Qe(t,m,F),F.applyMatrix4(e);let S=Bn(i),v=On(i,g);Qe(S,p,Uo),Qe(v,p,No);let U=F.intersectsBox(Uo),k=F.intersectsBox(No);P=U&&zi(t,S,n,e,s,o,r,l,a+1,F,!h)||k&&zi(t,v,n,e,s,o,r,l,a+1,F,!h),$s.releasePrimitive(F)}else{let F=Bn(t),S=On(t,f);Qe(F,m,Cd),Qe(S,m,Rd);let v=c.intersectsBox(Cd),U=c.intersectsBox(Rd);if(v&&U)P=zi(i,F,e,n,s,r,o,a,l+1,c,h)||zi(i,S,e,n,s,r,o,a,l+1,c,h);else if(v)if(C)P=zi(i,F,e,n,s,r,o,a,l+1,c,h);else{let k=$s.getPrimitive();k.copy(Cd).applyMatrix4(e);let z=Bn(i),$=On(i,g);Qe(z,p,Uo),Qe($,p,No);let st=k.intersectsBox(Uo),tt=k.intersectsBox(No);P=st&&zi(F,z,n,e,s,o,r,l,a+1,k,!h)||tt&&zi(F,$,n,e,s,o,r,l,a+1,k,!h),$s.releasePrimitive(k)}else if(U)if(C)P=zi(i,S,e,n,s,r,o,a,l+1,c,h);else{let k=$s.getPrimitive();k.copy(Rd).applyMatrix4(e);let z=Bn(i),$=On(i,g);Qe(z,p,Uo),Qe($,p,No);let st=k.intersectsBox(Uo),tt=k.intersectsBox(No);P=st&&zi(S,z,n,e,s,o,r,l,a+1,k,!h)||tt&&zi(S,$,n,e,s,o,r,l,a+1,k,!h),$s.releasePrimitive(k)}}return P}var _h=new dn,Jm=new Ae,Db={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},xh=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Qc]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let c=new Ke(t.index,1,!1);e.setIndex(c)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Db,[Qc]:!1},e),e.useSharedArrayBuffer&&!Ym())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Qc]||(Sm(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ae))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?Vm:Dm)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,l=0){let c=a*2,h=r[c+15]===65535;if(h){let d=s[a+6],u=r[c+14];t(l,h,new Float32Array(n,a*4,6),d,u)}else{let d=a+32/4,u=s[a+6],p=s[a+7];t(l,h,new Float32Array(n,a*4,6),p)||(o(d,l+1),o(u,l+1))}}}raycast(t,e=Ti,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],l=e.isMaterial,c=Array.isArray(e),h=o.groups,d=l?e.side:e,u=this.indirect?Gm:Bm;for(let p=0,g=r.length;p<g;p++){let x=c?e[h[p].materialIndex].side:d,m=a.length;if(u(this,p,x,t,a,n,s),c){let f=h[p].materialIndex;for(let b=m,M=a.length;b<M;b++)a[b].face.materialIndex=f}}return a}raycastFirst(t,e=Ti,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,l=Array.isArray(e),c=null,h=o.groups,d=a?e.side:e,u=this.indirect?Wm:Om;for(let p=0,g=r.length;p<g;p++){let x=l?e[h[p].materialIndex].side:d,m=u(this,p,x,t,n,s);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=h[p].materialIndex))}return c}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Xm:zm;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=ri.getPrimitive(),n=this.indirect?Fm:Lm,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let d=o;o=(u,p,g,x,m)=>d(u,p,g,x,m)?!0:n(u,p,this,a,g,x,e)}else o||(a?o=(d,u,p,g)=>n(d,u,this,a,p,g,e):o=(d,u,p)=>p);let l=!1,c=0,h=this._roots;for(let d=0,u=h.length;d<u;d++){let p=h[d];if(l=Tm(this,d,r,o,s,c),l)break;c+=p.byteLength}return ri.releasePrimitive(e),l}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=ri.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);tn(o,x*3,a,l)}:g=>{tn(o,g*3,a,l)},h=ri.getPrimitive(),d=t.geometry.index,u=t.geometry.attributes.position,p=t.indirect?g=>{let x=t.resolveTriangleIndex(g);tn(h,x*3,d,u)}:g=>{tn(h,g*3,d,u)};if(r){let g=(x,m,f,b,M,y,C,A)=>{for(let P=f,F=f+b;P<F;P++){p(P),h.a.applyMatrix4(e),h.b.applyMatrix4(e),h.c.applyMatrix4(e),h.needsUpdate=!0;for(let S=x,v=x+m;S<v;S++)if(c(S),o.needsUpdate=!0,r(o,h,S,P,M,y,C,A))return!0}return!1};if(s){let x=s;s=function(m,f,b,M,y,C,A,P){return x(m,f,b,M,y,C,A,P)?!0:g(m,f,b,M,y,C,A,P)}}else s=g}return Zm(this,t,e,s)}intersectsBox(t,e){return _h.set(t.min,t.max,e),_h.needsUpdate=!0,this.shapecast({intersectsBounds:n=>_h.intersectsBox(n),intersectsTriangle:n=>_h.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?$m:Hm)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return wm(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Qe(0,new Float32Array(n),Jm),t.union(Jm)}),t}};function Id(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var GA=parseInt("175")>=166,yh=new Fi,jm=new D,Km=new ve,Ub=Ce.prototype.raycast,Nb=aa.prototype.raycast,Qm=new D,Wn=new Ce,vh=[];function tg(i,t){this.isBatchedMesh?Fb.call(this,i,t):Bb.call(this,i,t)}function Fb(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Wn.material=this.material,Wn.geometry=this.geometry;let o=Wn.geometry.boundsTree,a=Wn.geometry.drawRange;Wn.geometry.boundingSphere===null&&(Wn.geometry.boundingSphere=new Kn);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(Wn.geometry.boundsTree=e[h],this.getMatrixAt(l,Wn.matrixWorld).premultiply(r),!Wn.geometry.boundsTree){this.getBoundingBoxAt(h,Wn.geometry.boundingBox),this.getBoundingSphereAt(h,Wn.geometry.boundingSphere);let d=s[h];Wn.geometry.setDrawRange(d.start,d.count)}Wn.raycast(i,vh);for(let d=0,u=vh.length;d<u;d++){let p=vh[d];p.object=this,p.batchId=l,t.push(p)}vh.length=0}Wn.geometry.boundsTree=o,Wn.geometry.drawRange=a,Wn.material=null,Wn.geometry=null}else Nb.call(this,i,t)}function Bb(i,t){if(this.geometry.boundsTree){if(this.material===void 0)return;Km.copy(this.matrixWorld).invert(),yh.copy(i.ray).applyMatrix4(Km),Qm.setFromMatrixScale(this.matrixWorld),jm.copy(yh.direction).multiply(Qm);let e=jm.length(),n=i.near/e,s=i.far/e,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=Id(r.raycastFirst(yh,this.material,n,s),this,i);o&&t.push(o)}else{let o=r.raycast(yh,this.material,n,s);for(let a=0,l=o.length;a<l;a++){let c=Id(o[a],this,i);c&&t.push(c)}}}else Ub.call(this,i,t)}function eg(i={}){return this.boundsTree=new xh(this,i),this.boundsTree}un.prototype.computeBoundsTree=eg;Ce.prototype.raycast=tg;{let P=function(){let _=m.clientWidth,T=m.clientHeight;b.setSize(_,T,!1),y.aspect=_/T,y.updateProjectionMatrix(),A=!0},S=function(){b.setClearColor(d(h("--bg")||"#fff")),et.uBg.value.copy(u(h("--bg")||"#fff")),Ge.uInk.value.copy(u(h("--ink")||"#111")),v=et.uBg.value.getHSL({}).l<.5,Ge.uEA.value=Pt?.16:v?.32:.38,kn(),A=!0},qn=function(_){Pt=_,L.material=_?oe:Qt,L.castShadow=L.receiveShadow=_,O.visible=_,b.shadowMap.enabled=_,b.toneMapping=_?cc:ki,Ge.uEA.value=_?.16:v?.32:.38,oe.needsUpdate=Qt.needsUpdate=!0,i("#t-real").setAttribute("aria-pressed",_),kn()},oi=function(){Jt.cmp={ok:u("#2e9e5b"),ahead:u("#1f8fb8"),behind:u("#e0a020"),late:u("#d2402f"),added:u("#3d6fe0"),removed:u("#d2402f")},Jt.car=u(h("--car")||"#c1121f"),Jt.pru=u(h("--pru")||"#0b4f8a"),Jt.prog=u("#2f7fd0"),Jt.actT=u("#6fa8dc"),Jt.mat=fi.map(_=>u(_[1])),Jt.tradeHex={Concrete:"#4a78b0",Precast:"#d39233","Electrical Works":"#e0b400","Lighting system":"#f2e27a","Mechanical Works":"#2a9d8f",Earthwork:"#a07850",Asphalt:"#555960",Fence:"#8a63b8","MS-Sub":"#6d5ab8","D&H":"#3fb6a8",WP:"#8c6d46",CMU:"#c0603a",Paint:"#5f9ad1",Finishing:"#a3a8b0",none:"#c9ccd2"},Jt.trade=Object.fromEntries(Object.entries(Jt.tradeHex).map(([_,T])=>[_,u(T)])),Jt.carL=d(h("--car")||"#c1121f")},Va=function(_){let T=(_.mat||"").toLowerCase(),N=(_.type||_.name||"").toLowerCase(),R=T+" "+N;return _.cls==="Door"?9:/excav|exc-|backfill/.test(N)?12:/toposolid/.test(N)&&/grading|existing|topo|ground/.test(N.replace("toposolid",""))?20:/road layer 01|asphalt/.test(N)?10:/road layer|subba|base co|gravel|aggregate/.test(N)?11:/bitum|waterproof|membrane/.test(R)?5:/precast/.test(R)?1:/thermal|insulat|polystyrene/.test(R)?6:/concrete|cmu/.test(T)||/agc-str|structural|foundation|duct bank|floor :/.test(N)?/cmu|block/.test(R)?4:/screed/.test(R)?3:/blinding|plain concrete/.test(R)?2:/epoxy|paint/.test(N)?7:/wide flange/.test(N)?8:0:/fpr|fire|sprinkl|fm 200|extinguish/.test(R)?14:/upvc|cpvc|pvc/.test(R)?15:/conduit|duct_bend|el-duct/.test(R)?16:/lighting pole|guard rail|railing|fenc|steel|wide flange/.test(R)||_.cls==="Railing"?8:/light|floodlight|luminaire|camera|security|detector|socket|switch :/.test(R)||_.cls==="FlowTerminal"?18:/electrical equipment|panel|switchgear|transformer|gis|mechanical equipment|reactor|capacitor|battery|charger/.test(R)?17:/cable tray|ladder|duct|pipe|galvan/.test(R)||/^Flow/.test(_.cls)?13:/cmu|block/.test(R)?4:/epoxy|paint/.test(R)?7:/metal|alumin/.test(T)?8:_.cls==="BuildingElementProxy"?19:0},Ga=function(_,T){return!_||!_.as?"not":_.af&&o(_.af)<=T?"done":o(_.as)<=T?"prog":"not"},vs=function(_,T){if(!_||!_.as||o(_.as)>T)return 0;if(_.af&&o(_.af)<=T)return 1;let N=o(_.as),R=_.af?o(_.af):Yt,B=(_.af?100:_.pct||0)/100;return R>N?B*Math.min(1,(T-N+1)/(R-N+1)):B},Bo=function(_,T){if(!_||!_.ps)return 0;let N=o(_.ps),R=o(_.pf);return T<N?0:T>=R?1:(T-N+1)/(R-N+1)},Pr=function(){let _=Qi(),T=0;for(let N of Je){let R=bt[N];R.cost&&(T+=R.cost*vs(It[R.act],_))}return T},Ir=function(_){let T=bt[_],N=It[T.act],R=T.disc.split("_")[0];if(!ke(T))return"removed";if(!("tw"in T)&&vt[R]&&!N)return"added";if(!N)return"none";let B=Qi(),q=vs(N,B),Q=Bo(N,B);if(q===0&&Q===0)return"future";let ut=q-Q;return ut>=.1?"ahead":ut>=-.05?"ok":ut>=-.3?"behind":"late"},Wa=function(_,T,N){let R=_*4;st[R+3]=T*40,N&&(st[R]=N.r*255,st[R+1]=N.g*255,st[R+2]=N.b*255)},bh=function(_){let T=It[bt[_].act];if(!T)return"none";if(ke(bt[_]))return Ga(T,Qi());let N=o(T.ps),R=o(T.pf);return it>R?"done":it>=N?"prog":"not"},kn=function(){if(st){if(oi(),Mt){let _=st;Oo("P"),ne.set(st),Oo("A"),se.needsUpdate=!0,st=_}else Oo(Wt);$.needsUpdate=!0,A=!0}},Oo=function(_){let T=_==="C"&&yt,N=_==="C"?"C":_,R=Z?new Set(Z.ids):null,B=Z&&Z.act;for(let q=0;q<k;q++){let Q=1,ut=null,dt=bt[q];if(Ie==="trade")Q=2,ut=Jt.trade[dt.trade]||Jt.trade.none,dt.trade||(Q=3);else if(Ie==="material")Q=5,ut=Jt.mat[dt.mk];else if(Ie==="status"){let Y=bh(q);Y==="prog"?(Q=2,ut=Jt.prog):Y==="not"||Y==="none"?Q=3:(Q=5,ut=Jt.mat[dt.mk])}if((Q===5||Q===1)&&(dt.mk===12||dt.mk===20)&&(Q=4,ut=Jt.mat[dt.mk]),Ct&&(dt.trade&&dt.trade!=="0"?dt.trade:"none")!==Ct&&(Q=3),he&&!he.has(q)&&(Q=3),R&&(R.has(q)?(Q=2,ut=Z.kind==="act"?Jt.prog:Jt.car):V&&(Z.kind==="el"&&B&&dt.act===B?(Q=4,ut=Jt.actT):Q=3)),T&&!R){let Y=Ir(q);Y==="removed"?(Q=4,ut=Jt.cmp.removed):Y==="future"||Y==="none"?Q!==0&&(Q=Ie==="material"?Q:3):(Q=2,ut=Jt.cmp[Y])}(!Xa[dt.disc.split("_")[0]]||!Fo(dt,N))&&(Q=0),Wa(q,Q,ut)}},K=function(_,T){let N=T||Bt.boundingBox,R=N.getCenter(new D),B=Math.max(N.getSize(new D).length()/2,1.5),q=_?new D(1,.8,1.1).normalize():y.position.clone().sub(C.target).normalize(),Q=B/Math.sin(Aa.degToRad(y.fov/2))*(y.aspect<1?1.3:.78);C.target.copy(R),y.position.copy(R).addScaledVector(q,Q),y.near=Math.max(Q/500,.05),y.far=Q*20,y.updateProjectionMatrix(),C.update(),A=!0},Gt=function(){let _=Object.values(It).flatMap(B=>[o(B.ps),o(B.pf)]);H=Math.min(..._)-7,gt=Math.max(..._)+7,Rt.min=H,Rt.max=gt,Rt.step=1;let T=B=>(B-H)/(gt-H)*100+"%",N=Object.values(It).map(B=>`<i style="left:${T(o(B.ps))}"></i>`).join("");for(let B=new Date(H*864e5);B<=new Date(gt*864e5);B.setUTCMonth(B.getUTCMonth()+1)){let q=Date.UTC(B.getUTCFullYear(),B.getUTCMonth(),1)/864e5;q>=H&&(N+=`<span class="m" style="left:${T(q)}">${new Date(q*864e5).toLocaleDateString("en-GB",{month:"short",timeZone:"UTC"})}</span>`)}l>=H&&l<=gt&&(N+=`<i class="today" style="left:${T(l)}"></i><span class="tl-lab" style="left:${T(l)}">Today</span>`),yt&&Yt>=H&&Yt<=gt&&(N+=`<i class="ddate" style="left:${T(Yt)}"></i><span class="tl-lab dd" style="left:${T(Yt)}">Data date</span>`),i("#ticks").innerHTML=N;let R=gt-H+1;if(Dt=new Float64Array(R),bt.forEach(B=>{if(ke(B))return;let q=It[B.act];if(!q||!B.cost)return;let Q=o(q.ps)-H,ut=o(q.pf)-H,dt=ut-Q+1;for(let Y=Q;Y<=ut;Y++)Dt[Y]+=B.cost/dt}),ae=new Float64Array(R),yt){bt.forEach(B=>{if(!ke(B)||!B.cost)return;let q=It[B.act];if(!q||!q.as)return;let Q=o(q.as),ut=q.af?o(q.af):Yt,dt=B.cost*(q.af?1:(q.pct||0)/100),Y=ut-Q+1;if(!(Y<=0||dt<=0))for(let lt=Q;lt<=Math.min(ut,Yt);lt++)lt-H>=0&&lt-H<R&&(ae[lt-H]+=dt/Y)});for(let B=1;B<R;B++)ae[B]+=ae[B-1];ue=bt.reduce((B,q)=>B+(ke(q)&&q.cost||0),0)}for(let B=1;B<R;B++)Dt[B]+=Dt[B-1];Kt=bt.reduce((B,q)=>B+(ke(q)?0:q.cost||0),0)},nn=function(_){it=Math.max(H,Math.min(gt,_)),Rt.value=it,i("#datel").textContent=a(it);let T=jt.project&&jt.project.schedule||"baseline";i("#dates").textContent=yt?Wt==="P"&&!Mt?"Planned \xB7 "+T:`Actual as of ${a(Qi())}${it>Yt?" (data date)":""}`:(it===l?"Today":it<l?"Past":"Planned")+" \xB7 "+T,kn(),_n(),zn(),Le(),pn(),Z&&Br()},sn=function(_){Me=_,Me&&it>=gt&&nn(H),i("#playic").innerHTML=Me?'<path d="M3 2h4v12H3zM9 2h4v12H9z"/>':'<path d="M4 2l10 6-10 6z"/>',i("#play").setAttribute("aria-label",Me?"Pause timeline":"Play timeline")},Le=function(){let _=i("#legend");if(yt&&Wt==="C"&&!Mt){let T=(N,R)=>`<span><i style="background:${N}"></i>${R}</span>`;_.innerHTML=T("#2e9e5b","On track")+T("#1f8fb8","Ahead")+T("#e0a020","Behind")+T("#d2402f","Late (>30% behind)")+T("#3d6fe0","Added in Live")+'<span><i style="background:#d2402f;opacity:.35"></i>Removed (Rev0 only)</span>'}else Ie==="status"?_.innerHTML='<span><i style="background:linear-gradient(90deg,#b9b3a8 50%,#e2d8c4 50%)"></i>Complete</span><span><i style="background:#2f7fd0"></i>In progress</span><span><i style="background:var(--rule);outline:1px solid var(--mute)"></i>Not started</span><span><i style="background:var(--car)"></i>Selected</span>':_.innerHTML=""},ee=function(){let _=bt.filter(Y=>!ke(Y)&&xe[Y.ref]).length,T=bt.filter(Y=>!ke(Y)&&It[Y.act]).length,N=Vi.map(([Y,lt])=>{let j=bt.filter(ot=>ot.disc===Y&&!ke(ot));return[Y,lt,j.length,j.reduce((ot,qt)=>ot+(qt.cost||0),0)]}),R=jt.project||{},B=Y=>Y?a(o(Y)):"\u2013",Q=((Y,lt)=>{if(!Y||!lt)return null;let[j,ot,qt]=Y.split("-").map(Number),[Tt,Ot,le]=lt.split("-").map(Number);return Math.round(((Tt-j)*12+(Ot-ot)+(le-qt)/30)*10)/10})(R.p6Start,R.p6Finish);i("#pinfo").innerHTML=[["Project manager",(R.projectManager||"\u2013").replace(/^eng(ineer)?\.?\s+/i,"")],["Date of award",B(R.awardDate)],["Contract signed",B(R.contractDate)],["Completion time",Q!=null?`${e(Q,Q%1?1:0)} months`:"\u2013",R.p6Start?`P6: ${B(R.p6Start)} \u2192 ${B(R.p6Finish)}`:""],["BIM items amount",s(jt.totals&&jt.totals.bim||Kt)]].map(([Y,lt,j])=>`<div class="pi"><span>${t(Y)}</span><div><b>${t(lt)}</b>${j?`<small>${t(j)}</small>`:""}</div></div>`).join("");let ut={};bt.forEach((Y,lt)=>{if(ke(Y))return;let j=Y.trade&&Y.trade!=="0"?Y.trade:"none";ut[j]||={n:0,c:0},ut[j].n++,ut[j].c+=Y.cost||0});let dt=Math.max(...Object.values(ut).map(Y=>Y.c));i("#trades").innerHTML=Object.entries(ut).sort((Y,lt)=>lt[1].c-Y[1].c).map(([Y,lt])=>`<button class="row" data-tr="${t(Y)}" aria-pressed="false"><span class="sw" style="background:${Jt.tradeHex[Y]||Jt.tradeHex.none}"></span><span class="t">${Y==="none"?"Not linked":t(Y)}</span><span class="v">${s(lt.c)}</span><span class="meter"><i style="width:${lt.c/dt*100}%;background:${Jt.tradeHex[Y]||Jt.tradeHex.none}"></i></span></button>`).join(""),i("#trades").addEventListener("click",Y=>{let lt=Y.target.closest(".row");if(lt){Ct=Ct===lt.dataset.tr?null:lt.dataset.tr;for(let j of i("#trades").children)j.setAttribute("aria-pressed",j.dataset.tr===Ct);kn()}}),i("#acts").addEventListener("click",Y=>{let lt=Y.target.closest(".grow[data-a]");lt&&Sh(lt.dataset.a)}),i("#gtog").addEventListener("click",()=>{let Y=i("#gbody"),lt=Y.hidden;Y.hidden=!lt,i("#gtog").setAttribute("aria-expanded",lt)})},_n=function(){if(!i("#scurve"))return;let _=i("#scurve svg"),T=_.clientWidth,N=_.clientHeight;if(!T||!Dt)return;let R=Math.round(it-H),B=Dt[R]||0;i("#pv").innerHTML=`${s(B)}<small>${e(B/Kt*100,1)}% of ${s(Kt)}</small>`;let q=Dt.length,Q=j=>j/(q-1)*T,ut=j=>N-16-j/Kt*(N-24),dt="";for(let j=0;j<q;j+=2)dt+=(j?"L":"M")+Q(j).toFixed(1)+","+ut(Dt[j]).toFixed(1);let Y="";for(let j=0;j<=R;j+=2)Y+=(j?"L":"M")+Q(j).toFixed(1)+","+ut(Dt[j]).toFixed(1);let lt=Q(Math.round(l-H));_.innerHTML=`<line x1="0" x2="${T}" y1="${N-16}" y2="${N-16}" style="stroke:var(--rule)"/>
  <path d="${Y}L${Q(R)},${N-16}L0,${N-16}Z" style="fill:var(--pru)" opacity=".12"/>
  <path d="${dt}" fill="none" style="stroke:var(--pru)" stroke-width="2"/>
  ${l>=H&&l<=gt?`<line x1="${lt}" x2="${lt}" y1="0" y2="${N-16}" style="stroke:var(--car)" stroke-dasharray="3 3"/>`:""}
  <line x1="${Q(R)}" x2="${Q(R)}" y1="0" y2="${N-16}" style="stroke:var(--ink)"/><circle cx="${Q(R)}" cy="${ut(B)}" r="4" style="fill:var(--pru);stroke:var(--panel)" stroke-width="2"/>
  <text x="0" y="${N-2}" font-size="11" style="fill:var(--mute)">${t(a(H))}</text><text x="${T}" y="${N-2}" font-size="11" style="fill:var(--mute)" text-anchor="end">${t(a(gt))}</text>`},zn=function(){let _=Object.entries(It).filter(([Tt,Ot])=>o(Ot.ps)<=it&&o(Ot.pf)>=it).sort((Tt,Ot)=>Tt[1].ps.localeCompare(Ot[1].ps)||Tt[1].pf.localeCompare(Ot[1].pf)),T=Object.entries(It).filter(([Tt,Ot])=>o(Ot.pf)<it).sort((Tt,Ot)=>Ot[1].pf.localeCompare(Tt[1].pf)||Ot[1].ps.localeCompare(Tt[1].ps)),N=[..._,...T],R=!1;N.length||(N=Object.entries(It).filter(([Tt,Ot])=>o(Ot.ps)>it).sort((Tt,Ot)=>Tt[1].ps.localeCompare(Ot[1].ps)).slice(0,6),R=!0),i("#acth").textContent=R?"Coming up":"Activities to date",i("#actcap").textContent=R?`Nothing started by ${a(it)} \xB7 next to start`:`${_.length} in progress \xB7 ${T.length} complete on ${a(it)} \xB7 tap a bar to highlight it`;let B=Dt&&Dt[Math.max(0,Math.min(Dt.length-1,Math.round(it-H)))]||0;if(i("#ctd").innerHTML=`<span>Cost to date</span><b>${s(B)}</b><small>${e(Ne()?B/Ne()*100:0,1)}% of ${s(Ne())} \xB7 planned${yt?` \xB7 <em class="ctdA">actual ${s(Pr())} (${a(Qi())})</em>`:" (actual pending)"}</small>`,!N.length){i("#acts").innerHTML='<div class="gempty">No activities.</div>';return}let q=it,Q=it;for(let[,Tt]of N)q=Math.min(q,o(Tt.ps)),Q=Math.max(Q,o(Tt.pf));let ut=Q-q;q-=Math.max(3,ut*.06),Q+=Math.max(3,ut*.06);let dt=Tt=>((Tt-q)/(Q-q)*100).toFixed(3)+"%",Y=Tt=>(Tt-q)/(Q-q)>.04&&(Tt-q)/(Q-q)<.96,lt=Q-q,j=lt<=45?7:lt<=120?14:0,ot="";if(j){let Tt=Math.ceil(q);for(;new Date(Tt*864e5).getUTCDay()!==1;)Tt++;for(;Tt<=Q;Tt+=j)Y(Tt)&&(ot+=`<em style="left:${dt(Tt)}"></em><span style="left:${dt(Tt)}">${new Date(Tt*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"})}</span>`)}else{let Tt=new Date(q*864e5);for(let Ot=Date.UTC(Tt.getUTCFullYear(),Tt.getUTCMonth()+1,1)/864e5;Ot<=Q;Ot=Date.UTC(new Date(Ot*864e5).getUTCFullYear(),new Date(Ot*864e5).getUTCMonth()+1,1)/864e5)Y(Ot)&&(ot+=`<em style="left:${dt(Ot)}"></em><span style="left:${dt(Ot)}">${new Date(Ot*864e5).toLocaleDateString("en-GB",{month:"short",year:"2-digit",timeZone:"UTC"})}</span>`)}let qt=`<i class="gc" style="left:${dt(it+.5)}"></i>`+(l>=q&&l<=Q&&l!==it?`<i class="gtd" style="left:${dt(l+.5)}"></i>`:"");i("#acts").innerHTML=`<div class="grow gax"><span class="gn">Activity</span><span class="gt">${ot}${qt}</span></div>`+N.map(([Tt,Ot])=>{let le=o(Ot.ps),Pe=o(Ot.pf)+1,Xe=Math.max(0,Math.min(1,(it+.5-le)/(Pe-le))),je=!R&&Pe<=it,Pn=(Lt[Tt]||[]).reduce((wt,We)=>wt+(bt[We].cost||0),0);return`<button class="grow" data-a="${t(Tt)}" aria-pressed="${!!(Z&&Z.kind==="act"&&Z.act===Tt)}" title="${t(Ot.name)} \xB7 ${t(Tt)} \xB7 ${s(Pn)}${je?" \xB7 Complete":""} \xB7 ${t(a(le))} \u2192 ${t(a(Pe-1))}"><span class="gn"><span class="t">${je?'<i class="ck" aria-label="Complete">\u2713</i> ':""}${t(Ot.name)}</span></span><span class="gt"><i class="gb${R?" nx":je?" dn":""}" style="left:${dt(le)};width:calc(${dt(Pe)} - ${dt(le)})">${R?"":`<i style="width:${(Xe*100).toFixed(1)}%"></i>`}</i>${qt}</span></button>`}).join("")},ts=function(){document.querySelectorAll("#vseg [data-ver]").forEach(_=>_.setAttribute("aria-pressed",(_.dataset.ver==="S"?Mt:!Mt&&_.dataset.ver===Wt)?"true":"false")),i("#stage").classList.toggle("split",Mt)},ti=function(_){_==="S"?(Mt=!Mt,!Mt&&Wt==="C"&&(Wt="C")):(Mt=!1,Wt=_),ts(),P(),Z&&Nr(),nn(it)},es=function(_){if(Ie!==_){if(Ie=_,i("#tleg").hidden=_!=="trade",_!=="trade"&&Ct){Ct=null;for(let T of i("#trades").children)T.setAttribute("aria-pressed",!1)}for(let T of document.querySelectorAll(".seg:not(.vseg) button"))T.setAttribute("aria-pressed",T.dataset.cm===_);kn(),Le()}},xn=function(_){De=_;for(let[T,N]of[["sel","#t-sel"],["dist","#t-dist"],["area","#t-area"]])i(N).setAttribute("aria-pressed",T===_);fn=null,Js(),Mn(_==="dist"?"Click two points on the model. Points snap to nearby corners.":_==="area"?"Click the corners of the area, then double-click or press Enter to close it.":"",_==="sel"?1:0)},Mn=function(_,T){let N=i("#hint");N.textContent=_,clearTimeout(ei),T>1&&(ei=setTimeout(()=>N.textContent="",T))},ns=function(_){let T=f.getBoundingClientRect();if(!Mt)return{x:T.left,w:T.width,s:"R"};let N=T.width/2;return _-T.left<N?{x:T.left,w:N,s:"L"}:{x:T.left+N,w:T.width-N,s:"R"}},Ys=function(_,T,N){let R=f.getBoundingClientRect(),B=ns(_),q=y;Mt&&(q=y.clone(),q.aspect=B.w/R.height,q.updateProjectionMatrix()),Lr.set((_-B.x)/B.w*2-1,-(T-R.top)/R.height*2+1),Cn.setFromCamera(Lr,q);let Q=Mt&&B.s==="L"?ne:st;Ys.side=B.s;let ut=Cn.intersectObject(L),dt=Bt.attributes.eid.array,Y=null;for(let lt of ut){if(bi&&!Rn.containsPoint(lt.point))continue;let j=dt[lt.face.a],ot=Math.round(Q[j*4+3]/40);if(ot!==0){if(ot===3||ot===4){Y||={h:lt,i:j};continue}return{h:lt,i:j}}}return N?null:Y},Ld=function(_,T,N){let R=f.getBoundingClientRect(),B=Bt.attributes.position,q=_.point.clone(),Q=14,ut=!1;for(let dt of[_.face.a,_.face.b,_.face.c]){let Y=new D().fromBufferAttribute(B,dt),lt=Y.clone().project(y),j=Math.hypot((lt.x+1)/2*R.width+R.left-T,(1-lt.y)/2*R.height+R.top-N);j<Q&&(Q=j,q=Y,ut=!0)}return{p:q,snapped:ut}},ng=function(_){if(De==="sel"){let N=Ys(_.clientX,_.clientY,!0),R=N?N.i:-1;R!==Nt&&(Nt=R,et.uHov.value=R,A=!0,f.style.cursor=R>=0?"pointer":"");return}let T=Ys(_.clientX,_.clientY,!0);if(!T){Ur=null,Js();return}Ur=Ld(T.h,_.clientX,_.clientY),Js()},ig=function(_){if(De==="sel"){let R=Ys(_.clientX,_.clientY);Vt=Ys.side||"R",R?Bd(R.i,R.h.point):Nr();return}let T=Ys(_.clientX,_.clientY,!0);if(!T)return;let N=Ld(T.h,_.clientX,_.clientY);fn||(fn={kind:De,pts:[]}),fn.pts.push(N.p.clone()),De==="dist"&&fn.pts.length===2&&(Ud(fn),fn=null),Js()},Mh=function(_){let T=document.createElement("div");return T.className="mlabel",T.innerHTML=_,m.appendChild(T),T},Dd=function(_){let T=new D;for(let N=0;N<_.length;N++){let R=_[N],B=_[(N+1)%_.length];T.x+=(R.y-B.y)*(R.z+B.z),T.y+=(R.z-B.z)*(R.x+B.x),T.z+=(R.x-B.x)*(R.y+B.y)}return T.length()/2},Ud=function(_){let T=new qi,N=_.kind==="area"?[..._.pts,_.pts[0]]:_.pts,R=new mr(new un().setFromPoints(N),sg());R.renderOrder=10,T.add(R);let B=new co(new un().setFromPoints(_.pts),new gr({color:Jt.carL,size:7,sizeAttenuation:!1,depthTest:!1}));B.renderOrder=11,T.add(B);let q,Q;if(_.kind==="area"){let ut=new un().setFromPoints(_.pts),dt=[];for(let j=1;j<_.pts.length-1;j++)dt.push(0,j,j+1);ut.setIndex(dt);let Y=new Ce(ut,new ms({color:Jt.carL,transparent:!0,opacity:.18,side:Fn,depthTest:!1}));Y.renderOrder=9,T.add(Y);let lt=_.pts.reduce((j,ot,qt)=>j+ot.distanceTo(_.pts[(qt+1)%_.pts.length]),0);q=`${e(Dd(_.pts),2)} m\xB2<small>perimeter ${e(lt,2)} m</small>`,Q=_.pts.reduce((j,ot)=>j.add(ot),new D).divideScalar(_.pts.length)}else{let[ut,dt]=_.pts;q=`${e(ut.distanceTo(dt),3)} m<small>\u0394h ${e(Math.abs(dt.y-ut.y),2)} m</small>`,Q=ut.clone().add(dt).multiplyScalar(.5)}M.add(T),Ya.push({obj:T,lab:Mh(q),at:Q}),A=!0},Nd=function(){fn&&fn.kind==="area"&&fn.pts.length>=3&&(Ud(fn),fn=null,Js())},Js=function(){Zs&&(M.remove(Zs),Zs=null),Gi&&(Gi.remove(),Gi=null);let _=fn?[...fn.pts]:[];if(Ur&&De!=="sel"&&_.push(Ur.p),_.length){if(Zs=new qi,_.length>1){let N=new mr(new un().setFromPoints(_),new ha({color:Jt.carL,dashSize:.3,gapSize:.2,depthTest:!1}));N.computeLineDistances(),N.renderOrder=10,Zs.add(N)}let T=new co(new un().setFromPoints(_),new gr({color:Jt.carL,size:Ur&&Ur.snapped?11:7,sizeAttenuation:!1,depthTest:!1}));T.renderOrder=11,Zs.add(T),M.add(Zs),fn&&fn.kind==="dist"&&_.length===2&&(Gi=Mh(`${e(_[0].distanceTo(_[1]),3)} m`),Gi.dataset.at=JSON.stringify(_[0].clone().add(_[1]).multiplyScalar(.5).toArray())),fn&&fn.kind==="area"&&_.length>=3&&(Gi=Mh(`${e(Dd(_),2)} m\xB2`),Gi.dataset.at=JSON.stringify(_.reduce((N,R)=>N.add(R),new D).divideScalar(_.length).toArray()))}A=!0},Bd=function(_,T){X.pick&&(X.pick=null,pn()),Z={kind:"el",ids:[_],i:_,act:bt[_].act,anchor:T?T.clone():at[_].getCenter(new D)},is.b1=is.b2=null,kn(),Br(),zn(),bi&&Ss()},Sh=function(_){if(Z&&Z.kind==="act"&&Z.act===_){Nr();return}X.pick&&(X.pick=null,pn());let T=Lt[_]||[],N=new Ae;T.forEach(R=>N.union(at[R])),Z={kind:"act",ids:T,act:_,anchor:N.getCenter(new D).setY(N.max.y)},bi&&(i("#secfit").disabled=!1),is.b1=is.b2=null,kn(),Br(),zn(),K(!1,N.clone().expandByScalar(2)),innerWidth<=900&&i("#cards").classList.contains("open")&&i("#cardtoggle").click()},Nr=function(){Z=null,typeof X<"u"&&X.pick&&(X.pick=null,pn()),typeof bi<"u"&&bi&&(i("#secfit").disabled=!0),js.style.display=Ks.style.display="none",Fd.innerHTML="",kn(),zn()},Eh=function(_,T){let N=jt.costParts||[];if(!N.length)return"";if(!_)return'<div class="sec">Cost breakdown</div><div class="desc">No breakdown in the BOQ for this line.</div>';let R=_.reduce((B,q)=>B+q,0)||1;return'<div class="sec">Cost breakdown</div><div class="cbk">'+N.map((B,q)=>_[q]>.5?`<div class="cbr"><span>${t(B.label)}</span><b>${n(_[q])}</b><i><i style="width:${(_[q]/R*100).toFixed(1)}%"></i></i><em>${e(_[q]/R*100,1)}%</em></div>`:"").join("")+"</div>"},Br=function(){if(!Z)return;let _,T,N=R=>typeof R=="number"?e(R,Math.abs(R)<100?3:1):typeof R=="boolean"?R?"Yes":"No":R;if(Z.kind==="el"){let R=bt[Z.i];_=Fr(`${(Vi.find(j=>j[0]===R.disc)||[,""])[1]} \xB7 ${R.cls}${R.storey?" \xB7 "+R.storey:""}`,(R.type||R.name||"").replace(/^.*?:\s*/,""),"b1")+`<div class="big"><div><span>Quantity</span><b>${R.q?e(R.q,2)+" "+t(R.u||""):"\u2013"}</b></div></div>`+bs([["Category",R.cat],["System",R.sys],["Family",R.name&&R.name.split(":")[1]],["Material",R.mat||fi[R.mk][0]],["IFC GUID",R.guid]])+`<details><summary>All properties</summary>${Object.entries(R.ps).map(([j,ot])=>`<h4>${t(j)}</h4>`+bs(Object.entries(ot).map(([qt,Tt])=>[qt,N(Tt)]))).join("")}</details>`;let B=It[R.act],q=xe[R.ref],Q=q?q.parent||R.ref:null,dt=(R.u==="LOT"||R.u==="Count")&&Q?bt.reduce((j,ot,qt)=>{let Tt=xe[ot.ref];return ot.v===R.v&&Tt&&(Tt.parent||ot.ref)===Q&&(j.ids.push(qt),j.c+=ot.cost||0),j},{ids:[],c:0}):null,Y=dt&&dt.ids.length>1?`<div class="reft"><span>BIM items amount \xB7 ${t(Q)}</span><b>SAR ${e(xe[Q]&&xe[Q].bimAmt!=null?xe[Q].bimAmt:dt.c,2)}</b><small>BOQ line ${t(Q)} \xB7 ${e(dt.ids.length)} elements share this reference number${xe[Q]&&xe[Q].bimAmt!=null&&Math.abs(xe[Q].bimAmt-dt.c)>1?` \xB7 modeled ${n(dt.c)}`:""}</small><button type="button" data-refiso="${t(Q)}">${ye===Q?"Show whole model":`Highlight all ${e(dt.ids.length)} in the model`}</button></div>`:"";_+=Y;let lt="";if(yt){let j="tw"in R?bt[R.tw]:null,ot=ke(R)?j:R,qt=ke(R)?R:j,Tt=Qi(),Ot={ok:"On track",ahead:"Ahead of plan",behind:"Behind plan",late:"Late",future:"Not due yet",added:"Added in Live",removed:"Removed in Live",none:"No activity"}[ke(R)?Ir(Z.i):j?Ir(R.tw):"removed"],le=B?Math.round(vs(B,Tt)*100):null,Pe=B?Math.round(Bo(B,Tt)*100):null;lt=`<div class="pav"><div class="pvh"><span class="vtag ${ke(R)?"a":"p"}">${ke(R)?"Actual \xB7 Live model":"Planned \xB7 Rev0 model"}</span><b class="vst">${t(Ot)}</b></div><table class="pvt"><thead><tr><th></th><th>Planned</th><th>Actual</th></tr></thead><tbody><tr><td>BIM amount</td><td>${ot?s(ot.cost||0):"\u2013"}</td><td>${qt?s(qt.cost||0):"\u2013"}</td></tr><tr><td>Quantity</td><td>${ot&&ot.q?e(ot.q,2)+" "+t(ot.u||""):"\u2013"}</td><td>${qt&&qt.q?e(qt.q,2)+" "+t(qt.u||""):"\u2013"}</td></tr>`+(B?`<tr><td>Start</td><td>${a(o(B.ps))}</td><td>${B.as?a(o(B.as)):B.es?"fcst "+a(o(B.es)):"\u2013"}</td></tr><tr><td>Finish</td><td>${a(o(B.pf))}</td><td>${B.af?a(o(B.af)):B.ef?"fcst "+a(o(B.ef)):"\u2013"}</td></tr>${B.af||B.ef?(()=>{let Xe=o(B.af||B.ef)-o(B.pf);return`<tr><td>Finish variance${B.af?"":" (fcst)"}</td><td></td><td class="${Xe>0?"neg":"pos"}">${Xe>0?"+":""}${Xe} d</td></tr>`})():""}<tr><td>% complete (${a(Tt)})</td><td>${Pe}%</td><td>${le}%</td></tr>`:"")+`</tbody></table>${!j&&R.disc.split("_")[0]&&!vt[R.disc.split("_")[0]]?'<small class="pvn">No GUID match: this model was re-exported, so element-level planned/actual pairs are not available.</small>':""}</div>`}T=Fr("Activity \xB7 Cost (5D)",B?B.name:"No activity linked","b2")+lt+`<div class="big"><div><span>BIM amount (this element)</span><b>${s(R.cost||0)}</b></div><div><span>Quantity</span><b>${R.q?e(R.q,2)+" "+t(R.u||""):"\u2013"}</b></div></div>`+Y+Eh(R.cb,R.cost)+(B?`<div class="desc">${Od(R.act)}</div>`+bs([["Activity ID",R.act],["Planned start",a(o(B.ps))],["Planned finish",a(o(B.pf))],["Duration",o(B.pf)-o(B.ps)+1+" days"],["Total float",B.tf!=null?e(B.tf,0)+" days":null],["WBS",B.wbs],["Activity modeled cost",n((Lt[R.act]||[]).reduce((j,ot)=>j+(bt[ot].cost||0),0))]]):"")+(q?`<div class="sec">BOQ item ${t(R.ref)}${q.parent?" \u2192 line "+t(q.parent):""} \xB7 ${t(q.trade||"")}</div><div class="desc">${t(q.desc)}</div>`+bs([["BOQ quantity",e(q.qty,2)+" "+(q.unit||"")],["BIM quantity (line)",q.bimQty!=null?e(q.bimQty,2)+" "+(q.unit||""):null],["BOQ amount",n(q.amt)],["BIM amount (line)",q.bimAmt!=null?n(q.bimAmt):null],["Status",q.status]]):R.ref?`<div class="sec">BOQ</div><div class="desc">Reference "${t(R.ref)}" is not in the BOQ.</div>`:'<div class="sec">BOQ</div><div class="desc">No AGC_Reference Number on this element.</div>')}else if(Z.kind==="set"){let R=Z.pick,B={},q=0,Q=(jt.costParts||[]).map(()=>0),ut=!1,dt={};Z.ids.forEach(lt=>{let j=bt[lt],ot=(ss[j.act]||[])[R.k]||0;j.u&&j.q&&(B[j.u]=(B[j.u]||0)+j.q*ot),q+=(j.cost||0)*ot,j.cb&&(ut=!0,j.cb.forEach((qt,Tt)=>Q[Tt]+=qt*ot)),dt[j.act]=(dt[j.act]||0)+(R.get(j)||0)*ot});let Y=Object.entries(dt).filter(([,lt])=>lt>0).sort((lt,j)=>j[1]-lt[1]);_=Fr(`${R.chart} \xB7 ${pe[R.k].label}`,"Planned in this month","b1")+`<div class="big"><div><span>${t(R.label)}</span><b>${t(R.fmt(R.value))}</b></div></div><div class="sec">Quantities in the month</div>`+bs(Object.entries(B).sort((lt,j)=>j[1]-lt[1]).slice(0,8).map(([lt,j])=>[lt,e(j,2)+" "+lt])),T=Fr(`${R.chart} \xB7 ${pe[R.k].label}`,`${Y.length} activit${Y.length===1?"y":"ies"} contributing`,"b2")+`<div class="big"><div><span>BIM amount in the month</span><b>${s(q)}</b></div></div>`+Eh(ut?Q:null,q)+'<div class="sec">Activities \xB7 tap one to highlight it</div><div class="alist">'+Y.slice(0,12).map(([lt,j])=>`<button class="arow" data-act="${t(lt)}"><span>${t((It[lt]||{}).name||lt)}<small>${t(lt)}</small></span><b>${t(R.fmt(j))}</b></button>`).join("")+(Y.length>12?`<div class="desc">+ ${Y.length-12} more</div>`:"")+"</div>"}else{let R=It[Z.act],B=Z.ids,q={},Q=0,ut=new Set,dt=(jt.costParts||[]).map(()=>0),Y=!1;B.forEach(lt=>{let j=bt[lt];Q+=j.cost||0,j.u&&j.q&&(q[j.u]=(q[j.u]||0)+j.q),j.ref&&ut.add(j.ref),j.cb&&(Y=!0,j.cb.forEach((ot,qt)=>dt[qt]+=ot))}),_=Fr("Activity","Quantities","b1")+bs(Object.entries(q).map(([lt,j])=>["Total "+lt,e(j,2)+" "+lt]))+'<div class="sec">BOQ items</div>'+bs([...ut].map(lt=>[lt,(xe[lt]&&xe[lt].desc||"").slice(0,60)])),T=Fr(`Activity \xB7 ${Z.act}`,R.name,"b2")+`<div class="big"><div><span>BIM amount</span><b>${s(Q)}</b></div><div><span>Planned duration</span><b>${o(R.pf)-o(R.ps)+1} days</b></div></div><div class="desc">${Od(Z.act)}</div>`+Eh(Y?dt:null,Q)+bs([["Planned start",a(o(R.ps))],["Planned finish",a(o(R.pf))],["Total float",R.tf!=null?e(R.tf,0)+" days":null],["WBS",R.wbs],["P6 status",R.st]])}js.innerHTML=_,Ks.innerHTML=T,js.style.display=Ks.style.display="block",A=!0},rg=function(){if(!Z)return;let _=m.clientWidth,T=m.clientHeight,N=_,R=0,B=y;Mt&&(N=Math.floor(_/2),Vt==="R"&&(R=N,N=_-N),B=y.clone(),B.aspect=N/T,B.updateProjectionMatrix());let q=Z.anchor.clone().project(B),Q=q.z<1;pi={x:R+(q.x+1)/2*N,y:(1-q.y)/2*T},N=_;let ut="";if(innerWidth>700){let dt=(Y,lt,j,ot)=>{let qt=Y.offsetWidth,Tt=Y.offsetHeight,Ot=is[lt]||{x:j(qt),y:ot(Tt)},le=Math.max(8,Math.min(N-qt-8,pi.x+Ot.x)),Pe=Math.max(8,Math.min(T-Tt-8,pi.y+Ot.y));Y.style.left=le+"px",Y.style.top=Pe+"px";let Xe=Math.max(le,Math.min(pi.x,le+qt)),je=Math.max(Pe,Math.min(pi.y,Pe+Tt));return`<path d="M${pi.x},${pi.y} L${Xe},${je}" stroke-width="1.5" fill="none" style="stroke:${lt==="b1"?"var(--car)":"var(--pru)"}"/>`};ut+=dt(js,"b1",Y=>-Y-70,Y=>-Y*.5-60),ut+=dt(Ks,"b2",()=>70,Y=>-Y*.5+40)}Q&&(ut+=`<circle cx="${pi.x}" cy="${pi.y}" r="6" style="fill:var(--car);stroke:var(--panel)" stroke-width="2"/><circle cx="${pi.x}" cy="${pi.y}" r="12" fill="none" style="stroke:var(--car)" opacity=".35"/>`),Fd.innerHTML=ut},og=function(){let _=m.clientWidth,T=m.clientHeight,N=(R,B)=>{let q=B.clone().project(y);R.style.display=q.z<1?"":"none",R.style.left=(q.x+1)/2*_+"px",R.style.top=(1-q.y)/2*T+"px"};for(let R of Ya)N(R.lab,R.at);Gi&&N(Gi,new D().fromArray(JSON.parse(Gi.dataset.at)))},ag=function(){ai=Bt.boundingBox.clone().expandByScalar(.5),Rn.copy(ai),i("#secrows").innerHTML=Th.map(([_,T])=>`<div class="srow"><div class="slab"><b>${T}</b><span id="sv-${_}"></span></div>
    <label>From<input type="range" id="s0-${_}" min="${ai.min[_].toFixed(1)}" max="${ai.max[_].toFixed(1)}" step="0.1" value="${ai.min[_].toFixed(1)}" aria-label="${T} from"></label>
    <label>To<input type="range" id="s1-${_}" min="${ai.min[_].toFixed(1)}" max="${ai.max[_].toFixed(1)}" step="0.1" value="${ai.max[_].toFixed(1)}" aria-label="${T} to"></label></div>`).join("");for(let[_]of Th)for(let T of[0,1])i(`#s${T}-${_}`).addEventListener("input",N=>{let R=+N.target.value;T===0?Rn.min[_]=Math.min(R,Rn.max[_]-.1):Rn.max[_]=Math.max(R,Rn.min[_]+.1),Ss()});Ss()},Ss=function(){tt.uSec.value=bi?1:0,tt.uBMin.value.copy(Rn.min),tt.uBMax.value.copy(Rn.max),Ms.visible=bi&&i("#secshow").checked;for(let[_]of Th){i(`#s0-${_}`).value=Rn.min[_],i(`#s1-${_}`).value=Rn.max[_];let T=Rn.max[_]-Rn.min[_];i(`#sv-${_}`).textContent=`${e(T,1)} m of ${e(ai.max[_]-ai.min[_],1)} m`}i("#t-sec").setAttribute("aria-pressed",bi),i("#secpanel").hidden=!bi,i("#secfit").disabled=!Z,A=!0},wh=function(_){bi=_,Ss(),_&&innerWidth<=900&&i("#cards").classList.contains("open")&&i("#cardtoggle").click()},cg=function(){pe=[];let _=new Date(H*864e5),T=_.getUTCFullYear(),N=_.getUTCMonth();for(;;){let R=Date.UTC(T,N,1)/864e5,B=Date.UTC(T,N+1,1)/864e5;if(R>gt)break;pe.push({d0:R,d1:B,label:new Date(R*864e5).toLocaleDateString("en-GB",{month:"short",year:"2-digit",timeZone:"UTC"})}),++N>11&&(N=0,T++)}for(let[R,B]of Object.entries(It)){let q=o(B.ps),Q=o(B.pf)+1,ut=Q-q;if(ss[R]=pe.map(dt=>ut>0?Math.max(0,Math.min(Q,dt.d1)-Math.max(q,dt.d0))/ut:0),yt&&B.as){let dt=o(B.as),Y=(B.af?o(B.af):Yt)+1,lt=Y-dt,j=B.af?1:(B.pct||0)/100;Ht[R]=pe.map(ot=>lt>0?j*Math.max(0,Math.min(Y,ot.d1,Yt+1)-Math.max(dt,ot.d0))/lt:0)}}},yn=function(_,T){let N=pe.map(()=>0);for(let R of _){let B=bt[R],q=ke(B)?Ht[B.act]:ss[B.act];if(!q)continue;let Q=T(B);if(Q)for(let ut=0;ut<q.length;ut++)N[ut]+=Q*q[ut]}return N},zr=function(_,T){if(_.__o=T,!_.__init){_.__init=1,_.innerHTML='<svg></svg><div class="ctip" hidden></div>',new ResizeObserver(()=>Vd(_)).observe(_);let N=_.firstChild,R=_.lastChild;N.addEventListener("pointermove",B=>{let q=_.__o,Q=_.__g;if(!Q)return;let ut=q.cols||pe,dt=N.getBoundingClientRect(),Y=Math.floor((B.clientX-dt.left-Q.L)/Q.bw);if(Y<0||Y>=ut.length){R.hidden=!0;return}let lt=pt=>`<div><span><i style="background:${pt.color}"></i><em>${t(pt.name)}</em></span><b>${pt.pending?"Pending":t((pt.fmt||q.fmt)(pt.v[Y]))}</b></div>`,j=q.bars||[],ot=j.filter(pt=>pt.stack&&!pt.pending),qt=[...j.filter(pt=>!pt.stack||pt.pending),...(q.lines||[]).filter(pt=>!(pt.name==="Total"&&new Set(ot.map(Ft=>Ft.stack)).size>1))],Tt="",Ot=[...new Set(ot.map(pt=>pt.stack))],le=(pt,Ft,re)=>{let kt=pt.filter(Zt=>Zt.v[Y]>0).sort((Zt,_t)=>_t.v[Y]-Zt.v[Y]),rt=kt.slice(0,Ft),Xt=kt.slice(Ft);return rt.map(lt).join("")+(Xt.length?`<div class="mo"><span>+ ${Xt.length} more</span><b>${t((Xt[0].fmt||q.fmt)(Xt.reduce((Zt,_t)=>Zt+_t.v[Y],0)))}</b></div>`:"")+(kt.length?"":`<div class="mo"><span>${re}</span></div>`)};Ot.length>1?Tt=Ot.map(pt=>{let Ft=ot.filter(Xt=>Xt.stack===pt),re=pt==="a",kt=Ft.reduce((Xt,Zt)=>Xt+(Zt.v[Y]||0),0),rt=Ft[0].fmt||q.fmt;return`<div class="tg${re?" a":""}"><span>${re?"Actual (Live)":"Planned (Rev0)"}</span><b>${re&&Yt!=null&&ut===pe&&pe[Y].d0>Yt?"\u2013":t(rt(kt))}</b></div>`+(re&&Yt!=null&&ut===pe&&pe[Y].d0>Yt?'<div class="mo"><span>After data date</span></div>':le(Ft,5,re?"No actual values":"No planned values"))}).join(""):ot.length>1?Tt=le(ot,8,"No planned values"):Tt=ot.map(lt).join(""),R.innerHTML=`<b>${t(ut[Y].tip||ut[Y].label)}</b>`+Tt+qt.map(lt).join("")+(q.pick?`<small>${t(q.pickHint||"Click to highlight in the model")}</small>`:""),R.hidden=!1;let Pe=N.querySelector(".hov");Pe&&(Pe.setAttribute("x",Q.L+Y*Q.bw),Pe.setAttribute("width",Q.bw),Pe.style.display="");let Xe=R.offsetWidth,je=R.offsetHeight,Pn=innerWidth,wt=innerHeight,We=B.clientX+14,ft=B.clientY-je-14;We+Xe>Pn-6&&(We=B.clientX-Xe-14),We<6&&(We=6),ft<6&&(ft=Math.min(wt-je-6,B.clientY+18)),R.style.left=We+"px",R.style.top=ft+"px"}),N.addEventListener("pointerleave",()=>{R.hidden=!0;let B=N.querySelector(".hov");B&&(B.style.display="none")}),N.addEventListener("click",B=>{let q=_.__o,Q=_.__g;if(!Q||!q.pick)return;let ut=N.getBoundingClientRect(),dt=Math.floor((B.clientX-ut.left-Q.L)/Q.bw);dt>=0&&dt<(q.cols||pe).length&&q.pick(dt)})}Vd(_)},Vd=function(_){let T=_.__o,N=_.firstChild,R=_.clientWidth,B=_.clientHeight;if(!R||!T)return;let q=T.bars||[],Q=T.lines||[],ut=!!T.right,dt=T.cols||pe,Y=38,lt=ut?38:8,j=8,ot=20,qt=dt.length,Tt=R-Y-lt,Ot=B-j-ot,le=Tt/qt;_.__g={L:Y,bw:le};let Pe=[...new Set(q.filter(_t=>!_t.pending).map((_t,ce)=>_t.stack||"#"+q.indexOf(_t)))],Xe=_t=>dt.map((ce,fe)=>q.filter((Ue,He)=>!Ue.pending&&(Ue.stack||"#"+He)===_t).reduce((Ue,He)=>Ue+(He.v[fe]||0),0)),je=T.ymax||Hd(Math.max(0,...Pe.flatMap(Xe),...ut?[]:Q.filter(_t=>!_t.hide).flatMap(_t=>_t.v))),Pn=ut?Hd(Math.max(0,...Q.filter(_t=>!_t.hide).flatMap(_t=>_t.v))):je,wt=T.ymin||0,We=_t=>j+Ot-(_t-wt)/(je-wt)*Ot,ft=_t=>j+Ot-_t/Pn*Ot,pt="",Ft=T.cols?T.band??-1:hg(it);Ft>=0&&(pt+=`<rect x="${Y+Ft*le}" y="${j}" width="${le}" height="${Ot}" style="fill:var(--pru)" opacity=".09"/>`),!T.cols&&X.pick&&X.pick.id===T.id&&(pt+=`<rect x="${Y+X.pick.k*le+1}" y="${j}" width="${le-2}" height="${Ot}" rx="3" fill="none" style="stroke:var(--car)" stroke-width="2"/>`),N.style.cursor=T.pick?"pointer":"";for(let _t=0;_t<=4;_t++){let ce=wt+(je-wt)*_t/4,fe=We(ce);pt+=`<line x1="${Y}" x2="${R-lt}" y1="${fe}" y2="${fe}" style="stroke:var(--rule)"/><text x="${Y-5}" y="${fe+4}" text-anchor="end" class="ax">${t((T.axf||kr)(ce))}</text>`,ut&&(pt+=`<text x="${R-lt+5}" y="${ft(Pn*_t/4)+4}" class="ax">${t(kr(Pn*_t/4))}</text>`)}let re=Pe.length,kt=le*.68,rt=re?kt/re:0,Xt={};q.forEach((_t,ce)=>{if(_t.pending)return;let fe=Pe.indexOf(_t.stack||"#"+ce),Ue=Xt[fe]||=dt.map(()=>0);_t.v.forEach((He,rn)=>{if(He>0){let mn=We(Ue[rn]),Pi=We(Ue[rn]+He);pt+=`<rect x="${(Y+rn*le+(le-kt)/2+fe*rt).toFixed(1)}" y="${Pi.toFixed(1)}" width="${Math.max(1,rt-1.5).toFixed(1)}" height="${Math.max(0,mn-Pi).toFixed(1)}" rx="${_t.stack?1:2}" fill="${_t.color}" data-s="${_t.ls??ce}"${_t.act?' class="ab"':""}/>`,T.segLabels&&_t.stack&&mn-Pi>14&&rt>17&&(pt+=`<text x="${(Y+rn*le+(le-kt)/2+fe*rt+rt/2).toFixed(1)}" y="${((mn+Pi)/2+4).toFixed(1)}" text-anchor="middle" class="sv">${t(kr(He))}</text>`),Ue[rn]+=He}})}),Q.forEach(_t=>{if(_t.hide)return;let ce=ut?ft:We,fe=_t.v.map((He,rn)=>He==null?null:[Y+(rn+.5)*le,ce(He)]),Ue="";fe.forEach((He,rn)=>{He&&(Ue+=(Ue&&fe[rn-1]?"L":"M")+He[0].toFixed(1)+","+He[1].toFixed(1))}),pt+=`<path d="${Ue}" fill="none" stroke="${_t.color}" stroke-width="2"${_t.dash?' stroke-dasharray="5 4"':""}/>`+(_t.dots===!1?"":fe.map(He=>He?`<circle cx="${He[0].toFixed(1)}" cy="${He[1].toFixed(1)}" r="2.6" fill="${_t.color}"/>`:"").join(""))});let Zt=le>54?1:le>27?2:le>18?3:4;dt.forEach((_t,ce)=>{ce%Zt===0&&(pt+=`<text x="${Y+(ce+.5)*le}" y="${B-5}" text-anchor="middle" class="ax">${t(R<340?_t.label.slice(0,3):_t.label)}</text>`)}),T.note&&(pt+=`<text x="${Y+Tt/2}" y="${j+Ot/2}" text-anchor="middle" class="ax note">${t(T.note)}</text>`),pt+=`<rect class="hov" x="0" y="${j}" width="0" height="${Ot}" style="display:none"/>`,N.innerHTML=pt},ja=function(_,T,N,R,B,q){let Q=i(_);if(!Q)return;let ut=N.map((ot,qt)=>({j:qt,P:ot,t:ot.v.reduce((Tt,Ot)=>Tt+Ot,0),a:yt&&ot.vA?ot.vA.reduce((Tt,Ot)=>Tt+Ot,0):null})).sort((ot,qt)=>Math.max(qt.t,qt.a||0)-Math.max(ot.t,ot.a||0)),dt=6,Y=Gd[_]||ut.length<=dt+1;Q.className="lgs",Q.innerHTML=ut.map((ot,qt)=>`<button type="button" data-j="${ot.j}"${ot.P.key!=null?` data-key="${t(String(ot.P.key))}"`:""} class="${!Y&&qt>=dt?"hid":""}${q!=null&&String(q)===String(ot.P.key)?" on":""}" title="${t(ot.P.name)} \xB7 ${t(R(ot.t))}${B?" \u2014 click to filter":""}"><i style="background:${ot.P.color}"></i><span>${t(ot.P.name)}</span><b>${ot.t?t(R(ot.t)):"\u2013"}${ot.a!=null?`<em class="la"> \xB7 ${ot.a?t(R(ot.a)):"\u2013"}</em>`:""}</b></button>`).join("")+`<div class="lgf">${ut.length>dt+1?`<a href="#" class="lgm">${Y?"Show top "+dt:"Show all "+ut.length}</a>`:""}<span><i style="background:${cn.act}"></i>${yt?N.some(ot=>ot.vA)?'Planned \xB7 <em class="la">Actual</em>':"Actual (Live) to "+a(Yt):"Actual: pending"}</span></div>`;let lt=i(T),j=ot=>lt&&lt.querySelectorAll("rect[data-s]").forEach(qt=>qt.style.opacity=ot==null||qt.dataset.s===String(ot)?"":".18");Q.onmouseover=ot=>{let qt=ot.target.closest("button[data-j]");j(qt?qt.dataset.j:null)},Q.onmouseleave=()=>j(null),Q.onclick=ot=>{if(ot.target.closest("a.lgm")){ot.preventDefault(),Gd[_]=!Y,ja(_,T,N,R,B,q);return}let Tt=ot.target.closest("button[data-key]");Tt&&B&&B(Tt.dataset.key)}},dg=function(){cg();let _=en,T=pe.map(()=>0),N=jt.totals||{},R=jt.resources||{labour:[],equipment:[],items:{}},B=(jt.costParts||[]).map(ft=>ft.key),q=B.indexOf("mat"),Q=B.indexOf("sub");Wd={MI:q,SI:Q};let ut=(ft,pt)=>pt>=0&&ft.cb&&ft.cb[pt]||0,dt={};bt.forEach((ft,pt)=>{if(ke(ft))return;let Ft=ut(ft,q);if(!Ft||!ss[ft.act])return;let re=fi[ft.mk][0],kt=ft.mat||(ft.type||"").replace(/^.*?:\s*/,"")||"Other";((dt[re]||={tot:0,types:{}}).types[kt]||=[]).push(pt),dt[re].tot+=Ft});let Y={};bt.forEach((ft,pt)=>{if(ke(ft))return;let Ft=ut(ft,Q);if(!Ft||!ss[ft.act])return;let re=ft.trade&&ft.trade!=="0"?ft.trade:"Not linked";(Y[re]||={tot:0,ids:[]}).ids.push(pt),Y[re].tot+=Ft});let lt=Object.keys(Y).sort((ft,pt)=>Y[pt].tot-Y[ft].tot),j=Object.keys(dt).sort((ft,pt)=>dt[pt].tot-dt[ft].tot),ot={},qt={};bt.forEach((ft,pt)=>{let Ft=ke(ft);if(!ft.q||!ft.u||!(Ft?Ht:ss)[ft.act])return;let re=xe[ft.ref],kt=re?re.parent||ft.ref:"Not linked",rt=xe[kt]||{},Xt=(Ft?qt:ot)[ft.u]||={tot:0,n:0,it:{}},Zt=Xt.it[kt]||={r:kt,name:kt==="Not linked"?"Not linked to BOQ":`${kt} \xB7 ${String(rt.desc||re&&re.desc||(ft.type||"").replace(/^.*?:\s*/,"")||"").trim().slice(0,40)}`,ids:[],tot:0};Zt.ids.push(pt),Zt.tot+=ft.q,Xt.tot+=ft.q,Xt.n++});let Tt=["M","M\xB2","M\xB3","Count","LOT"],Ot=ft=>{let pt=Tt.indexOf(ft);return pt<0?99:pt},le=[...new Set([...Object.keys(ot),...Object.keys(qt)])].sort((ft,pt)=>Ot(ft)-Ot(pt)||(ot[pt]||qt[pt]).n-(ot[ft]||qt[ft]).n),Pe=ft=>Object.entries(R.items||{}).filter(([pt,Ft])=>Ft.linked&&Object.keys(Ft[ft]||{}).length).map(([pt,Ft])=>[pt,`${pt} \xB7 ${String(Ft.desc||"").slice(0,44)}`]),Xe=Pe("L"),je=Pe("P"),Pn=ft=>{let pt={};return bt.forEach(Ft=>{!ke(Ft)&&Ka(Ft,ft)&&ss[Ft.act]&&(pt[Ft.trade&&Ft.trade!=="0"?Ft.trade:"Not linked"]=1)}),Object.keys(pt).sort((Ft,re)=>(Ft==="Not linked")-(re==="Not linked")||Ft.localeCompare(re))},wt=Pn("L"),We=Pn("P");X={ltr:"all",etr:"all",lwp:"all",ewp:"all",leq:"all",lab:"all",eq:"all",mg:"all",mt:"all",sb:"all",sg_:Y,mg_:dt,wpL:Xe,wpE:je,trL:wt,trE:We,qg:ot,qgA:qt,qu:le[0]},i("#chlist").innerHTML=`
  <section class="card ch"><h3>Budget spend</h3>
    <div class="kpis"><div><span>Budget amount</span><b>${s(N.bim||0)}</b><small>BIM amount (planned)</small></div>${Ja("amount",yt?yn(Je,ft=>ft.cost).reduce((ft,pt)=>ft+pt,0):0,s,yt?"Live \xB7 to data date "+a(Yt):"")}</div>
    <div class="lg">${Ch([[cn.base,"Planned (Rev0)"],[cn.act,"Actual (Live)"],[cn.baseL,"Planned cumulative",1],[cn.actL,"Actual cumulative",1]])}</div><div class="cv" id="cv-budget"></div></section>
  <section class="card ch"><h3>Labour resources</h3><div class="kpis k3" id="kp-lab"></div><div class="wpt" id="wpt-lab"></div><div class="pks"><label class="cs">Trade <select id="sel-ltr">${Qs([["all",`All trades (${wt.length})`],...wt.map(ft=>[ft,ft])],"all")}</select></label><label class="cs">Work package <select id="sel-lwp">${Qs([["all",`All work packages (${Xe.length})`],...Xe],"all")}</select></label><label class="cs">Crew type <select id="sel-lab">${Qs([["all",`All types (${R.labour.length})`],...R.labour.map((ft,pt)=>[String(pt),ft])],"all")}</select></label></div>
    <div class="cv cv-tall" id="cv-lab"></div><div class="lg" id="lg-lab"></div></section>
  <section class="card ch"><h3>Equipment</h3><div class="kpis k3" id="kp-eq"></div><div class="wpt" id="wpt-eq"></div><div class="pks"><label class="cs">Trade <select id="sel-etr">${Qs([["all",`All trades (${We.length})`],...We.map(ft=>[ft,ft])],"all")}</select></label><label class="cs">Work package <select id="sel-ewp">${Qs([["all",`All work packages (${je.length})`],...je],"all")}</select></label><label class="cs">Equipment type <select id="sel-eq">${Qs([["all",`All types (${R.equipment.length})`],...R.equipment.map((ft,pt)=>[String(pt),ft])],"all")}</select></label></div>
    <div class="cv cv-tall" id="cv-eq"></div><div class="lg" id="lg-eq"></div></section>
  <section class="card ch"><h3>Quantities</h3><div class="kpis" id="kp-qty"></div><div class="useg" id="qu" role="group" aria-label="Unit">${le.map(ft=>`<button data-u="${t(ft)}" aria-pressed="${ft===le[0]}">${t(ft)}</button>`).join("")}</div>
    <div class="cv cv-tall" id="cv-qty"></div><div class="lg" id="lg-qty"></div></section>
  <section class="card ch"><h3>Subcontract / services</h3><div class="kpis" id="kp-sub"></div><label class="cs">Trade <select id="sel-sb">${Qs([["all",`All trades (${lt.length})`],...lt.map(ft=>[ft,`${ft} \xB7 ${s(Y[ft].tot)}`])],"all")}</select></label>
    <div class="lg">${Ch([[cn.base,"Planned (Rev0)"],[cn.act,"Actual (Live)"]])}</div><div class="cv" id="cv-sub"></div></section>`,i("#sel-lab").onchange=ft=>{X.lab=ft.target.value,pn()},i("#sel-eq").onchange=ft=>{X.eq=ft.target.value,pn()},i("#qu").addEventListener("click",ft=>{let pt=ft.target.closest("button[data-u]");pt&&(X.qu=pt.dataset.u,i("#qu").querySelectorAll("button").forEach(Ft=>Ft.setAttribute("aria-pressed",Ft===pt)),pn())}),document.addEventListener("click",ft=>{let pt=ft.target.closest("a.rst");if(!pt)return;ft.preventDefault();let Ft=pt.dataset.k;pt.dataset.m!=null?X[Ft]=+pt.dataset.m:(X[Ft]>=0&&(X[Ft+"Last"]=X[Ft]),X[Ft]=-1),pn()}),i("#sel-ltr").onchange=ft=>{X.ltr=ft.target.value,Qa("L",X.ltr),pn()},i("#sel-etr").onchange=ft=>{X.etr=ft.target.value,Qa("P",X.etr),pn()},i("#sel-lwp").onchange=ft=>{X.lwp=ft.target.value,pn()},i("#sel-ewp").onchange=ft=>{X.ewp=ft.target.value,pn()},document.addEventListener("click",ft=>{let pt=ft.target.closest(".wpt tr[data-wp]");if(!pt)return;let Ft=pt.dataset.k;X[Ft]=X[Ft]===pt.dataset.wp?"all":pt.dataset.wp;let re=i(Ft==="lwp"?"#sel-lwp":"#sel-ewp");re&&(re.value=X[Ft]),pn()}),i("#sel-sb").onchange=ft=>{X.sb=ft.target.value,pn()},X.budget=yn(_,ft=>ft.cost),X.budgetA=yt?yn(Je,ft=>ft.cost):pe.map(()=>0),X.labT=R.labour.map((ft,pt)=>yn(_,Ft=>Ft.rl&&Ft.rl[pt])),X.eqT=R.equipment.map((ft,pt)=>yn(_,Ft=>Ft.re&&Ft.re[pt])),pn()},Qa=function(_,T){if(ye=null,!T||T==="all"){he=null,kn();return}let N=[],R=Hi();if(bt.forEach((B,q)=>{(ke(B)?"A":"P")===R&&Ka(B,_)&&(B.trade&&B.trade!=="0"?B.trade:"Not linked")===T&&N.push(q)}),he=new Set(N),kn(),N.length){let B=new Ae;N.forEach(q=>B.union(at[q])),K(!1,B.expandByScalar(2))}},fg=function(_){if(!_||ye===_){ye=null,he=null,kn(),Br();return}let T=[],N=Hi();if(bt.forEach((R,B)=>{let q=xe[R.ref];(ke(R)?"A":"P")===N&&q&&(q.parent||R.ref)===_&&T.push(B)}),ye=_,he=new Set(T),kn(),Br(),T.length){let R=new Ae;T.forEach(B=>R.union(at[B])),K(!1,R.expandByScalar(2))}},ko=function(_,T,N,R,B,q,Q){if(X.pick&&X.pick.id===_&&X.pick.k===N){Nr();return}let ut=R.filter(lt=>{let j=bt[lt],ot=ss[j.act];return ot&&ot[N]>0&&B(j)});if(!ut.length){Mn(`Nothing planned in ${pe[N].label} for this chart.`,2500);return}let dt=ut.reduce((lt,j)=>lt+B(bt[j])*ss[bt[j].act][N],0);X.pick={id:_,k:N};let Y=new Ae;ut.forEach(lt=>Y.union(at[lt])),Z={kind:"set",ids:ut,anchor:Y.getCenter(new D).setY(Y.max.y),pick:{id:_,chart:T,k:N,get:B,label:q,fmt:Q,value:dt}},is.b1=is.b2=null,kn(),Br(),zn(),pn(),K(!1,Y.clone().expandByScalar(2))},rs=function(_,T){T=T||qd,qd=T,Mi=_;let N=pe[_],R=N.d1-N.d0,B=new Array(R).fill(0),q={},Q=T.fmt,ut=T.parts||[{name:"Planned (Rev0)",color:cn.base,get:T.get}],dt=ut.map((kt,rt)=>{let Xt=pg[T.key+"#"+rt]||=(()=>{let _t={};return bt.forEach((ce,fe)=>{if(T.filter?!T.filter.has(fe):ke(ce))return;let Ue=kt.get(ce);Ue&&It[ce.act]&&(_t[ce.act]=(_t[ce.act]||0)+Ue)}),_t})(),Zt=new Array(R).fill(0);for(let[_t,ce]of Object.entries(Xt)){let fe=It[_t],Ue=o(fe.ps),He=o(fe.pf)+1,rn=ce/(He-Ue);for(let mn=Math.max(Ue,N.d0);mn<Math.min(He,N.d1);mn++)Zt[mn-N.d0]+=rn,B[mn-N.d0]+=rn,q[_t]=(q[_t]||0)+rn}return Zt}),Y=kt=>{let rt=new Array(R).fill(0),Xt={};for(let Zt of Je){let _t=bt[Zt],ce=kt(_t);ce&&It[_t.act]&&(Xt[_t.act]=(Xt[_t.act]||0)+ce)}for(let[Zt,_t]of Object.entries(Xt)){let ce=It[Zt];if(!ce.as)continue;let fe=o(ce.as),Ue=(ce.af?o(ce.af):Yt)+1,He=_t*(ce.af?1:(ce.pct||0)/100)/(Ue-fe);for(let rn=Math.max(fe,N.d0);rn<Math.min(Ue,N.d1,Yt+1);rn++)rt[rn-N.d0]+=He}return rt},lt=yt&&T.parts&&T.parts.every(kt=>kt.aget)?ut.map(kt=>Y(kt.aget)):null,j=lt?B.map((kt,rt)=>lt.reduce((Xt,Zt)=>Xt+Zt[rt],0)):yt&&T.aget?Y(T.aget):null,ot=j?j.reduce((kt,rt)=>kt+rt,0):0,qt=j&&N.d0<=Yt,Tt=B.reduce((kt,rt)=>kt+rt,0),Ot=B.indexOf(Math.max(...B)),le=B.filter(kt=>kt>0).length,Pe=B.map((kt,rt)=>{let Xt=new Date((N.d0+rt)*864e5);return{label:String(rt+1),tip:Xt.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})}}),Xe=new Date(N.d0*864e5).toLocaleDateString("en-GB",{month:"long",year:"numeric",timeZone:"UTC"}),je=Or(T.monthly)[_]-T.monthly[_],Pn=i("#daily");Pn.hidden=!1,i("#dl-t").textContent=`${T.title} \xB7 ${Xe}`,i("#dl-prev").disabled=_<=0,i("#dl-next").disabled=_>=pe.length-1;let wt=T.filt?T.filt(_):null,We=(kt,rt,Xt)=>`<option value="all">${Xt} (${kt.length})</option>`+kt.map(([Zt,_t])=>`<option value="${t(Zt)}"${Zt===rt?" selected":""}>${t(_t)}</option>`).join("");i("#dl-f").innerHTML=wt?(wt.tr?`<label class="cs">Trade <select data-k="${wt.trk}">${We(wt.tr.map(kt=>[kt,kt]),wt.ctr,"All in this month")}${wt.ctr!=="all"&&!wt.tr.includes(wt.ctr)?`<option value="${t(wt.ctr)}" selected>${t(wt.ctr)} (none this month)</option>`:""}</select></label>`:"")+`<label class="cs">Work package <select data-k="${wt.wk}">${We(wt.wp,wt.cw,"All in this month")}${wt.cw!=="all"&&!wt.wp.some(([kt])=>kt===wt.cw)?`<option value="${t(wt.cw)}" selected>${t(wt.cw)} (none this month)</option>`:""}</select></label><label class="cs">${wt.tl} <select data-k="${wt.tk}">${We(wt.ty,wt.ct,"All in this month")}${wt.ct!=="all"&&!wt.ty.some(([kt])=>kt===wt.ct)?`<option value="${t(wt.ct)}" selected>${t((wt.tk==="lab"?RS.labour:RS.equipment)[+wt.ct])} (none this month)</option>`:""}</select></label>`:"",i("#dl-f").dataset.kind=T.kind||"",i("#dl-k").innerHTML=`<div><span>Planned in month</span><b>${Q(Tt)}</b>${T.sub?`<small>${t(T.sub)}</small>`:""}</div>${j?`<div class="act"><span>Actual in month</span><b>${qt?Q(ot):"\u2013"}</b><small>${qt?N.d1>Yt+1?"to data date "+a(Yt):"Live":"after data date"}</small></div>`:'<div class="pend"><span>Actual in month</span><b>Pending</b></div>'}<div><span>Peak day</span><b>${Tt?Q(B[Ot]):"\u2013"}</b><small>${Tt?Pe[Ot].tip+(T.peak?" \xB7 "+T.peak(B[Ot]):""):""}</small></div><div><span>Days with planned work</span><b>${le} / ${R}</b>${T.avg&&le?`<small>${T.avg(Tt/le)}</small>`:""}</div>`+(T.prod?T.prod(_):"");let ft=Object.entries(q).sort((kt,rt)=>rt[1]-kt[1]).slice(0,6);i("#dl-a").innerHTML=ft.length?"<h4>Largest activities this month</h4>"+ft.map(([kt,rt])=>`<button class="arow" data-act="${t(kt)}"><span>${t(It[kt].name)}<small>${t(kt)}</small></span><b>${Q(rt)}</b></button>`).join(""):"";let pt=Math.floor(it),Ft=pt>=N.d0&&pt<N.d1?pt-N.d0:-1,re=B.map(()=>0);zr(i("#cv-daily"),{cols:Pe,band:Ft,segLabels:T.segLabels,bars:[...ut.map((kt,rt)=>({name:kt.name,color:kt.color,v:dt[rt],fmt:kt.fmt||Q,stack:T.parts?"s":void 0})),lt?ut.map((kt,rt)=>({name:kt.name,color:kt.color,v:lt[rt],fmt:kt.fmt||Q,stack:"a",act:1,ls:rt})):j?[{name:"Actual (Live)",color:cn.act,v:j,fmt:Q}]:[{name:"Actual",color:cn.act,v:re,pending:!0}]].flat(),lines:[...T.parts?[{name:"Total",color:"var(--mute)",v:B,fmt:Q,hide:!0}]:[],{name:"Cumulative in month",color:cn.baseL,v:Or(B),dots:!1,fmt:Q},{name:"Project cumulative",color:"var(--mute)",v:Or(B).map(kt=>kt+je),fmt:Q,hide:!0},j?{name:"Actual cumulative in month",color:cn.actL,v:Or(j).map((kt,rt)=>N.d0+rt<=Yt?kt:null),dots:!1,fmt:Q}:{name:"Actual cumulative",color:cn.actL,v:B.map(()=>null),pending:!0}],right:!0,fmt:Q,axf:T.axf||kr}),i("#dl-n").textContent=T.note,i("#dl-lg").innerHTML=Ch([...ut.map(kt=>[kt.color,kt.name+" per day"]),[cn.act,lt?"Actual: same colours, outlined bar":"Actual per day"],[cn.baseL,"Cumulative in month",1],[cn.actL,"Actual cumulative",1]])},tl=function(){i("#daily").hidden=!0,Mi=-1},pn=function(){if(!X.budget||!lg)return;let _=pe.map(()=>0),T=I=>s(I),N=en;zr(i("#cv-budget"),{id:"budget",pickHint:"Click for daily breakdown \xB7 highlights the model",pick:I=>{ko("budget","Budget spend",I,N,G=>G.cost,"Baseline spend",T),rs(I,{aget:G=>G.cost,key:"budget",title:"Budget spend",get:G=>G.cost,monthly:X.budget,fmt:T,note:"Daily baseline = each activity's BIM amount spread evenly over its planned calendar days. Actual daily spend pending."})},bars:[{name:"Planned (Rev0)",color:cn.base,v:X.budget,fmt:T},zd(X.budgetA,T)],lines:[{name:"Planned cumulative",color:cn.baseL,v:Or(X.budget),fmt:T},yt?{name:"Actual cumulative",color:cn.actL,v:ug(Or(X.budgetA)),fmt:T}:{name:"Actual cumulative",color:cn.actL,v:_.map((I,G)=>pe[G].d0<=l?0:null),pending:!0}],right:!0,fmt:T,axf:I=>e(I/1e6,I/1e6%1?1:0)+"M"});let R=(I,G)=>G==="all"?I.reduce((Et,me)=>Et.map((qe,de)=>qe+me[de]),pe.map(()=>0)):I[+G]||pe.map(()=>0),B=(I,G)=>!G||G==="all"||(I.trade&&I.trade!=="0"?I.trade:"Not linked")===G,q=(I,G,Et="P")=>{let me=!I||I==="all";if(me&&(!G||G==="all"))return null;let qe=[];return bt.forEach((de,Sn)=>{if(!((ke(de)?"A":"P")!==Et||!B(de,G))){if(!me){let Si=xe[de.ref];if(!(Si&&(Si.parent||de.ref)===I))return}qe.push(Sn)}}),qe},Q=q(X.lwp,X.ltr,"A"),ut=q(X.ewp,X.etr,"A"),dt=Q&&new Set(Q.map(I=>bt[I])),Y=ut&&new Set(ut.map(I=>bt[I])),lt=q(X.lwp,X.ltr),j=q(X.ewp,X.etr),ot=lt&&new Set(lt.map(I=>bt[I])),qt=j&&new Set(j.map(I=>bt[I])),Tt=jt.resources||{labour:[],equipment:[]},Ot=lt?Tt.labour.map((I,G)=>yn(lt,Et=>Et.rl&&Et.rl[G])):X.labT,le=j?Tt.equipment.map((I,G)=>yn(j,Et=>Et.re&&Et.re[G])):X.eqT,Pe=R(Ot,X.lab),Xe=R(le,X.eq),je=X.lab==="all"?(I=>I.rl?Object.values(I.rl).reduce((G,Et)=>G+Et,0):0):(I=>I.rl&&I.rl[+X.lab]),Pn=ot?(I=>ot.has(I)?je(I):0):je,wt=jt.resources||{labour:[],equipment:[]},We=X.lab==="all"?"All crew types":wt.labour[+X.lab],ft=X.eq==="all"?"All equipment types":wt.equipment[+X.eq],pt=I=>e(I)+" MH",Ft=I=>e(I,1)+" days",re=I=>I.reduce((G,Et)=>G+Et,0),kt=wt.labour.map((I,G)=>yt?yn(Q||Je,Et=>Et.rl&&Et.rl[G]):null),rt=wt.equipment.map((I,G)=>yt?yn(ut||Je,Et=>Et.re&&Et.re[G]):null),Zt=(X.lab==="all"?wt.labour.map((I,G)=>G).filter(I=>(Ot[I]||[]).some(G=>G>0)||(kt[I]||[]).some(G=>G>0)):[+X.lab]).map(I=>({i:I,name:wt.labour[I],color:kd[I%kd.length],v:Ot[I]||pe.map(()=>0),vA:kt[I]||pe.map(()=>0),get:G=>(!ot||ot.has(G))&&G.rl&&G.rl[I]||0,aget:G=>(!dt||dt.has(G))&&G.rl&&G.rl[I]||0}));Zt.forEach(I=>{I.key=String(I.i),I.t=I.v.reduce((G,Et)=>G+Et,0)}),Zt.sort((I,G)=>G.t-I.t),ja("#lg-lab","#cv-lab",Zt,pt,I=>{X.lab=X.lab===I?"all":I,i("#sel-lab").value=X.lab,pn()},X.lab);let _t=I=>yn(N.filter(G=>I(bt[G])),G=>G.cost),ce=I=>(!ot||ot.has(I))&&(X.lab==="all"?I.rl&&Object.keys(I.rl).length:I.rl&&I.rl[+X.lab]>0),fe=I=>(!qt||qt.has(I))&&(X.eq==="all"?I.re&&Object.keys(I.re).length:I.re&&I.re[+X.eq]>0),Ue=_t(ce),He=_t(fe),rn=(I,G)=>G>0?I/G:0,mn=I=>I?I>=100?e(I):I>=10?e(I,1):I>=1?e(I,2):I>=.01?e(I,3):e(I,4):"\u2013",Pi=I=>{let G=(wt.items||{})[I]||{};return{r:I,d:G.desc||"",q:G.qty||0,u:G.unit||G.boqUnit||"unit"}},li=X.lwp!=="all"?Pi(X.lwp):null,Xn=X.ewp!=="all"?Pi(X.ewp):null,Es=(I,G)=>{let Et=re(G);return pe.map((me,qe)=>I&&Et?I.q*G[qe]/Et:0)},os=li?Es(li,Ue):Ue,Te=Xn?Es(Xn,He):He,mi=pe.map((I,G)=>rn(os[G],Pe[G])),Ts=pe.map((I,G)=>rn(Te[G],Xe[G])),Hr=li?(I=>I?mn(I)+" "+li.u+" / MH":"\u2013"):(I=>I?"SAR "+e(I)+" / MH":"\u2013"),as=Xn?(I=>I?mn(I)+" "+Xn.u+" / eq-day":"\u2013"):(I=>I?"SAR "+(I>=1e4?e(I/1e3,1)+"k":e(I))+" / eq-day":"\u2013");X.labProd={V:Ue,P:mi,fmt:Hr},X.eqProd={V:He,P:Ts,fmt:as};let Vr=I=>G=>G?"SAR "+(G>=1e4?e(G/1e3,1)+"k":e(G))+" / "+(I==="MH"?"MH":"eq-day"):"\u2013",ls=(I,G,Et)=>{let me=q(I,G==="L"?X.ltr:X.etr)||[],qe=G==="L"?(de=>de.rl?Et==="all"?Object.values(de.rl).reduce((Sn,Si)=>Sn+Si,0):de.rl[+Et]||0:0):(de=>de.re?Et==="all"?Object.values(de.re).reduce((Sn,Si)=>Sn+Si,0):de.re[+Et]||0:0);return{h:yn(me,qe),v:yn(me.filter(de=>qe(bt[de])>0),de=>de.cost)}},ws=(I,G,Et)=>(I||[]).map(([me])=>{let qe=wt.items[me]||{},de=ls(me,G,Et);return{r:me,d:qe.desc||"",q:qe.qty||0,u:qe.unit||qe.boqUnit||"unit",m:de,h:re(de.h),tv:re(de.v)}}).filter(me=>me.h>0),Hn=(I,G,Et)=>me=>{let qe=null;return ws(I,G,Et).forEach(de=>{if(!de.q)return;let Sn=me>=0?de.m.h[me]:de.h;Sn>0&&(!qe||Sn>qe.h)&&(qe={r:de.r,d:de.d,u:de.u,h:Sn,q:me>=0?de.tv?de.q*de.m.v[me]/de.tv:0:de.q,month:me>=0})}),qe},Rh=I=>e(I,Math.abs(I-Math.round(I))>1e-6?2:0),Yd=I=>(I=String(I||"").trim(),I.length>46?I.slice(0,44)+"\u2026":I),nl=(I,G,Et,me,qe,de,Sn,Si)=>{let nr=typeof me=="number",on=nr?me:X[me]??-1,Ho=on>=0&&on<pe.length,lf=Sn==="MH"?(In=>e(In)):(In=>e(In,1)),Uh="\u2013",Vo="",Nh="";if(de){let In=Ho?G[on]:re(G),Fh=Ho?Et[on]:re(Et);if(In&&Fh?(Uh=`${mn(Fh/In)} ${Sn} per ${t(de.u)}`,Vo=`${t(de.r)} \xB7 ${t(Yd(de.d))} \xB7 ${Rh(In)} ${t(de.u)} \xF7 ${lf(Fh)} ${Sn}`):Vo=`${t(de.r)} \xB7 ${de.q?"no planned hours"+(Ho?" this month":""):"no BIM quantity in the BOQ"}`,nr){let cf=re(G),hf=re(Et);Nh=cf&&hf?`all period ${mn(hf/cf)} ${Sn} per ${t(de.u)}`:""}}else{let In=Si?Si(Ho?on:-1):null;In?(Uh=`${mn(In.h/In.q)} ${Sn} per ${t(In.u)}`,Vo=`${t(In.r)} \xB7 ${t(Yd(In.d))} \xB7 largest item${In.month?" this month":""} \xB7 ${Rh(In.q)} ${t(In.u)} \xF7 ${lf(In.h)} ${Sn}`):Vo="No item with a BIM quantity"}let Sg=nr?qe:`${Ho?`<b class="pm">${t(pe[on].label)}</b> \xB7 <a href="#" class="rst" data-k="${me}">show all period</a>`:"Average, all period"+(X[me+"Last"]>=0?` \xB7 <a href="#" class="rst" data-k="${me}" data-m="${X[me+"Last"]}">back to ${t(pe[X[me+"Last"]].label)}</a>`:"")} \xB7 ${qe}`;return`<div class="pd${nr?" pdw":""}"><span>${I}${nr?" \xB7 this month":""} \xB7 ${Sn==="MH"?"MH":"equipment-days"} per unit</span><b>${Uh}</b><small>${Vo}</small>${Nh?`<small>${Nh}</small>`:""}<small>${Sg}</small></div>`},Zd=I=>!dt||dt.has(I)?X.lab==="all"?I.rl?Object.values(I.rl).reduce((G,Et)=>G+Et,0):0:I.rl&&I.rl[+X.lab]:0,Jd=I=>!Y||Y.has(I)?X.eq==="all"?I.re?Object.values(I.re).reduce((G,Et)=>G+Et,0):0:I.re&&I.re[+X.eq]:0,mg=yt?yn(Je,Zd):pe.map(()=>0),gg=yt?yn(Je,Jd):pe.map(()=>0),_g=re(mg),xg=re(gg),jd=t(We)+(X.ltr!=="all"?" \xB7 "+t(X.ltr):"")+(li?" \xB7 "+t(X.lwp):""),Kd=t(ft)+(X.etr!=="all"?" \xB7 "+t(X.etr):"")+(Xn?" \xB7 "+t(X.ewp):"");i("#kp-lab").innerHTML=`<div><span>Planned man-hours</span><b>${pt(re(Pe))}</b><small>${t(We)}${X.ltr!=="all"?" \xB7 "+t(X.ltr):""}</small></div>${Ja("man-hours",_g,pt)}`+nl("Labour productivity",os,Pe,"labM",jd,li,"MH",li?null:Hn(X.wpL,"L",X.lab)),i("#kp-eq").innerHTML=`<div><span>Planned equipment-days</span><b>${Ft(re(Xe))}</b><small>${t(ft)}${X.etr!=="all"?" \xB7 "+t(X.etr):""}</small></div>${Ja("equipment-days",xg,Ft)}`+nl("Equipment productivity",Te,Xe,"eqM",Kd,Xn,"eq-days",Xn?null:Hn(X.wpE,"P",X.eq));let Qd=(I,G,Et,me,qe,de,Sn)=>{let Si=ws(G,Et,me),nr=de==="MH"?(on=>e(on)):(on=>e(on,1));i(I).innerHTML=Si.length?`<table class="pt"><thead><tr><th>Item</th><th>Name</th><th>Qty</th><th>${de==="MH"?"MH":"Eq-days"}</th><th>${de==="MH"?"MH":"Days"} / unit</th></tr></thead><tbody>`+Si.map(on=>`<tr data-wp="${t(on.r)}" data-k="${Sn}" class="${qe===on.r?"on":""}" title="${t(on.r+" \xB7 "+on.d)} \u2014 click to focus"><td>${t(on.r)}<small class="nm2">${t(on.d)}</small></td><td class="nm">${t(on.d)}</td><td>${on.q?Rh(on.q)+" "+t(on.u):"\u2013"}</td><td>${nr(on.h)}</td><td><b>${on.q?mn(on.h/on.q):"\u2013"}</b></td></tr>`).join("")+"</tbody></table>":'<p class="pnote">No work packages for this selection.</p>'};Qd("#wpt-lab",X.wpL,"L",X.lab,X.lwp,"MH","lwp"),Qd("#wpt-eq",X.wpE,"P",X.eq,X.ewp,"eq-days","ewp"),X.openLab=I=>rs(I,{aget:Zd,kind:"lab",key:"lab:"+X.lab+":"+X.lwp,title:"Labour \xB7 "+We+(li?" \xB7 "+X.lwp:""),get:Pn,prod:G=>nl("Labour productivity",os,Pe,G,jd,li,"MH",li?null:Hn(X.wpL,"L",X.lab)),filt:G=>({tr:X.trL.filter(Et=>{let me=q("all",Et)||[];return yn(me.filter(qe=>Ka(bt[qe],"L")),je)[G]>0}),ctr:X.ltr,trk:"ltr",wp:X.wpL.filter(([Et])=>ls(Et,"L",X.lab).h[G]>0),ty:wt.labour.map((Et,me)=>[String(me),Et]).filter(([Et])=>(Ot[+Et]||[])[G]>0),cw:X.lwp,ct:X.lab,wk:"lwp",tk:"lab",tl:"Crew type"}),parts:Zt.map(G=>({name:G.name,color:G.color,get:G.get,aget:G.aget,fmt:pt})),segLabels:!0,monthly:Pe,fmt:pt,peak:G=>"\u2248 "+e(G/8)+" workers (8 h)",avg:G=>"avg "+pt(G)+" / working day",note:"Daily baseline = each activity's planned man-hours by crew type spread evenly over its planned calendar days. Workers \u2248 MH \xF7 8 h. Actual pending."}),zr(i("#cv-lab"),{id:"lab",segLabels:!0,pickHint:"Click for daily breakdown \xB7 highlights the model",pick:I=>{X.labM=I,ko("lab","Labour",I,N,Pn,"Baseline man-hours",pt),pn(),X.openLab(I)},bars:[...Zt.map(I=>({name:I.name,color:I.color,v:I.v,stack:"s",fmt:pt})),...Ah(Zt,pt)],lines:[...Zt.length>1?[{name:"Total",color:"var(--mute)",v:Pe,fmt:pt,hide:!0}]:[],{name:"Productivity",color:"#c4584a",v:mi,fmt:Hr,hide:!0}],fmt:pt,note:Pe.some(I=>I>0)?"":"No labour data"});let Ph=X.eq==="all"?(I=>I.re?Object.values(I.re).reduce((G,Et)=>G+Et,0):0):(I=>I.re&&I.re[+X.eq]),tf=qt?(I=>qt.has(I)?Ph(I):0):Ph,er=(X.eq==="all"?wt.equipment.map((I,G)=>G).filter(I=>(le[I]||[]).some(G=>G>0)||(rt[I]||[]).some(G=>G>0)):[+X.eq]).map((I,G)=>({i:I,name:wt.equipment[I],color:Za[I%Za.length],v:le[I]||pe.map(()=>0),vA:rt[I]||pe.map(()=>0),get:Et=>(!qt||qt.has(Et))&&Et.re&&Et.re[I]||0,aget:Et=>(!Y||Y.has(Et))&&Et.re&&Et.re[I]||0}));er.forEach(I=>{I.key=String(I.i),I.t=I.v.reduce((G,Et)=>G+Et,0)}),er.sort((I,G)=>G.t-I.t),ja("#lg-eq","#cv-eq",er,Ft,I=>{X.eq=X.eq===I?"all":I,i("#sel-eq").value=X.eq,pn()},X.eq),X.openEq=I=>rs(I,{aget:Jd,kind:"eq",key:"eq:"+X.eq+":"+X.ewp,title:"Equipment \xB7 "+ft+(Xn?" \xB7 "+X.ewp:""),get:tf,prod:G=>nl("Equipment productivity",Te,Xe,G,Kd,Xn,"eq-days",Xn?null:Hn(X.wpE,"P",X.eq)),filt:G=>({tr:X.trE.filter(Et=>{let me=q("all",Et)||[];return yn(me.filter(qe=>Ka(bt[qe],"P")),Ph)[G]>0}),ctr:X.etr,trk:"etr",wp:X.wpE.filter(([Et])=>ls(Et,"P",X.eq).h[G]>0),ty:wt.equipment.map((Et,me)=>[String(me),Et]).filter(([Et])=>(le[+Et]||[])[G]>0),cw:X.ewp,ct:X.eq,wk:"ewp",tk:"eq",tl:"Equipment type"}),parts:er.map(G=>({name:G.name,color:G.color,get:G.get,aget:G.aget,fmt:Ft})),segLabels:!0,monthly:Xe,fmt:Ft,peak:G=>"\u2248 "+e(G,1)+" units on site",avg:G=>"avg \u2248 "+e(G,1)+" units / working day",note:"Daily baseline = each activity's planned equipment-days by type spread evenly over its planned calendar days, so one day's value \u2248 number of units on site. Actual pending."}),zr(i("#cv-eq"),{id:"eq",segLabels:!0,pickHint:"Click for daily breakdown \xB7 highlights the model",pick:I=>{X.eqM=I,ko("eq","Equipment",I,N,tf,"Baseline equipment-days",Ft),pn(),X.openEq(I)},bars:[...er.map(I=>({name:I.name,color:I.color,v:I.v,stack:"s",fmt:Ft})),...Ah(er,Ft)],lines:[...er.length>1?[{name:"Total",color:"var(--mute)",v:Xe,fmt:Ft,hide:!0}]:[],{name:"Productivity",color:"#c4584a",v:Ts,fmt:as,hide:!0}],fmt:Ft,note:Xe.some(I=>I>0)?"":"No equipment data"});let yg=(I,G,Et,me,qe)=>i(I).innerHTML=`<div><span>Planned ${G}</span><b>${s(Et)}</b><small>${t(me)}</small></div>`+Ja(G,qe||0,s),ef="Click for daily breakdown \xB7 highlights the model",Ih=X.qg[X.qu]||{it:{},tot:0,n:0},nf=X.qgA[X.qu]||{it:{},tot:0,n:0},Lh=[...new Set([...Object.keys(Ih.it),...Object.keys(nf.it)])].map(I=>{let G=Ih.it[I],Et=nf.it[I];return{r:I,name:(G||Et).name,tot:Math.max(G?G.tot:0,Et?Et.tot:0),ids:G?G.ids:[],idsA:Et?Et.ids:[]}}).sort((I,G)=>G.tot-I.tot),vg=Lh.slice(0,12),il=Lh.slice(12),Ii=I=>e(I,I>=100?0:1)+" "+X.qu,As=vg.map((I,G)=>({name:I.name,color:Za[G%Za.length],ids:I.ids,idsA:I.idsA})).concat(il.length?[{name:`Other (${il.length} items)`,color:"#8a8f98",ids:il.flatMap(I=>I.ids),idsA:il.flatMap(I=>I.idsA)}]:[]);As.forEach(I=>{I.set=new Set(I.ids.map(G=>bt[G])),I.setA=new Set(I.idsA.map(G=>bt[G])),I.v=yn(I.ids,G=>G.q),I.vA=yn(I.idsA,G=>G.q),I.get=G=>I.set.has(G)?G.q:0,I.aget=G=>I.setA.has(G)?G.q:0});let bg=pe.map((I,G)=>As.reduce((Et,me)=>Et+me.vA[G],0)),sf=As.flatMap(I=>I.ids),rf=I=>I.u===X.qu&&I.q||0,sl=pe.map((I,G)=>As.reduce((Et,me)=>Et+me.v[G],0));i("#kp-qty").innerHTML=`<div><span>Planned quantity</span><b>${Ii(re(sl))}</b><small>${e(Ih.n)} elements \xB7 ${Lh.length} BOQ items</small></div>${yt?`<div class="act"><span>Installed (actual)</span><b>${Ii(re(bg))}</b><small>Live \xB7 to data date ${a(Yt)}</small></div>`:`<div class="pend"><span>Installed (actual)</span><b>Pending</b><small>0 ${t(X.qu)} reported</small></div>`}`,ja("#lg-qty","#cv-qty",As,Ii,null,null),zr(i("#cv-qty"),{id:"qty",segLabels:!0,pickHint:ef,pick:I=>{ko("qty","Quantities",I,sf,rf,"Planned quantity",Ii),rs(I,{aget:G=>G.u===X.qu&&G.q||0,key:"qty:"+X.qu,title:"Quantities \xB7 "+X.qu,get:rf,filter:new Set(sf),parts:As.map(G=>({name:G.name,color:G.color,get:G.get,aget:G.aget,fmt:Ii})),segLabels:!0,monthly:sl,fmt:Ii,avg:G=>"avg "+Ii(G)+" / working day",note:"Daily baseline = each element's AGC_Quantities spread evenly over its activity's planned calendar days, stacked by BOQ item. "+(yt?"Actual = Live elements over the activity's actual start \u2192 finish (running: % complete to the data date), same colours, outlined.":"Installed quantities pending.")})},bars:[...As.map(I=>({name:I.name,color:I.color,v:I.v,stack:"s",fmt:Ii})),...Ah(As,Ii)],lines:[{name:"Total",color:"var(--mute)",v:sl,fmt:Ii,hide:!0}],fmt:Ii,axf:kr,note:sl.some(I=>I>0)?"":"No quantities in "+X.qu});let Dh=X.sb==="all"?Object.values(X.sg_).flatMap(I=>I.ids):(X.sg_[X.sb]||{ids:[]}).ids,Mg=new Set(Dh),zo=I=>I.cb&&I.cb[Wd.SI]||0,rl=yn(Dh,zo),of=X.sb==="all"?"All trades":X.sb,af=yt?yn(Je.filter(I=>X.sb==="all"||(bt[I].trade&&bt[I].trade!=="0"?bt[I].trade:"Not linked")===X.sb),zo):pe.map(()=>0);yg("#kp-sub","subcontract cost",rl.reduce((I,G)=>I+G,0),of,re(af)),zr(i("#cv-sub"),{id:"sub",pickHint:ef,pick:I=>{ko("sub","Subcontract",I,Dh,zo,"Baseline subcontract cost",T),rs(I,{aget:G=>X.sb==="all"||(G.trade&&G.trade!=="0"?G.trade:"Not linked")===X.sb?zo(G):0,key:"sub:"+X.sb,title:"Subcontract \xB7 "+of,get:G=>zo(G),filter:Mg,monthly:rl,fmt:T,note:"Daily baseline = each activity's BOQ SUBCON/SERVICES amount spread evenly over its planned calendar days. Actual pending."})},bars:[{name:"Planned (Rev0)",color:cn.base,v:rl,fmt:T},zd(af,T)],fmt:T,axf:kr,note:rl.some(I=>I>0)?"":"No subcontract cost"})},tr=function(_,T=!0){let N=Math.max(340,el.clientWidth*.78);Ri=Math.round(Math.min(N,Math.max(320,_))),el.style.setProperty("--cw",Ri+"px");let R=Ri>520;if(i("#cwbtn span").textContent=R?"Narrow":"Expand",i("#cwbtn").setAttribute("aria-label",R?"Narrow the report column":"Widen the report column"),i("#cwbtn svg").innerHTML=R?'<path d="M1 3l5 5-5 5M15 3l-5 5 5 5"/>':'<path d="M6 3L1 8l5 5M10 3l5 5-5 5"/>',T)try{localStorage.setItem("bim-cw",Ri)}catch{}},$d=function(_){if(requestAnimationFrame($d),$a&&(ng($a),$a=null),Me&&_-ze>60&&(ze=_,it>=gt?sn(!1):nn(it+2)),C.update(),A){if(A=!1,Mt){let T=m.clientWidth,N=m.clientHeight,R=Math.floor(T/2),B=y.aspect;y.aspect=R/N,y.updateProjectionMatrix(),b.setScissorTest(!0),b.setViewport(0,0,R,N),b.setScissor(0,0,R,N),et.st.value=se,b.render(M,y),b.setViewport(R,0,T-R,N),b.setScissor(R,0,T-R,N),et.st.value=$,b.render(M,y),b.setScissorTest(!1),b.setViewport(0,0,T,N),y.aspect=B,y.updateProjectionMatrix()}else et.st.value=$,b.render(M,y);rg(),og()}},i=_=>document.querySelector(_),t=_=>String(_??"").replace(/[&<>"']/g,T=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[T]),e=(_,T=0)=>_==null||_===""||isNaN(_)?"\u2013":Number(_).toLocaleString("en-US",{minimumFractionDigits:T,maximumFractionDigits:T}),n=_=>"SAR "+e(_),s=_=>_>=1e6?"SAR "+e(_/1e6,2)+"M":"SAR "+e(_/1e3,0)+"k",o=_=>{if(!_)return null;let[T,N,R]=_.slice(0,10).split("-").map(Number);return Date.UTC(T,N-1,R)/864e5},a=_=>new Date(_*864e5).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),l=(()=>{let _=new Date;return Date.UTC(_.getFullYear(),_.getMonth(),_.getDate())/864e5})(),c=document.createElement("i");c.style.display="none",document.body.appendChild(c);let h=_=>(c.style.color=`var(${_})`,getComputedStyle(c).color),d=_=>{let T=new ge;try{T.setStyle(_)}catch{}return T},u=_=>{let T=new ge;try{T.setStyle(_)}catch{}return T.convertLinearToSRGB()},p=i("#loadtxt"),g=i("#loadbar");async function x(_,T,N,R){let B=await fetch(_,{cache:"no-cache"});if(!B.ok)throw new Error(_+" "+B.status);let q=+B.headers.get("content-length")||0,Q=B.body.getReader(),ut=[],dt=0;for(;;){let{done:j,value:ot}=await Q.read();if(j)break;ut.push(ot),dt+=ot.length,p.textContent=`${T} \xB7 ${e(dt/1048576,1)} MB`,q&&(g.style.width=R+N*dt/q+"%")}let Y=new Uint8Array(dt),lt=0;for(let j of ut)Y.set(j,lt),lt+=j.length;if(!(Y[0]===31&&Y[1]===139)&&/\.txt$/.test(_)){let j=atob(new TextDecoder().decode(Y).trim());Y=new Uint8Array(j.length);for(let ot=0;ot<j.length;ot++)Y[ot]=j.charCodeAt(ot)}return Y[0]===31&&Y[1]===139&&(Y=new Uint8Array(await new Response(new Blob([Y]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),Y.buffer}let m=i("#stage"),f=i("#c"),b=new Yc({canvas:f,antialias:!0,logarithmicDepthBuffer:!1});b.setPixelRatio(Math.min(devicePixelRatio,2));let M=new fr,y=new Vn(45,1,.1,5e3),C=new jc(y,f);C.enableDamping=!0,C.dampingFactor=.12,C.screenSpacePanning=!0;let A=!0;C.addEventListener("change",()=>A=!0),new ResizeObserver(P).observe(m);let v=!1;new MutationObserver(S).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",S);let k=0,z=64,$,st,tt={uSec:{value:0},uBMin:{value:new D},uBMax:{value:new D}},xt="uniform float uSec; uniform vec3 uBMin; uniform vec3 uBMax; bool outBox(vec3 w){ return uSec>0.5&&(any(lessThan(w,uBMin))||any(greaterThan(w,uBMax))); }",et={st:{value:null},uPass:{value:0},uBg:{value:new ge("#fff")},uHov:{value:-1},...tt},At=`attribute float eid; uniform sampler2D st; uniform float uHov;
varying vec3 vN; varying vec3 vC; varying float vM; varying float vH; varying vec3 vW;
void main(){ int i=int(eid+0.5); vec4 s=texelFetch(st, ivec2(i%64, i/64), 0);
 float m=floor(s.a*255.0/40.0+0.5); vM=m; vH=abs(eid-uHov)<0.5?1.0:0.0;
 vC=m>1.5&&!(m>2.5&&m<3.5) ? s.rgb : color;
 vN=(modelViewMatrix*vec4(position,1.0)).xyz; vW=(modelMatrix*vec4(position,1.0)).xyz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
 if(m<0.5) gl_Position=vec4(2.0,2.0,2.0,1.0); }`,zt=`out highp vec4 oC; uniform float uPass; uniform vec3 uBg; varying vec3 vN; varying vec3 vC; varying float vM; varying float vH; varying vec3 vW;
${xt}
void main(){ if(outBox(vW)) discard; bool g=vM>2.5&&vM<4.5; if(uPass<0.5&&g) discard; if(uPass>0.5&&!g) discard;
 vec3 n=normalize(cross(dFdx(vN),dFdy(vN))); if(n.z<0.0) n=-n;
 float d=max(dot(n,normalize(vec3(0.35,0.75,0.55))),0.0); float h=0.5+0.5*n.y;
 vec3 c=vC*(0.62+0.3*d+0.14*h); float a=1.0;
 if(uSec>0.5&&!gl_FrontFacing&&!g) c=vec3(0.30,0.29,0.29);
 if(vH>0.5) c=mix(c,vec3(1.0,0.85,0.3),0.28);
 if(g){ if(vM>3.5){ a=0.55; } else { c=mix(c,uBg,0.72); a=0.22; } }
 oC=vec4(c,a); }`,Qt=new ii({glslVersion:br,vertexShader:At,fragmentShader:zt,uniforms:{...et,uPass:{value:0}},vertexColors:!0,side:Fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),Ee=new ii({glslVersion:br,vertexShader:At,fragmentShader:zt,uniforms:{...et,uPass:{value:1}},vertexColors:!0,side:Fn,transparent:!0,depthWrite:!1}),Ge={st:et.st,...tt,uInk:{value:new ge("#111")},uEA:{value:.38},uCar:{value:new ge("#c1121f")}},ht=new ii({glslVersion:br,uniforms:Ge,transparent:!0,depthWrite:!1,vertexShader:`attribute float eid; uniform sampler2D st; varying float vM; varying float vS; varying vec3 vW;
  void main(){ vW=(modelMatrix*vec4(position,1.0)).xyz; int i=int(eid+0.5); vec4 s=texelFetch(st, ivec2(i%64,i/64),0); vM=floor(s.a*255.0/40.0+0.5); vS=s.a>0.99?1.0:0.0;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); if(vM<0.5) gl_Position=vec4(2.0,2.0,2.0,1.0); }`,fragmentShader:`out highp vec4 oC; uniform vec3 uInk; uniform float uEA; varying float vM; varying float vS; varying vec3 vW;
  ${xt}
  void main(){ if(outBox(vW)) discard; float a=(vM>3.5&&vM<4.5)?0.35:((vM>2.5&&vM<3.5)?0.06:uEA); oC=vec4(uInk,a); }`}),St,$t,Pt=!0,ie={value:null},Be=`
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
`,oe=new Os({vertexColors:!0,flatShading:!0,side:Fn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});oe.onBeforeCompile=_=>{_.uniforms.st=et.st,_.uniforms.mt=ie,_.uniforms.uHov=et.uHov,Object.assign(_.uniforms,tt),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float eid; uniform sampler2D st; uniform sampler2D mt; uniform float uHov; varying vec3 vWP; varying vec4 vS; varying float vMat; varying float vHv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
int ii=int(eid+0.5); vS=texelFetch(st,ivec2(ii%64,ii/64),0); vMat=texelFetch(mt,ivec2(ii%64,ii/64),0).r*255.0; vHv=abs(eid-uHov)<0.5?1.0:0.0;
vWP=(modelMatrix*vec4(position,1.0)).xyz;`).replace("#include <project_vertex>",`#include <project_vertex>
float mmv=floor(vS.a*255.0/40.0+0.5); if(mmv<0.5||(mmv>2.5&&mmv<4.5)) gl_Position=vec4(2.0,2.0,2.0,1.0);`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec4 vS; varying float vMat; varying float vHv;
${xt}
${Be}`).replace("#include <color_fragment>",`if(outBox(vWP)) discard; float mmf=floor(vS.a*255.0/40.0+0.5); vec3 bc=(mmf>0.5&&mmf<1.5)?vColor.rgb:vS.rgb; float rgh=0.75; float mtl=0.0;
if(mmf>4.5) realMat(bc,vMat,vWP,normalize(cross(dFdx(vWP),dFdy(vWP))),rgh,mtl);
if(uSec>0.5&&!gl_FrontFacing) bc=vec3(0.30,0.29,0.29);
bc=pow(clamp(bc,0.0,1.0),vec3(2.2)); if(vHv>0.5) bc=mix(bc,vec3(1.0,0.7,0.15),0.3); diffuseColor.rgb=bc;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = rgh;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mtl;")};let ln=new ho({depthPacking:Wc,side:Fn});ln.onBeforeCompile=_=>{_.uniforms.st=et.st,Object.assign(_.uniforms,tt),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; ${xt}`).replace("#include <clipping_planes_fragment>",`if(outBox(vWP)) discard;
#include <clipping_planes_fragment>`),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float eid; uniform sampler2D st; varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.0)).xyz;`).replace("#include <project_vertex>",`#include <project_vertex>
int ii=int(eid+0.5); float ms=floor(texelFetch(st,ivec2(ii%64,ii/64),0).a*255.0/40.0+0.5); if(ms<0.5||(ms>2.5&&ms<4.5)) gl_Position=vec4(2.0,2.0,2.0,1.0);`)};let Oe=new ma(16773596,2.2);Oe.castShadow=!0,Oe.shadow.mapSize.set(4096,4096),Oe.shadow.bias=-6e-4,Oe.shadow.normalBias=0;let Re=new da(15134458,12100223,1),O=new Ce(new _r(1,1),new ca({opacity:.2}));O.rotation.x=-Math.PI/2,O.receiveShadow=!0,O.raycast=()=>{},M.add(Oe,Oe.target,Re);let jt,bt,It,xe,Bt,L,E,J,at=[],mt=new D,ct=50,Wt="P",Mt=!1,yt=!1,Yt=null,vt={},Ht={},ne=null,se=null,Vt="R",ye=null,he=null,Ie="material",V=!0,Ct=null,Z=null,it=l,Nt=-1,Lt={},_e={},en=[],Je=[],Jt={},fi=[["Reinforced concrete","#b9b3a8"],["Precast concrete","#e2d8c4"],["Plain / blinding concrete","#9a958c"],["Screed","#d2cab9"],["CMU block","#c99b68"],["Waterproofing","#55585f"],["Insulation","#e9cf5f"],["Epoxy / paint","#6f9fb5"],["Steel","#8d9aa7"],["Doors (metal)","#4f6f8f"],["Asphalt","#3e3f43"],["Base / subbase / gravel","#ad9f84"],["Excavation / backfill","#c9a878"],["Galvanised ducts, trays, pipes","#b4bdc5"],["Fire protection","#b4282c"],["PVC / CPVC pipe","#d3d6d8"],["Conduits / cable ducts","#d9823b"],["Electrical equipment","#cfd1c9"],["Lighting & devices","#f2f2ee"],["Other","#aeb3b8"],["Ground (site grading)","#d9c6a2"]],ke=_=>_.v==="A",Hi=()=>Mt?Vt==="L"?"P":"A":Wt==="P"?"P":"A",Fo=(_,T)=>yt?T==="P"?!ke(_):T==="A"?ke(_):ke(_)||!("tw"in _)&&vt[_.disc.split("_")[0]]:!0,Qi=()=>Math.min(it,Yt??it),qa=(document.querySelector("meta[name=bim-root]")||{}).content||"../projects/",Vi=[],Xa={},w={},W=null;async function nt(){let T=new URLSearchParams(location.search).get("project")||location.hash.slice(1)||null,N=JSON.parse(new TextDecoder().decode(await x(qa+"projects.json","Loading project list",0,0)));if(N.projects=N.projects.filter(rt=>!rt.placeholder),W=T?N.projects.find(rt=>rt.id===T||rt.code===T):N.projects[0],!W){p.innerHTML=`Project \u201C${t(T)}\u201D was not found. Available: `+N.projects.map(rt=>`<a href="?project=${encodeURIComponent(rt.id)}">${t(rt.name)}</a>`).join(", "),g.parentNode.remove();return}let R=qa+encodeURIComponent(W.id)+"/",B={};try{B=JSON.parse(new TextDecoder().decode(await x(R+"summary.json","Loading project summary",0,0)))}catch{}Vi=W.models.map(rt=>[rt.tag,rt.name]),Vi.forEach(([rt])=>Xa[rt]=!0),document.title=W.name+" \u2013 4D/5D report",i("#ptitle").textContent=W.name,i("#psub")&&(i("#psub").textContent=`${W.code?W.code+" \xB7 ":""}Federated model: ${Vi.map(rt=>rt[1]).join(" \xB7 ")} \u2014 linked to BOQ and ${B.schedule||"the P6 schedule"}`);let q=Vi.map(([rt])=>((B.models||[]).find(Xt=>Xt.tag===rt)||{}).bytes||1),Q=q.reduce((rt,Xt)=>rt+Xt,0),ut=q.map(rt=>rt/Q*92),dt=await Promise.all([...Vi.map(([rt,Xt],Zt)=>x(`${R}m_${rt}.b64.txt`,`Loading ${Xt} model`,ut[Zt],ut.slice(0,Zt).reduce((_t,ce)=>_t+ce,0))),x(R+"data.b64.txt","Loading data",8,92)]),Y=dt.pop();if(jt=JSON.parse(new TextDecoder().decode(Y)),bt=jt.els,It=jt.tasks,xe=jt.boq,k=bt.length,yt=(jt.versions||[]).includes("A"),Yt=jt.project&&jt.project.dataDate?o(jt.project.dataDate):null,yt){let rt={},Xt={};bt.forEach(Zt=>{if(ke(Zt))return;let _t=Zt.disc;rt[_t]=(rt[_t]||0)+1,"tw"in Zt&&(Xt[_t]=(Xt[_t]||0)+1)});for(let Zt in rt)vt[Zt]=(Xt[Zt]||0)/rt[Zt]>.5;Wt="C"}p.textContent="Preparing geometry\u2026",await new Promise(rt=>setTimeout(rt,20));let lt=dt.map(rt=>{let Xt=new DataView(rt),Zt=Xt.getUint32(0,!0),_t=JSON.parse(new TextDecoder().decode(new Uint8Array(rt,4,Zt))),ce=4+Zt+3&-4,fe=(Te,mi)=>{let Ts=new Te(rt,ce,mi);return ce=ce+mi*Te.BYTES_PER_ELEMENT+3&-4,Ts},Ue=fe(Uint32Array,_t.g*3),He=fe(Float32Array,_t.gV*3),rn=fe(Uint32Array,_t.gI),mn=fe(Uint32Array,_t.gE),Pi=fe(Float32Array,_t.inst*12),li=fe(Uint32Array,_t.inst*3),Xn=new Uint32Array(_t.g),Es=new Uint32Array(_t.g),os=new Uint32Array(_t.g);for(let Te=1;Te<_t.g;Te++)Xn[Te]=Xn[Te-1]+Ue[(Te-1)*3],Es[Te]=Es[Te-1]+Ue[(Te-1)*3+1],os[Te]=os[Te-1]+Ue[(Te-1)*3+2];return{H:_t,GT:Ue,GP:He,GI:rn,GE:mn,IM:Pi,IX:li,gv:Xn,gi:Es,ge:os}}),j=0,ot=0,qt=0,Tt=0;lt.forEach((rt,Xt)=>{w[Vi[Xt][0]]=Tt,rt.base=Tt,Tt+=rt.H.n;for(let Zt=0;Zt<rt.H.inst;Zt++){let _t=rt.IX[Zt*3+1];j+=rt.GT[_t*3],ot+=rt.GT[_t*3+1],qt+=rt.GT[_t*3+2]}});let Ot=new Float32Array(j*3),le=new Uint8Array(j*3),Pe=new Float32Array(j),Xe=new Uint32Array(ot),je=new Float32Array(qt*3),Pn=new Float32Array(qt),wt=new Float32Array(k*6);for(let rt=0;rt<k;rt++)wt[rt*6]=wt[rt*6+1]=wt[rt*6+2]=1e9,wt[rt*6+3]=wt[rt*6+4]=wt[rt*6+5]=-1e9;let We=0,ft=0,pt=0;for(let rt of lt)for(let Xt=0;Xt<rt.H.inst;Xt++){let Zt=rt.base+rt.IX[Xt*3],_t=rt.IX[Xt*3+1],ce=rt.IX[Xt*3+2],fe=rt.IM.subarray(Xt*12,Xt*12+12),Ue=rt.GT[_t*3],He=rt.GT[_t*3+1],rn=rt.GT[_t*3+2],mn=rt.gv[_t],Pi=rt.gi[_t],li=rt.ge[_t],Xn=ce>>16&255,Es=ce>>8&255,os=ce&255;for(let Te=0;Te<Ue;Te++){let mi=rt.GP[(mn+Te)*3],Ts=rt.GP[(mn+Te)*3+1],Hr=rt.GP[(mn+Te)*3+2],as=(We+Te)*3,Vr=fe[0]*mi+fe[3]*Ts+fe[6]*Hr+fe[9],ls=fe[1]*mi+fe[4]*Ts+fe[7]*Hr+fe[10],ws=fe[2]*mi+fe[5]*Ts+fe[8]*Hr+fe[11];Ot[as]=Vr,Ot[as+1]=ls,Ot[as+2]=ws,le[as]=Xn,le[as+1]=Es,le[as+2]=os,Pe[We+Te]=Zt;let Hn=Zt*6;Vr<wt[Hn]&&(wt[Hn]=Vr),ls<wt[Hn+1]&&(wt[Hn+1]=ls),ws<wt[Hn+2]&&(wt[Hn+2]=ws),Vr>wt[Hn+3]&&(wt[Hn+3]=Vr),ls>wt[Hn+4]&&(wt[Hn+4]=ls),ws>wt[Hn+5]&&(wt[Hn+5]=ws)}for(let Te=0;Te<He;Te++)Xe[ft+Te]=rt.GI[Pi+Te]+We;for(let Te=0;Te<rn;Te++){let mi=We+rt.GE[li+Te];je[(pt+Te)*3]=Ot[mi*3],je[(pt+Te)*3+1]=Ot[mi*3+1],je[(pt+Te)*3+2]=Ot[mi*3+2],Pn[pt+Te]=Zt}We+=Ue,ft+=He,pt+=rn}Bt=new un,Bt.setAttribute("position",new Ke(Ot,3)),Bt.setAttribute("color",new Ke(le,3,!0)),Bt.setAttribute("eid",new Ke(Pe,1)),Bt.setIndex(new Ke(Xe,1)),Bt.computeBoundsTree();let Ft=new un;Ft.setAttribute("position",new Ke(je,3)),Ft.setAttribute("eid",new Ke(Pn,1)),z=64;let re=Math.ceil(k/z);st=new Uint8Array(z*re*4),$=new Xi(st,z,re,Un),$.magFilter=$.minFilter=Dn,et.st.value=$,ne=new Uint8Array(z*re*4),se=new Xi(ne,z,re,Un),se.magFilter=se.minFilter=Dn,$t=new Uint8Array(z*re*4),St=new Xi($t,z,re,Un),St.magFilter=St.minFilter=Dn,ie.value=St,L=new Ce(Bt,Qt),L.customDepthMaterial=ln,E=new Ce(Bt,Ee),E.renderOrder=2,E.raycast=()=>{},J=new lo(Ft,ht),J.renderOrder=1,J.raycast=()=>{},M.add(L,J,E);for(let rt=0;rt<k;rt++){let Xt=rt*6;at.push(wt[Xt]>wt[Xt+3]?new Ae(new D,new D):new Ae(new D(wt[Xt],wt[Xt+1],wt[Xt+2]),new D(wt[Xt+3],wt[Xt+4],wt[Xt+5])))}Bt.computeBoundingBox(),Bt.boundingBox.getCenter(mt),ct=Bt.boundingBox.getSize(new D).length()/2,bt.forEach((rt,Xt)=>{rt.mk=Va(rt),$t[Xt*4]=rt.mk,rt.act&&(ke(rt)?_e[rt.act]||=[]:Lt[rt.act]||=[]).push(Xt)}),St.needsUpdate=!0,bt.forEach((rt,Xt)=>(ke(rt)?Je:en).push(Xt)),yt&&(i("#vseg").hidden=!1,ts());{let rt=Bt.boundingBox,Xt=rt.getSize(new D),Zt=Xt.length()/2,_t=-1e9;bt.forEach((fe,Ue)=>{(fe.mk===10||fe.mk===11)&&(_t=Math.max(_t,at[Ue].max.y))}),_t<-1e8&&(_t=rt.min.y),O.scale.set(Zt*4,Zt*4,1),O.position.set(mt.x,_t+.01,mt.z),M.add(O),Oe.target.position.copy(mt),Oe.position.copy(mt).add(new D(-.55,.75,.38).normalize().multiplyScalar(Zt*2));let ce=Oe.shadow.camera;ce.left=ce.bottom=-Zt,ce.right=ce.top=Zt,ce.near=Zt*.2,ce.far=Zt*4,ce.updateProjectionMatrix()}let kt=new Mo(b);M.environment=kt.fromScene(new Kc,.04).texture,M.environmentIntensity=.35,qn(!0),Gt(),ee(),ag(),dg(),S(),K(!0),nn(l),P(),i("#load").remove(),Mn("Click an element to see its quantities, activity and cost. Drag to orbit, right-drag to pan, scroll to zoom.",6e3)}let H,gt,Rt=i("#slider"),Dt,ae,ue=0,Kt=0,Me=!1,ze=0;Rt.addEventListener("input",()=>{es("status"),nn(+Rt.value)}),i("#play").addEventListener("click",()=>{Me||es("status"),sn(!Me)}),oi(),i("#scurve")&&new ResizeObserver(_n).observe(i("#scurve"));let Ne=()=>jt.totals&&jt.totals.bim||Kt;for(let _ of document.querySelectorAll(".seg:not(.vseg) button"))_.addEventListener("click",()=>es(_.dataset.cm));for(let _ of document.querySelectorAll("#vseg button"))_.addEventListener("click",()=>ti(_.dataset.ver));let De="sel";i("#t-sel").onclick=()=>xn("sel"),i("#t-dist").onclick=()=>xn("dist"),i("#t-area").onclick=()=>xn("area"),i("#t-fit").onclick=()=>K(!1),i("#t-clear").onclick=()=>{for(let _ of Ya)M.remove(_.obj),_.lab.remove();Ya.length=0,fn=null,Js()},i("#t-real").onclick=()=>qn(!Pt),i("#t-focus").onclick=()=>{V=!V,i("#t-focus").setAttribute("aria-pressed",V),kn()},i("#cardtoggle").onclick=()=>{let _=i("#cards").classList.toggle("open");i("#cardtoggle").setAttribute("aria-expanded",_),i("#cardtoggle").textContent=_?"Close":"Cards"};let ei;addEventListener("keydown",_=>{if(_.target.closest("input,textarea"))return;let T=_.key.toLowerCase();T==="escape"?fn?(fn=null,Js()):De!=="sel"?xn("sel"):Nr():T==="enter"&&De==="area"?Nd():T==="l"?xn("dist"):T==="a"?xn("area"):T==="s"?xn("sel"):T==="f"?K(!1):T==="r"?qn(!Pt):T==="b"&&wh(!bi)});let Cn=new ga;Cn.firstHitOnly=!1;let Lr=new te,Dr=null;f.addEventListener("pointerdown",_=>{Dr={x:_.clientX,y:_.clientY,t:performance.now()}}),f.addEventListener("pointerup",_=>{if(!Dr)return;let T=Math.hypot(_.clientX-Dr.x,_.clientY-Dr.y)>5;Dr=null,!(T||_.button!==0)&&ig(_)}),f.addEventListener("dblclick",_=>{if(De==="area"){Nd();return}if(De!=="sel")return;let T=Ys(_.clientX,_.clientY);T&&K(!1,at[T.i].clone().expandByScalar(1))});let $a=null;f.addEventListener("pointermove",_=>{_.pointerType!=="mouse"||Dr||($a=_)});let Ya=[],fn=null,Ur=null,Zs=null,Gi=null,sg=()=>new Bs({color:Jt.carL,depthTest:!1,transparent:!0}),Fd=i("#leaders"),js=Object.assign(document.createElement("section"),{id:"b1",className:"bub"}),Ks=Object.assign(document.createElement("section"),{id:"b2",className:"bub"});js.setAttribute("aria-label","Element and quantities"),Ks.setAttribute("aria-label","Activity and cost"),m.append(js,Ks);let is={b1:null,b2:null};window.__bim={selectEl:(_,T)=>Bd(_,T),find:_=>bt.findIndex(_)};let bs=_=>"<dl>"+_.filter(T=>T&&T[1]!=null&&T[1]!==""&&T[1]!=="\u2013").map(([T,N,R])=>`<dt>${t(T)}</dt><dd>${R?N:t(N)}</dd>`).join("")+"</dl>",Fr=(_,T,N)=>`<header data-b="${N}"><div class="mtabs"><button data-tab="b1" aria-pressed="${N==="b1"}">${Z.kind==="el"?"Element":"Quantities"}</button><button data-tab="b2" aria-pressed="${N==="b2"}">Activity &amp; cost</button></div><div><div class="eb">${t(_)}</div><h3>${t(T)}</h3></div><button class="x" aria-label="Close" data-close>\xD7</button></header>`,Ob=_=>_==null?null:e(_/1e3,2)+" m",Od=_=>{let T=It[_];if(!T)return"";let N=o(T.ps),R=o(T.pf),[B,q]=it>R?["Complete (planned)","#6b7280"]:it>=N?["In progress (planned)","var(--pru)"]:["Not started","#9aa0a8"];return`<span class="pill" style="background:${q}">${B}</span>`};for(let _ of[js,Ks])_.addEventListener("click",T=>{let N=T.target.closest("[data-act]");if(N){Sh(N.dataset.act);return}T.target.closest("[data-close]")&&(ye&&(ye=null,he=null,kn()),Nr());let R=T.target.closest("[data-tab]");R&&(m.dataset.tab=R.dataset.tab)}),_.addEventListener("pointerdown",T=>{if(!T.target.closest("header")||T.target.closest("button")||innerWidth<=700)return;T.preventDefault();let R=_.id,B=T.clientX,q=T.clientY,Q={...is[R]||{x:parseFloat(_.style.left)-pi.x,y:parseFloat(_.style.top)-pi.y}},ut=Y=>{is[R]={x:Q.x+Y.clientX-B,y:Q.y+Y.clientY-q},A=!0},dt=()=>{removeEventListener("pointermove",ut),removeEventListener("pointerup",dt)};addEventListener("pointermove",ut),addEventListener("pointerup",dt)});let pi={x:0,y:0},bi=!1,Rn=new Ae,ai=new Ae,Ms=new _a(Rn,741258);Ms.material.depthTest=!1,Ms.material.transparent=!0,Ms.material.opacity=.7,Ms.renderOrder=12,Ms.visible=!1,Ms.raycast=()=>{},M.add(Ms);let Th=[["x","X"],["z","Y"],["y","Height"]];i("#t-sec").onclick=()=>wh(!bi),i("#secclose").onclick=()=>wh(!1),i("#secreset").onclick=()=>{Rn.copy(ai),Ss()},i("#secshow").onchange=Ss,i("#secfit").onclick=()=>{if(!Z)return;let _=new Ae;Z.ids.forEach(T=>_.union(at[T])),_.expandByScalar(1),Rn.copy(_.intersect(ai.clone())),Ss(),K(!1,Rn.clone())},i("#seclevel").onclick=()=>{let _=C.target.y;Rn.copy(ai),Rn.max.y=Math.max(ai.min.y+.1,_+1.2),Ss()};let pe=[],ss={},lg=!0,cn={base:"#4a72ab",act:"#12857c",baseL:"#1f3b63",actL:"#0b5f58",eqp:"#c98a2b"},Za=["#1f3b63","#4a72ab","#9cb6d8","#c98a2b","#e6bd6e","#8c5aa8","#c3a4d6","#3f8f5a","#93c9a3","#c4584a","#e9a197","#5aa3a0","#a8d4d1","#a8892f","#6b6b6b","#b0b0b0","#7a3b2e","#2f6d8c","#d4c24a","#5e4b8b"],kd=["#1f3b63","#4a72ab","#c98a2b","#8c5aa8","#3f8f5a","#c4584a","#7f9bbf","#a8892f","#5aa3a0","#6b6b6b"],hg=_=>pe.findIndex(T=>_>=T.d0&&_<T.d1),Or=_=>{let T=0;return _.map(N=>T+=N)},ug=_=>_.map((T,N)=>Yt!=null&&pe[N]&&pe[N].d0>Yt?null:T),zd=(_,T)=>yt?{name:"Actual (Live)",color:cn.act,v:_.map(N=>N||0),fmt:T}:{name:"Actual",color:cn.act,v:pe.map(()=>0),pending:!0},Ah=(_,T)=>yt?_.map((N,R)=>({name:N.name,color:N.color,v:N.vA.map(B=>B||0),stack:"a",fmt:T,act:1,ls:R})):[{name:"Actual",color:cn.act,v:pe.map(()=>0),pending:!0}],Ja=(_,T,N,R)=>yt?`<div class="act"><span>Actual ${_}</span><b>${N(T)}</b><small>${t(R||"to data date "+a(Yt))}</small></div>`:`<div class="pend"><span>Actual ${_}</span><b>Pending</b><small>none recorded</small></div>`,Hd=_=>{if(!(_>0))return 1;let T=_/4,N=10**Math.floor(Math.log10(T));for(let R of[1,2,2.5,5,10])if(T<=R*N)return R*N*4;return 40*N},kr=_=>Math.abs(_)>=1e6?e(_/1e6,1)+"M":Math.abs(_)>=1e4?e(_/1e3,0)+"k":Math.abs(_)>=1e3?e(_/1e3,1)+"k":e(_,_<10&&_%1?1:0),Gd={},Ch=_=>_.map(([T,N,R])=>`<span><i style="background:${T}${R?";height:2px":""}"></i>${t(N)}</span>`).join(""),Qs=(_,T)=>_.map(([N,R])=>`<option value="${t(N)}"${N===T?" selected":""}>${t(R)}</option>`).join(""),X={},Wd={},Ka=(_,T)=>T==="L"?!!(_.rl&&Object.keys(_.rl).length):!!(_.re&&Object.keys(_.re).length);document.addEventListener("click",_=>{let T=_.target.closest("button[data-refiso]");T&&(_.stopPropagation(),fg(T.dataset.refiso))},!0);let pg={},Mi=-1,qd=null;i("#dl-x").onclick=tl,i("#dl-f").addEventListener("change",_=>{let T=_.target.dataset.k;if(!T)return;X[T]=_.target.value;let N={ltr:"#sel-ltr",lwp:"#sel-lwp",lab:"#sel-lab",etr:"#sel-etr",ewp:"#sel-ewp",eq:"#sel-eq"}[T];i(N)&&(i(N).value=X[T]),T==="ltr"&&Qa("L",X[T]),T==="etr"&&Qa("P",X[T]);let R=_.currentTarget.dataset.kind,B=Mi;pn();let q=R==="lab"?X.openLab:R==="eq"?X.openEq:null;q&&q(B)}),i("#daily").addEventListener("click",_=>{_.target.id==="daily"&&tl();let T=_.target.closest("[data-act]");T&&(tl(),Sh(T.dataset.act))}),i("#dl-prev").onclick=()=>{Mi>0&&rs(Mi-1)},i("#dl-next").onclick=()=>{Mi<pe.length-1&&rs(Mi+1)},addEventListener("keydown",_=>{if(!(Mi<0)){if(_.key==="Escape")tl();else if(_.key==="ArrowLeft"&&Mi>0)rs(Mi-1);else if(_.key==="ArrowRight"&&Mi<pe.length-1)rs(Mi+1);else return;_.stopPropagation()}},!0);let kb=_=>((jt.resources||{}).items||{})[_]&&jt.resources.items[_].unit||"",el=i(".main"),Ri=340;try{Ri=+localStorage.getItem("bim-cw")||340}catch{}let Xd=()=>tr(Ri>520?340:el.clientWidth*.62);i("#cwbtn").onclick=Xd,i("#rsz").ondblclick=Xd,i("#rsz").addEventListener("pointerdown",_=>{_.preventDefault();let T=i("#rsz");T.classList.add("on"),T.setPointerCapture(_.pointerId);let N=B=>tr(el.getBoundingClientRect().right-B.clientX-3,!1),R=()=>{T.classList.remove("on"),T.removeEventListener("pointermove",N),T.removeEventListener("pointerup",R),tr(Ri)};T.addEventListener("pointermove",N),T.addEventListener("pointerup",R)}),i("#rsz").addEventListener("keydown",_=>{_.key==="ArrowLeft"?(tr(Ri+40),_.preventDefault()):_.key==="ArrowRight"&&(tr(Ri-40),_.preventDefault())}),tr(Ri,!1),addEventListener("resize",()=>tr(Ri,!1));let zb=0;requestAnimationFrame($d),nt().catch(_=>{p.textContent="Could not load the model: "+_.message,console.error(_)})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
