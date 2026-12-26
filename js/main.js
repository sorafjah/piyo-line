import * as T from 'three';
import {Chicks,U,K} from './chick.js';
import {Flock,AN} from './flock.js';
import {World,MOODS} from './world.js';
import {Fx} from './fx.js';
import {Sound} from './audio.js';
import {ORDER,NAME} from './shapes.js';
const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),TEST=Q.has('test');
const store={get(k,d){try{const v=localStorage.getItem('hiyoko-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('hiyoko-'+k,JSON.stringify(v))}catch(e){}}};
const cl=(x,a,b)=>x<a?a:x>b?b:x,damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),R=Math.random;
const cv=$('cv');let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:TEST})}catch(e){$('load').textContent='この端末では 3Dの画面を 出せませんでした';throw e}
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,160),lite=Math.min(screen.width,screen.height)<700;
const world=new World(scene,lite),chicks=new Chicks(scene),rend={chick:chicks},fx=new Fx(scene),snd=new Sound();
let mood=cl(store.get('mood',0),0,3);const NUM={chick:[40,100,180],sheep:[30,60,110],panda:[20,40,70],mix:[30,60,110]},UNIT={chick:'羽',sheep:'匹',panda:'頭',mix:'匹'},WHO={chick:'ひよこ',sheep:'ひつじ',panda:'パンダ',mix:'みんな'};let kind=store.get('who','mix'),ni=cl(store.get('n',1),0,2);if(!NUM[kind])kind='mix';if(Q.has('who'))kind=Q.get('who');let num=NUM[kind][ni];
if(Q.has('mood'))mood=+Q.get('mood');if(Q.has('num'))num=+Q.get('num');
const flock=new Flock({colors:()=>chicks.colors(flock.list.filter(c=>c.an==='chick')),born:c=>rend[c.an].born?.(c,c.young),fx:(k,c)=>fx.add(k,c),sound:(k,c,l)=>snd.ev(k,c,l),done:o=>{fx.add('ring',o);for(let i=0;i<6;i++){const c=flock.list[R()*flock.list.length|0];fx.add(R()<.5?'heart':'note',c)}snd.ev('done');lastDone=o}});
let lastDone=null;
// 指でかいた線（こぼした あわつぶ）
const DN=420,dotG=new T.CircleGeometry(.055,10);dotG.rotateX(-Math.PI/2);const dots=new T.InstancedMesh(dotG,new T.MeshBasicMaterial({color:'#fff'}),DN);dots.frustumCulled=false;dots.count=0;scene.add(dots);let D=[],dm=new T.Matrix4();
const dot=(x,z)=>{if(D.length>=DN)D.shift();D.push({x:x+(R()-.5)*.05,z:z+(R()-.5)*.05,k:0,off:0,s:.8+R()*.5})};
function dotStep(dt,keep){D=D.filter(d=>{if(keep)d.off=0;else d.off+=dt;d.k=d.off>1.1?d.k-dt*2.5:Math.min(1,d.k+dt*7);return d.k>0});D.forEach((d,i)=>{const s=Math.max(.001,d.k*d.s);dm.makeScale(s,1,s);dm.setPosition(d.x,.016,d.z);dots.setMatrixAt(i,dm)});dots.count=D.length;dots.instanceMatrix.needsUpdate=true;dots.material.color.set(world.m.trail)}
// ---- カメラ ----
const VF=34*Math.PI/180;let W=1,H=1,asp=1,view={x:0,y:.3,z:0,d:20,p:1,w:0},Z=1,px=0,pz=0,idle=0,close=null,closeT=0,auto=false,running=false,dpr=1;
function resize(){W=innerWidth;H=innerHeight;asp=W/H;dpr=Math.min(devicePixelRatio||1,quality);ren.setPixelRatio(dpr);ren.setSize(W,H,false);cam.aspect=asp;cam.updateProjectionMatrix();fx.u.h.value=H*dpr*.5;bounds()}
let quality=2;
const fit=(hw,hd,p)=>Math.max(hw/(Math.tan(VF/2)*asp),hd*Math.sin(p)/Math.tan(VF/2)*1.12+hd*Math.cos(p)*.5);
function bounds(){const k=Math.sqrt(Math.max(.45,num*({chick:1,sheep:1.4,panda:1.72,mix:1.3}[kind])/100));if(asp<1){flock.bx=4.1*k;flock.bz=Math.min(6.6,3.6/asp)*k}else{flock.bz=4*k;flock.bx=Math.min(7.4,3.7*asp)*k}flock.cz=asp<1?-.2:.0}
function goal(dt){const g={x:0,y:.25,z:flock.cz,d:0,p:.98,w:0,k:2.2};const m=flock.mode;
  if(m==='shape'){g.p=1.2;const st=flock.strokes.length&&!flock.key;g.d=st?fitR(Math.max(flock.bx+.4,flock.ex),Math.max(flock.bz,flock.ez),1.2,camW):fit(Math.max(flock.ex+.25,2.6),flock.ez+(asp<1?.35:.95),g.p);
    if(flock.done&&!G){const t=flock.done;if(t>5.2&&t<11&&lastDone){const u=lastDone;g.x=u.x;g.z=u.z;g.y=.45;g.d=5.2;g.p=.42;g.w=.25*Math.sin(t*.5);g.k=1.5}}}
  else{g.d=fitR(flock.bx+.45,flock.bz+.2,g.p,camW);
    if(m==='hold'){g.p=.52;g.d=Math.max(9.5,g.d*.72);g.x=flock.hx*.4;g.z=flock.hz*.45;g.y=.6*flock.rk;g.k=2}if(m==='spin')g.p=1.12;
    if(close){const c=close;g.x=c.x;g.z=c.z;g.y=.42*c.s+c.y*.5;g.d=(asp<1?4.3:3.5)*(.55+.6*c.s);g.p=.30;g.w=closeW+.14*Math.sin(closeT*.35);g.k=1.6}}
  if(!running)g.d*=H>W?1.3:1.75;if(Z<.98||Z>1.02){const q=cl((1-Z)/.7,0,1);g.d*=Z;g.x+=px;g.z+=pz;g.p=g.p*(1-q)+.34*q;g.k=9}
  if(!close&&running){g.w+=camW;g.p=cl(g.p+camP,.2,1.46)}
  return g}
