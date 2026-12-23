var kc="169";var cf=0,Ch=1,hf=2;var Ou=1,Gc=2,li=3,Di=0,pn=1,Ht=2,Pi=0,Vs=1,No=2,Ph=3,Ih=4,uf=5,ss=100,df=101,ff=102,pf=103,mf=104,gf=200,xf=201,yf=202,_f=203,pl=204,ml=205,vf=206,Mf=207,Ef=208,bf=209,Sf=210,wf=211,Tf=212,Af=213,Rf=214,gl=0,xl=1,yl=2,Ys=3,_l=4,vl=5,Ml=6,El=7,Bu=0,Cf=1,Pf=2,Ii=0,If=1,Lf=2,Df=3,Vc=4,Uf=5,Nf=6,Ff=7;var Hu=300,Zs=301,$s=302,bl=303,Sl=304,da=306,Ks=1e3,os=1001,wl=1002,En=1003,Of=1004;var Qr=1005;var zn=1006,Ia=1007;var as=1008;var ui=1009,zu=1010,ku=1011,Rr=1012,Wc=1013,ls=1014,jn=1015,Hr=1016,Xc=1017,qc=1018,Js=1020,Gu=35902,Vu=1021,Wu=1022,kn=1023,Xu=1024,qu=1025,Ws=1026,js=1027,Yc=1028,Zc=1029,Yu=1030,$c=1031;var Kc=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,Bl=37813,Hl=37814,zl=37815,kl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Do=36492,Yl=36494,Zl=36495,Zu=36283,$l=36284,Kl=36285,Jl=36286;var Fo=2300,jl=2301,La=2302,Lh=2400,Dh=2401,Uh=2402;var Bf=3200,Hf=3201;var $u=0,zf=1,Ri="",jt="srgb",Vi="srgb-linear",Jc="display-p3",fa="display-p3-linear",Oo="linear",Ot="srgb",Bo="rec709",Ho="p3";var Es=7680;var Nh=519,kf=512,Gf=513,Vf=514,Ku=515,Wf=516,Xf=517,qf=518,Yf=519,Ql=35044;var Fh="300 es",ci=2e3,zo=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Da=Math.PI/180,ec=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function an(n,e,t){return Math.max(e,Math.min(t,n))}function Zf(n,e){return(n%e+e)%e}function Ua(n,e,t){return(1-t)*n+t*e}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],M=s[0],p=s[3],m=s[6],w=s[1],E=s[4],S=s[7],L=s[2],P=s[5],C=s[8];return r[0]=o*M+a*w+l*L,r[3]=o*p+a*E+l*P,r[6]=o*m+a*S+l*C,r[1]=c*M+h*w+u*L,r[4]=c*p+h*E+u*P,r[7]=c*m+h*S+u*C,r[2]=d*M+f*w+x*L,r[5]=d*p+f*E+x*P,r[8]=d*m+f*S+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=u*M,e[1]=(s*c-h*i)*M,e[2]=(a*i-s*o)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Na.makeScale(e,t)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Na=new dt;function Ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=ko("canvas");return n.style.display="block",n}var Oh={};function Uo(n){n in Oh||(Oh[n]=!0,console.warn(n))}function Kf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Jf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Bh=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hh=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[Vi]:{transfer:Oo,primaries:Bo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[jt]:{transfer:Ot,primaries:Bo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[fa]:{transfer:Oo,primaries:Ho,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Hh),fromReference:n=>n.applyMatrix3(Bh)},[Jc]:{transfer:Ot,primaries:Ho,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Hh),fromReference:n=>n.applyMatrix3(Bh).convertLinearToSRGB()}},Qf=new Set([Vi,fa]),At={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Qf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=fr[e].toReference,s=fr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return fr[n].primaries},getTransfer:function(n){return n===Ri?Oo:fr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(fr[e].luminanceCoefficients)}};function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,tc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=ko("canvas")),bs.width=e.width,bs.height=e.height;let i=bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,bn=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=os,s=os,r=zn,o=as,a=kn,l=ui,c=n.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=hi(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Hu;bn.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(f+1)/2,L=(m+1)/2,P=(h+d)/4,C=(u+M)/4,D=(x+p)/4;return E>S&&E>L?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=P/i,r=C/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=P/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=D/r),this.set(i,s,r,t),this}let w=Math.sqrt((p-x)*(p-x)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-x)/w,this.y=(u-M)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Ui{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends nc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vo=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],M=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=M;return}if(u!==M||l!==d||c!==f||h!==x){let p=1-a,m=l*d+c*f+h*x+u*M,w=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let L=Math.sqrt(E),P=Math.atan2(L,m*w);p=Math.sin(p*P)/L,a=Math.sin(a*P)/L}let S=a*w;if(l=l*p+d*S,c=c*p+f*S,h=h*p+x*S,u=u*p+M*S,p===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-a*f,e[t+2]=c*x+h*f+a*d-l*u,e[t+3]=h*x-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new U,zh=new Ni,fi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),to.subVectors(this.max,pr),Ss.subVectors(e.a,pr),ws.subVectors(e.b,pr),Ts.subVectors(e.c,pr),Ei.subVectors(ws,Ss),bi.subVectors(Ts,ws),Ji.subVectors(Ss,Ts);let t=[0,-Ei.z,Ei.y,0,-bi.z,bi.y,0,-Ji.z,Ji.y,Ei.z,0,-Ei.x,bi.z,0,-bi.x,Ji.z,0,-Ji.x,-Ei.y,Ei.x,0,-bi.y,bi.x,0,-Ji.y,Ji.x,0];return!Ha(t,Ss,ws,Ts,to)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,Ss,ws,Ts,to))?!1:(no.crossVectors(Ei,bi),t=[no.x,no.y,no.z],Ha(t,Ss,ws,Ts,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ii=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,eo=new fi,Ss=new U,ws=new U,Ts=new U,Ei=new U,bi=new U,Ji=new U,pr=new U,to=new U,no=new U,ji=new U;function Ha(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ji.fromArray(n,r);let a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),h=i.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var np=new fi,mr=new U,za=new U,cs=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(za)),this.expandByPoint(mr.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new U,ka=new U,io=new U,Si=new U,Ga=new U,so=new U,Va=new U,Wo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ka.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(ka);let r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=Si.dot(this.direction),l=-Si.dot(io),c=Si.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let M=1/h;u*=M,d*=M,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(io,d),f}intersectSphere(e,t){si.subVectors(e.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,s,r){Ga.subVectors(t,e),so.subVectors(i,e),Va.crossVectors(Ga,so);let o=this.direction.dot(Va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);let l=a*this.direction.dot(so.crossVectors(Si,so));if(l<0)return null;let c=a*this.direction.dot(Ga.cross(Si));if(c<0||l+c>o)return null;let h=-a*Si.dot(Va);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,x,M,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,x,M,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,x,M,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,M=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-M*c,t[9]=-a*l,t[2]=M-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,M=c*u;t[0]=d+M*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,M=c*u;t[0]=d-M*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=M-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,M=a*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,M=a*c;t[0]=l*h,t[4]=M-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-M*u}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,M=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),wi.crossVectors(i,wn),wi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),wi.crossVectors(i,wn)),wi.normalize(),ro.crossVectors(wn,wi),s[0]=wi.x,s[4]=ro.x,s[8]=wn.x,s[1]=wi.y,s[5]=ro.y,s[9]=wn.y,s[2]=wi.z,s[6]=ro.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],M=i[6],p=i[10],m=i[14],w=i[3],E=i[7],S=i[11],L=i[15],P=s[0],C=s[4],D=s[8],q=s[12],g=s[1],v=s[5],W=s[9],k=s[13],G=s[2],ne=s[6],Z=s[10],pe=s[14],j=s[3],ye=s[7],Ce=s[11],Ee=s[15];return r[0]=o*P+a*g+l*G+c*j,r[4]=o*C+a*v+l*ne+c*ye,r[8]=o*D+a*W+l*Z+c*Ce,r[12]=o*q+a*k+l*pe+c*Ee,r[1]=h*P+u*g+d*G+f*j,r[5]=h*C+u*v+d*ne+f*ye,r[9]=h*D+u*W+d*Z+f*Ce,r[13]=h*q+u*k+d*pe+f*Ee,r[2]=x*P+M*g+p*G+m*j,r[6]=x*C+M*v+p*ne+m*ye,r[10]=x*D+M*W+p*Z+m*Ce,r[14]=x*q+M*k+p*pe+m*Ee,r[3]=w*P+E*g+S*G+L*j,r[7]=w*C+E*v+S*ne+L*ye,r[11]=w*D+E*W+S*Z+L*Ce,r[15]=w*q+E*k+S*pe+L*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],M=e[7],p=e[11],m=e[15];return x*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+M*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],M=e[13],p=e[14],m=e[15],w=u*p*c-M*d*c+M*l*f-a*p*f-u*l*m+a*d*m,E=x*d*c-h*p*c-x*l*f+o*p*f+h*l*m-o*d*m,S=h*M*c-x*u*c+x*a*f-o*M*f-h*a*m+o*u*m,L=x*u*l-h*M*l-x*a*d+o*M*d+h*a*p-o*u*p,P=t*w+i*E+s*S+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return e[0]=w*C,e[1]=(M*d*r-u*p*r-M*s*f+i*p*f+u*s*m-i*d*m)*C,e[2]=(a*p*r-M*l*r+M*s*c-i*p*c-a*s*m+i*l*m)*C,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*C,e[4]=E*C,e[5]=(h*p*r-x*d*r+x*s*f-t*p*f-h*s*m+t*d*m)*C,e[6]=(x*l*r-o*p*r-x*s*c+t*p*c+o*s*m-t*l*m)*C,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*C,e[8]=S*C,e[9]=(x*u*r-h*M*r-x*i*f+t*M*f+h*i*m-t*u*m)*C,e[10]=(o*M*r-x*a*r+x*i*c-t*M*c-o*i*m+t*a*m)*C,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*C,e[12]=L*C,e[13]=(h*M*s-x*u*s+x*i*d-t*M*d-h*i*p+t*u*p)*C,e[14]=(x*a*s-o*M*s-x*i*l+t*M*l+o*i*p-t*a*p)*C,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,M=o*h,p=o*u,m=a*u,w=l*c,E=l*h,S=l*u,L=i.x,P=i.y,C=i.z;return s[0]=(1-(M+m))*L,s[1]=(f+S)*L,s[2]=(x-E)*L,s[3]=0,s[4]=(f-S)*P,s[5]=(1-(d+m))*P,s[6]=(p+w)*P,s[7]=0,s[8]=(x+E)*C,s[9]=(p-w)*C,s[10]=(1-(d+M))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ci){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,x;if(a===ci)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ci){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,x,M;if(a===ci)x=(o+r)*u,M=-2*u;else if(a===zo)x=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},As=new U,On=new Ut,ip=new U(0,0,0),sp=new U(1,1,1),wi=new U,ro=new U,wn=new U,kh=new Ut,Gh=new Ni,Qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,Vh=new U,Rs=new Ni,ri=new Ut,oo=new U,gr=new U,op=new U,ap=new Ni,Wh=new U(1,0,0),Xh=new U(0,1,0),qh=new U(0,0,1),Yh={type:"added"},lp={type:"removed"},Cs={type:"childadded",child:null},Wa={type:"childremoved",child:null},$t=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Qn,i=new Ni,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new dt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(gr,oo,this.up):ri.lookAt(oo,gr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(ri),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Wa.child=e,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};$t.DEFAULT_UP=new U(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new U,oi=new U,Xa=new U,ai=new U,Ps=new U,Is=new U,Zh=new U,qa=new U,Ya=new U,Za=new U,$a=new Dt,Ka=new Dt,Ja=new Dt,Ci=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bn.subVectors(e,t),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Bn.subVectors(s,t),oi.subVectors(i,t),Xa.subVectors(e,t);let o=Bn.dot(Bn),a=Bn.dot(oi),l=Bn.dot(Xa),c=oi.dot(oi),h=oi.dot(Xa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return $a.setScalar(0),Ka.setScalar(0),Ja.setScalar(0),$a.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,i),Ja.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($a,r.x),o.addScaledVector(Ka,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(e,t,i,s){return Bn.subVectors(i,t),oi.subVectors(e,t),Bn.cross(oi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,i),Is.subVectors(r,i),qa.subVectors(e,i);let l=Ps.dot(qa),c=Is.dot(qa);if(l<=0&&c<=0)return t.copy(i);Ya.subVectors(e,s);let h=Ps.dot(Ya),u=Is.dot(Ya);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ps,o);Za.subVectors(e,r);let f=Ps.dot(Za),x=Is.dot(Za);if(x>=0&&f<=x)return t.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Is,a);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return Zh.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Zh,a);let m=1/(p+M+d);return o=M*m,a=d*m,t.copy(i).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ao={h:0,s:0,l:0};function ja(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=Zf(e,1),t=an(t,0,1),i=an(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ja(o,r,e+1/3),this.g=ja(o,r,e),this.b=ja(o,r,e-1/3)}return At.toWorkingColorSpace(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=ju[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=Fa(e.r),this.g=Fa(e.g),this.b=Fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return At.fromWorkingColorSpace(fn.copy(this),e),Math.round(an(fn.r*255,0,255))*65536+Math.round(an(fn.g*255,0,255))*256+Math.round(an(fn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=jt){At.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ao);let i=Ua(Ti.h,ao.h,t),s=Ua(Ti.s,ao.s,t),r=Ua(Ti.l,ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new at;at.NAMES=ju;var cp=0,Fi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Vs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pl&&(i.blendSrc=this.blendSrc),this.blendDst!==ml&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new U,lo=new fe,Mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ql,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var Xo=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},hp=0,Pn=new Ut,Qa=new $t,Ls=new U,Tn=new fi,xr=new fi,sn=new U,rn=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ju(e)?qo:Xo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new xt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Tn.min,xr.min),Tn.expandByPoint(sn),sn.addVectors(Tn.max,xr.max),Tn.expandByPoint(sn)):(Tn.expandByPoint(xr.min),Tn.expandByPoint(xr.max))}Tn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(e,c),sn.add(Ls)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new U,l[D]=new U;let c=new U,h=new U,u=new U,d=new fe,f=new fe,x=new fe,M=new U,p=new U;function m(D,q,g){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,q),u.fromBufferAttribute(i,g),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,q),x.fromBufferAttribute(r,g),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let v=1/(f.x*x.y-x.x*f.y);isFinite(v)&&(M.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(v),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(v),a[D].add(M),a[q].add(M),a[g].add(M),l[D].add(p),l[q].add(p),l[g].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,q=w.length;D<q;++D){let g=w[D],v=g.start,W=g.count;for(let k=v,G=v+W;k<G;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new U,S=new U,L=new U,P=new U;function C(D){L.fromBufferAttribute(s,D),P.copy(L);let q=a[D];E.copy(q),E.sub(L.multiplyScalar(L.dot(q))).normalize(),S.crossVectors(P,q);let v=S.dot(l[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,v)}for(let D=0,q=w.length;D<q;++D){let g=w[D],v=g.start,W=g.count;for(let k=v,G=v+W;k<G;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),M=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new Mn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Ut,Qi=new Wo,co=new cs,Kh=new U,ho=new U,uo=new U,fo=new U,el=new U,po=new U,Jh=new U,mo=new U,N=class extends $t{constructor(e=new rn,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(el.fromBufferAttribute(u,e),o?po.addScaledVector(el,h):po.addScaledVector(el.sub(t),h))}t.add(po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(co.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(co,Kh)===null||Qi.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&($h.copy(r).invert(),Qi.copy(e.ray).applyMatrix4($h),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){let p=d[x],m=o[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=w,L=E;S<L;S+=3){let P=a.getX(S),C=a.getX(S+1),D=a.getX(S+2);s=go(this,m,e,i,c,h,u,P,C,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let p=x,m=M;p<m;p+=3){let w=a.getX(p),E=a.getX(p+1),S=a.getX(p+2);s=go(this,o,e,i,c,h,u,w,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=d.length;x<M;x++){let p=d[x],m=o[p.materialIndex],w=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=w,L=E;S<L;S+=3){let P=S,C=S+1,D=S+2;s=go(this,m,e,i,c,h,u,P,C,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=x,m=M;p<m;p+=3){let w=p,E=p+1,S=p+2;s=go(this,o,e,i,c,h,u,w,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function up(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Di,a),l===null)return null;mo.copy(a),mo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:n}}function go(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ho),n.getVertexPosition(l,uo),n.getVertexPosition(c,fo);let h=up(n,e,t,i,ho,uo,fo,Jh);if(h){let u=new U;Ci.getBarycoord(Jh,ho,uo,fo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ci.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var Nt=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function x(M,p,m,w,E,S,L,P,C,D,q){let g=S/C,v=L/D,W=S/2,k=L/2,G=P/2,ne=C+1,Z=D+1,pe=0,j=0,ye=new U;for(let Ce=0;Ce<Z;Ce++){let Ee=Ce*v-k;for(let nt=0;nt<ne;nt++){let ft=nt*g-W;ye[M]=ft*w,ye[p]=Ee*E,ye[m]=G,c.push(ye.x,ye.y,ye.z),ye[M]=0,ye[p]=0,ye[m]=P>0?1:-1,h.push(ye.x,ye.y,ye.z),u.push(nt/C),u.push(1-Ce/D),pe+=1}}for(let Ce=0;Ce<D;Ce++)for(let Ee=0;Ee<C;Ee++){let nt=d+Ee+ne*Ce,ft=d+Ee+ne*(Ce+1),se=d+(Ee+1)+ne*(Ce+1),ue=d+(Ee+1)+ne*Ce;l.push(nt,ft,ue),l.push(ft,se,ue),j+=6}a.addGroup(f,j,q),f+=j,d+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=Qs(n[t]);for(let s in i)e[s]=i[s]}return e}function dp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var fp={clone:Qs,merge:vn},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Yo=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new U,jh=new fe,Qh=new fe,ln=class extends Yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ec*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Qh),t.subVectors(Qh,jh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=-90,Us=1,sc=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ds,Us,e,t);s.layers=this.layers,this.add(s);let r=new ln(Ds,Us,e,t);r.layers=this.layers,this.add(r);let o=new ln(Ds,Us,e,t);o.layers=this.layers,this.add(o);let a=new ln(Ds,Us,e,t);a.layers=this.layers,this.add(a);let l=new ln(Ds,Us,e,t);l.layers=this.layers,this.add(l);let c=new ln(Ds,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Zo=class extends bn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Zs,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Pi});r.uniforms.tEquirect.value=t;let o=new N(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=zn),new sc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},tl=new U,gp=new U,xp=new dt,Hn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=tl.subVectors(i,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(tl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xp.getNormalMatrix(e),s=this.coplanarPoint(tl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new cs,xo=new U,Pr=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],M=s[10],p=s[11],m=s[12],w=s[13],E=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,p-f,S-m).normalize(),i[1].setComponents(l+r,d+c,p+f,S+m).normalize(),i[2].setComponents(l+o,d+h,p+x,S+w).normalize(),i[3].setComponents(l-o,d-h,p-x,S-w).normalize(),i[4].setComponents(l-a,d-u,p-M,S-E).normalize(),t===ci)i[5].setComponents(l+a,d+u,p+M,S+E).normalize();else if(t===zo)i[5].setComponents(a,u,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ed(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function yp(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],M=u[f];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let M=u[f];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var on=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],x=[],M=[],p=[];for(let m=0;m<h;m++){let w=m*d-o;for(let E=0;E<c;E++){let S=E*u-r;x.push(S,-w,0),M.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let E=w+c*m,S=w+c*(m+1),L=w+1+c*(m+1),P=w+1+c*m;f.push(E,S,P),f.push(S,L,P)}this.setIndex(f),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(M,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},_p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`struct PhysicalMaterial {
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
}`,y0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:_p,alphahash_pars_fragment:vp,alphamap_fragment:Mp,alphamap_pars_fragment:Ep,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:Hp,color_pars_vertex:zp,color_vertex:kp,common:Gp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:$p,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:y0,lights_fragment_maps:_0,lights_fragment_end:v0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:S0,map_fragment:w0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:H0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:$0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:xm,background_vert:ym,background_frag:_m,backgroundCube_vert:vm,backgroundCube_frag:Mm,cube_vert:Em,cube_frag:bm,depth_vert:Sm,depth_frag:wm,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Im,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:Hm,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:Zm,shadow_frag:$m,sprite_vert:Km,sprite_frag:Jm},Se={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Kn={basic:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new at(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:vn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:vn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:vn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new at(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:vn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:vn([Se.points,Se.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:vn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:vn([Se.common,Se.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:vn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:vn([Se.sprite,Se.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:vn([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:vn([Se.lights,Se.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Kn.physical={uniforms:vn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var yo={r:0,b:0,g:0},ts=new Qn,jm=new Ut;function Qm(n,e,t,i,s,r,o){let a=new at(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function M(w){let E=!1,S=x(w);S===null?m(a,l):S&&S.isColor&&(m(S,1),E=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,E){let S=x(E);S&&(S.isCubeTexture||S.mapping===da)?(h===void 0&&(h=new N(new Nt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Qs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(E.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jm.makeRotationFromEuler(ts)),h.material.toneMapped=At.getTransfer(S.colorSpace)!==Ot,(u!==S||d!==S.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new N(new on(2,2),new In({name:"BackgroundMaterial",uniforms:Qs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=At.getTransfer(S.colorSpace)!==Ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,E){w.getRGB(yo,Qu(n)),i.buffers.color.setClear(yo.r,yo.g,yo.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),l=E,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:M,addToRenderList:p}}function eg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(g,v,W,k,G){let ne=!1,Z=u(k,W,v);r!==Z&&(r=Z,c(r.object)),ne=f(g,k,W,G),ne&&x(g,k,W,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,S(g,v,W,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,v,W){let k=W.wireframe===!0,G=i[g.id];G===void 0&&(G={},i[g.id]=G);let ne=G[v.id];ne===void 0&&(ne={},G[v.id]=ne);let Z=ne[k];return Z===void 0&&(Z=d(l()),ne[k]=Z),Z}function d(g){let v=[],W=[],k=[];for(let G=0;G<t;G++)v[G]=0,W[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:W,attributeDivisors:k,object:g,attributes:{},index:null}}function f(g,v,W,k){let G=r.attributes,ne=v.attributes,Z=0,pe=W.getAttributes();for(let j in pe)if(pe[j].location>=0){let Ce=G[j],Ee=ne[j];if(Ee===void 0&&(j==="instanceMatrix"&&g.instanceMatrix&&(Ee=g.instanceMatrix),j==="instanceColor"&&g.instanceColor&&(Ee=g.instanceColor)),Ce===void 0||Ce.attribute!==Ee||Ee&&Ce.data!==Ee.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function x(g,v,W,k){let G={},ne=v.attributes,Z=0,pe=W.getAttributes();for(let j in pe)if(pe[j].location>=0){let Ce=ne[j];Ce===void 0&&(j==="instanceMatrix"&&g.instanceMatrix&&(Ce=g.instanceMatrix),j==="instanceColor"&&g.instanceColor&&(Ce=g.instanceColor));let Ee={};Ee.attribute=Ce,Ce&&Ce.data&&(Ee.data=Ce.data),G[j]=Ee,Z++}r.attributes=G,r.attributesNum=Z,r.index=k}function M(){let g=r.newAttributes;for(let v=0,W=g.length;v<W;v++)g[v]=0}function p(g){m(g,0)}function m(g,v){let W=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;W[g]=1,k[g]===0&&(n.enableVertexAttribArray(g),k[g]=1),G[g]!==v&&(n.vertexAttribDivisor(g,v),G[g]=v)}function w(){let g=r.newAttributes,v=r.enabledAttributes;for(let W=0,k=v.length;W<k;W++)v[W]!==g[W]&&(n.disableVertexAttribArray(W),v[W]=0)}function E(g,v,W,k,G,ne,Z){Z===!0?n.vertexAttribIPointer(g,v,W,G,ne):n.vertexAttribPointer(g,v,W,k,G,ne)}function S(g,v,W,k){M();let G=k.attributes,ne=W.getAttributes(),Z=v.defaultAttributeValues;for(let pe in ne){let j=ne[pe];if(j.location>=0){let ye=G[pe];if(ye===void 0&&(pe==="instanceMatrix"&&g.instanceMatrix&&(ye=g.instanceMatrix),pe==="instanceColor"&&g.instanceColor&&(ye=g.instanceColor)),ye!==void 0){let Ce=ye.normalized,Ee=ye.itemSize,nt=e.get(ye);if(nt===void 0)continue;let ft=nt.buffer,se=nt.type,ue=nt.bytesPerElement,we=se===n.INT||se===n.UNSIGNED_INT||ye.gpuType===Wc;if(ye.isInterleavedBufferAttribute){let ge=ye.data,je=ge.stride,Ye=ye.offset;if(ge.isInstancedInterleavedBuffer){for(let Ze=0;Ze<j.locationSize;Ze++)m(j.location+Ze,ge.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ze=0;Ze<j.locationSize;Ze++)p(j.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Ze=0;Ze<j.locationSize;Ze++)E(j.location+Ze,Ee/j.locationSize,se,Ce,je*ue,(Ye+Ee/j.locationSize*Ze)*ue,we)}else{if(ye.isInstancedBufferAttribute){for(let ge=0;ge<j.locationSize;ge++)m(j.location+ge,ye.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ge=0;ge<j.locationSize;ge++)p(j.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let ge=0;ge<j.locationSize;ge++)E(j.location+ge,Ee/j.locationSize,se,Ce,Ee*ue,Ee/j.locationSize*ge*ue,we)}}else if(Z!==void 0){let Ce=Z[pe];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(j.location,Ce);break;case 3:n.vertexAttrib3fv(j.location,Ce);break;case 4:n.vertexAttrib4fv(j.location,Ce);break;default:n.vertexAttrib1fv(j.location,Ce)}}}}w()}function L(){D();for(let g in i){let v=i[g];for(let W in v){let k=v[W];for(let G in k)h(k[G].object),delete k[G];delete v[W]}delete i[g]}}function P(g){if(i[g.id]===void 0)return;let v=i[g.id];for(let W in v){let k=v[W];for(let G in k)h(k[G].object),delete k[G];delete v[W]}delete i[g.id]}function C(g){for(let v in i){let W=i[v];if(W[g.id]===void 0)continue;let k=W[g.id];for(let G in k)h(k[G].object),delete k[G];delete W[g.id]}}function D(){q(),o=!0,r!==s&&(r=s,c(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:q,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function tg(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let x=0;for(let M=0;M<u;M++)x+=h[M];for(let M=0;M<d.length;M++)t.update(x,i,d[M])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ng(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ui&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==jn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let C=e.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:P}}function ig(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hn,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let w=r?0:i,E=w*4,S=m.clippingState||null;l.value=S,S=h(x,d,E,f);for(let L=0;L!==E;++L)S[L]=t[L];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,x!==!0||p===null){let m=f+M*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,S=f;E!==M;++E,S+=4)o.copy(u[E]).applyMatrix4(w,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function sg(n){let e=new WeakMap;function t(o,a){return a===bl?o.mapping=Zs:a===Sl&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===Sl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $o=class extends Yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,eu=[.125,.215,.35,.446,.526,.582],rs=20,nl=new $o,tu=new at,il=null,sl=0,rl=0,ol=!1,is=(1+Math.sqrt(5))/2,Ns=1/is,nu=[new U(-is,Ns,0),new U(is,Ns,0),new U(-Ns,0,is),new U(Ns,0,is),new U(0,is,-Ns),new U(0,is,Ns),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=ol,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Hr,format:kn,colorSpace:Vi,depthBuffer:!1},s=iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,e,t)}return s}_compileMaterial(e){let t=new N(this._lodPlanes[0],e);this._renderer.compile(t,nl)}_sceneToCubeUV(e,t,i,s){let a=new ln(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(tu),h.toneMapping=Ii,h.autoClear=!1;let f=new yt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),x=new N(new Nt,f),M=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,M=!0):(f.color.copy(tu),M=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let E=this._cubeSize;_o(s,w*E,m>2?E:0,E,E),h.setRenderTarget(s),M&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zs||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new N(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;_o(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,nl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nu[(s-r-1)%nu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new N(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),M=r/x,p=isFinite(r)?1+Math.floor(h*M):rs;p>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);let m=[],w=0;for(let C=0;C<rs;++C){let D=C/M,q=Math.exp(-D*D/2);m.push(q),C===0?w+=q:C<p&&(w+=2*q)}for(let C=0;C<m.length;C++)m[C]=m[C]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=x,d.mipInt.value=E-i;let S=this._sizeLods[s],L=3*S*(s>E-ks?s-E+ks:0),P=4*(this._cubeSize-S);_o(t,L,P,3*S,2*S),l.setRenderTarget(t),l.render(u,nl)}};function rg(n){let e=[],t=[],i=[],s=n,r=n-ks+1+eu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ks?l=eu[o-n+ks-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,M=3,p=2,m=1,w=new Float32Array(M*x*f),E=new Float32Array(p*x*f),S=new Float32Array(m*x*f);for(let P=0;P<f;P++){let C=P%3*2/3-1,D=P>2?0:-1,q=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];w.set(q,M*x*P),E.set(d,p*x*P);let g=[P,P,P,P,P,P];S.set(g,m*x*P)}let L=new rn;L.setAttribute("position",new Mn(w,M)),L.setAttribute("uv",new Mn(E,p)),L.setAttribute("faceIndex",new Mn(S,m)),e.push(L),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function iu(n,e,t){let i=new di(n,e,t);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function og(n,e,t){let i=new Float32Array(rs),s=new U(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function su(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ru(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function ag(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===bl||l===Sl,h=l===Zs||l===$s;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ko(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ko(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function lg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Uo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cg(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let M=d.morphAttributes[x];for(let p=0,m=M.length;p<m;p++)e.remove(M[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)e.update(d[x],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let M=f[x];for(let p=0,m=M.length;p<m;p++)e.update(M[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,M=0;if(f!==null){let w=f.array;M=f.version;for(let E=0,S=w.length;E<S;E+=3){let L=w[E+0],P=w[E+1],C=w[E+2];d.push(L,P,P,C,C,L)}}else if(x!==void 0){let w=x.array;M=x.version;for(let E=0,S=w.length/3-1;E<S;E+=3){let L=E+0,P=E+1,C=E+2;d.push(L,P,P,C,C,L)}}else return;let p=new(Ju(d)?qo:Xo)(d,1);p.version=M;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,x){x!==0&&(n.drawElementsInstanced(i,f,r,d*o,x),t.update(f,i,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];t.update(p,i,1)}function u(d,f,x,M){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],M[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,M,0,x);let m=0;for(let w=0;w<x;w++)m+=f[w];for(let w=0;w<M.length;w++)t.update(m,i,M[w])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dg(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let q=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),M===!0&&(E=3);let S=a.attributes.position.count*E,L=1;S>e.maxTextureSize&&(L=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let P=new Float32Array(S*L*4*u),C=new Vo(P,S,L,u);C.type=jn,C.needsUpdate=!0;let D=E*4;for(let g=0;g<u;g++){let v=p[g],W=m[g],k=w[g],G=S*L*4*g;for(let ne=0;ne<v.count;ne++){let Z=ne*D;f===!0&&(s.fromBufferAttribute(v,ne),P[G+Z+0]=s.x,P[G+Z+1]=s.y,P[G+Z+2]=s.z,P[G+Z+3]=0),x===!0&&(s.fromBufferAttribute(W,ne),P[G+Z+4]=s.x,P[G+Z+5]=s.y,P[G+Z+6]=s.z,P[G+Z+7]=0),M===!0&&(s.fromBufferAttribute(k,ne),P[G+Z+8]=s.x,P[G+Z+9]=s.y,P[G+Z+10]=s.z,P[G+Z+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new fe(S,L)},i.set(a,d),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Jo=class extends bn{constructor(e,t,i,s,r,o,a,l,c,h=Ws){if(h!==Ws&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ws&&(i=ls),i===void 0&&h===js&&(i=Js),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},td=new bn,ou=new Jo(1,1),nd=new Vo,id=new ic,sd=new Zo,au=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pa(n,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function yg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;uu.set(i),n.uniformMatrix2fv(this.addr,!1,uu),en(t,i)}}function _g(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;hu.set(i),n.uniformMatrix3fv(this.addr,!1,hu),en(t,i)}}function vg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;cu.set(i),n.uniformMatrix4fv(this.addr,!1,cu),en(t,i)}}function Mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function wg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Cg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ou.compareFunction=Ku,r=ou):r=td,t.setTexture2D(e||r,s)}function Pg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||id,s)}function Ig(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sd,s)}function Lg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nd,s)}function Dg(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return yg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return Mg;case 35667:case 35671:return Eg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ug(n,e){n.uniform1fv(this.addr,e)}function Ng(n,e){let t=nr(e,this.size,2);n.uniform2fv(this.addr,t)}function Fg(n,e){let t=nr(e,this.size,3);n.uniform3fv(this.addr,t)}function Og(n,e){let t=nr(e,this.size,4);n.uniform4fv(this.addr,t)}function Bg(n,e){let t=nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hg(n,e){let t=nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zg(n,e){let t=nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kg(n,e){n.uniform1iv(this.addr,e)}function Gg(n,e){n.uniform2iv(this.addr,e)}function Vg(n,e){n.uniform3iv(this.addr,e)}function Wg(n,e){n.uniform4iv(this.addr,e)}function Xg(n,e){n.uniform1uiv(this.addr,e)}function qg(n,e){n.uniform2uiv(this.addr,e)}function Yg(n,e){n.uniform3uiv(this.addr,e)}function Zg(n,e){n.uniform4uiv(this.addr,e)}function $g(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||td,r[o])}function Kg(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||id,r[o])}function Jg(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sd,r[o])}function jg(n,e,t){let i=this.cache,s=e.length,r=pa(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nd,r[o])}function Qg(n){switch(n){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return Hg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return jg}}var oc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}},ac=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},al=/(\w+)(\])?(\[|\.)?/g;function du(n,e){n.seq.push(e),n.map[e.id]=e}function ex(n,e,t){let i=n.name,s=i.length;for(al.lastIndex=0;;){let r=al.exec(i),o=al.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){du(t,c===void 0?new oc(a,n,e):new ac(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new lc(a),du(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ex(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function fu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var tx=37297,nx=0;function ix(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function sx(n){let e=At.getPrimaries(At.workingColorSpace),t=At.getPrimaries(n),i;switch(e===t?i="":e===Ho&&t===Bo?i="LinearDisplayP3ToLinearSRGB":e===Bo&&t===Ho&&(i="LinearSRGBToLinearDisplayP3"),n){case Vi:case fa:return[i,"LinearTransferOETF"];case jt:case Jc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function pu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ix(n.getShaderSource(e),o)}else return s}function rx(n,e){let t=sx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ox(n,e){let t;switch(e){case If:t="Linear";break;case Lf:t="Reinhard";break;case Df:t="Cineon";break;case Vc:t="ACESFilmic";break;case Nf:t="AgX";break;case Ff:t="Neutral";break;case Uf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vo=new U;function ax(){At.getLuminanceCoefficients(vo);let n=vo.x.toFixed(4),e=vo.y.toFixed(4),t=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function cx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function hx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Sr(n){return n!==""}function mu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(n){return n.replace(ux,fx)}var dx=new Map;function fx(n,e){let t=ut[e];if(t===void 0){let i=dx.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return cc(t)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(n){return n.replace(px,mx)}function mx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ou?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function xx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case $s:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function _x(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bu:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case Pf:e="ENVMAP_BLENDING_ADD";break}return e}function vx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Mx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gx(t),c=xx(t),h=yx(t),u=_x(t),d=vx(t),f=lx(t),x=cx(r),M=s.createProgram(),p,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(p=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ii?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),o=cc(o),o=mu(o,t),o=gu(o,t),a=cc(a),a=mu(a,t),a=gu(a,t),o=xu(o),a=xu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=w+p+o,S=w+m+a,L=fu(s,s.VERTEX_SHADER,E),P=fu(s,s.FRAGMENT_SHADER,S);s.attachShader(M,L),s.attachShader(M,P),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function C(v){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(M).trim(),k=s.getShaderInfoLog(L).trim(),G=s.getShaderInfoLog(P).trim(),ne=!0,Z=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,L,P);else{let pe=pu(s,L,"vertex"),j=pu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+W+`
`+pe+`
`+j)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||G==="")&&(Z=!1);Z&&(v.diagnostics={runnable:ne,programLog:W,vertexShader:{log:k,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(L),s.deleteShader(P),D=new qs(s,M),q=hx(s,M)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let q;this.getAttributes=function(){return q===void 0&&C(this),q};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,tx)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=P,this}var Ex=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uc(e),t.set(e,i)),i}},uc=class{constructor(e){this.id=Ex++,this.code=e,this.usedTimes=0}};function bx(n,e,t,i,s,r,o){let a=new Cr,l=new hc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,x=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,v,W,k,G){let ne=k.fog,Z=G.geometry,pe=g.isMeshStandardMaterial?k.environment:null,j=(g.isMeshStandardMaterial?t:e).get(g.envMap||pe),ye=j&&j.mapping===da?j.image.height:null,Ce=M[g.type];g.precision!==null&&(x=s.getMaxPrecision(g.precision),x!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",x,"instead."));let Ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,nt=Ee!==void 0?Ee.length:0,ft=0;Z.morphAttributes.position!==void 0&&(ft=1),Z.morphAttributes.normal!==void 0&&(ft=2),Z.morphAttributes.color!==void 0&&(ft=3);let se,ue,we,ge;if(Ce){let Kt=Kn[Ce];se=Kt.vertexShader,ue=Kt.fragmentShader}else se=g.vertexShader,ue=g.fragmentShader,l.update(g),we=l.getVertexShaderID(g),ge=l.getFragmentShaderID(g);let je=n.getRenderTarget(),Ye=G.isInstancedMesh===!0,Ze=G.isBatchedMesh===!0,Xe=!!g.map,ce=!!g.matcap,y=!!j,re=!!g.aoMap,me=!!g.lightMap,he=!!g.bumpMap,le=!!g.normalMap,ze=!!g.displacementMap,Te=!!g.emissiveMap,R=!!g.metalnessMap,b=!!g.roughnessMap,z=g.anisotropy>0,ie=g.clearcoat>0,ae=g.dispersion>0,te=g.iridescence>0,Me=g.sheen>0,ve=g.transmission>0,Ae=z&&!!g.anisotropyMap,et=ie&&!!g.clearcoatMap,de=ie&&!!g.clearcoatNormalMap,Pe=ie&&!!g.clearcoatRoughnessMap,Ge=te&&!!g.iridescenceMap,Ke=te&&!!g.iridescenceThicknessMap,Re=Me&&!!g.sheenColorMap,it=Me&&!!g.sheenRoughnessMap,st=!!g.specularMap,Et=!!g.specularColorMap,F=!!g.specularIntensityMap,Ie=ve&&!!g.transmissionMap,K=ve&&!!g.thicknessMap,oe=!!g.gradientMap,be=!!g.alphaMap,Le=g.alphaTest>0,pt=!!g.alphaHash,Ct=!!g.extensions,Yt=Ii;g.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let gt={shaderID:Ce,shaderType:g.type,shaderName:g.name,vertexShader:se,fragmentShader:ue,defines:g.defines,customVertexShaderID:we,customFragmentShaderID:ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:x,batching:Ze,batchingColor:Ze&&G._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&G.instanceColor!==null,instancingMorph:Ye&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:je===null?n.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:Vi,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:ce,envMap:y,envMapMode:y&&j.mapping,envMapCubeUVHeight:ye,aoMap:re,lightMap:me,bumpMap:he,normalMap:le,displacementMap:f&&ze,emissiveMap:Te,normalMapObjectSpace:le&&g.normalMapType===zf,normalMapTangentSpace:le&&g.normalMapType===$u,metalnessMap:R,roughnessMap:b,anisotropy:z,anisotropyMap:Ae,clearcoat:ie,clearcoatMap:et,clearcoatNormalMap:de,clearcoatRoughnessMap:Pe,dispersion:ae,iridescence:te,iridescenceMap:Ge,iridescenceThicknessMap:Ke,sheen:Me,sheenColorMap:Re,sheenRoughnessMap:it,specularMap:st,specularColorMap:Et,specularIntensityMap:F,transmission:ve,transmissionMap:Ie,thicknessMap:K,gradientMap:oe,opaque:g.transparent===!1&&g.blending===Vs&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:Le,alphaHash:pt,combine:g.combine,mapUv:Xe&&p(g.map.channel),aoMapUv:re&&p(g.aoMap.channel),lightMapUv:me&&p(g.lightMap.channel),bumpMapUv:he&&p(g.bumpMap.channel),normalMapUv:le&&p(g.normalMap.channel),displacementMapUv:ze&&p(g.displacementMap.channel),emissiveMapUv:Te&&p(g.emissiveMap.channel),metalnessMapUv:R&&p(g.metalnessMap.channel),roughnessMapUv:b&&p(g.roughnessMap.channel),anisotropyMapUv:Ae&&p(g.anisotropyMap.channel),clearcoatMapUv:et&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(g.sheenRoughnessMap.channel),specularMapUv:st&&p(g.specularMap.channel),specularColorMapUv:Et&&p(g.specularColorMap.channel),specularIntensityMapUv:F&&p(g.specularIntensityMap.channel),transmissionMapUv:Ie&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:be&&p(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(le||z),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Xe||be),fog:!!ne,useFog:g.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ft,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&W.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&At.getTransfer(g.map.colorSpace)===Ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ht,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ct&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&g.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function w(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let W in g.defines)v.push(W),v.push(g.defines[W]);return g.isRawShaderMaterial===!1&&(E(v,g),S(v,g),v.push(n.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function E(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function S(g,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.alphaToCoverage&&a.enable(20),g.push(a.mask)}function L(g){let v=M[g.type],W;if(v){let k=Kn[v];W=fp.clone(k.uniforms)}else W=g.uniforms;return W}function P(g,v){let W;for(let k=0,G=h.length;k<G;k++){let ne=h[k];if(ne.cacheKey===v){W=ne,++W.usedTimes;break}}return W===void 0&&(W=new Mx(n,v,g,r),h.push(W)),W}function C(g){if(--g.usedTimes===0){let v=h.indexOf(g);h[v]=h[h.length-1],h.pop(),g.destroy()}}function D(g){l.remove(g)}function q(){l.dispose()}return{getParameters:m,getProgramCacheKey:w,getUniforms:L,acquireProgram:P,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:q}}function Sx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function wx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _u(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,x,M,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:M,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=M,m.group=p),e++,m}function a(u,d,f,x,M,p){let m=o(u,d,f,x,M,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,x,M,p){let m=o(u,d,f,x,M,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||wx),i.length>1&&i.sort(d||_u),s.length>1&&s.sort(d||_u)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Tx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vu,n.set(i,[o])):s>=r.length?(o=new vu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ax(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new at};break;case"SpotLight":t={position:new U,direction:new U,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Rx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cx=0;function Px(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ix(n){let e=new Ax,t=Rx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new Ut,o=new Ut;function a(c){let h=0,u=0,d=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let f=0,x=0,M=0,p=0,m=0,w=0,E=0,S=0,L=0,P=0,C=0;c.sort(Px);for(let q=0,g=c.length;q<g;q++){let v=c[q],W=v.color,k=v.intensity,G=v.distance,ne=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=W.r*k,u+=W.g*k,d+=W.b*k;else if(v.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(v.sh.coefficients[Z],k);C++}else if(v.isDirectionalLight){let Z=e.get(v);if(Z.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let pe=v.shadow,j=t.get(v);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=ne,i.directionalShadowMatrix[f]=v.shadow.matrix,w++}i.directional[f]=Z,f++}else if(v.isSpotLight){let Z=e.get(v);Z.position.setFromMatrixPosition(v.matrixWorld),Z.color.copy(W).multiplyScalar(k),Z.distance=G,Z.coneCos=Math.cos(v.angle),Z.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),Z.decay=v.decay,i.spot[M]=Z;let pe=v.shadow;if(v.map&&(i.spotLightMap[L]=v.map,L++,pe.updateMatrices(v),v.castShadow&&P++),i.spotLightMatrix[M]=pe.matrix,v.castShadow){let j=t.get(v);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=ne,S++}M++}else if(v.isRectAreaLight){let Z=e.get(v);Z.color.copy(W).multiplyScalar(k),Z.halfWidth.set(v.width*.5,0,0),Z.halfHeight.set(0,v.height*.5,0),i.rectArea[p]=Z,p++}else if(v.isPointLight){let Z=e.get(v);if(Z.color.copy(v.color).multiplyScalar(v.intensity),Z.distance=v.distance,Z.decay=v.decay,v.castShadow){let pe=v.shadow,j=t.get(v);j.shadowIntensity=pe.intensity,j.shadowBias=pe.bias,j.shadowNormalBias=pe.normalBias,j.shadowRadius=pe.radius,j.shadowMapSize=pe.mapSize,j.shadowCameraNear=pe.camera.near,j.shadowCameraFar=pe.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=ne,i.pointShadowMatrix[x]=v.shadow.matrix,E++}i.point[x]=Z,x++}else if(v.isHemisphereLight){let Z=e.get(v);Z.skyColor.copy(v.color).multiplyScalar(k),Z.groundColor.copy(v.groundColor).multiplyScalar(k),i.hemi[m]=Z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==f||D.pointLength!==x||D.spotLength!==M||D.rectAreaLength!==p||D.hemiLength!==m||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=M,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+L-P,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.directionalLength=f,D.pointLength=x,D.spotLength=M,D.rectAreaLength=p,D.hemiLength=m,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=C,i.version=Cx++)}function l(c,h){let u=0,d=0,f=0,x=0,M=0,p=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let E=c[m];if(E.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(E.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(E.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){let S=i.hemi[M];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),M++}}}return{setup:a,setupView:l,state:i}}function Mu(n){let e=new Ix(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Mu(n),e.set(s,[a])):r>=o.length?(a=new Mu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var dc=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Nx(n,e,t){let i=new Pr,s=new fe,r=new fe,o=new Dt,a=new dc({depthPacking:Hf}),l=new fc,c={},h=t.maxTextureSize,u={[Di]:pn,[pn]:Di,[Ht]:Ht},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Dx,fragmentShader:Ux}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new rn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new N(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let m=this.type;this.render=function(P,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;let q=n.getRenderTarget(),g=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Pi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=m!==li&&this.type===li,G=m===li&&this.type!==li;for(let ne=0,Z=P.length;ne<Z;ne++){let pe=P[ne],j=pe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ye=j.getFrameExtents();if(s.multiply(ye),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ye.x),s.x=r.x*ye.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ye.y),s.y=r.y*ye.y,j.mapSize.y=r.y)),j.map===null||k===!0||G===!0){let Ee=this.type!==li?{minFilter:En,magFilter:En}:{};j.map!==null&&j.map.dispose(),j.map=new di(s.x,s.y,Ee),j.map.texture.name=pe.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let Ce=j.getViewportCount();for(let Ee=0;Ee<Ce;Ee++){let nt=j.getViewport(Ee);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),W.viewport(o),j.updateMatrices(pe,Ee),i=j.getFrustum(),S(C,D,j.camera,pe,this.type)}j.isPointLightShadow!==!0&&this.type===li&&w(j,D),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(q,g,v)};function w(P,C){let D=e.update(M);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(C,null,D,d,M,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(C,null,D,f,M,null)}function E(P,C,D,q){let g=null,v=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(v!==void 0)g=v;else if(g=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=g.uuid,k=C.uuid,G=c[W];G===void 0&&(G={},c[W]=G);let ne=G[k];ne===void 0&&(ne=g.clone(),G[k]=ne,C.addEventListener("dispose",L)),g=ne}if(g.visible=C.visible,g.wireframe=C.wireframe,q===li?g.side=C.shadowSide!==null?C.shadowSide:C.side:g.side=C.shadowSide!==null?C.shadowSide:u[C.side],g.alphaMap=C.alphaMap,g.alphaTest=C.alphaTest,g.map=C.map,g.clipShadows=C.clipShadows,g.clippingPlanes=C.clippingPlanes,g.clipIntersection=C.clipIntersection,g.displacementMap=C.displacementMap,g.displacementScale=C.displacementScale,g.displacementBias=C.displacementBias,g.wireframeLinewidth=C.wireframeLinewidth,g.linewidth=C.linewidth,D.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let W=n.properties.get(g);W.light=D}return g}function S(P,C,D,q,g){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&g===li)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);let k=e.update(P),G=P.material;if(Array.isArray(G)){let ne=k.groups;for(let Z=0,pe=ne.length;Z<pe;Z++){let j=ne[Z],ye=G[j.materialIndex];if(ye&&ye.visible){let Ce=E(P,ye,q,g);P.onBeforeShadow(n,P,C,D,k,Ce,j),n.renderBufferDirect(D,null,k,Ce,P,j),P.onAfterShadow(n,P,C,D,k,Ce,j)}}}else if(G.visible){let ne=E(P,G,q,g);P.onBeforeShadow(n,P,C,D,k,ne,null),n.renderBufferDirect(D,null,k,ne,P,null),P.onAfterShadow(n,P,C,D,k,ne,null)}}let W=P.children;for(let k=0,G=W.length;k<G;k++)S(W[k],C,D,q,g)}function L(P){P.target.removeEventListener("dispose",L);for(let D in c){let q=c[D],g=P.target.uuid;g in q&&(q[g].dispose(),delete q[g])}}}var Fx={[gl]:xl,[yl]:Ml,[_l]:El,[Ys]:vl,[xl]:gl,[Ml]:yl,[El]:_l,[vl]:Ys};function Ox(n){function e(){let F=!1,Ie=new Dt,K=null,oe=new Dt(0,0,0,0);return{setMask:function(be){K!==be&&!F&&(n.colorMask(be,be,be,be),K=be)},setLocked:function(be){F=be},setClear:function(be,Le,pt,Ct,Yt){Yt===!0&&(be*=Ct,Le*=Ct,pt*=Ct),Ie.set(be,Le,pt,Ct),oe.equals(Ie)===!1&&(n.clearColor(be,Le,pt,Ct),oe.copy(Ie))},reset:function(){F=!1,K=null,oe.set(-1,0,0,0)}}}function t(){let F=!1,Ie=!1,K=null,oe=null,be=null;return{setReversed:function(Le){Ie=Le},setTest:function(Le){Le?we(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Le){K!==Le&&!F&&(n.depthMask(Le),K=Le)},setFunc:function(Le){if(Ie&&(Le=Fx[Le]),oe!==Le){switch(Le){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=Le}},setLocked:function(Le){F=Le},setClear:function(Le){be!==Le&&(n.clearDepth(Le),be=Le)},reset:function(){F=!1,K=null,oe=null,be=null}}}function i(){let F=!1,Ie=null,K=null,oe=null,be=null,Le=null,pt=null,Ct=null,Yt=null;return{setTest:function(gt){F||(gt?we(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(gt){Ie!==gt&&!F&&(n.stencilMask(gt),Ie=gt)},setFunc:function(gt,Kt,Y){(K!==gt||oe!==Kt||be!==Y)&&(n.stencilFunc(gt,Kt,Y),K=gt,oe=Kt,be=Y)},setOp:function(gt,Kt,Y){(Le!==gt||pt!==Kt||Ct!==Y)&&(n.stencilOp(gt,Kt,Y),Le=gt,pt=Kt,Ct=Y)},setLocked:function(gt){F=gt},setClear:function(gt){Yt!==gt&&(n.clearStencil(gt),Yt=gt)},reset:function(){F=!1,Ie=null,K=null,oe=null,be=null,Le=null,pt=null,Ct=null,Yt=null}}}let s=new e,r=new t,o=new i,a=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],f=null,x=!1,M=null,p=null,m=null,w=null,E=null,S=null,L=null,P=new at(0,0,0),C=0,D=!1,q=null,g=null,v=null,W=null,k=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,Z=0,pe=n.getParameter(n.VERSION);pe.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(pe)[1]),ne=Z>=1):pe.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),ne=Z>=2);let j=null,ye={},Ce=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),nt=new Dt().fromArray(Ce),ft=new Dt().fromArray(Ee);function se(F,Ie,K,oe){let be=new Uint8Array(4),Le=n.createTexture();n.bindTexture(F,Le),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pt=0;pt<K;pt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Ie+pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Le}let ue={};ue[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),we(n.DEPTH_TEST),r.setFunc(Ys),me(!1),he(Ch),we(n.CULL_FACE),y(Pi);function we(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function ge(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function je(F,Ie){return h[F]!==Ie?(n.bindFramebuffer(F,Ie),h[F]=Ie,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ie),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ye(F,Ie){let K=d,oe=!1;if(F){K=u.get(Ie),K===void 0&&(K=[],u.set(Ie,K));let be=F.textures;if(K.length!==be.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,pt=be.length;Le<pt;Le++)K[Le]=n.COLOR_ATTACHMENT0+Le;K.length=be.length,oe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,oe=!0);oe&&n.drawBuffers(K)}function Ze(F){return f!==F?(n.useProgram(F),f=F,!0):!1}let Xe={[ss]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[ff]:n.FUNC_REVERSE_SUBTRACT};Xe[pf]=n.MIN,Xe[mf]=n.MAX;let ce={[gf]:n.ZERO,[xf]:n.ONE,[yf]:n.SRC_COLOR,[pl]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[Ef]:n.DST_COLOR,[vf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[ml]:n.ONE_MINUS_SRC_ALPHA,[bf]:n.ONE_MINUS_DST_COLOR,[Mf]:n.ONE_MINUS_DST_ALPHA,[wf]:n.CONSTANT_COLOR,[Tf]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function y(F,Ie,K,oe,be,Le,pt,Ct,Yt,gt){if(F===Pi){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(we(n.BLEND),x=!0),F!==uf){if(F!==M||gt!==D){if((p!==ss||E!==ss)&&(n.blendEquation(n.FUNC_ADD),p=ss,E=ss),gt)switch(F){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case No:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,w=null,S=null,L=null,P.set(0,0,0),C=0,M=F,D=gt}return}be=be||Ie,Le=Le||K,pt=pt||oe,(Ie!==p||be!==E)&&(n.blendEquationSeparate(Xe[Ie],Xe[be]),p=Ie,E=be),(K!==m||oe!==w||Le!==S||pt!==L)&&(n.blendFuncSeparate(ce[K],ce[oe],ce[Le],ce[pt]),m=K,w=oe,S=Le,L=pt),(Ct.equals(P)===!1||Yt!==C)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Yt),P.copy(Ct),C=Yt),M=F,D=!1}function re(F,Ie){F.side===Ht?ge(n.CULL_FACE):we(n.CULL_FACE);let K=F.side===pn;Ie&&(K=!K),me(K),F.blending===Vs&&F.transparent===!1?y(Pi):y(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let oe=F.stencilWrite;o.setTest(oe),oe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ze(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(F){q!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),q=F)}function he(F){F!==cf?(we(n.CULL_FACE),F!==g&&(F===Ch?n.cullFace(n.BACK):F===hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),g=F}function le(F){F!==v&&(ne&&n.lineWidth(F),v=F)}function ze(F,Ie,K){F?(we(n.POLYGON_OFFSET_FILL),(W!==Ie||k!==K)&&(n.polygonOffset(Ie,K),W=Ie,k=K)):ge(n.POLYGON_OFFSET_FILL)}function Te(F){F?we(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+G-1),j!==F&&(n.activeTexture(F),j=F)}function b(F,Ie,K){K===void 0&&(j===null?K=n.TEXTURE0+G-1:K=j);let oe=ye[K];oe===void 0&&(oe={type:void 0,texture:void 0},ye[K]=oe),(oe.type!==F||oe.texture!==Ie)&&(j!==K&&(n.activeTexture(K),j=K),n.bindTexture(F,Ie||ue[F]),oe.type=F,oe.texture=Ie)}function z(){let F=ye[j];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ie(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(F){nt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),nt.copy(F))}function Re(F){ft.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function it(F,Ie){let K=l.get(Ie);K===void 0&&(K=new WeakMap,l.set(Ie,K));let oe=K.get(F);oe===void 0&&(oe=n.getUniformBlockIndex(Ie,F.name),K.set(F,oe))}function st(F,Ie){let oe=l.get(Ie).get(F);a.get(Ie)!==oe&&(n.uniformBlockBinding(Ie,oe,F.__bindingPointIndex),a.set(Ie,oe))}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},j=null,ye={},h={},u=new WeakMap,d=[],f=null,x=!1,M=null,p=null,m=null,w=null,E=null,S=null,L=null,P=new at(0,0,0),C=0,D=!1,q=null,g=null,v=null,W=null,k=null,nt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:we,disable:ge,bindFramebuffer:je,drawBuffers:Ye,useProgram:Ze,setBlending:y,setMaterial:re,setFlipSided:me,setCullFace:he,setLineWidth:le,setPolygonOffset:ze,setScissorTest:Te,activeTexture:R,bindTexture:b,unbindTexture:z,compressedTexImage2D:ie,compressedTexImage3D:ae,texImage2D:Pe,texImage3D:Ge,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:et,texStorage3D:de,texSubImage2D:te,texSubImage3D:Me,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ae,scissor:Ke,viewport:Re,reset:Et}}function Eu(n,e,t,i){let s=Bx(i);switch(t){case Vu:return n*e;case Xu:return n*e;case qu:return n*e*2;case Yc:return n*e/s.components*s.byteLength;case Zc:return n*e/s.components*s.byteLength;case Yu:return n*e*2/s.components*s.byteLength;case $c:return n*e*2/s.components*s.byteLength;case Wu:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Kc:return n*e*4/s.components*s.byteLength;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(n,8)*Math.max(e,8)/2;case Pl:case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Do:case Yl:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zu:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bx(n){switch(n){case ui:case zu:return{byteLength:1,components:1};case Rr:case ku:case Hr:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case ls:case Wc:case jn:return{byteLength:4,components:1};case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Hx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return f?new OffscreenCanvas(R,b):ko("canvas")}function M(R,b,z){let ie=1,ae=Te(R);if((ae.width>z||ae.height>z)&&(ie=z/Math.max(ae.width,ae.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let te=Math.floor(ie*ae.width),Me=Math.floor(ie*ae.height);u===void 0&&(u=x(te,Me));let ve=b?x(te,Me):u;return ve.width=te,ve.height=Me,ve.getContext("2d").drawImage(R,0,0,te,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+te+"x"+Me+")."),ve}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==En&&R.minFilter!==zn}function m(R){n.generateMipmap(R)}function w(R,b,z,ie,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=b;if(b===n.RED&&(z===n.FLOAT&&(te=n.R32F),z===n.HALF_FLOAT&&(te=n.R16F),z===n.UNSIGNED_BYTE&&(te=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(te=n.R8UI),z===n.UNSIGNED_SHORT&&(te=n.R16UI),z===n.UNSIGNED_INT&&(te=n.R32UI),z===n.BYTE&&(te=n.R8I),z===n.SHORT&&(te=n.R16I),z===n.INT&&(te=n.R32I)),b===n.RG&&(z===n.FLOAT&&(te=n.RG32F),z===n.HALF_FLOAT&&(te=n.RG16F),z===n.UNSIGNED_BYTE&&(te=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(te=n.RG8UI),z===n.UNSIGNED_SHORT&&(te=n.RG16UI),z===n.UNSIGNED_INT&&(te=n.RG32UI),z===n.BYTE&&(te=n.RG8I),z===n.SHORT&&(te=n.RG16I),z===n.INT&&(te=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(te=n.RGB8UI),z===n.UNSIGNED_SHORT&&(te=n.RGB16UI),z===n.UNSIGNED_INT&&(te=n.RGB32UI),z===n.BYTE&&(te=n.RGB8I),z===n.SHORT&&(te=n.RGB16I),z===n.INT&&(te=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),z===n.UNSIGNED_INT&&(te=n.RGBA32UI),z===n.BYTE&&(te=n.RGBA8I),z===n.SHORT&&(te=n.RGBA16I),z===n.INT&&(te=n.RGBA32I)),b===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),b===n.RGBA){let Me=ae?Oo:At.getTransfer(ie);z===n.FLOAT&&(te=n.RGBA32F),z===n.HALF_FLOAT&&(te=n.RGBA16F),z===n.UNSIGNED_BYTE&&(te=Me===Ot?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function E(R,b){let z;return R?b===null||b===ls||b===Js?z=n.DEPTH24_STENCIL8:b===jn?z=n.DEPTH32F_STENCIL8:b===Rr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ls||b===Js?z=n.DEPTH_COMPONENT24:b===jn?z=n.DEPTH_COMPONENT32F:b===Rr&&(z=n.DEPTH_COMPONENT16),z}function S(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==En&&R.minFilter!==zn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=R.target;b.removeEventListener("dispose",L),C(b),b.isVideoTexture&&h.delete(b)}function P(R){let b=R.target;b.removeEventListener("dispose",P),q(b)}function C(R){let b=i.get(R);if(b.__webglInit===void 0)return;let z=R.source,ie=d.get(z);if(ie){let ae=ie[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&D(R),Object.keys(ie).length===0&&d.delete(z)}i.remove(R)}function D(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let z=R.source,ie=d.get(z);delete ie[b.__cacheKey],o.memory.textures--}function q(R){let b=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ae=0;ae<b.__webglFramebuffer[ie].length;ae++)n.deleteFramebuffer(b.__webglFramebuffer[ie][ae]);else n.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[ie]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=R.textures;for(let ie=0,ae=z.length;ie<ae;ie++){let te=i.get(z[ie]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(z[ie])}i.remove(R)}let g=0;function v(){g=0}function W(){let R=g;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),g+=1,R}function k(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function G(R,b){let z=i.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let ie=R.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(z,R,b);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function ne(R,b){let z=i.get(R);if(R.version>0&&z.__version!==R.version){ft(z,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Z(R,b){let z=i.get(R);if(R.version>0&&z.__version!==R.version){ft(z,R,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function pe(R,b){let z=i.get(R);if(R.version>0&&z.__version!==R.version){se(z,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let j={[Ks]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[wl]:n.MIRRORED_REPEAT},ye={[En]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[Qr]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Ce={[kf]:n.NEVER,[Yf]:n.ALWAYS,[Gf]:n.LESS,[Ku]:n.LEQUAL,[Vf]:n.EQUAL,[qf]:n.GEQUAL,[Wf]:n.GREATER,[Xf]:n.NOTEQUAL};function Ee(R,b){if(b.type===jn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zn||b.magFilter===Ia||b.magFilter===Qr||b.magFilter===as||b.minFilter===zn||b.minFilter===Ia||b.minFilter===Qr||b.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,j[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,j[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,j[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ye[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ye[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===En||b.minFilter!==Qr&&b.minFilter!==as||b.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function nt(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L));let ie=b.source,ae=d.get(ie);ae===void 0&&(ae={},d.set(ie,ae));let te=k(b);if(te!==R.__cacheKey){ae[te]===void 0&&(ae[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ae[te].usedTimes++;let Me=ae[R.__cacheKey];Me!==void 0&&(ae[R.__cacheKey].usedTimes--,Me.usedTimes===0&&D(b)),R.__cacheKey=te,R.__webglTexture=ae[te].texture}return z}function ft(R,b,z){let ie=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=n.TEXTURE_3D);let ae=nt(R,b),te=b.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+z);let Me=i.get(te);if(te.version!==Me.__version||ae===!0){t.activeTexture(n.TEXTURE0+z);let ve=At.getPrimaries(At.workingColorSpace),Ae=b.colorSpace===Ri?null:At.getPrimaries(b.colorSpace),et=b.colorSpace===Ri||ve===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let de=M(b.image,!1,s.maxTextureSize);de=ze(b,de);let Pe=r.convert(b.format,b.colorSpace),Ge=r.convert(b.type),Ke=w(b.internalFormat,Pe,Ge,b.colorSpace,b.isVideoTexture);Ee(ie,b);let Re,it=b.mipmaps,st=b.isVideoTexture!==!0,Et=Me.__version===void 0||ae===!0,F=te.dataReady,Ie=S(b,de);if(b.isDepthTexture)Ke=E(b.format===js,b.type),Et&&(st?t.texStorage2D(n.TEXTURE_2D,1,Ke,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ke,de.width,de.height,0,Pe,Ge,null));else if(b.isDataTexture)if(it.length>0){st&&Et&&t.texStorage2D(n.TEXTURE_2D,Ie,Ke,it[0].width,it[0].height);for(let K=0,oe=it.length;K<oe;K++)Re=it[K],st?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Re.width,Re.height,Pe,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,K,Ke,Re.width,Re.height,0,Pe,Ge,Re.data);b.generateMipmaps=!1}else st?(Et&&t.texStorage2D(n.TEXTURE_2D,Ie,Ke,de.width,de.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,Pe,Ge,de.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,de.width,de.height,0,Pe,Ge,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Ke,it[0].width,it[0].height,de.depth);for(let K=0,oe=it.length;K<oe;K++)if(Re=it[K],b.format!==kn)if(Pe!==null)if(st){if(F)if(b.layerUpdates.size>0){let be=Eu(Re.width,Re.height,b.format,b.type);for(let Le of b.layerUpdates){let pt=Re.data.subarray(Le*be/Re.data.BYTES_PER_ELEMENT,(Le+1)*be/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Le,Re.width,Re.height,1,Pe,pt,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,de.depth,Pe,Re.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Ke,Re.width,Re.height,de.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,de.depth,Pe,Ge,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Ke,Re.width,Re.height,de.depth,0,Pe,Ge,Re.data)}else{st&&Et&&t.texStorage2D(n.TEXTURE_2D,Ie,Ke,it[0].width,it[0].height);for(let K=0,oe=it.length;K<oe;K++)Re=it[K],b.format!==kn?Pe!==null?st?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Re.width,Re.height,Pe,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Ke,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Re.width,Re.height,Pe,Ge,Re.data):t.texImage2D(n.TEXTURE_2D,K,Ke,Re.width,Re.height,0,Pe,Ge,Re.data)}else if(b.isDataArrayTexture)if(st){if(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Ke,de.width,de.height,de.depth),F)if(b.layerUpdates.size>0){let K=Eu(de.width,de.height,b.format,b.type);for(let oe of b.layerUpdates){let be=de.data.subarray(oe*K/de.data.BYTES_PER_ELEMENT,(oe+1)*K/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,Pe,Ge,be)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,Ge,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,de.width,de.height,de.depth,0,Pe,Ge,de.data);else if(b.isData3DTexture)st?(Et&&t.texStorage3D(n.TEXTURE_3D,Ie,Ke,de.width,de.height,de.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,Ge,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,de.width,de.height,de.depth,0,Pe,Ge,de.data);else if(b.isFramebufferTexture){if(Et)if(st)t.texStorage2D(n.TEXTURE_2D,Ie,Ke,de.width,de.height);else{let K=de.width,oe=de.height;for(let be=0;be<Ie;be++)t.texImage2D(n.TEXTURE_2D,be,Ke,K,oe,0,Pe,Ge,null),K>>=1,oe>>=1}}else if(it.length>0){if(st&&Et){let K=Te(it[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Ke,K.width,K.height)}for(let K=0,oe=it.length;K<oe;K++)Re=it[K],st?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Pe,Ge,Re):t.texImage2D(n.TEXTURE_2D,K,Ke,Pe,Ge,Re);b.generateMipmaps=!1}else if(st){if(Et){let K=Te(de);t.texStorage2D(n.TEXTURE_2D,Ie,Ke,K.width,K.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ge,de)}else t.texImage2D(n.TEXTURE_2D,0,Ke,Pe,Ge,de);p(b)&&m(ie),Me.__version=te.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function se(R,b,z){if(b.image.length!==6)return;let ie=nt(R,b),ae=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let te=i.get(ae);if(ae.version!==te.__version||ie===!0){t.activeTexture(n.TEXTURE0+z);let Me=At.getPrimaries(At.workingColorSpace),ve=b.colorSpace===Ri?null:At.getPrimaries(b.colorSpace),Ae=b.colorSpace===Ri||Me===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let et=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Pe=[];for(let oe=0;oe<6;oe++)!et&&!de?Pe[oe]=M(b.image[oe],!0,s.maxCubemapSize):Pe[oe]=de?b.image[oe].image:b.image[oe],Pe[oe]=ze(b,Pe[oe]);let Ge=Pe[0],Ke=r.convert(b.format,b.colorSpace),Re=r.convert(b.type),it=w(b.internalFormat,Ke,Re,b.colorSpace),st=b.isVideoTexture!==!0,Et=te.__version===void 0||ie===!0,F=ae.dataReady,Ie=S(b,Ge);Ee(n.TEXTURE_CUBE_MAP,b);let K;if(et){st&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,it,Ge.width,Ge.height);for(let oe=0;oe<6;oe++){K=Pe[oe].mipmaps;for(let be=0;be<K.length;be++){let Le=K[be];b.format!==kn?Ke!==null?st?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Le.width,Le.height,Ke,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,it,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Le.width,Le.height,Ke,Re,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,it,Le.width,Le.height,0,Ke,Re,Le.data)}}}else{if(K=b.mipmaps,st&&Et){K.length>0&&Ie++;let oe=Te(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,it,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){st?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Pe[oe].width,Pe[oe].height,Ke,Re,Pe[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,it,Pe[oe].width,Pe[oe].height,0,Ke,Re,Pe[oe].data);for(let be=0;be<K.length;be++){let pt=K[be].image[oe].image;st?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,pt.width,pt.height,Ke,Re,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,it,pt.width,pt.height,0,Ke,Re,pt.data)}}else{st?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ke,Re,Pe[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,it,Ke,Re,Pe[oe]);for(let be=0;be<K.length;be++){let Le=K[be];st?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,Ke,Re,Le.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,it,Ke,Re,Le.image[oe])}}}p(b)&&m(n.TEXTURE_CUBE_MAP),te.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ue(R,b,z,ie,ae,te){let Me=r.convert(z.format,z.colorSpace),ve=r.convert(z.type),Ae=w(z.internalFormat,Me,ve,z.colorSpace);if(!i.get(b).__hasExternalTextures){let de=Math.max(1,b.width>>te),Pe=Math.max(1,b.height>>te);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,te,Ae,de,Pe,b.depth,0,Me,ve,null):t.texImage2D(ae,te,Ae,de,Pe,0,Me,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),he(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ae,i.get(z).__webglTexture,0,me(b)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ae,i.get(z).__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(R,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let ie=b.depthTexture,ae=ie&&ie.isDepthTexture?ie.type:null,te=E(b.stencilBuffer,ae),Me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=me(b);he(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,te,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{let ie=b.textures;for(let ae=0;ae<ie.length;ae++){let te=ie[ae],Me=r.convert(te.format,te.colorSpace),ve=r.convert(te.type),Ae=w(te.internalFormat,Me,ve,te.colorSpace),et=me(b);z&&he(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Ae,b.width,b.height):he(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let ie=i.get(b.depthTexture).__webglTexture,ae=me(b);if(b.depthTexture.format===Ws)he(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(b.depthTexture.format===js)he(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function je(R){let b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ae)};ie.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=ie}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ge(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=n.createRenderbuffer(),we(b.__webglDepthbuffer[ie],R,!1);else{let ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),we(b.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,b,z){let ie=i.get(R);b!==void 0&&ue(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&je(R)}function Ze(R){let b=R.texture,z=i.get(R),ie=i.get(b);R.addEventListener("dispose",P);let ae=R.textures,te=R.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(Me||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=b.version,o.memory.textures++),te){z.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ve]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)z.__webglFramebuffer[ve][Ae]=n.createFramebuffer()}else z.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)z.__webglFramebuffer[ve]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ve=0,Ae=ae.length;ve<Ae;ve++){let et=i.get(ae[ve]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&he(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ve=0;ve<ae.length;ve++){let Ae=ae[ve];z.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ve]);let et=r.convert(Ae.format,Ae.colorSpace),de=r.convert(Ae.type),Pe=w(Ae.internalFormat,et,de,Ae.colorSpace,R.isXRRenderTarget===!0),Ge=me(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Pe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,z.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),we(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)ue(z.__webglFramebuffer[ve][Ae],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ae);else ue(z.__webglFramebuffer[ve],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(b)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ve=0,Ae=ae.length;ve<Ae;ve++){let et=ae[ve],de=i.get(et);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),Ee(n.TEXTURE_2D,et),ue(z.__webglFramebuffer,R,et,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),p(et)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ie.__webglTexture),Ee(ve,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)ue(z.__webglFramebuffer[Ae],R,b,n.COLOR_ATTACHMENT0,ve,Ae);else ue(z.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ve,0);p(b)&&m(ve),t.unbindTexture()}R.depthBuffer&&je(R)}function Xe(R){let b=R.textures;for(let z=0,ie=b.length;z<ie;z++){let ae=b[z];if(p(ae)){let te=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Me=i.get(ae).__webglTexture;t.bindTexture(te,Me),m(te),t.unbindTexture()}}}let ce=[],y=[];function re(R){if(R.samples>0){if(he(R)===!1){let b=R.textures,z=R.width,ie=R.height,ae=n.COLOR_BUFFER_BIT,te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),ve=b.length>1;if(ve)for(let Ae=0;Ae<b.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let et=i.get(b[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,z,ie,0,0,z,ie,ae,n.NEAREST),l===!0&&(ce.length=0,y.length=0,ce.push(n.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ce.push(te),y.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ae=0;Ae<b.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ae]);let et=i.get(b[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function he(R){let b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function le(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ze(R,b){let z=R.colorSpace,ie=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Vi&&z!==Ri&&(At.getTransfer(z)===Ot?(ie!==kn||ae!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=v,this.setTexture2D=G,this.setTexture2DArray=ne,this.setTexture3D=Z,this.setTextureCube=pe,this.rebindTextures=Ye,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he}function zx(n,e){function t(i,s=Ri){let r,o=At.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.BYTE;if(i===ku)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Hr)return n.HALF_FLOAT;if(i===Vu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===kn)return n.RGBA;if(i===Xu)return n.LUMINANCE;if(i===qu)return n.LUMINANCE_ALPHA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===$c)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Co||i===Po||i===Io||i===Lo)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===Rl||i===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Il||i===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Il)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dl||i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===Hl||i===zl||i===kl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===Yl||i===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Do)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zu||i===$l||i===Kl||i===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var pc=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},We=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,i),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new In({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new on(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends Ui{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,M=new mc,p=t.getContextAttributes(),m=null,w=null,E=[],S=[],L=new fe,P=null,C=new ln;C.layers.enable(1),C.viewport=new Dt;let D=new ln;D.layers.enable(2),D.viewport=new Dt;let q=[C,D],g=new pc;g.layers.enable(1),g.layers.enable(2);let v=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ue=E[se];return ue===void 0&&(ue=new wr,E[se]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(se){let ue=E[se];return ue===void 0&&(ue=new wr,E[se]=ue),ue.getGripSpace()},this.getHand=function(se){let ue=E[se];return ue===void 0&&(ue=new wr,E[se]=ue),ue.getHandSpace()};function k(se){let ue=S.indexOf(se.inputSource);if(ue===-1)return;let we=E[ue];we!==void 0&&(we.update(se.inputSource,se.frame,c||o),we.dispatchEvent({type:se.type,data:se.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ne);for(let se=0;se<E.length;se++){let ue=S[se];ue!==null&&(S[se]=null,E[se].disconnect(ue))}v=null,W=null,M.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,w=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ne),p.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let ue={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new di(f.framebufferWidth,f.framebufferHeight,{format:kn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ue=null,we=null,ge=null;p.depth&&(ge=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=p.stencil?js:Ws,we=p.stencil?Js:ls);let je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new di(d.textureWidth,d.textureHeight,{format:kn,type:ui,depthTexture:new Jo(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ne(se){for(let ue=0;ue<se.removed.length;ue++){let we=se.removed[ue],ge=S.indexOf(we);ge>=0&&(S[ge]=null,E[ge].disconnect(we))}for(let ue=0;ue<se.added.length;ue++){let we=se.added[ue],ge=S.indexOf(we);if(ge===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=S.length){S.push(we),ge=Ye;break}else if(S[Ye]===null){S[Ye]=we,ge=Ye;break}if(ge===-1)break}let je=E[ge];je&&je.connect(we)}}let Z=new U,pe=new U;function j(se,ue,we){Z.setFromMatrixPosition(ue.matrixWorld),pe.setFromMatrixPosition(we.matrixWorld);let ge=Z.distanceTo(pe),je=ue.projectionMatrix.elements,Ye=we.projectionMatrix.elements,Ze=je[14]/(je[10]-1),Xe=je[14]/(je[10]+1),ce=(je[9]+1)/je[5],y=(je[9]-1)/je[5],re=(je[8]-1)/je[0],me=(Ye[8]+1)/Ye[0],he=Ze*re,le=Ze*me,ze=ge/(-re+me),Te=ze*-re;if(ue.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Te),se.translateZ(ze),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),je[10]===-1)se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let R=Ze+ze,b=Xe+ze,z=he-Te,ie=le+(ge-Te),ae=ce*Xe/b*R,te=y*Xe/b*R;se.projectionMatrix.makePerspective(z,ie,ae,te,R,b),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ye(se,ue){ue===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ue.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ue=se.near,we=se.far;M.texture!==null&&(M.depthNear>0&&(ue=M.depthNear),M.depthFar>0&&(we=M.depthFar)),g.near=D.near=C.near=ue,g.far=D.far=C.far=we,(v!==g.near||W!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),v=g.near,W=g.far);let ge=se.parent,je=g.cameras;ye(g,ge);for(let Ye=0;Ye<je.length;Ye++)ye(je[Ye],ge);je.length===2?j(g,C,D):g.projectionMatrix.copy(C.projectionMatrix),Ce(se,g,ge)};function Ce(se,ue,we){we===null?se.matrix.copy(ue.matrixWorld):(se.matrix.copy(we.matrixWorld),se.matrix.invert(),se.matrix.multiply(ue.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=ec*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)};let Ee=null;function nt(se,ue){if(h=ue.getViewerPose(c||o),x=ue,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ge=!1;we.length!==g.cameras.length&&(g.cameras.length=0,ge=!0);for(let Ye=0;Ye<we.length;Ye++){let Ze=we[Ye],Xe=null;if(f!==null)Xe=f.getViewport(Ze);else{let y=u.getViewSubImage(d,Ze);Xe=y.viewport,Ye===0&&(e.setRenderTargetTextures(w,y.colorTexture,d.ignoreDepthValues?void 0:y.depthStencilTexture),e.setRenderTarget(w))}let ce=q[Ye];ce===void 0&&(ce=new ln,ce.layers.enable(Ye),ce.viewport=new Dt,q[Ye]=ce),ce.matrix.fromArray(Ze.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ze.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ye===0&&(g.matrix.copy(ce.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),ge===!0&&g.cameras.push(ce)}let je=s.enabledFeatures;if(je&&je.includes("depth-sensing")){let Ye=u.getDepthInformation(we[0]);Ye&&Ye.isValid&&Ye.texture&&M.init(e,Ye,s.renderState)}}for(let we=0;we<E.length;we++){let ge=S[we],je=E[we];ge!==null&&je!==void 0&&je.update(ge,ue,c||o)}Ee&&Ee(se,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}let ft=new ed;ft.setAnimationLoop(nt),this.setAnimationLoop=function(se){Ee=se},this.dispose=function(){}}},ns=new Qn,Wx=new Ut;function Xx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Qu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,E,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,w,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),E=w.envMap,S=w.envMapRotation;E&&(p.envMap.value=E,ns.copy(S),ns.x*=-1,ns.y*=-1,ns.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),p.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(ns)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let S=E.program;i.uniformBlockBinding(w,S)}function c(w,E){let S=s[w.id];S===void 0&&(x(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",p));let L=E.program;i.updateUBOMapping(w,L);let P=e.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let E=u();w.__bindingPointIndex=E;let S=n.createBuffer(),L=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let E=s[w.id],S=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let P=0,C=S.length;P<C;P++){let D=Array.isArray(S[P])?S[P]:[S[P]];for(let q=0,g=D.length;q<g;q++){let v=D[q];if(f(v,P,q,L)===!0){let W=v.__offset,k=Array.isArray(v.value)?v.value:[v.value],G=0;for(let ne=0;ne<k.length;ne++){let Z=k[ne],pe=M(Z);typeof Z=="number"||typeof Z=="boolean"?(v.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,W+G,v.__data)):Z.isMatrix3?(v.__data[0]=Z.elements[0],v.__data[1]=Z.elements[1],v.__data[2]=Z.elements[2],v.__data[3]=0,v.__data[4]=Z.elements[3],v.__data[5]=Z.elements[4],v.__data[6]=Z.elements[5],v.__data[7]=0,v.__data[8]=Z.elements[6],v.__data[9]=Z.elements[7],v.__data[10]=Z.elements[8],v.__data[11]=0):(Z.toArray(v.__data,G),G+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,E,S,L){let P=w.value,C=E+"_"+S;if(L[C]===void 0)return typeof P=="number"||typeof P=="boolean"?L[C]=P:L[C]=P.clone(),!0;{let D=L[C];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return L[C]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function x(w){let E=w.uniforms,S=0,L=16;for(let C=0,D=E.length;C<D;C++){let q=Array.isArray(E[C])?E[C]:[E[C]];for(let g=0,v=q.length;g<v;g++){let W=q[g],k=Array.isArray(W.value)?W.value:[W.value];for(let G=0,ne=k.length;G<ne;G++){let Z=k[G],pe=M(Z),j=S%L,ye=j%pe.boundary,Ce=j+ye;S+=ye,Ce!==0&&L-Ce<pe.storage&&(S+=L-Ce),W.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=pe.storage}}}let P=S%L;return P>0&&(S+=L-P),w.__size=S,w.__cache={},this}function M(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function p(w){let E=w.target;E.removeEventListener("dispose",p);let S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ir=class{constructor(e={}){let{canvas:t=$f(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),x=new Int32Array(4),M=null,p=null,m=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=Ii,this.toneMappingExposure=1;let E=this,S=!1,L=0,P=0,C=null,D=-1,q=null,g=new Dt,v=new Dt,W=null,k=new at(0),G=0,ne=t.width,Z=t.height,pe=1,j=null,ye=null,Ce=new Dt(0,0,ne,Z),Ee=new Dt(0,0,ne,Z),nt=!1,ft=new Pr,se=!1,ue=!1,we=new Ut,ge=new Ut,je=new U,Ye=new Dt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ce(){return C===null?pe:1}let y=i;function re(A,O){return t.getContext(A,O)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kc}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Le,!1),y===null){let O="webgl2";if(y=re(O,A),y===null)throw re(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let me,he,le,ze,Te,R,b,z,ie,ae,te,Me,ve,Ae,et,de,Pe,Ge,Ke,Re,it,st,Et,F;function Ie(){me=new lg(y),me.init(),st=new zx(y,me),he=new ng(y,me,e,st),le=new Ox(y),he.reverseDepthBuffer&&le.buffers.depth.setReversed(!0),ze=new ug(y),Te=new Sx,R=new Hx(y,me,le,Te,he,st,ze),b=new sg(E),z=new ag(E),ie=new yp(y),Et=new eg(y,ie),ae=new cg(y,ie,ze,Et),te=new fg(y,ae,ie,ze),Ke=new dg(y,he,R),de=new ig(Te),Me=new bx(E,b,z,me,he,Et,de),ve=new Xx(E,Te),Ae=new Tx,et=new Lx(me),Ge=new Qm(E,b,z,le,te,d,l),Pe=new Nx(E,te,he),F=new qx(y,ze,he,le),Re=new tg(y,me,ze),it=new hg(y,me,ze),ze.programs=Me.programs,E.capabilities=he,E.extensions=me,E.properties=Te,E.renderLists=Ae,E.shadowMap=Pe,E.state=le,E.info=ze}Ie();let K=new gc(E,y);this.xr=K,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(ne,Z,!1))},this.getSize=function(A){return A.set(ne,Z)},this.setSize=function(A,O,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,Z=O,t.width=Math.floor(A*pe),t.height=Math.floor(O*pe),X===!0&&(t.style.width=A+"px",t.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(ne*pe,Z*pe).floor()},this.setDrawingBufferSize=function(A,O,X){ne=A,Z=O,pe=X,t.width=Math.floor(A*X),t.height=Math.floor(O*X),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(g)},this.getViewport=function(A){return A.copy(Ce)},this.setViewport=function(A,O,X,$){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,O,X,$),le.viewport(g.copy(Ce).multiplyScalar(pe).round())},this.getScissor=function(A){return A.copy(Ee)},this.setScissor=function(A,O,X,$){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,O,X,$),le.scissor(v.copy(Ee).multiplyScalar(pe).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(A){le.setScissorTest(nt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(A=!0,O=!0,X=!0){let $=0;if(A){let B=!1;if(C!==null){let xe=C.texture.format;B=xe===Kc||xe===$c||xe===Zc}if(B){let xe=C.texture.type,De=xe===ui||xe===ls||xe===Rr||xe===Js||xe===Xc||xe===qc,Fe=Ge.getClearColor(),He=Ge.getClearAlpha(),Je=Fe.r,qe=Fe.g,Ne=Fe.b;De?(f[0]=Je,f[1]=qe,f[2]=Ne,f[3]=He,y.clearBufferuiv(y.COLOR,0,f)):(x[0]=Je,x[1]=qe,x[2]=Ne,x[3]=He,y.clearBufferiv(y.COLOR,0,x))}else $|=y.COLOR_BUFFER_BIT}O&&($|=y.DEPTH_BUFFER_BIT,y.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&($|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ae.dispose(),et.dispose(),Te.dispose(),b.dispose(),z.dispose(),te.dispose(),Et.dispose(),F.dispose(),Me.dispose(),K.dispose(),K.removeEventListener("sessionstart",_e),K.removeEventListener("sessionend",Be),ct.stop()};function oe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=ze.autoReset,O=Pe.enabled,X=Pe.autoUpdate,$=Pe.needsUpdate,B=Pe.type;Ie(),ze.autoReset=A,Pe.enabled=O,Pe.autoUpdate=X,Pe.needsUpdate=$,Pe.type=B}function Le(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pt(A){let O=A.target;O.removeEventListener("dispose",pt),Ct(O)}function Ct(A){Yt(A),Te.remove(A)}function Yt(A){let O=Te.get(A).programs;O!==void 0&&(O.forEach(function(X){Me.releaseProgram(X)}),A.isShaderMaterial&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,X,$,B,xe){O===null&&(O=Ze);let De=B.isMesh&&B.matrixWorld.determinant()<0,Fe=Cn(A,O,X,$,B);le.setMaterial($,De);let He=X.index,Je=1;if($.wireframe===!0){if(He=ae.getWireframeAttribute(X),He===void 0)return;Je=2}let qe=X.drawRange,Ne=X.attributes.position,bt=qe.start*Je,St=(qe.start+qe.count)*Je;xe!==null&&(bt=Math.max(bt,xe.start*Je),St=Math.min(St,(xe.start+xe.count)*Je)),He!==null?(bt=Math.max(bt,0),St=Math.min(St,He.count)):Ne!=null&&(bt=Math.max(bt,0),St=Math.min(St,Ne.count));let Ft=St-bt;if(Ft<0||Ft===1/0)return;Et.setup(B,$,Fe,X,He);let yn,_t=Re;if(He!==null&&(yn=ie.get(He),_t=it,_t.setIndex(yn)),B.isMesh)$.wireframe===!0?(le.setLineWidth($.wireframeLinewidth*ce()),_t.setMode(y.LINES)):_t.setMode(y.TRIANGLES);else if(B.isLine){let Ve=$.linewidth;Ve===void 0&&(Ve=1),le.setLineWidth(Ve*ce()),B.isLineSegments?_t.setMode(y.LINES):B.isLineLoop?_t.setMode(y.LINE_LOOP):_t.setMode(y.LINE_STRIP)}else B.isPoints?_t.setMode(y.POINTS):B.isSprite&&_t.setMode(y.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)_t.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))_t.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ve=B._multiDrawStarts,Jt=B._multiDrawCounts,vt=B._multiDrawCount,T=He?ie.get(He).bytesPerElement:1,I=Te.get($).currentProgram.getUniforms();for(let H=0;H<vt;H++)I.setValue(y,"_gl_DrawID",H),_t.render(Ve[H]/T,Jt[H])}else if(B.isInstancedMesh)_t.renderInstances(bt,Ft,B.count);else if(X.isInstancedBufferGeometry){let Ve=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Jt=Math.min(X.instanceCount,Ve);_t.renderInstances(bt,Ft,Jt)}else _t.render(bt,Ft)};function gt(A,O,X){A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,ni(A,O,X),A.side=Di,A.needsUpdate=!0,ni(A,O,X),A.side=Ht):ni(A,O,X)}this.compile=function(A,O,X=null){X===null&&(X=A),p=et.get(X),p.init(O),w.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==X&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let $=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let xe=B.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){let Fe=xe[De];gt(Fe,X,B),$.add(Fe)}else gt(xe,X,B),$.add(xe)}),w.pop(),p=null,$},this.compileAsync=function(A,O,X=null){let $=this.compile(A,O,X);return new Promise(B=>{function xe(){if($.forEach(function(De){Te.get(De).currentProgram.isReady()&&$.delete(De)}),$.size===0){B(A);return}setTimeout(xe,10)}me.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Kt=null;function Y(A){Kt&&Kt(A)}function _e(){ct.stop()}function Be(){ct.start()}let ct=new ed;ct.setAnimationLoop(Y),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(A){Kt=A,K.setAnimationLoop(A),A===null?ct.stop():ct.start()},K.addEventListener("sessionstart",_e),K.addEventListener("sessionend",Be),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,C),p=et.get(A,w.length),p.init(O),w.push(p),ge.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ft.setFromProjectionMatrix(ge),ue=this.localClippingEnabled,se=de.init(this.clippingPlanes,ue),M=Ae.get(A,m.length),M.init(),m.push(M),K.enabled===!0&&K.isPresenting===!0){let xe=E.xr.getDepthSensingMesh();xe!==null&&lt(xe,O,-1/0,E.sortObjects)}lt(A,O,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(j,ye),Xe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xe&&Ge.addToRenderList(M,A),this.info.render.frame++,se===!0&&de.beginShadows();let X=p.state.shadowsArray;Pe.render(X,A,O),se===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=M.opaque,B=M.transmissive;if(p.setupLights(),O.isArrayCamera){let xe=O.cameras;if(B.length>0)for(let De=0,Fe=xe.length;De<Fe;De++){let He=xe[De];Mi($,B,A,He)}Xe&&Ge.render(A);for(let De=0,Fe=xe.length;De<Fe;De++){let He=xe[De];Rn(M,A,He,He.viewport)}}else B.length>0&&Mi($,B,A,O),Xe&&Ge.render(A),Rn(M,A,O);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(E,A,O),Et.resetDefaultState(),D=-1,q=null,w.pop(),w.length>0?(p=w[w.length-1],se===!0&&de.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?M=m[m.length-1]:M=null};function lt(A,O,X,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ft.intersectsSprite(A)){$&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let De=te.update(A),Fe=A.material;Fe.visible&&M.push(A,De,Fe,X,Ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ft.intersectsObject(A))){let De=te.update(A),Fe=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ye.copy(De.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(Fe)){let He=De.groups;for(let Je=0,qe=He.length;Je<qe;Je++){let Ne=He[Je],bt=Fe[Ne.materialIndex];bt&&bt.visible&&M.push(A,De,bt,X,Ye.z,Ne)}}else Fe.visible&&M.push(A,De,Fe,X,Ye.z,null)}}let xe=A.children;for(let De=0,Fe=xe.length;De<Fe;De++)lt(xe[De],O,X,$)}function Rn(A,O,X,$){let B=A.opaque,xe=A.transmissive,De=A.transparent;p.setupLightsView(X),se===!0&&de.setGlobalState(E.clippingPlanes,X),$&&le.viewport(g.copy($)),B.length>0&&$n(B,O,X),xe.length>0&&$n(xe,O,X),De.length>0&&$n(De,O,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Mi(A,O,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new di(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Hr:ui,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let xe=p.state.transmissionRenderTarget[$.id],De=$.viewport||g;xe.setSize(De.z,De.w);let Fe=E.getRenderTarget();E.setRenderTarget(xe),E.getClearColor(k),G=E.getClearAlpha(),G<1&&E.setClearColor(16777215,.5),E.clear(),Xe&&Ge.render(X);let He=E.toneMapping;E.toneMapping=Ii;let Je=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),se===!0&&de.setGlobalState(E.clippingPlanes,$),$n(A,X,$),R.updateMultisampleRenderTarget(xe),R.updateRenderTargetMipmap(xe),me.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ne=0,bt=O.length;Ne<bt;Ne++){let St=O[Ne],Ft=St.object,yn=St.geometry,_t=St.material,Ve=St.group;if(_t.side===Ht&&Ft.layers.test($.layers)){let Jt=_t.side;_t.side=pn,_t.needsUpdate=!0,Vt(Ft,X,$,yn,_t,Ve),_t.side=Jt,_t.needsUpdate=!0,qe=!0}}qe===!0&&(R.updateMultisampleRenderTarget(xe),R.updateRenderTargetMipmap(xe))}E.setRenderTarget(Fe),E.setClearColor(k,G),Je!==void 0&&($.viewport=Je),E.toneMapping=He}function $n(A,O,X){let $=O.isScene===!0?O.overrideMaterial:null;for(let B=0,xe=A.length;B<xe;B++){let De=A[B],Fe=De.object,He=De.geometry,Je=$===null?De.material:$,qe=De.group;Fe.layers.test(X.layers)&&Vt(Fe,O,X,He,Je,qe)}}function Vt(A,O,X,$,B,xe){A.onBeforeRender(E,O,X,$,B,xe),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(E,O,X,$,A,xe),B.transparent===!0&&B.side===Ht&&B.forceSinglePass===!1?(B.side=pn,B.needsUpdate=!0,E.renderBufferDirect(X,O,$,B,A,xe),B.side=Di,B.needsUpdate=!0,E.renderBufferDirect(X,O,$,B,A,xe),B.side=Ht):E.renderBufferDirect(X,O,$,B,A,xe),A.onAfterRender(E,O,X,$,B,xe)}function ni(A,O,X){O.isScene!==!0&&(O=Ze);let $=Te.get(A),B=p.state.lights,xe=p.state.shadowsArray,De=B.state.version,Fe=Me.getParameters(A,B.state,xe,O,X),He=Me.getProgramCacheKey(Fe),Je=$.programs;$.environment=A.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(A.isMeshStandardMaterial?z:b).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",pt),Je=new Map,$.programs=Je);let qe=Je.get(He);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===De)return xn(A,Fe),qe}else Fe.uniforms=Me.getUniforms(A),A.onBeforeCompile(Fe,E),qe=Me.acquireProgram(Fe,He),Je.set(He,qe),$.uniforms=Fe.uniforms;let Ne=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=de.uniform),xn(A,Fe),$.needsLights=jr(A),$.lightsStateVersion=De,$.needsLights&&(Ne.ambientLightColor.value=B.state.ambient,Ne.lightProbe.value=B.state.probe,Ne.directionalLights.value=B.state.directional,Ne.directionalLightShadows.value=B.state.directionalShadow,Ne.spotLights.value=B.state.spot,Ne.spotLightShadows.value=B.state.spotShadow,Ne.rectAreaLights.value=B.state.rectArea,Ne.ltc_1.value=B.state.rectAreaLTC1,Ne.ltc_2.value=B.state.rectAreaLTC2,Ne.pointLights.value=B.state.point,Ne.pointLightShadows.value=B.state.pointShadow,Ne.hemisphereLights.value=B.state.hemi,Ne.directionalShadowMap.value=B.state.directionalShadowMap,Ne.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ne.spotShadowMap.value=B.state.spotShadowMap,Ne.spotLightMatrix.value=B.state.spotLightMatrix,Ne.spotLightMap.value=B.state.spotLightMap,Ne.pointShadowMap.value=B.state.pointShadowMap,Ne.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function Nn(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=qs.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function xn(A,O){let X=Te.get(A);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Cn(A,O,X,$,B){O.isScene!==!0&&(O=Ze),R.resetTextureUnits();let xe=O.fog,De=$.isMeshStandardMaterial?O.environment:null,Fe=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vi,He=($.isMeshStandardMaterial?z:b).get($.envMap||De),Je=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!X.morphAttributes.position,bt=!!X.morphAttributes.normal,St=!!X.morphAttributes.color,Ft=Ii;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=E.toneMapping);let yn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=yn!==void 0?yn.length:0,Ve=Te.get($),Jt=p.state.lights;if(se===!0&&(ue===!0||A!==q)){let rt=A===q&&$.id===D;de.setState($,A,rt)}let vt=!1;$.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Jt.state.version||Ve.outputColorSpace!==Fe||B.isBatchedMesh&&Ve.batching===!1||!B.isBatchedMesh&&Ve.batching===!0||B.isBatchedMesh&&Ve.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ve.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ve.instancing===!1||!B.isInstancedMesh&&Ve.instancing===!0||B.isSkinnedMesh&&Ve.skinning===!1||!B.isSkinnedMesh&&Ve.skinning===!0||B.isInstancedMesh&&Ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ve.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ve.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ve.instancingMorph===!1&&B.morphTexture!==null||Ve.envMap!==He||$.fog===!0&&Ve.fog!==xe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==Je||Ve.vertexTangents!==qe||Ve.morphTargets!==Ne||Ve.morphNormals!==bt||Ve.morphColors!==St||Ve.toneMapping!==Ft||Ve.morphTargetsCount!==_t)&&(vt=!0):(vt=!0,Ve.__version=$.version);let T=Ve.currentProgram;vt===!0&&(T=ni($,O,B));let I=!1,H=!1,J=!1,ee=T.getUniforms(),Ue=Ve.uniforms;if(le.useProgram(T.program)&&(I=!0,H=!0,J=!0),$.id!==D&&(D=$.id,H=!0),I||q!==A){he.reverseDepthBuffer?(we.copy(A.projectionMatrix),Jf(we),jf(we),ee.setValue(y,"projectionMatrix",we)):ee.setValue(y,"projectionMatrix",A.projectionMatrix),ee.setValue(y,"viewMatrix",A.matrixWorldInverse);let rt=ee.map.cameraPosition;rt!==void 0&&rt.setValue(y,je.setFromMatrixPosition(A.matrixWorld)),he.logarithmicDepthBuffer&&ee.setValue(y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ee.setValue(y,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,H=!0,J=!0)}if(B.isSkinnedMesh){ee.setOptional(y,B,"bindMatrix"),ee.setOptional(y,B,"bindMatrixInverse");let rt=B.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),ee.setValue(y,"boneTexture",rt.boneTexture,R))}B.isBatchedMesh&&(ee.setOptional(y,B,"batchingTexture"),ee.setValue(y,"batchingTexture",B._matricesTexture,R),ee.setOptional(y,B,"batchingIdTexture"),ee.setValue(y,"batchingIdTexture",B._indirectTexture,R),ee.setOptional(y,B,"batchingColorTexture"),B._colorsTexture!==null&&ee.setValue(y,"batchingColorTexture",B._colorsTexture,R));let Qe=X.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&Ke.update(B,X,T),(H||Ve.receiveShadow!==B.receiveShadow)&&(Ve.receiveShadow=B.receiveShadow,ee.setValue(y,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ue.envMap.value=He,Ue.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Ue.envMapIntensity.value=O.environmentIntensity),H&&(ee.setValue(y,"toneMappingExposure",E.toneMappingExposure),Ve.needsLights&&dr(Ue,J),xe&&$.fog===!0&&ve.refreshFogUniforms(Ue,xe),ve.refreshMaterialUniforms(Ue,$,pe,Z,p.state.transmissionRenderTarget[A.id]),qs.upload(y,Nn(Ve),Ue,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(qs.upload(y,Nn(Ve),Ue,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ee.setValue(y,"center",B.center),ee.setValue(y,"modelViewMatrix",B.modelViewMatrix),ee.setValue(y,"normalMatrix",B.normalMatrix),ee.setValue(y,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let rt=$.uniformsGroups;for(let It=0,Tt=rt.length;It<Tt;It++){let Wt=rt[It];F.update(Wt,T),F.bind(Wt,T)}}return T}function dr(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function jr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,X){Te.get(A.texture).__webglTexture=O,Te.get(A.depthTexture).__webglTexture=X;let $=Te.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let X=Te.get(A);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,X=0){C=A,L=O,P=X;let $=!0,B=null,xe=!1,De=!1;if(A){let He=Te.get(A);if(He.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(y.FRAMEBUFFER,null),$=!1;else if(He.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(He.__hasExternalTextures)R.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(He.__boundDepthTexture!==Ne){if(Ne!==null&&Te.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Je=A.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(De=!0);let qe=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?B=qe[O][X]:B=qe[O],xe=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?B=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?B=qe[X]:B=qe,g.copy(A.viewport),v.copy(A.scissor),W=A.scissorTest}else g.copy(Ce).multiplyScalar(pe).floor(),v.copy(Ee).multiplyScalar(pe).floor(),W=nt;if(le.bindFramebuffer(y.FRAMEBUFFER,B)&&$&&le.drawBuffers(A,B),le.viewport(g),le.scissor(v),le.setScissorTest(W),xe){let He=Te.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+O,He.__webglTexture,X)}else if(De){let He=Te.get(A.texture),Je=O||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,He.__webglTexture,X||0,Je)}D=-1},this.readRenderTargetPixels=function(A,O,X,$,B,xe,De){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe){le.bindFramebuffer(y.FRAMEBUFFER,Fe);try{let He=A.texture,Je=He.format,qe=He.type;if(!he.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&X>=0&&X<=A.height-B&&y.readPixels(O,X,$,B,st.convert(Je),st.convert(qe),xe)}finally{let He=C!==null?Te.get(C).__webglFramebuffer:null;le.bindFramebuffer(y.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,O,X,$,B,xe,De){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe){let He=A.texture,Je=He.format,qe=He.type;if(!he.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-$&&X>=0&&X<=A.height-B){le.bindFramebuffer(y.FRAMEBUFFER,Fe);let Ne=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Ne),y.bufferData(y.PIXEL_PACK_BUFFER,xe.byteLength,y.STREAM_READ),y.readPixels(O,X,$,B,st.convert(Je),st.convert(qe),0);let bt=C!==null?Te.get(C).__webglFramebuffer:null;le.bindFramebuffer(y.FRAMEBUFFER,bt);let St=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Kf(y,St,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Ne),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,xe),y.deleteBuffer(Ne),y.deleteSync(St),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,X=0){A.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);let $=Math.pow(2,-X),B=Math.floor(A.image.width*$),xe=Math.floor(A.image.height*$),De=O!==null?O.x:0,Fe=O!==null?O.y:0;R.setTexture2D(A,0),y.copyTexSubImage2D(y.TEXTURE_2D,X,0,0,De,Fe,B,xe),le.unbindTexture()},this.copyTextureToTexture=function(A,O,X=null,$=null,B=0){A.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],O=arguments[2],B=arguments[3]||0,X=null);let xe,De,Fe,He,Je,qe;X!==null?(xe=X.max.x-X.min.x,De=X.max.y-X.min.y,Fe=X.min.x,He=X.min.y):(xe=A.image.width,De=A.image.height,Fe=0,He=0),$!==null?(Je=$.x,qe=$.y):(Je=0,qe=0);let Ne=st.convert(O.format),bt=st.convert(O.type);R.setTexture2D(O,0),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,O.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,O.unpackAlignment);let St=y.getParameter(y.UNPACK_ROW_LENGTH),Ft=y.getParameter(y.UNPACK_IMAGE_HEIGHT),yn=y.getParameter(y.UNPACK_SKIP_PIXELS),_t=y.getParameter(y.UNPACK_SKIP_ROWS),Ve=y.getParameter(y.UNPACK_SKIP_IMAGES),Jt=A.isCompressedTexture?A.mipmaps[B]:A.image;y.pixelStorei(y.UNPACK_ROW_LENGTH,Jt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Jt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Fe),y.pixelStorei(y.UNPACK_SKIP_ROWS,He),A.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,B,Je,qe,xe,De,Ne,bt,Jt.data):A.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,B,Je,qe,Jt.width,Jt.height,Ne,Jt.data):y.texSubImage2D(y.TEXTURE_2D,B,Je,qe,xe,De,Ne,bt,Jt),y.pixelStorei(y.UNPACK_ROW_LENGTH,St),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ft),y.pixelStorei(y.UNPACK_SKIP_PIXELS,yn),y.pixelStorei(y.UNPACK_SKIP_ROWS,_t),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Ve),B===0&&O.generateMipmaps&&y.generateMipmap(y.TEXTURE_2D),le.unbindTexture()},this.copyTextureToTexture3D=function(A,O,X=null,$=null,B=0){A.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,A=arguments[2],O=arguments[3],B=arguments[4]||0);let xe,De,Fe,He,Je,qe,Ne,bt,St,Ft=A.isCompressedTexture?A.mipmaps[B]:A.image;X!==null?(xe=X.max.x-X.min.x,De=X.max.y-X.min.y,Fe=X.max.z-X.min.z,He=X.min.x,Je=X.min.y,qe=X.min.z):(xe=Ft.width,De=Ft.height,Fe=Ft.depth,He=0,Je=0,qe=0),$!==null?(Ne=$.x,bt=$.y,St=$.z):(Ne=0,bt=0,St=0);let yn=st.convert(O.format),_t=st.convert(O.type),Ve;if(O.isData3DTexture)R.setTexture3D(O,0),Ve=y.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)R.setTexture2DArray(O,0),Ve=y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,O.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,O.unpackAlignment);let Jt=y.getParameter(y.UNPACK_ROW_LENGTH),vt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),T=y.getParameter(y.UNPACK_SKIP_PIXELS),I=y.getParameter(y.UNPACK_SKIP_ROWS),H=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ft.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ft.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,He),y.pixelStorei(y.UNPACK_SKIP_ROWS,Je),y.pixelStorei(y.UNPACK_SKIP_IMAGES,qe),A.isDataTexture||A.isData3DTexture?y.texSubImage3D(Ve,B,Ne,bt,St,xe,De,Fe,yn,_t,Ft.data):O.isCompressedArrayTexture?y.compressedTexSubImage3D(Ve,B,Ne,bt,St,xe,De,Fe,yn,Ft.data):y.texSubImage3D(Ve,B,Ne,bt,St,xe,De,Fe,yn,_t,Ft),y.pixelStorei(y.UNPACK_ROW_LENGTH,Jt),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,vt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,T),y.pixelStorei(y.UNPACK_SKIP_ROWS,I),y.pixelStorei(y.UNPACK_SKIP_IMAGES,H),B===0&&O.generateMipmaps&&y.generateMipmap(Ve),le.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){L=0,P=0,C=null,le.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Jc?"display-p3":"srgb",t.unpackColorSpace=At.workingColorSpace===fa?"display-p3":"srgb"}};var jo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lr=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new U,Qo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oi=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fs,yr=new U,Os=new U,Bs=new U,Hs=new fe,_r=new fe,rd=new Ut,Mo=new U,vr=new U,Eo=new U,bu=new fe,ll=new fe,Su=new fe,hs=class extends $t{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new rn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xc(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Qo(i,3,0,!1)),Fs.setAttribute("uv",new Qo(i,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),rd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;bo(Mo.set(-.5,-.5,0),Bs,o,Os,s,r),bo(vr.set(.5,-.5,0),Bs,o,Os,s,r),bo(Eo.set(.5,.5,0),Bs,o,Os,s,r),bu.set(0,0),ll.set(1,0),Su.set(1,1);let a=e.ray.intersectTriangle(Mo,vr,Eo,!1,yr);if(a===null&&(bo(vr.set(-.5,.5,0),Bs,o,Os,s,r),ll.set(0,1),a=e.ray.intersectTriangle(Mo,Eo,vr,!1,yr),a===null))return;let l=e.ray.origin.distanceTo(yr);l<e.near||l>e.far||t.push({distance:l,point:yr.clone(),uv:Ci.getInterpolation(yr,Mo,vr,Eo,bu,ll,Su,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function bo(n,e,t,i,s,r){Hs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Hs.x-s*Hs.y,_r.y=s*Hs.x+r*Hs.y):_r.copy(Hs),n.copy(e),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(rd)}var yc=class extends bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=En,h=En,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends Mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new Ut,wu=new Ut,So=[],Tu=new fi,Yx=new Ut,Mr=new N,Er=new cs,Bi=class extends N{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),Tu.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),Er.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),wu.multiplyMatrices(i,zs),Mr.matrixWorld=wu,Mr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,Yc,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Hi=class extends bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,s=[],r=[],o=[],a=new U,l=new Ut;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(an(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends Ln{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends Dr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var wo=new U,cl=new Qc,hl=new Qc,ul=new Qc,vc=class extends Ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),c=wo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),x<1e-4&&(x=M),p<1e-4&&(p=M),cl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,M,p),hl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,M,p),ul.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,M,p)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ul.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(cl.calc(l),hl.calc(l),ul.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Au(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Zx(n,e){let t=1-n;return t*t*e}function $x(n,e){return 2*(1-n)*n*e}function Kx(n,e){return n*n*e}function Tr(n,e,t,i){return Zx(n,e)+$x(n,t)+Kx(n,i)}function Jx(n,e){let t=1-n;return t*t*t*e}function jx(n,e){let t=1-n;return 3*t*t*n*e}function Qx(n,e){return 3*(1-n)*n*n*e}function ey(n,e){return n*n*n*e}function Ar(n,e,t,i,s){return Jx(n,e)+jx(n,t)+Qx(n,i)+ey(n,s)}var ta=class extends Ln{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends Ln{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y),Ar(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends Ln{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Ln{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Ln{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Ln{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Au(a,l.x,c.x,h.x,u.x),Au(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:vc,CubicBezierCurve:ta,CubicBezierCurve3:Mc,EllipseCurve:Dr,LineCurve:na,LineCurve3:Ec,QuadraticBezierCurve:ia,QuadraticBezierCurve3:bc,SplineCurve:sa}),wc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Sc[s.type]().fromJSON(s))}return this}},us=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new na(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ia(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ta(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Dr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ur=class n extends rn{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,d=new fe,f=new U,x=new U,M=new U,p=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,f.x=m*1,f.y=-p,f.z=m*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:p=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(x)}for(let w=0;w<=t;w++){let E=i+w*h*s,S=Math.sin(E),L=Math.cos(E);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*S,u.y=e[P].y,u.z=e[P].x*L,o.push(u.x,u.y,u.z),d.x=w/t,d.y=P/(e.length-1),a.push(d.x,d.y);let C=l[3*P+0]*S,D=l[3*P+1],q=l[3*P+0]*L;c.push(C,D,q)}}for(let w=0;w<t;w++)for(let E=0;E<e.length-1;E++){let S=E+w*e.length,L=S,P=S+e.length,C=S+e.length+1,D=S+1;r.push(L,P,D),r.push(C,D,P)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},zt=class n extends Ur{constructor(e=1,t=1,i=4,s=8){let r=new us;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},ds=class n extends rn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ot=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,M=[],p=i/2,m=0;w(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function w(){let S=new U,L=new U,P=0,C=(t-e)/i;for(let D=0;D<=r;D++){let q=[],g=D/r,v=g*(t-e)+e;for(let W=0;W<=s;W++){let k=W/s,G=k*l+a,ne=Math.sin(G),Z=Math.cos(G);L.x=v*ne,L.y=-g*i+p,L.z=v*Z,u.push(L.x,L.y,L.z),S.set(ne,C,Z).normalize(),d.push(S.x,S.y,S.z),f.push(k,1-g),q.push(x++)}M.push(q)}for(let D=0;D<s;D++)for(let q=0;q<r;q++){let g=M[q][D],v=M[q+1][D],W=M[q+1][D+1],k=M[q][D+1];e>0&&(h.push(g,v,k),P+=3),t>0&&(h.push(v,W,k),P+=3)}c.addGroup(m,P,0),m+=P}function E(S){let L=x,P=new fe,C=new U,D=0,q=S===!0?e:t,g=S===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,p*g,0),d.push(0,g,0),f.push(.5,.5),x++;let v=x;for(let W=0;W<=s;W++){let G=W/s*l+a,ne=Math.cos(G),Z=Math.sin(G);C.x=q*Z,C.y=p*g,C.z=q*ne,u.push(C.x,C.y,C.z),d.push(0,g,0),P.x=ne*.5+.5,P.y=Z*.5*g+.5,f.push(P.x,P.y),x++}for(let W=0;W<s;W++){let k=L+W,G=v+W;S===!0?h.push(G,G+1,k):h.push(G+1,G,k),D+=3}c.addGroup(m,D,S===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tn=class n extends ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class n extends rn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let E=new U,S=new U,L=new U;for(let P=0;P<t.length;P+=3)f(t[P+0],E),f(t[P+1],S),f(t[P+2],L),l(E,S,L,w)}function l(w,E,S,L){let P=L+1,C=[];for(let D=0;D<=P;D++){C[D]=[];let q=w.clone().lerp(S,D/P),g=E.clone().lerp(S,D/P),v=P-D;for(let W=0;W<=v;W++)W===0&&D===P?C[D][W]=q:C[D][W]=q.clone().lerp(g,W/v)}for(let D=0;D<P;D++)for(let q=0;q<2*(P-D)-1;q++){let g=Math.floor(q/2);q%2===0?(d(C[D][g+1]),d(C[D+1][g]),d(C[D][g])):(d(C[D][g+1]),d(C[D+1][g+1]),d(C[D+1][g]))}}function c(w){let E=new U;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(w),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let w=new U;for(let E=0;E<r.length;E+=3){w.x=r[E+0],w.y=r[E+1],w.z=r[E+2];let S=p(w)/2/Math.PI+.5,L=m(w)/Math.PI+.5;o.push(S,1-L)}x(),u()}function u(){for(let w=0;w<o.length;w+=6){let E=o[w+0],S=o[w+2],L=o[w+4],P=Math.max(E,S,L),C=Math.min(E,S,L);P>.9&&C<.1&&(E<.2&&(o[w+0]+=1),S<.2&&(o[w+2]+=1),L<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,E){let S=w*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function x(){let w=new U,E=new U,S=new U,L=new U,P=new fe,C=new fe,D=new fe;for(let q=0,g=0;q<r.length;q+=9,g+=6){w.set(r[q+0],r[q+1],r[q+2]),E.set(r[q+3],r[q+4],r[q+5]),S.set(r[q+6],r[q+7],r[q+8]),P.set(o[g+0],o[g+1]),C.set(o[g+2],o[g+3]),D.set(o[g+4],o[g+5]),L.copy(w).add(E).add(S).divideScalar(3);let v=p(L);M(P,g+0,w,v),M(C,g+2,E,v),M(D,g+4,S,v)}}function M(w,E,S,L){L<0&&w.x===1&&(o[E]=w.x-1),S.x===0&&S.z===0&&(o[E]=L/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},oa=class n extends ra{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Gn=class extends us{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new us().fromJSON(s))}return this}},ty={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=od(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=oy(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let x=t;x<s;x+=t)u=n[x],d=n[x+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Nr(r,o,t,a,l,f,0),o}};function od(n,e,t,i,s){let r,o;if(s===xy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Ru(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Ru(r,n[r],n[r+1],o);return o&&ma(o,o.next)&&(Or(o),o=o.next),o}function fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ma(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Or(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Nr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&uy(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?iy(n,i,s,r):ny(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Or(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=sy(fs(n),e,t),Nr(n,e,t,i,s,r,2)):o===2&&ry(n,e,t,i,s,r):Nr(fs(n),e,t,i,s,r,1);break}}}function ny(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Gs(s,a,r,l,o,c,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function iy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,x=h<u?h<d?h:d:u<d?u:d,M=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=Tc(f,x,e,t,i),w=Tc(M,p,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=m&&S&&S.z<=w;){if(E.x>=f&&E.x<=M&&E.y>=x&&E.y<=p&&E!==s&&E!==o&&Gs(a,h,l,u,c,d,E.x,E.y)&&Gt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=M&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&Gs(a,h,l,u,c,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=M&&E.y>=x&&E.y<=p&&E!==s&&E!==o&&Gs(a,h,l,u,c,d,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=w;){if(S.x>=f&&S.x<=M&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&Gs(a,h,l,u,c,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function sy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ma(s,r)&&ad(s,i,i.next,r)&&Fr(s,r)&&Fr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Or(i),Or(i.next),i=n=r),i=i.next}while(i!==n);return fs(i)}function ry(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&py(o,a)){let l=ld(o,a);o=fs(o,o.next),l=fs(l,l.next),Nr(o,e,t,i,s,r,0),Nr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function oy(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=od(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(fy(c));for(s.sort(ay),r=0;r<s.length;r++)t=ly(s[r],t);return t}function ay(n,e){return n.x-e.x}function ly(n,e){let t=cy(n,e);if(!t)return e;let i=ld(t,n);return fs(i,i.next),fs(t,t.next)}function cy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Gs(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Fr(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&hy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function hy(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function uy(n,e,t,i){let s=n;do s.z===0&&(s.z=Tc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dy(s)}function dy(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Tc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gs(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function py(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!my(n,e)&&(Fr(n,e)&&Fr(e,n)&&gy(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||ma(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ma(n,e){return n.x===e.x&&n.y===e.y}function ad(n,e,t,i){let s=Ao(Gt(n,e,t)),r=Ao(Gt(n,e,i)),o=Ao(Gt(t,i,n)),a=Ao(Gt(t,i,e));return!!(s!==r&&o!==a||s===0&&To(n,t,e)||r===0&&To(n,i,e)||o===0&&To(t,n,i)||a===0&&To(t,e,i))}function To(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ao(n){return n>0?1:n<0?-1:0}function my(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ad(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fr(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function gy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ld(n,e){let t=new Ac(n.i,n.x,n.y),i=new Ac(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ru(n,e,t,i){let s=new Ac(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ac(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Cu(e),Pu(i,e);let o=e.length;t.forEach(Cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Pu(i,t[l]);let a=ty.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Pu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ps=class n extends rn{constructor(e=new Gn([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:yy,E,S=!1,L,P,C,D;m&&(E=m.getSpacedPoints(h),S=!0,d=!1,L=m.computeFrenetFrames(h,!1),P=new U,C=new U,D=new U),d||(p=0,f=0,x=0,M=0);let q=a.extractPoints(c),g=q.shape,v=q.holes;if(!Li.isClockWise(g)){g=g.reverse();for(let ce=0,y=v.length;ce<y;ce++){let re=v[ce];Li.isClockWise(re)&&(v[ce]=re.reverse())}}let k=Li.triangulateShape(g,v),G=g;for(let ce=0,y=v.length;ce<y;ce++){let re=v[ce];g=g.concat(re)}function ne(ce,y,re){return y||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(y,re)}let Z=g.length,pe=k.length;function j(ce,y,re){let me,he,le,ze=ce.x-y.x,Te=ce.y-y.y,R=re.x-ce.x,b=re.y-ce.y,z=ze*ze+Te*Te,ie=ze*b-Te*R;if(Math.abs(ie)>Number.EPSILON){let ae=Math.sqrt(z),te=Math.sqrt(R*R+b*b),Me=y.x-Te/ae,ve=y.y+ze/ae,Ae=re.x-b/te,et=re.y+R/te,de=((Ae-Me)*b-(et-ve)*R)/(ze*b-Te*R);me=Me+ze*de-ce.x,he=ve+Te*de-ce.y;let Pe=me*me+he*he;if(Pe<=2)return new fe(me,he);le=Math.sqrt(Pe/2)}else{let ae=!1;ze>Number.EPSILON?R>Number.EPSILON&&(ae=!0):ze<-Number.EPSILON?R<-Number.EPSILON&&(ae=!0):Math.sign(Te)===Math.sign(b)&&(ae=!0),ae?(me=-Te,he=ze,le=Math.sqrt(z)):(me=ze,he=Te,le=Math.sqrt(z/2))}return new fe(me/le,he/le)}let ye=[];for(let ce=0,y=G.length,re=y-1,me=ce+1;ce<y;ce++,re++,me++)re===y&&(re=0),me===y&&(me=0),ye[ce]=j(G[ce],G[re],G[me]);let Ce=[],Ee,nt=ye.concat();for(let ce=0,y=v.length;ce<y;ce++){let re=v[ce];Ee=[];for(let me=0,he=re.length,le=he-1,ze=me+1;me<he;me++,le++,ze++)le===he&&(le=0),ze===he&&(ze=0),Ee[me]=j(re[me],re[le],re[ze]);Ce.push(Ee),nt=nt.concat(Ee)}for(let ce=0;ce<p;ce++){let y=ce/p,re=f*Math.cos(y*Math.PI/2),me=x*Math.sin(y*Math.PI/2)+M;for(let he=0,le=G.length;he<le;he++){let ze=ne(G[he],ye[he],me);ge(ze.x,ze.y,-re)}for(let he=0,le=v.length;he<le;he++){let ze=v[he];Ee=Ce[he];for(let Te=0,R=ze.length;Te<R;Te++){let b=ne(ze[Te],Ee[Te],me);ge(b.x,b.y,-re)}}}let ft=x+M;for(let ce=0;ce<Z;ce++){let y=d?ne(g[ce],nt[ce],ft):g[ce];S?(C.copy(L.normals[0]).multiplyScalar(y.x),P.copy(L.binormals[0]).multiplyScalar(y.y),D.copy(E[0]).add(C).add(P),ge(D.x,D.y,D.z)):ge(y.x,y.y,0)}for(let ce=1;ce<=h;ce++)for(let y=0;y<Z;y++){let re=d?ne(g[y],nt[y],ft):g[y];S?(C.copy(L.normals[ce]).multiplyScalar(re.x),P.copy(L.binormals[ce]).multiplyScalar(re.y),D.copy(E[ce]).add(C).add(P),ge(D.x,D.y,D.z)):ge(re.x,re.y,u/h*ce)}for(let ce=p-1;ce>=0;ce--){let y=ce/p,re=f*Math.cos(y*Math.PI/2),me=x*Math.sin(y*Math.PI/2)+M;for(let he=0,le=G.length;he<le;he++){let ze=ne(G[he],ye[he],me);ge(ze.x,ze.y,u+re)}for(let he=0,le=v.length;he<le;he++){let ze=v[he];Ee=Ce[he];for(let Te=0,R=ze.length;Te<R;Te++){let b=ne(ze[Te],Ee[Te],me);S?ge(b.x,b.y+E[h-1].y,E[h-1].x+re):ge(b.x,b.y,u+re)}}}se(),ue();function se(){let ce=s.length/3;if(d){let y=0,re=Z*y;for(let me=0;me<pe;me++){let he=k[me];je(he[2]+re,he[1]+re,he[0]+re)}y=h+p*2,re=Z*y;for(let me=0;me<pe;me++){let he=k[me];je(he[0]+re,he[1]+re,he[2]+re)}}else{for(let y=0;y<pe;y++){let re=k[y];je(re[2],re[1],re[0])}for(let y=0;y<pe;y++){let re=k[y];je(re[0]+Z*h,re[1]+Z*h,re[2]+Z*h)}}i.addGroup(ce,s.length/3-ce,0)}function ue(){let ce=s.length/3,y=0;we(G,y),y+=G.length;for(let re=0,me=v.length;re<me;re++){let he=v[re];we(he,y),y+=he.length}i.addGroup(ce,s.length/3-ce,1)}function we(ce,y){let re=ce.length;for(;--re>=0;){let me=re,he=re-1;he<0&&(he=ce.length-1);for(let le=0,ze=h+p*2;le<ze;le++){let Te=Z*le,R=Z*(le+1),b=y+me+Te,z=y+he+Te,ie=y+he+R,ae=y+me+R;Ye(b,z,ie,ae)}}}function ge(ce,y,re){l.push(ce),l.push(y),l.push(re)}function je(ce,y,re){Ze(ce),Ze(y),Ze(re);let me=s.length/3,he=w.generateTopUV(i,s,me-3,me-2,me-1);Xe(he[0]),Xe(he[1]),Xe(he[2])}function Ye(ce,y,re,me){Ze(ce),Ze(y),Ze(me),Ze(y),Ze(re),Ze(me);let he=s.length/3,le=w.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);Xe(le[0]),Xe(le[1]),Xe(le[3]),Xe(le[1]),Xe(le[2]),Xe(le[3])}function Ze(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Xe(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _y(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sc[s.type]().fromJSON(s)),new n(i,e.options)}},yy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],M=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(d,1-x),new fe(M,1-m)]:[new fe(a,1-l),new fe(h,1-u),new fe(f,1-x),new fe(p,1-m)]}};function _y(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Br=class n extends ra{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ei=class n extends rn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,x=new fe;for(let M=0;M<=s;M++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let M=0;M<s;M++){let p=M*(i+1);for(let m=0;m<i;m++){let w=m+p,E=w,S=w+i+1,L=w+i+2,P=w+1;a.push(E,S,P),a.push(S,L,P)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zi=class n extends rn{constructor(e=new Gn([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,x=d.holes;Li.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let w=x[p];Li.isClockWise(w)===!0&&(x[p]=w.reverse())}let M=Li.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let w=x[p];f=f.concat(w)}for(let p=0,m=f.length;p<m;p++){let w=f[p];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let p=0,m=M.length;p<m;p++){let w=M[p],E=w[0]+u,S=w[1]+u,L=w[2]+u;i.push(E,S,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vy(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function vy(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Oe=class n extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],x=[],M=[],p=[];for(let m=0;m<=i;m++){let w=[],E=m/i,S=0;m===0&&o===0?S=.5/t:m===i&&l===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){let P=L/t;u.x=-e*Math.cos(s+P*r)*Math.sin(o+E*a),u.y=e*Math.cos(o+E*a),u.z=e*Math.sin(s+P*r)*Math.sin(o+E*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(P+S,1-E),w.push(c++)}h.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let E=h[m][w+1],S=h[m][w],L=h[m+1][w],P=h[m+1][w+1];(m!==0||o>0)&&f.push(E,S,P),(m!==i-1||l<Math.PI)&&f.push(S,L,P)}this.setIndex(f),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(M,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cn=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let M=x/s*r,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(M),u.y=(e+t*Math.cos(p))*Math.sin(M),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let M=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,w=(s+1)*f+x;o.push(M,p,w),o.push(p,m,w)}this.setIndex(o),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var tt=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ro(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function My(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var er=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends er{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=e,a=2*t-i;break;case Uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*i-t;break;case Uh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),M=x*x,p=M*x,m=-d*p+2*d*M-d*x,w=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*x+1,E=(-1-f)*p+(1.5+f)*M+.5*x,S=f*p-f*M;for(let L=0;L!==a;++L)r[L]=m*o[h+L]+w*o[c+L]+E*o[l+L]+S*o[u+L];return r}},Cc=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Pc=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fo:t=this.InterpolantFactoryMethodDiscrete;break;case jl:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&My(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===La,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let M=t[u+x];if(M!==t[d+x]||M!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=jl;var ms=class extends Vn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Fo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Vn{};Ic.prototype.ValueTypeName="color";var Lc=class extends Vn{};Lc.prototype.ValueTypeName="number";var Dc=class extends er{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends Vn{InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Vn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Fo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Vn{};Uc.prototype.ValueTypeName="vector";var Nc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},Ey=new Nc,Fc=class{constructor(e){this.manager=e!==void 0?e:Ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ki=class extends tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dl=new Ut,Iu=new U,Lu=new U,la=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Du=new Ut,br=new U,fl=new U,Oc=class extends la{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),i.position.copy(br),fl.copy(i.position),fl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fl),i.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),Du.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}},Gi=class extends tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bc=class extends la{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ca=class extends tr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ha=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Uu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Uu(){return performance.now()}var eh="\\[\\]\\.:\\/",by=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",Sy="[^"+eh.replace("\\.","")+"]",wy=/((?:WC+[\/:])*)/.source.replace("WC",th),Ty=/(WCOD+)?/.source.replace("WCOD",Sy),Ay=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Cy=new RegExp("^"+wy+Ty+Ay+Ry+"$"),Py=["material","materials","bones","map"],Hc=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(by,"")}static parseTrackName(e){let t=Cy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Py.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Hc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var Nu=new Ut,ua=class{constructor(e,t,i=0,s=1/0){this.ray=new Wo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(e,t=!0,i=[]){return zc(e,this,i,t),i.sort(Fu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)zc(e[s],this,i,t);return i.sort(Fu),i}};function Fu(n,e){return n.distance-e.distance}function zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)zc(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);function nh(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function mn(n,e,t,{repeat:i=[1,1],srgb:s=!0,anisotropy:r=4}={}){let o=nh(n,e),a=o.getContext("2d");t(a,n,e);let l=new Hi(o);return l.wrapS=l.wrapT=Ks,l.repeat.set(i[0],i[1]),l.anisotropy=r,s&&(l.colorSpace=jt),l}function Rt(n,e,t){let i=`${Math.round(e*100)}_${Math.round(t*100)}`;if(n._repCache=n._repCache||{},n._repCache[i])return n._repCache[i];let s=n.clone();return s.wrapS=s.wrapT=Ks,s.repeat.set(e,t),s.needsUpdate=!0,n._repCache[i]=s,s}function Iy(n){let e=parseInt(n.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function kr(n,e){let[t,i,s]=Iy(n),r=o=>Math.max(0,Math.min(255,Math.round(o+e)));return`rgb(${r(t)},${r(i)},${r(s)})`}function pi(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mi({base:n="#9a4530",mortar:e="#d9c9b4",cols:t=6,rows:i=12,variance:s=16,mortarW:r=3,seed:o=7,grain:a=.06}={}){return mn(256,256,h=>{let u=pi(o);h.fillStyle=e,h.fillRect(0,0,256,256);let d=256/t,f=256/i,x=Math.max(1,r*.5);for(let M=0;M<i;M++){let p=M%2*d*.5;for(let m=-1;m<=t;m++){let w=m*d+p+x/2,E=M*f+x/2,S=d-x,L=f-x,P=(u()-.5)*2*s;h.fillStyle=kr(n,P),h.fillRect(w,E,S,L),h.fillStyle=`rgba(0,0,0,${a*u()})`,h.fillRect(w,E+L*.55+u()*L*.2,S,1.5),h.fillStyle=`rgba(255,255,255,${a*.7*u()})`,h.fillRect(w+u()*S*.3,E+1,S*(.3+u()*.4),1.5),h.fillStyle="rgba(0,0,0,0.06)",h.fillRect(w,E+L-2,S,2)}}for(let M=0;M<1400;M++){let p=u()*256,m=u()*256;h.fillStyle=u()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",h.fillRect(p,m,2,2)}},{repeat:[1,1]})}function ga({base:n="#9b9c9b",line:e="#6f7072",size:t=128}={}){return mn(512,512,(i,s,r)=>{let o=pi(11);i.fillStyle=n,i.fillRect(0,0,s,r);for(let a=0;a<7e3;a++){let l=o()>.5?255:0;i.fillStyle=`rgba(${l},${l},${l},${.05+o()*.06})`,i.fillRect(o()*s,o()*r,1.6,1.6)}i.strokeStyle=e,i.lineWidth=3;for(let a=0;a<=s;a+=t)i.beginPath(),i.moveTo(a,0),i.lineTo(a,r),i.stroke();for(let a=0;a<=r;a+=t)i.beginPath(),i.moveTo(0,a),i.lineTo(s,a),i.stroke()},{repeat:[1,1]})}function ih({base:n="#c58f4b",dark:e="#9a6a2d",seed:t=5}={}){return mn(512,512,(i,s,r)=>{let o=pi(t),a=i.createLinearGradient(0,0,0,r);a.addColorStop(0,kr(n,18)),a.addColorStop(.5,n),a.addColorStop(1,kr(n,-16)),i.fillStyle=a,i.fillRect(0,0,s,r);for(let l=0;l<90;l++){let c=o()*r;i.strokeStyle=o()>.5?e:kr(n,30),i.globalAlpha=.1+o()*.16,i.lineWidth=.8+o()*2.2,i.beginPath(),i.moveTo(0,c),i.bezierCurveTo(s*.3,c+(o()-.5)*16,s*.6,c+(o()-.5)*16,s,c+(o()-.5)*10),i.stroke()}i.globalAlpha=1},{repeat:[1,1]})}function cd(){return mn(256,512,(n,e,t)=>{n.fillStyle="#efe4cf",n.fillRect(0,0,e,t);for(let i=0;i<t;i+=26)n.fillStyle="rgba(120,98,70,0.35)",n.fillRect(0,i+22,e,3),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(0,i+1,e,2)},{repeat:[1,1]})}function sh(){return mn(256,256,(n,e,t)=>{let i=pi(9);n.fillStyle="#3c434c",n.fillRect(0,0,e,t);for(let s=0;s<t;s+=32){for(let r=s/32%2*24-24;r<e;r+=48)n.fillStyle=`rgba(${30+i()*30},${36+i()*30},${44+i()*34},0.55)`,n.fillRect(r+1,s+1,46,30);n.fillStyle="rgba(14,17,22,0.55)",n.fillRect(0,s,e,2)}},{repeat:[1,1]})}function hd(){return mn(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#6f86a6"),i.addColorStop(.5,"#8ea6c4"),i.addColorStop(1,"#647a99"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="rgba(230,238,248,0.65)",n.lineWidth=2;for(let s=0;s<=e;s+=32)n.beginPath(),n.moveTo(s,0),n.lineTo(s,t),n.stroke();for(let s=0;s<=t;s+=64)n.beginPath(),n.moveTo(0,s),n.lineTo(e,s),n.stroke()},{repeat:[1,1]})}function xa(){return mn(256,384,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#ffe9b8"),i.addColorStop(.45,"#ffd489"),i.addColorStop(1,"#f0a95a"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(160,90,36,0.28)";for(let r=0;r<4;r++)n.fillRect(18,250+r*28,e-36,12);let s=n.createRadialGradient(e/2,110,4,e/2,110,100);s.addColorStop(0,"rgba(255,252,236,0.95)"),s.addColorStop(1,"rgba(255,240,200,0)"),n.fillStyle=s,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.16)",n.beginPath(),n.moveTo(40,0),n.lineTo(100,0),n.lineTo(40,t),n.lineTo(-20,t),n.fill()},{repeat:[1,1]})}function ud(){return mn(512,128,(n,e,t)=>{n.fillStyle="#fbf8f1",n.fillRect(0,0,e,t),n.fillStyle="rgba(233,222,200,0.0)",n.strokeStyle="rgba(196,176,140,0.75)",n.lineWidth=3;let i=16,s=e/i;n.beginPath();for(let r=0;r<i;r++){let o=r*s;n.moveTo(o+s/2,t-2),n.ellipse(o+s/2,t-2,s/2,24,0,Math.PI,0,!0)}n.stroke();for(let r=0;r<i;r++){let o=r*s+s/2;n.fillStyle="rgba(205,186,150,0.85)";for(let a=0;a<5;a++){let l=a/5*Math.PI*2;n.beginPath(),n.arc(o+Math.cos(l)*7,t-44+Math.sin(l)*7,3.2,0,7),n.fill()}n.beginPath(),n.arc(o,t-44,3,0,7),n.fill(),n.strokeStyle="rgba(210,194,164,0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(o-s/2,t-88),n.quadraticCurveTo(o,t-100,o+s/2,t-88),n.stroke()}},{repeat:[1,1]})}function dd(){return mn(256,256,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="rgba(252, 249, 242, 0.95)",n.fillRect(0,0,e,t),n.globalCompositeOperation="destination-out";for(let i=0;i<9;i++){let s=16+i*28,r=i%2*14;for(let o=r;o<e+28;o+=28){n.beginPath(),n.arc(o,s,4.2,0,7),n.fill();for(let a=0;a<4;a++){let l=a*Math.PI/2+Math.PI/4;n.beginPath(),n.arc(o+Math.cos(l)*8.5,s+Math.sin(l)*8.5,2.1,0,7),n.fill()}}}for(let i=0;i<e;i+=21)n.beginPath(),n.arc(i+10,t-9,5.6,0,7),n.fill();n.globalCompositeOperation="source-over",n.fillStyle="rgba(206, 188, 152, 0.55)";for(let i=0;i<9;i++){let s=16+i*28,r=i%2*14;for(let o=r;o<e+28;o+=28)n.beginPath(),n.arc(o,s,1.5,0,7),n.fill()}},{repeat:[4,2]})}function fd(){let n=new Oe(140,32,20),e=new In({side:pn,depthWrite:!1,fog:!1,uniforms:{top:{value:new at("#2f5fa8")},mid:{value:new at("#7ba3d6")},low:{value:new at("#cfdeee")},horizon:{value:new at("#f6e3c4")},glowDir:{value:new U(.3,.1,1).normalize()}},vertexShader:`
      varying vec3 vDir;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 horizon; uniform vec3 glowDir;
      varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.05, 1.0);
        vec3 c = mix(horizon, low, smoothstep(0.0, 0.18, h));
        c = mix(c, mid, smoothstep(0.12, 0.42, h));
        c = mix(c, top, smoothstep(0.38, 0.9, h));
        // \uB0AE \uC2DC\uAC04 \uBD80\uB4DC\uB7EC\uC6B4 \uD587\uBE5B \uBC18\uC0AC
        float g = max(0.0, dot(normalize(vec3(d.x, 0.0, d.z)), glowDir));
        c += vec3(1.0, 0.9, 0.7) * pow(g, 4.0) * (1.0 - smoothstep(0.0, 0.45, h)) * 0.18;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new N(n,e);return t.frustumCulled=!1,t.renderOrder=-10,t}function pd(n){let i=nh(512,128),s=i.getContext("2d");(()=>{s.clearRect(0,0,512,128),s.font='700 44px "Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';let c=Math.min(s.measureText(n).width,442),h=Math.max(150,c+64),u=76,d=(512-h)/2,f=(128-u)/2,x=36;s.beginPath(),s.moveTo(d+x,f),s.arcTo(d+h,f,d+h,f+u,x),s.arcTo(d+h,f+u,d,f+u,x),s.arcTo(d,f+u,d,f,x),s.arcTo(d,f,d+h,f,x),s.closePath(),s.fillStyle="rgba(255,253,248,0.94)",s.fill(),s.lineWidth=3,s.strokeStyle="#E2D6BC",s.stroke(),s.fillStyle="#26332C",s.textAlign="center",s.textBaseline="middle",s.fillText(n,512/2,128/2+2,432)})();let o=new Hi(i);o.colorSpace=jt;let a=new Oi({map:o,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}),l=new hs(a);return l.scale.set(1.32,.33,1),l.renderOrder=20,l.userData.redraw=c=>{s.save(),s.clearRect(0,0,512,128),s.font='700 44px "Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif',s.fillStyle="rgba(255,253,248,0.94)",s.strokeStyle="#E2D6BC",s.lineWidth=3;let h=c;s.textAlign="center",s.textBaseline="middle";let u=Math.min(s.measureText(h).width,442),d=Math.max(150,u+64),f=76,x=(512-d)/2,M=(128-f)/2,p=36;s.beginPath(),s.moveTo(x+p,M),s.arcTo(x+d,M,x+d,M+f,p),s.arcTo(x+d,M+f,x,M+f,p),s.arcTo(x,M+f,x,M,p),s.arcTo(x,M,x+d,M,p),s.closePath(),s.fill(),s.stroke(),s.fillStyle="#26332C",s.fillText(h,512/2,128/2+2,432),s.restore(),o.needsUpdate=!0},l}function md(n,{bg:e="rgba(255,253,248,0.96)",fg:t="#2C3E35",border:i="#E9D5A8"}={}){let o=nh(640,160),a=o.getContext("2d");a.font='700 52px "Noto Serif CJK KR","AppleMyungjo","Batang",Georgia,serif';let l=Math.min(a.measureText(n).width,550),c=Math.max(190,l+80),h=92,u=(640-c)/2,d=(160-h)/2-6,f=40;a.beginPath(),a.moveTo(u+f,d),a.arcTo(u+c,d,u+c,d+h,f),a.arcTo(u+c,d+h,u,d+h,f),a.arcTo(u,d+h,u,d,f),a.arcTo(u,d,u+c,d,f),a.closePath(),a.fillStyle=e,a.fill(),a.lineWidth=4,a.strokeStyle=i,a.stroke(),a.beginPath(),a.moveTo(640/2-18,d+h-2),a.lineTo(640/2,d+h+20),a.lineTo(640/2+18,d+h-2),a.closePath(),a.fillStyle=e,a.fill(),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.fillText(n,640/2,d+h/2+3,540);let x=new Hi(o);x.colorSpace=jt;let M=new Oi({map:x,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,opacity:0}),p=new hs(M);return p.scale.set(1.7,.425,1),p.renderOrder=21,p}function gd({base:n="#b0563a",grout:e="#7d3f2c",size:t=128}={}){return mn(512,512,(i,s,r)=>{let o=pi(41);i.fillStyle=e,i.fillRect(0,0,s,r);for(let a=0;a<r;a+=t)for(let l=0;l<s;l+=t){let c=(o()-.5)*26;i.fillStyle=kr(n,c),i.fillRect(l+2,a+2,t-4,t-4),i.fillStyle=`rgba(255,220,190,${.05+o()*.06})`,i.fillRect(l+6+o()*30,a+8+o()*30,t*.4,2),i.fillStyle="rgba(60,20,10,0.08)",i.fillRect(l+2,a+t-6,t-4,4)}for(let a=0;a<2400;a++)i.fillStyle=o()>.5?"rgba(255,235,210,0.05)":"rgba(40,10,5,0.06)",i.fillRect(o()*s,o()*r,1.6,1.6)},{repeat:[1,1]})}function xd(){return mn(512,512,(n,e,t)=>{let s=e/8;for(let r=0;r<8;r++)for(let o=0;o<8;o++)n.fillStyle=(o+r)%2?"#c9d2b4":"#e6dcc6",n.fillRect(o*s,r*s,s,s),n.strokeStyle="rgba(120,110,90,0.45)",n.lineWidth=2,n.strokeRect(o*s+1,r*s+1,s-2,s-2)},{repeat:[1,1]})}function ya(n="#6b6e72"){return mn(128,128,(e,t,i)=>{let s=pi(51);e.fillStyle=n,e.fillRect(0,0,t,i);for(let r=0;r<2600;r++)e.fillStyle=s()>.5?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.1)",e.fillRect(s()*t,s()*i,1.5,1.5);e.strokeStyle="rgba(0,0,0,0.25)",e.lineWidth=4,e.strokeRect(3,3,t-6,i-6)},{repeat:[1,1]})}function ir(n,{w:e=512,h:t=256,bg:i="#f8f4ea",fg:s="#2c2a26",accent:r="#b04a36",font:o='700 44px "Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif',border:a=null,align:l="center",pad:c=20,lineGap:h=1.25}={}){return mn(e,t,u=>{u.fillStyle=i,u.fillRect(0,0,e,t),a&&(u.strokeStyle=a,u.lineWidth=Math.max(4,e*.012),u.strokeRect(6,6,e-12,t-12));let d=typeof n=="string"?n.split(`
`):n,f=parseInt((o.match(/(\d+)px/)||[0,40])[1],10);u.textAlign=l,u.textBaseline="middle";let x=d.length*f*h,M=t/2-x/2+f*h/2;d.forEach((p,m)=>{let w=typeof p=="object"&&p!==null,E=w?p.text:p,S=w&&p.size?p.size:f;u.font=o.replace(/\d+px/,S+"px"),u.fillStyle=w&&p.color?p.color:m===0?r:s,u.fillText(E,l==="center"?e/2:c,M,e-c*2),M+=f*h})},{repeat:[1,1]})}function Gr(n,e,t,i={}){return mn(n,e,t,i)}function yd(n){return mn(256,320,(e,t,i)=>{let s=pi(100+n);e.fillStyle="#6b4a30",e.fillRect(0,0,t,i),e.fillStyle="#3d2a1c",e.fillRect(12,12,t-24,i-24);let r=e.createLinearGradient(20,20,t-20,i-20);r.addColorStop(0,"#b9bcc0"),r.addColorStop(.5,"#8d9198"),r.addColorStop(1,"#a7abb1"),e.fillStyle=r,e.fillRect(26,26,t-52,i-52),e.fillStyle="rgba(70,74,80,0.65)";for(let o=0;o<7;o++){e.beginPath();let a=50+s()*(t-100),l=70+s()*(i-130),c=14+s()*26;e.ellipse(a,l,c,c*(.5+s()*.8),s()*3,0,7),e.fill()}e.fillStyle="rgba(60,60,66,0.85)",e.fillRect(t/2-7,70,14,140),e.fillRect(t/2-42,104,84,14),e.fillStyle="rgba(255,255,255,0.35)",e.fillRect(t/2-4,74,4,130),e.fillStyle="#f3ead8",e.font="700 30px Georgia,serif",e.textAlign="center",e.fillText(String(n),t/2,i-34)},{repeat:[1,1]})}function _d(){return mn(256,384,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#5b3a22"),i.addColorStop(.55,"#8a5a34"),i.addColorStop(1,"#3e2716"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=n.createRadialGradient(e/2,120,10,e/2,120,130);s.addColorStop(0,"rgba(255,230,170,0.75)"),s.addColorStop(1,"rgba(255,220,150,0)"),n.fillStyle=s,n.fillRect(0,0,e,t),n.fillStyle="#a8362c",n.beginPath(),n.moveTo(70,t),n.quadraticCurveTo(128,190,186,t),n.fill(),n.fillStyle="#d9b06a",n.beginPath(),n.moveTo(112,250),n.lineTo(128,330),n.lineTo(144,250),n.fill(),n.fillStyle="#e5b98f",n.beginPath(),n.arc(e/2,105,34,0,7),n.fill(),n.fillStyle="#5a3a22",n.beginPath(),n.arc(e/2,88,36,Math.PI,0),n.fill(),n.fillRect(e/2-38,88,8,46),n.fillRect(e/2+30,88,8,46),n.fillStyle="#d43a2e",n.beginPath(),n.arc(e/2-11,205,16,0,7),n.arc(e/2+11,205,16,0,7),n.fill(),n.beginPath(),n.moveTo(e/2-26,212),n.lineTo(e/2,252),n.lineTo(e/2+26,212),n.fill(),n.strokeStyle="#ffe9b0",n.lineWidth=4,n.beginPath(),n.moveTo(e/2,168),n.lineTo(e/2,210),n.moveTo(e/2-14,182),n.lineTo(e/2+14,182),n.stroke()},{repeat:[1,1]})}function V(n,e={}){return new tt({color:n,roughness:.82,metalness:0,...e})}function ke(n,e,t,i,s,r,o,a,{cast:l=!0,receive:c=!1,rot:h=null}={}){let u=new N(new Nt(e,t,i),s);return u.position.set(r,o,a),h&&u.rotation.set(h[0]||0,h[1]||0,h[2]||0),u.castShadow=l,u.receiveShadow=c,n.add(u),u}function vd(n,e){let t=n/2,i=e-t,s=new Gn;return s.moveTo(-t,0),s.lineTo(-t,i),s.absarc(0,i,t,Math.PI,0,!0),s.lineTo(t,0),s.closePath(),s}function Ly(n,e,t,i){let s=new Gn;s.moveTo(-i,0),s.lineTo(-i,t),s.absarc(0,t,i,Math.PI,0,!0),s.lineTo(i,0),s.closePath();let r=e/2,o=new us;return o.moveTo(-r,0),o.lineTo(-r,t),o.absarc(0,t,r,Math.PI,0,!0),o.lineTo(r,0),o.closePath(),s.holes.push(o),s}function Dy(n=1){let e=new We,t=V(16184298,{roughness:.55,emissive:3813410,emissiveIntensity:.16}),i=new N(new ot(.48*n,.56*n,.16*n,16),V(14605008,{roughness:.8}));i.position.y=.08*n,e.add(i);let s=new N(new tn(.44*n,1.5*n,16),t);s.position.y=.16*n+.75*n,e.add(s);let r=new N(new Oe(.3*n,14,12),t);r.scale.set(1,1.15,.8),r.position.y=1.62*n,e.add(r);let o=new N(new Oe(.16*n,14,12),t);o.position.y=2.02*n,e.add(o);let a=new N(new Oe(.172*n,14,10,0,Math.PI*2,0,Math.PI*.55),t);a.position.y=2.04*n,e.add(a);let l=new N(new zt(.075*n,.42*n,4,8),t);l.position.set(-.24*n,1.62*n,.2*n),l.rotation.set(.5,0,-.95),e.add(l);let c=new N(new zt(.075*n,.46*n,4,8),t);c.position.set(.3*n,1.42*n,.02),c.rotation.set(.1,0,.22),e.add(c);let h=new N(new Oe(.075*n,10,8),V(14263361,{metalness:.6,roughness:.35,emissive:8016400,emissiveIntensity:.45}));h.position.set(0,1.63*n,.26*n),e.add(h);let u=new N(new cn(.21*n,.022*n,6,20),V(14991482,{metalness:.6,roughness:.4}));return u.position.set(0,2.04*n,-.1*n),e.add(u),e.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),e}function Md(n=1,e=0){let t=new We,i=V(16184298,{roughness:.55,emissive:3813410,emissiveIntensity:.14}),s=new N(new tn(.26*n,.95*n,12),i);s.position.y=.48*n,t.add(s);let r=new N(new Oe(.125*n,12,10),i);r.position.y=1.06*n,t.add(r);for(let c of[-1,1]){let h=new N(new Oe(.24*n,10,8),i);h.scale.set(.38,1,.22),h.position.set(c*.24*n,.86*n,-.1*n),h.rotation.z=c*-.5,h.rotation.y=c*.35,t.add(h)}let o=new N(new zt(.045*n,.24*n,4,6),i);o.position.set(.22*n,.78*n,.08*n),o.rotation.z=.9+e*.25,t.add(o);let a=new N(new zt(.045*n,.24*n,4,6),i);a.position.set(-.22*n,.78*n,.08*n),a.rotation.z=-.9-e*.25,t.add(a);let l=new N(new cn(.15*n,.018*n,6,16),V(14991482,{metalness:.6,roughness:.4}));return l.position.set(0,1.1*n,-.06*n),t.add(l),t.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),t}function Uy(n=1){let e=new We,t=V(16250092,{roughness:.5,emissive:3813922,emissiveIntensity:.16}),i=new N(new tn(.36*n,1.42*n,18),t);i.position.y=.71*n,e.add(i);let s=new N(new Oe(.23*n,14,12),t);s.scale.set(1,1.25,.78),s.position.y=1.44*n,e.add(s);let r=new N(new Oe(.135*n,14,12),t);r.position.y=1.82*n,e.add(r);let o=new N(new Oe(.175*n,14,12,Math.PI*.55,Math.PI*1.35,0,Math.PI*.72),t);o.position.set(0,1.84*n,-.02*n),e.add(o);let a=new N(new ot(.17*n,.3*n,.5*n,14,1,!0,.75,Math.PI*2-1.5),t);a.position.set(0,1.6*n,-.03*n),e.add(a);let l=new N(new zt(.055*n,.3*n,4,8),t);l.position.set(.16*n,1.42*n,.22*n),l.rotation.set(-1.05,0,-.5),e.add(l);let c=new N(new zt(.055*n,.3*n,4,8),t);c.position.set(-.16*n,1.42*n,.22*n),c.rotation.set(-1.05,0,.5),e.add(c);let h=new N(new Oe(.07*n,8,8),t);h.position.set(0,1.55*n,.36*n),e.add(h);let u=new N(new cn(.245*n,.035*n,8,20),V(8825292,{roughness:.6}));u.rotation.x=Math.PI/2,u.position.y=1.06*n,u.scale.set(1,.84,1),e.add(u);let d=new N(new cn(.19*n,.02*n,6,20),V(14991482,{metalness:.65,roughness:.35}));return d.position.set(0,1.86*n,-.1*n),e.add(d),e.traverse(f=>{f.isMesh&&(f.castShadow=!0)}),e}function rh(n=1,e=1){let t=new We,i=V(5916214,{roughness:.95}),s=(()=>{let a=e*9301+49297;return()=>(a=(a*9301+49297)%233280,a/233280)})(),r=new N(new ot(.12*n,.2*n,2.6*n,8),i);r.position.y=1.3*n,r.castShadow=!0,t.add(r);let o=(a,l,c,h,u,d,f,x)=>{let M=new N(new ot(u*.55,u,h,6),i);if(M.position.set(a,l+Math.cos(f)*h*.45,c),M.rotation.set(0,d,f),M.castShadow=!0,t.add(M),x>0)for(let p=0;p<3;p++){let m=(s()-.5)*1.6;o(a+Math.sin(d+m)*Math.sin(f+m*.5)*h*.55,l+Math.cos(f+m*.4)*h*.72,c+Math.cos(d+m)*Math.sin(f+m*.5)*h*.55,h*.62,u*.62,d+m,f+(s()-.5)*1.1,x-1)}};return o(0,2.4*n,0,1.7*n,.11*n,.3,.35,2),o(0,2.2*n,0,1.6*n,.1*n,2.4,-.45,2),o(0,2.5*n,0,1.4*n,.09*n,4.2,.15,2),t}function Vr(n,e,t,i,s,r=1.25){let o=new We;o.position.set(e,0,t),o.rotation.y=s,n.add(o);let a=V(15329764,{roughness:.5,metalness:.3}),l=Gr(64,64,(u,d,f)=>{u.clearRect(0,0,d,f),u.strokeStyle="rgba(240,240,236,0.95)",u.lineWidth=2.5;for(let x=0;x<=4;x++)u.beginPath(),u.moveTo(x*16,0),u.lineTo(x*16,f),u.stroke(),u.beginPath(),u.moveTo(0,x*16),u.lineTo(d,x*16),u.stroke()},{repeat:[Math.max(1,Math.round(i/.35)),3]}),c=new N(new on(i,r),new tt({map:l,transparent:!0,alphaTest:.25,side:Ht,roughness:.6,metalness:.3,color:16777215}));c.position.y=r/2+.08,o.add(c),ke(o,i,.05,.05,a,0,r+.1,0,{cast:!1}),ke(o,i,.05,.05,a,0,.1,0,{cast:!1});let h=Math.max(2,Math.round(i/2.2));for(let u=0;u<=h;u++)ke(o,.07,r+.12,.07,a,-i/2+i*u/h,(r+.12)/2,0,{cast:!1});return o}function Ny(){let i=r=>(r+12.5)*40,s=r=>r*40;return Gr(1120,920,r=>{let o=pi(3);r.fillStyle="#4c5059",r.fillRect(0,0,1120,920);for(let u=0;u<22e3;u++){let d=58+Math.floor(o()*80);r.fillStyle=`rgba(${d},${d},${d+4},${.2+o()*.3})`;let f=o()>.92?3:1.6;r.fillRect(o()*1120,o()*920,f,f)}r.strokeStyle="rgba(20,22,26,0.35)",r.lineWidth=2;for(let u of[7.8,13.8,20.4])r.beginPath(),r.moveTo(0,s(u)),r.lineTo(1120,s(u)),r.stroke();let a=.11*40;r.strokeStyle="rgba(240,238,228,0.86)",r.lineWidth=a,r.lineCap="butt";let l=(u,d,f,x)=>{r.beginPath(),r.moveTo(i(u),s(d)),r.lineTo(i(f),s(x)),r.stroke()};for(let u of[-6,-3.6,-1.1,1.4,3.9,6.4])l(u,3,u,8);l(-6,8,6.4,8),l(-6,3,-3.6,3);let c=i(-4.8),h=s(5.6);r.fillStyle="rgba(240,240,232,0.92)",r.beginPath(),r.arc(c,h-.35*40,.28*40,0,7),r.fill(),r.lineWidth=.16*40,r.strokeStyle="rgba(240,240,232,0.92)",r.beginPath(),r.arc(c,h+.12*40,.62*40,-.4,Math.PI*.95),r.stroke(),r.beginPath(),r.moveTo(c,h-.15*40),r.lineTo(c,h+.2*40),r.lineTo(c+.5*40,h+.2*40),r.stroke(),r.strokeRect(i(-11.4),s(2.9),4.5*40,2.4*40),r.strokeRect(i(8.5),s(2.9),2.4*40,5.1*40);for(let u=0;u<=5;u++)l(-11.4+u*2,14.6,-11.4+u*2,20);l(-11.4,14.6,-1.4,14.6),l(-11.4,20,-1.4,20);for(let u=0;u<=9;u++)l(0+u*1.7,14.6,0+u*1.7,20);l(0,14.6,15.3,14.6),l(0,20,15.3,20),r.strokeStyle="rgba(220,190,80,0.28)",r.lineWidth=.1*40,r.setLineDash([1.2*40,1.2*40]),l(-12,11.3,15,11.3),r.setLineDash([])},{repeat:[1,1]})}function Ed(){let n=new We;n.name="exterior",n.add(fd()),n.add(Fy()),n.add(new ki(13623551,6969930,1));let e=new ti(16773336,2.2);e.position.set(16,26,20),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.left=-26,e.shadow.camera.right=26,e.shadow.camera.top=30,e.shadow.camera.bottom=-20,e.shadow.camera.near=1,e.shadow.camera.far=90,e.shadow.bias=-8e-4,n.add(e);let t=new ti(11125503,.5);t.position.set(-14,12,-18),n.add(t);let i=mi({base:"#90573f",mortar:"#d2ccc2",variance:22,seed:7,grain:.08}),s=mi({base:"#6f4032",mortar:"#3a3733",variance:18,seed:12,grain:.08}),r=mi({base:"#a06146",mortar:"#d8d2c8",variance:24,seed:21,grain:.09}),o=new tt({map:Rt(i,11.5,6.6),roughness:.94}),a=new tt({map:Rt(i,7.4,5.5),roughness:.94}),l=new tt({map:Rt(i,8,5.8),roughness:.94}),c=new tt({map:Rt(s,1.6,1.2),roughness:.94}),h=new tt({map:Rt(r,2.2,1.4),roughness:.93}),u=new tt({map:Rt(r,.8,.8),roughness:.93}),d=V(4095068,{roughness:.48,metalness:.35}),f=V(4947813,{roughness:.7,metalness:.1}),x=V(14277334,{roughness:.3,metalness:.65}),M=V(13620182,{roughness:.22,metalness:.85}),p=V(12764356,{roughness:.8}),m=V(12170410,{roughness:.9}),w=V(3883078,{roughness:.85}),E=V(13617338,{roughness:.85}),S=V(3948614,{roughness:.5,metalness:.5}),L=V(15921644,{roughness:.5}),P=new N(new on(28,23),new tt({map:Ny(),roughness:.96}));P.rotation.x=-Math.PI/2,P.position.set(1.5,0,11.5),P.receiveShadow=!0,n.add(P);let C=new N(new on(140,120),V(5659490,{roughness:.98}));C.rotation.x=-Math.PI/2,C.position.set(0,-.02,20),n.add(C);for(let[Y,_e]of[[-8.2,8.6],[9.4,12.2]])ke(n,_e,.55,.3,c,Y,.275,22.6),ke(n,_e,.08,.4,E,Y,.58,22.6),Vr(n,Y,22.6,_e,0,1.2).position.y=.58;Vr(n,-12.45,12.5,19.5,Math.PI/2,1.25),ke(n,.35,.5,23,c,15.6,.25,11.5);let D=new N(new Nt(15,8.6,18),o);D.position.set(0,4.3,-15),D.castShadow=!0,D.receiveShadow=!0,n.add(D);{let Y=new Gn;Y.moveTo(-8.2,0),Y.lineTo(8.2,0),Y.lineTo(0,3.3),Y.closePath();let _e=new ps(Y,{depth:18.6,bevelEnabled:!1}),Be=new N(_e,new tt({map:Rt(sh(),6,2),roughness:.85,color:9278620}));Be.position.set(0,8.6,-24.3),Be.castShadow=!0,n.add(Be)}let q=new tt({color:12572392,roughness:.15,metalness:.3,emissive:3360090,emissiveIntensity:.25});for(let Y of[-1,1])for(let _e of[-9.5,-13.5,-17.5,-21])ke(n,.1,2.9,1.5,L,Y*7.56,5,_e,{cast:!1}),ke(n,.14,2.5,1.2,q,Y*7.6,5,_e,{cast:!1});let g=0,v=new N(new Nt(15,7.5,6),l);v.position.set(0,3.75,-3),v.castShadow=!0,v.receiveShadow=!0,n.add(v),ke(n,15.2,.16,6.2,f,0,7.56,-3,{cast:!1,receive:!0}),ke(n,15.7,.5,.6,d,0,7.82,.05),ke(n,15.7,.5,.6,d,0,7.82,-6.05);for(let Y of[-1,1])ke(n,.6,.5,6.2,d,Y*7.55,7.82,-3);for(let Y=-7.4;Y<=7.41;Y+=1.06)ke(n,.07,.42,.07,d,Y,8.28,.05,{cast:!1});let W=[-4.6,0,4.6],k=xa(),G=new yt({map:k,toneMapped:!1});W.forEach((Y,_e)=>{let Be=new ps(Ly(4,3,3.15,2),{depth:.22,bevelEnabled:!1}),ct=new N(Be,h);ct.position.set(Y,.02,g-.02),ct.castShadow=!0,n.add(ct);let lt=new N(new zi(vd(3,4.65)),new tt({map:Rt(i,1,1.4),roughness:.94,color:12103848}));lt.position.set(Y,.02,g-.005),n.add(lt);let Rn=new N(new zi(vd(2.55,4.3)),G);if(Rn.position.set(Y,.02,g+.01),n.add(Rn),ke(n,.62,1.9,.3,u,Y,6.35,g+.1),ke(n,1.55,.56,.3,u,Y,6.55,g+.1),ke(n,.62,.14,.34,E,Y,7.36,g+.1,{cast:!1}),ke(n,.62,.14,.34,E,Y,5.38,g+.1,{cast:!1}),_e===2){for(let xn of[-1,1]){let Cn=new We;Cn.position.set(Y+xn*1.9/4,0,g+.12),n.add(Cn),ke(Cn,1.9/2-.05,2.42,.06,G,0,.04+2.42/2,0,{cast:!1}),ke(Cn,.09,2.42,.1,M,-xn*(1.9/4-.05),.04+2.42/2,0),ke(Cn,.09,2.42,.1,M,xn*(1.9/4-.05),.04+2.42/2,0),ke(Cn,1.9/2-.02,.1,.1,M,0,.04+2.42,0),ke(Cn,1.9/2-.02,.1,.1,M,0,.04+.05,0)}ke(n,1.9+.3,.22,.3,M,Y,.04+2.42+.13,g+.14),ke(n,.34,.08,.14,S,Y,.04+2.42+.1,g+.3,{cast:!1}),ke(n,2.3,.03,1.25,V(3356219,{roughness:.95}),Y,.03,g+1,{cast:!1,receive:!0});let Nn=new N(new on(.4,.55),new yt({map:ir(["7","\uBA39\uAC13\uB85C","38\uBC88\uAE38"],{w:128,h:176,bg:"#1f4f9a",fg:"#ffffff",accent:"#ffffff",font:'700 34px "Noto Sans CJK KR",sans-serif',lineGap:1.25})}));Nn.position.set(Y+1.75,1.75,g+.2),n.add(Nn)}else{for(let Nn of[-1,1])ke(n,.1,2.75+.1,.14,L,Y+Nn*2.3/2,.3+2.75/2,g+.16);ke(n,2.3+.1,.1,.14,L,Y,.3+2.75,g+.16),ke(n,2.3+.1,.12,.14,L,Y,.3,g+.16),ke(n,.07,2.75,.14,L,Y-2.3/6,.3+2.75/2,g+.16),ke(n,.07,2.75,.14,L,Y+2.3/6,.3+2.75/2,g+.16),ke(n,2.3,.07,.14,L,Y,.3+2.75*.72,g+.16)}let Mi=new Gi(16757865,10,10,2);Mi.position.set(Y,1.9,g+1.8),n.add(Mi)}),ke(n,5.8,.06,3.1,p,4.5,.03,1.55,{receive:!0,cast:!1});for(let Y=0;Y<6;Y++)ke(n,.03,.065,3.05,V(10132636),1.65+Y*.95,.032,1.55,{cast:!1});ke(n,7.9,.05,1.3,p,-2.3,.025,1.75,{receive:!0,cast:!1});let ne=M;for(let Y of[.55,.95]){let _e=new N(new ot(.028,.028,8.2,8),ne);_e.rotation.z=Math.PI/2,_e.position.set(-1.9,Y,2.55),_e.castShadow=!0,n.add(_e)}for(let Y=-6;Y<=2.3;Y+=1.38)ke(n,.05,.98,.05,ne,Y,.49,2.55);for(let Y of[.55,.95]){let _e=new N(new ot(.028,.028,1.4,8),ne);_e.rotation.z=Math.PI/2,_e.position.set(2,Y,2.55),n.add(_e)}let Z=new N(new on(4.4,.7),new tt({map:ir(["\uC131\uD0C4\uC758 \uD3C9\uD654\uAC00 \uAC00\uB4DD\uD558\uAE38 \uBE55\uB2C8\uB2E4"],{w:768,h:128,bg:"#3d2b56",fg:"#f6ead0",accent:"#f6ead0",font:'700 44px "Noto Serif CJK KR",serif'}),roughness:.9}));Z.position.set(0,6.95,g+.42),n.add(Z);let pe=8.3,j=Dy(1.12);j.position.set(0,pe,-1.15),n.add(j);for(let[Y,_e]of[[-5.1,0],[-2.65,1],[2.65,1],[5.1,0]]){let Be=Md(1,_e);Be.position.set(Y,pe,-1.15),Be.rotation.y=Math.PI,n.add(Be)}let ye=new Oe(.075,8,6),Ce=new yt({color:16765562,toneMapped:!1}),Ee=[];for(let Y=-7.2;Y<=7.21;Y+=.48)Ee.push([Y,7.95,.32]);for(let Y=-7.2;Y<=7.21;Y+=.48)Ee.push([Y,8.6,.05]);let nt=new Bi(ye,Ce,Ee.length),ft=new $t;Ee.forEach((Y,_e)=>{ft.position.set(Y[0],Y[1],Y[2]),ft.updateMatrix(),nt.setMatrixAt(_e,ft.matrix)}),nt.instanceMatrix.needsUpdate=!0,n.add(nt);let se=new tt({map:Rt(hd(),3,1),roughness:.35,metalness:.45,color:12175582,emissive:2437706,emissiveIntensity:.25});for(let Y of[-6.4,-2.2,2.2,6.4])for(let _e of[-4.4,-5.6])ke(n,.14,1.9,.14,S,Y,8.55,_e);for(let Y of[-4.2,-5.8])ke(n,13.6,.1,.1,S,0,9.5,Y);for(let Y of[-1,1])for(let _e of[-4.4,-5.5]){let Be=new N(new Nt(6.2,.07,1.25),se);Be.position.set(Y*3.4,9.66,_e),Be.rotation.x=-.22,Be.castShadow=!0,n.add(Be)}let ue=new We;ue.position.set(10.4,0,-13),n.add(ue);let we=new tt({map:Rt(i,2,6.6),roughness:.94});ke(ue,3.6,11.4,3.6,we,0,5.7,0);let ge=new tt({map:Rt(cd(),2.2,2.6),roughness:.85});ke(ue,3.4,4,3.4,ge,0,13.4,0),ke(ue,3.85,.26,3.85,V(15853781),0,11.3,0),ke(ue,3.9,.3,3.9,V(15853781),0,15.5,0);for(let Y of[-1,1])for(let _e of[-1,1])ke(ue,.18,4,.18,V(16117730),Y*1.66,13.4,_e*1.66);let je=V(3093821,{roughness:.8}),Ye=V(5990002,{roughness:.7});for(let Y=0;Y<4;Y++){let _e=new We,Be=Y*Math.PI/2;_e.rotation.y=Be,_e.position.set(Math.sin(Be)*1.72,13.4,Math.cos(Be)*1.72),ue.add(_e),ke(_e,1.2,2.1,.08,je,0,0,0,{cast:!1});for(let ct=0;ct<7;ct++)ke(_e,1.05,.07,.1,Ye,0,-.78+ct*.26,.02,{cast:!1});ke(_e,1.5,.14,.16,V(16117730),0,1.12,.03),ke(_e,.14,2.3,.16,V(16117730),-.66,0,.03),ke(_e,.14,2.3,.16,V(16117730),.66,0,.03)}let Ze=new We;Ze.position.set(0,14.6,0),ue.add(Ze);let Xe=[new fe(.03,.34),new fe(.19,.32),new fe(.28,.16),new fe(.32,-.06),new fe(.38,-.2),new fe(.45,-.25)],ce=V(11565626,{metalness:.75,roughness:.35,emissive:2758662,emissiveIntensity:.25}),y=new N(new Ur(Xe,18),ce);y.position.y=-.42,y.material.side=Ht,Ze.add(y),ke(Ze,.06,.5,.06,S,0,.22,0);let re=new tt({map:Rt(sh(),3,2),roughness:.8,color:9080985}),me=new N(new tn(2.85,3.3,8),re);me.position.y=17.3,me.rotation.y=Math.PI/8,me.castShadow=!0,ue.add(me);let he=new N(new ot(2.9,2.9,.12,8),V(4870490,{roughness:.6,metalness:.3}));he.position.y=15.66,he.rotation.y=Math.PI/8,ue.add(he);let le=new We;le.position.y=19,ue.add(le);let ze=V(12753490,{metalness:.75,roughness:.3,emissive:3811852,emissiveIntensity:.35}),Te=new N(new cn(.42,.06,8,22),ze);Te.rotation.x=Math.PI/2,Te.position.y=.16,le.add(Te);let R=new N(new Oe(.24,12,10),ze);R.position.y=.05,le.add(R);for(let Y=0;Y<8;Y++){let _e=Y/8*Math.PI*2,Be=new N(new tn(.06,.32,6),ze);Be.position.set(Math.cos(_e)*.42,.36,Math.sin(_e)*.42),le.add(Be)}let b=V(3554372,{roughness:.5,metalness:.55});ke(le,.1,1.6,.1,b,0,1.5,0),ke(le,.72,.1,.1,b,0,1.7,0),ke(n,4.2,4.6,10.4,a,9.5,2.3,-5.6,{cast:!0,receive:!0}),ke(n,4.4,.14,10.6,w,9.5,4.67,-5.6,{cast:!1});let z=22.3;for(let Y of[-1,1]){ke(n,1,2.45,1,c,Y*2.5,1.225,z),ke(n,1.2,.14,1.2,E,Y*2.5,2.52,z);let _e=Md(1.05,0);_e.position.set(Y*2.5,2.6,z),_e.rotation.y=Math.PI,n.add(_e)}let ie=new N(new cn(2.5,.06,6,40,Math.PI),S);ie.position.set(0,2.6,z),ie.scale.set(1,.68,1),n.add(ie);for(let Y=1;Y<=8;Y++){let _e=Y/9*Math.PI,Be=new N(new Nt(.34,.03,.04),S);Be.position.set(Math.cos(_e)*2.42,2.6+Math.sin(_e)*2.42*.68,z),Be.rotation.z=Math.atan2(Math.sin(_e)*.68,-Math.cos(_e))+Math.PI/2,n.add(Be)}for(let Y of[-1,1]){ke(n,1.9,.06,.06,L,Y*1,1.35,z),ke(n,1.9,.06,.06,L,Y*1,.18,z);for(let _e=0;_e<7;_e++)ke(n,.05,1.3,.05,L,Y*(.2+_e*.26),.72,z,{cast:!1})}{let Y=new We;Y.position.set(4.6,0,z-.1),n.add(Y),ke(Y,1.5,1.15,.08,M,0,1.45,0);let _e=new N(new on(1.34,1),new yt({map:ir(["\uCC9C\uB9C8\uC131\uB2F9","\uBBF8\uC0AC \uC548\uB0B4","\uC8FC\uC77C 09:00 \xB7 11:00 \xB7 14:00","\uD1A0 16:00 \xB7 19:00","\uD3C9\uC77C 10:00 (\uD654 19:00)"],{w:512,h:384,bg:"#f7f4ec",fg:"#2c2a26",accent:"#a43d2c",font:'700 42px "Noto Sans CJK KR",sans-serif',lineGap:1.45,border:"#b9b3a6"})}));_e.position.set(0,1.45,.045),Y.add(_e);for(let Be of[-1,1])ke(Y,.07,.9,.07,M,Be*.6,.45,0)}for(let[Y,_e]of[[-8.8,21],[6.6,3.2]]){let Be=new N(new ot(.06,.09,3.4,8),S);Be.position.set(Y,1.7,_e),Be.castShadow=!0,n.add(Be);let ct=new N(new Oe(.22,12,10),new yt({color:16771520,toneMapped:!1}));ct.position.set(Y,3.55,_e),n.add(ct);let lt=new N(new tn(.3,.22,8),S);lt.position.set(Y,3.8,_e),n.add(lt)}let ae=rh(1.3,3);ae.position.set(13.8,0,9.4),n.add(ae);let te=rh(1,7);te.position.set(-11.2,0,19.2),n.add(te);let Me=rh(.95,11);Me.position.set(7.2,0,21.2),n.add(Me);let ve=[V(5072962,{roughness:.95,flatShading:!0}),V(6192208,{roughness:.95,flatShading:!0}),V(4283192,{roughness:.95,flatShading:!0})],Ae=(Y,_e,Be,ct=0)=>{let lt=new N(new Br(Be,1),ve[ct%3]);lt.position.set(Y,Be*.72,_e),lt.scale.set(1.15,.82,1.05),lt.rotation.y=Y*1.3,lt.castShadow=!0,n.add(lt)};for(let Y=0;Y<18;Y++)Ae(-11.2+Y*1.42,21.7,.55+Y%3*.08,Y);for(let Y=0;Y<3;Y++)Ae(-8.4-Y*.9,.9+Y*.3,.55,Y),Ae(8.4+Y*.9,1+Y*.3,.55,Y+1);let et=new U(-10.3,0,12),de=new We;de.position.copy(et),de.rotation.y=Math.PI/2,n.add(de),ke(n,3.6,.28,2.6,V(8024936,{roughness:.95}),et.x+.3,.14,et.z,{receive:!0});let Pe=[V(9078138,{roughness:.96,flatShading:!0}),V(7762280,{roughness:.96,flatShading:!0}),V(10065034,{roughness:.94,flatShading:!0})],Ge=(Y,_e,Be,ct,lt=1,Rn=.85,Mi=.9,$n=0)=>{let Vt=new N(new oa(ct,1),Pe[$n%3]);Vt.position.set(Y,_e,Be),Vt.scale.set(lt,Rn,Mi),Vt.rotation.set(Y*.7,_e*1.3,Be*.4),Vt.castShadow=!0,de.add(Vt)};Ge(-1.15,.95,-.45,.85,1,1.15,.8,0),Ge(1.15,.95,-.45,.85,1,1.15,.8,1),Ge(0,3.15,-.6,1.05,1.55,.7,.72,2),Ge(0,1.65,-1.2,1.4,1.3,1.3,.5,1),Ge(-1.85,2.15,-.7,.8,1,1.05,.8,1),Ge(1.88,2.05,-.65,.78,1,1.05,.8,0),Ge(-.62,.45,.8,.55,1.2,.6,1,2),Ge(.68,.42,.85,.5,1.15,.55,1,0),Ge(0,.52,.02,.86,1.22,.44,.95,1);let Ke=Uy(1.06);Ke.position.set(0,.84,.14),de.add(Ke);let Re=[V(5401923,{roughness:.95,flatShading:!0}),V(6784335,{roughness:.95,flatShading:!0}),V(4480058,{roughness:.95,flatShading:!0})],it=(Y,_e,Be,ct)=>{let lt=new N(new Br(Be,1),Re[ct%3]);lt.position.set(Y,Be*.62,_e),lt.scale.set(1.2,.8,1.05),lt.castShadow=!0,de.add(lt)};it(-2.15,.55,.62,0),it(2.2,.6,.6,1),it(-2.55,-.75,.7,2),it(2.6,-.7,.72,0),it(.2,-1.75,.8,1),it(-1.75,-1.75,.66,0);let Et=[15907014,16774384,13218790,16241274].map(Y=>V(Y,{roughness:.7,emissive:Y,emissiveIntensity:.08}));for(let Y=0;Y<16;Y++){let _e=new N(new Oe(.055+Y%3*.015,6,5),Et[Y%4]),Be=Y/16*Math.PI*2;_e.position.set(Math.cos(Be)*(1.1+Y%4*.28),.42+Y%3*.12,.65+Math.sin(Be)*.3+.35),de.add(_e)}let F=new Gi(16769208,8,7,2);F.position.set(.8,2,1.6),de.add(F),Vr(n,-12.05,9.5,5,Math.PI/2,1.25),Vr(n,-12.05,15,6.5,Math.PI/2,1.25),Vr(n,-10.9,13.35,2.6,0,1.25);let Ie=new yt({color:16766346,transparent:!0,opacity:.55,side:Ht,depthWrite:!1,toneMapped:!1}),K=(Y,_e,Be=.75,ct=.035)=>{let lt=new N(new ei(Be*.82,Be,44),Ie.clone());return lt.rotation.x=-Math.PI/2,lt.position.set(Y,ct,_e),n.add(lt),lt},oe=new U(-8.4,0,12),be=[{id:"mary",label:"\uC131\uBAA8\uC0C1\uAED8 \uC778\uC0AC",icon:"i-bow",x:oe.x,z:oe.z,r:1.9,ring:K(oe.x,oe.z,.8)},{id:"jesus",label:"\uC608\uC218 \uC131\uC2EC\uC0C1\uAED8 \uC778\uC0AC",icon:"i-bow",x:0,z:6.2,r:2,ring:K(0,6.2,.8)},{id:"door",label:"\uC131\uC804 \uB4E4\uC5B4\uAC00\uAE30",icon:"i-door",x:4.6,z:1.45,r:1.7,ring:K(4.6,1.45,.85)}],Le=[{type:"box",minX:-7.7,maxX:11.7,minZ:-26,maxZ:.3},{type:"box",minX:-12.6,maxX:-2,minZ:22.1,maxZ:23},{type:"box",minX:2,maxX:15.7,minZ:22.1,maxZ:23},{type:"box",minX:-12.7,maxX:-12.2,minZ:0,maxZ:23},{type:"box",minX:15.3,maxX:15.9,minZ:0,maxZ:23},{type:"circle",x:-10.3,z:12,r:1.75},{type:"circle",x:13.8,z:9.4,r:.45},{type:"circle",x:-11.2,z:19.2,r:.4},{type:"circle",x:7.2,z:21.2,r:.4},{type:"circle",x:-8.8,z:21,r:.25},{type:"circle",x:6.6,z:3.2,r:.25},{type:"box",minX:4,maxX:5.2,minZ:22,maxZ:22.5},{type:"box",minX:-11.6,maxX:15.6,minZ:21.4,maxZ:22.1}],pt={minX:-11.9,maxX:15,minZ:.55,maxZ:21.2},Ct=-1,Yt=null;function gt(Y,_e){if(Ct>=0){Ct+=Y;let Be=Ct,ct=Math.max(0,1-Be/6.2)*.45;Ze.rotation.z=Math.sin(Be*3.4)*ct,Be>6.3&&(Ct=-1,Ze.rotation.z=0,Yt&&(Yt(),Yt=null))}for(let Be of be){let ct=1+Math.sin(_e*2.3+Be.x)*.07;Be.ring&&(Be.ring.scale.set(ct,ct,1),Be.ring.material.opacity=.42+Math.sin(_e*2.3+Be.x)*.16)}F.intensity=7+Math.sin(_e*1.7)*1.5}function Kt(){return Ct=0,new Promise(Y=>{Yt=Y})}return{group:n,colliders:Le,bounds:pt,zones:be,update:gt,ringBell:Kt,heightAt:()=>0,lookPoints:{mary:{x:et.x,z:et.z},jesus:{x:0,z:-1.15},door:{x:4.6,z:0}},doorPoint:{x:4.6,z:1.45},exteriorName:"\uB9C8\uB2F9"}}function Fy(){return new We}var oh=(n,e,t)=>Math.max(e,Math.min(t,n));function bd({candleStates:n=[]}={}){let e=new We;e.name="interior",e.visible=!1;let t=null;e.add(new ki(16774374,11573892,2.6)),e.add(new ca(16773344,.5));let i=new ti(16771535,.9);i.position.set(4,9,6),e.add(i);let s=(T,I,H,J=30,ee=16,Ue=16770237)=>{let Qe=new Gi(Ue,J,ee,2);return Qe.position.set(T,I,H),e.add(Qe),Qe},r=s(0,5.5,-5,62,26),o=s(0,5.5,-12,62,26),a=s(0,5.3,-16.8,60,22,16769200),l=s(.3,2.4,3.4,46,16),c=s(8,2.3,2.7,22,11),h=s(1.6,6,-.8,34,15),u=s(-2,-.8,-4.5,28,15,16773341),d=s(2.4,3,-19.8,6,6,16734784),f=mi({base:"#bfa089",mortar:"#ece7de",variance:15,seed:31,grain:.07}),x=mi({base:"#c2a288",mortar:"#ece6dc",variance:15,seed:44,grain:.07}),M=mi({base:"#704236",mortar:"#3a3733",variance:16,seed:57,grain:.08}),p=mi({base:"#93583f",mortar:"#d4cdc2",variance:20,seed:61,grain:.08}),m=(T,I,H,J={})=>new tt({map:Rt(T,Math.max(.4,I/1.15),Math.max(.4,H/1.15)),roughness:.93,...J}),w=(T,I)=>m(f,T,I),E=(T,I)=>m(M,T,I),S=(T,I)=>m(p,T,I),L=V(16184300,{roughness:.9}),P=V(16316144,{roughness:.95}),C=V(15853784,{roughness:.88}),D=V(16184040,{roughness:.42}),q=V(13674072,{metalness:.78,roughness:.3,emissive:3811852,emissiveIntensity:.35}),g=V(12556884,{metalness:.75,roughness:.32}),v=V(4995626,{metalness:.55,roughness:.5}),W=V(9401680,{metalness:.62,roughness:.42,emissive:2759946,emissiveIntensity:.2}),k=V(7309946,{metalness:.5,roughness:.55}),G=ih({base:"#c7934f",dark:"#9b6b2e",seed:5}),ne=new tt({map:Rt(G,2.2,1),roughness:.6}),Z=new tt({map:Rt(G,.6,1.2),roughness:.6}),pe=new tt({map:Rt(j(),1,1),roughness:.6,color:14136186});function j(){return ih({base:"#d9ae6a",dark:"#b28440",seed:8})}let ye=new tt({map:Rt(G,1,1),roughness:.6,color:9398844}),Ce=new tt({map:Rt(ga(),7.2,10.8),roughness:.7,color:13619410}),Ee=new tt({map:Rt(ga(),2,2.4),roughness:.62,color:12172221}),nt=(T,I)=>new tt({map:Rt(gd(),T/1.2,I/1.2),roughness:.86}),ft=(T,I)=>new tt({map:Rt(xd(),T/1.6,I/1.6),roughness:.8}),se=new tt({map:Rt(ya("#6c7075"),1,4),roughness:.98}),ue=V(9058868,{roughness:.98}),we=V(13620182,{roughness:.22,metalness:.85}),ge=V(14277334,{roughness:.3,metalness:.6}),je=new yt({map:xa(),toneMapped:!1}),Ye=new tt({color:13624302,roughness:.1,metalness:.2,transparent:!0,opacity:.35,side:Ht}),Ze=V(10329499,{roughness:.8}),Xe=[],ce=[];function y(T,I,H,J,ee,Ue,Qe,rt,{cast:It=!0,receive:Tt=!1,rot:Wt=null}={}){let Xt=new N(new Nt(I,H,J),ee);return Xt.position.set(Ue,Qe,rt),Wt&&Xt.rotation.set(Wt[0]||0,Wt[1]||0,Wt[2]||0),Xt.castShadow=It,Xt.receiveShadow=Tt,T.add(Xt),ce.push(Xt),Xt}function re(T,I,H,J,ee,Ue,Qe,{collide:rt=!0,yMin:It=null,yMax:Tt=null,cast:Wt=!1,receive:Xt=!0}={}){y(e,I-T,J-H,Ue-ee,Qe,(T+I)/2,(H+J)/2,(ee+Ue)/2,{cast:Wt,receive:Xt}),rt&&Xe.push({type:"box",minX:T,maxX:I,minZ:ee,maxZ:Ue,yMin:It===null?-9:It,yMax:Tt===null?9:Tt})}function me(T,I,H,J=-9,ee=9){Xe.push({type:"circle",x:T,z:I,r:H,yMin:J,yMax:ee})}function he(T,I,H,J,ee,Ue){let Qe=new N(new on(I-T,J-H),Ue);return Qe.rotation.x=-Math.PI/2,Qe.position.set((T+I)/2,ee,(H+J)/2),Qe.receiveShadow=!0,e.add(Qe),Qe}function le(T,I,H,J,ee,Ue,Qe=0,rt={}){let It=ir(T,rt),Tt=new N(new on(I,H),new yt({map:It,transparent:!!rt.transparent,toneMapped:!1}));return Tt.position.set(J,ee,Ue),Tt.rotation.y=Qe,e.add(Tt),Tt}he(-7.2,7.2,-21.2,.4,0,Ce);let ze=Gr(256,256,(T,I,H)=>{T.fillStyle="#b98f3f",T.fillRect(0,0,I,H);let J=(()=>{let ee=13;return()=>(ee=(ee*9301+49297)%233280,ee/233280)})();for(let ee=0;ee<H;ee+=16)for(let Ue=0;Ue<I;Ue+=16)T.fillStyle=`rgba(${200+J()*50},${150+J()*50},${60+J()*40},0.55)`,T.fillRect(Ue+1,ee+1,14,14)}),Te=new tt({map:Rt(ze,6,4),roughness:.55,metalness:.25});y(e,14.4,.45,3.9,V(13144702,{roughness:.8}),0,.225,-19.25,{cast:!1,receive:!0});let R=new N(new on(14.4,3.9),Te);R.rotation.x=-Math.PI/2,R.position.set(0,.452,-19.25),R.receiveShadow=!0,e.add(R),y(e,14.4,.15,.3,V(13144702,{roughness:.8}),0,.075,-17.45,{cast:!1,receive:!0}),y(e,14.4,.3,.3,V(13144702,{roughness:.8}),0,.15,-17.75,{cast:!1,receive:!0});for(let[T,I]of[[-17.32,.155],[-17.62,.305],[-17.92,.455]])y(e,14,.012,.06,V(2960688),0,I,T,{cast:!1});re(-7.6,-7.2,0,6.8,-21.2,.4,w(21.6,6.8),{yMin:-3}),re(7.2,7.6,0,6.8,-21.2,-1.9,w(19.3,6.8),{yMin:-3}),re(7.2,7.6,0,3.4,-1.9,.4,w(2.3,3.4),{yMin:-3,yMax:3.35}),re(7.2,7.6,5.4,6.8,-1.9,.4,w(2.3,1.4),{yMin:5.35}),y(e,.06,.95,21.4,Ze,-7.18,.475,-10.4,{cast:!1}),y(e,.06,.95,19.2,Ze,7.18,.475,-11.5,{cast:!1});for(let T of[-1,1]){y(e,.08,.6,20.6,V(15330540,{roughness:.5}),T*7.24,6.28,-9.6,{cast:!1}),y(e,.1,.44,20.2,new tt({color:14477552,roughness:.2,metalness:.2,emissive:10466500,emissiveIntensity:.5}),T*7.2,6.28,-9.6,{cast:!1});for(let I=-19.6;I<=.2;I+=.95)y(e,.14,.6,.07,V(13620179),T*7.2,6.28,I,{cast:!1})}re(-7.2,-.95,0,6.8,.4,.7,w(6.25,6.8),{yMin:-3}),re(.95,7.2,0,6.8,.4,.7,w(6.25,6.8),{yMin:-3}),re(-.95,.95,2.5,6.8,.4,.7,w(1.9,4.3),{collide:!1,cast:!1});for(let T of[-1,1]){let I=new We;I.position.set(T*.95,0,.72),I.rotation.y=T*1.72,e.add(I),y(I,.9,2.4,.07,pe,-T*.45,1.22,0,{cast:!1}),y(I,.14,1.55,.085,V(14411758,{roughness:.15,metalness:.2,emissive:6715272,emissiveIntensity:.25}),-T*.45,1.35,.02,{cast:!1});let H=new N(new Oe(.035,8,6),g);H.position.set(-T*.78,1.1,.06),I.add(H)}y(e,2.3,.22,.14,L,0,2.61,.55,{cast:!1});for(let T of[-1,1])y(e,.14,2.7,.2,L,T*1.02,1.35,.55,{cast:!1});for(let T of[-1,1])y(e,.24,.28,.04,V(2105894),T*1.6,2,.4,{cast:!1}),y(e,.05,.16,.05,V(15855074),T*1.6,2,.385,{cast:!1}),y(e,.12,.05,.05,V(15855074),T*1.6,2.03,.385,{cast:!1});for(let T of[-1,1])y(e,.4,.6,.32,ye,T*1.5,.3,.18),y(e,.42,.06,.34,V(2899558),T*1.5,.62,.18,{cast:!1});y(e,14.8,.3,22,P,0,6.95,-10.4,{cast:!1});let b=new yt({color:16774880,toneMapped:!1}),z=new ds(.2,18);for(let T of[-2.2,-5,-7.8,-10.6,-13.4,-16.2])for(let I of[-5.2,-2.2,2.2,5.2]){let H=new N(z,b);H.rotation.x=Math.PI/2,H.position.set(I,6.79,T),e.add(H);let J=new N(new ei(.2,.26,18),V(14605266));J.rotation.x=Math.PI/2,J.position.set(I,6.795,T),e.add(J)}re(-7.2,-3.7,0,6.8,-17.2,-16.8,w(3.5,6.8),{collide:!1}),re(3.7,7.2,0,6.8,-17.2,-16.8,w(3.5,6.8),{collide:!1}),Xe.push({type:"box",minX:-7.2,maxX:-3.7,minZ:-17.2,maxZ:-16.8},{type:"box",minX:3.7,maxX:7.2,minZ:-17.2,maxZ:-16.8});let ie=new tt({map:Rt(x,7.5,5.6),roughness:.93,side:Ht}),ae=new N(new ot(4.2,4.2,6.35,40,1,!0,Math.PI-1.16,2.32),ie);ae.position.set(0,.45+3.175,-17.2),e.add(ae);let te=new N(new ds(4.25,30),P);te.rotation.x=Math.PI/2,te.position.set(0,6.8,-17.2),e.add(te);for(let T of[-1,1]){let I=Math.atan2(3.35,1.7)*T,H=new N(new Nt(3.8,6.35,.3),w(3.8,6.35));H.position.set(T*5.5,.45+3.175,-17.95),H.rotation.y=I,H.receiveShadow=!0,e.add(H)}y(e,14.4,6.35,.3,w(14.4,6.35),0,.45+3.175,-21.1,{cast:!1}),Xe.push({type:"box",minX:-4.3,maxX:4.3,minZ:-21.6,maxZ:-20},{type:"box",minX:-4.4,maxX:-3.6,minZ:-20.4,maxZ:-17.2},{type:"box",minX:3.6,maxX:4.4,minZ:-20.4,maxZ:-17.2});let Me=-21.05,ve=new N(new ds(.62,40),new tt({color:10254916,metalness:.7,roughness:.4,emissive:4862992,emissiveIntensity:.5}));ve.position.set(0,5.05,Me+.06),e.add(ve);let Ae=new N(new cn(.62,.04,8,40),g);Ae.position.set(0,5.05,Me+.09),e.add(Ae),y(e,.2,3.5,.12,v,0,4.05,Me+.14),y(e,2.3,.2,.12,v,0,4.85,Me+.14);for(let T of[-1,1])y(e,.24,.3,.14,v,T*1.05,4.85,Me+.14),y(e,.3,.26,.14,v,T*.92,4.85,Me+.14);y(e,.34,.26,.12,v,0,5.86,Me+.14);for(let T of[-1,1])y(e,.02,.02,.34,g,T*.75,4.95,Me+.28,{rot:[.5,0,0],cast:!1});let et=new We;e.add(et);let de=new N(new Oe(.16,14,12),k);de.position.set(.04,5.42,Me+.3),de.rotation.z=.28,et.add(de);let Pe=new N(new zt(.16,.5,5,12),k);Pe.position.set(0,4.86,Me+.3),Pe.scale.z=.6,et.add(Pe);for(let T of[-1,1]){let I=new N(new ot(.07,.052,1,10),k);I.position.set(T*.52,5.16,Me+.3),I.rotation.z=Math.PI/2+T*-.08,et.add(I);let H=new N(new Oe(.065,8,8),k);H.position.set(T*1.04,5.18,Me+.3),et.add(H);let J=new N(new ot(.085,.07,1.16,10),k);J.position.set(T*.09,3.92,Me+.3),J.rotation.x=.06,et.add(J);let ee=new N(new Oe(.07,8,8),k);ee.position.set(T*.1,3.3,Me+.28),et.add(ee)}let Ge=new N(new ot(.2,.25,.3,12),v);Ge.position.set(0,4.54,Me+.3),Ge.scale.z=.7,et.add(Ge),et.traverse(T=>{T.isMesh&&(T.castShadow=!0)});let Ke=new N(new ds(.16,12),new yt({color:16773839,toneMapped:!1}));Ke.rotation.x=Math.PI/2,Ke.position.set(0,6.74,-19.4),e.add(Ke);let Re=new We;Re.position.set(2.05,1.68,-19.55),Re.rotation.y=-.2,e.add(Re),y(Re,.6,.66,.36,ye,0,0,0),y(Re,.5,.52,.04,q,0,0,.19,{cast:!1}),y(Re,.16,.16,.05,g,0,-.1,.21,{cast:!1}),y(Re,.68,.06,.42,D,0,.36,0,{cast:!1});let it=new We;it.position.set(2.55,3.35,-20.2),e.add(it);let st=new N(new ot(.075,.075,.2,12),new yt({color:16732992,toneMapped:!1}));it.add(st);let Et=new N(new tn(.1,.1,10),q);Et.position.y=.15,it.add(Et);let F=new N(new ot(.05,.1,.07,10),q);F.position.y=-.13,it.add(F);let Ie=new N(new ot(.012,.012,3.2,6),g);Ie.position.set(2.55,5.05,-20.2),e.add(Ie);let K=new We;K.position.set(0,.45,-19.3),e.add(K),y(K,2,.14,1,D,0,1,0),y(K,1.6,.93,.72,D,0,.47,0),y(K,.5,.9,.8,D,-.82,.45,0),y(K,.5,.9,.8,D,.82,.45,0);let oe=new tt({map:Rt(ud(),2,1),roughness:.85}),be=V(16513265,{roughness:.9});y(K,2.15,.03,1.1,be,0,1.085,0,{cast:!1}),y(K,2.15,.56,.035,oe,0,.82,.51,{cast:!1});for(let T of[-1,1])y(K,.035,.5,1.1,oe,T*1.06,.84,0,{cast:!1});for(let T=0;T<20;T++){let I=new N(new Oe(.07,8,6),be);I.position.set(-1.02+T*.107,.55,.53),I.scale.set(1,1,.5),K.add(I)}let Le=new yt({color:16765562,toneMapped:!1}),pt=V(16446431,{roughness:.6}),Ct=[];for(let T of[-.82,-.62,.62,.82]){let I=new N(new ot(.035,.08,.34,10),q);I.position.set(T,1.25,.1),K.add(I);let H=new N(new ot(.09,.09,.03,12),q);H.position.set(T,1.43,.1),K.add(H);let J=new N(new ot(.036,.036,.46,10),pt);J.position.set(T,1.68,.1),K.add(J);let ee=new N(new tn(.03,.1,8),Le);ee.position.set(T,1.95,.1),K.add(ee),Ct.push(ee)}for(let T of[-.9,.9])y(e,.5,.5,.48,ye,T,.45+.7,-20.5),y(e,.5,.55,.08,ye,T,.45+1.1,-20.72);let gt=[15903165,16774124,13085152,16175226,8363112].map(T=>V(T,{roughness:.75,emissive:T,emissiveIntensity:.06})),Kt=new N(new ot(.16,.2,.46,14),D);Kt.position.set(0,.45+.23,-17.95),e.add(Kt);for(let T=0;T<24;T++){let I=.46*Math.sqrt((T+1)/24),H=T*2.399,J=new N(new Oe(.07+T%3*.02,7,6),gt[T%5]);J.position.set(Math.cos(H)*I,.45+.68+T/24*.4+T%4*.03,-17.95+Math.sin(H)*I*.7),J.castShadow=!0,e.add(J)}function Y(T){let I=new We;I.position.set(T*3.35,.45,-20.05),I.rotation.y=T*-.5,e.add(I);let H=new Gn;H.moveTo(-.8,0),H.lineTo(-.8,2.2),H.absarc(0,2.2,.8,Math.PI,0,!0),H.lineTo(.8,0),H.closePath();let J=new N(new ps(H,{depth:.12,bevelEnabled:!1}),w(1.6,3));J.position.z=-.06,J.castShadow=!0,I.add(J);let ee=new N(new zi(H),V(15525064,{roughness:.92,emissive:2762520,emissiveIntensity:.1}));ee.scale.set(.84,.86,1),ee.position.set(0,.05,.075),I.add(ee),y(I,.9,.42,.6,D,0,.21,.3);let Ue=new We;if(Ue.position.set(0,.42,.3),I.add(Ue),T<0){let Qe=V(16118506,{roughness:.5,emissive:3155994,emissiveIntensity:.14}),rt=new N(new tn(.3,1.24,16),Qe);rt.position.y=.62,Ue.add(rt);let It=new N(new Oe(.12,12,10),Qe);It.position.y=1.42,Ue.add(It);let Tt=new N(new tn(.17,.46,12),V(12044510,{roughness:.75}));Tt.position.y=1.46,Ue.add(Tt);let Wt=new N(new zt(.05,.28,4,8),Qe);Wt.position.set(0,1.12,.2),Wt.rotation.set(-1.1,0,0),Ue.add(Wt);let Xt=new N(new cn(.21,.03,8,18),V(8825292));Xt.rotation.x=Math.PI/2,Xt.position.y=.95,Ue.add(Xt)}else{let Qe=new N(new tn(.32,1.28,16),V(9071172,{roughness:.8}));Qe.position.y=.64,Ue.add(Qe);let rt=new N(new ot(.24,.36,.95,12,1,!0,.7,Math.PI*2-1.4),V(6113846,{roughness:.85,side:Ht}));rt.position.y=.72,Ue.add(rt);let It=new N(new Oe(.12,12,10),V(15123104,{roughness:.7}));It.position.y=1.36,Ue.add(It);let Tt=new N(new Oe(.09,10,8),V(4864556,{roughness:.9}));Tt.position.set(0,1.29,.07),Tt.scale.set(.9,.8,.7),Ue.add(Tt);let Wt=new N(new zt(.08,.18,4,8),V(16050904));Wt.position.set(.08,1,.24),Wt.rotation.z=.7,Ue.add(Wt);let Xt=new N(new Oe(.075,8,8),V(15780776));Xt.position.set(-.04,1.12,.27),Ue.add(Xt)}Ue.traverse(Qe=>{Qe.isMesh&&(Qe.castShadow=!0)})}Y(-1),Y(1),le(["\uAC70\uB8E9\uD55C \uBBF8\uC0AC\uB97C \uC704\uD574","\uD734\uB300\uD3F0\uC740 \uC9C4\uB3D9\xB7\uBB34\uC74C\uC73C\uB85C"],.9,.52,-4.2,4.15,-17.6,.2,{w:384,h:224,bg:"#14161c",fg:"#e8eef8",accent:"#ffd88a",font:'700 30px "Noto Sans CJK KR",sans-serif'}),le(["\uBBF8\uC0AC \uC911\uACC4 \xB7 \uCC9C\uB9C8\uC131\uB2F9"],.9,.52,4.2,4.15,-17.6,-.2,{w:384,h:224,bg:"#1a2430",fg:"#cfe4ff",accent:"#cfe4ff",font:'700 30px "Noto Sans CJK KR",sans-serif'}),y(e,1,.62,.07,V(1382172),-4.2,4.15,-17.66,{rot:[0,.2,0],cast:!1}),y(e,1,.62,.07,V(1382172),4.2,4.15,-17.66,{rot:[0,-.2,0],cast:!1});for(let T of[-1,1]){let I=le(["280"],.7,.3,T*6.98,4.3,-14.6,T*-Math.PI/2,{w:192,h:96,bg:"#0d0d10",fg:"#ff5a3c",accent:"#ff5a3c",font:"700 60px monospace"});y(e,.06,.4,.8,V(1118742),T*7.02,4.3,-14.6,{cast:!1}),I.position.x=T*7.12,y(e,.42,1.75,.42,V(16053490,{roughness:.5}),T*5.9,.45+.88,-16.3),y(e,.3,.5,.02,V(3159098),T*5.9,.45+1.5,-16.08,{cast:!1})}function _e(T,I,H,J=0){let ee=new We;ee.position.set(T,I,H),ee.rotation.y=J,e.add(ee),y(ee,.68,.95,.46,Z,0,.475,0),y(ee,.98,.08,.58,Z,0,1.04,.02,{rot:[-.42,0,0]});let Ue=new N(new Oe(.035,8,6),v);return Ue.position.set(-.28,1.42,-.12),ee.add(Ue),y(ee,.08,.36,.08,v,-.28,1.26,-.19,{rot:[.4,0,0]}),ee}_e(-3.1,.45,-18.4,.25),_e(3.1,0,-17.35,-.25);for(let T of[-1,1]){let I=new N(new ot(.62,.62,6.3,26),w(3.6,6.3));I.position.set(T*4,.45+3.15,-17.15),I.castShadow=!0,e.add(I);let H=new N(new ot(.78,.62,.34,26),C);H.position.set(T*4,6.6,-17.15),e.add(H);let J=new N(new ot(.72,.72,.3,26),C);J.position.set(T*4,.6,-17.15),e.add(J),me(T*4,-17.15,.66,-3,9)}let Be=[-2.4,-4.45,-6.5,-8.55,-10.6,-12.65,-14.7];for(let T=0;T<7;T++)for(let I of[-1,1]){let H=I<0?T+1:14-T,J=I<0?Be[6-T]:Be[T],ee=new We;ee.position.set(I*7.16,2.95,J),ee.rotation.y=I*-Math.PI/2,e.add(ee),y(ee,.6,.78,.05,V(5979431,{roughness:.7}),0,0,0,{cast:!1});let Ue=new N(new on(.52,.68),new tt({map:yd(H),roughness:.6,metalness:.2}));Ue.position.set(0,0,.03),ee.add(Ue);let Qe=new We;Qe.position.set(I*7.14,3.62,J-.4),Qe.rotation.y=I*-Math.PI/2,e.add(Qe),y(Qe,.16,.16,.06,q,0,0,.02,{cast:!1});for(let rt of[-.11,.11]){let It=new N(new Oe(.085,12,10),new yt({color:16773590,toneMapped:!1}));It.position.set(0,rt,.12),Qe.add(It)}}let ct=14,lt=[];for(let T=0;T<ct;T++)lt.push(-2.45-T*1.05);let Rn=3.95,Mi=4.9,$n=[["seat",4.9,.07,.48,0,.45,-.14],["back",4.9,.6,.06,0,.77,.27],["toprail",4.9,.07,.15,0,1.08,.33],["shelf",4.9,.045,.2,0,.6,.42],["endL",.075,.95,.62,-2.46,.475,0],["endR",.075,.95,.62,2.46,.475,0],["armL",.13,.07,.66,-2.46,.98,0],["armR",.13,.07,.67,2.46,.98,0],["support",.08,.42,.5,0,.22,-.05]],Vt=new $t,ni=new We;e.add(ni);for(let[T,I,H,J,ee,Ue,Qe]of $n){let rt=new Bi(new Nt(I,H,J),T.startsWith("end")||T.startsWith("arm")?ye:ne,ct*2),It=0;for(let Tt=0;Tt<ct;Tt++)for(let Wt of[-1,1])Vt.position.set(Wt*Rn+ee,Ue,lt[Tt]+Qe),Vt.rotation.set(T==="back"?.12:0,0,0),Vt.updateMatrix(),rt.setMatrixAt(It++,Vt.matrix);rt.instanceMatrix.needsUpdate=!0,rt.castShadow=!0,rt.receiveShadow=!0,ni.add(rt)}for(let T of[-1,1])for(let[I,H]of[[T*(Rn-2.46),0],[T*(Rn+2.46),0]]){let J=new Bi(new Oe(.075,8,6),ye,ct);for(let ee=0;ee<ct;ee++)Vt.position.set(I,1.03,lt[ee]+H),Vt.rotation.set(0,0,0),Vt.updateMatrix(),J.setMatrixAt(ee,Vt.matrix);J.instanceMatrix.needsUpdate=!0,e.add(J)}{let T=[V(2832981),V(7024688),V(4151876),V(5982827)],I=new Bi(new Nt(.045,.2,.14),T[0],ct*2*5),H=0;for(let J=0;J<ct;J++)for(let ee of[-1,1])for(let Ue=0;Ue<5;Ue++)Vt.position.set(ee*Rn-2+Ue*1+J%3*.13,.73,lt[J]+.42),Vt.updateMatrix(),I.setMatrixAt(H++,Vt.matrix);I.instanceMatrix.needsUpdate=!0,e.add(I)}le(["1\uCC28"],.34,.16,1.42,.86,lt[0]-.2,Math.PI/2,{w:128,h:64,bg:"#2c4a7c",fg:"#fff",accent:"#fff",font:'700 40px "Noto Sans CJK KR",sans-serif'}),le(["2\uCC28"],.34,.16,-1.42,.86,lt[0]-.2,-Math.PI/2,{w:128,h:64,bg:"#2c4a7c",fg:"#fff",accent:"#fff",font:'700 40px "Noto Sans CJK KR",sans-serif'}),le(["\uC815\uC219\uAD6C\uC5ED"],.44,.15,1.42,.92,lt[3]-.3,Math.PI/2,{w:192,h:64,bg:"#f4efe2",fg:"#6b4a2c",accent:"#6b4a2c",font:'700 34px "Noto Sans CJK KR",sans-serif'}),le(["\uC815\uC219\uAD6C\uC5ED"],.44,.15,-1.42,.92,lt[3]-.3,-Math.PI/2,{w:192,h:64,bg:"#f4efe2",fg:"#6b4a2c",accent:"#6b4a2c",font:'700 34px "Noto Sans CJK KR",sans-serif'}),Xe.push({type:"box",minX:-6.45,maxX:-1.4,minZ:lt[ct-1]-.55,maxZ:lt[0]+.42},{type:"box",minX:1.4,maxX:6.45,minZ:lt[ct-1]-.55,maxZ:lt[0]+.42});let Nn=[];for(let T of lt)Nn.push({x:1.17,z:T-.1}),Nn.push({x:-1.17,z:T-.1});let xn=new We;xn.position.set(1.95,0,-.28),e.add(xn),y(xn,1.5,2.3,.08,V(16513782,{roughness:.9}),.1,1.15,.36,{cast:!1});let Cn=V(12945966,{roughness:.35,metalness:.15,emissive:3810312,emissiveIntensity:.18});y(xn,.42,.66,.42,Cn,0,.33,0),y(xn,.5,.06,.5,Cn,0,.69,0);let dr=new N(new ot(.235,.16,.11,24),D);dr.position.set(0,.775,0),dr.castShadow=!0,xn.add(dr);let jr=new N(new ot(.2,.14,.02,24),V(8829145,{roughness:.08,metalness:.3,emissive:1979720,emissiveIntensity:.35}));jr.position.set(0,.832,0),xn.add(jr);let A=[V(6003670,{roughness:.25,metalness:.1,emissive:1059400,emissiveIntensity:.2}),V(9422056,{roughness:.25}),V(4882360,{roughness:.25})];for(let T=0;T<14;T++){let I=new N(new Oe(.022,6,5),A[T%3]),H=T*.75;I.position.set(Math.cos(H)*.13*(.4+T%3*.2),.838,Math.sin(H)*.13*(.4+T%3*.2)),xn.add(I)}le(["\uC8FC\uB2D8! \uC774 \uC131\uC218\uB85C \uC138\uB840\uC758 \uC740\uCD1D\uC744 \uC0C8\uB86D\uAC8C \uD558\uC2DC\uACE0","\uBAA8\uB4E0 \uC545\uC5D0\uC11C \uBCF4\uD638\uD558\uC2DC\uC5B4 \uAE68\uB057\uD55C \uB9C8\uC74C\uC73C\uB85C","\uC8FC\uB2D8\uAED8 \uB098\uC544\uAC00\uAC8C \uD558\uC18C\uC11C. + \uC544\uBA58."],.72,.5,1.97,1.62,.33,0,{w:512,h:320,bg:"#fcfbf6",fg:"#3b3833",accent:"#3b3833",font:'600 24px "Noto Serif CJK KR",serif',lineGap:1.6,border:"#d8d2c2"}),me(1.95,-.3,.34,0,2);let O=new U(-5.6,0,-16.85),X=new We;X.position.copy(O),e.add(X);let $=V(4012598,{roughness:.5,metalness:.55});y(X,1.9,.1,.5,$,0,.05,0),y(X,1.9,1.7,.06,$,0,.85,-.24);for(let T of[-1,1])y(X,.07,1.72,.48,$,T*.92,.86,0);y(X,1.8,.05,.4,$,0,.82,.06),y(X,1.8,.05,.4,$,0,1.22,.06),y(X,1.8,.05,.4,$,0,1.6,.06);let B=[],xe=new ot(.058,.05,.14,12),De=new tn(.032,.11,8);for(let T=0;T<12;T++){let I=Math.floor(T/4),H=-.66+T%4*.44,J=[.845,1.245,1.625][I],ee=.08,Ue=new tt({color:15909454,roughness:.4,metalness:.05,transparent:!0,opacity:.95,emissive:16747038,emissiveIntensity:.08}),Qe=new N(xe,Ue);Qe.position.set(H,J+.07,ee),X.add(Qe);let rt=new N(new ot(.008,.008,.05,5),V(2892828));rt.position.set(H,J+.16,ee),X.add(rt);let It=new yt({color:16765562,toneMapped:!1,transparent:!0,opacity:1}),Tt=new N(De,It);Tt.position.set(H,J+.235,ee),Tt.visible=!1,X.add(Tt);let Wt=new Oi({map:Jt(),color:16757850,transparent:!0,opacity:0,depthWrite:!1,blending:No}),Xt=new hs(Wt);Xt.scale.set(.5,.5,1),Xt.position.set(H,J+.25,ee+.02),X.add(Xt),B.push({cupMat:Ue,flame:Tt,glow:Xt,glowMat:Wt,lit:!1,phase:T*1.7,x:H,y:J,z:ee})}let Fe=new Gi(16753226,6,10,2);Fe.position.set(O.x,1.8,O.z+1),e.add(Fe);function He(T,I){let H=B[T];H&&(H.lit=I,H.flame.visible=I,H.cupMat.emissiveIntensity=I?.9:.08,H.cupMat.color.setHex(I?16765562:15909454),H.glowMat.opacity=I?.5:0)}n.forEach((T,I)=>{T&&He(I,!0)}),me(O.x,O.z,.85,0,2),he(-3.7,5,.7,6.2,.005,nt(8.7,5.5)),he(-5,-3.7,5.6,6.2,.005,nt(1.3,.6)),he(-5,-3.7,.7,1.12,.005,nt(1.3,.42)),he(-.55,.55,.85,5.9,.015,new tt({map:Rt(ya("#7a7d82"),1,5),roughness:.98})),he(1.55,2.35,.85,5.9,.015,new tt({map:Rt(ya("#7a7d82"),1,5),roughness:.98})),re(-5.3,-5,-2.7,3.2,.7,6.2,S(5.5,5.9),{yMin:-3,yMax:2.5}),re(-5,1.9,0,3.2,6.2,6.5,L,{yMin:0,yMax:2.5}),re(4.3,5,0,3.2,6.2,6.5,L,{yMin:0,yMax:2.5}),re(5,5.3,0,3.2,.7,1.2,S(.5,3.2),{yMin:0,yMax:2.5}),re(5,5.3,0,3.2,4.2,6.2,L,{yMin:0,yMax:2.5}),y(e,.3,1,3,L,5.15,2.7,2.7,{cast:!1}),y(e,10.3,.2,5.7,P,0,3.3,3.45,{cast:!1});for(let T of[-3.3,-.6])y(e,1.9,1.6,.06,V(12572904,{roughness:.15,metalness:.2,emissive:8954548,emissiveIntensity:.45}),T,1.75,6.2,{cast:!1}),y(e,2.05,.09,.1,L,T,2.6,6.18,{cast:!1}),y(e,2.05,.09,.1,L,T,.9,6.18,{cast:!1}),y(e,.08,1.7,.1,L,T,1.75,6.18,{cast:!1}),y(e,.08,1.7,.1,L,T-.6,1.75,6.18,{cast:!1}),y(e,.08,1.7,.1,L,T+.6,1.75,6.18,{cast:!1});le(["EXIT"],.42,.16,-1.6,2.7,6.19,0,{w:128,h:48,bg:"#1f7a44",fg:"#fff",accent:"#fff",font:"700 32px sans-serif"});for(let[T,I]of[[0,2.2],[.4,4.7]]){let H=new We;H.position.set(T,3.05,I),e.add(H);let J=new N(new ot(.03,.03,.5,8),g);J.position.y=.2,H.add(J);let ee=new N(new Oe(.11,10,8),g);ee.position.y=-.06,H.add(ee);for(let Qe=0;Qe<5;Qe++){let rt=Qe/5*Math.PI*2,It=new N(new ot(.018,.018,.48,6),g);It.position.set(Math.cos(rt)*.24,-.06,Math.sin(rt)*.24),It.rotation.z=Math.cos(rt)*1.05,It.rotation.x=-Math.sin(rt)*1.05,H.add(It);let Tt=new N(new Oe(.12,14,12),new yt({color:16774108,toneMapped:!1}));Tt.position.set(Math.cos(rt)*.46,-.1,Math.sin(rt)*.46),H.add(Tt)}let Ue=new N(new Oe(.12,14,12),new yt({color:16774108,toneMapped:!1}));Ue.position.y=-.2,H.add(Ue)}y(e,2,2.15,.05,V(10469588,{roughness:.12,metalness:.2,emissive:3821664,emissiveIntensity:.3}),-3.4,1.08,.71,{cast:!1}),y(e,2.12,.1,.09,ge,-3.4,2.2,.71,{cast:!1}),y(e,.09,2.2,.09,ge,-3.4-1.02,1.1,.71,{cast:!1}),y(e,.09,2.2,.09,ge,-3.4+1.02,1.1,.71,{cast:!1}),y(e,.07,2.1,.09,ge,-3.4,1.1,.71,{cast:!1}),y(e,2,.06,.09,ge,-3.4,1.35,.71,{cast:!1}),le(["\uC0AC\uBB34\uC2E4 \xB7 \uC548\uB0B4\uC2E4"],.9,.22,-3.4,2.45,.71+.02,0,{w:256,h:64,bg:"#f5f1e6",fg:"#3d3a34",accent:"#3d3a34",font:'700 36px "Noto Sans CJK KR",sans-serif'});{let H=new Gn;H.moveTo(-.68,0),H.lineTo(-.68,1.5),H.absarc(0,1.5,.68,Math.PI,0,!0),H.lineTo(.68,0),H.closePath();let J=new N(new zi(H),V(16579575,{roughness:.9}));J.rotation.y=-Math.PI/2,J.position.set(5-.005,.95,5.15),e.add(J),y(e,.06,.08,1.5,L,5-.03,.92,5.15,{cast:!1});for(let Ue of[-.72,.72])y(e,.06,1.6,.09,L,5-.03,1.62,5.15+Ue,{cast:!1});let ee=new N(new on(.66,.98),new tt({map:_d(),roughness:.6}));ee.rotation.y=-Math.PI/2,ee.position.set(5-.075,1.78,5.15),e.add(ee),y(e,.04,1.08,.76,q,5-.05,1.78,5.15,{cast:!1}),y(e,.08,.3,.7,V(4008990,{roughness:.6}),5-.045,1.06,5.15,{cast:!1}),le(["217 DAYS  14:56:36"],.62,.2,5-.09,1.06,5.15,-Math.PI/2,{w:384,h:96,bg:"#1a120c",fg:"#ffb347",accent:"#ffb347",font:"700 38px monospace"}),y(e,.02,.16,.72,V(16250092,{roughness:.9}),5-.02,.85,5.15,{cast:!1}),le(["\uAE30\uD6C4\uC704\uAE30 \uC2DC\uACC4 \xB7 \uC9C0\uAD6C\uB97C \uC704\uD55C \uC791\uC740 \uC2E4\uCC9C"],.68,.12,5-.035,.85,5.15,-Math.PI/2,{w:384,h:64,bg:"#f7f4ec",fg:"#4a463e",accent:"#4a463e",font:'600 24px "Noto Sans CJK KR",sans-serif'})}y(e,2,1.25,.06,V(3100554,{roughness:.7}),3.55,1.55,.735,{cast:!1}),y(e,2.1,.07,.08,V(13214286),3.55,2.2,.735,{cast:!1}),y(e,2.1,.07,.08,V(13214286),3.55,.9,.735,{cast:!1}),le(["\uCC9C\uB9C8\uC131\uB2F9 \uC18C\uC2DD","\xB7 \uC131\uC18C\uD6C4\uC6D0\uD68C \uD68C\uC6D0 \uBAA8\uC9D1","\xB7 \uC8FC\uC77C\uD559\uAD50 \uC548\uB0B4","\xB7 \uC131\uBB3C \xB7 \uC131\uACBD\uCC45\uC740 \uC9C0\uD558\uAC15\uB2F9 \uC55E"],1.8,1.05,3.55,1.55,.77,0,{w:512,h:320,bg:"#2f4f8a",fg:"#f2f4f8",accent:"#ffe08a",font:'600 26px "Noto Sans CJK KR",sans-serif',lineGap:1.6,align:"left",pad:26});{y(e,1.5,1.25,.12,S(1.5,1.25),-2.5,1.45,6.14,{cast:!1}),y(e,1.3,1.05,.5,V(5980972,{roughness:.7}),-2.5,1.42,6.14-.22,{cast:!1});for(let J of[1.12,1.42,1.72])y(e,1.28,.04,.5,ye,-2.5,J,6.14-.22,{cast:!1});let H=[2832981,7024688,4151876,5982827,9071162,3230300];for(let J=0;J<3;J++)for(let ee=0;ee<11;ee++)y(e,.05,.22,.16,V(H[(ee+J)%H.length]),-2.5-.56+ee*.112,[1.02,1.32,1.62][J]+.13,6.14-.3,{cast:!1});le(["\uC131\uAC00\uCC45"],.6,.17,-2.5,2.24,6.14-.01,0,{w:192,h:56,bg:"#f5efe0",fg:"#5b432c",accent:"#5b432c",font:'700 34px "Noto Sans CJK KR",sans-serif'})}le(["Wi-Fi \xB7 \uAE30\uB3C4\uBB38 QR","\uCC9C\uB9C8\uC131\uB2F9 \uBB34\uC120\uC778\uD130\uB137 \uC548\uB0B4"],.55,.38,3.5,.9,.735,0,{w:256,h:176,bg:"#f7f4ec",fg:"#3d3a34",accent:"#2f4f8a",font:'600 24px "Noto Sans CJK KR",sans-serif'}),re(1.75,1.9,0,3.9,6.2,10.6,S(4.4,3.9),{yMin:0,yMax:3.6}),re(4.3,4.45,0,3.9,6.2,10.6,S(4.4,3.9),{yMin:0,yMax:3.6});for(let T=0;T<5;T++){let I=(T+1)*.16,H=6.2+(T+.5)*.42;y(e,2.4,I,.42,nt(2.4,.42),3.1,I/2,H,{cast:!1,receive:!0}),y(e,.95,.02,.42,ue,3.1,I+.01,H,{cast:!1}),y(e,2.4,.02,.05,V(2960688),3.1,I+.005,H-.18,{cast:!1})}y(e,2.4,.8,2.3,nt(2.4,2.3),3.1,.4,9.45,{cast:!1,receive:!0}),y(e,2,.025,1.1,ue,3.1,.812,9.55,{cast:!1}),y(e,1.6,.02,.3,V(15254346,{roughness:.7}),3.1,.811,10.28,{cast:!1}),y(e,2.7,.2,4.4,P,3.1,4,8.4,{cast:!1}),re(1.9,2.15,0,3.8,10.6,10.85,S(.25,3.8),{yMin:0,yMax:3.6}),re(4.05,4.3,0,3.8,10.6,10.85,S(.25,3.8),{yMin:0,yMax:3.6}),y(e,2.4,1,.25,S(2.4,1),3.1,3.3,10.72,{cast:!1});for(let T of[-1,1]){let I=3.1+T*.47;y(e,.94,2.3,.05,je,I,.8+1.15,10.66,{cast:!1}),y(e,.07,2.3,.08,we,I-.44,.8+1.15,10.66),y(e,.07,2.3,.08,we,I+.44,.8+1.15,10.66),y(e,.94,.08,.08,we,I,.8+2.3,10.66),y(e,.94,.08,.08,we,I,.84,10.66)}y(e,2.1,.16,.16,we,3.1,3.14,10.62),he(5,11.2,1.2,4.2,.006,ft(6.2,3)),he(9.8,11.2,-1.6,1.2,.004,ft(1.4,2.8)),re(5,9.8,0,3,1.05,1.2,S(4.8,3),{yMin:0,yMax:2.6}),re(5,11.2,0,3,4.2,4.35,S(6.2,3),{yMin:0,yMax:2.6}),re(11.2,11.35,0,3,2,4.2,S(2.2,3),{yMin:0,yMax:2.6}),re(11.2,11.35,0,3.4,-1.6,2,E(3.6,3.4),{yMin:0,yMax:3.6}),re(9.6,9.8,0,3.4,-1.6,2,L,{yMin:0,yMax:3.6}),y(e,6.4,.2,3.2,P,8.1,3.1,2.7,{cast:!1});for(let T of[7.6,9.2])y(e,.4,3,.2,S(.4,3),T,1.5,1.24,{cast:!1}),y(e,.4,3,.2,S(.4,3),T,1.5,4.16,{cast:!1});{y(e,1.3,2.3,.55,E(1.3,2.3),6.4,1.15,3.75+.2),Xe.push({type:"box",minX:6.4-.65,maxX:6.4+.65,minZ:3.45,maxZ:4.2,yMin:0,yMax:2.6}),y(e,.86,1.95,.06,V(7031342,{roughness:.65}),6.4,1,3.75-.09,{cast:!1});for(let J=0;J<4;J++)y(e,.36,.82,.05,V(8017462,{roughness:.6}),6.4-.2+J%2*.4,1.5-Math.floor(J/2)*.92,3.75-.115,{cast:!1});let H=new N(new Oe(.075,10,8),new yt({color:16730682,toneMapped:!1}));H.position.set(6.4,2.35,3.75-.12),e.add(H),le(["\u271D \uACE0\uD574\uC18C"],.6,.2,6.4,2.62,3.75-.1,0,{w:192,h:64,bg:"#2a1c14",fg:"#f3e6cc",accent:"#f3e6cc",font:'700 34px "Noto Serif CJK KR",serif'}),le(["\uACE0\uD574\uC131\uC0AC\uB294 \uD3C9\uC77C \uBBF8\uC0AC 10\uBD84 \uC804 \xB7 \uC8FC\uC77C \uBBF8\uC0AC 20\uBD84 \uC804"],.95,.16,6.4,2.86,3.75-.1,0,{w:512,h:64,bg:"#f5efe0",fg:"#4a3a2c",accent:"#4a3a2c",font:'600 24px "Noto Sans CJK KR",sans-serif'})}{y(e,1,2.15,.06,V(15325148,{roughness:.9}),8.4,1.08,4.16,{cast:!1});for(let I=0;I<5;I++)y(e,.045,2.1,.07,V(I%2?14137540:15786982),8.4-.4+I*.2,1.08,4.13,{cast:!1});le(["\uD654\uC7A5\uC2E4"],.5,.18,8.4,2.38,4.12,Math.PI,{w:160,h:56,bg:"#f5efe0",fg:"#4a3a2c",accent:"#4a3a2c",font:'700 32px "Noto Sans CJK KR",sans-serif'})}y(e,1.1,.88,.4,V(14277852,{roughness:.35,metalness:.5}),6.2,.44,1.44),y(e,.5,.05,.36,V(9414840),6.2,.9,1.44,{cast:!1}),le(["\uBA38\uADF8\uCEF5 \uC138\uCC99 \uC2F1\uD06C\uB300 \u2192"],.9,.17,6.2,1.35,1.21,0,{w:384,h:64,bg:"#f5efe0",fg:"#3d3a34",accent:"#3d3a34",font:'700 28px "Noto Sans CJK KR",sans-serif'}),y(e,1.6,1,.06,V(8018490,{roughness:.75}),8.6,1.7,1.23,{cast:!1}),le(["\uCC9C\uB9C8\uC131\uB2F9 \uAD50\uC6B0 \uC18C\uC2DD","\xB7 \uC131\uD0C4 \uD310\uACF5\uC131\uC0AC \uC548\uB0B4","\xB7 \uC131\uAC00\uB300 \uBAA8\uC9D1","\xB7 \uAD50\uB9AC \uC2DC\uAC04\uD45C"],1.45,.86,8.6,1.7,1.27,0,{w:384,h:224,bg:"#f2ead8",fg:"#4a3a2c",accent:"#a43d2c",font:'600 22px "Noto Sans CJK KR",sans-serif',lineGap:1.6,align:"left",pad:22});let Je={x1:9.8,x2:11.2,zBot:2,zTop:-1.6,rise:3.4/12,tread:.3};for(let T=0;T<12;T++){let I=(T+1)*Je.rise,H=Je.zBot-(T+.5)*Je.tread;y(e,1.4,I,Je.tread,Ee,10.5,I/2,H,{cast:!1,receive:!0}),y(e,1.4,.02,.05,V(2960688),10.5,I+.006,H+.12,{cast:!1})}{let T=Math.hypot(3.6,3.4);for(let I of[9.86,11.14]){let H=new N(new ot(.03,.03,T,8),we);H.position.set(I,1.7+.85,.2),H.rotation.x=Math.PI/2-Math.atan2(3.4,3.6),H.rotation.z=0,e.add(H)}}he(7.2,11.2,-2.8,-1.6,3.4,Ee),he(7.2,9.8,-1.6,.4,3.4,Ee),y(e,4.1,.25,1.2,C,9.2,3.275,-2.2,{cast:!1}),y(e,2.6,.25,2,C,8.5,3.275,-.6,{cast:!1}),re(7.2,11.35,3.4,6.6,-2.95,-2.8,E(4.15,3.2),{yMin:3,yMax:6.5}),re(11.2,11.35,3.4,6.6,-2.8,.4,E(3.2,3.2),{yMin:3,yMax:6.5}),re(7.2,11.2,3.4,6.6,.4,.55,E(4,3.2),{yMin:3,yMax:6.5}),re(7.2,7.6,3.4,6.6,-2.8,-1.9,E(.9,3.2),{yMin:3,yMax:6.5}),y(e,4.2,.2,3.4,P,9.2,6.6,-1.2,{cast:!1}),y(e,3.6,.2,3.8,P,10.5,6.7,.2,{cast:!1}),y(e,14,.24,2.3,C,.2,3.26,-.75,{cast:!1,receive:!0}),he(-6.8,7.2,-1.9,.4,3.4,new tt({map:Rt(ga(),6,1),roughness:.66,color:13224652})),y(e,13.9,.56,.14,V(16513782,{roughness:.85}),0,3.05,-1.97,{cast:!1});let qe=V(13346382,{metalness:.72,roughness:.3,emissive:3811852,emissiveIntensity:.25});y(e,13.6,.065,.075,qe,0,4.44,-1.9),y(e,13.6,.05,.06,qe,0,3.52,-1.9),y(e,13.6,.035,.05,qe,0,3.98,-1.9,{cast:!1});for(let T=0;T<17;T++){let I=-6.4+T*.8;y(e,.05,.9,.05,qe,I,3.98,-1.9),T<16&&y(e,.52,.36,.035,new tt({color:14202986,metalness:.65,roughness:.35,emissive:3812364,emissiveIntensity:.18}),I+.4,4.02,-1.9,{cast:!1})}y(e,.075,.065,2.3,qe,-6.8,4.44,-.75),y(e,.06,.05,2.3,qe,-6.8,3.52,-.75);for(let T=0;T<4;T++)y(e,.05,.9,.05,qe,-6.8,3.98,-1.6+T*.62);Xe.push({type:"box",minX:-6.8,maxX:6.8,minZ:-2.02,maxZ:-1.84,yMin:3,yMax:6.5},{type:"box",minX:-6.9,maxX:-6.74,minZ:-1.9,maxZ:.4,yMin:3,yMax:6.5});for(let T of[-1,1]){y(e,.5,3.4,.5,w(.5,3.4),T*6.9,3.4+1.7,-1.85);let I=new We;I.position.set(T*6.3,5.15,-1.72),I.rotation.x=.22,e.add(I),y(I,.32,.62,.28,V(1974308,{roughness:.6}),0,0,0),y(I,.26,.06,.05,V(3816770),0,.12,.15,{cast:!1}),y(I,.26,.06,.05,V(3816770),0,-.06,.15,{cast:!1})}{let T=new Date,I=String(T.getHours()).padStart(2,"0"),H=String(T.getMinutes()).padStart(2,"0");y(e,1.45,.5,.1,V(16513782,{roughness:.85}),0,6.42,-1.86,{cast:!1}),le([`${I}:${H}`],.98,.34,0,6.42,-1.8,0,{w:256,h:96,bg:"#12141a",fg:"#ff4a3c",accent:"#ff4a3c",font:"700 72px monospace"})}{y(e,4.4+.24,.78+.24,.1,V(9071172,{roughness:.6}),0,4.78,.385-.02,{cast:!1}),y(e,4.4+.4,.09,.16,V(7031342,{roughness:.6}),0,4.78-.78/2-.16,.385-.06,{cast:!1});for(let ee=0;ee<3;ee++){let Ue=-2.2+(ee+.5)*1.4666666666666668,Qe=new N(new on(4.4/3-.1,.78-.1),new tt({color:14412274,roughness:.1,metalness:.2,emissive:12178146,emissiveIntensity:.55,side:Ht}));Qe.rotation.y=Math.PI,Qe.position.set(Ue,4.78,.385-.075),e.add(Qe);for(let rt of[-(4.4/3)/2+.04,4.4/3/2-.04])y(e,.05,.78,.07,V(15329506,{roughness:.5,metalness:.3}),Ue+rt,4.78,.385-.085,{cast:!1});y(e,4.4/3-.04,.06,.07,V(15329506,{roughness:.5,metalness:.3}),Ue,4.78+.78/2-.03,.385-.085,{cast:!1}),y(e,4.4/3-.04,.06,.07,V(15329506,{roughness:.5,metalness:.3}),Ue,4.78-.78/2+.03,.385-.085,{cast:!1})}}{let T=V(5913122,{roughness:.55});y(e,13.8,.1,.14,T,0,6.74,.3,{cast:!1}),y(e,13.8,.1,.14,T,0,6.74,-1.95,{cast:!1});for(let ee of[-6.7,6.75])y(e,.14,.1,2.2,T,ee,6.74,-.82,{cast:!1});y(e,13.6,.1,.1,T,0,6.74,-.75,{cast:!1});for(let ee of[-1,1])y(e,2.4,.08,.1,T,ee*5.6,6.74,-.82,{rot:[0,0,0],cast:!1});y(e,1.45,.06,.16,V(14605526,{roughness:.5}),.9,6.71,-.95,{rot:[0,.28,0],cast:!1});let I=new N(new Nt(1.36,.04,.11),new yt({color:16776690,toneMapped:!1}));I.position.set(.9,6.67,-.95),I.rotation.y=.28,e.add(I);let H=I.clone();H.position.set(-3.2,6.67,-1.2),H.rotation.y=0,e.add(H);let J=y(e,1.3,.05,.14,V(14605526,{roughness:.5}),-3.2,6.7,-1.2,{cast:!1});J.rotation.y=0}{let T=new We;T.position.set(-1.45,3.4,.02),e.add(T);let I=V(6175266,{roughness:.55}),H=V(4204058,{roughness:.6});y(T,1.25,1.02,.62,I,0,.51,0),y(T,1.32,.08,.7,H,0,1.05,0),y(T,1.18,.42,.05,H,0,1.28,-.06,{rot:[-.28,0,0]}),y(T,.24,.3,.04,V(9187114),-.22,1.32,.02,{rot:[-.28,0,0],cast:!1}),y(T,.22,.3,.04,V(3096412),.05,1.32,.02,{rot:[-.28,0,.05],cast:!1}),y(T,.24,.28,.04,V(14272936),.32,1.31,.02,{rot:[-.28,0,-.04],cast:!1});for(let J of[.8,.9])y(T,1.05,.045,.16,V(16052712),0,J,-.37,{cast:!1}),y(T,1.05,.03,.05,V(1842206),0,J+.03,-.33,{cast:!1});for(let J=0;J<8;J++)y(T,.035,.035,.04,g,-.45+J*.13,1,-.325,{cast:!1});for(let J=0;J<18;J++)y(T,.052,.035,.62,pe,-.52+J*.061,.06,-.62,{cast:!1});y(T,1.16,.1,.66,H,0,.05,-.62,{cast:!1}),y(T,.86,.07,.4,I,.1,.48,-1.05);for(let[J,ee]of[[-.34,-.9],[.34,-.9],[-.34,-1.2],[.34,-1.2]])y(T,.06,.45,.06,H,.1+J,.225,ee,{cast:!1});y(T,.42,.8,.42,H,-1.05,.4,-.55),y(T,.48,.06,.46,V(15526108,{roughness:.9}),-1.05,.83,-.55,{cast:!1}),y(T,.5,.5,.36,V(2105894,{roughness:.6}),-1.75,.25,-.6),y(T,.36,.24,.3,V(2895668,{roughness:.6}),-1.75,.62,-.6),Xe.push({type:"box",minX:-3.2,maxX:.35,minZ:-1.45,maxZ:.35,yMin:3,yMax:5.2})}{let T=new We;T.position.set(-4.7,3.4,-.9),e.add(T),y(T,.04,1.9,.04,V(2763824,{roughness:.5}),0,.95,0),y(T,1.2,.035,.035,V(2763824),.5,1.92,0,{rot:[0,0,-.25]});let I=new N(new zt(.04,.14,4,8),V(1579292));I.position.set(1.08,1.98,0),I.rotation.z=-.9,T.add(I)}{let T=new We;T.position.set(4.75,3.4,.08),e.add(T),y(T,1.25,1.6,.36,ne,0,.8,0),y(T,1.1,.04,.34,ye,0,.42,-.01,{cast:!1}),y(T,1.1,.04,.34,ye,0,.86,-.01,{cast:!1}),y(T,1.1,.04,.34,ye,0,1.28,-.01,{cast:!1});let I=[15789540,3099258,9187114,14201418,4156242,7031434];for(let H=0;H<3;H++)for(let J=0;J<9;J++)y(T,.09,.24+J%3*.03,.2,V(I[(J+H)%I.length]),-.48+J*.12,[.58,1.02,1.44][H],-.06,{cast:!1});Xe.push({type:"box",minX:4.05,maxX:5.45,minZ:-.15,maxZ:.32,yMin:3,yMax:5.2})}{y(e,.06,2.6,1.15,Ye,6.95,3.4+1.3,-1.28,{cast:!1}),y(e,.1,.08,1.2,ge,6.95,3.4+2.62,-1.28,{cast:!1}),y(e,.1,.08,1.2,ge,6.95,3.4+.05,-1.28,{cast:!1});for(let I of[-1.86,-1.28,-.7])y(e,.1,2.66,.08,ge,6.95,3.4+1.31,I,{cast:!1});Xe.push({type:"box",minX:6.95-.08,maxX:6.95+.08,minZ:-1.9,maxZ:-.68,yMin:3,yMax:6.5}),y(e,.26,.34,.18,V(3092790),6.8,5.1,-.35,{cast:!1})}{let T=[-1.52,-.62];for(let I of T){y(e,5.4,.07,.46,ne,3,3.4+.45,I-.12),y(e,5.4,.56,.06,ne,3,3.4+.76,I+.24,{rot:[.12,0,0]}),y(e,5.4,.07,.14,ne,3,3.4+1.06,I+.3),y(e,5.4,.045,.2,ne,3,3.4+.6,I+.4,{cast:!1});for(let H of[.32,5.68]){y(e,.08,.95,.6,ye,H,3.4+.475,I+.02);let J=new N(new Oe(.075,8,6),ye);J.position.set(H,3.4+1.03,I+.02),e.add(J)}for(let H=0;H<5;H++)y(e,.05,.2,.13,V([2832981,7024688,4151876][H%3]),.85+H*1.05,3.4+.72,I+.41,{cast:!1})}Xe.push({type:"box",minX:.15,maxX:6.15,minZ:T[0]-.42,maxZ:T[1]+.56,yMin:3,yMax:5.2})}let Ne={x1:-5,x2:-3.7,zTop:5.6,zBot:1.12,rise:2.56/16,tread:.28};for(let T=0;T<16;T++){let I=-T*Ne.rise-Ne.rise*0,H=-(T+1)*Ne.rise+Ne.rise,J=Ne.zTop-(T+.5)*Ne.tread,ee=-T*Ne.rise;y(e,1.3,.16,Ne.tread,nt(1.3,.28),-4.35,ee-.08,J,{cast:!1,receive:!0}),y(e,.75,.015,Ne.tread,se,-4.35,ee+.008,J,{cast:!1}),y(e,1.3,.012,.04,V(2960688),-4.35,ee+.004,J+.12,{cast:!1})}y(e,.1,3.5,4.48,L,-3.68,-1.05,3.36,{cast:!1}),Xe.push({type:"box",minX:-3.75,maxX:-3.62,minZ:1.12,maxZ:5.6,yMin:-3,yMax:1.2});{let T=Math.hypot(4.48,2.56);for(let I of[-4.97,-3.78]){let H=new N(new ot(.028,.028,T,8),we);H.position.set(I,.95,3.36),H.rotation.x=Math.PI/2+Math.atan2(2.56,4.48),e.add(H)}}le(["\uC131\uBB3C \xB7 \uC131\uACBD\uCC45 \xB7 \uC218\uAC70\uD568 \uC704\uCE58","\u2193 \uC9C0\uD558\uAC15\uB2F9 \uC55E"],.62,.34,-3.67,1.72,5.4,Math.PI/2,{w:256,h:144,bg:"#f5efe0",fg:"#4a3a2c",accent:"#2f4f8a",font:'600 24px "Noto Sans CJK KR",sans-serif'}),he(-6.5,2.5,-10,1.12,-2.56,nt(9,11.1)),re(-6.8,-6.5,-2.56,-.1,-10,1.12,L,{yMin:-3,yMax:0}),re(2.5,2.8,-2.56,-.1,-10,1.12,L,{yMin:-3,yMax:0}),re(-6.5,2.5,-2.56,-.1,-10.3,-10,L,{yMin:-3,yMax:0}),re(-6.5,-5,-2.56,-.1,1.12,1.42,L,{yMin:-3,yMax:0}),re(-3.7,2.5,-2.56,-.1,1.12,1.42,L,{yMin:-3,yMax:0}),y(e,9.3,.1,11.4,V(14605268),-2,-.12,-4.44,{cast:!1});for(let T of[-1,-3,-5,-7]){let I=new N(new ot(.06,.06,9.2,8),V(10133670,{metalness:.4,roughness:.5}));I.rotation.z=Math.PI/2,I.position.set(-2,-.3,T),e.add(I),y(e,1.2,.06,.16,new yt({color:16775402,toneMapped:!1}),-2,-.22,T+.4,{cast:!1})}for(let[T,I]of[[-6.5,-4.4],[-3.2,2.5]])y(e,I-T,2.1,.06,Ye,(T+I)/2,-2.56+1.05,-3.2,{cast:!1}),y(e,I-T,.08,.09,ge,(T+I)/2,-2.56+2.12,-3.2,{cast:!1}),y(e,I-T,.06,.09,ge,(T+I)/2,-2.52,-3.2,{cast:!1}),Xe.push({type:"box",minX:T,maxX:I,minZ:-3.28,maxZ:-3.12,yMin:-3,yMax:0});y(e,1.5,.75,.6,ne,0,-2.56+.375,-9.2),y(e,1.7,.06,.7,V(16052194),0,-2.56+.78,-9.2,{cast:!1}),y(e,.09,1.1,.07,v,0,-2.56+1.5,-9.8),y(e,.55,.09,.07,v,0,-2.56+1.66,-9.8),le(["\u271D"],.5,.5,0,-2.56+1.72,-9.74,0,{w:128,h:128,bg:"#f4efe2",fg:"#8a6a3c",accent:"#8a6a3c",font:"700 90px Georgia,serif",transparent:!0});for(let T of[-1,1]){let I=new N(new ot(.04,.16,.5,10),g);I.position.set(T*.9,-2.56+.95,-9.2),e.add(I);let H=new N(new ot(.04,.04,.42,10),pt);H.position.set(T*.9,-2.56+1.42,-9.2),e.add(H);let J=new N(new tn(.03,.1,8),Le);J.position.set(T*.9,-2.56+1.68,-9.2),e.add(J)}for(let T=0;T<3;T++)for(let I of[-1,1])y(e,2.2,.08,.42,ne,I*1.5,-2.56+.42,-5.4-T*.92),y(e,2.2,.5,.06,ne,I*1.5,-2.56+.7,-5.65-T*.92);Xe.push({type:"box",minX:-2.7,maxX:2.7,minZ:-6.8,maxZ:-5.1,yMin:-3,yMax:0});for(let T=0;T<3;T++){y(e,1.6,.05,.7,V(13225168,{roughness:.5}),-4.2+T%2*3.4,-2.56+.72,-1.4-T*1.1);for(let[I,H]of[[-.7,-.28],[.7,-.28],[-.7,.28],[.7,.28]])y(e,.05,.7,.05,V(5922404),-4.2+T%2*3.4+I,-2.56+.36,-1.4-T*1.1+H,{cast:!1})}y(e,.5,1.8,.45,V(16053490,{roughness:.5}),2.05,-2.56+.9,-.6),y(e,1.8,.9,.06,V(3108698,{roughness:.8}),-1.5,-.9,-3.27,{cast:!1}),le(["\uCC9C\uB9C8\uC131\uB2F9 \uC2DC\uB2C8\uC5B4\uB300\uD559","\xB7 \uC131\uBB3C \xB7 \uC131\uACBD\uCC45 \xB7 \uC218\uAC70\uD568 \uBE44\uCE58"],1.65,.78,-1.5,-.9,-3.23,0,{w:384,h:176,bg:"#2f6f5a",fg:"#f4f4ee",accent:"#ffe08a",font:'600 26px "Noto Sans CJK KR",sans-serif',lineGap:1.5});let bt=new yt({color:16766346,transparent:!0,opacity:.55,side:Ht,depthWrite:!1,toneMapped:!1}),St=(T,I,H=.78,J=.03)=>{let ee=new N(new ei(H*.82,H,44),bt.clone());return ee.rotation.x=-Math.PI/2,ee.position.set(T,J,I),e.add(ee),ee},Ft=[{id:"font",label:"\uC131\uC218 \uCC0D\uACE0 \uC131\uD638\uACBD",icon:"i-water",x:1.95,z:-1.35,r:1.35,ring:St(1.95,-1.35,.7)},{id:"bow",label:"\uC81C\uB300\xB7\uAC10\uC2E4\uAED8 \uC808\uD558\uAE30",icon:"i-altar",x:0,z:-16.65,r:1.55,ring:St(0,-16.65,.8)},{id:"candle",label:"\uBD09\uD5CC\uCD08 \uBC1D\uD788\uAE30",icon:"i-candle",x:-4.9,z:-16.05,r:1.5,ring:St(-4.9,-16.05,.72)},{id:"exit",label:"\uB9C8\uB2F9\uC73C\uB85C \uB098\uAC00\uAE30",icon:"i-exit",x:3.1,z:9.7,r:1.3,ring:St(3.1,9.7,.75,.84)},{id:"confess",label:"\uACE0\uD574\uC18C \uC548\uB0B4",icon:"i-info",x:6.4,z:2.85,r:1.05,ring:St(6.4,2.85,.55)}];function yn(T,I,H=0){let J=T>=-5&&T<=-3.7&&I>=1.12&&I<=5.6,ee=()=>-2.56*oh((5.6-I)/4.48,0,1),Ue=T>=9.8&&T<=11.2&&I>=-1.6&&I<=2,Qe=()=>3.4*oh((2-I)/3.6,0,1);if(H<-1)return J?ee():-2.56;if(H>2.3)return Ue?Qe():3.4;if(J)return ee();if(Ue)return Qe();if(T>=1.9&&T<=4.3){if(I>=6.2&&I<=8.3)return .8*oh((I-6.2)/2.1,0,1);if(I>8.3&&I<=10.6)return .8}return I<=-17.9?.45:I<=-17.6?.3:I<=-17.3?.15:0}function _t(T,I,H){return H<-1?"\uC9C0\uD558 \uC18C\uC131\uC804 \xB7 \uAC15\uB2F9":H>2.3?T>7?"2\uCE35 \uBCF5\uB3C4":"2\uCE35 \uC131\uAC00\uB300\uC11D":I>8.3?"\uC131\uC804 \uC785\uAD6C \uB79C\uB529":I>6.2&&T>=1.9&&T<=4.3?"\uC785\uAD6C \uACC4\uB2E8":T>5?"1\uCE35 \uBCF5\uB3C4":I>.4?"\uB85C\uBE44":"\uB300\uC131\uC804"}let Ve={rows:lt,xLeft:[-6.4,-1.45],xRight:[1.45,6.4],aisleHalf:1.35};function Jt(){if(t)return t;let T=document.createElement("canvas");T.width=T.height=128;let I=T.getContext("2d"),H=I.createRadialGradient(64,64,2,64,64,64);return H.addColorStop(0,"rgba(255,220,150,0.95)"),H.addColorStop(.4,"rgba(255,170,70,0.45)"),H.addColorStop(1,"rgba(255,150,50,0)"),I.fillStyle=H,I.fillRect(0,0,128,128),t=new Hi(T),t.colorSpace=jt,t}function vt(T,I){let H=0;for(let J of B){if(!J.lit){J.flame.visible=!1,J.glowMat.opacity=0;continue}H++;let ee=.82+Math.sin(I*11+J.phase)*.12+Math.sin(I*23+J.phase*2)*.06;J.flame.scale.set(1,ee*1.12,1),J.flame.rotation.z=Math.sin(I*7+J.phase)*.12,J.glowMat.opacity=.42+Math.sin(I*9+J.phase)*.12}Fe.intensity=5+H*3.8,d.intensity=4.2+Math.sin(I*2.2)*.8;for(let J of Ft){let ee=1+Math.sin(I*2.3+J.z)*.07;J.ring.scale.set(ee,ee,1),J.ring.material.opacity=.42+Math.sin(I*2.3+J.z)*.16}for(let J of Ct)J.scale.y=.9+Math.sin(I*12+J.position.x)*.15}return{group:e,colliders:Xe,zones:Ft,update:vt,heightAt:yn,areaName:_t,kneelSpots:Nn,candles:B,setCandle:He,pewInfo:Ve,rackPos:O,fontPos:new U(1.95,0,-.28),getLitCount:()=>B.filter(T=>T.lit).length,getLitStates:()=>B.map(T=>T.lit)}}var gn={male:{outfits:[{id:"dandy",label:"\uB304\uB514 \uC154\uCE20"},{id:"vest",label:"\uB2C8\uD2B8 \uBCA0\uC2A4\uD2B8"},{id:"blazer",label:"\uBE14\uB808\uC774\uC800"}],hair:[{id:"short",label:"\uB2E8\uC815\uD55C \uBA38\uB9AC"},{id:"comma",label:"\uC27C\uD45C \uBA38\uB9AC"},{id:"part",label:"\uC606 \uAC00\uB974\uB9C8"}],defaultTop:"navy",defaultBottom:"charcoal",defaultHair:"black"},female:{outfits:[{id:"dress",label:"\uC6D0\uD53C\uC2A4"},{id:"cardigan",label:"\uAC00\uB514\uAC74 \uC138\uD2B8"},{id:"blouse",label:"\uBE14\uB77C\uC6B0\uC2A4+\uC2A4\uCEE4\uD2B8"}],hair:[{id:"long",label:"\uAE34 \uC0DD\uBA38\uB9AC"},{id:"bob",label:"\uB2E8\uBC1C"},{id:"pony",label:"\uBB36\uC740 \uBA38\uB9AC"}],defaultTop:"rose",defaultBottom:"denim",defaultHair:"brown"},topColors:[{id:"ivory",label:"\uC544\uC774\uBCF4\uB9AC",hex:15392712},{id:"rose",label:"\uB85C\uC988",hex:13666936},{id:"navy",label:"\uB124\uC774\uBE44",hex:3096664},{id:"olive",label:"\uC62C\uB9AC\uBE0C",hex:7109972},{id:"sky",label:"\uC2A4\uCE74\uC774",hex:10467796},{id:"wine",label:"\uC640\uC778",hex:8142666}],bottomColors:[{id:"charcoal",label:"\uCC28\uCF5C",hex:3883080},{id:"denim",label:"\uB370\uB2D8",hex:4675694},{id:"beige",label:"\uBCA0\uC774\uC9C0",hex:14272678},{id:"brown",label:"\uBE0C\uB77C\uC6B4",hex:6965812},{id:"black",label:"\uBE14\uB799",hex:2303275}],hairColors:[{id:"black",label:"\uD751\uBC1C",hex:1972502},{id:"brown",label:"\uAC08\uC0C9",hex:4862498},{id:"chestnut",label:"\uBC24\uC0C9",hex:7028516},{id:"auburn",label:"\uC801\uAC08",hex:8010274},{id:"ash",label:"\uC560\uC26C",hex:7235682}]};function ah(n,e,t){return(n.find(s=>s.id===e)||n.find(s=>s.id===t)||n[0]).hex}function gi(n="female"){let e=gn[n]||gn.female;return{gender:n,outfit:e.outfits[0].id,topColor:e.defaultTop,bottomColor:e.defaultBottom,hairStyle:e.hair[0].id,hairColor:e.defaultHair,veil:!1}}var Sd=16175796;function Oy(n){return n<=0?0:n>=1?1:n*n*(3-2*n)}function xs(n,e,t){return Oy((n-e)/(t-e))}var By={nod:1.5,bow:2,signCross:2.05,dip:1.15,greet:1.9},sr=class{constructor({name:e="",visitor:t=null}={}){this.root=new We,this.root.name="believer",this.body=new We,this.root.add(this.body),this.visitor=null,this.walkAmt=0,this.walkPhase=0,this.moving=!1,this.kneelTarget=0,this.kneelAmt=0,this.sitTarget=0,this.sitAmt=0,this.actions=[],this.time=Math.random()*10,this.blinkT=Math.random()*3,this.blinkPhase=0,this.veilOn=!1,this.veilPop=0,this._build(),this.apply(t||{...gi("female"),baptism:"",name:""}),this.setName(e||"\uC2E0\uC790")}_build(){let e=(g,v={})=>new tt({color:g,roughness:.86,metalness:0,...v});this.mats={top:e(13666936),sleeve:e(13666936),sleeveShirt:e(16118506,{roughness:.8}),bottom:e(4675694),legs:e(16175796,{roughness:.8}),skirt:e(4675694),skin:e(Sd,{roughness:.68,emissive:3811872,emissiveIntensity:.2}),skinDark:e(15251864,{roughness:.7}),hair:e(3024418,{roughness:.88}),shoes:e(3812388,{roughness:.6}),trim:e(16447214,{roughness:.8}),white:e(16777215,{roughness:.4}),iris:e(4861468,{roughness:.35}),pupil:e(1314830,{roughness:.3}),brow:e(3022872,{roughness:.8}),lip:e(12020314,{roughness:.7}),cheek:new yt({color:15899270,transparent:!0,opacity:.4,depthWrite:!1}),leather:e(2759448,{roughness:.55}),gold:e(14201434,{roughness:.35,metalness:.75,emissive:3811852,emissiveIntensity:.3}),pages:e(16052194,{roughness:.9}),veil:new tt({color:16776696,map:dd(),roughness:.92,transparent:!0,opacity:.94,alphaTest:.08,side:Ht,emissive:3813926,emissiveIntensity:.12})};let t=this.mats,i=g=>{let v=new We;v.position.set(g*.115,.54,0);let W=new N(new zt(.092,.3,4,10),t.legs);W.position.y=-.24,v.add(W);let k=new N(new ot(.094,.094,.06,10),t.trim);k.position.y=-.46,v.add(k);let G=new N(new Oe(.1,10,8),t.shoes);return G.scale.set(1,.66,1.55),G.position.set(0,-.5,.055),v.add(G),this.body.add(v),v};this.legL=i(1),this.legR=i(-1),this.torso=new N(new zt(.205,.26,5,16),t.top),this.torso.position.y=.9,this.torso.scale.set(1,1,.86),this.body.add(this.torso);let s=new N(new ot(.072,.082,.14,12),t.skin);s.position.y=1.255,this.body.add(s),this.collar=new N(new cn(.076,.02,8,18),t.trim),this.collar.rotation.x=Math.PI/2,this.collar.position.set(0,1.239,.008),this.collar.scale.set(1.05,.92,1),this.body.add(this.collar),this.buttons=new We;for(let g=0;g<3;g++){let v=new N(new Oe(.016,8,6),t.trim);v.position.set(0,1.04-g*.12,.178-g*.004),this.buttons.add(v)}this.body.add(this.buttons),this.gVest=new We;let r=new N(new zt(.212,.2,5,16),t.top);r.position.y=.94,r.scale.set(1,1,.87),this.gVest.add(r);let o=new N(new tn(.07,.16,5),t.trim);o.position.set(0,1.13,.165),o.rotation.x=.25,this.gVest.add(o),this.body.add(this.gVest),this.gBlazer=new We;for(let g of[-1,1]){let v=new N(new Nt(.028,.2,.03),t.trim);v.position.set(g*.066,1.09,.178),v.rotation.z=g*.42,v.rotation.y=g*-.22,this.gBlazer.add(v)}let a=new N(new Nt(.05,.34,.02),t.trim);a.position.set(0,.99,.168),this.gBlazer.add(a),this.body.add(this.gBlazer),this.gDandy=new We;let l=new N(new Nt(.045,.38,.02),t.trim);l.position.set(0,.95,.176),this.gDandy.add(l),this.body.add(this.gDandy),this.skirt=new N(new ot(.235,.35,.44,18),t.skirt),this.skirt.position.y=.52,this.skirt.scale.set(1,1,.9),this.body.add(this.skirt),this.gCardigan=new We;for(let g of[-1,1]){let v=new N(new Nt(.07,.42,.03),t.top);v.position.set(g*.06,.94,.168),this.gCardigan.add(v)}this.body.add(this.gCardigan),this.gBlouse=new We;let c=new N(new Oe(.04,8,6),t.trim);c.scale.set(1.6,.8,.5),c.position.set(0,1.17,.15),this.gBlouse.add(c),this.body.add(this.gBlouse);let h=g=>{let v=new We;v.position.set(g*.245,1.11,0);let W=new N(new zt(.068,.24,4,10),t.sleeve);W.position.y=-.18,v.add(W);let k=new N(new ot(.07,.07,.035,10),t.trim);k.position.y=-.33,v.add(k);let G=new N(new Oe(.068,10,8),t.skin);return G.position.y=-.385,v.add(G),this.body.add(v),v};this.armL=h(1),this.armR=h(-1);let u=new We,d=new N(new Nt(.17,.225,.036),t.leather);u.add(d);let f=new N(new Nt(.152,.205,.026),t.pages);f.position.set(.006,0,.006),u.add(f);let x=new N(new Nt(.172,.01,.04),t.gold);x.position.y=.1,u.add(x);let M=x.clone();M.position.y=-.1,u.add(M);let p=new N(new Nt(.018,.11,.042),t.gold);p.position.set(0,.015,0),u.add(p);let m=new N(new Nt(.075,.018,.042),t.gold);m.position.set(0,.04,0),u.add(m),u.position.set(0,-.43,.075),u.rotation.set(.15,.25,.06),this.armR.add(u),this.bible=u,this.bibleL=u.clone(),this.bibleL.visible=!1,this.armL.add(this.bibleL),this.head=new We,this.head.position.y=1.46,this.body.add(this.head);let w=new N(new Oe(.205,24,18),t.skin);w.scale.set(1,1.02,.98),this.head.add(w);for(let g of[-1,1]){let v=new N(new Oe(.04,8,6),t.skin);v.scale.set(.45,.95,.65),v.position.set(g*.198,-.008,0),this.head.add(v)}let E=g=>{let v=new We;v.position.set(g*.076,.028,0);let W=new N(new Oe(.038,12,10),t.white);W.scale.set(1,1.18,.42),W.position.z=.176,v.add(W);let k=new N(new Oe(.026,12,10),t.iris);k.scale.set(1,1.15,.4),k.position.set(g*-.004,-.003,.185),v.add(k);let G=new N(new Oe(.013,10,8),t.pupil);G.scale.set(1,1.15,.4),G.position.set(g*-.004,-.003,.19),v.add(G);let ne=new N(new Oe(.0085,8,6),new yt({color:16777215}));ne.position.set(g*-.004+.009,.011,.196),v.add(ne);let Z=new N(new Oe(.0045,6,5),new yt({color:16777215}));Z.position.set(g*-.004-.006,-.008,.195),v.add(Z);let pe=new N(new zt(.0055,.052,3,6),t.brow);return pe.rotation.z=Math.PI/2,pe.position.set(0,.043,.182),v.add(pe),v};this.eyeL=E(1),this.eyeR=E(-1),this.head.add(this.eyeL,this.eyeR);for(let g of[-1,1]){let v=new N(new zt(.007,.046,3,6),t.brow);v.rotation.z=Math.PI/2+g*.14,v.position.set(g*.078,.088,.176),this.head.add(v)}let S=new N(new Oe(.014,8,6),t.skinDark);S.scale.set(1,1.1,.9),S.position.set(0,-.008,.202),this.head.add(S);let L=new N(new cn(.031,.0075,6,16,Math.PI),t.lip);L.position.set(0,-.058,.186),L.rotation.z=Math.PI,this.head.add(L);for(let g of[-1,1]){let v=new N(new Oe(.03,10,8),t.cheek);v.scale.set(1.35,.75,.22),v.position.set(g*.118,-.036,.16),this.head.add(v)}this.hairGroup=new We,this.head.add(this.hairGroup),this.veil=new We;let P=new N(new Oe(.25,24,16,Math.PI/2+.62,Math.PI*2-1.24,0,Math.PI*.62),t.veil);P.position.set(0,.02,-.012),P.rotation.x=-.1,this.veil.add(P);let C=new N(new Oe(.218,20,10,0,Math.PI*2,0,Math.PI*.2),t.veil);C.position.set(0,.045,0),this.veil.add(C);let D=new N(new ot(.245,.41,.46,22,1,!0,.62,Math.PI*2-1.24),t.veil);D.position.set(0,-.27,-.03),this.veil.add(D);let q=new N(new cn(.218,.02,6,22,Math.PI*1.1),t.trim);q.position.set(0,0,.115),q.rotation.set(.12,0,Math.PI*.95),this.veil.add(q),this.veil.visible=!1,this.head.add(this.veil),this.nameTag=pd("\uC2E0\uC790"),this.nameTag.position.set(0,1.98,0),this.root.add(this.nameTag),this.root.traverse(g=>{g.isMesh&&(g.castShadow=!0)})}_buildHair(e){let t=this.hairGroup;for(;t.children.length;)t.remove(t.children[0]);let i=this.mats.hair,s=(a,l,c,h,u=1,d=1,f=1,x=0,M=0,p=0)=>{let m=new N(a,i);return m.position.set(l,c,h),m.scale.set(u,d,f),m.rotation.set(x,M,p),m.castShadow=!0,t.add(m),m},r=e==="long"?.42:.4;s(new Oe(.214,24,16,0,Math.PI*2,0,Math.PI*r),0,.012,-.012,1,1,1,-.1,0,0),s(new Oe(.212,20,14,Math.PI*.98,Math.PI*1.04,Math.PI*.3,Math.PI*.5),0,0,-.005);let o=(a,l,c,h,u,d,f=0,x=.22)=>s(new Oe(.095,12,10),a,l,c,h,u,d,x,0,f);e==="short"?(o(0,.13,.145,1.55,.5,.55),o(.125,.108,.112,.62,.46,.5,-.3),o(-.125,.108,.112,.62,.46,.5,.3)):e==="comma"?(o(.035,.132,.148,1.85,.48,.52,-.2),o(.13,.112,.108,.6,.46,.5,-.35),o(-.13,.118,.108,.62,.44,.5,.4)):e==="part"?(o(.078,.13,.14,1.15,.46,.55,.32),o(-.078,.13,.14,1.15,.46,.55,-.32),o(.14,.1,.1,.55,.44,.5,-.4),o(-.14,.1,.1,.55,.44,.5,.4)):e==="bob"?(o(0,.134,.146,1.7,.5,.5),s(new Oe(.13,14,12),.178,-.06,.02,.48,1.15,.95),s(new Oe(.13,14,12),-.178,-.06,.02,.48,1.15,.95),s(new Oe(.212,20,14,Math.PI*.95,Math.PI*1.1,Math.PI*.3,Math.PI*.58),0,-.015,-.005),o(.13,.112,.11,.6,.46,.5,-.3),o(-.13,.112,.11,.6,.46,.5,.3)):e==="long"?(o(0,.132,.146,1.5,.46,.5),o(.128,.108,.112,.6,.46,.5,-.35),o(-.128,.108,.112,.6,.46,.5,.35),s(new Oe(.212,20,14,Math.PI*.95,Math.PI*1.1,Math.PI*.3,Math.PI*.66),0,-.02,-.005),s(new zt(.06,.3,4,8),.192,-.17,.02,.9,1,1.2,.08,0,.1),s(new zt(.06,.3,4,8),-.192,-.17,.02,.9,1,1.2,.08,0,-.1),s(new Oe(.17,16,12),0,-.2,-.13,1.1,1.25,.5)):e==="pony"&&(o(.03,.132,.148,1.7,.48,.5,-.18),o(.13,.11,.108,.6,.44,.5,-.3),o(-.13,.11,.108,.6,.44,.5,.3),s(new zt(.062,.3,4,10),0,-.06,-.255,1,1,1,.5,0,0),s(new Oe(.075,10,8),0,.04,-.225,1,1,1),s(new cn(.05,.014,6,12),0,.03,-.222,1,1,1,.6,0,0))}apply(e){if(!e)return;let t=e.gender==="male"?"male":"female",i=gn[t],s=i.outfits.find(u=>u.id===e.outfit)||i.outfits[0],r=i.hair.find(u=>u.id===e.hairStyle)||i.hair[0],o=ah(gn.topColors,e.topColor,i.defaultTop),a=ah(gn.bottomColors,e.bottomColor,i.defaultBottom),l=ah(gn.hairColors,e.hairColor,i.defaultHair);this.visitor=e,this.gender=t,this.outfitId=s.id,this.hairId=r.id;let c=this.mats;c.top.color.setHex(o),c.sleeve.color.setHex(o),c.bottom.color.setHex(a),c.skirt.color.setHex(a),c.hair.color.setHex(l),c.brow.color.setHex(l);let h=t==="female";this.gDandy.visible=s.id==="dandy",this.gVest.visible=s.id==="vest",this.gBlazer.visible=s.id==="blazer",this.gCardigan.visible=s.id==="cardigan",this.gBlouse.visible=s.id==="blouse",this.buttons.visible=!h,this.skirt.visible=h,s.id==="vest"&&c.sleeve.color.setHex(16118506),(s.id==="cardigan"||s.id==="blouse")&&c.skirt.color.setHex(a),s.id==="dress"&&c.skirt.color.setHex(o),c.legs.color.setHex(h?Sd:a),c.legs.emissive.setHex(h?3811872:0),c.legs.emissiveIntensity=h?.16:0,this.collar.visible=!h||s.id==="blouse"||s.id==="cardigan",this._buildHair(r.id),this.setVeil(h&&!!e.veil)}setStyle(e,t){let i=this.visitor?this.visitor.gender:"female",s=gi(i),r={classic:{topColor:"ivory"},rose:{topColor:"rose"},olive:{topColor:"olive"}};this.apply({...s,...r[e]||{},veil:typeof t=="boolean"?t:!1})}setVeil(e){let t=!!e;t&&!this.veilOn&&(this.veilPop=0),this.veilOn=t,this.veil.visible=t}setName(e){this._name=e||"\uC2E0\uC790",this.nameTag.userData.redraw(this._name)}setLabelVisible(e){this.nameTag.visible=e}setKneel(e){this.kneelTarget=e?1:0}get isKneeling(){return this.kneelTarget===1}setSit(e){this.sitTarget=e?1:0}get isSitting(){return this.sitTarget===1}get isBusy(){return this.actions.length>0}play(e){return new Promise(t=>{this.actions.push({type:e,t:0,dur:By[e]||1.5,resolve:t})})}cancelActions(){for(let e of this.actions)e.resolve&&e.resolve();this.actions.length=0}update(e){this.time+=e;let t=this.time;this.kneelAmt+=(this.kneelTarget-this.kneelAmt)*Math.min(1,e*7.5),this.sitAmt+=(this.sitTarget-this.sitAmt)*Math.min(1,e*6.5),this.walkAmt+=((this.moving&&!this.isSitting?1:0)-this.walkAmt)*Math.min(1,e*9),this.moving&&(this.walkPhase+=e*8.6),this.blinkT+=e,this.blinkT>3.4&&(this.blinkT=0,this.blinkPhase=.16),this.blinkPhase>0&&(this.blinkPhase=Math.max(0,this.blinkPhase-e));let i=this.blinkPhase>0?.12:1;this.eyeL.scale.y=i,this.eyeR.scale.y=i;let s=this.walkAmt,r=this.kneelAmt,o=this.sitAmt,a=Math.sin(this.walkPhase),l=Math.cos(this.walkPhase),c=a*.62*s+1.32*r-1.42*o,h=-a*.62*s+1.32*r-1.42*o,u=0,d=0,f=Math.abs(l)*.034*s-.275*r+Math.sin(t*1.7)*.006*(1-s)-.02*o,x=.075*r-.03*o,M=a*.028*s,p=a*.05*s,m=-a*.5*s-.92*r-.55*o,w=a*.5*s-.92*r-.55*o,E=-.34*r-.045-.1*o,S=.34*r+.045+.1*o,L=.13*r+.02*o,P=0,C=this.actions[0];if(C){C.t+=e;let D=Math.min(1,C.t/C.dur);if(C.type==="nod"||C.type==="bow"){let q=C.type==="bow"?.86:.5,g=xs(D,0,.28)*(1-xs(D,.62,1));x+=q*g,L+=.16*g,m=m*(1-g)+-.92*g,w=w*(1-g)+-.92*g,E=E*(1-g)+-.33*g,S=S*(1-g)+.33*g}else if(C.type==="dip"){let q=xs(D,0,.22)*(1-xs(D,.68,1));w=w*(1-q)+-.78*q,S=S*(1-q)+.1*q,x+=.2*q,L+=.22*q}else if(C.type==="signCross"){let q=[[0,0,.05],[.16,-2.62,.44],[.36,-2.62,.44],[.52,-1.05,.66],[.66,-1.05,.66],[.82,-1.2,1.08],[.95,-1.2,1.08],[1.08,-1.02,-.18],[1.22,-1.02,-.18],[1.42,0,.05]],g=D*1.42,v=q[0],W=q[q.length-1];for(let G=0;G<q.length-1;G++)if(g>=q[G][0]&&g<=q[G+1][0]){v=q[G],W=q[G+1];break}let k=xs((g-v[0])/Math.max(1e-4,W[0]-v[0]),0,1);w=v[1]+(W[1]-v[1])*k,S=v[2]+(W[2]-v[2])*k,this.bible.visible=!1,this.bibleL.visible=!0,L+=.14*Math.sin(Math.PI*D),P+=.05*Math.sin(Math.PI*D)}else if(C.type==="greet"){let q=xs(D,0,.2)*(1-xs(D,.78,1));x+=.14*q,L+=.08*q,m=m*(1-q)+(-2.3+Math.sin(D*18)*.14)*q,E=E*(1-q)+(.18+Math.sin(D*16)*.4)*q}(C.type!=="signCross"||D>=.98)&&(this.bible.visible=!0,this.bibleL.visible=!1),C.t>=C.dur&&(this.actions.shift(),C.resolve&&C.resolve())}if(this.legL.rotation.set(c,0,u),this.legR.rotation.set(h,0,d),this.body.position.y=f,this.body.rotation.set(x,p,M),this.armL.rotation.set(m,0,E),this.armR.rotation.set(w,0,S),this.head.rotation.set(L,P,0),this.nameTag.position.y=1.98+Math.sin(t*1.9)*.02-.275*r-.05*o,this.veil.visible){this.veilPop=Math.min(1,this.veilPop+e*4.5);let D=1-Math.pow(1-this.veilPop,3);this.veil.scale.setScalar(.82+.18*D),this.veil.rotation.y=(1-D)*.35,this.veil.position.y=(1-D)*.06}}};var _a=class{constructor(e="./assets/bell.mp3"){this.enabled=!0,this.unlocked=!1,this.ctx=null,this.bell=new Audio(e),this.bell.preload="auto",this.bell.volume=.85,this._bellPlaying=!1}unlock(){if(!this.unlocked){try{let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e),this.unlocked=!0}catch{}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}setEnabled(e){if(this.enabled=!!e,!this.enabled){try{this.bell.pause(),this.bell.currentTime=0}catch{}this._bellPlaying=!1}}toggle(){return this.setEnabled(!this.enabled),this.enabled}playBell(){if(!this.enabled)return!1;try{this.bell.currentTime=0;let e=this.bell.play();return e&&e.catch&&e.catch(()=>{}),this._bellPlaying=!0,!0}catch{return!1}}playChime(e="chime"){if(!(!this.enabled||!this.ctx))try{let t=this.ctx;t.state==="suspended"&&t.resume().catch(()=>{});let i=t.currentTime,s=(r,o,a,l=.08,c="sine")=>{let h=t.createOscillator(),u=t.createGain();h.type=c,h.frequency.setValueAtTime(r,i+o),u.gain.setValueAtTime(1e-4,i+o),u.gain.exponentialRampToValueAtTime(l,i+o+.02),u.gain.exponentialRampToValueAtTime(1e-4,i+o+a),h.connect(u),u.connect(t.destination),h.start(i+o),h.stop(i+o+a+.05)};e==="click"?s(880,0,.08,.035,"triangle"):e==="flame"?(s(700,0,.18,.05),s(1050,.06,.25,.04)):e==="bow"?(s(523,0,.5,.05),s(659,.08,.6,.04)):e==="step"?s(440,0,.22,.04):(s(659,0,.45,.06),s(880,.09,.5,.045),s(1318,.18,.55,.03))}catch{}}};var nn=n=>[0,n],rr=[{id:"ubi-caritas",title:"Ubi Caritas",subtitle:"\uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \xB7 10\uC138\uAE30",source:"\uC791\uACE1\xB7\uCD9C\uCC98: 10\uC138\uAE30 \uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \uC120\uC728 (Liber Usualis, \uD37C\uBE14\uB9AD \uB3C4\uBA54\uC778)",performer:"\uC5F0\uC8FC\xB7\uC81C\uC791: \uCC9C\uB9C8\uC131\uB2F9 3D \uC790\uCCB4 \uC624\uB974\uAC04 \uD569\uC131 (WebAudio, 2026)",license:"\uB77C\uC774\uC120\uC2A4: CC0 1.0 (Public Domain)",bpm:54,pedal:50,melody:[[65,1.5],[67,.5],[69,1],[69,.5],[67,.5],[65,1],[67,1.5],[69,1],[70,.5],[72,.5],[70,1],[69,1],[67,.5],[65,.5],[67,1],[65,2],nn(1),[69,1.5],[70,.5],[72,1],[72,.5],[70,.5],[69,1],[67,1.5],[69,1],[67,.5],[65,.5],[64,1],[65,1],[67,.5],[65,.5],[64,1],[62,2],nn(1),[65,1],[67,1],[69,1.5],[70,.5],[72,1],[70,1],[69,.5],[67,.5],[65,1],[67,1.5],[69,.5],[67,1],[65,1.5],[65,2],nn(1.5)]},{id:"adoro-te-devote",title:"Adoro Te Devote",subtitle:"\uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \xB7 13\uC138\uAE30 (\uD1A0\uB9C8\uC2A4 \uC544\uD034\uB098\uC2A4 \uCC2C\uAC00)",source:"\uC791\uACE1\xB7\uCD9C\uCC98: 13\uC138\uAE30 \uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \uC120\uC728 (Mode V, \uD37C\uBE14\uB9AD \uB3C4\uBA54\uC778)",performer:"\uC5F0\uC8FC\xB7\uC81C\uC791: \uCC9C\uB9C8\uC131\uB2F9 3D \uC790\uCCB4 \uC624\uB974\uAC04 \uD569\uC131 (WebAudio, 2026)",license:"\uB77C\uC774\uC120\uC2A4: CC0 1.0 (Public Domain)",bpm:52,pedal:53,melody:[[65,1],[65,.5],[67,.5],[69,1.5],[69,.5],[67,.5],[65,1],[64,.5],[62,1.5],nn(1),[65,1],[67,.5],[69,.5],[70,1],[72,.5],[70,.5],[69,1],[67,.5],[65,.5],[67,1],[65,2],nn(1),[69,1],[70,.5],[72,.5],[74,1],[72,.5],[70,.5],[69,1.5],[67,.5],[65,1],[67,.5],[69,.5],[67,1],[65,1.5],[65,2],nn(1.5),[72,1],[70,.5],[69,.5],[67,1],[65,.5],[67,.5],[69,1],[67,.5],[65,.5],[64,1],[62,1.5],[62,2],nn(1.5)]},{id:"tantum-ergo",title:"Tantum Ergo (Pange Lingua)",subtitle:"\uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \xB7 13\uC138\uAE30",source:"\uC791\uACE1\xB7\uCD9C\uCC98: 13\uC138\uAE30 \uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \uC120\uC728 (Mode III, \uD37C\uBE14\uB9AD \uB3C4\uBA54\uC778)",performer:"\uC5F0\uC8FC\xB7\uC81C\uC791: \uCC9C\uB9C8\uC131\uB2F9 3D \uC790\uCCB4 \uC624\uB974\uAC04 \uD569\uC131 (WebAudio, 2026)",license:"\uB77C\uC774\uC120\uC2A4: CC0 1.0 (Public Domain)",bpm:56,pedal:52,melody:[[64,1],[67,1],[67,.5],[69,.5],[71,1.5],[71,.5],[69,.5],[67,1],[66,.5],[64,1.5],nn(1),[64,.5],[66,.5],[67,1],[69,1],[67,.5],[66,.5],[64,1],[62,1],[64,2],nn(1),[67,1],[69,.5],[71,.5],[72,1],[71,.5],[69,.5],[67,1],[69,.5],[67,.5],[66,1],[64,1],[62,1],[64,2],nn(1.5),[69,1],[67,.5],[66,.5],[64,1],[67,1],[69,.5],[71,.5],[69,1],[67,1.5],[64,2],nn(1.5)]},{id:"veni-creator",title:"Veni Creator Spiritus",subtitle:"\uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \xB7 9\uC138\uAE30",source:"\uC791\uACE1\xB7\uCD9C\uCC98: 9\uC138\uAE30 \uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \uC120\uC728 (Mode VIII, \uD37C\uBE14\uB9AD \uB3C4\uBA54\uC778)",performer:"\uC5F0\uC8FC\xB7\uC81C\uC791: \uCC9C\uB9C8\uC131\uB2F9 3D \uC790\uCCB4 \uC624\uB974\uAC04 \uD569\uC131 (WebAudio, 2026)",license:"\uB77C\uC774\uC120\uC2A4: CC0 1.0 (Public Domain)",bpm:58,pedal:55,melody:[[67,1],[71,1],[71,.5],[69,.5],[67,1],[69,1],[71,1],[72,.5],[71,.5],[69,1],[67,1.5],nn(1),[69,1],[71,.5],[72,.5],[74,1],[72,.5],[71,.5],[69,1],[71,.5],[69,.5],[67,1],[66,1],[67,2],nn(1),[71,1],[72,.5],[74,.5],[76,1],[74,.5],[72,.5],[71,1],[72,.5],[71,.5],[69,1],[71,1],[69,1],[67,2],nn(1.5),[72,1],[71,.5],[69,.5],[67,1],[69,.5],[71,.5],[72,1],[71,1],[69,1],[67,1.5],[67,2],nn(1.5)]},{id:"salve-regina",title:"Salve Regina",subtitle:"\uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \xB7 11\uC138\uAE30 (\uB2E8\uC21C \uC131\uAC00)",source:"\uC791\uACE1\xB7\uCD9C\uCC98: 11\uC138\uAE30 \uADF8\uB808\uACE0\uB9AC\uC624 \uC131\uAC00 \uC120\uC728 (Mode V, \uD37C\uBE14\uB9AD \uB3C4\uBA54\uC778)",performer:"\uC5F0\uC8FC\xB7\uC81C\uC791: \uCC9C\uB9C8\uC131\uB2F9 3D \uC790\uCCB4 \uC624\uB974\uAC04 \uD569\uC131 (WebAudio, 2026)",license:"\uB77C\uC774\uC120\uC2A4: CC0 1.0 (Public Domain)",bpm:50,pedal:48,melody:[[65,1],[69,1],[67,.5],[65,.5],[67,1],[69,1],[70,.5],[72,.5],[70,1],[69,1.5],[67,.5],[65,2],nn(1),[69,1],[70,.5],[72,.5],[74,1],[72,.5],[70,.5],[69,1],[70,.5],[69,.5],[67,1],[65,1],[67,1],[65,2],nn(1),[72,1],[70,.5],[69,.5],[67,1],[69,.5],[67,.5],[65,1],[64,.5],[62,.5],[64,1],[65,1.5],[65,2],nn(1.5),[65,1],[67,.5],[69,.5],[70,1],[69,.5],[67,.5],[65,1],[67,.5],[65,.5],[64,1],[62,1.5],[62,2],nn(1.5)]}],Hy=n=>440*Math.pow(2,(n-69)/12),va=class{constructor(e={}){this.ids=e,this.ctx=null,this.master=null,this.reverb=null,this.pedalGain=null,this.trackIndex=0,this.playing=!1,this.volume=.7,this.noteIdx=0,this.nextTime=0,this.timer=null,this.loopCount=0,this.minimized=!1,this._bind(),this._renderInfo()}_el(e){return document.getElementById(this.ids[e]||e)}_ensureCtx(){if(this.ctx)return this.ctx;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=this.playing?this.volume*.5:0;let i=Math.floor(t.sampleRate*2.2),s=t.createBuffer(2,i,t.sampleRate);for(let a=0;a<2;a++){let l=s.getChannelData(a);for(let c=0;c<i;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/i,2.6)*.5}let r=t.createConvolver();r.buffer=s;let o=t.createGain();return o.gain.value=.32,this.master.connect(t.destination),this.master.connect(r),r.connect(o),o.connect(t.destination),this.reverb=r,t}_bind(){let e=(t,i,s)=>{let r=this._el(t);r&&r.addEventListener(i,s)};e("play","click",()=>this.toggle()),e("prev","click",()=>this.step(-1)),e("next","click",()=>this.step(1)),e("min","click",()=>this.setMinimized(!this.minimized)),e("vol","input",t=>{this.volume=Math.max(0,Math.min(1,Number(t.target.value)/100)),this.master&&this.master.gain.setTargetAtTime(this.playing?this.volume*.5:0,this.ctx.currentTime,.05)})}setMinimized(e){this.minimized=!!e;let t=this._el("player");t&&t.classList.toggle("min",this.minimized)}_renderInfo(){let e=rr[this.trackIndex],t=(r,o)=>{let a=this._el(r);a&&(a.textContent=o)};t("title",e.title),t("subtitle",e.subtitle),t("source",e.source),t("performer",e.performer),t("license",e.license);let i=this._el("playIcon");i&&i.querySelector("use").setAttribute("href",this.playing?"#i-pause":"#i-play");let s=this._el("player");s&&s.classList.toggle("playing",this.playing)}toggle(){this.playing?this.pause():this.play()}play(){let e=this._ensureCtx();e&&(e.state==="suspended"&&e.resume().catch(()=>{}),this.playing||(this.playing=!0,this.nextTime=e.currentTime+.08),this.master.gain.setTargetAtTime(this.volume*.5,e.currentTime,.08),this.timer||(this.timer=setInterval(()=>this._schedule(),90)),this._schedule(),this._renderInfo())}pause(){this.playing=!1,this.ctx&&this.master&&this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this._renderInfo()}step(e){let t=this.playing||!this.ctx;this.trackIndex=(this.trackIndex+e+rr.length)%rr.length,this.noteIdx=0,this.loopCount=0,this.ctx&&(this.nextTime=this.ctx.currentTime+.1),this._renderInfo(),t&&this.ctx&&(this.playing=!0,this.master.gain.setTargetAtTime(this.volume*.5,this.ctx.currentTime,.05))}_note(e,t,i,s=.16){let r=this.ctx,o=Hy(e),a=r.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(s,t+.045),a.gain.setValueAtTime(s,t+Math.max(.06,i-.05)),a.gain.exponentialRampToValueAtTime(1e-4,t+i+.22),a.connect(this.master);let l=[[1,.5,"sine"],[2,.22,"sine"],[3,.1,"sine"],[4,.06,"sine"],[6,.03,"sine"],[.5,.16,"triangle"]],c=[];for(let[h,u]of l)for(let d of[0,4]){let f=r.createOscillator();f.type="sine",f.frequency.value=o*h,f.detune.value=d*h;let x=r.createGain();x.gain.value=u*(d?.5:1),f.connect(x),x.connect(a),f.start(t),f.stop(t+i+.3),c.push(f)}}_schedule(){if(!this.playing||!this.ctx)return;let e=this.ctx,t=rr[this.trackIndex],i=60/t.bpm,s=0;for(;this.nextTime<e.currentTime+.6&&s++<40;){this.noteIdx===0&&(this._note(t.pedal,this.nextTime,i*5,.1),this._note(t.pedal+7,this.nextTime,i*5,.05));let[r,o]=t.melody[this.noteIdx],a=o*i;r>0&&this._note(r,this.nextTime,a*.96,.15),this.nextTime+=a,this.noteIdx++,this.noteIdx>=t.melody.length&&(this.noteIdx=0,this.loopCount++,this.nextTime+=i*.5)}}};var Wi={profanity:"\uD568\uAED8 \uAE30\uB3C4\uD558\uB294 \uC790\uB9AC\uC608\uC694. \uB530\uB73B\uD558\uACE0 \uC815\uAC08\uD55C \uB9D0\uB85C \uB2E4\uC2DC \uC801\uC5B4 \uC8FC\uC138\uC694.",hate:"\uB204\uAD70\uAC00\uB97C \uBE44\uD558\uD558\uAC70\uB098 \uC0C1\uCC98 \uC904 \uC218 \uC788\uB294 \uD45C\uD604\uC740 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4\uC694. \uC11C\uB85C\uB97C \uC874\uC911\uD558\uB294 \uB9D0\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.",spam:"\uAD11\uACE0\xB7\uB3C4\uBC15\xB7\uC131\uC778\uBB3C\xB7\uD64D\uBCF4 \uAD00\uB828 \uD45C\uD604\uC740 \uC774 \uACF5\uAC04\uC5D0 \uB0A8\uAE38 \uC218 \uC5C6\uC5B4\uC694.",contact:"\uC804\uD654\uBC88\uD638\xB7\uC5F0\uB77D\uCC98\xB7\uC22B\uC790 \uB098\uC5F4\uC740 \uC774\uB984\uC774\uB098 \uC9C0\uD5A5\uC5D0 \uB0A8\uAE38 \uC218 \uC5C6\uC5B4\uC694.",link:"\uC678\uBD80 \uB9C1\uD06C\xB7\uC8FC\uC18C\uB294 \uC131\uB2F9 \uACF5\uAC04\uC5D0 \uB0A8\uAE38 \uC218 \uC5C6\uC5B4\uC694.",email:"\uC774\uBA54\uC77C \uC8FC\uC18C\uB294 \uB0A8\uAE38 \uC218 \uC5C6\uC5B4\uC694.",length:"\uB0B4\uC6A9\uC774 \uB108\uBB34 \uC9E7\uAC70\uB098 \uAE38\uC5B4\uC694. \uC54C\uB9DE\uAC8C \uB2E4\uC2DC \uC801\uC5B4 \uC8FC\uC138\uC694.",chars:"\uC774\uB984\uC740 \uD55C\uAE00\xB7\uC601\uBB38\uACFC \uACF5\uBC31, \uAC00\uC6B4\uB383\uC810(\xB7)\uB9CC 12\uC790 \uC774\uB0B4\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.",memoTip:"\uC9C0\uD5A5\uC5D0\uB294 \uD55C\uAE00\xB7\uC601\uBB38\xB7\uC22B\uC790\uC640 \uAE30\uBCF8 \uBB38\uC7A5\uBD80\uD638\uB9CC 60\uC790 \uC774\uB0B4\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.",empty:"\uC138\uB840\uBA85\uACFC \uC774\uB984\uC744 \uBAA8\uB450 \uC801\uC5B4 \uC8FC\uC138\uC694."},zy=["\uC2DC\uBC1C","\uC528\uBC1C","\uC2DC\uD314","\uC528\uD314","\uC528\uBE68","\uC2DC\uBE68","\uC26C\uBC1C","\uC26C\uBC8C","\uC2DC\uBC8C","\uC528\uBC8C","\uC528\uC774\uBC1C","\uC2DC\uC774\uBC1C","\uC528\uC774\uD314","\uC2DC\uC774\uD314","\uC528\uC774\uBE68","\uC528\uC774\uBC8C","\uC528\uBD80\uB784","\uC2DC\uBD80\uB784","\uBD80\uB784","\uC886","\uC883","\uC874\uB098","\uC886\uB098","\uCAC0\uB098","\uAC1C\uC0C8\uB07C","\uAC1C\uC0C9\uB07C","\uAC1C\uC0C8\uAE30","\uC0C8\uB07C","\uC345\uB144","\uC345\uB188","\uC5E0\uCC3D","\uC539\uCC3D","\uC539\uC0C8","\uC539\uB144","\uC539\uB188","\uC539\uB355","\uC539\uD0F1","\uB2C8\uC560\uBBF8","\uB2C8\uC5C4\uB9C8","\uB290\uAE08\uB9C8","\uB2C8\uBBF8\uC528","\uC560\uBBF8\uC57C","\uC560\uBE44\uC57C","\uD638\uB85C\uC0C8\uB07C","\uD638\uB85C\uC790\uC2DD","\uC9C0\uB784","\uC5FC\uBCD1","\uBCD1\uC2E0","\uB760\uBC99","\uBE59\uC2E0","\uBBF8\uCE5C\uB188","\uBBF8\uCE5C\uB144","\uBBF8\uCE5C\uC0C8\uB07C","\uAC1C\uAC1D\uAE30","\uAC1C\uB3FC\uC9C0","\uAC78\uB808\uB144","\uCC3D\uB140","\uAC08\uBCF4","\uB9E4\uCD98","\uD6C4\uC7A5","\uB4A4\uC9C8\uB798","\uB4A4\uC838\uB77C","\uC8FD\uC5B4\uB77C","\uAEBC\uC838\uB77C","\uB2E5\uCCD0","\u3145\u3142","\u3146\u3142","\u3142\u3145","\u3148\u3134","\u3148\u3139","\u3132\u3148","\u3141\u314A","\u3137\u314A","\u3147\u3141","\u3145\u314D","fuck","shit","bitch","asshole","bastard","cunt","pussy","whore","slut","dickhead","motherfuck","bullshit","porn"];var ky=["\uD55C\uB0A8\uCDA9","\uD55C\uB140\uCDA9","\uAE40\uCE58\uB140","\uAE40\uCE58\uB0A8","\uBA54\uAC08\uB9AC\uC548","\uBA54\uAC08\uB144","\uC6CC\uB9C8\uB4DC","\uD398\uBBF8\uB144","\uD398\uBBF8\uCDA9","\uB0A8\uC131\uD610\uC624","\uC5EC\uC131\uD610\uC624","\uD2C0\uB531\uCDA9","\uAE09\uC2DD\uCDA9","\uB9D8\uCDA9","\uAF30\uB300\uCDA9","\uB09C\uBBFC\uCDA9","\uC9F1\uAE68","\uC870\uC13C\uC9D5","\uAE5C\uB465\uC774","\uD751\uD615","\uB625\uB0A8\uC544","\uC7A5\uC560\uC778\uB188","\uC7A5\uC560\uC778\uB144","\uC815\uC2E0\uBCD1\uC790","\uBBF8\uCE5C\uC7A5\uC560","\uD64D\uC5B4\uB144","\uB77C\uB54C\uB144","faggot","nigger","nigga","tranny","chink","spic","kike","retard"],Gy=["\uB300\uCD9C","\uAE09\uC804","\uC77C\uC218","\uC6D4\uBCC0","\uD3F0\uD14C\uD06C","\uBD88\uBC95\uB300\uCD9C","\uC2E0\uC6A9\uB300\uCD9C","\uC18C\uC561\uB300\uCD9C","\uB300\uD658\uB300\uCD9C","\uD22C\uC790\uB9AC\uB529","\uC8FC\uC2DD\uB9AC\uB529","\uB9AC\uB529\uBC29","\uBE44\uD2B8\uCF54\uC778","\uC54C\uD2B8\uCF54\uC778","\uC120\uBB3C\uAC70\uB798","\uAE09\uB4F1\uC8FC","\uAE09\uB4F1\uC885\uBAA9","\uC218\uC775\uBCF4\uC7A5","\uC218\uC775\uB960","\uACE0\uC218\uC775","\uC6D0\uAE08\uBCF4\uC7A5","\uCE74\uC9C0\uB178","\uBC14\uCE74\uB77C","\uD1A0\uD1A0","\uC0AC\uB2E4\uB9AC","\uD30C\uC6CC\uBCFC","\uBC30\uD305","\uBCA0\uD305","\uBA39\uD280","\uB3C4\uBC15","\uD640\uB364","\uD3EC\uCEE4\uBC29","\uC2AC\uB86F\uBA38\uC2E0","\uBD88\uBC95\uB3C4\uBC15","\uD658\uC804","\uCD1D\uD310","\uBC30\uB2F9\uD310","\uC57C\uB3D9","\uC57C\uC0AC","\uC131\uC778\uBC29\uC1A1","\uC131\uC778\uC6F9","\uC131\uC778\uC0AC\uC774\uD2B8","\uC131\uC778\uC6A9\uD488","\uC870\uAC74\uB9CC\uB0A8","\uCD9C\uC7A5\uC548\uB9C8","\uCD9C\uC7A5\uB9C8\uC0AC\uC9C0","\uB8F8\uC2F8\uB871","\uC720\uD765\uC8FC\uC810","\uC624\uD53C\uAC78","\uC624\uD53C\uBC29","\uC548\uB9C8\uBC29","\uBAB0\uCE74","\uC57C\uD55C","\uC74C\uB780","\uD3EC\uB974\uB178","\uC139\uC2A4","\uD154\uB808\uADF8\uB7A8","\uD154\uB808\uBC29","\uCE74\uD1A1\uC8FC\uC138\uC694","\uCE74\uD1A1\uBB38\uC758","\uCE74\uCE74\uC624\uD1A1\uBB38\uC758","\uC640\uCE20\uC571","\uBD80\uC5C5","\uC7AC\uD0DD\uBD80\uC5C5","\uC7AC\uD0DD\uC54C\uBC14","\uBB34\uB8CC\uCCB4\uD5D8","\uD611\uCC2C\uBB38\uC758","\uAD11\uACE0\uBB38\uC758","\uD64D\uBCF4\uBB38\uC758","\uCD5C\uC800\uAC00","\uD560\uC778\uCF54\uB4DC","\uCD94\uCC9C\uCF54\uB4DC","\uB808\uD37C\uB7F4","\uCFE0\uD3F0\uCF54\uB4DC","\uBB34\uB8CC\uCFE0\uD3F0","\uC774\uBCA4\uD2B8\uB2F9\uCCA8","\uB2F9\uCCA8\uCD95\uD558","\uAD6C\uC778\uAD6C\uC9C1","\uC54C\uBC14\uBAA8\uC9D1","\uBD88\uBC95\uB9C8\uC57D","\uB9C8\uC57D\uD310\uB9E4"],Td=/(?:\+?82[-.\s]?)?(?:0[-.\s]?)?1[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/,Vy=/(?:0[2-6][1-5]?|\b0\d{2,3})[-.\s]\d{3,4}[-.\s]\d{4}\b/,Ad=/\d{6,}/,Wy=/[\w.+-]+\s*(?:@|\(앳\)|골뱅이|엣)\s*[\w-]+\s*(?:\.|\(점\)|점)\s*[a-z]{2,}/i,Xy=/(?:https?:\/\/|www\.|\b[a-z0-9-]+\.(?:com|net|org|kr|io|xyz|me|ly|gg|app|site|shop|top|club|link|tv|cc|co)\b|점컴|닷컴|bit\.ly|t\.me|open\.kakao)/i,ch={0:"o",1:"i",3:"e",4:"a",5:"s",7:"t","@":"a",$:"s"};function hh(n){let e=String(n||"").normalize("NFKC").toLowerCase();return e=e.replace(/[\s\p{P}\p{S}]/gu,""),e=e.replace(/[013457@$]/g,t=>ch[t]||t),e=e.replace(/(.)\1+/g,"$1"),e}function qy(n){return String(n||"").normalize("NFKC").toLowerCase().split(/[\s\p{P}\p{S}]+/u).filter(Boolean)}function Yy(n){return n.replace(/[013457@$]/g,t=>ch[t]||t).replace(/(.)\1+/g,"$1")}var Zy=zy.map(n=>[n,hh(n)]),$y=ky.map(n=>[n,hh(n)]),Ky=Gy.map(n=>[n,hh(n)]);function lh(n,e,t,i){for(let[s,r]of i)if(r&&(n.includes(r)||e.includes(r)||r.length<=3&&t.some(o=>Yy(o)===r)))return s;return null}function Rd(n,{kind:e="memo"}={}){let i=String(n||"").normalize("NFKC").toLowerCase(),s=qy(i),r=i.replace(/[\s\p{P}\p{S}]/gu,"").replace(/[013457@$]/g,h=>ch[h]||h),o=r.replace(/(.)\1+/g,"$1");if(Wy.test(i))return{code:"email",match:"email"};if(Td.test(i)||Vy.test(i)||Ad.test(i.replace(/[\s\p{P}]/g,"")))return{code:"contact",match:"phone"};if(Xy.test(i))return{code:"link",match:"url"};if(/@/.test(i)&&/\.[a-z]{2,}/.test(i))return{code:"email",match:"email"};if(/[a-z0-9-]+\.(?:com|net|org|kr|io|xyz|app|shop|site)/i.test(r))return{code:"link",match:"url"};let a=lh(r,o,s,$y);if(a)return{code:"hate",match:a};let l=lh(r,o,s,Zy);if(l)return{code:"profanity",match:l};let c=lh(r,o,s,Ky);return c?{code:"spam",match:c}:null}var Jy=/^[가-힣a-zA-Z\s·]+$/u,jy=/^[가-힣a-zA-Z0-9\s.,!?~\-()'"·…]*$/u;function wd(n,e="\uC774\uB984"){let t=String(n||"").replace(/\s+/g," ").trim();if(t.length===0)return{ok:!1,code:"empty",message:`${e}\uC744(\uB97C) \uC801\uC5B4 \uC8FC\uC138\uC694.`};if(/\d/.test(t))return Td.test(t)||Ad.test(t.replace(/[\s\p{P}]/g,""))?{ok:!1,code:"contact",message:Wi.contact}:{ok:!1,code:"chars",message:Wi.chars};let i=Rd(t,{kind:"name"});return i?{ok:!1,code:i.code,message:Wi[i.code]||Wi.chars,match:i.match}:t.length>12?{ok:!1,code:"length",message:`${e}\uC740(\uB294) 12\uC790 \uC774\uB0B4\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694.`}:Jy.test(t)?/[가-힣a-zA-Z]/.test(t)?{ok:!0,value:t}:{ok:!1,code:"chars",message:Wi.chars}:{ok:!1,code:"chars",message:Wi.chars}}function Cd(n){let e=String(n||"").replace(/\s+/g," ").trim();if(e.length===0)return{ok:!0,value:""};if(e.length>60)return{ok:!1,code:"length",message:"\uC9C0\uD5A5 \uBA54\uBAA8\uB294 60\uC790 \uC774\uB0B4\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."};let t=Rd(e,{kind:"memo"});return t?{ok:!1,code:t.code,message:Wi[t.code],match:t.match}:jy.test(e)?{ok:!0,value:e}:{ok:!1,code:"chars",message:Wi.memoTip}}function uh({baptism:n,name:e}){let t=wd(n,"\uC138\uB840\uBA85");if(!t.ok)return{ok:!1,field:"baptism",...t};let i=wd(e,"\uC774\uB984");return i.ok?{ok:!0,value:{baptism:t.value,name:i.value}}:{ok:!1,field:"name",...i}}function Xi(n){return n?[n.baptism,n.name].filter(Boolean).join(" ").slice(0,22):"\uC2E0\uC790"}var dh=class{async connect(e){}publishPose(e){}onPeers(e){this._peersCb=e}async disconnect(){}},Ma=class extends dh{constructor(){super(),this.mode="local"}async connect(){return this.connected=!0,!0}};var Q=n=>document.getElementById(n),yi={visitor:"cheonma3d.visitor.v2",guide:"cheonma3d.guide.v1",candles:"cheonma3d.candles.v1",sound:"cheonma3d.sound.v1"},Nd=()=>{let n=new Date;return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`},Qy=["\uC8FC\uC77C","\uC6D4\uC694\uC77C","\uD654\uC694\uC77C","\uC218\uC694\uC77C","\uBAA9\uC694\uC77C","\uAE08\uC694\uC77C","\uD1A0\uC694\uC77C"],Mt=(n,e,t)=>Math.max(e,Math.min(t,n));var fh=(n,e,t)=>{let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t},Ea=n=>new Promise(e=>setTimeout(e,n)),qn=Q("stage");window.__glLost=!1;qn.addEventListener("webglcontextlost",()=>{window.__glLost=!0});qn.addEventListener("webglcontextrestored",()=>{window.__glLost=!1});var Un=new Ir({canvas:qn,antialias:!1,powerPreference:"high-performance"});Un.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Un.setSize(window.innerWidth,window.innerHeight,!1);Un.outputColorSpace=jt;Un.toneMapping=Vc;Un.toneMappingExposure=1.08;Un.shadowMap.enabled=!0;Un.shadowMap.type=Gc;var un=new Lr,kt=new ln(52,window.innerWidth/window.innerHeight,.08,400),Yn=Ed();un.add(Yn.group);var ys=[];try{ys=JSON.parse(localStorage.getItem(yi.candles)||"[]")}catch{ys=[]}var Fd=[],_={mode:"exterior",visitor:null,busy:!1,kneeling:!1,sitting:!1,preSit:null,moving:!1,pos:{x:0,z:17.5,y:0},facing:Math.PI,facingTarget:null,dest:null,onArrive:null,walkBusy:!1,zone:null,sitCandidate:null,freeCam:null,tour:null,tourBlend:0,cam:{yaw:0,pitch:.2,dist:10.5,pYaw:0,pPitch:.2,pDist:10.5,target:new U(0,1.9,17.5)},joy:{x:0,y:0,active:!1},guide:{date:Nd(),mary:!1,jesus:!1,holy:!1,bow:!1,exit:!1},candles:Array.from({length:12},(n,e)=>ys[e]&&ys[e].lit?{lit:!0,memo:ys[e].memo||"",who:ys[e].who||"",ts:ys[e].ts||0}:{lit:!1,memo:"",who:"",ts:0}),sound:!0,started:!1,area:"\uB9C8\uB2F9"};try{let n=JSON.parse(localStorage.getItem(yi.guide)||"{}");n&&n.date===Nd()&&(_.guide={..._.guide,...n})}catch{}try{_.sound=localStorage.getItem(yi.sound)!=="0"}catch{}_.candles.forEach((n,e)=>{n.lit&&(Fd[e]=!0)});var Sn=bd({candleStates:Fd});un.add(Sn.group);Sn.group.visible=!1;var ht=new _a("./assets/bell.mp3");ht.setEnabled(_.sound);var qi=new va({player:"musicPlayer",play:"mpPlay",playIcon:"mpPlayIcon",prev:"mpPrev",next:"mpNext",min:"mpMin",vol:"mpVol",title:"mpTitle",subtitle:"mpSubtitle",source:"mpSource",performer:"mpPerformer",license:"mpLicense"}),cr=()=>_.mode==="exterior"?Yn:Sn,$e=null;function Zi(n){if(!n)return null;let e=n.gender==="male"?"male":"female",t=gi(e),i=gn[e],s=n.outfit,r=n.topColor,o=n.bottomColor,a=n.hairStyle,l=n.hairColor;if(!s){let c={classic:{outfit:t.outfit,top:"ivory"},rose:{outfit:i.outfits[1].id,top:"rose"},olive:{outfit:i.outfits[0].id,top:"olive"}},h=c[n.style]||c.classic;s=h.outfit,r=r||h.top}return{baptism:n.baptism,name:n.name,gender:e,outfit:i.outfits.find(c=>c.id===s)?s:t.outfit,topColor:gn.topColors.find(c=>c.id===r)?r:t.topColor,bottomColor:gn.bottomColors.find(c=>c.id===o)?o:t.bottomColor,hairStyle:i.hair.find(c=>c.id===a)?a:t.hairStyle,hairColor:gn.hairColors.find(c=>c.id===l)?l:t.hairColor,veil:e==="female"&&!!n.veil}}function Yr(){try{localStorage.setItem(yi.visitor,JSON.stringify(_.visitor))}catch{}}function Zr(){!$e||!_.visitor||($e.apply(_.visitor),Q("btnVeil").classList.toggle("veil-on",!!_.visitor.veil&&_.visitor.gender==="female"))}function e_(n){return $e||($e=new sr({name:Xi(n)}),un.add($e.root),$e.root.visible=!1),$e.apply(n),$e.setName(Xi(n)),Q("btnVeil").classList.toggle("veil-on",!!n.veil&&n.gender==="female"),$e}var hn=null;function Ta(){let n=Q("previewCanvas");if(!n||!n.clientWidth)return;let e=new Ir({canvas:n,antialias:!1,alpha:!0,powerPreference:"low-power"});e.setPixelRatio(1.5),e.setSize(n.clientWidth,n.clientHeight,!1),e.outputColorSpace=jt;let t=new Lr;t.add(new ki(16774374,9075306,1.5));let i=new ti(16773338,2.2);i.position.set(2,3,4),t.add(i);let s=new ti(12374271,.8);s.position.set(-3,2,-2),t.add(s);let r=new ln(28,n.clientWidth/n.clientHeight,.1,30);r.position.set(0,1.22,3.9),r.lookAt(0,1.02,0);let o=new sr({name:""});o.nameTag.visible=!1,t.add(o.root),hn={r:e,scene:t,cam:r,ch:o,t:0}}function t_(n){hn&&(Q("entrySheet").hidden||(hn.t+=n,hn.ch.root.rotation.y=Math.sin(hn.t*.7)*.55,hn.ch.update(n),hn.r.render(hn.scene,hn.cam)))}var Wr=.28;function n_(n,e,t){let i=cr();if(i.bounds&&(n<i.bounds.minX||n>i.bounds.maxX||e<i.bounds.minZ||e>i.bounds.maxZ))return!0;for(let s of i.colliders){let r=s.yMin===void 0?-99:s.yMin,o=s.yMax===void 0?99:s.yMax;if(!(t+.35<r||t+.15>o)){if(s.type==="box"){if(n>s.minX-Wr&&n<s.maxX+Wr&&e>s.minZ-Wr&&e<s.maxZ+Wr)return!0}else if(s.type==="circle"){let a=n-s.x,l=e-s.z,c=s.r+Wr;if(a*a+l*l<c*c)return!0}}}return!1}function hr(n,e,t=_.pos.y){let i=cr();return i.heightAt?i.heightAt(n,e,t):0}function xh(n,e,t){let i=hr(n,e,t);return Math.abs(i-t)>.75||n_(n,e,Math.max(i,t))?null:i}function Od(n,e){let t=cr();if(t.bounds&&(n=Mt(n,t.bounds.minX,t.bounds.maxX),e=Mt(e,t.bounds.minZ,t.bounds.maxZ)),xh(n,e,_.pos.y)!==null)return{x:n,z:e};for(let i=1;i<=16;i++){let s=i*.25;for(let r=0;r<16;r++){let o=r/16*Math.PI*2,a=n+Math.cos(o)*s,l=e+Math.sin(o)*s;if(!(t.bounds&&(a<t.bounds.minX||a>t.bounds.maxX||l<t.bounds.minZ||l>t.bounds.maxZ))&&xh(a,l,_.pos.y)!==null)return{x:a,z:l}}}return{x:_.pos.x,z:_.pos.z}}function Pd(n,e){let t=_.pos.y,i=(s,r)=>xh(s,r,t)===null?!1:(_.pos.x=s,_.pos.z=r,!0);return!!(i(_.pos.x+n,_.pos.z+e)||i(_.pos.x+n,_.pos.z)||i(_.pos.x,_.pos.z+e))}function i_(n,e,t=!1){let i=Math.atan2(n-_.pos.x,e-_.pos.z);_.facingTarget=i,t&&(_.facing=i)}function Ki(n,e,{face:t=null,snapFace:i=!1}={}){return new Promise(s=>{_.sitting&&vi();let r=Od(n,e),o=()=>{_.dest=null,_.onArrive=null,_.walkBusy=!1,t&&(_.facingTarget=Math.atan2(t.x-_.pos.x,t.z-_.pos.z),i&&(_.facing=_.facingTarget)),s()};if(Math.hypot(r.x-_.pos.x,r.z-_.pos.z)<.12){o();return}_.dest={x:r.x,z:r.z},_.onArrive=o,_.walkBusy=!0,_.facingTarget=null,Bd(r.x,r.z,hr(r.x,r.z))})}var s_=new yt({color:16773320,transparent:!0,opacity:.85,side:Ht,depthWrite:!1,toneMapped:!1}),xi=new N(new ei(.16,.24,28),s_);xi.rotation.x=-Math.PI/2;xi.visible=!1;un.add(xi);var wa=0;function Bd(n,e,t){xi.position.set(n,t+.05,e),xi.visible=!0,wa=.9}var Dn=new Set,Xn=new Map,_s=null,Xr=null,An=null,Hd=()=>_.mode==="exterior"?[2.8,13]:[2.2,9];function ar(n){let[e,t]=Hd();_.cam.pDist=Mt(n,e,t)}qn.addEventListener("pointerdown",n=>{if(qn.setPointerCapture&&qn.setPointerCapture(n.pointerId),Xn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Xn.size===1)An={x:n.clientX,y:n.clientY,t:performance.now(),moved:!1},_s={x:n.clientX,y:n.clientY};else if(Xn.size===2){let e=[...Xn.values()];Xr={d:Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)},An&&(An.moved=!0)}});qn.addEventListener("pointermove",n=>{if(Xn.has(n.pointerId)){if(Xn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Xn.size===2&&Xr){let e=[...Xn.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),i=Xr.d/Math.max(20,t);ar(_.cam.pDist*Mt(i,.85,1.18)),Xr.d=t;return}if(_s){let e=n.clientX-_s.x,t=n.clientY-_s.y;An&&Math.hypot(n.clientX-An.x,n.clientY-An.y)>7&&(An.moved=!0),An&&An.moved&&(_.cam.pYaw-=e*.0062,_.cam.pPitch=Mt(_.cam.pPitch+t*.0042,-.2,1.05),_s.x=n.clientX,_s.y=n.clientY)}}});function zd(n){Xn.delete(n.pointerId),Xn.size<2&&(Xr=null),Xn.size===0&&(_s=null,An&&!An.moved&&performance.now()-An.t<450&&r_(n.clientX,n.clientY),An=null)}qn.addEventListener("pointerup",zd);qn.addEventListener("pointercancel",zd);qn.addEventListener("wheel",n=>{n.preventDefault(),ar(_.cam.pDist+n.deltaY*.0024)},{passive:!1});var Id=new ua,ph=new fe;function r_(n,e){if(!_.started||_.busy||_.kneeling||_.sitting)return;let t=qn.getBoundingClientRect();ph.x=(n-t.left)/t.width*2-1,ph.y=-((e-t.top)/t.height)*2+1,Id.setFromCamera(ph,kt);let i=_.pos.y,s=new Hn(new U(0,1,0),-i),r=new U;if(!Id.ray.intersectPlane(s,r))return;let o=Od(r.x,r.z);Math.hypot(o.x-_.pos.x,o.z-_.pos.z)>.2&&(_.dest={x:o.x,z:o.z},_.facingTarget=null,Bd(o.x,o.z,hr(o.x,o.z)),ht.playChime("click"))}Q("btnZoomIn").addEventListener("click",()=>{ar(_.cam.pDist-1.3),ht.unlock()});Q("btnZoomOut").addEventListener("click",()=>{ar(_.cam.pDist+1.3),ht.unlock()});(function(){let e=Q("joyBase"),t=Q("joyKnob"),i=null,s=0,r=0,o=46,a=()=>{i=null,_.joy.x=0,_.joy.y=0,_.joy.active=!1,t.style.transform="translate(0px,0px)",e.classList.remove("active")};e.addEventListener("pointerdown",c=>{if(c.preventDefault(),i!==null)return;i=c.pointerId;try{e.setPointerCapture(i)}catch{}let h=e.getBoundingClientRect();s=h.left+h.width/2,r=h.top+h.height/2,o=h.width*.34,_.joy.active=!0,e.classList.add("active"),ht.unlock(),l(c)});let l=c=>{if(c.pointerId!==i)return;let h=c.clientX-s,u=c.clientY-r,d=Math.hypot(h,u);d>o&&(h=h/d*o,u=u/d*o),_.joy.x=h/o,_.joy.y=u/o,t.style.transform=`translate(${h.toFixed(1)}px, ${u.toFixed(1)}px)`};e.addEventListener("pointermove",l),e.addEventListener("pointerup",c=>{c.pointerId===i&&a()}),e.addEventListener("pointercancel",c=>{c.pointerId===i&&a()}),e.addEventListener("lostpointercapture",c=>{c.pointerId===i&&a()})})();Q("btnZoomIn").addEventListener("pointerdown",n=>n.stopPropagation());window.addEventListener("keydown",n=>{if(/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName))return;let e=n.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(e)&&(Dn.add(e),n.preventDefault()),e==="escape"&&$i(),(e==="+"||e==="=")&&ar(_.cam.pDist-1),e==="-"&&ar(_.cam.pDist+1)});window.addEventListener("keyup",n=>Dn.delete(n.key.toLowerCase()));window.addEventListener("blur",()=>Dn.clear());window.addEventListener("resize",()=>{if(Un.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Un.setSize(window.innerWidth,window.innerHeight,!1),kt.aspect=window.innerWidth/window.innerHeight,kt.updateProjectionMatrix(),hn){let n=Q("previewCanvas");hn.r.setSize(n.clientWidth,n.clientHeight,!1),hn.cam.aspect=n.clientWidth/n.clientHeight,hn.cam.updateProjectionMatrix()}});var vs=[];function yh(n,e,t,i=16769192){let s=new N(new ei(.45,.56,40),new yt({color:i,transparent:!0,opacity:.85,side:Ht,depthWrite:!1,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.set(n,e+.06,t),un.add(s),vs.push({mesh:s,life:0,dur:1.5,type:"ripple"})}function o_(n,e,t,i){let s=md(n);s.position.set(e,t,i),un.add(s),vs.push({mesh:s,life:0,dur:2.6,type:"bubble",baseY:t})}function a_(n){for(let e=vs.length-1;e>=0;e--){let t=vs[e];t.life+=n;let i=t.life/t.dur;if(i>=1){un.remove(t.mesh),t.mesh.material.map&&t.type==="bubble"&&t.mesh.material.map.dispose(),t.mesh.material.dispose(),t.mesh.geometry&&t.mesh.geometry.dispose(),vs.splice(e,1);continue}if(t.type==="ripple"){let s=1+i*4.2;t.mesh.scale.set(s,s,1),t.mesh.material.opacity=.85*(1-i)}else t.type==="bubble"&&(t.mesh.material.opacity=Math.min(1,i*5)*(1-Math.pow(i,4)),t.mesh.position.y=t.baseY+Math.sin(Math.min(1,i*1.4)*Math.PI*.5)*.35)}}function l_(){for(let n of vs)un.remove(n.mesh);vs.length=0}var ba=null;function qt(n,e=2600){let t=Q("toast");t.textContent=n,t.classList.add("show");let i=Q("hint");i&&!i.hidden?(i.style.visibility="hidden",clearTimeout(ba),ba=setTimeout(()=>{t.classList.remove("show"),i.style.visibility="visible"},e)):(clearTimeout(ba),ba=setTimeout(()=>t.classList.remove("show"),e))}var _h=null;function Ms(n,e=0){let t=Q("prayerCaption");t.innerHTML=n,t.hidden=!1,clearTimeout(_h),e>0&&(_h=setTimeout(()=>{t.hidden=!0},e))}function c_(){clearTimeout(_h),Q("prayerCaption").hidden=!0}var Ld=null;function ur(n,e=6e3){let t=Q("hint");t.textContent=n,t.hidden=!1,t.classList.remove("out"),clearTimeout(Ld),Ld=setTimeout(()=>{t.classList.add("out"),setTimeout(()=>{t.hidden=!0},700)},e)}var kd=["sheetMass","sheetOrder","sheetRosary","sheetCandle","sheetGuide","sheetExit","sheetHelp","sheetVeil"];function _i(n){for(let e of kd)Q(e).hidden=e!==n;Q("backdrop").hidden=!1}function $i(){Q("backdrop").hidden=!0;for(let n of kd)Q(n).hidden=!0}Q("backdrop").addEventListener("click",n=>{n.target===Q("backdrop")&&$i()});document.querySelectorAll("[data-close]").forEach(n=>n.addEventListener("click",$i));var Gd=[{key:"mary",title:"\uB9C8\uB2F9 \uC131\uBAA8\uC0C1\uAED8 \uC778\uC0AC",desc:"\uC8FC\uCC28\uC7A5 \uC67C\uCABD \uAC00\uC7A5\uC790\uB9AC \uBC14\uC704 \uB3D9\uAD74 \uC548 \uC131\uBAA8\uC0C1 \uC55E\uC5D0\uC11C \uBA48\uCDB0 \uACE0\uAC1C\uB97C \uC219\uC5EC \uBB35\uB840\uD569\uB2C8\uB2E4."},{key:"jesus",title:"\uC625\uC0C1 \uC608\uC218 \uC131\uC2EC\uC0C1\uAED8 \uC778\uC0AC",desc:"\uC131\uC804 \uC815\uBA74 \uC625\uC0C1 \uCD08\uB85D \uB09C\uAC04 \uC704 \uC608\uC218 \uC131\uC2EC\uC0C1\uC744 \uBC14\uB77C\uBCF4\uBA70 \uB9C8\uC74C\uC744 \uBAA8\uC544 \uC778\uC0AC\uD569\uB2C8\uB2E4."},{key:"holy",title:"\uC131\uC218 \uCC0D\uACE0 \uC131\uD638\uACBD",desc:"\uC131\uC804 \uC548 \uC131\uC218\uB300(\uD638\uBC15\uC0C9 \uBC1B\uCE68\xB7\uD770 \uB300\uC57C)\uC5D0\uC11C \uC131\uC218\uB97C \uCC0D\uACE0 \u201C\uC131\uBD80\uC640 \uC131\uC790\uC640 \uC131\uB839\uC758 \uC774\uB984\uC73C\uB85C. \uC544\uBA58.\u201D"},{key:"bow",title:"\uC81C\uB300\xB7\uAC10\uC2E4\uAED8 \uAE4A\uC740 \uC808",desc:"\uC911\uC559 \uD1B5\uB85C \uB05D \uC81C\uB300\uC640 \uAC10\uC2E4(\uBD89\uC740 \uC131\uCCB4\uB4F1)\uC744 \uD5A5\uD574 \uD5C8\uB9AC\uB97C \uAD7D\uD600 \uAE4A\uC740 \uC808\uC744 \uD569\uB2C8\uB2E4."},{key:"exit",title:"\uD1F4\uC7A5 \uC608\uC808",desc:"\uB098\uAC00\uAE30 \uC804 \uAC10\uC2E4\uC744 \uD5A5\uD574 \uC778\uC0AC\uD558\uACE0, \uC131\uC218\uB294 \uB4E4\uC5B4\uC62C \uB54C\uB9C8\uB2E4 \uCC0D\uB294\uB2E4\uB294 \uC810\uC744 \uAE30\uC5B5\uD569\uB2C8\uB2E4."}];function vh(){return Gd.filter(n=>_.guide[n.key]).length}function Vd(){try{localStorage.setItem(yi.guide,JSON.stringify(_.guide))}catch{}}function lr(){let n=vh();Q("guideCount").textContent=`${n}/5`,Q("guidePill").classList.toggle("done",n===5),Q("guideList").innerHTML=Gd.map((e,t)=>`
    <li class="${_.guide[e.key]?"done":""}">
      <span class="gi"><svg><use href="#i-check"/></svg></span>
      <span class="gt"><b>${t+1}. ${e.title} ${_.guide[e.key]?"<em>\uC644\uB8CC</em>":""}</b><span>${e.desc}</span></span>
    </li>`).join("")}function $r(){let n=vh();return n===5?"":` \xB7 \uC785\uC7A5 \uC608\uC808 ${n}/5`}function Kr(n){_.guide[n]||(_.guide[n]=!0,Vd(),lr(),vh()===5&&setTimeout(()=>qt("\uC624\uB298\uC758 \uC785\uC7A5 \uC608\uC808\uC744 \uBAA8\uB450 \uB9C8\uCCE4\uC5B4\uC694. \uD3C9\uC548\uD55C \uC2DC\uAC04 \uB418\uC138\uC694.",3200),1400))}async function h_(n){let e=Q("fade");e.classList.add("on"),await Ea(420),n(),await Ea(120),Un.render(un,kt),await Ea(280),e.classList.remove("on"),await Ea(300)}function Wd(n){_.mode=n,Yn.group.visible=n==="exterior",Sn.group.visible=n==="interior",n==="interior"?(un.background=new at("#141210"),un.fog=null):(un.background=null,un.fog=new jo(13359592,70,150)),kt.fov=n==="interior"?56:52,kt.updateProjectionMatrix(),l_(),_.freeCam=null,_.tour=null,_.tourBlend=0,_.dest=null,_.onArrive=null,_.zone=null,_.walkBusy=!1,_.facingTarget=null,_.kneeling=!1,_.sitting=!1,_.sitCandidate=null,Q("prayBar").hidden=!0;let[e,t]=Hd();_.cam.pDist=Mt(_.cam.pDist,e,t),Zn(),wt()}async function Mh(n,{x:e,z:t,facing:i=Math.PI,camYaw:s=0,dist:r=5.2,pitch:o=.22}){await h_(()=>{Wd(n),_.pos.x=e,_.pos.z=t,_.pos.y=hr(e,t,0),_.facing=i,_.facingTarget=i,_.cam.pYaw=s,_.cam.yaw=s,_.cam.pPitch=o,_.cam.pitch=o,_.cam.pDist=r,_.cam.dist=r,_.cam.target.set(e,_.pos.y+1.45,t),$e&&($e.root.position.set(e,_.pos.y,t),$e.root.rotation.y=i)})}var u_=[{id:"enter",label:"\uC131\uC804 \uB4E4\uC5B4\uAC00\uAE30",icon:"i-door",primary:!0},{id:"mary",label:"\uC131\uBAA8\uC0C1 \uC778\uC0AC",icon:"i-bow"},{id:"jesus",label:"\uC608\uC218\uC0C1 \uC778\uC0AC",icon:"i-bow"},{id:"bell",label:"\uC885 \uCE58\uAE30",icon:"i-bell"},{id:"mass",label:"\uBBF8\uC0AC\uC2DC\uAC04",icon:"i-clock"},{id:"order",label:"\uB9E4\uC77C\uBBF8\uC0AC",icon:"i-book"}],d_=[{id:"pray",label:"\uAE30\uB3C4\uD558\uAE30",icon:"i-pray"},{id:"rosary",label:"\uBB35\uC8FC\uAE30\uB3C4",icon:"i-rosary"},{id:"candle",label:"\uBD09\uD5CC\uCD08",icon:"i-candle"},{id:"exit",label:"\uB9C8\uB2F9\uC73C\uB85C",icon:"i-exit",primary:!0},{id:"greet",label:"\uC778\uC0AC",icon:"i-greet"},{id:"order",label:"\uB9E4\uC77C\uBBF8\uC0AC",icon:"i-book"}];function Zn(){let n=_.mode==="exterior"?u_:d_;Q("actionBar").innerHTML=n.map(e=>{let t=e.label,i=e.icon,s="act"+(e.primary?" primary":"");return e.id==="pray"&&_.kneeling&&(t="\uC77C\uC5B4\uB098\uAE30",s+=" on"),`<button type="button" class="${s}" data-act="${e.id}"><svg><use href="#${i}"/></svg><span>${t}</span></button>`}).join(""),Q("actionBar").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>m_(e.dataset.act)))}var f_={mary:"i-bow",jesus:"i-bow",door:"i-door",font:"i-water",bow:"i-altar",candle:"i-candle",exit:"i-exit",confess:"i-info"};function wt(){let n=Q("ctxBtn");if(_.busy||!_.started||_.kneeling){n.hidden=!0;return}if(_.sitting){n.hidden=!1,Q("ctxLabel").textContent="\uC77C\uC5B4\uC11C\uAE30",Q("ctxIcon").querySelector("use").setAttribute("href","#i-bow");return}if(_.sitCandidate){n.hidden=!1,Q("ctxLabel").textContent="\uC549\uAE30",Q("ctxIcon").querySelector("use").setAttribute("href","#i-pray");return}if(_.zone===null){n.hidden=!0;return}let t=cr().zones.find(i=>i.id===_.zone);if(!t){n.hidden=!0;return}n.hidden=!1,Q("ctxLabel").textContent=t.label,Q("ctxIcon").querySelector("use").setAttribute("href","#"+(f_[t.id]||"i-bow"))}Q("ctxBtn").addEventListener("click",()=>{if(_.sitting)return vi();if(_.sitCandidate)return jd();_.zone&&g_(_.zone)});Q("guidePill").addEventListener("click",()=>{lr(),_i("sheetGuide")});Q("btnSound").addEventListener("click",()=>{_.sound=ht.toggle();try{localStorage.setItem(yi.sound,_.sound?"1":"0")}catch{}!_.sound&&qi.playing&&qi.pause(),Pa(),_.sound&&(ht.unlock(),ht.playChime("click")),qt(_.sound?"\uC18C\uB9AC\uB97C \uCF30\uC5B4\uC694.":"\uC18C\uB9AC\uB97C \uAED0\uC5B4\uC694.",1400)});function Pa(){Q("soundIcon").querySelector("use").setAttribute("href",_.sound?"#i-sound-on":"#i-sound-off"),Q("btnSound").classList.toggle("off",!_.sound)}Q("btnProfile").addEventListener("click",()=>qd(!0));Q("btnVeil").addEventListener("click",()=>{if(!(!_.started||!_.visitor)){if(_.visitor.gender!=="female"){qt("\uBBF8\uC0AC\uD3EC\uB294 \uC5EC\uC131 \uCE90\uB9AD\uD130\uC5D0\uB9CC \uC0AC\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694.",1600);return}ht.unlock(),_.visitor.veil=!_.visitor.veil,Yr(),Zr(),ht.playChime("click"),qt(_.visitor.veil?"\uBBF8\uC0AC\uD3EC\uB97C \uC37C\uC5B4\uC694. \uC7A0\uC2DC \uB9C8\uC74C\uC744 \uAC00\uB2E4\uB4EC\uC5B4 \uBD10\uC694.":"\uBBF8\uC0AC\uD3EC\uB97C \uBC97\uC5C8\uC5B4\uC694.",1700)}});var Xd=!1,Pt=gi("female"),Aa=!1;function p_(){return Zi({baptism:Q("inBaptism").value||"\uC774\uB984",name:Q("inName").value||"\uC2E0\uC790",...Pt})}function Yi(){Aa&&(hn||Ta(),hn&&hn.ch.apply(p_()))}function Wn(){let n=gn[Pt.gender];document.querySelectorAll("#genderSeg button").forEach(e=>e.classList.toggle("on",e.dataset.gender===Pt.gender)),Q("outfitGrid").innerHTML=n.outfits.map(e=>`<button type="button" class="opt-btn ${Pt.outfit===e.id?"on":""}" data-outfit="${e.id}">${e.label}</button>`).join(""),Q("hairGrid").innerHTML=n.hair.map(e=>`<button type="button" class="opt-btn ${Pt.hairStyle===e.id?"on":""}" data-hair="${e.id}">${e.label}</button>`).join(""),Q("topSwatches").innerHTML=gn.topColors.map(e=>`<button type="button" class="sw ${Pt.topColor===e.id?"on":""}" data-top="${e.id}" title="${e.label}" aria-label="${e.label}" style="background:#${e.hex.toString(16).padStart(6,"0")}"></button>`).join(""),Q("bottomSwatches").innerHTML=gn.bottomColors.map(e=>`<button type="button" class="sw ${Pt.bottomColor===e.id?"on":""}" data-bottom="${e.id}" title="${e.label}" aria-label="${e.label}" style="background:#${e.hex.toString(16).padStart(6,"0")}"></button>`).join(""),Q("hairSwatches").innerHTML=gn.hairColors.map(e=>`<button type="button" class="sw ${Pt.hairColor===e.id?"on":""}" data-hairc="${e.id}" title="${e.label}" aria-label="${e.label}" style="background:#${e.hex.toString(16).padStart(6,"0")}"></button>`).join(""),Q("veilRow").hidden=Pt.gender!=="female",document.querySelectorAll("#veilSeg button").forEach(e=>e.classList.toggle("on",e.dataset.veil==="true"==!!Pt.veil)),Q("outfitGrid").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{Pt.outfit=e.dataset.outfit,Wn(),Yi()})),Q("hairGrid").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{Pt.hairStyle=e.dataset.hair,Wn(),Yi()})),Q("topSwatches").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{Pt.topColor=e.dataset.top,Wn(),Yi()})),Q("bottomSwatches").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{Pt.bottomColor=e.dataset.bottom,Wn(),Yi()})),Q("hairSwatches").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{Pt.hairColor=e.dataset.hairc,Wn(),Yi()})),Yi()}function qd(n=!1){Xd=n;let e=_.visitor;Q("inBaptism").value=e?e.baptism:"",Q("inName").value=e?e.name:"",Pt=e?Zi(e):gi("female"),Q("entryError").hidden=!0,Q("btnEntryCancel").hidden=!n,Q("btnEnter").textContent=n?"\uC800\uC7A5\uD558\uAE30":"\uB9C8\uB2F9\uC73C\uB85C \uB4E4\uC5B4\uAC00\uAE30",Q("entrySheet").hidden=!1,Aa?(hn||requestAnimationFrame(()=>{Ta(),Yi()}),Wn()):(Aa=!0,requestAnimationFrame(()=>{Ta(),Wn()})),n||setTimeout(()=>{try{Q("inBaptism").focus({preventScroll:!0})}catch{}},350)}function Ra(){Q("entrySheet").hidden=!0}document.querySelectorAll("#genderSeg button").forEach(n=>n.addEventListener("click",()=>{let e=n.dataset.gender;if(Pt.gender===e)return;let t=Pt.hairStyle,i=Pt.outfit;Pt={...gi(e),topColor:Pt.topColor,bottomColor:Pt.bottomColor,hairColor:Pt.hairColor,veil:!1},Wn()}));document.querySelectorAll("#veilSeg button").forEach(n=>n.addEventListener("click",()=>{Pt.gender==="female"&&(Pt.veil=n.dataset.veil==="true",Wn())}));Q("btnEntryCancel").addEventListener("click",()=>Ra());[Q("inBaptism"),Q("inName")].forEach(n=>n.addEventListener("input",()=>{Q("entryError").hidden=!0,Yi()}));Q("btnEnter").addEventListener("click",()=>{ht.unlock();let n=uh({baptism:Q("inBaptism").value,name:Q("inName").value}),e=Q("entryError");if(!n.ok){e.textContent=n.message,e.hidden=!1,(n.field==="baptism"?Q("inBaptism"):Q("inName")).focus();let i=Q("entrySheet").querySelector(".entry-card");i&&i.scrollTo&&i.scrollTo({top:0,behavior:"smooth"});return}e.hidden=!0;let t=Zi({baptism:n.value.baptism,name:n.value.name,...Pt});if(Xd){_.visitor=t,Yr(),Zr(),$e&&$e.setName(Xi(t)),Q("btnProfile").textContent=t.baptism.slice(0,1),Ra(),qt("\uC774\uB984\uACFC \uC2A4\uD0C0\uC77C\uC744 \uC800\uC7A5\uD588\uC5B4\uC694.",1800),ht.playChime("click");return}try{localStorage.setItem(yi.visitor,JSON.stringify(t))}catch{}Ra(),Eh(t)});[Q("inBaptism"),Q("inName")].forEach(n=>n.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),Q("btnEnter").click())}));var Ca=null;function Eh(n){_.visitor=n,_.started=!0,e_(n),$e.root.visible=!0,Q("btnProfile").textContent=n.baptism.slice(0,1),Q("topbar").hidden=!1,Q("placeBadge").hidden=!1,Q("actionBar").hidden=!1,Wd("exterior"),_.pos.x=.4,_.pos.z=17.2,_.pos.y=0,_.facing=Math.PI,_.facingTarget=null,_.cam.pYaw=0,_.cam.yaw=0,_.cam.pPitch=.2,_.cam.pitch=.2,_.cam.pDist=10.5,_.cam.dist=10.5,_.cam.target.set(.4,1.9,17.2),$e.root.position.set(.4,0,17.2),$e.root.rotation.y=Math.PI,lr(),Pa(),ht.unlock(),ht.playChime("chime"),Zn(),wt(),ur("\uC67C\uCABD \uC870\uC774\uC2A4\uD2F1(\uB610\uB294 WASD)\uC73C\uB85C \uAC78\uC5B4\uAC00\uC694 \xB7 \uB4DC\uB798\uADF8\uB85C \uC2DC\uC810 \uD68C\uC804 \xB7 \uD540\uCE58/\xB1 \uBC84\uD2BC\uC73C\uB85C \uD655\uB300\xB7\uCD95\uC18C",7e3),setTimeout(()=>{_.started&&_.mode==="exterior"&&!_.busy&&qt("\uB9C8\uB2F9 \uC67C\uCABD \uC131\uBAA8\uC0C1\uACFC \uC625\uC0C1 \uC608\uC218 \uC131\uC2EC\uC0C1\uAED8 \uC778\uC0AC\uD574 \uBCF4\uC138\uC694.",3600)},900),Ca=new Ma,Ca.connect(n)}function m_(n){switch(ht.unlock(),n){case"mary":return bh();case"jesus":return Sh();case"bell":return Qd();case"mass":return nf();case"order":return sf();case"enter":return Th();case"pray":return Jr();case"rosary":return rf();case"candle":return Ah();case"greet":return ef();case"exit":return Rh()}}function g_(n){if(ht.unlock(),n==="mary")return bh();if(n==="jesus")return Sh();if(n==="door")return Th();if(n==="font")return $d();if(n==="bow")return Kd();if(n==="candle")return Ah();if(n==="exit")return Rh();n==="confess"&&(Ms("\uACE0\uD574\uC18C\uC608\uC694.<small>\uACE0\uD574\uC131\uC0AC\uB294 \uD3C9\uC77C \uBBF8\uC0AC 10\uBD84 \uC804, \uC8FC\uC77C \uBBF8\uC0AC 20\uBD84 \uC804\uC5D0 \uB4DC\uB9B4 \uC218 \uC788\uC5B4\uC694.</small>",5200),ht.playChime("click"))}async function bh(){if(!(_.busy||_.mode!=="exterior")){_.busy=!0,wt();try{_.kneeling&&(_.kneeling=!1,$e.setKneel(!1),Zn());let n=Yn.zones.find(t=>t.id==="mary"),e=Yn.lookPoints.mary;await Ki(n.x,n.z,{face:e,snapFace:!0}),_.cam.pYaw=Math.atan2(n.x-e.x,n.z-e.z)+Math.PI,Ms("\uC131\uBAA8\uB2D8\uAED8 \uACE0\uAC1C \uC219\uC5EC \uC778\uC0AC\uB4DC\uB838\uC5B4\uC694.<small>\uC131\uBAA8\uB2D8, \uC800\uD76C\uB97C \uC704\uD574 \uBE4C\uC5B4 \uC8FC\uC18C\uC11C.</small>",5200),await $e.play("nod"),ht.playChime("bow"),Kr("mary"),qt("\uC131\uBAA8\uB2D8\uAED8 \uBB35\uB840\uB85C \uC778\uC0AC\uB4DC\uB838\uC5B4\uC694"+$r(),2800)}finally{_.busy=!1,wt()}}}async function Sh(){if(!(_.busy||_.mode!=="exterior")){_.busy=!0,wt();try{_.kneeling&&(_.kneeling=!1,$e.setKneel(!1),Zn());let n=Yn.zones.find(e=>e.id==="jesus");await Ki(n.x,n.z,{face:Yn.lookPoints.jesus,snapFace:!0}),_.tour={px:2.6,py:1.6,pz:12.6,tx:0,ty:8,tz:-1.15},Ms("\uC608\uC218 \uC131\uC2EC\uC0C1\uAED8 \uB9C8\uC74C\uC744 \uBAA8\uC544 \uC778\uC0AC\uB4DC\uB838\uC5B4\uC694.<small>\uC608\uC218 \uC131\uC2EC, \uC800\uD76C\uB97C \uBD88\uC30D\uD788 \uC5EC\uAE30\uC18C\uC11C.</small>",7e3),await $e.play("bow"),ht.playChime("bow"),_.tour=null,Kr("jesus"),qt("\uC625\uC0C1 \uC608\uC218 \uC131\uC2EC\uC0C1\uAED8 \uAE4A\uC740 \uC808\uB85C \uC778\uC0AC\uB4DC\uB838\uC5B4\uC694"+$r(),2800)}finally{_.busy=!1,wt()}}}async function wh(){await Mh("interior",{x:3.1,z:9.55,facing:Math.PI,camYaw:0,dist:4.4,pitch:.28}),_.area="\uC131\uC804 \uC785\uAD6C \uB79C\uB529",Q("placeLabel").textContent=_.area,ur("\uACC4\uB2E8\uC744 \uB0B4\uB824\uAC00 \uB85C\uBE44\uB85C, \uB9DE\uC740\uD3B8 \uC624\uD06C \uBB38\uC73C\uB85C \uC131\uC804\uC5D0 \uB4E4\uC5B4\uAC00\uC694",6500),ht.playChime("step"),wt()}async function Th(){if(!(_.busy||_.mode!=="exterior")){_.busy=!0,wt();try{await Ki(4.6,1.45,{face:{x:4.6,z:0},snapFace:!0})}finally{_.busy=!1}if(_.visitor&&_.visitor.gender==="female"){Q("sheetVeil").querySelector(".sheet-lead").textContent=_.visitor.veil?"\uC131\uC804 \uBB38 \uC55E\uC774\uC5D0\uC694. \uC9C0\uAE08\uCC98\uB7FC \uBBF8\uC0AC\uD3EC\uB97C \uC4F0\uACE0 \uB4E4\uC5B4\uAC08\uAE4C\uC694?":"\uC131\uC804 \uBB38 \uC55E\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uBBF8\uC0AC\uD3EC\uB97C \uC4F0\uACE0 \uB4E4\uC5B4\uAC08\uAE4C\uC694?",_i("sheetVeil"),wt();return}await wh()}}async function Yd(n){_.visitor&&(_.visitor.veil=!!n,Yr(),Zr(),ht.unlock(),ht.playChime("click"),$i(),n&&qt("\uBBF8\uC0AC\uD3EC\uB97C \uC4F0\uACE0 \uC131\uC804\uC5D0 \uB4E4\uC5B4\uAC11\uB2C8\uB2E4.",1800),await wh())}Q("btnVeilYes").addEventListener("click",()=>Yd(!0));Q("btnVeilNo").addEventListener("click",()=>Yd(!1));function Zd(){return _.mode==="interior"&&_.pos.y<1&&_.pos.y>-.5&&_.pos.z<.4}async function $d(){if(!(_.busy||_.mode!=="interior")){_.sitting&&vi(),_.busy=!0,wt();try{_.kneeling&&(_.kneeling=!1,$e.setKneel(!1),Zn()),await Ki(1.55,-1.3,{face:{x:1.95,z:-.3},snapFace:!0}),Ms("\uC131\uC218\uB85C \uC774\uB9C8\uC5D0 \uC2ED\uC790\uAC00\uB97C \uADF8\uC5C8\uC5B4\uC694.<small>\uC131\uBD80\uC640 \uC131\uC790\uC640 \uC131\uB839\uC758 \uC774\uB984\uC73C\uB85C. \uC544\uBA58.</small>",0),await $e.play("dip"),ht.playChime("step"),await $e.play("signCross"),ht.playChime("chime"),c_(),Kr("holy"),qt("\uC131\uC218\uB85C \uBAB8\uACFC \uB9C8\uC74C\uC744 \uC53B\uACE0 \uC131\uD638\uACBD\uC744 \uBC14\uCCE4\uC5B4\uC694"+$r(),2900),_.guide.bow||ur("\uC911\uC559 \uD1B5\uB85C\uB97C \uB530\uB77C \uC81C\uB300 \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00 \uC808\uD574 \uBCF4\uC138\uC694",6e3)}finally{_.busy=!1,wt()}}}async function Kd(){if(!(_.busy||_.mode!=="interior")){_.sitting&&vi(),_.busy=!0,wt();try{_.kneeling&&(_.kneeling=!1,$e.setKneel(!1),Zn()),await Ki(0,-16.55,{face:{x:0,z:-21},snapFace:!0}),Ms("\uC81C\uB300\uC640 \uAC10\uC2E4\uC5D0 \uACC4\uC2E0 \uC8FC\uB2D8\uAED8 \uAE4A\uC740 \uC808\uB85C \uC778\uC0AC\uB4DC\uB838\uC5B4\uC694.<small>\uCC2C\uBBF8\uBC1B\uC73C\uC18C\uC11C, \uC8FC\uB2D8. \uC544\uBA58.</small>",7e3),await $e.play("bow"),ht.playChime("bow"),Kr("bow"),qt("\uC81C\uB300\xB7\uAC10\uC2E4\uAED8 \uAE4A\uC740 \uC808\uB85C \uC778\uC0AC\uB4DC\uB838\uC5B4\uC694"+$r(),2800)}finally{_.busy=!1,wt()}}}async function Jr(){if(!_.busy){if(_.sitting&&vi(),_.kneeling){_.kneeling=!1,$e.setKneel(!1),Q("prayBar").hidden=!0,_.cam.pDist=Mt(_.cam.pDist,2.2,9),Zn(),wt(),qt("\uAE30\uB3C4\uB97C \uB9C8\uCE58\uACE0 \uC77C\uC5B4\uC130\uC5B4\uC694.",1800);return}if(!Zd()){qt(_.mode==="interior"?"\uC131\uC804 \uC548 \uC7A5\uC758\uC790 \uC606 \uC911\uC559 \uD1B5\uB85C\uC5D0\uC11C \uBB34\uB98E \uAFC7\uACE0 \uAE30\uB3C4\uD560 \uC218 \uC788\uC5B4\uC694.":"\uC131\uC804 \uC548\uC5D0\uC11C \uAE30\uB3C4\uD560 \uC218 \uC788\uC5B4\uC694.",2400);return}_.busy=!0,wt();try{let n=Sn.kneelSpots,e=n[0],t=1/0;for(let i of n){let s=Math.hypot(i.x-_.pos.x,i.z-_.pos.z);s<t&&(t=s,e=i)}await Ki(e.x,e.z,{face:{x:e.x,z:-10},snapFace:!0}),_.kneeling=!0,$e.setKneel(!0),_.cam.pDist=4.6,_.cam.pPitch=.22,Q("prayBar").hidden=!1,ht.playChime("bow"),Zn(),wt(),_.guide.bow||ur("\uAE30\uB3C4\uB97C \uB9C8\uCE58\uBA74 \u201C\uC77C\uC5B4\uB098\uAE30\u201D\uB97C \uB20C\uB7EC\uC694",4e3)}finally{_.busy=!1,wt()}}}Q("btnStandUp").addEventListener("click",()=>Jr());function Jd(){if(_.mode!=="interior"||_.sitting)return null;let n=_.pos.y;if(n>1||n<-.5)return null;let e=_.pos.z,t=_.pos.x,i=Sn.pewInfo;if(e>i.rows[0]+.75||e<i.rows[i.rows.length-1]-.85||Math.abs(t)<.95||Math.abs(t)>2.75)return null;let s=0,r=1e9;for(let a=0;a<i.rows.length;a++){let l=Math.abs(i.rows[a]-e);l<r&&(r=l,s=a)}if(r>.95)return null;let o=t>=0?1:-1;return{row:s,side:o,x:o*1.8,z:i.rows[s]-.05}}function jd(){let n=Jd();n&&(_.kneeling&&(_.kneeling=!1,$e.setKneel(!1),Q("prayBar").hidden=!0,Zn()),_.preSit={x:n.side*1.05,z:_.pos.z},_.sitting=!0,_.sitSpot=n,_.dest=null,_.onArrive=null,_.walkBusy=!1,_.pos.x=n.x,_.pos.z=n.z,_.pos.y=0,_.facing=Math.PI,_.facingTarget=Math.PI,$e.setSit(!0),ht.playChime("click"),wt(),qt("\uC7A5\uC758\uC790\uC5D0 \uC549\uC558\uC5B4\uC694.",1400),_.guide.bow||ur("\uC81C\uB300\uB97C \uBC14\uB77C\uBCF4\uBA70 \uC7A0\uC2DC \uB9C8\uC74C\uC744 \uAC00\uB2E4\uB4EC\uC5B4 \uBCF4\uC138\uC694",3500))}function vi(){if(!_.sitting)return;_.sitting=!1,$e.setSit(!1);let n=_.preSit||{x:(_.pos.x>=0?1:-1)*1.05,z:_.pos.z};_.pos.x=n.x,_.pos.z=n.z,_.preSit=null,wt(),ht.playChime("click")}async function Ah(){if(!_.busy){if(_.mode!=="interior"||!Zd()){qt("\uBD09\uD5CC\uCD08\uB294 \uC131\uC804 \uC548 \uC81C\uB300 \uC67C\uCABD\uC5D0 \uC788\uC5B4\uC694.",2200);return}if(_.sitting&&vi(),_.kneeling&&await Jr(),!_.busy){_.busy=!0,wt();try{await Ki(-4.85,-16.7,{face:{x:-5.6,z:-18.2},snapFace:!0})}finally{_.busy=!1,wt()}of()}}}function Qd(){_.mode==="exterior"&&(ht.unlock(),ht.enabled?(ht.playBell(),qt("\uCC9C\uB9C8\uC131\uB2F9\uC758 \uC885\uC774 \uC6B8\uB9BD\uB2C8\uB2E4.",2600)):qt("\uC18C\uB9AC\uAC00 \uAEBC\uC838 \uC788\uC5B4\uC694. \uC624\uB978\uCABD \uC704 \uC18C\uB9AC \uBC84\uD2BC\uC744 \uCF1C\uBA74 \uC885\uC18C\uB9AC\uAC00 \uB4E4\uB824\uC694.",2600),Yn.ringBell())}async function ef(){if(!_.busy&&(_.sitting&&vi(),_.kneeling&&await Jr(),!_.busy)){_.busy=!0,wt();try{let n=_.pos.y;yh(_.pos.x,n,_.pos.z),setTimeout(()=>yh(_.pos.x,n,_.pos.z,16773840),220),o_("\uD3C9\uD654\uB97C \uBE55\uB2C8\uB2E4",_.pos.x,n+2.3,_.pos.z),ht.playChime("chime"),await $e.play("greet")}finally{_.busy=!1,wt()}}}async function Rh(){if(!(_.busy||_.mode!=="interior")){_.busy=!0,wt();try{_.kneeling&&(_.kneeling=!1,$e.setKneel(!1),Q("prayBar").hidden=!0,Zn()),_.sitting&&vi(),await Ki(3.1,9.6,{face:{x:3.1,z:-10},snapFace:!0})}finally{_.busy=!1,wt()}_i("sheetExit")}}async function tf(n){if($i(),!_.busy){if(n){_.busy=!0,wt();try{i_(3.1,-10,!0),Ms("\uAC10\uC2E4\uC5D0 \uACC4\uC2E0 \uC8FC\uB2D8\uAED8 \uC778\uC0AC\uB4DC\uB9AC\uACE0 \uB098\uAC11\uB2C8\uB2E4.<small>\uD3C9\uC548\uD788 \uAC00\uC2ED\uC2DC\uC624. \uC544\uBA58.</small>",2600),await $e.play("bow"),ht.playChime("bow"),Kr("exit")}finally{_.busy=!1}}await Mh("exterior",{x:4.6,z:2.3,facing:0,camYaw:Math.PI,dist:9.5,pitch:.2}),ur("\uB9C8\uB2F9\uC785\uB2C8\uB2E4. \uC790\uC720\uB86D\uAC8C \uAC70\uB2D0\uC5B4 \uBCF4\uC138\uC694",4500),ht.playChime("step"),qt(n?"\uAC10\uC2E4\uAED8 \uC778\uC0AC\uB4DC\uB9AC\uACE0 \uB9C8\uB2F9\uC73C\uB85C \uB098\uC654\uC5B4\uC694"+$r():"\uB9C8\uB2F9\uC73C\uB85C \uB098\uC654\uC5B4\uC694",2600),wt()}}Q("btnExitBow").addEventListener("click",()=>tf(!0));Q("btnExitNow").addEventListener("click",()=>tf(!1));var x_={0:[["09:00","\uC8FC\uC77C \uC624\uC804\uBBF8\uC0AC"],["11:00","\uC8FC\uC77C \uAD50\uC911\uBBF8\uC0AC"],["14:00","\uD544\uB9AC\uD540 \uACF5\uB3D9\uCCB4 \uBBF8\uC0AC (Tagalog & English)"]],1:[["10:00","\uD3C9\uC77C\uBBF8\uC0AC"]],2:[["19:00","\uD3C9\uC77C\uBBF8\uC0AC"]],3:[["10:00","\uD3C9\uC77C\uBBF8\uC0AC"]],4:[["10:00","\uD3C9\uC77C\uBBF8\uC0AC"]],5:[["10:00","\uD3C9\uC77C\uBBF8\uC0AC"]],6:[["16:00","\uAC00\uC815\uBBF8\uC0AC (\uBC29\uD559 \uC911 \uC5C6\uC74C)"],["19:00","\uC8FC\uC77C \uC800\uB141\uBBF8\uC0AC"]]};function nf(){let n=new Date().getDay(),e=t=>`<div class="info-row ${t===n?"today":""}"><span class="info-k">${Qy[t]}${t===n?" \xB7 \uC624\uB298":""}</span><span class="info-v">${x_[t].map(([i,s])=>`<span class="row"><b>${i}</b><span>${s}</span></span>`).join("")}</span></div>`;Q("massBody").innerHTML=`
    <p class="sheet-lead">\uCC9C\uC8FC\uAD50 \uC758\uC815\uBD80\uAD50\uAD6C \uCC9C\uB9C8\uC131\uB2F9 \xB7 \uACBD\uAE30\uB3C4 \uB0A8\uC591\uC8FC\uC2DC \uD654\uB3C4\uC74D \uBA39\uAC13\uB85C 38\uBC88\uAE38 7</p>
    ${[0,1,2,3,4,5,6].map(e).join("")}
    <div class="info-row"><span class="info-k">\uC131\uC0AC</span><span class="info-v">
      <span class="row"><b>\uC720\uC544\uC138\uB840</b><span>\uB9E4\uC8FC \uD1A0\uC694\uC77C 18:00</span></span>
      <span class="row"><b>\uC131\uBAA8\uC2E0\uC2EC</b><span>\uB9E4\uC6D4 \uCCAB\uC9F8 \uC8FC \uD1A0\uC694\uC77C 10:00</span></span>
      <span class="row"><b>\uBCD1\uC790\uC601\uC131\uCCB4</b><span>\uB9E4\uC6D4 \uCCAB\uC9F8 \uC8FC \uBAA9\uC694\uC77C \uC624\uC804 \xB7 \uAE08\uC694\uC77C \uC624\uD6C4</span></span>
    </span></div>
    <div class="note-card"><svg><use href="#i-info"/></svg><p>\uBBF8\uC0AC\xB7\uC131\uC0AC \uC2DC\uAC04\uC740 \uBCC0\uB3D9\uB420 \uC218 \uC788\uC5B4\uC694. \uBC29\uBB38 \uC804 \uCC9C\uB9C8\uC131\uB2F9 \uACF5\uC2DD \uD648\uD398\uC774\uC9C0\uC5D0\uC11C \uAF2D \uD655\uC778\uD574 \uC8FC\uC138\uC694.</p></div>
    <a class="btn ghost" href="http://sd.uca.or.kr/cm35/" target="_blank" rel="noopener noreferrer"><svg><use href="#i-link"/></svg>\uCC9C\uB9C8\uC131\uB2F9 \uACF5\uC2DD \uD648\uD398\uC774\uC9C0</a>
    <p class="fine">\uC131\uC804\uC5D0\uC11C\uB294 \uD734\uB300\uD3F0\uC744 \uAEBC \uB450\uACE0 \uC815\uC219\uD558\uAC8C, \uC74C\uC2DD\uBB3C\uC740 \uBC18\uC785\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.</p>`,_i("sheetMass")}function sf(){let n=new Intl.DateTimeFormat("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"long"}).format(new Date);Q("orderDate").textContent=`${n} \xB7 \uC624\uB298\uC758 \uC804\uB840 \uC21C\uC11C`,_i("sheetOrder")}var mh={joy:{name:"\uD658\uD76C",items:["\uC131\uBAA8 \uC601\uBCF4","\uC131\uBAA8 \uC5D8\uB9AC\uC0AC\uBCB3 \uBC29\uBB38","\uC608\uC218\uB2D8 \uD0C4\uC0DD","\uC608\uC218\uB2D8 \uBD09\uD5CC","\uC608\uC218\uB2D8\uC744 \uC131\uC804\uC5D0\uC11C \uCC3E\uC74C"]},light:{name:"\uBE5B",items:["\uC608\uC218\uB2D8\uC758 \uC138\uB840","\uAC00\uB098 \uD63C\uC778 \uC794\uCE58","\uD558\uB290\uB2D8 \uB098\uB77C \uC120\uD3EC","\uC601\uAD11\uC2A4\uB7EC\uC6B4 \uBCC0\uBAA8","\uC131\uCCB4\uC131\uC0AC \uC81C\uC815"]},sorrow:{name:"\uACE0\uD1B5",items:["\uAC9F\uC138\uB9C8\uB2C8 \uCCB4\uD3EC","\uCC44\uCC0D\uC9C8","\uAC00\uC2DC\uAD00","\uC2ED\uC790\uAC00\uB97C \uC9D0","\uC2ED\uC790\uAC00\uD615\uACFC \uC8FD\uC74C"]},glory:{name:"\uC601\uAD11",items:["\uBD80\uD65C","\uC2B9\uCC9C","\uC131\uB839 \uAC15\uB9BC","\uC131\uBAA8 \uC2B9\uCC9C","\uC131\uBAA8 \uB300\uAD00"]}},y_=["glory","joy","sorrow","glory","light","sorrow","joy"],mt={set:y_[new Date().getDay()],mIdx:0,bead:0},Dd=["\uCCAB\uC9F8","\uB458\uC9F8","\uC14B\uC9F8","\uB137\uC9F8","\uB2E4\uC12F\uC9F8"];function or(){Q("rosaryTabs").innerHTML=Object.keys(mh).map(e=>`<button type="button" class="${mt.set===e?"on":""}" data-set="${e}">${mh[e].name}\uC758 \uC2E0\uBE44</button>`).join(""),Q("rosaryTabs").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{mt.set=e.dataset.set,mt.mIdx=0,mt.bead=0,ht.playChime("click"),or()}));let n=mh[mt.set];Q("mysteryList").innerHTML=n.items.map((e,t)=>`<button type="button" class="${mt.mIdx===t?"on":""}" data-mi="${t}"><i>${t+1}\uC9F8</i>${e}</button>`).join(""),Q("mysteryList").querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>{mt.mIdx=+e.dataset.mi,mt.bead=0,ht.playChime("click"),or()})),Q("rosaryCount").textContent=mt.bead>=10?`${Dd[mt.mIdx]} \uC2E0\uBE44 \xB7 ${n.items[mt.mIdx]} \u2014 \uC601\uAD11\uC1A1`:`${Dd[mt.mIdx]} \uC2E0\uBE44 \xB7 ${n.items[mt.mIdx]} \xB7 ${mt.bead} / 10\uC54C`,Q("rosaryBeads").innerHTML=Array.from({length:10},(e,t)=>`<button type="button" class="bead ${t<mt.bead?"done":""} ${t===mt.bead?"now":""}" data-bi="${t}" aria-label="${t+1}\uBC88\uC9F8 \uC54C"></button>`).join(""),Q("rosaryBeads").querySelectorAll(".bead").forEach(e=>e.addEventListener("click",()=>{let t=+e.dataset.bi;if(t<mt.bead)mt.bead=t;else if(t===mt.bead)mt.bead=Math.min(10,mt.bead+1);else return;ht.playChime("click"),or()})),Q("btnBead").textContent=mt.bead>=10?mt.mIdx<4?"\uB2E4\uC74C \uC2E0\uBE44\uB85C":"\uCCAB \uC2E0\uBE44\uB85C":"\uC54C \uB118\uAE30\uAE30",Q("btnBeadBack").textContent=mt.bead>0?"\uC774\uC804 \uC54C":mt.mIdx>0?"\uC774\uC804 \uC2E0\uBE44":"\uC774\uC804 \uC54C"}Q("btnBead").addEventListener("click",()=>{mt.bead<10?mt.bead++:mt.mIdx<4?(mt.mIdx++,mt.bead=0):(mt.mIdx=0,mt.bead=0),ht.playChime("click"),or()});Q("btnBeadBack").addEventListener("click",()=>{mt.bead>0?mt.bead--:mt.mIdx>0&&(mt.mIdx--,mt.bead=10),ht.playChime("click"),or()});function rf(){or(),_i("sheetRosary")}function of(){af(),Q("inIntention").value="",Q("candleError").hidden=!0;let n=_.candles.filter(e=>e.lit).length;Q("candleLead").textContent=n>=12?"\uBD09\uD5CC\uCD08 12\uAC1C\uAC00 \uBAA8\uB450 \uBC1D\uD600\uC838 \uC788\uC5B4\uC694. \uC624\uB298\uC740 \uC774 \uB530\uB73B\uD55C \uBD88\uBE5B \uACC1\uC5D0\uC11C \uB9C8\uC74C\uC744 \uBAA8\uC544 \uBCF4\uC138\uC694.":`\uBD09\uD5CC\uCD08 \uC120\uBC18\uC5D0 \uCD1B\uBD88\uC744 \uBC1D\uD788\uACE0, \uB9C8\uC74C\uC5D0 \uB2F4\uC740 \uC9C0\uD5A5\uC744 \uC801\uC5B4 \uBCF4\uC138\uC694. (${n}/12\uAC1C \uBC1D\uD798)`,Q("btnLightCandle").disabled=n>=12,_i("sheetCandle")}function af(){let n=_.candles.findIndex(e=>!e.lit);Q("candleGrid").innerHTML=_.candles.map((e,t)=>`
    <span class="candle-cell ${e.lit?"lit":""} ${t===n?"next":""}" title="${e.lit?e.memo||"\uC9C0\uD5A5\uC774 \uB2F4\uAE34 \uBD09\uD5CC\uCD08":"\uC544\uC9C1 \uCF1C\uC9C0 \uC54A\uC740 \uBD09\uD5CC\uCD08"}"><i></i><span>${e.lit?"ON":t+1}</span></span>`).join("")}Q("btnLightCandle").addEventListener("click",()=>{let n=Cd(Q("inIntention").value);if(!n.ok){Q("candleError").textContent=n.message,Q("candleError").hidden=!1;return}let e=_.candles.findIndex(t=>!t.lit);if(e<0){$i();return}_.candles[e]={lit:!0,memo:n.value,who:Xi(_.visitor),ts:Date.now()},Sn.setCandle(e,!0);try{localStorage.setItem(yi.candles,JSON.stringify(_.candles))}catch{}af(),ht.playChime("flame"),$i(),yh(_.pos.x,_.pos.y,_.pos.z,16762490),qt(n.value?`\uBD09\uD5CC\uCD08\uB97C \uBC1D\uD614\uC5B4\uC694. \uC9C0\uD5A5 \xB7 ${n.value}`:"\uBD09\uD5CC\uCD08\uC5D0 \uBD88\uC744 \uBC1D\uD614\uC5B4\uC694.",3e3),_.candles.every(t=>t.lit)&&setTimeout(()=>qt("\uBD09\uD5CC\uCD08 12\uAC1C\uAC00 \uBAA8\uB450 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694.",3e3),3200)});Q("inIntention").addEventListener("input",()=>{Q("candleError").hidden=!0});Q("placeBadge").style.pointerEvents="auto";Q("placeBadge").style.cursor="pointer";Q("placeBadge").addEventListener("click",()=>_i("sheetHelp"));var __=new ha,qr=0,Ud=!1,gh=0;function v_(n){if(!_.started||!$e)return;let e=cr(),t=!1,i=_.pos.y;if(!_.busy&&!_.kneeling&&!_.sitting){let r=0,o=0,a=_.cam.yaw,l={x:-Math.sin(a),z:-Math.cos(a)},c={x:Math.cos(a),z:-Math.sin(a)};(Dn.has("w")||Dn.has("arrowup"))&&(r+=l.x,o+=l.z),(Dn.has("s")||Dn.has("arrowdown"))&&(r-=l.x,o-=l.z),(Dn.has("d")||Dn.has("arrowright"))&&(r+=c.x,o+=c.z),(Dn.has("a")||Dn.has("arrowleft"))&&(r-=c.x,o-=c.z);let h=0;if(_.joy.active&&(Math.abs(_.joy.x)>.12||Math.abs(_.joy.y)>.12)&&(r+=l.x*-_.joy.y+c.x*_.joy.x,o+=l.z*-_.joy.y+c.z*_.joy.x,h=Math.min(1,Math.hypot(_.joy.x,_.joy.y))),r!==0||o!==0){let u=Math.hypot(r,o)||1;r/=u,o/=u;let d=h>0&&!Dn.size?3.3*h:3.3;_.dest=null,_.onArrive=null,_.facingTarget=null,Pd(r*d*n,o*d*n)&&(_.facing=fh(_.facing,Math.atan2(r,o),Math.min(1,n*11)),t=!0)}}if(!t&&_.dest&&(!_.busy||_.walkBusy)&&!_.kneeling&&!_.sitting){let r=_.dest.x-_.pos.x,o=_.dest.z-_.pos.z,a=Math.hypot(r,o);if(a<.09){let l=_.onArrive;_.dest=null,_.onArrive=null,_.walkBusy=!1,l&&l()}else{let c=Math.min(a,2.9*n);if(Pd(r/a*c,o/a*c))_.facing=fh(_.facing,Math.atan2(r,o),Math.min(1,n*12)),t=!0;else{let u=_.onArrive;_.dest=null,_.onArrive=null,_.walkBusy=!1,u&&u()}}}_.moving=t;let s=_.sitting?0:hr(_.pos.x,_.pos.z,_.pos.y);Math.abs(s-_.pos.y)>2?_.pos.y=s:_.pos.y+=(s-_.pos.y)*Math.min(1,n*13),!t&&_.facingTarget!==null&&(_.facing=fh(_.facing,_.facingTarget,Math.min(1,n*9))),$e.root.position.set(_.pos.x,_.pos.y,_.pos.z),$e.root.rotation.y=_.facing,$e.moving=t&&!_.kneeling&&!_.sitting,$e.update(n),Ca&&Ca.publishPose({scene:_.mode,x:+_.pos.x.toFixed(2),z:+_.pos.z.toFixed(2),yaw:+_.facing.toFixed(2),anim:_.sitting?"sit":_.kneeling?"kneel":t?"walk":"idle"}),i!==_.pos.y&&_.kneeling&&$e.setKneel(!0)}function M_(n,e,t){if(_.mode!=="interior")return e=Math.max(.5,e),t=Math.min(t,22.5),[n,e,t];let i=_.pos.x,s=_.pos.z,r=_.pos.y;return r<-1?[Mt(n,-6.3,2.3),Mt(e,-2.3,-.05),Mt(t,-9.8,1)]:r>2.3?i>7?[Mt(n,7.4,11),Mt(e,3.6,6.5),Mt(t,-2.6,.45)]:[Mt(n,-6.7,8),Mt(e,3.6,6.5),Mt(t,-20.6,.35)]:i>5.1&&s>1&&s<4.4?[Mt(n,5.15,11.05),Mt(e,.4,6.4),Mt(t,1.3,4.1)]:i>9&&s<=1?[Mt(n,8,11.05),Mt(e,.4,6.4),Mt(t,-1.9,2)]:s>6?[Mt(n,2,4.2),Mt(e,1,3.8),Mt(t,6.3,10.45)]:s>.45?[Mt(n,-4.85,4.85),Mt(e,.5,3.05),Mt(t,.85,6.05)]:[Mt(n,-6.9,6.9),Mt(e,.45,6.5),Mt(t,-20.9,.3)]}function E_(n){let e=_.cam;if(!_.started){let l=Math.sin(qr*.12)*.18;kt.position.set(Math.sin(l)*7+2,2.6,17.5),kt.lookAt(0,5.4,-3);return}if(e.yaw+=(e.pYaw-e.yaw)*Math.min(1,n*10),e.pitch+=(e.pPitch-e.pitch)*Math.min(1,n*7),e.dist+=(e.pDist-e.dist)*Math.min(1,n*7),_.freeCam){let l=_.freeCam;kt.position.set(l.px,l.py,l.pz),kt.lookAt(l.tx,l.ty,l.tz);return}if(_.tour){let l=_.tour,c=Math.min(1,n*6);kt.position.x+=(l.px-kt.position.x)*c,kt.position.y+=(l.py-kt.position.y)*c,kt.position.z+=(l.pz-kt.position.z)*c,kt.lookAt(l.tx,l.ty,l.tz),_.tourBlend=Math.min(1,(_.tourBlend||0)+n*3),_.tourPos=kt.position.clone(),_.tourLook=new U(l.tx,l.ty,l.tz);return}let i=_.pos.y+(_.sitting?.95:_.kneeling?.75:_.mode==="exterior"?1.85:1.45);e.target.x+=(_.pos.x-e.target.x)*Math.min(1,n*9),e.target.y+=(i-e.target.y)*Math.min(1,n*6),e.target.z+=(_.pos.z-e.target.z)*Math.min(1,n*9);let s=e.dist*Math.cos(e.pitch),r=e.target.x+Math.sin(e.yaw)*s,o=e.target.z+Math.cos(e.yaw)*s,a=e.target.y+e.dist*Math.sin(e.pitch);[r,a,o]=M_(r,a,o),kt.position.set(r,a,o),kt.lookAt(e.target),_.tourBlend>0&&_.tourPos&&(_.tourBlend=Math.max(0,_.tourBlend-n*2.4),kt.position.lerp(_.tourPos,_.tourBlend),kt.lookAt(e.target.clone().lerp(_.tourLook||e.target,_.tourBlend))),xi.visible&&(wa-=n,xi.rotation.z+=n*1.6,xi.material.opacity=Mt(wa*1.6,0,.85),wa<=0&&(xi.visible=!1))}function b_(n){if(gh+=n,gh<.08)return;if(gh=0,_.mode==="interior"){let l=Sn.areaName(_.pos.x,_.pos.z,_.pos.y);l!==_.area&&(_.area=l,Q("placeLabel").textContent=l)}else _.area!=="\uB9C8\uB2F9"&&(_.area="\uB9C8\uB2F9",Q("placeLabel").textContent="\uB9C8\uB2F9");if(!_.started||_.busy||_.kneeling){(_.zone!==null||_.sitCandidate)&&(_.zone=null,_.sitCandidate=null,wt());return}if(_.sitting){_.sitCandidate&&(_.sitCandidate=null,wt());return}let e=cr(),t=null,i=1/0;for(let l of e.zones){let c=Math.hypot(l.x-_.pos.x,l.z-_.pos.z);if(c<l.r){let h=c/l.r;h<i&&(i=h,t=l.id)}}let s=Jd(),r=s?`${s.row}:${s.side}`:null,o=_.sitCandidate?`${_.sitCandidate.row}:${_.sitCandidate.side}`:null,a=!1;t!==_.zone&&(_.zone=t,a=!0),r!==o&&(_.sitCandidate=s,a=!0),a&&wt()}function lf(){requestAnimationFrame(lf);let n=Math.min(__.getDelta(),.1)*(window.__cheonmaTimeScale||1);if(qr+=n,v_(n),E_(n),b_(n),a_(n),Yn.group.visible&&Yn.update(n,qr),Sn.group.visible&&Sn.update(n,qr),t_(n),Un.render(un,kt),!Ud){Ud=!0,window.__cheonmaReady=!0,setTimeout(()=>{Q("loading").classList.add("out"),setTimeout(()=>{Q("loading").hidden=!0},520)},250);let e=null;try{e=JSON.parse(localStorage.getItem(yi.visitor)||"null")}catch{}e&&e.baptism&&e.name&&uh(e).ok?Eh(Zi(e)):(Q("topbar").hidden=!0,Q("entrySheet").hidden=!1,Pt=gi("female"),Q("btnEntryCancel").hidden=!0,Aa=!0,requestAnimationFrame(()=>{Ta(),Wn()}))}}var Sa=new Map,S_={syncPeers(n){for(let[e,t]of n){if(!t||!t.visitor)continue;let i=Sa.get(e);i||(i=new sr({name:Xi(t.visitor)}),i.apply(Zi(t.visitor)),un.add(i.root),Sa.set(e,i));let s=t.scene===_.mode;i.root.visible=s,s&&(i.root.position.set(t.x,Sn.heightAt(t.x,t.z,0),t.z),i.root.rotation.y=t.yaw||0,i.moving=t.anim==="walk",i.setKneel(t.anim==="kneel"),i.setSit(t.anim==="sit"),i.update(.016))}for(let[e,t]of Sa)n.has(e)||(un.remove(t.root),Sa.delete(e))}};window.__cheonma={state:_,world:S_,exterior:Yn,interior:Sn,audio:ht,music:qi,TRACKS:rr,CUSTOM:gn,build:"cheonma3d-2.0.0-v2",enterAs(n,e,t={}){let i=typeof t=="string"?{style:t}:t;_.visitor=Zi({baptism:n,name:e,...gi("female"),...i}),Yr(),Ra(),_.started?(Zr(),$e&&$e.setName(Xi(_.visitor)),Q("btnProfile").textContent=_.visitor.baptism.slice(0,1)):Eh(_.visitor),lr(),Pa()},applyVisitor(n){_.visitor=Zi({..._.visitor,...n}),Yr(),Zr()},teleport(n,e,t=null,i=null){i!==null&&(_.pos.y=i),_.pos.x=n,_.pos.z=e,_.pos.y=hr(n,e,_.pos.y),_.dest=null,_.onArrive=null,_.walkBusy=!1,_.sitting&&(_.sitting=!1,$e.setSit(!1)),t!==null&&(_.facing=t,_.facingTarget=t),_.cam.target.set(n,_.pos.y+1.45,e),$e&&($e.root.position.set(n,_.pos.y,e),$e.root.rotation.y=_.facing)},look(n,e=.3,t=6,i=!0){let s=_.cam;s.pYaw=n,s.pPitch=e,s.pDist=t,i&&(s.yaw=n,s.pitch=e,s.dist=t)},freeCam(n,e,t,i,s,r){_.freeCam=n===null?null:{px:n,py:e,pz:t,tx:i,ty:s,tz:r}},async act(n){n==="enter"?await Th():n==="holy"?await $d():n==="bow"?await Kd():n==="mary"?await bh():n==="jesus"?await Sh():n==="pray"?await Jr():n==="candle"?await Ah():n==="exit"?await Rh():n==="greet"?await ef():n==="bell"&&Qd()},sit(){jd()},stand(){vi()},enterNow:wh,async toExterior(){await Mh("exterior",{x:.4,z:17.2,facing:Math.PI,camYaw:0,dist:10,pitch:.16}),_.area="\uB9C8\uB2F9",Q("placeLabel").textContent="\uB9C8\uB2F9"},openCandleSheet:of,openRosary:rf,openMass:nf,openOrder:sf,openSheet:_i,closeSheet:$i,toast:qt,caption:Ms,enterSheet(){qd(!1)},setPick(n){Pt=Zi({...Pt,...n}),Wn()},musicPlay(){qi.play()},musicNext(){qi.step(1)},musicPause(){qi.pause()},musicMin(){qi.setMinimized(!qi.minimized)},kneelAt(n){let e=Sn.kneelSpots[n];e&&(this.teleport(e.x,e.z,Math.PI),_.kneeling=!0,$e.setKneel(!0),Q("prayBar").hidden=!1,Zn(),wt())},lightCandles(n){for(let e=0;e<n&&e<12;e++)_.candles[e]=_.candles[e].lit?_.candles[e]:{lit:!0,memo:_.candles[e].memo||"",who:Xi(_.visitor),ts:Date.now()},Sn.setCandle(e,!0)},guideAll(){for(let n of["mary","jesus","holy","bow","exit"])_.guide[n]=!0;Vd(),lr()},renderOnce(){Un.render(un,kt)},get elapsed(){return qr},get timeScale(){return window.__cheonmaTimeScale||1},set timeScale(n){window.__cheonmaTimeScale=n},charInfo(){let n=$e&&$e.actions[0];return{busy:_.busy,action:n?n.type:null,u:n?n.t/n.dur:0,kneeling:_.kneeling,sitting:_.sitting,actionCount:$e?$e.actions.length:0,veil:$e?$e.veilOn:!1}}};Pa();lr();lf();
