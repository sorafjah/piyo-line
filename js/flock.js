// 群れの気もち：そろいそうで そろわない
import * as T from 'three';
import * as S from './shapes.js';
const R=Math.random,rr=(a,b)=>a+R()*(b-a),cl=(x,a,b)=>x<a?a:x>b?b:x,PI=Math.PI,TAU=PI*2;
const ang=d=>{d=(d+PI)%TAU;return d<0?d+PI:d-PI},damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
// 色は 黄色〜クリーム色の中で すこしだけ ちがう
const YEL=['#ffd23c','#ffd23c','#ffd848','#ffda55','#ffdf62','#ffcf2e','#ffcc38'],PALE=['#ffe478','#ffea92'];
// しぐさの出やすさ [立つ,すわる,きょろきょろ,つつく,うとうと,ぱたぱた,毛づくろい,ちょっと出かける]
const POSES=['stand','sit','look','peck','doze','flap','preen','stroll'];
const KINDS=[
 {n:'ふつう',sp:3.3,lag:1.0,kl:1,dz:0,pose:[3,3,3,2,1,1,1,1]},
 {n:'のんびり',sp:2.2,lag:2.4,kl:.6,dz:0,pose:[2,5,2,1,2,0,1,0]},
 {n:'せっかち',sp:4.6,lag:.3,kl:2.2,dz:0,pose:[2,0,4,1,0,3,0,2]},
 {n:'くいしんぼ',sp:3.0,lag:1.2,kl:1,dz:0,pose:[1,1,1,7,0,0,0,2]},
 {n:'ねぼすけ',sp:2.4,lag:2.0,kl:.8,dz:1,pose:[1,3,0,0,7,0,1,0]},
 {n:'やんちゃ',sp:4.1,lag:.7,kl:2.6,dz:0,pose:[1,0,2,2,0,5,0,4]},
 {n:'マイペース',sp:2.8,lag:1.8,kl:1,dz:0,pose:[2,2,2,2,1,1,4,3]},
];
// どうぶつごとの ちがい。k=大きさ v=はやさ w=しぐさの倍率 slow=ひとつのことを つづける長さ
export const AN={
  chick:{k:1,v:1,w:[1,1,1,1,1,1,1,1],slow:1},
  sheep:{k:1.20,v:.95,w:[1.6,1.2,1.3,3.2,1.1,.5,.4,.8],slow:1.5},
  panda:{k:1.34,v:.72,w:[.5,2.2,1,3.4,1.8,.9,.7,.4],slow:2.1}};