let closeW=0,camW=0,camP=0;
const TAU=Math.PI*2,wrap=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
// 画面の 右u・手前v を 地面の x,z に
const s2g=(u,v,w)=>[u*Math.cos(w)+v*Math.sin(w),-u*Math.sin(w)+v*Math.cos(w)];
// 回しても はみ出さない距離
const fitR=(hx,hz,p,w)=>{const c=Math.abs(Math.cos(w)),s=Math.abs(Math.sin(w));return Math.min(fit(c*hx+s*hz,s*hx+c*hz,p),fit(hx,hz,p)*1.16)};
function normW(){const k=Math.round(camW/TAU)*TAU;camW-=k;view.w-=k}
function camStep(dt){const g=goal(dt),k=G&&!G.pet&&G.kind!=='hold'?(g.k<5?5:g.k):g.k;for(const a of['x','y','z','p','w'])view[a]=damp(view[a],g[a],k,dt);view.d=Math.exp(damp(Math.log(view.d),Math.log(g.d),k,dt));
  const{x,y,z,d,p,w}=view,sh=(running?(H>W?.02:.055):(H>W?.165:.14))*d*Math.tan(VF/2)*2;
  cam.position.set(x+Math.sin(w)*Math.cos(p)*d,y+Math.sin(p)*d,z+Math.cos(w)*Math.cos(p)*d);cam.lookAt(x,y,z);cam.translateY(-sh);cam.updateMatrixWorld();world.look(w);scene.fog.near=d*1.25+3;scene.fog.far=d*1.6+38;flock.camYaw=w}
