// 音：鳴き声と足音を 16分音符と ペンタトニックに そろえて、勝手に音楽になるように
const PEN=[0,2,4,7,9,12,14,16,19,21,24],CH=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]];
const F=m=>440*2**((m-69)/12);
export class Sound{
  constructor(){this.on=true;this.q=[];this.n=0;this.bpm=112}
  start(){if(this.x){if(this.x.state!=='running')this.x.resume();return}const X=window.AudioContext||window.webkitAudioContext;if(!X)return;const x=this.x=new X();this.out=x.createGain();this.out.gain.value=this.on?.8:0;const c=x.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;this.out.connect(c);c.connect(x.destination);
    const d=x.createDelay(1),f=x.createGain(),w=x.createGain(),lp=x.createBiquadFilter();d.delayTime.value=60/this.bpm*.75;f.gain.value=.3;w.gain.value=.22;lp.frequency.value=2600;this.wet=x.createGain();this.wet.connect(d);d.connect(lp);lp.connect(f);f.connect(d);lp.connect(w);w.connect(this.out);
    const nb=this.nb=x.createBuffer(1,x.sampleRate*.6,x.sampleRate),a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;this.next=x.currentTime+.1;x.resume()}
  mute(o){this.on=o;if(this.x)this.out.gain.setTargetAtTime(o?.8:0,this.x.currentTime,.04)}
  tone(t,f,d,g,type='sine',f2,wet=.3,att=.004){const x=this.x,o=x.createOscillator(),a=x.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+att);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(this.out);if(wet){const w=x.createGain();w.gain.value=wet;a.connect(w);w.connect(this.wet)}o.start(t);o.stop(t+d+.02)}
  noise(t,d,g,f,Q=1,f2){const x=this.x,s=x.createBufferSource(),b=x.createBiquadFilter(),a=x.createGain();s.buffer=this.nb;b.type='bandpass';b.Q.value=Q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(a);a.connect(this.out);s.start(t,Math.random()*.1);s.stop(t+d)}
  // 「ぴ・よ」：上がって、すとんと下がる
  piyo(t,pit,g=.05){const n=PEN[Math.floor(pit*7)%7],f=F(98+n),x=this.x,o=x.createOscillator(),o2=x.createOscillator(),a=x.createGain(),a2=x.createGain();o.type='sine';o2.type='triangle';
    for(const[q,k]of[[o,1],[o2,2]]){q.frequency.setValueAtTime(f*.78*k,t);q.frequency.exponentialRampToValueAtTime(f*1.12*k,t+.055);q.frequency.setValueAtTime(f*1.04*k,t+.085);q.frequency.exponentialRampToValueAtTime(f*1.18*k,t+.115);q.frequency.exponentialRampToValueAtTime(f*.70*k,t+.235)}
    a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g*.8,t+.018);a.gain.linearRampToValueAtTime(g*.12,t+.078);a.gain.linearRampToValueAtTime(g,t+.105);a.gain.exponentialRampToValueAtTime(.0001,t+.26);a2.gain.value=.10;o.connect(a);o2.connect(a2);a2.connect(a);a.connect(this.out);const w=x.createGain();w.gain.value=.35;a.connect(w);w.connect(this.wet);o.start(t);o2.start(t);o.stop(t+.28);o2.stop(t+.28)}
  // 「めぇ」：のどの ふるえと、口の形（m→e）
  mee(t,pit,g=.05){const x=this.x,f=F(52+PEN[Math.floor(pit*7)%7]),d=.36+pit*.22,o=x.createOscillator(),l=x.createOscillator(),lg=x.createGain(),tr=x.createGain(),tg=x.createGain(),out=x.createGain();o.type='sawtooth';l.type='triangle';l.frequency.value=8+pit*3;
    o.frequency.setValueAtTime(f*.88,t);o.frequency.linearRampToValueAtTime(f*1.04,t+.09);o.frequency.linearRampToValueAtTime(f,t+d*.6);o.frequency.linearRampToValueAtTime(f*.84,t+d);lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.05,t+.14);l.connect(lg).connect(o.frequency);tr.gain.value=.72;tg.gain.value=.28;l.connect(tg).connect(tr.gain);
    for(const[a,b,q,k]of[[300,680,5,1],[900,1800,8,.6],[2300,2650,9,.28]]){const p=x.createBiquadFilter(),w=x.createGain();p.type='bandpass';p.Q.value=q;p.frequency.setValueAtTime(a,t);p.frequency.linearRampToValueAtTime(b,t+.09);w.gain.value=k;o.connect(p).connect(w).connect(tr)}
    g*=2.3;out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(g*.35,t+.04);out.gain.linearRampToValueAtTime(g,t+.11);out.gain.setValueAtTime(g*.9,t+d*.6);out.gain.exponentialRampToValueAtTime(.0001,t+d);tr.connect(out).connect(this.out);const w=x.createGain();w.gain.value=.25;out.connect(w);w.connect(this.wet);for(const q of[o,l]){q.start(t);q.stop(t+d+.02)}}
  // 子パンダの「くぅん」
  kun(t,pit,g=.05){const x=this.x,f=F(74+PEN[Math.floor(pit*7)%7]),o=x.createOscillator(),l=x.createOscillator(),lg=x.createGain(),a=x.createGain();o.type='triangle';l.frequency.value=30;lg.gain.value=f*.035;l.connect(lg).connect(o.frequency);o.frequency.setValueAtTime(f*.84,t);o.frequency.exponentialRampToValueAtTime(f*1.14,t+.10);o.frequency.exponentialRampToValueAtTime(f*.78,t+.32);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g*1.1,t+.05);a.gain.linearRampToValueAtTime(g*.9,t+.14);a.gain.exponentialRampToValueAtTime(.0001,t+.34);o.connect(a).connect(this.out);const w=x.createGain();w.gain.value=.35;a.connect(w);w.connect(this.wet);for(const q of[o,l]){q.start(t);q.stop(t+.36)}}
  voice(an,t,p,g){an==='sheep'?this.mee(t,p,g):an==='panda'?this.kun(t,p,g):this.piyo(t,p,g)}
  ev(k,c,l){if(!this.x||!this.on)return;const t=this.x.currentTime+.005;
    if(k==='piyo'){if(this.q.length<14&&(c.an!=='sheep'||this.lim('mee',.07)))this.q.push([c.pit,l,c.an])}
    else if(k==='pote'){this.lim('p',.05)&&(this.tone(t,230,.13,.13,'sine',95,.1),this.noise(t,.05,.04,900))}
    else if(k==='pofu'){this.lim('f',.05)&&(this.noise(t,.16,.10,520,.7,200),this.tone(t,170,.12,.08,'sine',80,0))}
    else if(k==='step'){this.lim('s',.03)&&this.tone(t,330+Math.random()*120,.05,.03,'sine',200,0)}
    else if(k==='whoosh')this.noise(t,.55,.20,350,.8,1900)
    else if(k==='dizzy'){for(let i=0;i<9;i++)this.tone(t+i*.09,F(88-i*1.7+(i&1?2:0)),.12,.035,'triangle',0,.5)}
    else if(k==='tap')this.tone(t,F(84),.18,.09,'sine',F(91),.4)
    else if(k==='done'){const g=CH[this.bar||0];for(let i=0;i<8;i++)this.tone(t+.30+i*.055,F(72+[0,4,7,12,16,19,24,28][i]),.7,.055,'triangle',0,.6);const W=this.who||['chick'];for(let i=0;i<9;i++){const an=W[i%W.length];if(an!=='sheep'||i<5)this.voice(an,t+.34+Math.random()*(an==='sheep'?.3:.10),Math.random(),.028)}}
    else if(k==='pop')this.tone(t,F(76),.09,.08,'sine',F(88),.3)}
  lim(k,d){const n=this.x.currentTime;this.lm=this.lm||{};if(n-(this.lm[k]||0)<d)return false;this.lm[k]=n;return true}
  tick(s){if(!this.x||!this.on||this.x.state!=='running')return;const st=60/this.bpm/4;if(this.next<this.x.currentTime-.2)this.next=this.x.currentTime+.05;
    while(this.next<this.x.currentTime+.11){const t=this.next+(this.n&1?st*.16:0),i=this.n%16,b=this.bar=Math.floor(this.n/32)%4,ch=CH[b];
      if(this.q.length){const m=s.many?3:2;for(let k=0;k<m&&this.q.length;k++){const[p,l,an]=this.q.shift();this.voice(an,t+k*.012,p,l>1?.085:l?.045:.05)}}
      // 足音：歩いている数だけ とことこ が増える
      const mv=s.mv;if(mv>.02){const pat=[1,.35,.6,.3,.85,.4,.65,.45,1,.35,.7,.3,.85,.5,.7,.55][i];if(Math.random()<pat*Math.min(1,.25+mv*1.7)){const n=(this.low||60)+ch[(i*3+b)%4]+(Math.random()<.3?12:0);this.tone(t,F(n),.11,.035+.045*mv,'sine',F(n)*.94,.18);this.noise(t,.018,.018+.02*mv,2600,2)}if(mv>.45&&Math.random()<.5*mv)this.tone(t,F(72+ch[(i*5)%4]),.07,.022,'triangle',0,.3)}
      if(i%8===0){this.tone(t,F(48+ch[0]%12-(ch[0]>6?12:0)),.7,.085,'sine',0,0,.01)}
      if(this.n%32===0)for(const c of ch)this.tone(t,F(60+c),st*30,.013,'triangle',0,.5,.5);
      const kl=s.shape?[0,3,6,8,11,14]:[0,6,11];if(kl.includes(i)&&Math.random()<.8)this.tone(t,F(72+ch[(this.n*7>>1)%4]),.5,.030,'sine',0,.6);
      if(s.spin>.5){this.tone(t,F(67+PEN[(this.n*2)%10]+Math.min(7,s.spin)),.09,.03,'triangle',0,.4)}
      this.next+=st;this.n++}}
}
