# 説明の絵・紹介画像・アイコン
import sys,os,io;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
from PIL import Image
import math
W,H=720,540
def cam(p,x,z,d,pt,w=0):p.evaluate("([x,z,d,p,w])=>{const c=__G.cam,y=.35;c.position.set(x+Math.sin(w)*Math.cos(p)*d,y+Math.sin(p)*d,z+Math.cos(w)*Math.cos(p)*d);c.lookAt(x,y,z);c.updateMatrixWorld();const G=__G;for(const a in G.rend)if(a!=='chick')for(let i=0;i<24;i++)G.rend[a].draw(G.flock.list.filter(c=>c.an===a),c.position,56,.08);G.draw()}",[x,z,d,pt,w])
def save(p,n,w=360,h=270,q=84):
    im=Image.open(io.BytesIO(p.screenshot())).convert('RGB').resize((w,h),Image.LANCZOS);im.save(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),n),quality=q)
HIDE="()=>{for(const i of['top','bar','tip','side'])document.getElementById(i).style.display='none'}"
def new(w=W,h=H,n=1,who='chick'):
    p=op(w,h,'who='+who);p.evaluate('n=>{const f=__G.flock;f.remove(f.list.length);f.add(n,false,%r);}'%who,n);p.evaluate(HIDE);run(p,1);return p
which=sys.argv[1:] or['how','who','ogp']
if 'how' in which:
    # なぞる：絵の上の点線と同じ道
    p=new(n=40);cam(p,0,0,11,.95)
    path=p.evaluate("""()=>{const T=__G.T,r=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),o=[];const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d','M50 205C110 60 190 250 300 90');const L=e.getTotalLength();for(let i=0;i<=60;i++){const q=e.getPointAtLength(L*i/60),v=new T.Vector3();r.setFromCamera(new T.Vector2(q.x/180-1,1-q.y/135),__G.cam);r.ray.intersectPlane(pl,v);o.push([v.x,v.z])}return o}""")
    p.evaluate("P=>{const f=__G.flock;f.list.length=26;f.follow(...P[0]);f.list.forEach((c,i)=>{c.x=P[0][0]-.4-(i%4)*.4;c.z=P[0][1]+(i>>2)*.35-.6;c.wait=0;c.lag=0;c.st='';c.kl=0;c.act=''});for(const q of P){f.lead(...q);for(let k=0;k<6;k++)f.step(1/40)}}",path);cam(p,0,0,11,.95);save(p,'img/trace.jpg')
    p=new(n=46,who='sheep');p.evaluate("()=>{const f=__G.flock;f.hold(0,.6);for(let i=0;i<180;i++)f.step(1/40)}");cam(p,0,.4,9.2,.36);save(p,'img/hold.jpg')
    p=new(n=56,who='mix');p.evaluate("()=>{const f=__G.flock;for(const c of f.list)c.kl=0;for(let i=0;i<220;i++){f.spin(0,0,4.6);f.step(1/40)}}");cam(p,0,.1,13,1.2);save(p,'img/spin.jpg')
    p=new(n=18,who='panda');p.evaluate("()=>{const f=__G.flock;f.list.forEach((c,i)=>{c.x=-2.6+(i%6)*1.05;c.z=-1.5+(i/6|0)*1.15;c.st='';c.act='stand';c.at=9});f.sweep(-3,1,1,-.35,6);for(let i=0;i<20;i++)f.step(1/40)}");cam(p,.9,-.1,8.4,.6);save(p,'img/sweep.jpg')
    p=new(n=30,who='mix');p.evaluate("()=>{const f=__G.flock;f.list.forEach((c,i)=>{const r=.85+Math.floor(i/10)*.72,a=i*.628+Math.floor(i/10)*.3;c.x=Math.cos(a)*r*1.25;c.z=Math.sin(a)*r;c.yaw=0;c.st='';c.act='stand';c.at=9;c.wait=0;c.stare=9});for(let i=0;i<20;i++)f.step(1/40);f.tap(0,0);for(const c of f.list){c.faint=0;c.hopw=.02+c.seed*.06}for(let i=0;i<15;i++)f.step(1/40)}");cam(p,0,.1,7.6,.62);save(p,'img/tap.jpg')
    p=new(n=70);p.evaluate("()=>{const f=__G.flock;f.preset('heart');for(let i=0;i<260&&!(f.last.lst===2&&f.last.tripd&&f.last.st===''&&Math.hypot(f.last.x-f.last.qx,f.last.z-f.last.qz)<3.1);i++)f.step(1/40);f.last.x=3.4;f.last.z=1.3;f.last.p.phase=1;f.step(1/200);__G.draw()}");cam(p,.35,.1,12,1.08);save(p,'img/shape.jpg')
