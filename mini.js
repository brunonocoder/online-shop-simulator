// ---------- mini-games: Packing Rhythm + Delivery Run (canvas, touch + keyboard) ----------
function mgShell(title,hint,build){UI=true;const o=document.createElement('div');o.id='mg';o.innerHTML=`<div class="mgc"><b class="mgt">${title}</b><p class="small">${hint}</p><canvas id="mgcv" width="160" height="200"></canvas><div id="mgctl"></div><button class="go" id="mgGo">${STx.mgGo}</button></div>`;
  document.body.appendChild(o);const cvm=$('mgcv'),x=cvm.getContext('2d');x.imageSmoothingEnabled=false;$('mgGo').onclick=()=>{$('mgGo').style.display='none';sfx('click');build(cvm,x,o)};return o}
function mgEnd(o,html,done){const c=o.querySelector('.mgc'),k=o.querySelector('#mgctl');if(k)k.innerHTML='';c.insertAdjacentHTML('beforeend',`<div class="mgres">${html}<button class="go" id="mgOk">${STx.mgDone}</button></div>`);
  $('mgOk').onclick=()=>{o.remove();UI=false;done()}}
function rhythmGame(done){track('mini',{g:'pack'});const o=mgShell(STx.mgPackT,STx.mgPackH,(cvm,x)=>{
  const LANES=4,KEYS=['d','f','j','k'],COL=['#d7a56b','#7fd6c9','#ffd35c','#ff8fa3'],win=TOUCH?1.35:1,HIT=172,speed=95,N=26;
  const notes=[];let t0=performance.now(),tt=1.4;for(let i=0;i<N;i++){tt+=.42+Math.random()*.38;notes.push({t:tt,l:Math.floor(Math.random()*LANES),s:0})}
  const end=tt+1.4;let per=0,goo=0,mis=0,combo=0,fb=null,run=true;
  $('mgctl').innerHTML=`<div class="lanes">${COL.map((c,i)=>`<button data-l="${i}" style="background:${c}">${'DFJK'[i]}</button>`).join('')}</div>`;
  const hit=l=>{const now=(performance.now()-t0)/1000;let best=null,bd=9;for(const n of notes)if(!n.s&&n.l===l){const d=Math.abs(n.t-now);if(d<bd){bd=d;best=n}}
    if(best&&bd<.08*win){best.s=1;per++;combo++;fb=[STx.perfect,'#2f8a4a',now];sfx('perfect')}else if(best&&bd<.17*win){best.s=2;goo++;combo++;fb=[STx.good,'#2e5e57',now];sfx('good')}else{combo=0;fb=[STx.miss,'#c0392b',now];sfx('miss')}};
  o.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();hit(+b.dataset.l)}));
  const kd=e=>{const i=KEYS.indexOf(e.key.toLowerCase());const j=['arrowleft','arrowdown','arrowup','arrowright'].indexOf(e.key.toLowerCase());const l=i>=0?i:j;if(l>=0){e.preventDefault();hit(l)}};addEventListener('keydown',kd);
  const frame=()=>{if(!run)return;const now=(performance.now()-t0)/1000;x.fillStyle='#2b2433';x.fillRect(0,0,160,200);
    for(let i=0;i<LANES;i++){x.fillStyle=i%2?'#352d40':'#3d3449';x.fillRect(i*40,0,40,200)}
    x.fillStyle='#fff4dc';x.fillRect(0,HIT-1,160,3);
    for(const n of notes){if(n.s)continue;const y=HIT-(n.t-now)*speed;if(y<-12)continue;if(now-n.t>.17*win){n.s=3;mis++;combo=0;fb=[STx.miss,'#c0392b',now];continue}
      const cx=n.l*40+8;x.fillStyle='#2a1c14';x.fillRect(cx-1,y-13,26,26);x.fillStyle=COL[n.l];x.fillRect(cx,y-12,24,24);x.fillStyle='#ffffff66';x.fillRect(cx+2,y-10,8,4);
      if(n.l===0){x.fillStyle='#b98446';x.fillRect(cx+11,y-12,2,24)}if(n.l===1){x.fillStyle='#fff';x.fillRect(cx+4,y-2,16,4)}if(n.l===2){x.fillStyle='#3a2a1e';x.fillRect(cx+5,y-6,14,2);x.fillRect(cx+5,y-1,10,2)}if(n.l===3){x.fillStyle='#c0392b';x.fillRect(cx+10,y-12,4,24);x.fillRect(cx,y-2,24,4)}}
    x.fillStyle='#fff';x.font='bold 11px system-ui';x.textAlign='left';x.fillText(`x${combo}`,4,12);x.textAlign='right';x.fillText(`${per+goo}/${N}`,156,12);
    if(fb&&now-fb[2]<.5){x.textAlign='center';x.fillStyle=fb[1];x.fillRect(40,HIT-40,80,18);x.fillStyle='#fff';x.fillText(fb[0],80,HIT-27)}
    if(now>end){run=false;removeEventListener('keydown',kd);const sc=Math.max(0,Math.min(1,(per+goo*.6)/N));sfx(sc>=.7?'win':sc>=.4?'good':'lose');
      mgEnd(o,`<p><b>${STx.mgScore(Math.round(sc*100))}</b> · ${STx.perfect} ${per} · ${STx.good} ${goo} · ${STx.miss} ${mis}</p>`,()=>done(sc));return}
    requestAnimationFrame(frame)};requestAnimationFrame(frame)})}