function pickClose(){const c=flock.list.filter(c=>c.st===''&&Math.hypot(c.x,c.z)<flock.bz*.85);const cam1=(c,w,k)=>[c.x+Math.sin(w)*k,c.z+Math.cos(w)*k];let bs=1e9;close=flock.list[0];for(let i=0;i<24&&c.length;i++){const q=c[R()*c.length|0];let y=((q.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,sc=Math.max(0,Math.abs(y)-.9)*3+R();y=cl(y,-.8,.8)+(R()<.5?-1:1)*(.3+R()*.55);for(const o of flock.list){if(o===q)continue;for(const k of[.7,1.4,2.2,3]){const[a,b]=cam1(q,y,k);if(Math.hypot(o.x-a,o.z-b)<.62*flock.rk)sc+=k<1?3:2}}if(sc<bs){bs=sc;close=q;closeW=y}}closeT=0}
// 触っていないとき：近くで見る → ひとりでに何かする
let autoT=0,autoK='',autoN=0;
function clear(dt){if(!close||view.d>7)return;const s=Math.sin(view.w),c=Math.cos(view.w);for(const o of flock.list){if(o===close||o.st!=='')continue;const dx=o.x-close.x,dz=o.z-close.z,f=dx*s+dz*c,l=dx*c-dz*s;if(f>.5&&f<4.2*flock.rk&&Math.abs(l)<.75*flock.rk+f*.05){const d=(l<0?-1:1)*dt*.55;o.x+=c*d;o.z-=s*d;if(o.act!=='sleep'&&o.act!=='walk'){o.act='walk';o.mate=null;o.at=2;o.tx=o.x+c*Math.sign(d)*1.2;o.tz=o.z-s*Math.sign(d)*1.2}}}}
function director(dt){clear(dt);if(!running){close=null;if(flock.mode==='free'&&(idle+=dt)>3.5){idle=0;nextShape(true)}return}if(G){idle=0;if(!G.pet)close=null;auto=false;return}idle+=dt;
  if(auto){autoT-=dt;if(autoK==='spin')flock.spin(0,flock.cz,4.6);if(autoT<0){auto=false;idle=0;if(autoK==='spin')flock.unspin();else if(autoK==='hold')unhold()}return}
  if(flock.mode!=='free'||Z<.98){close=null;if(flock.mode!=='free')idle=0;return}
  if(idle>6&&idle<24){closeT+=dt;if(!close||closeT>8.5||(close.st==='roll'))pickClose();if(R()<dt*.09){close.stare=1.3;close.see=R()*.8-.4}}
  else if(idle>=24){close=null;autoN++;const k=autoN%4;if(k===2){auto=true;autoK='spin';autoT=6}else if(k===0){auto=true;autoK='hold';autoT=6.5;flock.hold(0,flock.cz)}else{nextShape(true)}idle=0}}
function unhold(){const L=flock.list;flock.free();for(const c of L)if(c.ty>0||c.y>.1){const a=Math.atan2(c.z-flock.hz,c.x-flock.hx)+(R()-.5);c.ty=0;if(R()<.6){flock.ball(c,Math.cos(a),Math.sin(a),1.4+R()*2.4)}else{c.vx=Math.cos(a)*1.5;c.vz=Math.sin(a)*1.5;c.vy=1}}snd.ev('whoosh')}
// ---- ゆび ----
let G=null,P=new Map(),pinch=null,strokes=[],lastUp=-9,now=0;const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),nd=new T.Vector2(),hit=new T.Vector3(),pv=new T.Vector3();
const gnd=(x,y,h=0)=>{nd.set(x/W*2-1,1-y/H*2);ray.setFromCamera(nd,cam);pl.constant=-h;const r=ray.ray.intersectPlane(pl,hit);if(!r)return[0,0];return[cl(hit.x,-12,12),cl(hit.z,-14,12)]};
function pick(x,y){let b=null,bd=1e9;for(const c of flock.list){pv.set(c.x,c.y+.42*c.s,c.z).project(cam);const sx=(pv.x+1)/2*W,sy=(1-pv.y)/2*H,d=cam.position.distanceTo(pv.set(c.x,c.y+.4,c.z)),r=.42*c.s/(d*Math.tan(VF/2))*H/2;const q=Math.hypot(x-sx,y-sy);if(q<r*1.1&&r>34&&d<bd){bd=d;b=c}}return b}
function down(id,x,y){if(!running)return;snd.start();P.set(id,[x,y]);if(P.size===2){if(G&&G.kind==='trace')flock.free();else if(G&&G.kind==='hold')flock.free();G=null;const a=[...P.values()],m=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2];normW();pinch={d:Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),a:Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]),z:Z,m,px,pz,at:gnd(...m),x:view.x,zz:view.z,w:camW,p:camP,turn:false,tilt:false};auto=false;return}if(P.size>2)return;
  const c=pick(x,y),w=gnd(x,y);idle=0;auto=false;hideTip();G={id,x,y,cx:x,cy:y,t:now,w0:w,w,pts:[],kind:'',mx:0,hd:null,turn:0,om:0,pet:null};
  if(c&&view.d<8&&c.st===''){G.pet=c;G.kind='pet';c.vx=c.vz=0;c.act='stand';c.at=2;G.ph=0;return}
  close=null;if(now-lastUp<1.25&&strokes.length&&flock.mode==='shape'&&!flock.done){G.add=true}}
