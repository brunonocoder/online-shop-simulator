// ---------- world: camera, rendering, movement, doors, input ----------
let CUR='room',PEND=null,FADE=0,RUN=0;try{RUN=Math.min(2,Math.max(0,+(localStorage.getItem('oss1-run')||0)))}catch(e){}
const MP=()=>MAPS[CUR];
const cv=$('cv'),cx=cv.getContext('2d');let DPR=1,SC=2,VW=0,VH=0,camX=0,camY=0;
function computeScale(){const m=MP(),w=innerWidth,h=innerHeight;let base;
  if(m.outdoor)base=Math.floor(Math.min(w/(18*TS),h/(13*TS)));else base=Math.floor(Math.min(w/((m.W+1)*TS),(h-110)/((m.H+1.5)*TS)));
  base=Math.max(2,Math.min(m.outdoor?4:5,base));SC=base*DPR;VW=cv.width/SC;VH=cv.height/SC}
function resize(){DPR=Math.min(3,window.devicePixelRatio||1);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;computeScale();if(S)hud()}
addEventListener('resize',resize);resize();
function setMap(k,tx,ty,dir){if(k!=='town'&&PL.ride){PL.ride=false;if(S)S.bikeP=bikeHome()}CUR=k;PL.x=tx*TS+8;PL.y=ty*TS+14;PL.dir=dir||0;path=null;pending=null;FADE=1;computeScale();if(S)S.map=k;sfx('tick')}
function enterDoor(d){if(PL.ride&&CUR==='town'){PL.ride=false;S.bikeP={x:d.x*TS+8+(d.x<10?14:-14),y:(d.y+1)*TS+13}}setMap(d.to,d.tx,d.ty,d.dir);if(PEND){const it=PEND;setTimeout(()=>{if(!UI)goTo(it)},120)}hud()}
const KEYS={};addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;KEYS[e.key.toLowerCase()]=1;if((e.key==='e'||e.key==='E'||e.key===' ')&&!UI&&S){const it=near();if(it){e.preventDefault();doInteract(it)}}});addEventListener('keyup',e=>{KEYS[e.key.toLowerCase()]=0});
const JOY={x:0,y:0};let ptr=null;
cv.addEventListener('pointerdown',e=>{if(UI||!S)return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,joy:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!ptr||e.pointerId!==ptr.id)return;const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y,m=Math.hypot(dx,dy);
  if(!ptr.joy&&m>14){if(typeof AP!=='undefined'&&AP)apEnd(true);ptr.joy=true;path=null;pending=null;PEND=null;const j=$('joy');j.style.left=ptr.x+'px';j.style.top=ptr.y+'px';j.style.display='block'}
  if(ptr.joy){const k=Math.min(1,m/42);JOY.x=m?dx/m*k:0;JOY.y=m?dy/m*k:0;$('joy').firstChild.style.transform=`translate(${JOY.x*30}px,${JOY.y*30}px)`}});
const endPtr=e=>{if(!ptr||e.pointerId!==ptr.id)return;if(!ptr.joy&&e.type==='pointerup')tap(e.clientX,e.clientY);ptr=null;JOY.x=JOY.y=0;$('joy').style.display='none'};
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
function ptile(){return[Math.floor(PL.x/TS),Math.floor((PL.y-3)/TS)]}
function bfs(){const m=MP(),W=m.W,H=m.H,D=new Int16Array(W*H).fill(-1),prev=new Int16Array(W*H).fill(-1),[sx,sy]=ptile(),s=sy*W+sx,q=[s];D[s]=0;
  for(let h=0;h<q.length;h++){const c=q[h],x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=ny*W+nx;if(!walk(nx,ny)||D[n]>=0)continue;D[n]=D[c]+1;prev[n]=c;q.push(n)}}return{D,prev,s,W}}