function runGame(done){track('mini',{g:'run'});const o=mgShell(STx.mgRunT,STx.mgRunH,(cvm,x)=>{
  let lane=1,t0=performance.now(),last=t0,run=true,dl=0,cr=0,inv=0,spawnT=.6;const objs=[],DUR=22,LX=[30,80,130];
  $('mgctl').innerHTML=`<div class="lanes two"><button data-d="-1">◀</button><button data-d="1">▶</button></div>`;
  const mv=d=>{lane=Math.max(0,Math.min(2,lane+d));sfx('tick')};
  o.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();mv(+b.dataset.d)}));
  cvm.addEventListener('pointerdown',e=>{const r=cvm.getBoundingClientRect();mv(e.clientX-r.left<r.width/2?-1:1)});
  const kd=e=>{const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a'){e.preventDefault();mv(-1)}if(k==='arrowright'||k==='d'){e.preventDefault();mv(1)}};addEventListener('keydown',kd);
  const frame=ts=>{if(!run)return;const now=(ts-t0)/1000,dt=Math.min(.05,(ts-last)/1000);last=ts;const sp=90+now*4;
    spawnT-=dt;if(spawnT<=0&&now<DUR-1.5){spawnT=.45+Math.random()*.4;const l=Math.floor(Math.random()*3),kind=Math.random()<.45?'p':(Math.random()<.5?'h':'w');objs.push({l,y:-14,k:kind});if(Math.random()<.25){const l2=(l+1+Math.floor(Math.random()*2))%3;objs.push({l:l2,y:-14,k:Math.random()<.5?'h':'p'})}}
    x.fillStyle='#7cbc58';x.fillRect(0,0,160,200);x.fillStyle='#8b8d98';x.fillRect(8,0,144,200);x.fillStyle='#eeeadc';
    for(let i=0;i<2;i++)for(let y=-20;y<220;y+=28){const yy=(y+now*sp)%224-20;x.fillRect(54+i*50,yy,2,14)}
    for(const ob of objs){ob.y+=sp*dt;const X=LX[ob.l];
      if(ob.k==='p'){x.fillStyle='#2a1c14';x.fillRect(X-8,ob.y-8,16,16);x.fillStyle='#d7a56b';x.fillRect(X-7,ob.y-7,14,14);x.fillStyle='#efc98f';x.fillRect(X-1,ob.y-7,2,14)}
      else if(ob.k==='h'){x.fillStyle='#4a4a52';x.fillRect(X-10,ob.y-5,20,10);x.fillStyle='#2e2e34';x.fillRect(X-7,ob.y-3,14,6)}
      else{x.fillStyle='#6fa6e0';x.fillRect(X-11,ob.y-4,22,8);x.fillStyle='#a9cdf2';x.fillRect(X-6,ob.y-2,8,2)}
      if(!ob.done&&ob.l===lane&&Math.abs(ob.y-170)<12){ob.done=1;if(ob.k==='p'){dl++;sfx('coin')}else if(inv<=0){cr++;inv=.8;sfx('thud')}}}
    for(let i=objs.length-1;i>=0;i--)if(objs[i].y>220||(objs[i].done&&objs[i].k==='p'))objs.splice(i,1);
    inv-=dt;const X=LX[lane];if(!(inv>0&&Math.floor(now*10)%2)){x.fillStyle='#2a1c14';x.fillRect(X-7,158,14,24);x.fillStyle='#e8581f';x.fillRect(X-6,159,12,10);x.fillStyle='#d7a56b';x.fillRect(X-5,152,10,8);x.fillStyle='#333';x.fillRect(X-6,174,12,6);x.fillStyle='#f08a24';x.fillRect(X-4,166,8,8)}
    x.fillStyle='#fff4dc';x.fillRect(0,0,160,16);x.fillStyle='#3a2a1e';x.font='bold 11px system-ui';x.textAlign='left';x.fillText(`📦 ${dl}  ✖ ${cr}`,4,12);x.textAlign='right';x.fillText(`${Math.max(0,Math.ceil(DUR-now))}s`,156,12);
    if(now>DUR){run=false;removeEventListener('keydown',kd);const sc=Math.max(0,Math.min(1,(dl-cr*1.5)/18));sfx(sc>=.6?'win':'lose');
      mgEnd(o,`<p><b>${STx.mgScore(Math.round(sc*100))}</b> · 📦 ${dl} · ✖ ${cr}</p>`,()=>done(sc,dl,cr));return}
    requestAnimationFrame(frame)};requestAnimationFrame(frame)})}