if 'how' in which:
    p=new(n=30,who='mix');p.evaluate("()=>{const f=__G.flock;for(let i=0;i<120;i++)f.step(1/40)}");cam(p,0,0,9.5,.3,.95);save(p,'img/cam.jpg')
    p=new(n=12,who='panda');p.evaluate("()=>{const f=__G.flock;f.list.forEach((c,i)=>{c.x=i?(i%2?-1:1)*(1.3+i*.2):0;c.z=i?-1.2-(i%5)*.4:.2;c.y=0;c.st='';c.act='stand';c.at=99});for(let i=0;i<10;i++){f.list[0].pet=.3;f.step(1/40)}const c=f.list[0];c.x=0;c.z=.2;c.yaw=.35;for(let i=0;i<5;i++)__G.fx.add('heart',c);for(let i=0;i<14;i++){c.pet=.3;f.step(1/40);__G.fx.step(1/40)}}");cam(p,0,.2,4.4,.24);save(p,'img/pet.jpg')
ONE="([an,x,z,yaw,d,k])=>{const f=__G.flock;f.add(1,false,an);const c=f.list.at(-1);c.x=x;c.z=z;c.y=0;c.s=k||{chick:1,sheep:1.2,panda:1.32}[an];c.yaw=yaw;c.st='';c.act=d;c.at=99;c.hat=0;c.fat=1;c.tuft=an==='chick'?1:0;c.p.phase=0;return f.list.length}"
FIX="()=>{const G=__G,f=G.flock;f.size();G.chicks.colors(f.list.filter(c=>c.an==='chick'));const o=f.list.map(c=>[c.x,c.z,c.yaw]);for(let i=0;i<24;i++){f.step(1/40);f.list.forEach((c,i)=>{[c.x,c.z,c.yaw]=o[i];c.vx=c.vz=0})}f.list.forEach(c=>{c.p.hy=c.p.ht=0;c.p.blink=0;c.p.hp=-.05;c.v=0;if(c.pd){c.pd.open=1;c.pd.sit=1}})}"
def solo(p,items):
    p.evaluate("()=>__G.flock.remove(__G.flock.list.length)")
    for it in items:p.evaluate(ONE,it)
    p.evaluate(FIX)
if 'who' in which:
    from PIL import Image as I
    for k in['chick','sheep','panda']:
        p=op(400,400,'who=mix');p.evaluate(HIDE);solo(p,[[k,0,0,.18,'sit' if k=='panda' else 'stand']]);cy={'chick':.62,'sheep':.56,'panda':.72}[k]
        p.evaluate("([y,z,d])=>{const G=__G,c=G.cam;c.position.set(0,y+.25,z+d);c.lookAt(0,y,z);c.updateMatrixWorld();for(const a in G.rend)if(a!=='chick')for(let i=0;i<24;i++)G.rend[a].draw(G.flock.list.filter(c=>c.an===a),c.position,56,.08);G.draw()}",[cy,{'chick':.1,'sheep':.45,'panda':.1}[k],{'chick':1.25,'sheep':1.3,'panda':1.75}[k]]);save(p,f'img/a-{k}.jpg',128,128,88)
    p=op(400,400,'who=mix');p.evaluate(HIDE);solo(p,[['chick',0,.62,.05,'stand',.86],['sheep',-.62,.05,.30,'stand',1.25],['panda',.60,.0,-.22,'sit',1.3]]);cam(p,0,0,2.75,.16);save(p,'img/a-mix.jpg',128,128,88)