function route(B,g){const out=[];let c=g;while(c!==B.s&&c>=0){out.unshift([c%B.W,(c/B.W)|0]);c=B.prev[c]}return out}
function doorTo(k){const m=MP();if(CUR==='island')return{x:16,y:21};return CUR==='town'?m.doors.find(d=>d.to===k):m.doors[0]}
function goTo(it){if(it.map!==CUR){const d=doorTo(it.map);if(!d)return;const B=bfs(),g=d.y*B.W+d.x;if(B.D[g]<0)return;path=route(B,g);pending=null;PEND=it;if(!path.length){path=null;enterDoor(d)}return}
  PEND=null;const B=bfs(),m=MP();let best=-1,bd=1e9;for(let i=0;i<m.W*m.H;i++){if(B.D[i]<0)continue;const x=(i%m.W)*TS+8,y=((i/m.W)|0)*TS+8;if(Math.hypot(x-it.cx,y-it.cy)<=it.r&&B.D[i]<bd){bd=B.D[i];best=i}}
  if(best<0)return;path=route(B,best);pending=it;if(!path.length){path=null;pending=null;doInteract(it)}}
function tap(sx,sy){if(typeof AP!=='undefined'&&AP)apEnd(true);const wx=sx*DPR/SC+camX,wy=sy*DPR/SC+camY,tx=Math.floor(wx/TS),ty=Math.floor(wy/TS),m=MP();
  if(CUR==='town'){const w=[...WALKERS.filter(w=>w.init),...(CAT.init?[Object.assign(CAT,{k:'cat'})]:[]),...(typeof PETS!=='undefined'?PETS.filter(p=>p.init).map(p=>Object.assign(p,{k:'pet'})):[])].find(w=>Math.abs(wx-w.x)<=9&&wy>=w.y-(w.k==='cat'?14:32)&&wy<=w.y+3);if(w){w.wait=Math.max(w.wait,5);w.path=[];const it=lifeItem(w);mark={x:it.cx,y:it.cy,t:.5};goTo(it);return}}
  for(const it of liveItems()){const n=it.npc&&NPCS[it.npc];const hit=n?(Math.abs(wx-n.x)<=9&&wy>=n.y-32&&wy<=n.y+2):it.tiles.some(t=>t[0]===tx&&t[1]===ty);if(hit){mark={x:it.cx,y:it.cy,t:.5};goTo(it);return}}
  const d=m.doors.find(d=>d.x===tx&&(d.y===ty||d.y===ty+1));PEND=null;
  if(d){const B=bfs(),g=d.y*B.W+d.x;if(B.D[g]>=0){path=route(B,g);if(!path.length)path=null;pending=null;mark={x:d.x*TS+8,y:d.y*TS+8,t:.5}}return}
  if(!walk(tx,ty))return;const B=bfs(),g=ty*B.W+tx;if(B.D[g]<0)return;path=route(B,g);if(!path.length)path=null;pending=null;mark={x:tx*TS+8,y:ty*TS+8,t:.5}}
