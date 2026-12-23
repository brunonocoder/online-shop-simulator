// ---------- world: camera, rendering, movement, doors, input ----------
let CUR='room',PEND=null,FADE=0,RUN=0;try{RUN=Math.min(2,Math.max(0,+(localStorage.getItem('oss1-run')||0)))}catch(e){}
const MP=()=>MAPS[CUR];
const cv=$('cv'),cx=cv.getContext('2d');let DPR=1,SC=2,VW=0,VH=0,camX=0,camY=0;
function computeScale(){const m=MP(),w=innerWidth,h=innerHeight;let base;
  if(m.outdoor)base=Math.floor(Math.min(w/(18*TS),h/(13*TS)));else base=Math.floor(Math.min(w/((m.W+1)*TS),(h-110)/((m.H+1.5)*TS)));
  base=Math.max(2,Math.min(m.outdoor?4:5,base));SC=base*DPR;VW=cv.width/SC;VH=cv.height/SC}
function resize(){DPR=Math.min(3,window.devicePixelRatio||1);cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;computeScale();if(S)hud()}
addEventListener('resize',resize);resize();
function setMap(k,tx,ty,dir){CUR=k;PL.x=tx*TS+8;PL.y=ty*TS+14;PL.dir=dir||0;path=null;pending=null;FADE=1;computeScale();if(S)S.map=k;sfx('tick')}
function enterDoor(d){setMap(d.to,d.tx,d.ty,d.dir);if(PEND){const it=PEND;setTimeout(()=>{if(!UI)goTo(it)},120)}hud()}
const KEYS={};addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;KEYS[e.key.toLowerCase()]=1;if((e.key==='e'||e.key==='E'||e.key===' ')&&!UI&&S){const it=near();if(it){e.preventDefault();doInteract(it)}}});addEventListener('keyup',e=>{KEYS[e.key.toLowerCase()]=0});
const JOY={x:0,y:0};let ptr=null;
cv.addEventListener('pointerdown',e=>{if(UI||!S)return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,joy:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!ptr||e.pointerId!==ptr.id)return;const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y,m=Math.hypot(dx,dy);
  if(!ptr.joy&&m>14){ptr.joy=true;path=null;pending=null;PEND=null;const j=$('joy');j.style.left=ptr.x+'px';j.style.top=ptr.y+'px';j.style.display='block'}
  if(ptr.joy){const k=Math.min(1,m/42);JOY.x=m?dx/m*k:0;JOY.y=m?dy/m*k:0;$('joy').firstChild.style.transform=`translate(${JOY.x*30}px,${JOY.y*30}px)`}});
const endPtr=e=>{if(!ptr||e.pointerId!==ptr.id)return;if(!ptr.joy&&e.type==='pointerup')tap(e.clientX,e.clientY);ptr=null;JOY.x=JOY.y=0;$('joy').style.display='none'};
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
function ptile(){return[Math.floor(PL.x/TS),Math.floor((PL.y-3)/TS)]}
function bfs(){const m=MP(),W=m.W,H=m.H,D=new Int16Array(W*H).fill(-1),prev=new Int16Array(W*H).fill(-1),[sx,sy]=ptile(),s=sy*W+sx,q=[s];D[s]=0;
  for(let h=0;h<q.length;h++){const c=q[h],x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=ny*W+nx;if(!walk(nx,ny)||D[n]>=0)continue;D[n]=D[c]+1;prev[n]=c;q.push(n)}}return{D,prev,s,W}}
function route(B,g){const out=[];let c=g;while(c!==B.s&&c>=0){out.unshift([c%B.W,(c/B.W)|0]);c=B.prev[c]}return out}
function doorTo(k){const m=MP();return CUR==='town'?m.doors.find(d=>d.to===k):m.doors[0]}
function goTo(it){if(it.map!==CUR){const d=doorTo(it.map);if(!d)return;const B=bfs(),g=d.y*B.W+d.x;if(B.D[g]<0)return;path=route(B,g);pending=null;PEND=it;if(!path.length){path=null;enterDoor(d)}return}
  PEND=null;const B=bfs(),m=MP();let best=-1,bd=1e9;for(let i=0;i<m.W*m.H;i++){if(B.D[i]<0)continue;const x=(i%m.W)*TS+8,y=((i/m.W)|0)*TS+8;if(Math.hypot(x-it.cx,y-it.cy)<=it.r&&B.D[i]<bd){bd=B.D[i];best=i}}
  if(best<0)return;path=route(B,best);pending=it;if(!path.length){path=null;pending=null;doInteract(it)}}
