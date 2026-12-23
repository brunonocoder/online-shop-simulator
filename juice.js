// ---------- game feel: coin bursts, floating numbers, cash ticker, shake, emote bubbles, running dust ----------
const RM=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
function fxLayer(){let l=$('fxl');if(!l){l=document.createElement('div');l.id='fxl';document.body.appendChild(l)}return l}
function ptOf(el){if(!el)return{x:innerWidth/2,y:innerHeight/2};if(el.getBoundingClientRect){const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}return el}
// coins pop out of `from` and fly to the wallet (or `to`)
function coinBurst(from,n,to){if(RM||!document.body.animate)return;const L=fxLayer(),a=ptOf(from),b=ptOf(to||document.querySelector('.cgold'));n=Math.max(1,Math.min(16,n||8));
  for(let i=0;i<n;i++){const c=document.createElement('i');c.className='fxcoin';L.appendChild(c);const ang=Math.random()*Math.PI*2,r=18+Math.random()*34,mx=a.x+Math.cos(ang)*r,my=a.y+Math.sin(ang)*r-14;
    const an=c.animate([{transform:`translate(${a.x}px,${a.y}px) scale(.5)`,opacity:1},{transform:`translate(${mx}px,${my}px) scale(1.15)`,opacity:1,offset:.32},{transform:`translate(${b.x}px,${b.y}px) scale(.55)`,opacity:.85}],{duration:620+i*45,easing:'cubic-bezier(.35,.6,.45,1)'});
    an.onfinish=()=>{c.remove();if(i%4===0)sfx('tick')}}}
// a number that floats up and fades
function floatNum(txt,at,cls){if(!document.body.animate)return;const L=fxLayer(),p=ptOf(at),e=document.createElement('b');e.className='fxnum '+(cls||'');e.textContent=txt;L.appendChild(e);
  const dy=RM?0:-34;e.animate([{transform:`translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(.8)`,opacity:0},{transform:`translate(${p.x}px,${p.y-8}px) translate(-50%,-50%) scale(1.08)`,opacity:1,offset:.18},{transform:`translate(${p.x}px,${p.y+dy}px) translate(-50%,-50%)`,opacity:0}],{duration:1300,easing:'ease-out'}).onfinish=()=>e.remove()}