function doInteract(it){if(UI)return;const n=it.npc&&NPCS[it.npc];const dx=it.cx-PL.x,dy=it.cy-(PL.y-8);PL.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):(dy>0?0:1);if(n)n.dir=face(n);it.fn()}
$('act').onclick=()=>{const it=near();if(it)doInteract(it)};
function solidAt(px,py){return!walk(Math.floor(px/TS),Math.floor(py/TS))}
function unstick(){const m=MP(),tx0=Math.floor(PL.x/TS),ty0=Math.floor(PL.y/TS);let best=null,bd=1e9;for(let r=0;r<=4&&!best;r++)for(let ty=ty0-r;ty<=ty0+r;ty++)for(let tx=tx0-r;tx<=tx0+r;tx++){if(!walk(tx,ty))continue;const cx=tx*TS+8,cy=ty*TS+14;if(!free(cx,cy))continue;const d=Math.hypot(cx-PL.x,cy-PL.y);if(d<bd){bd=d;best=[cx,cy]}}if(best){PL.x=best[0];PL.y=best[1]}}
function free(x,y){return!solidAt(x-4,y-5)&&!solidAt(x+4,y-5)&&!solidAt(x-4,y-1)&&!solidAt(x+4,y-1)&&!(PL.ride&&wetAt(x,y-2))}
let last=0;
function checkDoor(){const[tx,ty]=ptile(),d=MP().doors.find(d=>d.x===tx&&d.y===ty);if(d)enterDoor(d)}
function update(dt){PL.walking=false;if(FADE>0)FADE=Math.max(0,FADE-dt*3);lifeUpdate(dt);juiceUpdate(dt);trafficUpdate(dt);swimUpdate(dt);if(UI||!S)return;if(!free(PL.x,PL.y))unstick();const lv=Math.max(RUN,KEYS.shift?1:0),run=lv>0,SPD=PL.ride?(PL.rv=Math.min(330,(PL.rv||110)+dt*560)):64*[1,2,3][lv]*(PL.swim?.5:1);
  let vx=(KEYS.d||KEYS.arrowright?1:0)-(KEYS.a||KEYS.arrowleft?1:0),vy=(KEYS.s||KEYS.arrowdown?1:0)-(KEYS.w||KEYS.arrowup?1:0);
  if(!vx&&!vy){vx=JOY.x;vy=JOY.y}const mg=Math.hypot(vx,vy);
  if(mg>.15){path=null;pending=null;PEND=null;const k=Math.min(1,mg)/mg;const dx=vx*k*SPD*dt,dy=vy*k*SPD*dt;if(free(PL.x+dx,PL.y))PL.x+=dx;if(free(PL.x,PL.y+dy))PL.y+=dy;PL.dir=Math.abs(vx)>Math.abs(vy)?(vx>0?2:3):(vy>0?0:1);if(Math.abs(vx)>.2)PL.face=vx>0?2:3;PL.walking=true;checkDoor()}
  else if(path&&path.length){const[tx,ty]=path[0],gx=tx*TS+8,gy=ty*TS+14,dx=gx-PL.x,dy=gy-PL.y,d=Math.hypot(dx,dy),st=SPD*dt;
    if(d<=st){PL.x=gx;PL.y=gy;path.shift();const door=MP().doors.find(q=>q.x===tx&&q.y===ty);if(door){path=null;enterDoor(door);return}
      if(!path.length){path=null;if(pending){const it=pending;pending=null;doInteract(it)}}}
    else{PL.x+=dx/d*st;PL.y+=dy/d*st;PL.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):(dy>0?0:1);if(Math.abs(dx)>1)PL.face=dx>0?2:3}PL.walking=true}
  if(PL.walking){PL.t+=dt*[1,1.6,2.2][lv];PL.st=(PL.st||0)-dt*[1,1.5,2][lv];if(PL.st<=0){PL.st=PL.ride?.13:PL.swim?.55:.3;sfx(PL.ride?'putt':PL.swim?'swim':'step')}}else{PL.t=0;PL.rv=60}if(mark){mark.t-=dt;if(mark.t<=0)mark=null}
  const it=UI?null:near(),a=$('act');if(it){a.textContent='▶ '+(it.lab||T.lab[it.id]);a.style.display='block'}else a.style.display='none'}
function sign(x,y,txt){const R2=v=>Math.round(v*SC);cx.font=`${Math.round(6.5*SC)}px Pixel,system-ui,sans-serif`;const w=cx.measureText(txt).width+R2(8),px=R2(x*TS-camX),py=R2(y*TS-camY),h=R2(9);
  cx.fillStyle='#4a2c18';cx.fillRect(px-w/2-SC,py-h/2-SC,w+2*SC,h+2*SC);cx.fillStyle='#b8834e';cx.fillRect(px-w/2,py-h/2,w,h);cx.fillStyle='#d4a06a';cx.fillRect(px-w/2,py-h/2,w,SC);cx.fillStyle='#3a2212';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(txt,px,py+SC*.5)}
