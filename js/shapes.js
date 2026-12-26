// かたち：塗りの形（すきまなく並ぶ）と、線の形（線にそって並ぶ）
export const SP=.60;
const inPoly=(P,x,y)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])r=!r}return r};
const star=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i&1?.52:1.08;star.push([Math.cos(a)*r,Math.sin(a)*r+.06])}
const HEART=Array.from({length:60},(_,i)=>{const t=i/60*Math.PI*2;return[Math.sin(t)**3*1.02,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16-.02-(Math.abs(Math.sin(t))<.35&&Math.cos(t)>0?-.12:0)]});
const circ=(x,y,cx,cy,r)=>(x-cx)**2+(y-cy)**2<r*r;
// u は右、v は下。だいたい -1〜1
export const FILL={
  heart:{n:'ハート',perf:'beat',f:(u,v)=>inPoly(HEART,u,v)},
  star:{n:'ほし',perf:'turn',f:(u,v)=>inPoly(star,u,v)},
  flower:{n:'はな',perf:'bloom',f:(u,v)=>{const r=Math.hypot(u,v),a=Math.atan2(v,u);return r<.42+.68*Math.pow(Math.abs(Math.cos(2.5*a+Math.PI/4)),.7)&&r>.36||r<.22}},
  smile:{n:'にこにこ',perf:'wink',f:(u,v)=>{const r=Math.hypot(u,v);if(r>1)return false;if(circ(u,v,-.36,-.30,.15)||circ(u,v,.36,-.30,.15))return false;const m=Math.hypot(u/1.05,v-.02);return!(m>.40&&m<.60&&v>.24)}},
  piyo:{n:'ひよこ',perf:'wave',f:(u,v)=>{const y=v;if(circ(u,y,.26,-.42,.15))return false;return circ(u,y,.22,-.38,.50)||((u+.12)/.80)**2+((y-.36)/.56)**2<1||inPoly([[.62,-.52],[1.06,-.32],[.62,-.16]],u,y)||inPoly([[-.72,.4],[-1.1,-.12],[-.4,.02]],u,y)}},
  moon:{n:'つき',perf:'wave',f:(u,v)=>circ(u,v,0,0,1)&&!circ(u,v,.46,-.22,.80)},
};
const arc=(cx,cy,rx,ry,a,b,n=24)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]});
const P2=Math.PI*2;
export const LINE={
  spiral:{n:'うずまき',perf:'flow',s:[Array.from({length:80},(_,i)=>{const t=i/79,a=t*P2*2.6,r=.10+.95*t;return[Math.cos(a)*r,Math.sin(a)*r]})]},
  text:{n:'ぴよ',perf:'wave',s:[[[-.95,-.62],[-.95,.42],[-.86,.62],[-.62,.68],[-.22,.66]],[[-.95,-.02],[-.58,-.10],[-.26,-.24]],arc(-.16,-.66,.13,.13,0,P2,12),[[.22,-.52],[.92,-.52],[.92,.68],[.2,.68]],[[.28,.08],[.92,.08]]]},
  wave:{n:'おんぷ',perf:'flow',s:[[[-.28,.62],[-.28,-.78],[.62,-1.0],[.62,.42]],arc(-.52,.66,.27,.21,0,P2,16),arc(.38,.46,.27,.21,0,P2,16)]},
};
export const ORDER=['heart','star','text','flower','smile','spiral','piyo','wave','moon'];
export const NAME=k=>(FILL[k]||LINE[k]).n;
export function fill(k,n){const f=FILL[k].f,h=SP*Math.sqrt(3)/2;let best=null;
  for(let tr=0;tr<26;tr++){const ox=tr?Math.random()*SP:0,oy=tr?Math.random()*h:0;let lo=.5,hi=9,pts=[];
    const gen=S=>{const o=[],m=Math.ceil(S*1.2/h)+1,w=Math.ceil(S*1.2/SP)+1;for(let j=-m;j<=m;j++)for(let i=-w;i<=w;i++){const x=(i+(j&1?.5:0))*SP+ox,y=j*h+oy;if(f(x/S,y/S))o.push([x,y])}return o};
    for(let i=0;i<16;i++){const mid=(lo+hi)/2,o=gen(mid);if(o.length>=n){hi=mid;pts=o}else lo=mid}
    // 左右がそろう置きかたを えらぶ
    const ex=pts.length-n;if(!best||ex<best.ex)best={ex,pts};if(ex===0)break}
  const p=best.pts;p.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b));return p.slice(0,n)}
const len=s=>{let l=0;for(let i=1;i<s.length;i++)l+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);return l};
export function at(s,d){for(let i=1;i<s.length;i++){const dx=s[i][0]-s[i-1][0],dy=s[i][1]-s[i-1][1],l=Math.hypot(dx,dy);if(d<=l||i===s.length-1){const t=l?Math.min(1,d/l):0;return[s[i-1][0]+dx*t,s[i-1][1]+dy*t,l?dx/l:1,l?dy/l:0]}d-=l}return[...s[0],1,0]}
// 線にそって n 羽ならべる。多すぎるときは 2列・3列に
export function along(strokes,n){const L=strokes.map(len),tot=L.reduce((a,b)=>a+b,0)||.01,rows=Math.max(1,Math.min(6,Math.round(n*.56/tot))),out=[];
  let left=n;strokes.forEach((s,k)=>{const m=k===strokes.length-1?left:Math.min(left,Math.max(1,Math.round(n*L[k]/tot)));left-=m;
    for(let i=0;i<m;i++){const r=i%rows,c=Math.floor(i/rows),cols=Math.ceil(m/rows),closed=Math.hypot(s[0][0]-s.at(-1)[0],s[0][1]-s.at(-1)[1])<.35,d=L[k]*(cols>1?(c+(r&1?.5:0))/(closed?cols:cols-.5):.5),p=at(s,Math.min(L[k],d)),o=(r-(rows-1)/2)*.52;out.push([p[0]-p[3]*o,p[1]+p[2]*o])}});for(let k=0;k<30;k++)for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){const a=out[i],b=out[j],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;if(d<.52){const f=(.52-d)/d*.3;a[0]-=dx*f;a[1]-=dy*f;b[0]+=dx*f;b[1]+=dy*f}}
  return{pts:out,rows,tot}}
export function lineShape(k,n){const u=LINE[k].s,L=u.reduce((a,s)=>a+len(s),0),S=Math.min(3.9,Math.max(2.4,n*.56/L/ (n>90?2:1)));return along(u.map(s=>s.map(p=>[p[0]*S,p[1]*S])),n).pts}