function move(id,x,y){if(!P.has(id))return;P.set(id,[x,y]);if(pinch&&P.size===2){const a=[...P.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),m=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2];
    // ひろげる＝近く、ひねる＝まわす、2本そろえて上下＝高さ
    Z=cl(pinch.z*pinch.d/Math.max(20,d),.2,1.15);const t=cl((pinch.z-Z)/pinch.z*1.7,0,1);px=cl(pinch.px+(pinch.at[0]-pinch.x-pinch.px)*t,-6,6);pz=cl(pinch.pz+(pinch.at[1]-pinch.zz-pinch.pz)*t,-6,6);if(Z>.98){px=pz=0}
    const da=wrap(Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0])-pinch.a);if(!pinch.turn&&Math.abs(da)>.14){pinch.turn=true;pinch.a+=da>0?.14:-.14}if(pinch.turn)camW=pinch.w+wrap(Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0])-pinch.a)*1.3;
    const dy=m[1]-pinch.m[1];if(!pinch.tilt&&Math.abs(dy)>22&&Math.abs(dy)>Math.abs(d-pinch.d)*.6){pinch.tilt=true;pinch.m[1]+=dy>0?22:-22}if(pinch.tilt)camP=cl(pinch.p+(m[1]-pinch.m[1])*.006,-.9,.55);
    close=null;idle=0;return}
  if(!G||G.id!==id)return;G.mx=Math.max(G.mx,Math.hypot(x-G.x,y-G.y));const dx=x-G.cx,dy=y-G.cy,l=Math.hypot(dx,dy);
  if(l>3){const h=Math.atan2(dy,dx);if(G.hd!=null&&l>4){let q=h-G.hd;q=((q+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;if(Math.abs(q)<1.9)G.pts.push([now,q])}G.hd=h;G.cx=x;G.cy=y;G.lm=now}
  if(G.pet){const p=pv.set(G.pet.x,.5,G.pet.z).project(cam);G.pet.px=cl((x-(p.x+1)/2*W)/60,-1,1);if(G.mx>130&&Math.hypot(x-(p.x+1)/2*W,y-(1-p.y)/2*H)>120){G.pet=null;G.kind='';G.t=now;close=null;G.mx=20}return}}
function hand(dt){if(!G)return;const g=G,t=now-g.t;
  if(g.pet){const c=g.pet;c.pet=.25;c.vx=c.vz=0;c.at=Math.max(c.at,1.5);c.act='stand';g.ph-=dt;if(g.ph<0){g.ph=.55;fx.add('heart',c);flock.say(c,1);c.p.sqv+=2}return}
  const w=g.w=gnd(g.cx,g.cy,.0);
  if(!g.kind){if(g.mx>9&&t>.17){g.kind=g.add?'add':'trace';g.path=[g.w0];if(!g.add){strokes=[];flock.follow(...g.w0);snd.ev('tap')}}else if(g.mx<=9&&t>.34){g.kind='hold';strokes=[];flock.hold(...w);snd.ev('tap')}else return}
  if(g.kind==='hold'){flock.hx=damp(flock.hx,w[0],7,dt);flock.hz=damp(flock.hz,w[1],7,dt);return}
  while(g.pts.length&&now-g.pts[0][0]>2.3)g.pts.shift();const tn=g.pts.reduce((a,p)=>a+p[1],0),rec=g.pts.filter(p=>now-p[0]<.35).reduce((a,p)=>a+p[1],0)/.35;g.om=damp(g.om,rec,6,dt);
  if(g.kind==='trace'&&Math.abs(tn)>Math.PI*2*1.65){g.kind='spin';g.sp=[];D.forEach(d=>d.off=2)}
  if(g.kind==='spin'){g.sp.push(w);if(g.sp.length>50)g.sp.shift();let x0=99,x1=-99,z0=99,z1=-99;for(const q of g.sp){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);z0=Math.min(z0,q[1]);z1=Math.max(z1,q[1])}flock.spin((x0+x1)/2,(z0+z1)/2,g.om*.75);return}
  const l=g.path.at(-1),d=Math.hypot(w[0]-l[0],w[1]-l[1]);if(d>.16){const n=Math.floor(d/.19)||1;for(let i=1;i<=n;i++)dot(l[0]+(w[0]-l[0])*i/n,l[1]+(w[1]-l[1])*i/n);g.path.push(w);if(g.kind==='trace')flock.lead(...w)}}