function draw(ts){cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;cx.fillStyle='#16121c';cx.fillRect(0,0,cv.width,cv.height);
  const m=MP(),mw=m.W*TS,mh=m.H*TS,R2=v=>Math.round(v*SC);
  camX=mw<=VW?(mw-VW)/2:Math.max(0,Math.min(mw-VW,PL.x-VW/2));camY=mh<=VH?(mh-VH)/2-(m.outdoor?0:12):Math.max(0,Math.min(mh-VH,PL.y-14-VH/2));
  cx.drawImage(m.gc,R2(-camX),R2(-camY),R2(mw),R2(mh));if(typeof drawUnder==='function')try{drawUnder(ts)}catch(e){}
  if(mark){cx.strokeStyle='#fff';cx.lineWidth=SC/2;cx.globalAlpha=mark.t*2;cx.strokeRect(R2(mark.x-6-camX),R2(mark.y-6-camY),R2(12),R2(12));cx.globalAlpha=1}
  const ents=[...Object.entries(NPCS).filter(([k,n])=>n.map===CUR&&here(k)).map(([k,n])=>({k,x:n.x,y:n.y,dir:n.dir,f:0})),{k:'me',x:PL.x,y:PL.y,dir:PL.dir,f:PL.walking?[1,0,2,0][Math.floor(PL.t*8)%4]:0},...lifeEnts(),...extraEnts(),...petEnts()].sort((a,b)=>a.y-b.y);drawSeasonGround(ts);drawDust(ts);drawRipples();
  for(const e of ents){if(e.k==='me'&&PL.sleeping)continue;if(e.k==='cat'){drawCat(ts);continue}if(e.k==='pet'){drawPet(e.p,R2,ts);continue}if(e.k==='veh'){drawVeh(e.v,R2);continue}if(e.k==='pbike'){drawParked(e.b,R2);continue}if(e.k==='me'&&PL.ride){drawMeRide(e,R2);continue}const fr=FR[e.k];if(!fr)continue;if(e.k==='me'&&PL.swim){drawMeSwim(e,fr,R2,ts);continue}cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(R2(e.x-camX),R2(e.y-camY),R2(6),R2(2.5),0,0,7);cx.fill();
    const bob=e.k!=='me'&&!e.mv&&Math.sin(ts/600+e.k.length*1.7)>.92?1:0;if(typeof drawBody==='function')drawBody(e,fr,R2,ts,bob);else cx.drawImage(fr[e.dir][e.f],R2(e.x-8-camX),R2(e.y-32-camY+bob),R2(16),R2(33));blink18(e,R2,bob,ts)}
  cx.drawImage(m.fc,R2(-camX),R2(-camY),R2(mw),R2(mh));drawSeasonFront(ts);drawFX18(ts);drawBirds(ts);
  if(m.outdoor&&S)m.signs.forEach(([x,y,i])=>sign(x,y,T.places[i]));
  // quest marker (on the target, or on the door that leads to it)
  if(S&&!UI){const qt=QTARGET[S.slots===0?'sleep':S.q],it=qt&&allItems().find(i=>i.id===qt&&(!i.npc||here(i.npc)));
    if(it){let bx,by;if(it.map===CUR){bx=it.npc?NPCS[it.npc].x:it.cx;by=it.npc?NPCS[it.npc].y-36:it.cy-14}else{const d=doorTo(it.map);if(d){bx=d.x*TS+8;by=d.y*TS-14}}
      if(bx!=null){by+=Math.sin(ts/200)*1.5;cx.fillStyle='#ffd35c';cx.strokeStyle='#3a2a1e';cx.lineWidth=SC/2;cx.fillRect(R2(bx-3.5-camX),R2(by-10-camY),R2(7),R2(9));cx.strokeRect(R2(bx-3.5-camX),R2(by-10-camY),R2(7),R2(9));cx.fillStyle='#3a2a1e';cx.fillRect(R2(bx-.75-camX),R2(by-8.5-camY),R2(1.5),R2(4));cx.fillRect(R2(bx-.75-camX),R2(by-3.5-camY),R2(1.5),R2(1.2))}}}
  drawEmotes(ts);
  if(S&&G){const used=dayUsed(),k=m.outdoor?1:.45;
    if(used>=4){const lamps=m.outdoor?m.lamps.map(([a,b])=>[a*TS+8,b*TS-13]):[[m.W*TS/2,30]];for(const[lx,ly]of lamps){const g=cx.createRadialGradient(R2(lx-camX),R2(ly-camY),0,R2(lx-camX),R2(ly-camY),R2(m.outdoor?40:90));g.addColorStop(0,`rgba(255,214,120,${(.35*lampF(lx,ts)).toFixed(3)})`);g.addColorStop(1,'rgba(255,214,120,0)');cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height)}}
    cx.fillStyle=used<=3?`rgba(255,150,70,${used*.045*k})`:`rgba(30,40,120,${(.14+(used-3)*.08)*k})`;cx.fillRect(0,0,cv.width,cv.height);
    if(m.outdoor&&isRainy()){cx.fillStyle='rgba(40,60,110,.12)';cx.fillRect(0,0,cv.width,cv.height);cx.fillStyle='rgba(190,215,255,.55)';for(let i=0;i<90;i++){const X=((i*131)%997)/997*cv.width,Y=((ts/1000*cv.height*1.4)+i*97)%cv.height;cx.fillRect(X-((Y/cv.height)*SC*3),Y,SC/2,SC*4)}}}
  if(FX){cx.globalAlpha=Math.min(1,FX.t);for(let i=0;i<46;i++){const X=(i*97%101)/101*cv.width,sp=FX.good?.25:.7,Y=((ts/1000*sp*cv.height*(1+(i%3)*.3))+i*73)%cv.height;if(FX.good){cx.fillStyle=i%4?'#ffd35c':'#fff2a8';cx.fillRect(X,Y,3*SC/2,3*SC/2)}else{cx.fillStyle='#8fb3e8';cx.fillRect(X,Y,SC/2,4*SC)}}cx.globalAlpha=1}
  if(FADE>0){cx.fillStyle=`rgba(10,8,14,${FADE})`;cx.fillRect(0,0,cv.width,cv.height)}}
