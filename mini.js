// ---------- mini-games: Packing Rhythm + Delivery Run (canvas, touch + keyboard) ----------
function mgShell(title,hint,build){UI=true;const o=document.createElement('div');o.id='mg';o.innerHTML=`<div class="mgc"><b class="mgt">${title}</b><p class="small">${hint}</p><canvas id="mgcv" width="640" height="800"></canvas><div id="mgctl"></div><button class="go" id="mgGo">${STx.mgGo}</button></div>`;
  document.body.appendChild(o);const cvm=$('mgcv'),x=cvm.getContext('2d');x.setTransform(4,0,0,4,0,0);x.imageSmoothingEnabled=false;$('mgGo').onclick=()=>{$('mgGo').style.display='none';sfx('click');build(cvm,x,o)};return o}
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
// ---------- Box Stack: tap to drop the sliding box onto the stack ----------
function stackGame(done){track('mini',{g:'stack'});const o=mgShell(STx.mgStackT,STx.mgStackH,(cvm,x)=>{
  const N=14,BH=12,COLS=['#d7a56b','#c9935a','#e0b47a','#b98446'];let stack=[{x:35,w:90}],cur={x:0,w:90,d:1};window.__stackSt=()=>({cur,top:stack[stack.length-1]});let _u=0,v=70,run=true,perf=0,t0=performance.now(),last=t0,camY=0,falls=[],fb=null;
  const drop=()=>{if(!run)return;const top=stack[stack.length-1],l=Math.max(cur.x,top.x),r=Math.min(cur.x+cur.w,top.x+top.w),ov=r-l;
    if(ov<=0){falls.push({x:cur.x,w:cur.w,y:0,vy:0,h:stack.length});run=false;sfx('miss');setTimeout(finish,700);return}
    if(Math.abs(cur.x-top.x)<3){stack.push({x:top.x,w:top.w});perf++;fb=[STx.perfect,'#2f8a4a',performance.now()];sfx('perfect')}
    else{const cut=cur.w-ov;falls.push({x:cur.x<top.x?cur.x:r,w:cut,y:0,vy:0,h:stack.length});stack.push({x:l,w:ov});fb=[STx.good,'#2e5e57',performance.now()];sfx('good')}
    if(stack.length>N){setTimeout(finish,400);run=false;return}cur={x:cur.d>0?160-stack[stack.length-1].w:0,w:stack[stack.length-1].w,d:-cur.d};v+=9};
  const finish=()=>{if(o.querySelector('#mgOk'))return;run=false;removeEventListener('keydown',kd);const n=stack.length-1,sc=Math.max(0,Math.min(1,(n+perf*.5)/N));sfx(sc>=.7?'win':sc>=.4?'good':'lose');
    mgEnd(o,`<p><b>${STx.mgScore(Math.round(sc*100))}</b> · ${STx.stackN(n)} · ${STx.perfect} ${perf}</p>`,()=>done(sc))};
  cvm.addEventListener('pointerdown',e=>{e.preventDefault();drop()});const kd=e=>{if(e.key===' '||e.key==='Enter'||e.key.toLowerCase()==='e'){e.preventDefault();drop()}};addEventListener('keydown',kd);
  $('mgctl').innerHTML=`<div class="lanes"><button data-drop style="grid-column:1/-1;background:#7dbf5a;color:#fff">${STx.dropBtn}</button></div>`;o.querySelector('[data-drop]').addEventListener('pointerdown',e=>{e.preventDefault();drop()});
  const frame=ts=>{const dt=Math.min(.05,(ts-last)/1000);last=ts;if(run){cur.x+=cur.d*v*dt;if(cur.x<0){cur.x=0;cur.d=1}if(cur.x+cur.w>160){cur.x=160-cur.w;cur.d=-1}}
    const want=Math.max(0,(stack.length-9)*BH);camY+=(want-camY)*Math.min(1,dt*6);
    const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#3a2f4a');g.addColorStop(1,'#5a4a3a');x.fillStyle=g;x.fillRect(0,0,160,200);
    x.fillStyle='#7a4b2e';x.fillRect(0,190+camY,160,10);
    const box=(bx,by,bw,i)=>{x.fillStyle='#2a1c14';x.fillRect(bx-1,by-1,bw+2,BH+1);x.fillStyle=COLS[i%4];x.fillRect(bx,by,bw,BH-1);x.fillStyle='#efc98f';x.fillRect(bx+bw/2-1,by,2,BH-1);x.fillStyle='#ffffff40';x.fillRect(bx,by,bw,1)};
    stack.forEach((b,i)=>box(b.x,190-(i+1)*BH+camY,b.w,i));
    if(run)box(cur.x,190-(stack.length+1)*BH+camY-14,cur.w,stack.length);
    for(const f of falls){f.vy+=500*dt;f.y+=f.vy*dt;if(f.y<260)box(f.x,190-(f.h+1)*BH+camY+f.y,f.w,9)}
    x.fillStyle='#fff';x.font='bold 11px system-ui';x.textAlign='left';x.fillText(`${stack.length-1}/${N}`,4,12);
    if(fb&&performance.now()-fb[2]<500){x.textAlign='center';x.fillStyle=fb[1];x.fillRect(40,30,80,18);x.fillStyle='#fff';x.fillText(fb[0],80,43)}
    if(!o.querySelector('#mgOk'))requestAnimationFrame(frame)};requestAnimationFrame(frame)})}