export class Flock{
  constructor(ev){this.ev=ev;this.list=[];this.mode='free';this.t=0;this.bx=4;this.bz=5;this.cz=0;this.strokes=[];this.fid=0;this.id=0;this.moving=0;this.camYaw=0;this.cx=0;this.rk=1;this.cs=.66}
  add(n,sky,an='chick'){for(let i=0;i<n;i++){const id=this.id++,a0=an==='mix'?['chick','sheep','chick','panda','sheep'][id%5]:an,A=AN[a0],a=R()*TAU,r=Math.sqrt(R());
    // 1羽ずつ：性格・体つき・色・もよう・かざり
    const k=KINDS[id<KINDS.length?(id*3)%KINDS.length:R()*KINDS.length|0],rare=id%9===4;
    const c=new T.Color(rare?PALE[R()*PALE.length|0]:YEL[R()*YEL.length|0]);c.offsetHSL(rr(-.006,.006),0,rr(-.012,.012));
    const sz=id%11===3?rr(.66,.76):id%19===8?rr(1.22,1.36):rr(.82,1.12);const S=a0==='chick'?sz:A.k*(sz<.8?.66:sz>1.2?1.16:sz);
    this.list.push({id,x:Math.cos(a)*r*this.bx*.85,z:this.cz+Math.sin(a)*r*this.bz*.85,y:sky?rr(5,11):0,vx:0,vz:0,vy:0,yaw:rr(-PI,PI),s:S,an:a0,A,young:sz<.8,stiff:0,doing:'stand',v:0,col:c,col2:c.clone().multiply(new T.Color(1,.91,.70)),
      kind:k,fat:rr(.86,1.2),hs:(sz<.8?1.12:1)*rr(.9,1.12),mark:0,seed:R(),tuft:R()<.34?rr(.6,1.5):0,hat:id%37===11?1:id%41===23?2:0,
      home:0,homeT:0,yo:rr(-1.2,1.2),pose2:'stand',poseT:rr(0,3),goff:0,lat:0,dist:0,see:0,
      sp:k.sp*rr(.85,1.15)*A.v,lag:Math.pow(R(),1.6)*k.lag,kl:Math.min(1,Math.pow(R(),3)*k.kl),dz:k.dz>.5?1:R()*.25,pit:R(),st:sky?'air':'',tt:0,dd:R()*9,px:0,pet:0,stare:0,act:'stand',at:rr(.2,3),tx:0,tz:0,ty:0,go:0,face:null,wait:0,tax:1,taz:0,fur:0,arr:false,blk:rr(0,5),chirp:0,sj:-1,
      p:{pitch:0,roll:0,tum:0,sq:0,sqv:0,hy:0,hp:0,ht:0,tuck:0,wing:0,leg:0,phase:R()*9,eye:0,open:0,peck:0,bob:0,lie:0,keep:1,blink:0},ghy:0,ghp:0,ght:0,gt:0,gw:0,gpk:0,geye:0});this.ev.born(this.list.at(-1))}
    this.size();this.ev.colors()}
  size(){let k=0,m=0;for(const c of this.list){k+=c.s;m=Math.max(m,c.s*(.4+.6*c.fat))}this.rk=Math.max(1,k/Math.max(1,this.list.length)/.97);this.cs=Math.max(.66,m*.56)}
  // 止まっているときの 顔の向き：正面はすくなめ、よこ・うしろ・となりの子
  newHome(c){const r=R(),sg=R()<.5?-1:1;c.homeT=rr(1.8,8);
    if(r<.22)c.home=rr(-.55,.55);else if(r<.62)c.home=sg*rr(.7,1.9);else if(r<.76)c.home=PI+rr(-.9,.9);
    else{let b=null,bd=2.2;for(let i=0;i<14;i++){const o=this.list[R()*this.list.length|0];if(o===c)continue;const d=Math.hypot(o.x-c.x,o.z-c.z);if(d<bd){bd=d;b=o}}c.home=b?Math.atan2(b.x-c.x,b.z-c.z):sg*rr(.5,2.6)}}
  // 並びおわったあとの 思い思いのしぐさ
  newPose(c){const w=c.kind.pose.map((v,i)=>v*c.A.w[i]);let r=R()*w.reduce((a,b)=>a+b,0),i=0;while((r-=w[i])>0)i++;c.pose2=POSES[i];c.poseT=c.pose2==='flap'?rr(.5,1):c.pose2==='doze'?rr(3,8):rr(.8,3.6)*c.A.slow;c.gside=R()<.5?-1:1;
    if(c.pose2==='flap'){this.hop(c,rr(1.4,2.3));if(R()<.5)this.say(c,1)}else if(c.pose2==='look'&&R()<.25)this.say(c)}
  remove(n){this.list.splice(0,n);this.size();this.ev.colors()}
  say(c,k=0){if(c.chirp>0)return;c.chirp=.34;this.ev.sound('piyo',c,k)}
  // ---- 命令 ----
  reset(m){this.mode=m;this.t=0;this.done=0;this.last=null;for(const c of this.list){c.arr=false;c.wait=c.lag*rr(.3,1);c.homeT=0;c.poseT=rr(.2,2.5);c.dist=0;c.face=null;c.sj=-1;c.slot=0;if(c.act==='sleep'&&R()<.75){c.wait+=rr(1,3);this.ev.fx('zz',c)}else if(c.act!=='sleep'){c.act='';}}}
  free(){this.reset('free');for(const c of this.list){c.at=rr(0,1.4);c.act='stand';c.tuckHold=0}}
  follow(x,z){this.reset('follow');this.trail=[[x,z]];this.tl=0;this.rank();}
  rank(){const [x,z]=this.trail.at(-1);[...this.list].sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z)).forEach((c,i)=>{c.slot=i;c.wait=i*.008+c.lag*.6});
    const K=this.rk;let acc=0;for(const c of [...this.list].sort((a,b)=>a.slot-b.slot)){c.goff=acc+rr(-.12,.12);acc+=K*(R()<.07?rr(.5,1.0):rr(.08,.38));c.lat=K*rr(-.62,.62)*(R()<.12?1.7:1)}}
  lead(x,z){const l=this.trail.at(-1),d=Math.hypot(x-l[0],z-l[1]);if(d<.10)return;this.trail.push([x,z]);this.tl+=d;if(this.trail.length>900)this.trail.splice(0,0)}
  hold(x,z){this.reset('hold');this.hx=x;this.hz=z;this.rank2(x,z);this.mound()}
  rank2(x,z){[...this.list].sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z)).forEach((c,i)=>{c.slot=i;c.wait=i*.006+c.lag*.4})}
  mound(){ // おしくらまんじゅうの山
    const n=this.list.length,K=this.rk,sp=.50*K;let base=.6*K;const lay=(r,y)=>{const o=[],h=sp*.866,m=Math.ceil(r/h);for(let j=-m;j<=m;j++)for(let i=-m-1;i<=m+1;i++){const x=(i+((j+y)&1?.5:0))*sp,z=j*h+(y%3)*.14*K;if(Math.hypot(x,z)<=r)o.push([x,z,y*.40*K,y])}return o};
    let all;for(;;base+=.08*K){all=[];for(let k=0,r=base;r>.05;k++,r-=.37*K)all.push(...lay(r,k));if(all.length>=n)break}
    all.sort((a,b)=>a[2]-b[2]||Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1]));const top=all.length-n;if(top>0){const lo=all.filter(p=>p[2]===0);const cut=new Set(lo.slice(-top));all=all.filter(p=>!cut.has(p))}
    this.pile=all.slice(0,n);this.nlay=Math.max(...this.pile.map(p=>p[2]))}
  spin(x,z,w){if(this.mode!=='spin'){this.reset('spin');this.sx=x;this.sz=z;this.rank2(x,z);const n=this.list.length;for(const c of this.list){c.wait*=.6;const k=(c.slot+.5)/n;c.or=this.rk*(.55+Math.sqrt(k)*Math.sqrt(n)*.315+rr(-.35,.35));c.oa=(c.slot%3)*TAU/3+rr(-.55,.55)}this.sa=0;this.sw=0}
    this.sx=damp(this.sx,x,2,.03);this.sz=damp(this.sz,z,2,.03);this.gw=cl(w,-7,7)}
  unspin(){const f=Math.abs(this.sw);this.free();for(const c of this.list){if(R()<.88){c.st='dizzy';c.tt=rr(1.6,3.2)+Math.min(1.2,f*.2);c.dd=R()*9}}this.ev.sound('dizzy');}
  sweep(x,z,dx,dz,pw){this.reset('free');const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const f=Math.min(...this.list.map(c=>c.x*dx+c.z*dz));this.ev.sound('whoosh');
    for(const c of this.list){const side=Math.abs((c.x-x)*-dz+(c.z-z)*dx);c.at=9;c.act='stand';c.rw=(c.x*dx+c.z*dz-f)/9+R()*.10+side*.03;c.rd=[dx+rr(-.25,.25),dz+rr(-.25,.25),pw*rr(.65,1.15)]}}
  tap(x,z){for(const c of this.list){const d=Math.hypot(c.x-x,c.z-z);c.hopw=d*.11+R()*.05;c.stare=R()<.6?rr(.6,2.8):0;c.see=rr(-.7,.7);
      if(c.an==='sheep'){if(R()<.09){c.faint=d*.11+rr(.1,.4)}else if(this.mode==='free'&&d<4){const a=Math.atan2(c.z-z,c.x-x)+rr(-.5,.5);c.fl=[d*.11+.35,cl(c.x+Math.cos(a)*rr(.8,2.2),this.cx-this.bx*.9,this.cx+this.bx*.9),cl(c.z+Math.sin(a)*rr(.8,2.2),this.cz-this.bz*.9,this.cz+this.bz*.9)];c.stare=0}}}this.ev.fx('ring',{x,z});if(this.mode==='shape'&&this.done)return;}
  strokesTo(st){this.strokes=st;const K=this.rk,o=S.along(st.map(s=>s.map(p=>[p[0]/K,p[1]/K])),this.list.length);this.shape(o.pts.map(p=>[p[0]*K,p[1]*K]),o.tot>2?'flow':'wave',st)}
  preset(k,w=0){const n=this.list.length;this.shape((S.FILL[k]?S.fill(k,n):S.lineShape(k,n)).map(p=>[p[0]*this.rk,p[1]*this.rk]),(S.FILL[k]||S.LINE[k]).perf,null,w);this.key=k}
  shape(pts,perf,st,w=0){this.reset('shape');this.perf=perf;this.key='';const L=this.list,n=L.length,oz=this.oz=st?0:this.cz;let mx=0,mz=0;this.ph=0;
    const free=[...L];const jt=(st?.13:.17)*this.rk;pts=pts.map(p=>[p[0]+rr(-jt,jt),p[1]+oz+rr(-jt,jt)]);const gx=pts.reduce((a,p)=>a+p[0],0)/n,gz=pts.reduce((a,p)=>a+p[1],0)/n;this.gx=gx;this.gz=gz;
    pts.sort((a,b)=>Math.hypot(b[0]-gx,b[1]-gz)-Math.hypot(a[0]-gx,a[1]-gz));
    for(const p of pts){mx=Math.max(mx,Math.abs(p[0]));mz=Math.max(mz,Math.abs(p[1]-oz));let bi=0,bd=1e9;for(let i=0;i<free.length;i++){const d=(free[i].x-p[0])**2+(free[i].z-p[1])**2;if(d<bd){bd=d;bi=i}}const c=free.splice(bi,1)[0];c.qx=p[0];c.qz=p[1]}
    const D=(c,x,z)=>(c.x-x)**2+(c.z-z)**2;for(let k=0;k<n*70;k++){const a=L[R()*n|0],b=L[R()*n|0];if(D(a,a.qx,a.qz)+D(b,b.qx,b.qz)>D(a,b.qx,b.qz)+D(b,a.qx,a.qz)+.01){[a.qx,b.qx]=[b.qx,a.qx];[a.qz,b.qz]=[b.qz,a.qz]}}
    this.ex=mx+.5*this.rk;this.ez=mz+.5*this.rk;
    if(w){const cs=Math.cos(w),sn=Math.sin(w);for(const c of L){const u=c.qx,v=c.qz-oz;c.qx=u*cs+v*sn;c.qz=oz-u*sn+v*cs}const u=this.gx,v=this.gz-oz;this.gx=u*cs+v*sn;this.gz=oz-u*sn+v*cs}
    // さいごの1羽：まんなか寄りの穴を まかせる
    if(n>12){const c=[...L].sort((a,b)=>Math.hypot(a.qx-gx,a.qz-gz)-Math.hypot(b.qx-gx,b.qz-gz)),l=c[Math.floor(n*rr(.05,.4))];this.last=l;l.lst=0;const sd=R()<.5?-1:1;l.ox=sd*Math.min(this.bx*.9,this.ex+.5);l.oz=oz+Math.min(this.bz*.92,this.ez+.7)}
    for(const c of L){c.wrong=c!==this.last&&R()<.07?rr(.6,1.3):0;c.wa=R()*TAU}}
  trip(c){c.st='trip';c.tt=rr(.75,1.25);c.vx*=.7;c.vz*=.7;this.ev.sound('pote',c);this.ev.fx('puff',c)}
  ball(c,dx,dz,pw){c.st='roll';c.tt=rr(.9,1.6);c.vx=dx*pw;c.vz=dz*pw;c.vy=rr(.6,2.2);c.p.tum=0;c.ry=c.yaw;c.stiff=0;if(c.an!=='chick'){const w=Math.atan2(dx,dz);c.yaw=w}}
  hop(c,v=2.5){if(c.y<.05&&(c.st===''||c.st==='dizzy')){c.vy=v;c.y=.051;c.p.sqv-=3}}
  // ---- 1こま ----
  step(dt){this.t+=dt;const L=this.list,n=L.length,m=this.mode;this.cT=(this.cT||0)+dt;let mv=0,arr=0;
    if(m==='spin'){this.sw=damp(this.sw,this.gw,1.6,dt);this.so=Math.sign(this.sw)*Math.min(1.9,Math.abs(this.sw)*.42);this.sa+=this.so*dt}
    for(const c of L){const p=c.p;c.chirp-=dt;c.face=null;c.go=0;c.ff=null;let maxs=c.sp;c.ghy=c.ghy;
      if(c.rw!=null){c.rw-=dt;if(c.rw<=0){c.rw=null;this.ball(c,...c.rd)}}
      if(c.hopw!=null){c.hopw-=dt;if(c.hopw<=0){c.hopw=null;if(c.act==='sleep'){c.act='stand';c.at=1}c.jump=1;this.hop(c,rr(2.1,3));this.say(c,1)}}
      if(c.stare>0)c.stare-=dt;
      if(c.faint>0){c.faint-=dt;if(c.faint<=0&&c.st===''&&c.y<.05){c.st='back';c.stiff=1;c.tt=rr(1.4,2.6);this.ev.sound('pote',c);this.ev.fx('puff',c)}}
      if(c.fl){c.fl[0]-=dt;if(c.fl[0]<0){if(m==='free'&&c.act!=='sleep'){c.act='run';c.at=rr(.8,1.8);c.tx=c.fl[1];c.tz=c.fl[2];c.mate=null}c.fl=null}}
      let ctl=c.st===''&&c.wait<=0;c.wait-=dt;let tx=c.x,tz=c.z,ty=0;
      if(c.st===''){
        if(m==='free')this.idle(c,dt);
        else if(ctl&&m==='follow'){ // 指の通った道を とことこ
          const goal=this.tl-.55-c.goff*(this.list.length>70?1:1.6);
          if(c.sj<0){let bi=0,bd=1e9;for(let i=0;i<this.trail.length;i+=3){const d=Math.hypot(this.trail[i][0]-c.x,this.trail[i][1]-c.z);if(d<bd){bd=d;bi=i}}const s=Math.max(0,goal);const g=S.at(this.trail,s);const gd=Math.hypot(g[0]-c.x,g[1]-c.z);
            if(goal>0){if(gd<1.2||bd<.5)c.sj=Math.min(s,this.lenAt(bi));tx=g[0];tz=g[1]}else{const h=this.trail[0],hd=Math.hypot(h[0]-c.x,h[1]-c.z),hr=(.7+Math.sqrt(c.slot)*.3)*this.rk;if(hd>hr){tx=h[0];tz=h[1]}}c.go=1}
          else{if(c.dist<=0)c.sj=Math.min(goal,c.sj+c.sp*1.15*dt);c.sj=Math.max(0,c.sj);const g=S.at(this.trail,c.sj+.25),o=c.lat*Math.min(1,.35+(this.tl-c.sj)*.5)+Math.sin(c.id*7+this.t*1.4)*.18;tx=g[0]-g[3]*o;tz=g[1]+g[2]*o;c.go=1}
          maxs=c.sp*1.45;if(c.dist>0){c.dist-=dt;c.go=0;c.gpk=c.distPk&&Math.sin(this.t*9+c.id)>0?1:0;if(c.dist<=0)c.gpk=0}else if(c.y===0&&R()<dt*(c.kind.n==='くいしんぼ'||c.kind.n==='マイペース'?.14:.035)*(c.an==='panda'?1.8:1)){c.dist=rr(.5,1.8)*(c.an==='panda'?1.7:1);c.distPk=R()<.55;if(c.an==='panda'&&R()<.4){c.dist=0;this.ball(c,Math.sin(c.yaw),Math.cos(c.yaw),rr(2.2,3.2));continue}if(!c.distPk){this.newHome(c);c.face=c.home}}
          const f=this.trail.at(-1);if(Math.hypot(tx-c.x,tz-c.z)<.25){c.face=Math.atan2(f[0]-c.x,f[1]-c.z)+c.yo}}
        else if(ctl&&m==='hold'){const q=this.pile[c.slot]||[0,0,0,0],j=.05*Math.sin(this.t*11+c.id*2.4),k=q[3],open=this.t>.5+k*.38;
          const d=Math.hypot(this.hx-c.x,this.hz-c.z)||1;
          if(open){tx=this.hx+q[0]+j;tz=this.hz+q[1]+j*Math.cos(c.id);const e=Math.hypot(tx-c.x,tz-c.z);if(q[2]>0){if(e<1.5){ty=q[2];if(c.y<.05&&e>.15&&c.vy<=0){c.vy=2.6+k*.85;c.y=.051}}}}
          else{const rr0=(1.9+k*.35)*this.rk;if(d>rr0){tx=this.hx;tz=this.hz}}
          c.go=1;maxs=c.sp*1.6;c.face=q[2]>.3||Math.hypot(tx-c.x,tz-c.z)<.3?c.yo*2.2:null;c.ty=ty;if(R()<dt*.13)this.say(c)}
        else if(ctl&&m==='spin'){const w=this.sw,r=c.or*(1+Math.min(.22,Math.abs(w)*.022)),a=this.sa+c.oa-(this.sd=this.sw>.3?1:this.sw<-.3?-1:this.sd||1)*r*.62/this.rk;c.ff=[-Math.sin(a)*r*this.so,Math.cos(a)*r*this.so];
          tx=this.sx+Math.cos(a)*r;tz=this.sz+Math.sin(a)*r;c.go=1;maxs=9;if(R()<dt*.10*Math.abs(w)*.4)this.say(c);if(R()<dt*c.kl*.045*Math.abs(w)){c.wait=1;this.ball(c,Math.cos(a),Math.sin(a),rr(2,4))}}
        else if(ctl&&m==='shape')[tx,tz]=this.goShape(c,dt);
        else if(c.act!=='sleep'&&m!=='free'){c.ghp=-.25}
      }
      if(m!=='free'&&c.act==='sleep'&&c.wait<=0){c.act='';this.ev.fx('!',c);this.hop(c,1.8);this.say(c)}
      // 走る
      if(c.st===''){let vx=0,vz=0;if(c.go||m==='free'){const gx=m==='free'?c.tx:tx,gz=m==='free'?c.tz:tz,dx=gx-c.x,dz=gz-c.z,d=Math.hypot(dx,dz);if((m!=='free'||c.act==='walk'||c.act==='run')&&d>.04){const v=Math.min(m==='free'?(c.act==='run'?2.6:.85*c.sp/3.3):maxs,d*5.5);vx=dx/d*v;vz=dz/d*v}if(c.ff){vx=c.ff[0]+cl(dx*3.5,-4,4);vz=c.ff[1]+cl(dz*3.5,-4,4)}}
        const ac=c.y>.05?2.5:11;c.vx=damp(c.vx,vx,ac,dt);c.vz=damp(c.vz,vz,ac,dt)}
      else this.stunt(c,dt);
      const sp=Math.hypot(c.vx,c.vz);c.x+=c.vx*dt;c.z+=c.vz*dt;
      const wx=this.bx+.15,wz=this.bz+.5;if(c.st){if(Math.abs(c.x-this.cx)>wx&&(c.x-this.cx)*c.vx>0)c.vx*=-.45;if(Math.abs(c.z-this.cz)>wz&&(c.z-this.cz)*c.vz>0)c.vz*=-.45}
      // 上下
      if(m==='hold'&&c.ty>0&&c.st===''&&ctl){if(c.vy>0){c.vy-=9*dt;c.y+=c.vy*dt}else{c.y=damp(c.y,c.ty+.02*Math.sin(this.t*9+c.id),12,dt);c.vy=0}}
      else{c.ty=0;if(c.y>0||c.vy>0){c.vy-=(c.st==='air'?7:13)*dt;c.y+=c.vy*dt;if(c.y<=0){const hit=-c.vy;c.y=0;c.vy=0;p.sqv+=Math.min(9,hit*1.7);if(c.st==='air'){c.st='';c.at=rr(.3,1);this.ev.fx('puff',c);this.ev.sound('pofu',c);if(R()<.3)this.trip(c)}else if(hit>1.6)this.ev.sound('step',c)}}}
      if(c.st===''&&sp>.25&&c.y<.3&&!(m==='shape'&&c.arr)){const w=Math.atan2(c.vx,c.vz);c.yaw+=ang(w-c.yaw)*(1-Math.exp(-10*dt));mv+=sp>.5?1:.4;if(sp>2.5&&c.y===0&&m!=='hold'&&m!=='spin'&&R()<dt*(c.kl*.16+.004))this.trip(c)}
      else if(c.face!=null&&c.st==='')c.yaw+=ang(c.face-c.yaw)*(1-Math.exp(-7*dt));
      if(c.arr)arr++;this.pose(c,dt,sp)}
    this.moving=mv/Math.max(1,n);this.collide();if(m==='shape')this.director(dt,arr,n);
    if(m==='free')for(const c of L){const ex=(c.x-this.cx)/this.bx,ez=(c.z-this.cz)/this.bz,o=Math.hypot(ex,ez);if(o>1.06&&c.st===''&&c.act!=='run'){c.act='run';c.at=3;const a=Math.atan2(ez,ex);c.tx=this.cx+Math.cos(a)*this.bx*rr(.3,.8);c.tz=this.cz+Math.sin(a)*this.bz*rr(.3,.8)}}}
  lenAt(i){let s=0;for(let k=1;k<=i;k++)s+=Math.hypot(this.trail[k][0]-this.trail[k-1][0],this.trail[k][1]-this.trail[k-1][1]);return s}
  goShape(c,dt){const t=this.t;let x=c.qx,z=c.qz;c.go=1;
    if(c===this.last&&c.lst<2){if(c.lst===0){c.go=1;if(Math.hypot(c.x-c.ox,c.z-c.oz)<.3){c.gpk=(Math.sin(this.t*7)>.1)?1:0;c.face=PI*.75}return[c.ox,c.oz]}
      if(c.lst===1){c.tt2-=dt;c.gpk=0;c.face=Math.atan2(x-c.x,z-c.z);if(c.tt2<0){c.lst=2;c.tripd=false}return[c.x,c.z]}}
    if(c.wrong>0){c.wrong-=dt;if(c.wrong<=0){this.ev.fx('?',c)}return[c.x+Math.cos(c.wa),c.z+Math.sin(c.wa)]}
    if(this.done>0)[x,z]=this.dance(c,x,z);
    const d=Math.hypot(x-c.x,z-c.z);
    if(c===this.last&&c.lst===2&&!c.tripd&&d<Math.max(1.2,this.ld*.45)){c.tripd=true;this.trip(c);c.tt=.8}
    if(d<.10||(c.arr&&d<.5)){if(!c.arr){c.arr=true;c.p.sqv+=2.5;if(R()<.35)this.say(c);if(c===this.last){c.lst=3;c.p.sqv+=5;this.ev.fx('puff',c);this.ev.sound('pofu',c)}}}else if(d>.7)c.arr=false;
    if(c.arr){c.homeT-=dt;if(c.homeT<=0)this.newHome(c);c.face=c.home;c.poseT-=dt;if(c.poseT<=0){this.newPose(c);if(c.pose2==='stroll'){const a=R()*TAU,l=rr(.35,.8);c.sdx=Math.cos(a)*l;c.sdz=Math.sin(a)*l}}
      if(c.pose2==='stroll'){x+=c.sdx;z+=c.sdz;c.face=null}}return[x,z]}
  dance(c,x,z){const t=this.done,gx=this.gx,gz=this.gz,dx=x-gx,dz=z-gz;if(t<1.6)return[x,z];const u=t-1.6;
    if(this.perf==='beat'){const b=(u*1.8+c.seed*.3)%1,k=1+.12*Math.exp(-b*5)*Math.min(1,u);if(b<.05&&!c.bt){c.bt=1;c.p.sqv-=2}else if(b>.5)c.bt=0;return[gx+dx*k,gz+dz*k]}
    if(this.perf==='turn'){const a=u*.42,q=Math.cos(a),s=Math.sin(a);return[gx+dx*q-dz*s,gz+dx*s+dz*q]}
    if(this.perf==='bloom'){const r=Math.hypot(dx,dz),k=1+.13*Math.sin(u*2.6-r*.9)*Math.min(1,u),a=.22*Math.sin(u*1.3);return[gx+(dx*Math.cos(a)-dz*Math.sin(a))*k,gz+(dx*Math.sin(a)+dz*Math.cos(a))*k]}
    const w=this.perf==='flow'?Math.hypot(dx,dz)*.8:dx*.8,f=(u*2.7-w-(this.perf==='flow'?0:3))%6;if(f>=0&&f<.2&&c.y===0&&u>.3&&c.lh!==Math.floor(u)&&u*2.7-w>0){c.lh=Math.floor(u);if(R()<.7)this.hop(c,rr(1.8,3.1));if(R()<.4)this.say(c,1)}
    return[x,z]}
  director(dt,arr,n){const l=this.last;if(l&&l.lst===0&&(arr>=(n-1)*.94||this.t>5.5)&&this.t>2.2){l.lst=1;l.tt2=.75;l.p.sqv-=3;this.ld=Math.hypot(l.x-l.qx,l.z-l.qz);this.ev.fx('!',l);this.say(l,2);for(const c of this.list)if(c!==l&&R()<.6)c.lookAt=[l,3]}
    if(!this.done&&(l?l.lst===3:arr>=n*.95)||(!this.done&&this.t>16)){this.done=.001;const o=l||this.list[0];for(const c of this.list){c.hopw=R()<.25?null:.32+Math.hypot(c.x-o.x,c.z-o.z)*.085+c.lag*.35;c.lookAt=null}this.ev.done(o)}
    else if(this.done){this.done+=dt;if(this.done>15&&!this.keep){this.free();this.ev.sound('pad')}}}
  idle(c,dt){c.at-=dt;if(c.act==='walk'||c.act==='run'){if(Math.hypot(c.tx-c.x,c.tz-c.z)<.15)c.at=Math.min(c.at,0);if(c.mate&&this.list.includes(c.mate)){c.tx=c.mate.x-Math.sin(c.mate.yaw)*.6*c.mate.s;c.tz=c.mate.z-Math.cos(c.mate.yaw)*.6*c.mate.s;c.at=Math.min(c.at,3)}}
    if(c.at>0)return;c.mate=null;c.gpk=0;c.gt=0;c.gw=0;let r=R();const kn=c.kind.n;
    if(c.an==='sheep'&&R()<.34)r=.55;
    if(c.an==='panda'){const q=R();if(q<.34)r=.55;else if(q<.50)r=.78;else if(q<.58)r=.878;else if(q<.66){c.act='stand';c.at=1;const a=R()*TAU;this.ball(c,Math.cos(a),Math.sin(a),rr(2,3.2));return}else if(q<.72)r=.96}
    if(0);else if(kn==='くいしんぼ'&&R()<.4)r=.55;else if(kn==='のんびり'&&R()<.35)r=.8;else if(kn==='ねぼすけ'&&R()<.25)r=.88;else if(kn==='やんちゃ'&&R()<.3)r=R()<.5?.93:.4;else if(kn==='せっかち'&&R()<.3)r=.2;const near=()=>{let b=null,bd=9;for(let i=0;i<8;i++){const o=this.list[R()*this.list.length|0];if(o!==c){const d=Math.hypot(o.x-c.x,o.z-c.z);if(d<bd){bd=d;b=o}}}return b};
    if(c.act==='sleep'){c.act='stretch';c.at=1.2;return}
    if(r<.34){const a=R()*TAU,d=rr(.6,2.6);c.act='walk';c.tx=cl(c.x+Math.cos(a)*d,this.cx-this.bx*.9,this.cx+this.bx*.9);c.tz=cl(c.z+Math.sin(a)*d,this.cz-this.bz*.9,this.cz+this.bz*.9);c.at=4;
      if(c.an==='sheep')this.lure(c)}
    else if(r<.46){c.act='walk';c.mate=near();c.at=rr(2,5);if(R()<.25)c.act='run'}
    else if(r<.64){c.act='peck';c.at=rr(1.4,3.4)*c.A.slow}
    else if(r<.76){c.act='look';c.at=rr(1,2.6);c.ghy=rr(-1,1);c.ght=R()<.5?rr(-.5,.5):0;if(R()<.5)this.say(c)}
    else if(r<.86-c.dz*.1){c.act='sit';c.at=rr(3,7)*c.A.slow}
    else if(r<.89+c.dz*.06){c.act='sleep';c.at=rr(7,16)}
    else if(r<.95){c.act='flap';c.at=1.1;this.hop(c,1.7);this.say(c,1)}
    else if(r<.975){c.act='stretch';c.at=1.3}
    else{c.act='stand';c.at=1;this.trip(c)}}
  // 1ぴき動くと、となりも つられて ついていく
  lure(c){let q=[c],k=0;const seen=new Set(q);while(q.length&&k<16){const a=q.shift();for(const o of this.list){if(o.an!=='sheep'||seen.has(o)||o.st!==''||o.act==='sleep'||o.act==='run')continue;if(Math.hypot(o.x-a.x,o.z-a.z)<1.5*o.s&&R()<.42*(1-k/18)){seen.add(o);q.push(o);k++;o.act='walk';o.mate=a;o.at=rr(2.5,5)}}}}
  stunt(c,dt){const p=c.p;c.tt-=dt;
    if(c.st==='roll'){const f=c.y>0?.35:1.5;c.vx*=Math.exp(-f*dt);c.vz*=Math.exp(-f*dt);const v=Math.hypot(c.vx,c.vz);const cy=Math.cos(c.yaw),sy=Math.sin(c.yaw),wx=c.vz/(v||1),wz=-c.vx/(v||1);c.tax=wx*cy-wz*sy;c.taz=wx*sy+wz*cy;p.tum+=v/(.34*c.s)*dt;if(c.an!=='chick'){c.tax=1;c.taz=0;if(v>.3)c.yaw+=ang(Math.atan2(c.vx,c.vz)-c.yaw)*(1-Math.exp(-14*dt))}if(c.y===0&&v>2.4&&R()<dt*4)c.vy=rr(.8,1.8);
      if(v<.7&&c.y===0){c.vx=c.vz=0;c.st=R()<.8?'back':'dizzy';c.tt=rr(.8,2.4);p.tum=0;c.tb=1}}
    else if(c.st==='trip'){c.vx*=Math.exp(-3.5*dt);c.vz*=Math.exp(-3.5*dt);if(c.tt<0){c.st='';c.p.sqv-=2;this.shake(c)}}
    else if(c.st==='back'){c.vx=c.vz=0;if(c.tt<0){c.st='';c.stiff=0;this.hop(c,1.9);this.shake(c)}}
    else if(c.st==='dizzy'){c.dd+=dt;const a=c.dd*2.6+c.id;const dv=c.an==='panda'?.06:.55;c.vx=damp(c.vx,Math.cos(a)*dv,4,dt);c.vz=damp(c.vz,Math.sin(a)*dv,4,dt);if(c.y===0)c.yaw+=(c.an==='panda'?.7:2.2)*Math.cos(c.dd*1.3+c.id)*dt;if(R()<dt*1.2)this.ev.fx('star',c);if(R()<dt*.22){c.st='back';c.tt=rr(1,2.2);this.ev.sound('pote',c)}if(c.tt<0){c.st='';this.shake(c)}}
  }
  shake(c){c.shk=.55;c.at=Math.min(c.at,rr(.6,1.6));c.act=c.act==='sleep'?'stand':c.act}
  pose(c,dt,sp){const p=c.p,m=this.mode,st=c.st,D=(k,v,r)=>{p[k]=damp(p[k],v,r,dt)};let pitch=0,roll=0,hy=0,hp=0,ht=0,tk=0,w=0,leg=0,eye=0,pk=0,bob=0,lie=0,keep=1,op=0;const run=sp>1.9;
    if(c.shk>0){c.shk-=dt;hy=Math.sin(c.shk*46)*.35;roll=Math.sin(c.shk*46)*.12;w=.3;eye=2}
    if(st==='trip'){pitch=1.28;lie=1;keep=0;w=1;hp=-.55;eye=c.tt>.25?1:0;leg=0;p.phase+=dt*4}
    else if(st==='roll'){tk=1;lie=.3;eye=3;keep=0}
    else if(st==='back'){pitch=-1.45;lie=1;keep=0;w=.55+.35*Math.sin(this.cT*17+c.id);leg=.75;p.phase+=dt*13;eye=c.tb?3:0;hp=.35;hy=Math.sin(this.cT*3+c.id)*.3}
    else if(st==='dizzy'){eye=3;roll=Math.sin(c.dd*4)*.2;hy=Math.sin(c.dd*5)*.3;ht=Math.cos(c.dd*5)*.35;leg=.5;p.phase+=dt*8;w=.35}
    else if(st==='air'){w=.75+.6*Math.sin(this.cT*30+c.id);leg=.6;p.phase+=dt*16;hp=.2}
    else{c.tb=0;
      if(sp>.12){p.phase+=sp*dt/(.082*c.s);leg=Math.min(.95,.45+sp*.2);roll=Math.sin(p.phase)*(run?.10:.17);bob=Math.abs(Math.sin(p.phase))*.026;pitch=Math.min(.30,sp*.075);hp=-pitch*.8;hy=-Math.sin(p.phase)*.08;if(run)w=.35+.4*Math.min(1,(sp-1.9)/2)+.25*Math.sin(this.cT*26+c.id)}
      if(m==='free'){const a=c.act;if(a==='peck'){const f=(this.cT*1.9+c.id*.37)%1;pk=f<.62?1:.1;if(f>.24&&f<.44)pk=.72;pitch=.5*pk}
        else if(a==='look'){hy=c.ghy;ht=c.ght}else if(a==='sit'){tk=1;hy=Math.sin(this.cT*.5+c.id)*.5}
        else if(a==='sleep'){tk=1;eye=2;hp=.32;ht=.18*Math.sin(c.id);p.sq=damp(p.sq,.05*Math.sin(this.cT*2+c.id),3,dt);if(R()<dt*.35)this.ev.fx('z',c)}
        else if(a==='flap'){w=.8+.6*Math.sin(this.cT*34);hp=-.25;eye=1}else if(a==='stretch'){pitch=-.22;hp=-.45;w=1.1;eye=2;op=.8}
        else if(a==='stand'){hy=Math.sin(this.cT*.8+c.id*3)*.35}}
      else if(m==='hold'&&sp<1.2&&c.wait<=0){const u=c.id%5;eye=u<2?1:u===2?2:0;ht=Math.sin(this.cT*7+c.id)*.14;roll=Math.sin(this.cT*9+c.id*1.7)*.10;w=.12;hp=-.42;tk=c.ty>0?.25:0}
      else if(m==='shape'&&c.arr){const a=c.pose2,g=c.gside||1;hp=-.55+c.seed*.55;ht=(c.seed-.5)*.35;hy=c.yo*.3;
        if(a==='sit'){tk=1}else if(a==='look'){hy=Math.sin(this.cT*(1.3+c.seed*2)+c.id)*1.1;ht=g*.22}
        else if(a==='peck'){const f=(this.cT*(1.5+c.seed)+c.id*.37)%1;pk=f<.6?1:.15;if(f>.24&&f<.42)pk=.72;pitch=.5*pk;hp=0}
        else if(a==='doze'){tk=1;eye=2;hp=.34+Math.sin(this.cT*1.6+c.id)*.12;ht=g*.22;if(R()<dt*.25)this.ev.fx('z',c)}
        else if(a==='flap'){w=.8+.6*Math.sin(this.cT*33+c.id);eye=1;hp=-.3}
        else if(a==='preen'){hy=g*(1.25+Math.sin(this.cT*11)*.12);hp=.55;ht=g*.3;eye=2;tk=.3}
        else{tk=c.seed<.4?.55:0}
        if(this.done&&this.done<1.4&&c.seed<.6){w=.5+.5*Math.sin(this.cT*30+c.id);eye=c.seed<.3?1:eye}}
      else if(m==='follow'&&c.dist>0){if(c.distPk){pk=c.gpk;pitch=.5*pk}else{hy=c.yo;ht=(c.seed-.5)*.5;hp=-.3}}
      else if(m==='shape'&&c===this.last&&c.lst===0&&sp<.3){pk=c.gpk;pitch=.5*pk}
      else if(m!=='free'&&c.act==='sleep'){tk=1;eye=2;hp=.3}
      if(c.lookAt&&sp<.5&&!pk){const o=c.lookAt[0];c.lookAt[1]-=dt;hy=cl(ang(Math.atan2(o.x-c.x,o.z-c.z)-c.yaw),-1.3,1.3);if(c.lookAt[1]<0)c.lookAt=null}
      if(c.stare>0&&sp<.6&&c.act!=='sleep'){hy=cl(ang(this.camYaw+c.see-c.yaw),-1.3,1.3);hp=-.3;ht=(c.seed-.5)*.55;tk=0;pk=0;pitch=0}
      if(c.pet>0){c.pet-=dt;eye=1;tk=.8;ht=c.px*.5;hp=-.15;hy=0;pk=0;pitch=0;roll=c.px*.16}
      if(c.y>.06&&c.ty===0){w=.8+.5*Math.sin(this.cT*36+c.id);tk=0;leg=.25}}
    if(c.chirp>0){op=Math.abs(Math.sin(c.chirp/.34*TAU));hp-=.16*op}
    c.v=sp;c.doing=st?st:c.pet>0?'pet':c.y>.06&&c.ty===0?'hop':sp>(c.an==='panda'?.3:.18)?'walk':c.stare>0&&c.act!=='sleep'?'look':m==='free'?(c.act==='walk'||c.act==='run'||!c.act?'stand':c.act):m==='shape'&&c.arr?({doze:'sleep',stroll:'stand'}[c.pose2]||c.pose2):pk>.02||(m==='shape'&&c===this.last&&c.lst===0)||(m==='follow'&&c.dist>0&&c.distPk)?'peck':m==='hold'&&c.wait<=0?'pile':c.act==='sleep'?'sleep':'stand';
    c.blk-=dt;p.blink=c.blk<.12?1:0;if(c.blk<0)c.blk=rr(1.4,5.5);
    D('pitch',pitch,st==='trip'?17:12);D('roll',roll,16);D('hy',hy,c.shk>0?40:9);D('hp',hp,12);D('ht',ht,9);D('tuck',tk,9);D('wing',w,24);D('leg',leg,14);D('peck',pk,20);D('bob',bob,24);D('lie',lie,14);D('open',op,40);p.keep=damp(p.keep,keep,18,dt);p.eye=eye;
    if(st!=='roll'&&p.tum)p.tum=0;
    p.sqv+=(-p.sq*190-p.sqv*11)*dt;if(c.act!=='sleep')p.sq=cl(p.sq+p.sqv*dt,-.32,.42)}
  collide(){const L=this.list,n=L.length,cs=this.cs,h=new Map();for(let i=0;i<n;i++){const c=L[i],k=Math.floor(c.x/cs)*4096+Math.floor(c.z/cs);const a=h.get(k);a?a.push(i):h.set(k,[i])}
    const hold=this.mode==='hold';for(let i=0;i<n;i++){const a=L[i],gx=Math.floor(a.x/cs),gz=Math.floor(a.z/cs);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const b=h.get((gx+u)*4096+gz+v);if(b)for(const j of b){if(j<=i)continue;const o=L[j];let dx=o.x-a.x,dz=o.z-a.z,dy=(o.y-a.y)*.9;const r=(a.s*(.4+.6*a.fat)+o.s*(.4+.6*o.fat))*(hold?.235:.272),d2=dx*dx+dy*dy+dz*dz;if(d2>=r*r)continue;let d=Math.sqrt(d2);if(d<1e-4){dx=.01;d=.01}
        const both=a.arr&&o.arr,f=(r-d)/d*(both?.12:.42),wa=a.arr&&!o.arr?.25:o.arr&&!a.arr?.75:.5;
        if(hold&&(a.ty>0||o.ty>0)){if(Math.abs(dy)>.2*this.rk)continue}
        a.x-=dx*f*wa*2*.5;a.z-=dz*f*wa*2*.5;o.x+=dx*f*(1-wa);o.z+=dz*f*(1-wa);
        if(Math.abs(dy)>.12*this.rk){const up=dy>0?o:a;if(up.vy<0&&up.st!=='air'){up.vy*=.6;up.vx+=(dy>0?dx:-dx)*2.4;up.vz+=(dy>0?dz:-dz)*2.4}}
        const hit=a.st==='roll'?a:o.st==='roll'?o:null;if(hit){const t=hit===a?o:a;if(t.st===''&&Math.hypot(hit.vx,hit.vz)>2.2&&R()<.35&&this.mode==='free')this.ball(t,hit.vx*.28,hit.vz*.28,rr(1.6,2.6))}}}}}
}