function up(id,cancel){P.delete(id);if(pinch){if(P.size<2)pinch=null;if(P.size===0&&Z>.93){Z=1;px=pz=0}idle=0;return}const g=G;if(!g||g.id!==id)return;G=null;idle=0;const t=now-g.t;snd.start();
  if(g.pet)return;if(cancel){if(g.kind==='spin')flock.unspin();else if(g.kind)flock.free();return}
  if(g.kind==='hold')return unhold();if(g.kind==='spin')return flock.unspin();
  const dx=g.w[0]-g.w0[0],dz=g.w[1]-g.w0[1],px2=Math.hypot(g.cx-g.x,g.cy-g.y);
  if(t<.36&&px2>45&&!g.add){D.forEach(d=>d.off=2);const w=gnd(g.cx,g.cy);flock.sweep(...g.w0,w[0]-g.w0[0],w[1]-g.w0[1],cl(px2/t/150,4,7.5));strokes=[];return}
  if(!g.kind){if(g.mx<=14){const c=pick(g.x,g.y);flock.tap(...g.w0);snd.ev('tap')}return}
  const p=smooth(g.path);let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(l<(g.add?.4:1.4)){if(!g.add)flock.free();return}
  if(Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.9&&l>5)p.push(p[0]);strokes.push(p);lastUp=now;flock.strokesTo(strokes)}