// wallet: float +/− on every change and roll the number
let LC=null,LCS=null,LCa=0;
function cashTick(v){const el=document.querySelector('.cgold');if(LCS!==S){LCS=S;LC=v;return}const d=v-LC,from=LC;LC=v;if(!el||Math.abs(d)<1000)return;
  floatNum((d>0?'+':'−')+money(Math.abs(d)),{x:ptOf(el).x-10,y:ptOf(el).y+26},d>0?'pos':'neg');if(RM)return;
  const t0=performance.now(),id=++LCa,run=t=>{if(id!==LCa)return;const k=Math.min(1,(t-t0)/450),e=document.querySelector('.cgold');if(!e)return;e.textContent=money(Math.round(from+(v-from)*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)}
// short shake (screen or an element)
function shake(el,px,ms){el=el||$('cv');if(RM||!el||!el.animate)return;px=px||5;const f=[];for(let i=0;i<7;i++){const k=1-i/7;f.push({transform:`translate(${(Math.random()*2-1)*px*k}px,${(Math.random()*2-1)*px*k}px)`})}f.push({transform:'translate(0,0)'});el.animate(f,{duration:ms||280,easing:'linear'})}
// ---------- world emote bubbles (drawn on the game canvas) ----------
const EMOB={heart:['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'],note:['..XXX','..X.X','..X..','.XX..','XXX..','.X...'],dots:['X.X.X'],
  mail:['XXXXXXX','XX...XX','X.X.X.X','X..X..X','XXXXXXX'],excl:['XX','XX','XX','XX','..','XX'],coin:['.XXX.','XXOXX','XXOXX','XXOXX','.XXX.'],sweat:['..X..','.XXX.','XXXXX','XXXXX','.XXX.']};
const EMOC={heart:'#e8443a',note:'#3a2a1e',dots:'#3a2a1e',mail:'#c0392b',excl:'#e8443a',coin:'#e8a33a',sweat:'#5aa0e8'};
let EMO=[],DUST=[],dustT=0,emoT=4,lastJ=0;
function emote(icon,ref,dur){if(!ref)return;EMO=EMO.filter(e=>e.ref!==ref);EMO.push({icon,ref,t:dur||1.7,d:dur||1.7})}
function iconAt(icon,wx,wy,sc,col){const b=EMOB[icon],R2=v=>Math.round(v*SC),w=b[0].length,h=b.length,bw=w+4,bh=h+4,x0=wx-bw/2,y0=wy-bh;
  cx.save();cx.translate(R2(wx-camX),R2(wy-camY));cx.scale(sc,sc);cx.translate(-R2(wx-camX),-R2(wy-camY));
  cx.fillStyle='#3a2a1e';cx.fillRect(R2(x0-1-camX),R2(y0-1-camY),R2(bw+2),R2(bh+2));cx.fillStyle='#fffaf0';cx.fillRect(R2(x0-camX),R2(y0-camY),R2(bw),R2(bh));
  cx.fillStyle='#3a2a1e';cx.fillRect(R2(wx-1-camX),R2(y0+bh-camY),R2(2),R2(2));cx.fillStyle='#fffaf0';cx.fillRect(R2(wx-1-camX),R2(y0+bh-camY),R2(2),R2(1));
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=b[j][i];if(ch==='.')continue;cx.fillStyle=ch==='O'?'#fff2a8':col||EMOC[icon];cx.fillRect(R2(x0+2+i-camX),R2(y0+2+j-camY),R2(1),R2(1))}cx.restore()}
function drawEmotes(ts){const dt=Math.min(.05,(ts-lastJ)/1000||0);lastJ=ts;
  for(const e of EMO){e.t-=dt;const r=e.ref,mp=r.map||(WALKERS.includes(r)||r===CAT?'town':null);if(mp&&mp!==CUR)continue;if(r.when&&!r.when())continue;const age=e.d-e.t,sc=RM?1:age<.15?.4+age/.15*.6:e.t<.25?Math.max(.2,e.t/.25):1;iconAt(e.icon,r.x,r.y-34-(RM?0:Math.min(age,.3)*6),sc)}
  EMO=EMO.filter(e=>e.t>0);
  if(CUR==='town'&&S&&typeof mailUnread==='function'&&mailUnread()>0&&!UI)iconAt('mail',2*TS+8,8*TS-6+(RM?0:Math.sin(ts/260)*1.5),1)}
function drawDust(ts){const dt=Math.min(.05,(ts-(drawDust.l||ts))/1000);drawDust.l=ts;
  if(!RM&&S&&!UI&&PL.walking&&(RUN>0||KEYS.shift)){dustT-=dt;if(dustT<=0){dustT=.07;DUST.push({x:PL.x+(Math.random()-.5)*5,y:PL.y-1,t:.42,v:(Math.random()-.5)*6})}}
  const R2=v=>Math.round(v*SC),m=MP();for(const p of DUST){p.t-=dt;p.x+=p.v*dt;p.y-=4*dt;const a=Math.max(0,p.t/.42),s=1.5+(1-a)*2;cx.fillStyle=m.outdoor?`rgba(236,224,200,${a*.7})`:`rgba(214,184,140,${a*.6})`;cx.fillRect(R2(p.x-s/2-camX),R2(p.y-s/2-camY),R2(s),R2(s))}
  DUST=DUST.filter(p=>p.t>0)}
// townsfolk sometimes hum or think
function juiceUpdate(dt){if(!S||UI||CUR!=='town')return;emoT-=dt;if(emoT>0)return;emoT=3+Math.random()*4;
  const vis=WALKERS.filter(w=>w.init&&Math.abs(w.x-PL.x)<VW/2&&Math.abs(w.y-PL.y)<VH/2);if(!vis.length)return;const w=vis[Math.floor(Math.random()*vis.length)];emote(['note','dots','note','heart'][Math.floor(Math.random()*4)],w,1.5)}
// ---------- month-end tally: lines count in one by one, profit stamp, coins or shake, records ----------
function tallyFX(profit,sold){const sh=$('ui').firstChild;if(!sh)return;const best=S.best||(S.best={p:null,o:0}),recP=G.hist.length>1&&profit>0&&(best.p==null||profit>best.p),recO=G.hist.length>1&&sold>best.o;
  best.p=best.p==null?profit:Math.max(best.p,profit);best.o=Math.max(best.o,sold);
  const lns=[...sh.querySelectorAll('.ln')],tot=sh.querySelector('.ln.tot');let i=0,tm=0,fin=false;
  const badge=()=>{if(!(recP||recO))return;const p=document.createElement('p');p.className='rec';p.textContent='🏆 '+(LANG==='vi'?(recP?'Kỷ lục lãi mới!':'Kỷ lục đơn mới!'):(recP?'New profit record!':'New orders record!'));sh.insertBefore(p,sh.firstChild);sfx('great')};
  const end=()=>{if(fin)return;fin=true;clearTimeout(tm);lns.forEach(l=>l.classList.remove('tl0'));if(tot){const b=tot.querySelector('b');b.textContent=money(profit);b.classList.add('stamp');sfx('thud');
      if(profit>0)coinBurst(b,Math.min(14,4+Math.round(profit/1e6)));else if(profit<0)shake(sh,6,320)}setTimeout(badge,350)};
  if(RM||!lns.length)return end();lns.forEach(l=>l.classList.add('tl0'));
  const step=()=>{if(fin)return;if(i>=lns.length)return end();const l=lns[i++];l.classList.remove('tl0');l.classList.add('tl1');
    if(l===tot){const b=l.querySelector('b'),t0=performance.now(),run=t=>{if(fin)return;const k=Math.min(1,(t-t0)/650);b.textContent=money(Math.round(profit*(1-Math.pow(1-k,3))));if(k<1){if(Math.random()<.35)sfx('tick');requestAnimationFrame(run)}else{tm=setTimeout(step,120);if(i>=lns.length)end()}};requestAnimationFrame(run);return}
    sfx('tick');tm=setTimeout(step,150)};
  sh.addEventListener('pointerdown',end,{once:true});tm=setTimeout(step,250)}
