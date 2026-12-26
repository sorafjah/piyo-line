# 説明の絵・紹介画像・アイコン
import sys,os,io;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
from PIL import Image
import math
W,H=720,540
def cam(p,x,z,d,pt,w=0):p.evaluate("([x,z,d,p,w])=>{const c=__G.cam,y=.35;c.position.set(x+Math.sin(w)*Math.cos(p)*d,y+Math.sin(p)*d,z+Math.cos(w)*Math.cos(p)*d);c.lookAt(x,y,z);c.updateMatrixWorld();__G.draw()}",[x,z,d,pt,w])
def save(p,n,w=360,h=270,q=84):
    im=Image.open(io.BytesIO(p.screenshot())).convert('RGB').resize((w,h),Image.LANCZOS);im.save(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),n),quality=q)
HIDE="()=>{for(const i of['top','bar','tip'])document.getElementById(i).style.display='none'}"
def new(w=W,h=H,n=40):
    p=op(w,h,f'num={n}');p.evaluate(HIDE);run(p,1);return p
which=sys.argv[1:] or['how','ogp']
if 'how' in which:
    # なぞる：絵の上の点線と同じ道
    p=new();cam(p,0,0,11,.95)
    path=p.evaluate("""()=>{const T=__G.T,r=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),o=[];const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d','M50 205C110 60 190 250 300 90');const L=e.getTotalLength();for(let i=0;i<=60;i++){const q=e.getPointAtLength(L*i/60),v=new T.Vector3();r.setFromCamera(new T.Vector2(q.x/180-1,1-q.y/135),__G.cam);r.ray.intersectPlane(pl,v);o.push([v.x,v.z])}return o}""")
    p.evaluate("P=>{const f=__G.flock;f.list.length=26;f.follow(...P[0]);f.list.forEach((c,i)=>{c.x=P[0][0]-.4-(i%4)*.4;c.z=P[0][1]+(i>>2)*.35-.6;c.wait=0;c.lag=0;c.st='';c.kl=0;c.act=''});for(const q of P){f.lead(...q);for(let k=0;k<6;k++)f.step(1/40)}}",path);cam(p,0,0,11,.95);save(p,'img/trace.jpg')
    p=new(n=100);p.evaluate("()=>{const f=__G.flock;f.list.length=70;f.hold(0,.6);for(let i=0;i<180;i++)f.step(1/40)}");cam(p,0,.3,8.6,.36);save(p,'img/hold.jpg')
    p=new(n=100);p.evaluate("()=>{const f=__G.flock;f.list.length=72;for(const c of f.list)c.kl=0;for(let i=0;i<220;i++){f.spin(0,0,4.6);f.step(1/40)}}");cam(p,0,.1,13,1.2);save(p,'img/spin.jpg')
    p=new(n=40);p.evaluate("()=>{const f=__G.flock;f.list.forEach((c,i)=>{c.x=-3+(i%8)*.75;c.z=-1.4+(i>>3)*.75;c.st='';c.act='stand';c.at=9});f.sweep(-3,1,1,-.35,6.5);for(let i=0;i<22;i++)f.step(1/40)}");cam(p,.7,.1,8.5,.7);save(p,'img/sweep.jpg')
    p=new(n=40);p.evaluate("()=>{const f=__G.flock;f.list.forEach((c,i)=>{const r=.75+Math.floor(i/10)*.72,a=i*.628+Math.floor(i/10)*.3;c.x=Math.cos(a)*r*1.25;c.z=Math.sin(a)*r;c.yaw=0;c.st='';c.act='stand';c.at=9;c.wait=0;c.stare=9});for(let i=0;i<20;i++)f.step(1/40);f.tap(0,0);for(let i=0;i<17;i++)f.step(1/40)}");cam(p,0,.1,7.6,.62);save(p,'img/tap.jpg')
    p=new(n=100);p.evaluate("()=>{const f=__G.flock;f.list.length=70;f.preset('heart');for(let i=0;i<260&&!(f.last.lst===2&&f.last.tripd&&f.last.st===''&&Math.hypot(f.last.x-f.last.qx,f.last.z-f.last.qz)<3.1);i++)f.step(1/40);f.last.x=3.4;f.last.z=1.3;f.last.p.phase=1;f.step(1/200);__G.draw()}");cam(p,.35,.1,12,1.08);save(p,'img/shape.jpg')
if 'how' in which:
    p=new(n=40);p.evaluate("()=>{const f=__G.flock;f.list.length=34;for(let i=0;i<120;i++)f.step(1/40)}");cam(p,0,0,9.5,.3,.95);save(p,'img/cam.jpg')
    p=new(n=40);p.evaluate("()=>{const f=__G.flock;f.list.length=14;f.list.forEach((c,i)=>{c.x=i?(i%2?-1:1)*(1+i*.15):0;c.z=i?-1.2-(i%5)*.4:.2;c.y=0;c.st='';c.act='stand';c.at=99});for(let i=0;i<10;i++){f.list[0].pet=.3;f.step(1/40)}const c=f.list[0];c.x=0;c.z=.2;c.yaw=.35;for(let i=0;i<5;i++)__G.fx.add('heart',c);for(let i=0;i<14;i++){c.pet=.3;f.step(1/40);__G.fx.step(1/40)}}");cam(p,0,.2,3.6,.24);save(p,'img/pet.jpg')
if 'ogp' in which:
    p=new(1200,630,100);p.evaluate("()=>{const f=__G.flock;f.list.length=84;f.cz=0;f.preset('heart');for(let i=0;i<150;i++)f.step(1/40);const l=f.last;l.x=-1.2;l.z=3.55;l.yaw=.5;l.st='';l.p.phase=1.2}");
    p.evaluate("()=>{const f=__G.flock,l=f.last;l.lst=2;l.tripd=true;l.vx=1.5;l.vz=-1;f.step(1/300);__G.draw()}");cam(p,-2.7,.35,13.2,1.0)
    p.evaluate("()=>{const d=document.createElement('div');d.innerHTML='<div style=\"position:fixed;z-index:9;left:54px;top:205px;font-weight:900;font-size:92px;line-height:1.2;color:#4b3429;-webkit-text-stroke:20px #fffaf0;paint-order:stroke fill\">ひよこ、<br>そろわない。</div>';document.body.append(d)}");p.wait_for_timeout(500);save(p,'ogp.jpg',1200,630,88)
    p=new(512,512,40);p.evaluate("()=>{const f=__G.flock;f.list.length=1;const c=f.list[0];c.x=c.z=0;c.y=0;c.s=1;c.yaw=.25;c.st='';c.act='stand';c.at=99;c.ghy=0;__G.chicks.colors(f.list);for(let i=0;i<20;i++){c.x=c.z=0;f.step(1/40)}c.p.hy=0;c.p.blink=0}");cam(p,0,0,2.35,.12);save(p,'icon.png',256,256)
