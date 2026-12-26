// ひよこの形と描画（ぜんぶ計算）。部品ごとに まとめて描く
import * as T from 'three';
export const MAX=200, K=56, L=10;
const paint=(g,hex)=>{const c=new T.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g};
function merge(gs){let P=[],N=[],C=[],I=[],o=0;for(const g0 of gs){const g=g0;const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color;P.push(...p.array);N.push(...n.array);C.push(...c.array);if(g.index)for(const i of g.index.array)I.push(i+o);else for(let i=0;i<p.count;i++)I.push(i+o);o+=p.count}
  const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(P,3));r.setAttribute('normal',new T.Float32BufferAttribute(N,3));r.setAttribute('color',new T.Float32BufferAttribute(C,3));r.setIndex(I);return r}
const HR=.238;
function tuftG(){const o=[];for(const[a,l,z]of[[-.55,.085,-.01],[0,.125,.01],[.6,.075,-.02]]){const g=new T.ConeGeometry(.019,l,6);g.translate(0,l/2,0);g.rotateZ(a);g.rotateX(-.25);g.translate(0,HR*.93,z);o.push(paint(g,'#ffffff'))}return merge(o)}
function shellG(){const g=new T.SphereGeometry(.17,22,7,0,Math.PI*2,0,1.25),p=g.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j);if(y<.17*Math.cos(1.25)+.004){const k=Math.round((Math.atan2(z,x)+Math.PI)/(Math.PI*2)*22);p.setY(j,y+(k&1?-.028:.026))}}g.computeVertexNormals();g.translate(0,HR*.80,-.015);return paint(g,'#fffaf0')}
function flowerG(){const o=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2,g=new T.SphereGeometry(.033,8,6);g.scale(1,.34,1);g.translate(Math.cos(a)*.036,0,Math.sin(a)*.036);o.push(paint(g,'#ffa3bd'))}const m=new T.SphereGeometry(.022,8,6);m.translate(0,.008,0);o.push(paint(m,'#ff8a1f'));const r=merge(o);r.rotateZ(-.55);r.translate(.11,HR*.91,.03);return r}
const onHead=(az,el,r=HR)=>new T.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(r);
function place(g,az,el,r){const p=onHead(az,el,r),m=new T.Matrix4().lookAt(p,new T.Vector3(),new T.Vector3(0,1,0));m.setPosition(p);g.applyMatrix4(m);return g}
const EA=.66,EE=.07;
function eyesOpen(){const o=[];for(const s of[-1,1]){const e=new T.SphereGeometry(.041,12,9);e.scale(1,1.12,.6);o.push(paint(place(e,EA*s,EE,HR+.003),'#231815'));
  const h=new T.SphereGeometry(.0135,7,5);h.translate(.011,.019,.024);o.push(paint(place(h,EA*s,EE,HR+.005),'#ffffff'));const k=new T.SphereGeometry(.007,6,4);k.translate(-.012,-.016,.024);o.push(paint(place(k,EA*s,EE,HR+.005),'#d9c7bb'))}return merge(o)}
function eyesArc(up){const o=[];for(const s of[-1,1]){const g=new T.TorusGeometry(.036,.0088,6,12,Math.PI);if(!up)g.rotateZ(Math.PI);g.translate(0,up?-.012:.014,.006);o.push(paint(place(g,EA*s,EE,HR+.004),'#3a2620'))}return merge(o)}
function eyesSpin(){const o=[];for(const s of[-1,1]){const pts=[];for(let i=0;i<=34;i++){const a=i/34*Math.PI*4.6,r=.006+.044*i/34;pts.push(new T.Vector3(Math.cos(a)*r*s,Math.sin(a)*r,.006))}
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts),50,.0062,5);o.push(paint(place(g,EA*s,EE,HR+.005),'#3a2620'))}return merge(o)}
function beak(lower){const g=new T.SphereGeometry(.052,12,8);const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=Math.max(0,z/.052);x*=1.05-.62*f*f;y*=lower?(y>0?.08:.42):(y<0?.08:.74);z*=lower?1.02:1.42;p.setXYZ(i,x,y,z)}g.computeVertexNormals();return paint(g,lower?'#ee8420':'#ff9d2e')}
function leg(){const o=[],c='#f58a2a';const s=new T.CylinderGeometry(.0165,.0165,.15,7);s.translate(0,-.075,0);o.push(paint(s,c));
  for(const a of[-.55,0,.55,Math.PI]){const l=a===Math.PI?.045:.088,t=new T.CapsuleGeometry(.0165,l,3,6);t.rotateX(Math.PI/2);t.translate(0,0,l/2);t.rotateY(a);t.translate(0,-.15,0);o.push(paint(t,c))}return merge(o)}