function smooth(p){for(let k=0;k<2;k++)p=p.map((q,i)=>i&&i<p.length-1?[(p[i-1][0]+q[0]*2+p[i+1][0])/4,(p[i-1][1]+q[1]*2+p[i+1][1])/4]:q);return p}
let rot=null;
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}if(e.button===2){rot=[e.clientX,e.clientY,camW,camP];close=null;idle=0;return}down(e.pointerId,e.clientX,e.clientY)});
cv.addEventListener('pointermove',e=>{if(rot){camW=rot[2]+(e.clientX-rot[0])*.008;camP=cl(rot[3]+(e.clientY-rot[1])*.005,-.9,.55);idle=0;return}const L=e.getCoalescedEvents?e.getCoalescedEvents():[];if(L.length>1&&L.length<40)for(const q of L)move(e.pointerId,q.clientX,q.clientY);else move(e.pointerId,e.clientX,e.clientY)});
cv.addEventListener('pointerup',e=>{if(rot){rot=null;normW();return}up(e.pointerId)});cv.addEventListener('pointercancel',e=>{rot=null;up(e.pointerId,true)});
cv.addEventListener('wheel',e=>{e.preventDefault();Z=cl(Z*Math.exp(e.deltaY*.0012),.2,1.15);if(Z>.97){Z=1;px=pz=0}close=null;idle=0},{passive:false});
for(const k of['touchstart','touchmove','gesturestart','contextmenu'])document.addEventListener(k,e=>{if(e.target===cv||k==='gesturestart'||k==='contextmenu')e.preventDefault()},{passive:false});
// ---- ボタン ----
let si=0,tipT;const tip=(s,ms=1500)=>{const t=$('tip');t.textContent=s;t.classList.add('on');clearTimeout(tipT);tipT=setTimeout(hideTip,ms)},hideTip=()=>$('tip').classList.remove('on');
function nextShape(quiet){const k=ORDER[si++%ORDER.length];strokes=[];flock.strokes=[];close=null;Z=1;px=pz=0;flock.preset(k,camW);if(!quiet)tip(NAME(k));return k}
const btn=(id,f)=>$(id).addEventListener('click',()=>{snd.start();snd.ev('pop');idle=0;auto=false;f()});
$('down').addEventListener('click',()=>$('sheet').scrollBy({top:innerHeight*.8,behavior:'smooth'}));
$('sheet').addEventListener('scroll',()=>$('down').classList.toggle('off',$('sheet').scrollTop>60),{passive:true});
btn('bShape',()=>nextShape());btn('bMood',()=>{mood=(mood+1)%4;store.set('mood',mood);world.set(mood);tip(MOODS[mood].n)});
const VIEWS=[['まえから',0,0],['ななめから',.75,-.3],['よこから',1.57,-.62],['うしろから',3.14,-.45],['まうえから',0,.55]];let vi=0;
btn('bView',()=>{vi=(vi+1)%VIEWS.length;const[n,w,p]=VIEWS[vi];normW();camW=view.w+wrap(w-view.w);camP=p;Z=1;px=pz=0;close=null;tip(n)});
btn('bNum',()=>{ni=(ni+1)%3;num=NUM[kind][ni];store.set('n',ni);setNum(true);tip(num+UNIT[kind])});
function setNum(sky){const d=num-flock.list.length;if(flock.mode!=='free')flock.free();bounds();if(d>0)flock.add(d,sky,kind);else if(d<0)flock.remove(-d);$('nn').textContent=num+UNIT[kind]}
// だれと あそぶ
const need=k=>k==='mix'?['sheep','panda']:k==='chick'?[]:[k];
async function load(k){for(const a of need(k))if(!rend[a])rend[a]=a==='sheep'?new(await import('./sheep.js')).Sheeps(scene):new(await import('./panda.js')).Pandas(scene)}
let busy=0;function whoUI(){document.querySelectorAll('.who button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kind))}
async function setWho(k,sky){const id=++busy;if(need(k).some(a=>!rend[a])&&running)tip('よんでいます…',20000);try{await load(k)}catch(e){if(id===busy){hideTip();tip('うまく よべませんでした',2500)}return}if(id!==busy)return;kind=k;store.set('who',k);num=NUM[k][ni];close=null;G=null;strokes=[];flock.strokes=[];auto=false;idle=0;flock.free();flock.remove(flock.list.length);snd.who=k==='mix'?['chick','sheep','panda']:[k];snd.low={chick:60,sheep:52,panda:48,mix:55}[k];world.theme(k);setNum(sky);whoUI();if(running)tip(WHO[k])}
document.querySelectorAll('.who button').forEach(b=>b.addEventListener('click',()=>{snd.start();snd.ev('pop');setWho(b.dataset.k,true)}));
const sndUI=()=>{$('bSnd').setAttribute('aria-pressed',snd.on);$('bSnd').setAttribute('aria-label',snd.on?'音をけす':'音をだす')};$('bSnd').addEventListener('click',()=>{snd.start();snd.mute(!snd.on);store.set('snd',snd.on);sndUI()});snd.on=store.get('snd',true);sndUI();
$('bHow').addEventListener('click',()=>{running=false;P.clear();G=null;document.body.classList.add('sheet');$('go').textContent='もどる';document.body.classList.add('again');$('sheet').scrollTop=0});
$('go').addEventListener('click',()=>{snd.start();snd.ev('pop');document.body.classList.remove('sheet','again');const first=!started;started=true;running=true;idle=0;if(first){flock.free();setTimeout(()=>tip('ゆびで なぞってみて',4200),900)}});let started=false;
document.addEventListener('visibilitychange',()=>{if(snd.x)document.hidden?snd.x.suspend():snd.x.resume();last=0});
// ---- まわす ----
let last=0,slow=0,fr=0,furK=lite?36:K;
function step(dt){now+=dt;U.t.value+=dt;hand(dt);director(dt);flock.step(dt);world.step(dt,now,{x:0,z:0});fx.step(dt);dotStep(dt,G&&(G.kind==='trace'||G.kind==='add'));camStep(dt);snd.tick({mv:flock.moving,many:num>60,shape:flock.mode==='shape',spin:flock.mode==='spin'?Math.abs(flock.sw):0})}
const fr3=new T.Frustum(),pm=new T.Matrix4(),sp3=new T.Sphere();let dT=0;function draw(){const dt=Math.min(.1,Math.max(0,U.t.value-dT));dT=U.t.value;cam.updateMatrixWorld();fr3.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));for(const c of flock.list){sp3.center.set(c.x,c.y+.4*c.s,c.z);sp3.radius=.75*c.s;c.vis=fr3.intersectsSphere(sp3)}for(const a in rend)rend[a].draw(flock.list.filter(c=>c.an===a),cam.position,furK,dt);ren.render(scene,cam)}
function loop(t){requestAnimationFrame(loop);const r=last?(t-last)/1000:.016;last=t;step(Math.min(r,1/30));draw();
  if(r<.3){fr++;slow+=r;if(fr>=70){const a=slow/fr;if(a>.024&&quality>1){quality=Math.max(1,quality-.35);furK=Math.max(14,furK-10);resize()}fr=slow=0}}}
addEventListener('resize',resize);world.set(mood,true);await load(kind).catch(()=>{kind='chick';num=NUM.chick[ni]});resize();world.theme(kind);snd.who=kind==='mix'?['chick','sheep','panda']:[kind];snd.low={chick:60,sheep:52,panda:48,mix:55}[kind];flock.add(num,false,kind);$('nn').textContent=num+UNIT[kind];whoUI();view.d=fit(flock.bx+.45,flock.bz+.2,.98);view.p=.98;view.z=flock.cz;
for(let i=0;i<20;i++)step(1/30);
if(!TEST){flock.preset('heart');flock.keep=false;si=1;requestAnimationFrame(loop)}draw();$('load').remove();
window.__G={rend,setWho,U,flock,world,chicks,fx,snd,cam,view,step,draw,down,move,up,nextShape,setClose:c=>{close=c;closeT=0;closeW=c?cl(c.yaw,-.8,.8):0},get G(){return G},get close(){return close},get cam2(){return[camW,camP]},setCam:(w,p)=>{camW=w;camP=p},set idle(v){idle=v},get idle(){return idle},setMood:i=>world.set(i,true),run(){running=started=true;document.body.classList.remove('sheet')},ren,scene,T};
