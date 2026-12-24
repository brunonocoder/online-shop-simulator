// ---------- sound: generative cozy ambient music + small sound effects (Web Audio, no files) ----------
const SND={ctx:null,on:{music:true,sfx:true},m:null,s:null,noise:null,timer:0,next:0,step:0};
try{const o=JSON.parse(localStorage.getItem('oss1-snd')||'{}');SND.on.music=o.music!==false;SND.on.sfx=o.sfx!==false}catch(e){}
const mf=n=>440*Math.pow(2,(n-69)/12);
function audInit(){
  if(SND.ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  const c=SND.ctx=new AC(),master=c.createGain();master.gain.value=.9;master.connect(c.destination);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;lp.connect(master);
  const dl=c.createDelay(1),fb=c.createGain(),wet=c.createGain();dl.delayTime.value=.42;fb.gain.value=.3;wet.gain.value=.35;dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(lp);
  SND.m=c.createGain();SND.m.gain.value=SND.on.music?.16:0;SND.m.connect(lp);SND.m.connect(dl);
  SND.s=c.createGain();SND.s.gain.value=SND.on.sfx?.45:0;SND.s.connect(master);
  const b=c.createBuffer(1,c.sampleRate*.6,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.noise=b;
  return true}
function tone(dest,f,t,dur,type,vol,att,rel){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();att=att||.01;rel=rel||.25;o.type=type;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.setTargetAtTime(0,t+Math.max(att,dur),rel/3);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+rel*2.5);return o}
function noiseHit(dest,t,dur,vol,freq,q){const c=SND.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=SND.noise;f.type='bandpass';f.frequency.value=freq||1200;f.Q.value=q||1;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(dest);s.start(t);s.stop(t+dur+.05)}
// music: Fmaj7 → Em7 → Dm7 → Cmaj7, 72 bpm, soft pad + bass + sparse plucks + rare bells
const PROG=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],BEAT=60/72;
function musicTick(){const c=SND.ctx;if(!c||!SND.on.music)return;while(SND.next<c.currentTime+.4){const t=SND.next,st=SND.step,bar=Math.floor(st/8),ch=PROG[Math.floor(bar/2)%4],e=st%8;
  if(st%16===0){ch.slice(0,3).forEach(n=>tone(SND.m,mf(n),t,BEAT*7.5,'sine',.1,1.2,1.6));tone(SND.m,mf(ch[0]-12),t,BEAT*3.5,'sine',.13,.05,.8)}
  if(st%16===8)tone(SND.m,mf(ch[0]-12),t,BEAT*3.5,'sine',.11,.05,.8);
  if(e%2===0||Math.random()<.25){if(Math.random()<.55)tone(SND.m,mf(ch[Math.floor(Math.random()*4)]+12+(Math.random()<.3?12:0)),t,.12,'triangle',.07,.005,.5)}
  if(st%32===28&&Math.random()<.5)tone(SND.m,mf(ch[3]+24),t,.3,'sine',.05,.005,1.8);
  SND.next+=BEAT/2;SND.step++}}
function musicStart(){if(!audInit())return;const c=SND.ctx;if(c.state==='suspended')c.resume();if(!SND.timer){SND.next=c.currentTime+.1;SND.timer=setInterval(musicTick,120)}}
function sndApply(){if(SND.ctx){const t=SND.ctx.currentTime;SND.m.gain.setTargetAtTime(SND.on.music?.16:0,t,.3);SND.s.gain.setTargetAtTime(SND.on.sfx?.45:0,t,.05)}
  try{localStorage.setItem('oss1-snd',JSON.stringify(SND.on))}catch(e){}
  sndBtn()}
addEventListener('pointerdown',()=>{if(SND.on.music||SND.on.sfx)musicStart()},{once:true,capture:true});
addEventListener('keydown',()=>{if(SND.on.music||SND.on.sfx)musicStart()},{once:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(!SND.ctx)return;if(document.hidden)SND.ctx.suspend();else SND.ctx.resume()});
const VIB={perfect:12,good:10,miss:40,thud:60,coin:12,win:[30,50,30],great:[30,40,30,40,70],lose:150,storm:[120,60,220],chime:[20,40,20]};
function sfx(k){if(TOUCH&&SND.on.sfx&&VIB[k]&&navigator.vibrate){try{navigator.vibrate(VIB[k])}catch(e){}}if(!SND.on.sfx||!audInit())return;const c=SND.ctx;if(c.state==='suspended')c.resume();const t=c.currentTime+.01,d=SND.s;
  const seq=(ns,step,type,vol,len)=>ns.forEach((n,i)=>tone(d,mf(n),t+i*step,len||step*.9,type,vol,.005,.15));
  switch(k){
   case'click':tone(d,1400,t,.03,'square',.06,.002,.03);break;
   case'step':tone(d,180+Math.random()*60,t,.03,'triangle',.035,.002,.03);break;
   case'ach':seq([72,76,79,84],.08,'square',.09);break;
   case'tick':tone(d,1900,t,.02,'square',.04,.002,.02);break;
   case'coin':seq([83,88],.07,'square',.09);break;
   case'tape':noiseHit(d,t,.22,.25,2400,.7);noiseHit(d,t+.1,.15,.15,3200,.7);break;
   case'cash':noiseHit(d,t,.05,.3,5000,2);seq([84,88,91,96],.06,'square',.08);break;
   case'win':seq([72,76,79,84],.11,'triangle',.18,.2);break;
   case'great':seq([72,76,79,84,88,91,96],.08,'triangle',.18,.25);tone(d,mf(96),t+.6,.6,'sine',.08,.005,1);break;
   case'lose':{const o=tone(d,mf(64),t,.9,'triangle',.18,.01,.4);o.frequency.linearRampToValueAtTime(mf(55),t+.9);break}
   case'storm':noiseHit(d,t,1.4,.5,180,.6);{const o=tone(d,mf(52),t+.2,1,'sawtooth',.06,.05,.5);o.frequency.linearRampToValueAtTime(mf(40),t+1.2)}break;
   case'chime':seq([88,95],.12,'sine',.14,.6);break;
   case'perfect':seq([84,91],.05,'square',.08);break;
   case'good':tone(d,mf(79),t,.08,'square',.07,.005,.08);break;
   case'miss':tone(d,110,t,.18,'square',.08,.005,.1);break;
   case'honk':tone(d,440,t,.09,'square',.06,.002,.03);tone(d,440,t+.14,.12,'square',.06,.002,.04);break;
   case'putt':noiseHit(d,t,.05,.035,180+Math.random()*60,2);break;
   case'engine':tone(d,70,t,.35,'sawtooth',.05,.01,.2);tone(d,110,t+.2,.3,'sawtooth',.04,.01,.2);break;
   case'splash':noiseHit(d,t,.25,.14,1600,.7);noiseHit(d,t+.05,.2,.08,800,.8);break;
   case'swim':noiseHit(d,t,.18,.05,1100,.8);break;
   case'ring':seq([88,84,88,84],.09,'sine',.08);break;
   case'ting':seq([93,100],.07,'sine',.13,.35);break;
   case'mail':noiseHit(d,t,.12,.12,3800,.9);seq([88],.1,'sine',.07,.2);break;
   case'thud':tone(d,90,t,.12,'sine',.25,.002,.1);break;}}