const isRainy=()=>!!(G&&(typeof wkWx==='function'&&S?wkWx().rain:[8,9,10].includes(cal())));
function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(FX){FX.t-=dt;if(FX.t<=0)FX=null}update(dt);draw(ts);requestAnimationFrame(loop)}
function hideHint(){const h=$('hint');if(h)h.style.display='none'}
function setHint(){$('hint').textContent=matchMedia('(pointer:coarse)').matches?T.hintT:T.hintK}
// ---------- town life: walkers, cat, birds, seasons ----------
const WALK_WP=[[2,10],[30,11],[15,16],[13,8],[24,8],[6,11],[20,11],[10,18],[22,20],[17,12],[24,20],[3,13],[19,19]];
const WALKERS=['p1','p2','p3','p4'].map((k,i)=>({k,x:0,y:0,path:[],wait:1+i*2,dir:0,t:0,init:false,walking:false}));
const CAT={x:0,y:0,home:[20,15],path:[],wait:2,dir:2,t:0,nap:0,init:false};let BIRDS=[],birdT=4;
function townOK(tx,ty){const m=MAPS.town;return tx>=0&&ty>=0&&tx<m.W&&ty<m.H&&!m.solid[ty][tx]&&m.g[ty][tx]!=='w'&&!m.doors.some(d=>d.x===tx&&d.y===ty)}
function townRoute(sx,sy,gx,gy){const m=MAPS.town,W=m.W,H=m.H,prev=new Int16Array(W*H).fill(-2),s=sy*W+sx,g=gy*W+gx,q=[s];prev[s]=-1;
  for(let h=0;h<q.length;h++){const c=q[h];if(c===g)break;const x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=ny*W+nx;if(!townOK(nx,ny)||prev[n]!==-2)continue;prev[n]=c;q.push(n)}}
  if(prev[g]===-2)return[];const out=[];let c=g;while(c!==s&&c>=0){out.unshift([c%W,(c/W)|0]);c=prev[c]}return out}