function tap(sx,sy){const wx=sx*DPR/SC+camX,wy=sy*DPR/SC+camY,tx=Math.floor(wx/TS),ty=Math.floor(wy/TS),m=MP();
  for(const it of liveItems()){const n=it.npc&&NPCS[it.npc];const hit=n?(Math.abs(wx-n.x)<=9&&wy>=n.y-32&&wy<=n.y+2):it.tiles.some(t=>t[0]===tx&&t[1]===ty);if(hit){mark={x:it.cx,y:it.cy,t:.5};goTo(it);return}}
  const d=m.doors.find(d=>d.x===tx&&(d.y===ty||d.y===ty+1));PEND=null;
  if(d){const B=bfs(),g=d.y*B.W+d.x;if(B.D[g]>=0){path=route(B,g);if(!path.length)path=null;pending=null;mark={x:d.x*TS+8,y:d.y*TS+8,t:.5}}return}
  if(!walk(tx,ty))return;const B=bfs(),g=ty*B.W+tx;if(B.D[g]<0)return;path=route(B,g);if(!path.length)path=null;pending=null;mark={x:tx*TS+8,y:ty*TS+8,t:.5}}
function doInteract(it){if(UI)return;const n=it.npc&&NPCS[it.npc];const dx=it.cx-PL.x,dy=it.cy-(PL.y-8);PL.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):(dy>0?0:1);if(n)n.dir=face(n);it.fn()}
$('act').onclick=()=>{const it=near();if(it)doInteract(it)};
function solidAt(px,py){return!walk(Math.floor(px/TS),Math.floor(py/TS))}
function free(x,y){return!solidAt(x-4,y-5)&&!solidAt(x+4,y-5)&&!solidAt(x-4,y-1)&&!solidAt(x+4,y-1)}
let last=0;
function checkDoor(){const[tx,ty]=ptile(),d=MP().doors.find(d=>d.x===tx&&d.y===ty);if(d)enterDoor(d)}
function update(dt){PL.walking=false;if(FADE>0)FADE=Math.max(0,FADE-dt*3);if(UI||!S)return;const lv=Math.max(RUN,KEYS.shift?1:0),run=lv>0,SPD=64*[1,2,3][lv];
  let vx=(KEYS.d||KEYS.arrowright?1:0)-(KEYS.a||KEYS.arrowleft?1:0),vy=(KEYS.s||KEYS.arrowdown?1:0)-(KEYS.w||KEYS.arrowup?1:0);
  if(!vx&&!vy){vx=JOY.x;vy=JOY.y}const mg=Math.hypot(vx,vy);
  if(mg>.15){path=null;pending=null;PEND=null;const k=Math.min(1,mg)/mg;const dx=vx*k*SPD*dt,dy=vy*k*SPD*dt;if(free(PL.x+dx,PL.y))PL.x+=dx;if(free(PL.x,PL.y+dy))PL.y+=dy;PL.dir=Math.abs(vx)>Math.abs(vy)?(vx>0?2:3):(vy>0?0:1);PL.walking=true;checkDoor()}
  else if(path&&path.length){const[tx,ty]=path[0],gx=tx*TS+8,gy=ty*TS+14,dx=gx-PL.x,dy=gy-PL.y,d=Math.hypot(dx,dy),st=SPD*dt;
    if(d<=st){PL.x=gx;PL.y=gy;path.shift();const door=MP().doors.find(q=>q.x===tx&&q.y===ty);if(door){path=null;enterDoor(door);return}
      if(!path.length){path=null;if(pending){const it=pending;pending=null;doInteract(it)}}}
    else{PL.x+=dx/d*st;PL.y+=dy/d*st;PL.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):(dy>0?0:1)}PL.walking=true}
  if(PL.walking)PL.t+=dt*[1,1.6,2.2][lv];else PL.t=0;if(mark){mark.t-=dt;if(mark.t<=0)mark=null}
  const it=UI?null:near(),a=$('act');if(it){a.textContent='▶ '+(it.lab||T.lab[it.id]);a.style.display='block'}else a.style.display='none'}
function sign(x,y,txt){const R2=v=>Math.round(v*SC);cx.font=`${Math.round(6.5*SC)}px Pixel,system-ui,sans-serif`;const w=cx.measureText(txt).width+R2(8),px=R2(x*TS-camX),py=R2(y*TS-camY),h=R2(9);
  cx.fillStyle='#4a2c18';cx.fillRect(px-w/2-SC,py-h/2-SC,w+2*SC,h+2*SC);cx.fillStyle='#b8834e';cx.fillRect(px-w/2,py-h/2,w,h);cx.fillStyle='#d4a06a';cx.fillRect(px-w/2,py-h/2,w,SC);cx.fillStyle='#3a2212';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(txt,px,py+SC*.5)}
