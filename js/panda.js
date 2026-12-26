// パンダ：「ただただパンダ」の形と骨を、たくさん出せるように描く。骨の向きは画像に入れて、まとめて1回で描く
import * as T from 'three';
import {U,FUR} from './chick.js';
import * as D from './panda-data.js';
const {sin,cos,PI,max,min,abs,exp,random}=Math,DG=PI/180,Q=T.Quaternion,V3=T.Vector3,CAP=84,SH=8,KF=24,NB=D.bones.length,TW=NB*3+4;
const cl=(x,a,b)=>x<a?a:x>b?b:x;
// ---- 姿勢（度）。左の値で、右は左右反対
const POSE={
  stand:{neck:[4,0,0],head:[8,0,0]},
  sit:{hips:[-66,0,0],spine:[6,0,0],chest:[12,0,0],neck:[22,0,0],head:[22,0,0],arm:[14,0,8],fore:[-26,0,-16],hand:[14,0,0],leg:[-2,-12,30],shin:[-2,0,-8],foot:[-10,0,0],tail:[90,0,0]},
  eat:{hips:[-68,0,0],spine:[6,0,0],chest:[12,0,0],neck:[22,0,0],head:[24,0,0],arm:[-14,0,8],fore:[-72,0,-42],hand:[-24,0,-10],leg:[-2,-12,32],shin:[-6,0,-10],foot:[-8,0,0],tail:[90,0,0]},
  curl:{spine:[30,0,0],chest:[34,0,0],neck:[40,0,0],head:[44,0,0],arm:[8,0,-8],fore:[-60,0,0],hand:[20,0,0],leg:[-58,0,8],shin:[52,0,0],foot:[10,0,0],tail:[20,0,0]},
  back:{hips:[-170,0,0],spine:[10,0,0],chest:[14,0,0],neck:[30,0,0],head:[36,0,0],arm:[-14,0,20],fore:[-40,0,-20],hand:[-20,0,0],leg:[-14,0,28],shin:[20,0,-14],foot:[-10,0,0],tail:[80,0,0]},
  belly:{hips:[4,0,0],spine:[-4,0,0],chest:[-2,0,0],neck:[8,0,0],head:[6,0,0],arm:[-49,0,42],fore:[-8,0,-16],hand:[70,0,0],leg:[53,0,40],shin:[16,0,-8],foot:[76,0,0]},
  side:{hips:[-14,0,-84],spine:[14,0,0],chest:[12,0,0],neck:[20,0,0],head:[20,0,8],arm:[-26,0,4],fore:[-44,0,0],hand:[10,0,0],leg:[-34,0,6],shin:[34,0,0]},
  up:{hips:[-76,0,0],spine:[4,0,0],chest:[2,0,0],neck:[28,0,0],head:[32,0,0],arm:[-47,0,20],fore:[-26,0,-10],hand:[-10,0,0],leg:[52,0,8],shin:[12,0,0],foot:[-2,0,0],tail:[60,0,0]},
  cheer:{hips:[-66,0,0],spine:[6,0,0],chest:[8,0,0],neck:[24,0,0],head:[16,0,0],arm:[-96,0,34],fore:[-30,0,-6],hand:[-10,0,0],leg:[-2,-12,34],shin:[-4,0,-8],foot:[-14,0,0],tail:[90,0,0]},
  shy:{hips:[-62,0,0],spine:[10,0,0],chest:[18,0,0],neck:[30,0,0],head:[40,0,0],arm:[-44,0,2],fore:[-86,0,-34],hand:[-20,0,0],leg:[-6,-12,26],shin:[-4,0,-8],foot:[-8,0,0],tail:[90,0,0]},
  flop:{hips:[2,0,0],chest:[4,0,0],neck:[16,0,0],head:[12,0,0],arm:[24,0,30],fore:[10,0,-10],hand:[56,0,0],leg:[56,0,34],shin:[12,0,0],foot:[70,0,0]},
};
const SQ={sit:.88,eat:.88,back:.93,up:.93,shy:.87,cheer:.88};
const BN=D.bones.map(b=>b[0]),BP=D.bones.map(b=>b[1]),BI=Object.fromEntries(BN.map((n,i)=>[n,i])),BR=D.bones.map(b=>new V3(b[2],b[3],b[4])),BL=D.bones.map((b,i)=>b[1]<0?new V3():BR[i].clone().sub(BR[b[1]]));
const eu=new T.Euler(),qe=(x,y,z,o)=>o.setFromEuler(eu.set(x*DG,y*DG,z*DG,'YXZ'));
const TAB={};for(const k in POSE)TAB[k]=BN.map(n=>{let a=POSE[k][n];if(!a&&/[LR]$/.test(n)){const b=POSE[k][n.slice(0,-1)];if(b)a=n.endsWith('L')?b:[b[0],-b[1],-b[2]]}return qe(...(a||[0,0,0]),new Q())});
// ---- 形
const unpack=m=>{const n=m.n,P=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=D.lo3[i%3]+(D.hi3[i%3]-D.lo3[i%3])*m.pos[i]/65535;return P};
const face=['eyeL','eyeR','mouth'].flatMap(k=>{const p=D.dec[k].p,o=[];for(let i=0;i<p.length;i+=15)o.push([p[i],p[i+1],p[i+2]]);return o}).concat([D.nose]);
function geo(m){const g=new T.InstancedBufferGeometry(),P=unpack(m),n=m.n,L=new Float32Array(n);
  // 毛の長さ：目・口・鼻のそばと 足のうらは みじかく
  for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2];let d=9;if(m.pat[i*4+3]>0&&z>.2)for(const f of face){const q=(x-f[0])**2+(y-f[1])**2+(z-f[2])**2;if(q<d)d=q}d=Math.sqrt(d);let k=cl((d-.015)/.085,0,1);k=k*k*(3-2*k);L[i]=(.12+.88*k)*(y<.05?.2:1)}
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(m.nor,4,true));g.setAttribute('aSk',new T.BufferAttribute(m.ski,4));g.setAttribute('aSw',new T.BufferAttribute(m.skw,4,true));g.setAttribute('aFl',new T.BufferAttribute(L,1));g.setAttribute('aAo',new T.BufferAttribute(m.fur,4,true));g.setAttribute('aPat',new T.BufferAttribute(m.pat,4,true));g.setIndex(new T.BufferAttribute(m.idx,1));return g}
const BONES=`uniform sampler2D uB;attribute vec2 aI;
mat4 bm(float b){int y=int(aI.x+.5),x=int(b+.5)*3;vec4 r0=texelFetch(uB,ivec2(x,y),0),r1=texelFetch(uB,ivec2(x+1,y),0),r2=texelFetch(uB,ivec2(x+2,y),0);return mat4(r0.x,r1.x,r2.x,0.,r0.y,r1.y,r2.y,0.,r0.z,r1.z,r2.z,0.,r0.w,r1.w,r2.w,1.);}
vec4 ex(int k){return texelFetch(uB,ivec2(${NB*3}+k,int(aI.x+.5)),0);}`;
const SKIN='mat4 sm=aSw.x*bm(aSk.x)+aSw.y*bm(aSk.y)+aSw.z*bm(aSk.z)+aSw.w*bm(aSk.w);sm/=max(.001,aSw.x+aSw.y+aSw.z+aSw.w);';
const LN=.052;
function coat(tex,shell){const m=new T.MeshLambertMaterial({color:'#fff'});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uB:tex,uRim:U.rim,uRimA:U.rimA,uGlow:U.glow,uT:U.t});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
${BONES}
uniform float uT;attribute vec4 aSk,aSw,aPat,aAo;attribute float aFl;varying vec3 vR;varying vec4 vPt;varying vec4 vE0;varying vec4 vE1;varying float vH,vAo;`)
    .replace('#include <beginnormal_vertex>',`${SKIN}vec3 objectNormal=normalize(mat3(sm)*normal);`)
    .replace('#include <begin_vertex>',`vR=position;vPt=aPat;vE0=ex(0);vE1=ex(1);vAo=aAo.z;vH=${shell?'fract(aI.y)':'0.'};vec4 e2=ex(2);