function placeOn(o,tx,ty){o.x=tx*TS+8;o.y=ty*TS+14}
function losOK(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/4);for(let i=1;i<=n;i++){const px=x0+(x1-x0)*i/n,py=y0+(y1-y0)*i/n;for(const[ox,oy]of[[-4,-3],[4,-3],[-4,0],[4,0]])if(!townOK(Math.floor((px+ox)/TS),Math.floor((py+oy)/TS)))return false}return true}
function smoothPath(o,p){if(p.length<2)return p;const out=[];let sx=o.x,sy=o.y,i=0;while(i<p.length){let j=i;for(let k=p.length-1;k>i;k--){if(losOK(sx,sy,p[k][0]*TS+8,p[k][1]*TS+14)){j=k;break}}out.push(p[j]);sx=p[j][0]*TS+8;sy=p[j][1]*TS+14;i=j+1}return out}
function stepTo(o,spd,dt){const[tx,ty]=o.path[0],gx=tx*TS+8,gy=ty*TS+14,dx=gx-o.x,dy=gy-o.y,d=Math.hypot(dx,dy),last=o.path.length===1,tv=last&&d<14?spd*Math.max(.35,d/14):spd;o.v=(o.v||0)+(tv-(o.v||0))*Math.min(1,dt*5);const st=o.v*dt;o.walking=true;o.t+=dt*Math.max(.45,o.v/spd);
  if(d<=Math.max(st,.4)){o.x=gx;o.y=gy;o.path.shift();if(!o.path.length)o.v=0}else{o.x+=dx/d*st;o.y+=dy/d*st;const ax=Math.abs(dx),ay=Math.abs(dy);if(ax>ay*1.3)o.dir=dx>0?2:3;else if(ay>ax*1.3)o.dir=dy>0?0:1}}
function lifeUpdate(dt){if(CUR!=='town'||!S||UI)return;
  for(const w of WALKERS){if(!w.init){const ok=WALK_WP.filter(([a,b])=>townOK(a,b)),p=ok[Math.floor(Math.random()*ok.length)];placeOn(w,p[0],p[1]);w.init=true}
    if(w.wait>0){w.wait-=dt;w.walking=false;continue}
    if(!w.path.length){const ok=WALK_WP.filter(([a,b])=>townOK(a,b)),p=ok[Math.floor(Math.random()*ok.length)];w.path=smoothPath(w,townRoute(Math.floor(w.x/TS),Math.floor(w.y/TS),p[0],p[1]).slice(0,40));w.wait=1.5+Math.random()*4;w.walking=false;continue}
    if(Math.hypot(PL.x-w.x,PL.y-w.y)<13){w.walking=false;w.v=0;w.blk=(w.blk||0)+dt;if(w.blk>1.5){w.blk=0;w.path=[]}continue}w.blk=0;stepTo(w,30,dt)}
  if(!CAT.init){placeOn(CAT,CAT.home[0],CAT.home[1]);CAT.init=true}
  if(CAT.wait>0){CAT.wait-=dt;CAT.walking=false}else if(!CAT.path.length){if(Math.random()<.45){CAT.nap=6+Math.random()*8;CAT.wait=CAT.nap}else{const cx=Math.floor(CAT.x/TS),cy=Math.floor(CAT.y/TS),c=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(townOK(cx+a,cy+b)&&Math.abs(cx+a-CAT.home[0])<6&&Math.abs(cy+b-CAT.home[1])<5)c.push([cx+a,cy+b]);const p=c[Math.floor(Math.random()*c.length)];if(p)CAT.path=smoothPath(CAT,townRoute(cx,cy,p[0],p[1]));CAT.wait=.5;CAT.nap=0}}else{CAT.nap=0;stepTo(CAT,22,dt)}
  birdT-=dt;if(birdT<=0){birdT=8+Math.random()*10;const y=20+Math.random()*120,n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++)BIRDS.push({x:camX-20-i*14,y:y+i*6+Math.random()*6,v:34+Math.random()*10,t:Math.random()*6})}
  BIRDS.forEach(b=>{b.x+=b.v*dt;b.t+=dt});BIRDS=BIRDS.filter(b=>b.x<camX+VW+40)}
