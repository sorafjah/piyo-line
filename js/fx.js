// ハート・Zzz・！・星・ふわ毛
import * as T from 'three';
const K={heart:0,z:1,'!':2,'?':3,star:4,note:5,puff:6,ring:7},N=180;
export class Fx{
  constructor(s){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');const A=(i,f)=>{x.save();x.translate((i%4)*128+64,(i>>2)*128+64);f();x.restore()};x.lineJoin=x.lineCap='round';
    const tx=(s,col)=>{x.font='900 96px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#fff';x.strokeText(s,0,4);x.fillStyle=col;x.fillText(s,0,4)};
    A(0,()=>{x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-70,-8,-38,-56,0,-22);x.bezierCurveTo(38,-56,70,-8,0,40);x.lineWidth=14;x.strokeStyle='#fff';x.stroke();x.fillStyle='#ff7d8c';x.fill()});
    A(1,()=>{x.beginPath();x.moveTo(-26,-28);x.lineTo(26,-28);x.lineTo(-26,28);x.lineTo(26,28);x.lineWidth=30;x.strokeStyle='#fff';x.stroke();x.lineWidth=15;x.strokeStyle='#6f8fd8';x.stroke()});
    A(2,()=>{for(const[w,q]of[[36,'#fff'],[20,'#ff7a4d']]){x.lineWidth=w;x.strokeStyle=q;x.beginPath();x.moveTo(0,-38);x.lineTo(0,10);x.moveTo(0,38);x.lineTo(0,38.1);x.stroke()}});
    A(3,()=>{for(const[w,q]of[[32,'#fff'],[17,'#4aa7b5']]){x.lineWidth=w;x.strokeStyle=q;x.beginPath();x.arc(0,-20,20,Math.PI,Math.PI*2.35);x.quadraticCurveTo(0,2,0,14);x.moveTo(0,40);x.lineTo(0,40.1);x.stroke()}});
    A(4,()=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i&1?20:44;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.lineWidth=16;x.strokeStyle='#fff';x.stroke();x.lineWidth=6;x.strokeStyle='#ffc21f';x.stroke();x.fillStyle='#ffc21f';x.fill()});
    A(5,()=>{for(const[w,q]of[[24,'#fff'],[11,'#ff9130']]){x.lineWidth=w;x.strokeStyle=q;x.beginPath();x.moveTo(12,28);x.lineTo(12,-40);x.quadraticCurveTo(20,-18,36,-14);x.stroke();x.beginPath();x.ellipse(-4,30,17,12,-.3,0,7);x.fillStyle=q;x.stroke();x.fill()}});
    A(6,()=>{const g=x.createRadialGradient(0,0,4,0,0,46);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-60,-60,120,120)});
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.flipY=false;
    const g=this.g=new T.BufferGeometry();this.P=new Float32Array(N*3);this.D=new Float32Array(N*4);g.setAttribute('position',new T.BufferAttribute(this.P,3));g.setAttribute('d',new T.BufferAttribute(this.D,4));
    this.u={m:{value:t},h:{value:800}};const mt=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:this.u,vertexShader:`attribute vec4 d;varying vec4 v;uniform float h;void main(){v=d;vec4 p=modelViewMatrix*vec4(position,1.);p.z+=.35;gl_Position=projectionMatrix*p;gl_PointSize=min(h*.2,d.x*h*projectionMatrix[1][1]/-p.z);}`,
      fragmentShader:`uniform sampler2D m;varying vec4 v;void main(){vec2 q=gl_PointCoord-.5;float c=cos(v.w),s=sin(v.w);q=mat2(c,-s,s,c)*q+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)discard;vec4 t=texture2D(m,(q+vec2(mod(v.y,4.),floor(v.y/4.)))/vec2(4.,2.));t.a*=v.z;if(t.a<.01)discard;gl_FragColor=t;
#include <colorspace_fragment>
}`});this.pt=new T.Points(g,mt);this.pt.frustumCulled=false;this.pt.renderOrder=5;s.add(this.pt);this.L=[];
    this.rm=new T.Mesh(new T.RingGeometry(.93,1,64),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthWrite:false}));this.rm.rotation.x=-Math.PI/2;this.rm.position.y=.02;s.add(this.rm);this.rt=9}
  add(k,c){if(k==='ring'){this.rm.position.set(c.x,.03,c.z);this.rt=0;return}
    if(k==='puff'){for(let i=0;i<5;i++)this.put('puff',c.x,c.y+.12,c.z,.24+Math.random()*.14,.55,(Math.random()-.5)*2,.5+Math.random()*.5,(Math.random()-.5)*2);return}
    if(k==='zz')k='z';const s={heart:.26,z:.24,'!':.44,'?':.40,star:.20,note:.28}[k];this.put(k,c.x+(k==='z'?.16:0),c.y+.98*c.s,c.z,s,k==='!'||k==='?'?.95:1.5,(Math.random()-.5)*.25,k==='!'?.25:.42,0)}
  put(k,x,y,z,s,l,vx,vy,vz){if(this.L.length>=N)this.L.shift();this.L.push({k:K[k],x,y,z,s,l,t:0,vx,vy,vz,r:Math.random()*6})}
  step(dt){this.rt+=dt;const q=this.rt/.9;this.rm.material.opacity=q<1?.8*(1-q):0;this.rm.visible=q<1;this.rm.scale.setScalar(.2+7*q);
    this.L=this.L.filter(o=>(o.t+=dt)<o.l);this.L.forEach((o,i)=>{const u=o.t/o.l,pf=o.k===6;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(pf){o.vx*=.93;o.vz*=.93}const pop=pf?.6+u*.8:u<.12?1.25*u/.12:u<.2?1.25-.25*(u-.12)/.08:1;this.P.set([o.x+(pf?0:Math.sin(o.t*3+o.r)*.04),o.y,o.z],i*3);this.D.set([o.s*pop,o.k,pf?(1-u)*.8:u>.7?(1-u)/.3:1,pf?0:Math.sin(o.t*4+o.r)*.22],i*4)});
    this.g.setDrawRange(0,this.L.length);this.g.attributes.position.needsUpdate=this.g.attributes.d.needsUpdate=true}
}