function wing(){const g=new T.SphereGeometry(1,12,9),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=.5+.5*-z;x*=.062;y=y*.095*(1-.35*k)-.05*k*0;z=z*.15-.085;p.setXYZ(i,x,y,z)}g.computeVertexNormals();return g}
function ball(seg,r,sx,sy,sz){const g=new T.IcosahedronGeometry(r,seg);g.scale(sx,sy,sz);
  const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const v=new T.Vector3(p.getX(i)/sx/sx,p.getY(i)/sy/sy,p.getZ(i)/sz/sz).normalize();n.setXYZ(i,v.x,v.y,v.z)}return g}

export const FUR=`float h3(vec3 p){p=fract(p*.3183099+vec3(.1,.27,.43));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void fc(vec3 q,vec3 o,inout float b){vec3 k=floor(q+o);vec3 j=vec3(h3(k),h3(k+7.1),h3(k+13.7));float d=length(q-k-.2-.6*j);b=max(b,(.55+.45*h3(k+3.3))*(1.-d*1.15));}
float fl(vec3 q){float b=0.;fc(q,vec3(-.5,-.5,-.5),b);fc(q,vec3(-.5,-.5,.5),b);fc(q,vec3(-.5,.5,-.5),b);fc(q,vec3(-.5,.5,.5),b);fc(q,vec3(.5,-.5,-.5),b);fc(q,vec3(.5,-.5,.5),b);fc(q,vec3(.5,.5,-.5),b);fc(q,vec3(.5,.5,.5),b);return b;}`;
export const U={rim:{value:new T.Color('#fff3c0')},rimA:{value:.55},t:{value:0},glow:{value:.2}};
function fluff(head,shell){const m=new T.MeshLambertMaterial({color:'#fff'});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uRim:U.rim,uRimA:U.rimA,uT:U.t,uGlow:U.glow});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec2 aH;attribute vec2 aM;varying vec2 vM;varying vec3 vD;varying float vH;varying float vK;uniform float uT;`).replace('#include <begin_vertex>',`vec3 transformed=position;vD=normalize(position);vM=aM;vH=0.;vK=aH.y;
${shell?`vH=aH.x;float ln=.046*aH.y;${head?'{vec3 a=vec3(abs(vD.x),vD.yz);ln*=mix(.12,1.,smoothstep(.16,.42,length(a-vec3(.612,.07,.787))))*mix(.25,1.,smoothstep(.16,.5,length(a-vec3(0.,-.09,1.))));}':''}transformed+=normal*ln*vH+vec3(0.,-.34,-.12)*ln*vH*vH;transformed+=vec3(sin(uT*2.1+position.y*9.),0.,cos(uT*1.7+position.x*8.))*.05*ln*vH;`:''}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vM;varying vec3 vD;varying float vH;varying float vK;uniform vec3 uRim;uniform float uRimA;uniform float uGlow;
${FUR}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
vec3 D=normalize(vD);float fu=1.;
${shell?`fu=fl(D*${head?'19.':'22.'});if(fu<vH*.70+.05)discard;`:''}
vec3 base=diffuseColor.rgb;
float low=smoothstep(.35,-.75,D.y${head?'+(1.-smoothstep(.1,.95,D.z))*.35':''});
diffuseColor.rgb=mix(base*vec3(1.,.93,.72),mix(base,vec3(1.,.97,.80),.55),low);
${head?`float ck=min(length(D-normalize(vec3(.80,-.22,.62))),length(D-normalize(vec3(-.80,-.22,.62))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.47,.33),.50*(1.-smoothstep(.10,.30,ck)));`:''}
vec3 dk=base*vec3(.46,.34,.27);
if(vM.x>.5&&vM.x<1.5){float top=smoothstep(.05,.45,D.y-D.z*.55);float w=sin(D.z*3.+vM.y*6.)*.05;float st=max(1.-smoothstep(.06,.12,abs(D.x+w)),1.-smoothstep(.07,.13,abs(abs(D.x+w)-.42)));diffuseColor.rgb=mix(diffuseColor.rgb,dk,st*top*.9);}
else if(vM.x>1.5&&vM.x<2.5){vec3 o=normalize(vec3(sin(vM.y*40.)*.9,.55+.4*sin(vM.y*17.),-.35+.6*sin(vM.y*29.)));diffuseColor.rgb=mix(diffuseColor.rgb,dk,1.-smoothstep(.45,.62,length(D-o)+.07*sin(D.x*17.)*sin(D.z*19.)));}
else if(vM.x>2.5){float cp=${head?'smoothstep(.34,.48,D.y-.35*D.z+.05*sin(D.x*13.))':'smoothstep(.3,.55,D.y-D.z*.6)'};diffuseColor.rgb=mix(diffuseColor.rgb,dk,cp*.85);}
${shell?'diffuseColor.rgb*=.88+.16*vH;':'diffuseColor.rgb*=mix(1.,.90,vK);'}`)
    .replace('#include <opaque_fragment>',`float fr=clamp(1.-dot(normalize(vViewPosition),normal),0.,1.);
