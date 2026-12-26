// ひつじ：「ただただひつじ」の部品で描く。群れの動きの値を、ひつじのポーズに なおす
import * as T from 'three';
import {U as CU} from './chick.js';
import {Flock as Wool,makeLook,pose0,U as SU,LEG,RY} from './sheep/draw.js';
const {sin,cos,PI,max,min,abs,exp,random}=Math,cl=(x,a,b)=>x<a?a:x>b?b:x,r=(a,b)=>a+random()*(b-a),pick=a=>a[random()*a.length|0];
const q=new T.Quaternion(),X=new T.Vector3(1,0,0),Z=new T.Vector3(0,0,1),qI=new T.Quaternion();
const WOOL=['#fffaf0','#fffaf0','#fff6e8','#fbf1de','#fdf3ea','#f7ebd4'],FACE=['#ffe4d0','#ffe9d9','#fbe0cc','#f7d8c2','#fff0e2'];
export class Sheeps{
  constructor(scene){this.w=new Wool(scene,130,1);this.w.group.visible=false;this.w.blobM.opacity=.30}
  // 1ぴきずつの ちがい
  born(c,lamb){const L={cw:pick(WOOL),cf:pick(FACE),head:lamb?1.24:r(.96,1.12),hw:r(.95,1.07),hl:r(.92,1.1),leg:lamb?1.15:r(.82,1.12),fat:r(.92,1.2),wool:pick(['moko','moko','moko','cloud','cloud','long']),woolS:r(.95,1.12),knot:random()<.1?0:r(.65,1.3),ear:r(-.8,.15),earA:random()<.15?r(-.6,.6):0,earL:r(.88,1.2),eyeX:r(.55,.68),eyeY:r(.05,.17),eyeS:r(.92,1.16),blush:random()<.55?1:0,noseS:r(.9,1.2)};
    if(L.wool==='long'){L.knot*=1.2;L.knotZ=.04}if(random()<.07){L.woolS=1.36;L.wool='moko';L.knot=1.5;L.knotZ=.06}if(random()<.16){L.lid=r(.25,.5);L.lidT=r(-.2,.4)}if(!lamb&&random()<.12){L.horn='ram';L.hornS=r(.8,1.05);L.ch='#ead9b4'}else if(random()<.1){L.horn='nub';L.ch='#e3cfa8'}
    if(random()<.16){L.acc=pick(['bell','flower','ribbon','sprig','chick']);L.ca=pick(['#ff9db5','#ffffff','#7fc4e8','#ffc84a'])}if(random()<.05){L.eye='derp';L.derp=[r(-.4,.4),r(-.2,.2),r(-.4,.4),r(-.2,.2)]}
    const K=makeLook(L);for(const k of['cW','cK'])K[k].multiplyScalar(.90);for(const k of['cF','cE','cL'])K[k].multiplyScalar(.95);c.sh={look:K,p:pose0(),pos:new T.Vector3(),yaw:0,id:c.id,t:random()*50,sq:0,bob:0,gait:0,gallop:0,happy:0,earV:0,jx:0,jy:0,jz:0,splay:0,spin:null,up:null,flip:0,vx:0,vz:0,ax:0,az:0,ch:random()*9}}
  draw(list,cam,furK,dt){const W=this.w,n=list.length;W.group.visible=n>0;if(!n)return;SU.uT.value=CU.t.value;SU.uRim.value.copy(CU.rim.value);SU.uRimK.value=CU.rimA.value*1.1;SU.uGlow.value=CU.glow.value*.55;W.begin();let near=99;
    for(const c of list){const s=c.sh,p=s.p,f=c.p,d=c.doing,D=(o,k,v,rt)=>{o[k]+=(v-o[k])*(1-exp(-dt*rt))};s.t+=dt;s.look.size=c.s*.6;const S=s.look.size;
      let fold=0,graze=0,stiff=0,wig=0,splay=0,flip=0,open=f.open>.15?f.open:0,jaw=0,neckP=f.hp*.8,puff=0,legs=cl(f.leg,0,1)*.9,tongue=0,pitch=f.pitch*.35,ear=0;
      if(d==='walk'){neckP=.05;ear=-.1*min(1,c.v*.4)}
      else if(d==='peck'){graze=1;legs=0;jaw=sin(s.t*11);neckP=.06*sin(s.t*5.5);pitch=0}
      else if(d==='sit'){fold=1;legs=0}else if(d==='sleep'){fold=1;legs=0;neckP=.30;ear=-.35}
      else if(d==='flap'){legs=.5;ear=.5}else if(d==='stretch'){stiff=.8;neckP=-.5;legs=0}
      else if(d==='preen'){neckP=.35;legs=0;jaw=sin(s.t*9)*.6}
      else if(d==='pile'){fold=c.ty>0?.8:.35;neckP=-.35;legs=.12;puff=.15}
      else if(d==='pet'){fold=.8;ear=-.5;legs=0;neckP=-.1}
      else if(d==='trip'){splay=1;legs=0;pitch=.10;neckP=.25;ear=.6}
      else if(d==='roll'){fold=.7;legs=0;puff=.2}
      else if(d==='back'){flip=1;stiff=c.stiff?1:0;wig=c.stiff?0:1;legs=0;neckP=.2;ear=-.5;tongue=c.stiff?1:0;pitch=0}
      else if(d==='dizzy'){splay=.25;legs=.25}
      else if(d==='air'||d==='hop'){wig=d==='air'?1:.3;ear=.9;legs=.2;neckP=-.2}
      D(p,'fold',fold,8);D(p,'graze',graze,6);D(p,'stiff',stiff,14);D(p,'wig',wig,12);D(s,'splay',splay,14);D(s,'flip',flip,9);D(p,'open',open,30);p.jaw=jaw;D(p,'neckP',neckP,9);D(p,'puff',puff,8);D(p,'legs',legs,12);D(p,'tongue',tongue,8);D(p,'pitch',pitch,12);D(p,'ear',ear,9);
      D(p,'neckY',cl(f.hy,-1.1,1.1),9);D(p,'neckR',f.ht*.7,9);p.roll=f.roll*.35;s.sq=-f.sq;s.gait=f.phase*.72;s.gallop=cl((c.v-2)/1.5,0,1);s.bob=abs(sin(s.gait))*.035*p.legs*(1+s.gallop);
      p.eye=f.eye===1?'happy':f.eye===2?'sleep':f.eye===3?'wide':d==='trip'||c.stiff&&d==='back'?'tight':'open';p.look[0]=f.eye===3?cos(s.t*9)*.9:0;p.look[1]=f.eye===3?sin(s.t*9)*.9:0;p.blink=f.blink;s.happy=f.eye===1?1:0;
      // 毛の ゆれ
      const ax=cl((c.vx-s.vx)/max(dt,.004),-14,14),az=cl((c.vz-s.vz)/max(dt,.004),-14,14);s.vx=c.vx;s.vz=c.vz;D(s,'ax',ax,14);D(s,'az',az,14);s.jx=-s.ax*.004*S;s.jz=-s.az*.004*S;s.jy=f.sq*.10*S+abs(sin(s.gait*2))*-.012*p.legs*S;
      s.yaw=c.yaw;s.pos.set(c.x,c.y-s.flip*LEG*s.look.leg*S*.55,c.z);
      if(f.tum||s.flip>.01){q.setFromAxisAngle(X,f.tum);s.spin=(s.spin||new T.Quaternion()).setFromAxisAngle(Z,s.flip*PI*.60*(c.id&1?1:-1)).multiply(q);if(f.tum)s.pos.y-=LEG*s.look.leg*S*.25}else s.spin=null;
      W.draw(s);const up=max(0,1-c.y*.55);W.blob(c.x,0,c.z,.42*S*(.6+.4*up),.56*S*(.6+.4*up),c.yaw,c.y>1.6?0:up);
      const dx=c.x-cam.x,dy=c.y+.4-cam.y,dz=c.z-cam.z;c.cd=Math.sqrt(dx*dx+dy*dy+dz*dz)+(c.vis===false?60:0);near=min(near,c.cd)}
    W.noShell=near>12||furK<20;W.end(n)}
}