function lifeEnts(){if(CUR!=='town')return[];return[...WALKERS.filter(w=>w.init).map(w=>({k:w.k,x:w.x,y:w.y,dir:w.dir,mv:w.walking,f:w.walking?[1,0,2,0][Math.floor(w.t*6.5)%4]:0})),...(CAT.init?[{k:'cat',x:CAT.x,y:CAT.y,dir:CAT.dir,f:0}]:[])]}
function drawCat(ts){const R2=v=>Math.round(v*SC),x=CAT.x-camX,y=CAT.y-camY-2,P=(a,b,w,h,c)=>{cx.fillStyle=c;cx.fillRect(R2(x+a),R2(y+b),R2(w),R2(h))},fl=CAT.dir===3?-1:1;
  cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(x),R2(y+2),R2(5),R2(1.8),0,0,7);cx.fill();
  const c1='#e8a35a',c2='#c47a36',st=CAT.walking?Math.floor(CAT.t*10)%2:0;
  if(CAT.nap>0){P(-5,-4,10,4,c1);P(-5,-4,10,1,c2);P(3*fl-1,-6,4,3,c1);P(3*fl-1,-7,1,1,c2);P(3*fl+2,-7,1,1,c2);const z=Math.floor(ts/600)%3;cx.fillStyle='#fff';cx.font=`${R2(5)}px Pixel,monospace`;cx.fillText('z'.repeat(z+1),R2(x+6),R2(y-9));return}
  P(-4,-6,8,4,c1);P(-4,-6,8,1,c2);P(-4,-2,2,2+st,c2);P(2,-2,2,3-st,c2);P(fl>0?3:-7,-9,4,4,c1);P(fl>0?3:-7,-10,1,1,c2);P(fl>0?6:-4,-10,1,1,c2);P(fl>0?5:-6,-8,1,1,'#2a1c14');
  const tw=Math.sin(ts/300)*1.5;P(fl>0?-6:4,-8+tw,2,3,c2)}