outgoingLight+=diffuseColor.rgb*uGlow;outgoingLight+=uRim*pow(fr,2.6)*uRimA*(.35+.65*smoothstep(-.4,.7,normal.y));
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'fl'+head+shell;return m}
const inst=(g,m,n,sh,sc)=>{const o=new T.InstancedMesh(g,m,n);o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;o.castShadow=!!sh;o.receiveShadow=sc!==0;o.count=0;return o};
const M=()=>new T.Matrix4(),q=new T.Quaternion(),q2=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),sc=new T.Vector3(),one=new T.Vector3(1,1,1),X=new T.Vector3(1,0,0);
const root=M(),A=M(),B=M(),H=M(),R=M(),Z=M().makeScale(0,0,0);
const NX=(x,y,z)=>(e.set(x,y,z,'YXZ'),q.setFromEuler(e));
export class Chicks{
  constructor(scene){this.g=new T.Group();scene.add(this.g);
    const aH=(g,n)=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*2),2);a.setUsage(T.DynamicDrawUsage);g.setAttribute('aH',a);return a};
    const bg=ball(4,.30,1,.96,1.08),hg=ball(4,HR,1,.97,.98),plain=new T.MeshLambertMaterial({vertexColors:true}),eyeM=new T.MeshBasicMaterial({vertexColors:true});
    this.body=inst(bg,fluff(false,false),MAX,1);this.head=inst(hg,fluff(true,false),MAX,1);this.aB=aH(bg,MAX);this.aHd=aH(hg,MAX);
    const wg=wing();this.wing=inst(wg,fluff(false,false),MAX*2);aH(wg,MAX*2);
    this.legs=inst(leg(),plain,MAX*2);this.bu=inst(beak(false),plain,MAX);this.bl=inst(beak(true),plain,MAX);
    this.eyes=[eyesOpen(),eyesArc(true),eyesArc(false),eyesSpin()].map(g=>inst(g,eyeM,MAX,0,0));
    const mk=(g,n)=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*2),2);a.setUsage(T.DynamicDrawUsage);g.setAttribute('aM',a);return a};
    this.mB=mk(bg,MAX);this.mHd=mk(hg,MAX);mk(wg,MAX*2);
    this.tuft=inst(tuftG(),new T.MeshLambertMaterial({vertexColors:true}),MAX,0,0);const hm=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:'#3a352c'});this.hat=[inst(shellG(),hm,MAX,0,0),inst(flowerG(),hm,MAX,0,0)];this.g.add(this.tuft,...this.hat);
    const sb=ball(3,.30,1,.96,1.08),sh=ball(3,HR,1,.97,.98);this.sB=inst(sb,fluff(false,true),K*L);this.sH=inst(sh,fluff(true,true),K*L);this.aSB=aH(sb,K*L);this.aSH=aH(sh,K*L);this.mSB=mk(sb,K*L);this.mSH=mk(sh,K*L);
    const bc=document.createElement('canvas');bc.width=bc.height=64;const x=bc.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(20,40,40,.55)');gr.addColorStop(.45,'rgba(20,40,40,.28)');gr.addColorStop(1,'rgba(20,40,40,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
    const pg=new T.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);this.blob=inst(pg,new T.MeshBasicMaterial({map:new T.CanvasTexture(bc),transparent:true,depthWrite:false}),MAX,0,0);this.blob.renderOrder=-1;
    this.g.add(this.blob,this.body,this.head,this.wing,this.legs,this.bu,this.bl,...this.eyes,this.sB,this.sH);this.near=[]}
  // c: x y z yaw s, p:{pitch,roll,tum,sq,hy,hp,ht,tuck,wing,flap,leg,phase,eye,open,peck}
  draw(list,cam,furK){const n=list.length,ec=[0,0,0,0];
    // 近い子だけ ふわふわの毛をはやす
    const near=this.near;near.length=0;for(let i=0;i<n;i++){const c=list[i],dx=c.x-cam.x,dy=c.y+.4-cam.y,dz=c.z-cam.z;c.cd=Math.sqrt(dx*dx+dy*dy+dz*dz)+(c.vis===false?60:0);near.push(c)}
    near.sort((a,b)=>a.cd-b.cd);const kn=Math.min(furK,n),far=kn<n?near[kn].cd:1e9;for(let i=0;i<n;i++)near[i].fur=0;for(let i=0;i<kn;i++)near[i].fur=Math.min(1,Math.max(0,(far-near[i].cd)*1.6))*Math.min(1,Math.max(0,(11-near[i].cd)/2.5));
    let si=0,tn=0;const hn=[0,0];
    for(let i=0;i<n;i++){const c=list[i],p=c.p,s=c.s,tk=p.tuck,low=.12*tk;
      const sy=1-p.sq,sx=1+p.sq*.55;
      root.makeTranslation(c.x,c.y,c.z);root.multiply(A.makeRotationFromQuaternion(NX(0,c.yaw,0)));root.multiply(A.makeScale(s*sx,s*sy,s*sx));
      const piv=.413-low-.11*p.lie;A.makeTranslation(0,piv+p.bob,0);root.multiply(A);
      if(p.tum){q2.setFromAxisAngle(v.set(c.tax,0,c.taz),p.tum);root.multiply(A.makeRotationFromQuaternion(q2))}
      root.multiply(A.makeRotationFromQuaternion(NX(p.pitch,0,p.roll)));
      B.copy(root).multiply(A.makeScale(c.fat,1,.5+.5*c.fat));this.body.setMatrixAt(i,B);this.mB.setXY(i,c.mark,c.seed);this.mHd.setXY(i,c.mark,c.seed);this.aB.setXY(i,0,c.fur);this.aHd.setXY(i,0,c.fur);
      // あたま
      const hx=p.peck;H.copy(root);H.multiply(A.makeTranslation(0,.30-.11*tk-.10*hx,.095+.03*tk+.10*hx));H.multiply(A.makeRotationFromQuaternion(NX(p.hp+hx*.75,p.hy,p.ht)));H.multiply(A.makeScale(c.hs,c.hs,c.hs));
      if(c.tuft&&c.hat!==1){this.tuft.setMatrixAt(tn,B.copy(H).multiply(A.makeScale(1,c.tuft,1)).multiply(A.makeTranslation(0,HR*(1/c.tuft-1)*.93,0)));this.tuft.setColorAt(tn++,c.col)}
      if(c.hat){const h=c.hat-1;this.hat[h].setMatrixAt(hn[h]++,H)}
      this.head.setMatrixAt(i,H);
      B.copy(H).multiply(A.makeTranslation(0,-.018,.222));this.bu.setMatrixAt(i,B);
      B.copy(H).multiply(A.makeTranslation(0,-.022,.215)).multiply(A.makeRotationX(p.open*.75));this.bl.setMatrixAt(i,B);
      const E=p.eye;this.eyes[E].setMatrixAt(ec[E]++,p.blink>0&&E===0?(B.copy(H).multiply(A.makeScale(1,.12,1)).multiply(M0)):H);
      // はね・あし
      for(let k=0;k<2;k++){const d=k?1:-1;B.copy(root).multiply(A.makeTranslation(d*.300*c.fat,.05,.08));B.multiply(A.makeRotationFromQuaternion(NX(-.32+p.wing*.35,d*.16,d*(p.wing*1.25+.10))));this.wing.setMatrixAt(i*2+k,B);
        const ph=p.phase+(k?Math.PI:0),l=Math.max(.02,1-tk);B.copy(root).multiply(A.makeTranslation(d*.105,-.25,.01));B.multiply(A.makeRotationX(-p.pitch*p.keep-Math.sin(ph)*p.leg)).multiply(A.makeTranslation(0,Math.max(0,Math.cos(ph))*p.leg*.055+tk*.09,0));B.multiply(A.makeScale(1,l,Math.max(.4,l)));this.legs.setMatrixAt(i*2+k,B)}
      const up=Math.max(0,1-c.y*.55),bs=(.86+.1*tk)*s*(.6+.4*up);B.makeScale(bs,1,bs);B.setPosition(c.x,.012+i*.00002,c.z);if(c.y>1.6)B.copy(Z);this.blob.setMatrixAt(i,B);
      if(c.fur>.01&&si<K){for(let l=0;l<L;l++){const j=si*L+l;this.sB.setMatrixAt(j,B.copy(root).multiply(A.makeScale(c.fat,1,.5+.5*c.fat)));this.mSB.setXY(j,c.mark,c.seed);this.mSH.setXY(j,c.mark,c.seed);this.sH.setMatrixAt(j,H);this.aSB.setXY(j,(l+1)/L,c.fur);this.aSH.setXY(j,(l+1)/L,c.fur);this.sB.setColorAt(j,c.col);this.sH.setColorAt(j,c.col)}si++}
    }
    for(const m of[this.body,this.head,this.bu,this.bl,this.blob]){m.count=n;m.instanceMatrix.needsUpdate=true}
    for(const m of[this.wing,this.legs]){m.count=n*2;m.instanceMatrix.needsUpdate=true}
    this.eyes.forEach((m,k)=>{m.count=ec[k];m.instanceMatrix.needsUpdate=true});
    this.aB.needsUpdate=this.aHd.needsUpdate=this.mB.needsUpdate=this.mHd.needsUpdate=this.mSB.needsUpdate=this.mSH.needsUpdate=true;
    this.tuft.count=tn;this.tuft.instanceMatrix.needsUpdate=true;if(this.tuft.instanceColor)this.tuft.instanceColor.needsUpdate=true;this.hat.forEach((m,k)=>{m.count=hn[k];m.instanceMatrix.needsUpdate=true});
    for(const m of[this.sB,this.sH]){m.count=si*L;m.visible=si>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}this.aSB.needsUpdate=this.aSH.needsUpdate=true}
  colors(list){list.forEach((c,i)=>{this.body.setColorAt(i,c.col);this.head.setColorAt(i,c.col);this.wing.setColorAt(i*2,c.col2);this.wing.setColorAt(i*2+1,c.col2)});for(const m of[this.body,this.head,this.wing])if(m.instanceColor)m.instanceColor.needsUpdate=true}
}
const M0=M().makeTranslation(0,HR*.07*7,0);