vec3 rp=position+normal*e2.x*step(aPat.w,0.);vec3 transformed=(sm*vec4(rp,1.)).xyz;
${shell?`float ln=${LN}*aFl*e2.y*floor(aI.y)*.01;vH*=1.1112;transformed+=objectNormal*ln*vH+vec3(0.,-.42,0.)*ln*vH*vH+vec3(sin(uT*2.1+position.y*9.),0.,cos(uT*1.7+position.x*8.))*.05*ln*vH;`:''}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vR;varying vec4 vPt;varying vec4 vE0;varying vec4 vE1;varying float vH,vAo;uniform vec3 uRim;uniform float uRimA,uGlow;
${FUR}
float eyeP(vec3 h){vec2 e=vec2(abs(h.x)-vE0.x,h.y-vE0.y);float a=vE1.x;e=mat2(cos(a),-sin(a),sin(a),cos(a))*e;float k=1.-e.y*vE1.y;return (1.-length(e/(vE0.zw*vec2(k,1.))))*min(vE0.z,vE0.w)-9.*step(h.z,0.);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
${shell?'float fu=fl(vR*44.);if(fu<vH*.70+.05)discard;':''}
vec3 h=vR-vec3(${D.HC.map(v=>v.toFixed(4)).join()});float hd=step(-.05,h.z)*step(0.,vPt.w);float wob=(sin(vR.x*61.+vR.y*47.)*sin(vR.z*53.+vR.y*31.))*.006;
float mk=vPt.x*.12+wob;if(vPt.w<0.&&vR.y>.28)mk=max(mk,.068-abs(vR.z-.10)+wob);float ep=eyeP(h)*hd+wob*.6,w1=max(.006,fwidth(mk)*.7),w2=max(.004,min(fwidth(ep)*.7,.01));float bl=max(smoothstep(-w1,w1,mk),smoothstep(-w2,w2,ep)*hd);
vec3 base=mix(vec3(.93,.905,.865),vec3(.105,.085,.105),bl);base*=mix(.80,1.,vAo);
if(vR.y<.10&&vPt.w<0.){vec2 q=vec2(abs(vR.x)-(vR.z>0.?.215:.190),vR.z-(vR.z>0.?.205:-.185));float a=1.-length((q-vec2(0.,.004))/vec2(.047,.034));float b=-9.;for(int i=0;i<4;i++){float k=float(i)-1.5;b=max(b,1.-length((q-vec2(k*.033,.062-abs(k)*.012))/vec2(.0165,.019)));}
base=mix(base,vec3(.93,.45,.47),smoothstep(-.06,.06,max(a,b))*step(vR.y,.055));}
diffuseColor.rgb=base${shell?'*(.88+.16*vH)':''};`)
    .replace('#include <opaque_fragment>',`float fr=clamp(1.-dot(normalize(vViewPosition),normal),0.,1.);
outgoingLight+=diffuseColor.rgb*uGlow;outgoingLight+=uRim*pow(fr,2.6)*uRimA*mix(1.,.42,bl)*(.35+.65*smoothstep(-.4,.7,normal.y));
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'pd'+shell;return m}
function depth(tex){const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.onBeforeCompile=s=>{s.uniforms.uB=tex;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+BONES+'attribute vec4 aSk,aSw;').replace('#include <begin_vertex>',SKIN+'vec3 transformed=(sm*vec4(position,1.)).xyz;')};m.customProgramCacheKey=()=>'pdd';return m}
// ---- 顔の絵：目7・口6
const EYE={open:0,half:1,sleep:2,happy:3,gyu:4,spin:5},MOU={w:0,chew:1,big:2,o:3,smile:4,mm:5};
function atlas(){const S=192,c=document.createElement('canvas');c.width=S*6;c.height=S*2;const x=c.getContext('2d'),Z=S/256;
  const cell=(i,r,f)=>{x.save();x.beginPath();x.rect(i*S,r*S,S,S);x.clip();x.translate(i*S+S/2,r*S+S/2);x.scale(Z,Z);x.lineCap=x.lineJoin='round';f();x.restore()},el=(a,b,rx,ry,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
  const ball=()=>{el(0,0,66,78,'#fff');el(0,0,60,72,'#2a1712');const g=x.createLinearGradient(0,-70,0,74);g.addColorStop(0,'#1a0d0c');g.addColorStop(.55,'#4a2a1e');g.addColorStop(1,'#a8693f');el(0,3,53,64,g);el(0,0,31,40,'#120908');el(-20,-30,21,25,'#fff');el(24,30,11,12,'rgba(255,255,255,.92)');el(0,52,24,9,'rgba(255,214,170,.55)')};
  const line=(w,col,f)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();f();x.stroke()},W='#fff6ee',K='#4b3a44',M='#b8434e',P='#f58f8c';
  cell(0,0,ball);cell(1,0,()=>{x.save();x.beginPath();x.moveTo(-90,30);x.quadraticCurveTo(0,-24,90,30);x.lineTo(90,128);x.lineTo(-90,128);x.closePath();x.clip();x.translate(0,8);ball();x.restore();line(15,W,()=>{x.moveTo(-72,20);x.quadraticCurveTo(0,-14,72,20)})});
  cell(2,0,()=>line(17,W,()=>{x.moveTo(-54,-4);x.quadraticCurveTo(0,46,54,-4)}));cell(3,0,()=>line(19,W,()=>{x.moveTo(-54,26);x.quadraticCurveTo(0,-54,54,26)}));cell(4,0,()=>line(18,W,()=>{x.moveTo(44,-44);x.lineTo(-36,0);x.lineTo(44,44)}));
  cell(5,0,()=>line(13,W,()=>{for(let i=0;i<=60;i++){const a=i/60*PI*4.6,r=6+i;x.lineTo(cos(a)*r,sin(a)*r)}}));
  cell(0,1,()=>line(12,K,()=>{x.moveTo(0,-46);x.lineTo(0,-18);x.moveTo(-58,-22);x.quadraticCurveTo(-34,22,0,-18);x.quadraticCurveTo(34,22,58,-22)}));
  const op=(rx,ry)=>{x.fillStyle=M;x.strokeStyle=K;x.lineWidth=9;x.beginPath();x.moveTo(-rx,-20);x.quadraticCurveTo(-rx*.5,-2,0,-20);x.quadraticCurveTo(rx*.5,-2,rx,-20);x.bezierCurveTo(rx*.95,ry*1.25,-rx*.95,ry*1.25,-rx,-20);x.closePath();x.fill();x.save();x.clip();el(0,ry*.86,rx*.62,ry*.42,P);x.restore();x.stroke();line(10,K,()=>{x.moveTo(0,-46);x.lineTo(0,-20)})};
  cell(1,1,()=>op(36,28));cell(2,1,()=>op(56,78));cell(3,1,()=>{el(0,16,22,27,M);x.strokeStyle=K;x.lineWidth=9;x.stroke();line(10,K,()=>{x.moveTo(0,-46);x.lineTo(0,-24)})});cell(4,1,()=>op(52,44));
  cell(5,1,()=>line(11,K,()=>{x.moveTo(0,-46);x.lineTo(0,-10);x.moveTo(-34,-2);x.quadraticCurveTo(-16,-18,0,-6);x.quadraticCurveTo(18,8,34,-6)}));
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function faceGeo(){const P=[],UV=[],K=[],I=[];['eyeL','eyeR','mouth','blushL','blushR'].forEach((k,q)=>{const d=D.dec[k],N=d.N,o=P.length/3;P.push(...d.p);for(let j=0;j<N;j++)for(let i=0;i<N;i++){UV.push(i/(N-1),j/(N-1));K.push(min(q,3));if(i<N-1&&j<N-1){const a=o+j*N+i;I.push(a,a+1,a+N,a+1,a+N+1,a+N)}}});
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('aK',new T.Float32BufferAttribute(K,1));g.setIndex(I);return g}
function faceMat(tex){const m=new T.MeshBasicMaterial({map:atlas(),transparent:true,depthWrite:false});
  m.onBeforeCompile=s=>{s.uniforms.uB=tex;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+BONES+'attribute float aK;varying vec2 vQ;varying float vK2;varying vec4 vF;').replace('#include <begin_vertex>','vQ=uv;vK2=aK;vF=ex(3);vec3 transformed=(bm(4.)*vec4(position,1.)).xyz;').replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.z-=.0006*gl_Position.w;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;varying float vK2;varying vec4 vF;').replace('#include <map_fragment>',`if(vK2>2.5){float r=length(vQ*2.-1.);diffuseColor=vec4(1.,.36,.40,smoothstep(1.,.3,r)*.50);}else{vec2 q=vQ;bool ey=vK2<1.5;if(vK2>.5&&ey)q.x=1.-q.x;if(ey&&vF.x<1.5)q-=vec2(vF.y*(vK2>.5?-1.:1.),vF.z);if(q.x<.01||q.x>.99||q.y<.01||q.y>.99)discard;vec2 z=vec2(((ey?vF.x:vF.w)+q.x)/6.,((ey?1.:0.)+q.y)/2.);diffuseColor=texture2D(map,z);}
if(diffuseColor.a<.02)discard;`)};m.customProgramCacheKey=()=>'pdf';return m}
// 鼻
function noseGeo(){const s=new T.SphereGeometry(1,14,10),g=new T.InstancedBufferGeometry(),p=s.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setXYZ(i,x*.042*(1+y*.28)+D.nose[0],y*.028+D.nose[1]+.004,p.getZ(i)*.024+D.nose[2]-.002)}g.setAttribute('position',p);g.setAttribute('normal',s.attributes.normal);g.setIndex(s.index);return g}
function noseMat(tex){const m=new T.MeshBasicMaterial({color:'#2c1f28'});m.onBeforeCompile=s=>{s.uniforms.uB=tex;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+BONES+'varying vec3 vO;').replace('#include <begin_vertex>',`vO=position-vec3(${D.nose.map(v=>v.toFixed(4)).join()});vec3 transformed=(bm(4.)*vec4(position,1.)).xyz;`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <color_fragment>','diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),.8*(1.-smoothstep(.7,1.,length((vO.xy-vec2(-.012,.015))/vec2(.012,.0065)))));')};m.customProgramCacheKey=()=>'pdn';return m}
// 笹
function sasa(){const P=[],N=[],C=[],I=[];const add=(g,h)=>{const b=P.length/3,p=g.attributes.position,n=g.attributes.normal,c=new T.Color(h);P.push(...p.array);N.push(...n.array);for(let i=0;i<p.count;i++)C.push(c.r,c.g,c.b);for(const i of g.index.array)I.push(i+b)};
  const s=new T.CylinderGeometry(.017,.021,.78,7);add(s,'#8fc04e');for(const y of[-.2,.05,.26]){const r=new T.CylinderGeometry(.024,.024,.014,7);r.translate(0,y,0);add(r,'#6fa23c')}
  const L=[0,0,0,.13,0,.28,0,-.03,.30,-.13,0,.28,.0975,-.03,.62,0,-.07,.64,-.0975,-.03,.62,0,-.16,1],ix=[0,2,1,0,3,2,1,2,5,1,5,4,2,3,6,2,6,5,4,5,7,5,6,7];
  for(let i=0;i<8;i++){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L,3));g.setIndex(ix);g.scale(.36,.36,.36);g.rotateX(-.75-(i%3)*.12);g.rotateY(i*2.3);g.translate(0,.06+i*.047,0);g.computeVertexNormals();add(g,i&1?'#5fb548':'#74c455')}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);return g}

const q1=new Q(),q2=new Q(),v1=new V3(),v2=new V3(),mA=new T.Matrix4(),mR=new T.Matrix4(),one=new V3(1,1,1),X=new V3(1,0,0),Y=new V3(0,1,0),Z=new V3(0,0,1),sc=new V3();
const LM=BN.map(()=>new T.Matrix4()),IV=BR.map(b=>new T.Matrix4().makeTranslation(-b.x,-b.y,-b.z));
// 床にのせる計算に使う点：遠い順に
const FT=(()=>{const m=D.sh,P=unpack(m),n=m.n,o=[],dd=new Float32Array(n).fill(1e9);let l=0;for(let k=0;k<54;k++){o.push([m.ski[l*4],P[l*3],P[l*3+1],P[l*3+2]]);let b=0,bd=-1;for(let i=0;i<n;i++){const d=(P[i*3]-P[l*3])**2+(P[i*3+1]-P[l*3+1])**2+(P[i*3+2]-P[l*3+2])**2;if(d<dd[i])dd[i]=d;if(dd[i]>bd){bd=dd[i];b=i}}l=b}return o.filter(a=>a[0]!==20)})();

export class Pandas{
  constructor(scene){this.g=new T.Group();scene.add(this.g);this.buf=new Float32Array(TW*CAP*4);const t=new T.DataTexture(this.buf,TW,CAP,T.RGBAFormat,T.FloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;this.tex={value:t};
    const I=(g,n)=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*2),2);a.setUsage(T.DynamicDrawUsage);g.setAttribute('aI',a);g.instanceCount=0;return g};
    const M=(g,m,n)=>{I(g,n);const o=new T.Mesh(g,m);o.frustumCulled=false;this.g.add(o);return o};
    const cm=coat(this.tex,false);this.hi=M(geo(D.hi),cm,16);this.lo=M(geo(D.lo),cm,CAP);this.hi.receiveShadow=this.lo.receiveShadow=true;
    this.sh=M(geo(D.lo),coat(this.tex,true),160);this.sh.receiveShadow=true;
    // かげは かるい形で
    this.sd=M(geo(D.sh),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),CAP);this.sd.castShadow=true;this.sd.customDepthMaterial=depth(this.tex);
    this.fc=M(faceGeo(),faceMat(this.tex),CAP);this.fc.renderOrder=2;this.ns=M(noseGeo(),noseMat(this.tex),CAP);
    this.bb=new T.InstancedMesh(sasa(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),CAP);this.bb.frustumCulled=false;this.bb.castShadow=true;this.bb.count=0;this.g.add(this.bb);this.near=[]}
  // 1頭ずつの ちがい：目のもよう・ふとさ・頭の大きさ
  born(c){const r=(a,b)=>a+random()*(b-a);c.pd={q:TAB.sit.map(q=>q.clone()),sp:.88,g:0,ph:random()*9,hy:0,hp:0,ht:0,ef:0,open:random()<.18?.5:1,
      patch:[r(.158,.168),r(-.034,-.016),r(.094,.122),r(.112,.150),r(-.1,1.05),r(.3,1.6)],fat:r(-.008,.036),fl:r(.85,1.3),head:r(.94,1.12),ear:r(.88,1.2),lie:random()<.5?'back':random()<.6?'belly':'side',pile:['sit','belly','back','belly','flop'][random()*5|0],sit:random()}}
  pose(c){const p=c.pd,d=c.doing;
    if(d==='trip'||d==='air')return'flop';if(d==='roll')return'curl';if(d==='back')return'back';if(d==='dizzy')return'sit';if(d==='walk')return'stand';if(d==='peck')return'eat';if(d==='sleep')return p.lie;if(d==='flap')return c.y>.08?'cheer':p.sit<.5?'up':'cheer';if(d==='stretch')return'back';if(d==='preen')return'shy';if(d==='pile')return p.pile;if(d==='hop')return'cheer';if(d==='stand')return p.sit<.35?'stand':'sit';return'sit'}
  draw(list,cam,furK,dt){const n=min(list.length,CAP),B=this.buf,t=U.t.value;this.g.visible=n>0;if(!n)return;let nb=0;
    for(let i=0;i<n;i++){const c=list[i],p=c.pd,f=c.p,s=c.s*.6,ps=this.pose(c),PQ=TAB[ps],k=p.first===undefined?1:1-exp(-dt*(ps==='curl'?16:ps==='stand'||ps==='flop'?11:6.5));p.first=0;
      for(let b=0;b<NB;b++)p.q[b].slerp(PQ[b],k);p.sp+=((SQ[ps]||1)-p.sp)*k;
      const wk=c.doing==='walk',D1=(a,v,r)=>p[a]+=(v-p[a])*(1-exp(-dt*r));D1('g',wk?1:0,8);D1('hy',f.hy*(ps==='back'||ps==='side'?.5:1),9);D1('hp',ps==='eat'?0:f.hp,9);D1('ht',f.ht,9);
      const g=p.g,run=cl((c.v-1.6)/1.6,0,1),w=f.phase*.8,add={};const A=(b,x,y,z)=>{const a=add[b]||(add[b]=[0,0,0]);a[0]+=x;a[1]+=y;a[2]+=z};
      if(g>.01){const am=25+15*run,leg=(L,m,S,o)=>{const u=w+o,sw=sin(u),lf=max(0,cos(u)),h=L==='leg';A(L+S,-sw*am*g*(h?1:.92),0,0);A(m+S,lf*(h?44:-40)*g*(1+run*.3),0,0);A((h?'foot':'hand')+S,(sw*am*.8+(h?-lf*30:lf*46))*g,0,0)},o=run>.5?[0,.4,PI,PI+.4]:[0,PI,PI*.5,PI*1.5];leg('leg','shin','L',o[0]);leg('leg','shin','R',o[1]);leg('arm','fore','L',o[2]);leg('arm','fore','R',o[3]);
        const wd=1.2-run;A('hips',run*9*sin(w+.6)*g,wd*7*sin(w)*g,wd*8*cos(w)*g);A('chest',-run*16*sin(w)*g,-wd*9*sin(w)*g,-wd*5*cos(w)*g);A('head',run*7*sin(w)*g+3*sin(w*2)*g*wd,0,-wd*5*cos(w+.4)*g)}
      A('chest',-1.6*sin(t*(f.eye===2?1.5:2.3)+p.ph),0,0);
      // しぐさ
      const dg=c.doing,T1=t+p.ph;let jaw='w';
      if(dg==='peck'){const m=sin(T1*9);A('head',2+3*m,0,2*sin(T1*1.3));A('foreL',-5*sin(T1*2.1),0,0);A('foreR',-5*sin(T1*2.1),0,0);jaw=m>0?'mm':'chew'}
      else if(ps==='back'||dg==='stretch'){for(const S of'LR'){const u=T1*(dg==='back'?9:2.6)+(S==='L'?0:PI);A('leg'+S,15*sin(u),0,0);A('shin'+S,12*cos(u),0,0);A('arm'+S,-10*sin(u+.8),0,0)}}
      else if(ps==='cheer'){for(const S of'LR'){A('arm'+S,14*sin(T1*15+(S==='L'?0:1)),0,0)}}else if(ps==='up'){A('armL',10*sin(T1*13),0,0);A('armR',-10*sin(T1*13),0,0)}
      else if(dg==='trip'){A('legL',8*sin(T1*14),0,0);A('legR',-8*sin(T1*14),0,0)}
      else if(dg==='air'){for(const S of'LR'){A('arm'+S,24*sin(T1*22+(S==='L'?0:PI)),0,0);A('leg'+S,18*sin(T1*22),0,0)}}
      else if(dg==='dizzy'){A('chest',8*sin(T1*4),0,10*cos(T1*4));A('head',8*cos(T1*4),0,12*sin(T1*4))}
      else if(dg==='pet'){A('chest',0,0,5*sin(T1*5));A('footL',10*sin(T1*8),0,0);A('footR',-10*sin(T1*8),0,0)}
      else if(dg==='pile'){A('chest',0,0,4*sin(T1*8));A('legL',8*sin(T1*7),0,0);A('legR',-8*sin(T1*7),0,0)}
      const hy=p.hy/DG,hp=p.hp/DG*.8;A('neck',hp*.3,hy*.35,0);A('head',hp*.5,hy*.55,p.ht/DG*.7);if(R()<dt*.25)p.ef=1;p.ef*=exp(-dt*4);const ef=p.ef*sin(t*38)*17;A('earL',0,0,ef);A('earR',0,0,-ef);
      // 骨
      for(let b=0;b<NB;b++){q1.copy(p.q[b]);const a=add[BN[b]];if(a)q1.multiply(qe(a[0],a[1],a[2],q2));if(b===0){if(f.tum)q1.premultiply(q2.setFromAxisAngle(X,f.tum));if(f.roll&&g<.3)q1.premultiply(q2.setFromAxisAngle(Z,f.roll*.6))}
        v1.copy(BL[b]);if(b===1||b===2)v1.multiplyScalar(p.sp);else if(b===3)v1.multiplyScalar(.5+.5*p.sp);const z=b===4?p.head:b===6||b===7?p.ear:1;LM[b].compose(v1,q1,sc.set(z,z,z));if(BP[b]>=0)LM[b].premultiply(LM[BP[b]])}
      const ce=LM[2].elements;let lo=1e9;for(const a of FT){const e=LM[a[0]].elements,r=BR[a[0]],y=e[1]*(a[1]-r.x)+e[5]*(a[2]-r.y)+e[9]*(a[3]-r.z)+e[13];if(y<lo)lo=y}
      const sq=cl(f.sq,-.3,.4);mR.makeRotationFromQuaternion(q1.setFromAxisAngle(Y,c.yaw));mR.scale(sc.set(s*(1+sq*.55),s*(1-sq),s*(1+sq*.55)));mR.setPosition(c.x,c.y,c.z);mR.multiply(mA.makeTranslation(-ce[12]*.5,-lo-.02,-ce[14]*.5));
      let o=i*TW*4;for(let b=0;b<NB;b++){LM[b].premultiply(mR);mA.multiplyMatrices(LM[b],IV[b]);const e=mA.elements;for(let r=0;r<3;r++){B[o++]=e[r];B[o++]=e[4+r];B[o++]=e[8+r];B[o++]=e[12+r]}}
      const P=p.patch;let ey=f.eye===1?EYE.happy:f.eye===2?EYE.sleep:f.eye===3?EYE.spin:f.blink>0?EYE.sleep:p.open<1?EYE.half:EYE.open;if(dg==='trip'&&ey!==3)ey=EYE.gyu;if(dg==='roll')ey=EYE.gyu;if(dg==='pile'&&f.eye===2)ey=EYE.gyu;
      if(f.open>.3)jaw='big';else if(dg==='air'||dg==='dizzy')jaw='o';else if(ey===EYE.happy||dg==='flap')jaw='smile';
      B[o++]=P[0];B[o++]=P[1];B[o++]=P[2];B[o++]=P[3];B[o++]=P[4];B[o++]=P[5];o+=2;B[o++]=p.fat+.006*sin(t*2.3+p.ph);B[o++]=p.fl;o+=2;B[o++]=ey;B[o++]=cl((f.hy-p.hy)*.12+sin(T1*.6)*.03,-.08,.08);B[o++]=cl(-f.hp*.08,-.05,.06);B[o++]=MOU[jaw];
      // 笹：両手のあいだに もつ
      if(ps==='eat'&&c.y<.1){const a=LM[10].elements,b=LM[13].elements;p.bk=min(1,(p.bk||0)+dt*5);v1.set((a[12]+b[12])/2,(a[13]+b[13])/2+.03*s,(a[14]+b[14])/2);v2.set(sin(c.yaw),0,cos(c.yaw));v1.addScaledVector(v2,.09*s);q1.setFromAxisAngle(Y,c.yaw).multiply(q2.setFromAxisAngle(Z,(p.sit<.5?-1:1)*(.95+.08*sin(T1*2.1)))).multiply(q2.setFromAxisAngle(X,.25));mA.compose(v1,q1,sc.setScalar(s*1.05*p.bk));this.bb.setMatrixAt(nb++,mA)}else p.bk=0;
      const dx=c.x-cam.x,dy=c.y+.4-cam.y,dz=c.z-cam.z;c.cd=Math.sqrt(dx*dx+dy*dy+dz*dz)+(c.vis===false?60:0);c.pi=i}
    this.tex.value.needsUpdate=true;this.bb.count=nb;this.bb.instanceMatrix.needsUpdate=true;
    const N=this.near;N.length=0;for(let i=0;i<n;i++)N.push(list[i]);N.sort((a,b)=>a.cd-b.cd);const put=(m,k,a,b)=>m.geometry.attributes.aI.setXY(k,a,b),end=(m,k)=>{m.geometry.instanceCount=k;m.visible=k>0;m.geometry.attributes.aI.needsUpdate=true};
    let h=0,l=0,z=0,w0=0;const kf=min(KF,Math.ceil(furK*KF/56)),far=N.length>kf?N[kf].cd:1e9;
    for(let i=0;i<n;i++){const c=N[i];put(this.sd,i,c.pi,0);if(c.vis===false)continue;if(i<8&&c.cd<7)put(this.hi,h++,c.pi,0);else put(this.lo,l++,c.pi,0);put(this.fc,w0,c.pi,0);put(this.ns,w0++,c.pi,0);
      if(i<kf){const fu=cl((far-c.cd)*1.6,0,1)*cl((14-c.cd)/3,0,1),ns=c.cd<5.5&&i<9?SH:4;if(fu>.02)for(let j=0;j<ns&&z<160;j++)put(this.sh,z++,c.pi,Math.round(fu*100)+(j+1)/ns*.9)}}
    end(this.hi,h);end(this.lo,l);end(this.sh,z);end(this.sd,n);end(this.fc,w0);end(this.ns,w0)}
}
const R=random;