if 'ogp' in which:
    p=new(1200,630,44,'mix')
    p.evaluate("""()=>{const f=__G.flock;let n=7;const R=()=>(n=(n*16807)%2147483647)/2147483647;
      const placed=[];const spot=()=>{for(let t=0;t<600;t++){const x=(R()-.5)*11,z=-2.6+R()*5.0,d=t<400?1.02:.8;if(placed.every(q=>Math.hypot(q[0]-x,q[1]-z)>d)){placed.push([x,z]);return[x,z]}}return[(R()-.5)*11,-2.6+R()*4.8]};
      // パンダは ひとりずつ ちがう しぐさ
      const PD=[['back',0],['peck',0],['walk',0],['sleep',0],['flap',.3],['trip',0],['roll',.12],['stand',0],['pile',0],['dizzy',0],['air',.55],['look',0],['walk',0],['sleep',0],['flap',0]];
      const SH=['walk','stand','sit','back','look','hop','walk','sleep','stand','peck'],CK=['walk','look','hop','stand','flap','sit','walk','sleep','peck','stand'];
      const lead={panda:[[-3.1,1.55,'back',.7],[2.55,1.85,'walk',-.45],[.45,.75,'peck',.25],[-1.7,.35,'stand',.6],[3.6,.5,'flap',-.3],[-4.3,.2,'dizzy',.5]],chick:[[-.7,2.0,'look',.15],[4.6,1.5,'hop',-1.1]],sheep:[[-1.75,1.5,'walk',1.9],[1.35,1.6,'back',-.8]]};
      for(const k in lead)for(const q of lead[k])placed.push([q[0],q[1]]);
      const cnt={panda:0,sheep:0,chick:0};
      for(const c of f.list){const i=cnt[c.an]++,L=lead[c.an][i];let d,y=0,x,z;
        let ly=null;if(L){[x,z,d,ly]=L;if(d==='flap')y=.3;if(d==='hop')y=.4}else{[x,z]=spot();if(c.an==='panda'){[d,y]=PD[i%PD.length]}else{d=(c.an==='sheep'?SH:CK)[i%10];if(d==='hop')y=.35}}
        c.x=x;c.z=z;c.y=y;c.yaw=ly!=null?ly:(R()-.5)*(c.an==='panda'?2.6:4.4);c.st='';c.act=d==='sleep'?'sleep':'stand';c.at=99;c.wait=0;c.stare=0;c._d=d;c._y=y}
      const hold=()=>{for(const c of f.list){c.doing=c._d;c.y=c._y;c.p.blink=0;c.p.wing=c._d==='hop'||c._d==='flap'?1:c.p.wing;if(c._d==='roll'){c.p.tum=.9}if(c._d==='walk'){c.p.phase=c.seed*6}}};
      const o=f.list.map(c=>[c.x,c.z,c.yaw]);for(let i=0;i<30;i++){f.step(1/40);f.list.forEach((c,i)=>{[c.x,c.z,c.yaw]=o[i];c.vx=c.vz=0})}hold();window.__hold=hold}""")
    cam(p,0,-.15,9.3,.42)
    p.evaluate("""()=>{const d=document.createElement('div');d.innerHTML='<div style="position:fixed;z-index:9;left:0;right:0;text-align:center;top:22px;font-weight:900;font-size:104px;line-height:1.2;color:#4b3429;-webkit-text-stroke:20px #fffaf0;paint-order:stroke fill">ぴよひつじパンダ</div>';document.body.append(d)}""");p.wait_for_timeout(500);save(p,'ogp.jpg',1200,630,88)
    im=Image.open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'img/a-mix.jpg'));p=op(512,512,'who=mix');p.evaluate(HIDE);solo(p,[['chick',0,.62,.05,'stand',.86],['sheep',-.62,.05,.30,'stand',1.25],['panda',.60,.0,-.22,'sit',1.3]]);cam(p,0,0,2.75,.16);save(p,'icon.png',256,256)