// ---------- Coin Flap: tap to flap a flying parcel through box towers, grab coins ----------
function flapGame(done){track('mini',{g:'flap'});const o=mgShell(STx.mgFlapT,STx.mgFlapH,(cvm,x)=>{
  let y=90,vy=0,run=true,coins=0,passed=0,t=0,last=performance.now(),spawn=.8,go=false;window.__flapSt=()=>({y,vy,pipes,GAP});const pipes=[],cs=[],GAP=66,SP=62,BX=40,DUR=45;
  const flap=()=>{if(!run)return;go=true;vy=-155;sfx('tick')};cvm.addEventListener('pointerdown',e=>{e.preventDefault();flap()});
  const kd=e=>{if(e.key===' '||e.key==='ArrowUp'||e.key.toLowerCase()==='w'){e.preventDefault();flap()}};addEventListener('keydown',kd);
  $('mgctl').innerHTML=`<div class="lanes"><button data-flap style="grid-column:1/-1;background:#7dbf5a;color:#fff">${STx.flapBtn}</button></div>`;o.querySelector('[data-flap]').addEventListener('pointerdown',e=>{e.preventDefault();flap()});
  const end=()=>{if(!run)return;run=false;removeEventListener('keydown',kd);const sc=Math.max(0,Math.min(1,(coins*1+passed*.5)/22));sfx(sc>=.6?'win':sc>=.3?'good':'lose');
    mgEnd(o,`<p><b>${STx.flapRes(coins,passed)}</b></p>`,()=>done(sc,coins))};
  const tower=(px,y0,h)=>{for(let yy=y0;yy<y0+h;yy+=12){x.fillStyle='#2a1c14';x.fillRect(px-1,yy,26,12);x.fillStyle=(yy/12|0)%2?'#c9935a':'#d7a56b';x.fillRect(px,yy+1,24,10);x.fillStyle='#efc98f';x.fillRect(px+11,yy+1,2,10)}};
  const frame=ts=>{const dt=Math.min(.04,(ts-last)/1000);last=ts;if(run&&!go){y=90+Math.sin(ts/250)*4}if(run&&go){t+=dt;vy+=420*dt;y+=vy*dt;spawn-=dt;
      if(spawn<=0){spawn=1.55;const gy=30+Math.random()*(200-60-GAP);pipes.push({x:170,gy,p:0});cs.push({x:182,y:gy+GAP/2,g:0});if(Math.random()<.6)cs.push({x:225,y:40+Math.random()*120,g:0})}
      pipes.forEach(p=>p.x-=SP*dt);cs.forEach(c=>c.x-=SP*dt);
      for(const p of pipes){if(!p.p&&p.x+24<BX){p.p=1;passed++}if(BX+7>p.x&&BX-7<p.x+24&&(y-6<p.gy||y+6>p.gy+GAP))end()}
      for(const c of cs){if(!c.g&&Math.hypot(c.x-BX,c.y-y)<10){c.g=1;coins++;sfx('cash')}}
      if(y<6){y=6;vy=Math.max(0,vy)}if(y>192)end();if(t>DUR)end()}
    const g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#8fd0f0');g.addColorStop(1,'#d8f0f8');x.fillStyle=g;x.fillRect(0,0,160,200);
    x.fillStyle='#ffffffaa';for(let i=0;i<4;i++){const cx=((i*60-t*12)%220+220)%220-30;x.fillRect(cx,20+i*30,26,7);x.fillRect(cx+6,15+i*30,14,6)}
    x.fillStyle='#6aab40';x.fillRect(0,192,160,8);
    for(const p of pipes){tower(p.x,0,p.gy);tower(p.x,p.gy+GAP,200-p.gy-GAP)}
    for(const c of cs)if(!c.g){x.fillStyle='#b8860b';x.beginPath();x.arc(c.x,c.y,5,0,7);x.fill();x.fillStyle='#ffd35c';x.beginPath();x.arc(c.x,c.y,4,0,7);x.fill();x.fillStyle='#fff3b0';x.fillRect(c.x-1,c.y-3,2,3)}
    const wing=Math.sin(t*24)>0?-3:2;x.fillStyle='#2a1c14';x.fillRect(BX-8,y-6,16,12);x.fillStyle='#d7a56b';x.fillRect(BX-7,y-5,14,10);x.fillStyle='#efc98f';x.fillRect(BX-1,y-5,2,10);
    x.fillStyle='#fff';x.fillRect(BX-12,y-2+wing,5,4);x.fillRect(BX+7,y-2+wing,5,4);x.fillStyle='#2a1c14';x.fillRect(BX+3,y-3,2,2);
    x.fillStyle='#2a1c14';x.font='bold 11px system-ui';x.textAlign='left';x.fillText(`🪙 ${coins}`,4,13);x.textAlign='right';x.fillText(`${Math.max(0,Math.ceil(DUR-t))}s`,156,13);if(!go){x.textAlign='center';x.fillStyle='#2a1c14cc';x.fillRect(20,120,120,20);x.fillStyle='#fff';x.fillText(STx.tapStart,80,134)}
    if(run||!o.querySelector('#mgOk'))requestAnimationFrame(frame)};requestAnimationFrame(frame)})}