function draw(ts){cx.setTransform(1,0,0,1,0,0);cx.imageSmoothingEnabled=false;cx.fillStyle='#16121c';cx.fillRect(0,0,cv.width,cv.height);
  const m=MP(),mw=m.W*TS,mh=m.H*TS,R2=v=>Math.round(v*SC);
  camX=mw<=VW?(mw-VW)/2:Math.max(0,Math.min(mw-VW,PL.x-VW/2));camY=mh<=VH?(mh-VH)/2-(m.outdoor?0:12):Math.max(0,Math.min(mh-VH,PL.y-14-VH/2));
  cx.drawImage(m.gc,R2(-camX),R2(-camY),R2(mw),R2(mh));
  if(mark){cx.strokeStyle='#fff';cx.lineWidth=SC/2;cx.globalAlpha=mark.t*2;cx.strokeRect(R2(mark.x-6-camX),R2(mark.y-6-camY),R2(12),R2(12));cx.globalAlpha=1}
  const ents=[...Object.entries(NPCS).filter(([k,n])=>n.map===CUR&&here(k)).map(([k,n])=>({k,x:n.x,y:n.y,dir:n.dir,f:0})),{k:'me',x:PL.x,y:PL.y,dir:PL.dir,f:PL.walking?[1,0,2,0][Math.floor(PL.t*8)%4]:0}].sort((a,b)=>a.y-b.y);
  for(const e of ents){const fr=FR[e.k];if(!fr)continue;cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(R2(e.x-camX),R2(e.y-camY),R2(6),R2(2.5),0,0,7);cx.fill();
    const bob=e.k!=='me'&&Math.sin(ts/600+e.x)>.92?1:0;cx.drawImage(fr[e.dir][e.f],R2(e.x-8-camX),R2(e.y-32-camY+bob),R2(16),R2(33))}
  cx.drawImage(m.fc,R2(-camX),R2(-camY),R2(mw),R2(mh));
  if(m.outdoor&&S)m.signs.forEach(([x,y,i])=>sign(x,y,T.places[i]));
  // quest marker (on the target, or on the door that leads to it)
  if(S&&!UI){const qt=QTARGET[S.slots===0?'sleep':S.q],it=qt&&allItems().find(i=>i.id===qt&&(!i.npc||here(i.npc)));
    if(it){let bx,by;if(it.map===CUR){bx=it.npc?NPCS[it.npc].x:it.cx;by=it.npc?NPCS[it.npc].y-36:it.cy-14}else{const d=doorTo(it.map);if(d){bx=d.x*TS+8;by=d.y*TS-14}}
      if(bx!=null){by+=Math.sin(ts/200)*1.5;cx.fillStyle='#ffd35c';cx.strokeStyle='#3a2a1e';cx.lineWidth=SC/2;cx.fillRect(R2(bx-3.5-camX),R2(by-10-camY),R2(7),R2(9));cx.strokeRect(R2(bx-3.5-camX),R2(by-10-camY),R2(7),R2(9));cx.fillStyle='#3a2a1e';cx.fillRect(R2(bx-.75-camX),R2(by-8.5-camY),R2(1.5),R2(4));cx.fillRect(R2(bx-.75-camX),R2(by-3.5-camY),R2(1.5),R2(1.2))}}}
  if(S&&G){const used=6-S.slots,k=m.outdoor?1:.45;
    if(used>=4){const lamps=m.outdoor?m.lamps.map(([a,b])=>[a*TS+8,b*TS-13]):[[m.W*TS/2,30]];for(const[lx,ly]of lamps){const g=cx.createRadialGradient(R2(lx-camX),R2(ly-camY),0,R2(lx-camX),R2(ly-camY),R2(m.outdoor?40:90));g.addColorStop(0,'rgba(255,214,120,.35)');g.addColorStop(1,'rgba(255,214,120,0)');cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height)}}
    cx.fillStyle=used<=3?`rgba(255,150,70,${used*.045*k})`:`rgba(30,40,120,${(.14+(used-3)*.08)*k})`;cx.fillRect(0,0,cv.width,cv.height);
    if(m.outdoor&&isRainy()){cx.fillStyle='rgba(40,60,110,.12)';cx.fillRect(0,0,cv.width,cv.height);cx.fillStyle='rgba(190,215,255,.55)';for(let i=0;i<90;i++){const X=((i*131)%997)/997*cv.width,Y=((ts/1000*cv.height*1.4)+i*97)%cv.height;cx.fillRect(X-((Y/cv.height)*SC*3),Y,SC/2,SC*4)}}}
  if(FX){cx.globalAlpha=Math.min(1,FX.t);for(let i=0;i<46;i++){const X=(i*97%101)/101*cv.width,sp=FX.good?.25:.7,Y=((ts/1000*sp*cv.height*(1+(i%3)*.3))+i*73)%cv.height;if(FX.good){cx.fillStyle=i%4?'#ffd35c':'#fff2a8';cx.fillRect(X,Y,3*SC/2,3*SC/2)}else{cx.fillStyle='#8fb3e8';cx.fillRect(X,Y,SC/2,4*SC)}}cx.globalAlpha=1}
  if(FADE>0){cx.fillStyle=`rgba(10,8,14,${FADE})`;cx.fillRect(0,0,cv.width,cv.height)}}
const isRainy=()=>!!(G&&[8,9,10].includes(cal()));
function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(FX){FX.t-=dt;if(FX.t<=0)FX=null}update(dt);draw(ts);requestAnimationFrame(loop)}
function hideHint(){const h=$('hint');if(h)h.style.display='none'}
function setHint(){$('hint').textContent=matchMedia('(pointer:coarse)').matches?T.hintT:T.hintK}