function drawBirds(ts){if(CUR!=='town')return;const R2=v=>Math.round(v*SC);cx.fillStyle='#2a2a33';for(const b of BIRDS){const fy=Math.sin(b.t*12)>0?-1:1,x=b.x-camX,y=b.y-camY;cx.fillRect(R2(x),R2(y),R2(1.5),R2(1.5));cx.fillRect(R2(x-2.5),R2(y+fy),R2(2.5),R2(1));cx.fillRect(R2(x+1.5),R2(y+fy),R2(2.5),R2(1))}}
// seasonal / festival decoration (calendar month)
function calM(){return G?((G.month-1+MO0)%12)+1:5}
function drawSeasonGround(ts){if(CUR!=='town'||!G)return;const R2=v=>Math.round(v*SC),c=calM();
  if(c>=8&&c<=10&&isRainy&&isRainy()){cx.fillStyle='rgba(120,150,190,.35)';[[6,10.6],[14,11.3],[23,10.4],[27,11.5],[16,15],[12,13.5]].forEach(([a,b])=>{cx.beginPath();cx.ellipse(R2(a*TS-camX),R2(b*TS-camY),R2(9),R2(3),0,0,7);cx.fill()})}
  if(c===12){const X=31*TS-camX-6,Y=8*TS-camY+12;cx.fillStyle='#5e3a22';cx.fillRect(R2(X-1.5),R2(Y-4),R2(3),R2(5));[[0,-22,5],[0,-16,8],[0,-9,11]].forEach(([a,b,w])=>{cx.fillStyle='#2f6e36';cx.beginPath();cx.moveTo(R2(X+a),R2(Y+b-6));cx.lineTo(R2(X+a-w),R2(Y+b+3));cx.lineTo(R2(X+a+w),R2(Y+b+3));cx.closePath();cx.fill()});
    ['#ffd35c','#ff8fa3','#7fd6c9','#e8443a'].forEach((col,i)=>{if((Math.floor(ts/400)+i)%2){cx.fillStyle=col;cx.fillRect(R2(X-6+i*4),R2(Y-14+((i*5)%9)),R2(2),R2(2))}});cx.fillStyle='#ffd35c';cx.fillRect(R2(X-1.5),R2(Y-30),R2(3),R2(3))}
  if(c===1||c===2){[[5,8],[16,8],[23,8],[27,8]].forEach(([a,b])=>{const X=a*TS+8-camX,Y=b*TS+14-camY;cx.fillStyle='#b85a32';cx.fillRect(R2(X-5),R2(Y-8),R2(10),R2(8));cx.fillStyle='#5e3a22';cx.fillRect(R2(X-.5),R2(Y-22),R2(1),R2(14));[[-6,-24],[5,-26],[-3,-30],[3,-19],[-7,-17],[7,-21]].forEach(([p,q])=>{cx.fillStyle='#f2c21c';cx.fillRect(R2(X+p),R2(Y+q),R2(3),R2(3));cx.fillStyle='#e8443a';cx.fillRect(R2(X+p+1),R2(Y+q+1),R2(1),R2(1))})})}}
function drawSeasonFront(ts){if(CUR!=='town'||!G)return;const R2=v=>Math.round(v*SC),c=calM();
  const lant=(X,Y,col,shape)=>{const sw=Math.sin(ts/500+X)*1;cx.fillStyle='#3a2a1e';cx.fillRect(R2(X+sw),R2(Y-4),R2(.8),R2(4));if(shape==='star'){cx.fillStyle=col;cx.beginPath();for(let i=0;i<10;i++){const r=i%2?2.2:5,a=-Math.PI/2+i*Math.PI/5;cx.lineTo(R2(X+sw+Math.cos(a)*r),R2(Y+4+Math.sin(a)*r))}cx.closePath();cx.fill()}else{cx.fillStyle=col;cx.fillRect(R2(X+sw-3.5),R2(Y),R2(7),R2(8));cx.fillStyle='#f2c21c';cx.fillRect(R2(X+sw-3.5),R2(Y),R2(7),R2(1));cx.fillRect(R2(X+sw-3.5),R2(Y+7),R2(7),R2(1));cx.fillRect(R2(X+sw-.5),R2(Y+8),R2(1),R2(3))}};
  if(c===9){for(let i=0;i<10;i++){const t=(i+.5)/10,X=9*TS+9+(12*TS)*t-camX,Y=9*TS-10+Math.sin(t*Math.PI)*10-camY;lant(X,Y+2,['#ffd35c','#e8443a','#7fd6c9','#ff8fa3'][i%4],'star')}}
  if(c===1||c===2){for(let i=0;i<8;i++){const t=(i+.5)/8,X=9*TS+9+(12*TS)*t-camX,Y=9*TS-10+Math.sin(t*Math.PI)*10-camY;lant(X,Y+2,'#d6262d','box')}[[4,6],[14,6],[25,6]].forEach(([a,b])=>{lant(a*TS+8-14-camX,b*TS-camY,'#d6262d','box');lant(a*TS+8+14-camX,b*TS-camY,'#d6262d','box')});
    const X=15*TS-camX,Y=17.6*TS-camY;cx.fillStyle="#c0262d";cx.fillRect(R2(X-38),R2(Y-6),R2(76),R2(10));cx.fillStyle='#f2c21c';cx.font=`bold ${R2(6)}px Pixel,monospace`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(STx.tetBanner,R2(X),R2(Y-1))}}
