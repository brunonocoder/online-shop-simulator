// ===== v3.4 animation: butterfly swimming, realistic boats, animal fixes (owner: animator) =====
// Everything here wraps or overrides; nothing else is edited. Town boats/baskets are (re)painted by the
// v34z.js town rebuild; the island is rebuilt at the end of this file.

// ---------- shared: world-space particles (wake, rings, bubbles, drops, smoke) ----------
const A34={lt:0,ph:0,mv:0,px:0,py:0,P:[],wk:0,calls:0,ring:0,map:'',plt:0};
function a34P(x,y,w,h,c){cx.fillStyle=c;cx.fillRect(Math.round((x-camX)*SC),Math.round((y-camY)*SC),Math.max(1,Math.round(w*SC)),Math.max(1,Math.round(h*SC)))}
function a34Add(o){if(A34.P.length<260){o.m=CUR;o.L=o.L||o.t;A34.P.push(o)}}
function a34Drops(x,y,n,sp){for(let i=0;i<n;i++)a34Add({k:'drop',x,y,vx:(Math.random()-.5)*(sp||26),z:.5,vz:26+Math.random()*34,t:1.2})}
function a34Tick(dt){if(A34.map!==CUR){A34.P=[];A34.map=CUR}
  for(const p of A34.P){p.t-=dt;if(p.k==='drop'){p.x+=p.vx*dt;p.z+=p.vz*dt;p.vz-=170*dt;if(p.z<0){p.t=0;if(Math.random()<.4)a34Add({k:'ring',x:p.x,y:p.y,r:1,t:.5})}}
    else if(p.k==='ring')p.r+=dt*9;else if(p.k==='wake'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;p.vy*=.98}else if(p.k==='smoke'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.r=(p.r||1)+dt*1.6}else if(p.k==='bub'){p.r=(p.r||.6)+dt*1.2}}
  A34.P=A34.P.filter(p=>p.t>0)}
function a34DrawUnder(){const R2=v=>Math.round(v*SC);cx.lineWidth=Math.max(1,SC*.5);
  for(const p of A34.P){if(p.m!==CUR)continue;const a=Math.max(0,Math.min(1,p.t/p.L));
    if(p.k==='wake'){a34P(p.x-1,p.y,p.w||2.5,1,`rgba(255,255,255,${(a*.75).toFixed(2)})`)}
    else if(p.k==='ring'){cx.strokeStyle=`rgba(255,255,255,${(a*.7).toFixed(2)})`;cx.beginPath();cx.ellipse(R2(p.x-camX),R2(p.y-camY),R2(p.r+1),R2((p.r+1)*.38),0,0,7);cx.stroke()}
    else if(p.k==='bub'){cx.strokeStyle=`rgba(235,248,255,${(a*.85).toFixed(2)})`;cx.beginPath();cx.arc(R2(p.x-camX),R2(p.y-camY),R2(p.r),0,7);cx.stroke()}}}
function a34DrawOver(){for(const p of A34.P){if(p.m!==CUR)continue;const a=Math.max(0,Math.min(1,p.t/p.L));
    if(p.k==='drop')a34P(p.x,p.y-p.z,1,1,`rgba(236,248,255,${(.6+a*.4).toFixed(2)})`);
    else if(p.k==='smoke'){const r=p.r||1;a34P(p.x-r/2,p.y-r/2,r,r,`rgba(225,225,230,${(a*.5).toFixed(2)})`)}}}
{const _dr=drawRipples;drawRipples=function(){try{const ts=performance.now(),dt=Math.min(.05,Math.max(0,(ts-(A34.plt||ts))/1000));A34.plt=ts;a34Tick(dt);a34DrawUnder()}catch(e){}return _dr.apply(this,arguments)}}
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{a34DrawOver()}catch(e){}}}
// draw a pixel line in local (already transformed) space or in world space via P
function a34Line(P,x0,y0,x1,y1,c,w){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/.8));for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);P(c,x,y,w||1,w||1)}}

// ---------- 1. butterfly-stroke swimming ----------
// phase 0..0.45: recovery (both arms sweep over the water together, head and shoulders rise to breathe)
// phase 0.45: hands enter (splash), 0.45..1: underwater pull, head dips; two dolphin kicks per stroke.
drawMeSwim=function(e,fr,R2,ts){A34.calls++;const dt=Math.min(.05,Math.max(0,(ts-(A34.lt||ts))/1000));A34.lt=ts;
  const going=!!PL.walking&&!UI;A34.mv+=((going?1:0)-A34.mv)*Math.min(1,dt*5);
  const prev=A34.ph,swim=A34.mv>.35;if(swim)A34.ph=(A34.ph+dt*1.15)%1;else A34.ph=0;const ph=A34.ph,t=ts/1000,d=e.dir|0;
  const cross=a=>swim&&(prev<=ph?(prev<a&&ph>=a):(a>prev||a<=ph));
  const L=(S&&S.look)||{},skin=L.skin||'#f1c49a',top=L.top||'#4b8fd6',bot=L.bot||'#3b4260';
  const X=Math.round(e.x),wl=Math.round(e.y-8)+Math.sin(t*2.2)*.3,side=d===2||d===3,s=d===3?-1:1,fx=side?s:0,fy=side?0:(d===0?1:-1);
  let lift=swim?(ph<.5?3.2*Math.sin(Math.PI*ph/.5):-4*Math.sin(Math.PI*(ph-.5)/.5)):Math.sin(t*2.6)*.8;
  const P=(c,x,y,w,h)=>a34P(X+x,wl+y,w||1,h||1,c),under=(fn)=>{cx.save();cx.globalAlpha=.32;fn();cx.restore()},
    clipUp=(fn)=>{cx.save();cx.beginPath();cx.rect(R2(X-24-camX),R2(wl-40-camY),R2(48),R2(40));cx.clip();fn();cx.restore()},
    arm=(x0,y0,x1,y1,dark)=>{const sk=dark?shade(skin,.82):skin,sl=dark?shade(top,.82):top,n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/.7));
      const pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([Math.round(x0+(x1-x0)*u),Math.round(y0+(y1-y0)*u),u])}pts.forEach(([x,y])=>P('rgba(42,26,20,.55)',x-.5,y-.5,3,3));pts.forEach(([x,y,u])=>P(u<.3&&L.outfit!=='tank'?sl:sk,x,y,2,2));P(shade(skin,1.1),Math.round(x1),Math.round(y1),2,2)};
  const bez=(a,b,c,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*b[0]+u*u*c[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*b[1]+u*u*c[1]];
  // events: hand entry splash, kicks, bubbles, wake, idle rings
  if(swim){
    if(cross(.45)){if(side)a34Drops(X+s*10,wl,6);else{a34Drops(X-5,wl+(d===0?3:-10),4);a34Drops(X+5,wl+(d===0?3:-10),4)}a34Add({k:'ring',x:X+fx*9,y:wl+(d===0?3:d===1?-10:0),r:2,t:.8})}
    for(const k of[.12,.62])if(cross(k)){if(side)a34Drops(X-s*15,wl,4,18);else a34Drops(X,wl+(d===0?-3:6),4,18)}
    if(ph>.5&&Math.random()<dt*6)a34Add({k:'bub',x:X+(Math.random()-.5)*6,y:wl+1+Math.random()*2,r:.5,t:.6});
    A34.wk-=dt;if(A34.wk<=0){A34.wk=.07;const rx=X-fx*12,ry=wl-fy*5;for(const q of[-1,1])a34Add({k:'wake',x:rx,y:ry,vx:-fy*q*9-fx*3,vy:fx*q*3-fy*4,t:1.1,w:side?2.5:1.5})}
  }else{A34.ring-=dt;if(A34.ring<=0){A34.ring=1.3;a34Add({k:'ring',x:X,y:wl,r:4,t:1})}if(Math.random()<dt*.8)a34Add({k:'bub',x:X+(Math.random()-.5)*8,y:wl+2,r:.5,t:.5})}
  // body under the surface (faint)
  under(()=>{if(side){P(shade(top,.75),s>0?-14:2,1,12,3);P(bot,s>0?-18:12,1,6,2)}else P(shade(top,.75),-5,d===0?-3:1,10,4)});
  const kick=swim?Math.max(0,Math.sin(ph*4*Math.PI))*2.6:0;
  // arm paths
  const arms=[];let before=true;
  if(side){const sx=-s*2,sy=-2-lift*.8;
    if(swim&&ph<.45){const rec=ph/.45,th=Math.PI*1.08-rec*Math.PI*1.2,hx=sx+s*Math.cos(th)*13,hy=sy-Math.sin(th)*17;arms.push([sx-s,sy-1,hx-s,hy-1,1,'far'],[sx,sy,hx,hy,0,'near'])}
    else if(swim){const u=(ph-.45)/.55;under(()=>arm(sx,1,s*(9-17*u),2.5))}
    else{under(()=>{P(skin,s*6+Math.round(Math.sin(t*3)),0,2,1);P(skin,-s*4-Math.round(Math.sin(t*3)),0,2,1)})}}
  else{const sy=-1-lift*.8,P0=d===0?[12,1]:[12,2],P1=d===0?[19,-24]:[19,-22],P2=d===0?[5,3]:[5,-13];
    for(const g of[-1,1]){const sh=[g*5,sy];
      if(swim&&ph<.45){const rec=ph/.45,h=bez([g*P0[0],P0[1]],[g*P1[0],P1[1]],[g*P2[0],P2[1]],rec);arms.push([sh[0],sh[1],h[0],h[1],0,d===0?(rec<.5?'far':'near'):'near'])}
      else if(swim){const u=(ph-.45)/.55,h=bez([g*P2[0],P2[1]],[g*(d===0?10:9),d===0?4:-3],[g*P0[0],P0[1]],u);under(()=>arm(sh[0],0,h[0],h[1]))}
      else under(()=>P(skin,g*(7+Math.round(Math.sin(t*3+g))),0,2,1))}}
  // the dolphin kick: feet break the surface behind
  if(side&&kick>.4)clipUp(()=>{P(shade(skin,.9),-s*15-(s>0?2:0),-Math.round(kick),3,Math.round(kick)+1);P(bot,-s*12-(s>0?2:0),-Math.round(kick*.5),3,2)});
  if(!side&&d===0&&kick>.4)clipUp(()=>P(shade(skin,.9),-2,-3-Math.round(kick),4,2));
  // back hump during the pull (side view)
  if(side&&swim&&ph>.45){const hump=Math.sin(Math.PI*Math.min(1,(ph-.45)/.5))*2;if(hump>.5)clipUp(()=>{P(top,s>0?-12:4,-Math.round(hump),8,Math.round(hump)+1);P(shade(top,1.25),s>0?-11:5,-Math.round(hump),6,1)})}
  for(const a of arms)if(a[5]==='far')clipUp(()=>arm(a[0],a[1],a[2],a[3],1));
  // head and shoulders, cut at the water line
  clipUp(()=>{const sh=Math.max(0,Math.round(lift+1.5)),w=side?8:12;if(sh>0){P(top,-w/2,-sh,w,sh+1);P(shade(top,1.15),-w/2,-sh,w,1)}
    const f=fr[d]&&fr[d][0];if(f)cx.drawImage(f,0,0,16,16,R2(X-8-camX),R2(wl-16-Math.round(lift)-camY),R2(16),R2(16))});
  for(const a of arms)if(a[5]==='near')clipUp(()=>arm(a[0],a[1],a[2],a[3],0));
  if(d===1&&kick>.4){P(shade(skin,.9),-3,6-Math.round(kick),2,Math.round(kick));P(shade(skin,.9),1,6-Math.round(kick),2,Math.round(kick))}
  // surface line around the body
  cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=Math.max(1,SC*.6);cx.beginPath();cx.ellipse(R2(X-camX),R2(wl-camY),R2((side?9:7.5)+Math.sin(t*3.5)*.6),R2(2.2),0,0,7);cx.stroke();
  cx.fillStyle='rgba(80,150,210,.3)';cx.fillRect(R2(X-7-camX),R2(wl-camY),R2(14),R2(1.5))};

// ---------- 2. animals: one stable look and one position each ----------
// Bug: world.js tap() ran Object.assign(p,{k:'pet'}) on every pet on every tap in town, and petSprite()
// caches by p.k, so after the first tap every cat and dog shared one cached sprite (wrong colours, "3 cats
// the same", dogs drawn with cat frames). Tapping a pet also threw in lifeItem(). Fix: a read-only k,
// a pet-aware lifeItem, a new renderer keyed by a stable id, and soft separation so animals never stack.
const PAL34={mun:{eye:'#e8d84a'},tam:{eye:'#8fd06a'},bong:{eye:'#7fc8f0',st:'#7c7c86'}};
const CAT34={_k34:'cam',kind:'cat',a:'#e8a35a',b:'#f4f1ea',st:'#c47a36',eye:'#e8c23a',name:'cam'};
function pet34Fix(p){if(!p||p._k34)return;const id=(p.k&&p.k!=='pet')?p.k:('p'+(p.name||''));p._k34=id;Object.assign(p,PAL34[id]||{});
  try{Object.defineProperty(p,'k',{get(){return this._k34},set(v){},enumerable:true,configurable:true})}catch(e){}}
try{PETS.forEach(pet34Fix);for(const k in PSPR)delete PSPR[k]}catch(e){}
{const _li=lifeItem;lifeItem=function(w){try{if(typeof PETS!=='undefined'&&PETS.includes(w))return petItem(w)}catch(e){}return _li.apply(this,arguments)}}
const SPR34={};
function pet34Spr(p,pose,f){const key=p._k34+':'+pose+':'+f;if(SPR34[key])return SPR34[key];const dog=p.kind==='dog',w=dog?27:22,h=dog?19:16,c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d'),P=(cl,a,b,ww,hh)=>{x.fillStyle=cl;x.fillRect(a,b,ww||1,hh||1)},A=p.a,B=p.b||p.a,AD=shade(A,.74),AL=shade(A,1.16),E='#1a1418',C=p.c,ST=p.st,EY=p.eye||'#8fd06a',G=h-1,blink=f===1&&pose!=='walk';
  const belly=!C&&B!==A;
  if(!dog){
    if(pose==='sleep'){const br=f===1?1:0;P(A,4,G-5-br,11,5+br);P(A,3,G-4,13,4);P(AL,5,G-5-br,8,1);P(AD,3,G,13,1);if(ST)for(const q of[6,9,12])P(ST,q,G-5-br,1,2);if(C){P(C,6,G-4,3,2);P(B,10,G-4,2,2)}
      P(A,13,G-5,5,5);P(A,13,G-6,1,1);P(A,17,G-6,1,1);if(C)P(C,13,G-5,2,2);P(AD,14,G-3,2,1);P(AD,16,G-3,1,1);P(belly?B:AL,16,G-2,2,1);P(A,5,G,8,1);P(AD,4,G-1,1,1)}
    else if(pose==='sit'){P(A,5,G-7,7,7);P(A,6,G-8,5,1);P(AL,6,G-8,4,1);P(AD,5,G,8,1);if(belly)P(B,10,G-6,3,5);if(ST){P(ST,6,G-6,1,2);P(ST,8,G-7,1,2)}if(C){P(C,6,G-6,3,3);P(B,9,G-3,2,2)}
      P(A,10,G-3,1,4);P(A,12,G-3,1,4);P(belly?B:AD,10,G,1,1);P(belly?B:AD,12,G,1,1);P(A,6,G,3,1);
      P(A,9,G-13,6,6);P(A,9,G-14,1,1);P(A,14,G-14,1,1);P(AL,10,G-13,4,1);if(ST)P(ST,11,G-13,2,1);if(C)P(C,9,G-13,2,2);P(belly?B:AL,12,G-10,3,2);P('#f08a9a',14,G-10,1,1);P(blink?AD:EY,11,G-11,1,1);P(blink?AD:EY,13,G-11,1,1)}
    else{const st=pose==='walk'?[1,0,-1,0][f]:0,lift=pose==='walk'&&(f===1||f===3)?1:0;
      P(AD,8-st,G-3,1,4-(f===3?lift:0));P(AD,15+st,G-3,1,4-(f===1?lift:0));// far legs
      P(A,5,G-8,11,5);P(A,4,G-7,13,3);P(AL,5,G-8,9,1);P(AD,5,G-4,11,1);if(belly)P(B,7,G-5,7,2);if(ST)for(const q of[7,10,13])P(ST,q,G-8,1,2);if(C){P(C,5,G-8,3,2);P(B,10,G-7,3,2);P(C,13,G-6,2,2)}
      P(A,6+st,G-3,1,4-(f===1?lift:0));P(A,13-st,G-3,1,4-(f===3?lift:0));if(belly){P(B,6+st,G,1,1);P(B,13-st,G,1,1)}
      P(A,14,G-12,6,6);P(A,14,G-13,1,1);P(A,19,G-13,1,1);P(AL,15,G-12,4,1);if(ST)P(ST,16,G-12,2,1);if(C)P(C,14,G-12,2,2);P(belly?B:AL,17,G-9,3,2);P('#f08a9a',19,G-9,1,1);P(blink?AD:EY,16,G-10,1,1);P(blink?AD:EY,18,G-10,1,1);if(belly)P(B,14,G-7,2,3)}}
  else{const sp=p.spots,EAR=p.ear==='up';
    if(pose==='sleep'){const br=f===1?1:0;P(A,3,G-5-br,15,6+br);P(AL,4,G-5-br,12,1);P(AD,3,G,15,1);if(sp){P(B,6,G-4,3,2);P(B,11,G-3,2,2)}P(A,15,G-5,7,6);P(A,21,G-3,3,3);P(E,23,G-3,1,1);P(AD,18,G-3,2,1);P(AD,16,G-5,2,4);if(!sp)P(B,21,G-2,2,2);P(A,1,G-2,3,2)}
    else if(pose==='sit'){P(A,6,G-9,8,9);P(AL,7,G-9,6,1);P(AD,6,G,9,1);P(sp?A:B,12,G-8,4,6);if(sp){P(B,7,G-7,3,3);P(B,10,G-3,2,2)}P(A,13,G-4,2,5);P(A,16,G-4,2,5);P(AD,13,G,2,1);P(AD,16,G,2,1);P(A,3,G-2,4,2);
      P(A,12,G-15,7,7);P(AL,13,G-15,5,1);P(sp?A:B,18,G-12,4,3);P(E,21,G-12,1,1);P(blink?AD:E,16,G-13,1,1);if(sp)P(B,12,G-15,2,2);if(EAR){P(A,12,G-17,2,2);P(AD,12,G-16,1,1)}else P(AD,12,G-14,2,5);if(f===2)P('#f08a9a',19,G-9,2,1)}
    else{const st=pose==='walk'?[1,0,-1,0][f]:0,lift=pose==='walk'&&(f===1||f===3)?1:0;
      P(AD,8-st,G-5,2,6-(f===3?lift:0));P(AD,17+st,G-5,2,6-(f===1?lift:0));
      P(A,4,G-11,14,7);P(AL,5,G-11,12,1);P(sp?A:B,6,G-6,10,2);P(AD,4,G-5,14,1);if(sp){P(B,7,G-10,3,2);P(B,12,G-9,2,2);P(B,15,G-11,2,2)}if(p.fluff){P(AL,4,G-12,2,1);P(AL,9,G-12,2,1);P(AL,14,G-12,2,1)}
      P(A,5+st,G-5,2,6-(f===1?lift:0));P(A,14-st,G-5,2,6-(f===3?lift:0));P(AD,5+st,G,2,1);P(AD,14-st,G,2,1);
      P(A,16,G-16,7,7);P(AL,17,G-16,5,1);P(sp?A:B,21,G-13,5,3);P(E,25,G-13,1,1);P(blink?AD:E,19,G-14,1,1);if(sp)P(B,16,G-16,2,2);if(EAR){P(A,16,G-18,2,2);P(AD,16,G-17,1,1)}else P(AD,16,G-15,2,5);if(f===9)P('#f08a9a',22,G-10,1,2)}}
  outlineC(x,w,h,.35);SPR34[key]=c;return c}
function pet34Tail(P,p,pose,t,w,h,happy){const dog=p.kind==='dog',A=p.a,AD=shade(A,.74),G=h-1;let bx,by,seg=[];
  if(!dog){const sw=Math.sin(t*(happy?6:2.2));
    if(pose==='sleep'){P(A,2,G-1,2,1);P(p.st||AD,1+Math.round(sw*.6),G-2,1,1);return}
    if(pose==='sit'){for(let i=0;i<5;i++)seg.push([4-i,G]);seg.push([0,G-1+Math.round(sw*.6)],[0+Math.round(sw*.5),G-2])}
    else{bx=4;by=G-7;let a=-2.6,x=bx,y=by;for(let i=0;i<7;i++){a+=.32+sw*.08*(i/7);x+=Math.cos(a);y+=Math.sin(a);seg.push([Math.round(x),Math.round(y)])}}
    seg.forEach(([x,y],i)=>P(i===seg.length-1&&p.st?p.st:(i<2?A:A),x,y,1,1));seg.forEach(([x,y])=>P('rgba(0,0,0,.18)',x,y+1,1,1))}
  else{if(pose==='sleep'){P(A,1,G-3,2,2);return}const sw=Math.sin(t*(happy?16:3));bx=pose==='sit'?4:4;by=pose==='sit'?G-3:G-10;
    const tx=bx-2-Math.round(sw*1.2),ty=by-3+Math.round(Math.abs(sw));a34Line(P,bx,by,tx,ty,A,2);P(shade(A,1.16),tx,ty,1,1)}}
function pet34Draw(o,p,pose,ts,sc){const moved=Math.hypot(o.x-(o._lx??o.x),o.y-(o._ly??o.y));o._d=(o._d||0)+moved;if(Math.abs(o.x-(o._lx??o.x))>.12)o._fc=o.x>o._lx?1:-1;o._lx=o.x;o._ly=o.y;
  const f=pose==='walk'?Math.floor(o._d/2.3)%4:pose==='sleep'?Math.floor(ts/1100)%2:((ts+(p._k34||'').length*977)%4200<150?1:0);
  const sp=pet34Spr(p,pose,f),w=sp.width,h=sp.height,t=ts/1000,fl=(o.dir===3||(o.dir!==2&&o._fc<0))?-1:1,happy=p.kind==='dog'&&(o.follow>0||o.greet===(G&&G.month)&&pose!=='sleep');
  cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(Math.round((o.x-camX)*SC),Math.round((o.y-camY)*SC),Math.round((w*sc/2-3)*SC),Math.round(2*SC),0,0,7);cx.fill();
  cx.save();cx.translate(Math.round((o.x-camX)*SC),Math.round((o.y+1-camY)*SC));cx.scale(fl*SC*sc,SC*sc);cx.translate(-Math.floor(w/2),-h);
  const P=(c,a,b,ww,hh)=>{cx.fillStyle=c;cx.fillRect(a,b,ww||1,hh||1)};pet34Tail(P,p,pose,t+(p._k34||'').length,w,h,happy);cx.drawImage(sp,0,0);cx.restore();
  return{w,h}}
function pet34Pose(o,moving){if(o===CAT)return o.nap>0?'sleep':moving?'walk':(o.wait>1.2?'sit':'stand');return o.mode==='sleep'?'sleep':o.mode==='sit'?'sit':moving?'walk':'stand'}
drawCat=function(ts){const mv=Math.hypot(CAT.x-(CAT._lx??CAT.x),CAT.y-(CAT._ly??CAT.y))>.03||CAT.walking;const pose=pet34Pose(CAT,mv);CAT34.dir=CAT.dir;
  pet34Draw(CAT,CAT34,pose,ts,.92);if(pose==='sleep'){const z=Math.floor(ts/600)%3;cx.fillStyle='#fff';cx.font=`${Math.round(5*SC)}px Pixel,monospace`;cx.fillText('z'.repeat(z+1),Math.round((CAT.x+6-camX)*SC),Math.round((CAT.y-10-camY)*SC))}};
{const _dp=drawPet;drawPet=function(p,R2,ts){if(p&&p.boat34)return b34Draw(p,ts);if(!p||!p.kind)return _dp.apply(this,arguments);pet34Fix(p);
  const mv=Math.hypot(p.x-(p._lx??p.x),p.y-(p._ly??p.y))>.03;const pose=pet34Pose(p,mv&&p.path&&p.path.length||mv&&p.mode==='walk'),r=pet34Draw(p,p,pose,ts,p.small?.82:1);
  if(pose==='sleep'&&Math.floor(ts/900)%3===0){cx.fillStyle='#fff';cx.font=`${Math.round(6*SC)}px Pixel`;cx.fillText('z',Math.round((p.x+6-camX)*SC),Math.round((p.y-r.h-4-camY-(ts%900)/300)*SC))}}}
// keep animals apart: two idle animals closer than 13 px drift away from each other (smoothly, on walkable tiles)
function pet34Sep(dt){if(CUR!=='town'||!S)return;const L=PETS.filter(p=>p.init);if(CAT.init)L.push(CAT);const MIN=13;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=MIN)continue;if(d<.01){dx=i%2?1:-1;dy=.4;d=Math.hypot(dx,dy)}
    const push=Math.min(MIN-d,30*dt)/2,ux=dx/d,uy=dy/d,mv=(o,s)=>{if(o.path&&o.path.length)return false;const nx=o.x+ux*push*s,ny=o.y+uy*push*s;if(townOK(Math.floor(nx/TS),Math.floor((ny-2)/TS))){o.x=nx;o.y=ny;return true}return false};
    if(!mv(b,1)||!mv(a,-1)){if(!mv(a,-2))mv(b,2)}}}
{const _pu=petsUpdate;petsUpdate=function(dt){_pu(dt);try{PETS.forEach(pet34Fix);pet34Sep(dt)}catch(e){}}}

// ---------- 3. boats: realistic sizes (a swimmer's head is ~12 px wide; a fishing boat is 64–80 px long) ----------
try{if(typeof WL==='object'&&WL.boats)WL.boats.length=0}catch(e){}// v2.1 toy boats: replaced
ferryDraw=function(){};// v2.0 toy ferry: replaced
drawSea19=function(ts){if(CUR!=='town')return;const m=MP();if(m.H<30)return;const R2=v=>Math.round(v*SC),sy=29*TS,w=m.W*TS;// shore foam only (the boats moved below)
  for(let px=Math.max(0,Math.floor((camX-6)/3)*3);px<Math.min(w,camX+VW+6);px+=3){const k=Math.sin(px/23+ts/700)*2+Math.sin(px/7+ts/400),y=sy+1+k;cx.fillStyle='rgba(255,255,255,.75)';cx.fillRect(R2(px-camX),R2(y-camY),R2(3),R2(1.2));if((px/3)%4<2){cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(R2(px-camX),R2(y+3+Math.sin(px/11+ts/500)-camY),R2(3),R2(1))}}
  cx.fillStyle='rgba(210,185,130,.35)';for(let px=Math.max(0,Math.floor((camX-6)/4)*4);px<Math.min(w,camX+VW+6);px+=4){const y=sy-3+Math.sin(px/19+ts/700)*1.5;cx.fillRect(R2(px-camX),R2(y-camY),R2(4),R2(2))}};
const BSP34={};
function b34Can(W,H,ox,oy){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');return{c,x,ox,oy,P:(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(ox+a,oy+b,w||1,h||1)}}}
function b34PX(pts,yy){const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=yy&&b[1]>yy)||(b[1]<=yy&&a[1]>yy))xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);return xs.length>=2?[xs[0],xs[xs.length-1]]:null}
function b34Poly(P,pts,c){let y0=1e9,y1=-1e9;pts.forEach(p=>{y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});for(let y=Math.floor(y0);y<=Math.ceil(y1);y++){const xs=[],yy=y+.5;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=yy&&b[1]>yy)||(b[1]<=yy&&a[1]>yy))xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)P(c,Math.round(xs[i]),y,Math.round(xs[i+1])-Math.round(xs[i]),1)}}
// hull profile shared by all boats: top(lx) is the gunwale height (negative = above the water)
function b34Hull(K,L,o){const H=lx=>{const t=(lx+L/2)/L;return Math.round(-(o.h+o.bow*t*t*t+o.st*Math.pow(1-t,4)))},B=lx=>{const t=(lx+L/2)/L;return t>.84?Math.round(-((t-.84)/.16)*(o.h-1)):t<.025?-2:0};
  for(let lx=-L/2;lx<L/2;lx++){const top=H(lx),bot=B(lx);if(bot-top<2)continue;for(let y=top;y<bot;y++){const r=y-top;let c=o.rows(r,y,lx);if(y===bot-1&&bot<0)c='#1d2a3a';K.P(c,lx,y,1,1)}
    const t=(lx+L/2)/L;if(t>.035&&t<.88){K.P(o.deck||'#b98a58',lx,top-1,1,1);K.P(o.rail||'#6b4a2e',lx,top-2,1,1)}}return H}
function b34Fish(L,col){const key='f'+L+col;if(BSP34[key])return BSP34[key];const K=b34Can(L+12,62,L/2+6,54),P=K.P;
  const T=b34Hull(K,L,{h:9,bow:6,st:2,rows:(r,y)=>r===0?'#4a2e1c':r===1?'#e05a44':r===2?'#c63b2d':r===3?'#f1e6c8':y>=-2?'#1d2a3a':y===-3?shade(col,.7):r===4?shade(col,1.15):(r%3===0?shade(col,.86):col)});
  const at=u=>Math.round(-L/2+L*u);{const ex=at(.82),ey=T(ex)+5;P('#c63b2d',ex,ey-1,4,1);P('#f4f1ea',ex,ey,4,2);P('#1a1418',ex+2,ey,2,2)}
  for(const u of[.33,.58]){const tx=at(u);P('#262626',tx,T(tx)+4,3,3);P('#4a4a4a',tx+1,T(tx)+5,1,1)}{const px=at(.66),py=T(px)+5;P('#f4f1ea',px,py,9,3);P('#2a2a30',px+1,py+1,2,1);P('#2a2a30',px+4,py+1,2,1);P('#2a2a30',px+7,py+1,1,1)}
  // nets and floats on the fore deck
  {const a=at(.58),b=at(.8);for(let lx=a;lx<b;lx++){const u=(lx-a)/(b-a),hh=Math.round(4.5*Math.sin(Math.PI*u)),dy=T(lx)-1;for(let y=dy-hh;y<dy;y++)P((lx+y)%2?'#3f8f6a':'#2e6e52',lx,y,1,1);if(lx%4===1&&hh>1)P('#f0892a',lx,dy-hh,1,1)}}
  // wheelhouse near the stern
  const c0=at(.11),cy=T(c0+10)-1;P('#efe9dc',c0,cy-13,20,13);P('#d8d0bc',c0+17,cy-13,3,13);for(let i=0;i<3;i++){P('#2a3a48',c0+2+i*5,cy-10,4,4);P('#8fcbe3',c0+2+i*5,cy-10,4,3);P('#d8f2fb',c0+2+i*5,cy-10,1,1)}
  P('#8a5a36',c0+17,cy-9,2,9);P('#c63b2d',c0-2,cy-15,24,2);P('#9a2c22',c0-2,cy-13,24,1);P('#3a3a44',c0+3,cy-20,2,5);P('#222',c0+3,cy-20,2,1);P('#ffe7a0',c0+19,cy-17,2,2);
  P('#2f5fa0',at(.03),T(at(.03))-6,4,5);P('#244a80',at(.03),T(at(.03))-6,4,1);P('#e8b83a',at(.38),T(at(.38))-4,5,3);P('#c9982a',at(.38),T(at(.38))-4,5,1);
  // mast, stays and squid-fishing lamps
  const mx=at(.5);P('#6b4428',mx,-46,2,T(mx)+46);P('#6b4428',mx-6,-39,14,1);const lamp=(x1,y1)=>{const n=Math.hypot(x1-mx,y1+46);for(let i=0;i<=n;i+=1){const x=Math.round(mx+1+(x1-mx-1)*i/n),y=Math.round(-46+(y1+46)*i/n+Math.sin(Math.PI*i/n)*2);P('#4a3a2e',x,y,1,1);if(i%7===4&&i>5){P('#9aa0aa',x-1,y+1,2,1);P('#fff6cf',x-1,y+2,2,2)}}};lamp(L/2-3,T(L/2-3)-1);lamp(c0+22,cy-15);
  outlineC(K.x,K.c.width,K.c.height,.35);return BSP34[key]=Object.assign(K,{T,L,mx,c0,cy,fx:at(.45)})}
function b34SailSpr(L){const key='s'+L;if(BSP34[key])return BSP34[key];const K=b34Can(L+12,66,L/2+6,58),P=K.P;
  const T=b34Hull(K,L,{h:8,bow:8,st:5,deck:'#a8743f',rail:'#5a3a22',rows:(r,y,lx)=>r===0?'#3a2414':y>=-2?'#2a241e':r===1?'#c9a06a':(r%2?'#8a5a36':'#7a4a2a')});
  const at=u=>Math.round(-L/2+L*u);{const ex=at(.84),ey=T(ex)+3;P('#f4f1ea',ex,ey,3,2);P('#1a1418',ex+1,ey,2,2);P('#c63b2d',ex,ey-1,3,1)}
  const mx=at(.52);P('#5a3a22',mx,-50,2,T(mx)+50);// junk sail with battens
  const pts=[[mx-22,-36],[mx+12,-48],[mx+17,-13],[mx-24,-12]];b34Poly(P,pts,'#b0502e');b34Poly(P,[[mx+2,-44],[mx+12,-48],[mx+17,-13],[mx+4,-13]],'#c0603a');
  for(let y=-43;y<-13;y+=5){const xs=b34PX(pts,y+.5);if(xs)P('#6e2e18',Math.round(xs[0]),y,Math.round(xs[1])-Math.round(xs[0]),1)}
  P('#d88a5a',mx+6,-30,4,3);P('#8a3a22',mx-14,-22,5,4);P('#4a2e1c',mx-24,-12,42,1);a34Line(P,mx+17,-13,at(.06),T(at(.06))-2,'#4a3a2e');
  P('#e8b83a',at(.7),T(at(.7))-3,4,2);outlineC(K.x,K.c.width,K.c.height,.35);return BSP34[key]=Object.assign(K,{T,L,mx,fx:at(.1)})}
function b34FerrySpr(L){const key='y'+L;if(BSP34[key])return BSP34[key];const K=b34Can(L+12,66,L/2+6,56),P=K.P;
  const T=b34Hull(K,L,{h:12,bow:4,st:1,deck:'#d9d4c6',rail:'#f4f1ea',rows:(r,y)=>r===0?'#2a3a5a':y>=-2?'#b8392e':y===-3?'#f2efe6':(y===-6||y===-5)?'#24477a':r===1?'#ffffff':'#f2efe6'});
  for(let lx=-L/2+8;lx<L/2-16;lx+=9){P('#24477a',lx,-9,2,2);P('#9fd3e8',lx,-9,1,1)}
  const x0=-L/2+8,x1=L/2-24,w1=x1-x0,wall='#f7f4ec';P(wall,x0,-26,w1,13);P('#e4dfd2',x0,-14,w1,1);P('#2f6fb5',x0,-26,w1,2);
  for(let i=0;i<10;i++){const wx=x0+3+i*8;if(wx+6>x1-1)break;if(i===3||i===7){P('#f4f1ea',wx+1,-22,4,4);P('#e8443a',wx+1,-22,2,2);P('#e8443a',wx+3,-20,2,2);P(wall,wx+2,-21,2,2);continue}if(i===0){P('#3a4a5a',wx,-23,5,9);P('#9aa0aa',wx+3,-19,1,1);continue}P('#24303c',wx,-23,6,6);P('#7fb9d8',wx,-23,6,5);P('#cfeaf6',wx,-23,2,1)}
  P('#d9d4c6',x0-1,-27,w1+2,1);for(let px=x0;px<=x0+54;px+=4)P('#f4f1ea',px,-31,1,4);P('#f4f1ea',x0,-31,55,1);P('#c9c4b8',x0,-29,55,1);
  for(let i=0;i<19;i++)P(i%2?'#f4f1ea':'#2f6fb5',x0+i*3,-45,3,2);for(let i=0;i<19;i++)P(i%2?'#e4dfd2':'#24477a',x0+i*3+1,-43,1,1);for(const q of[0,27,54])P('#9aa0aa',x0+q,-43,1,12);
  const wh=x1-20;P(wall,wh,-42,20,15);P('#24303c',wh+2,-40,16,6);for(const q of[2,8,14])P('#7fb9d8',wh+q,-40,4,5);P('#2f6fb5',wh-1,-44,22,2);P('#5a5a66',wh+10,-52,1,8);P('#5a5a66',wh+7,-50,7,1);P('#ffe7a0',wh+10,-53,1,1);
  P('#e8443a',wh-8,-35,4,8);P('#f4f1ea',wh-8,-32,4,2);P('#2a2a30',wh-8,-36,4,1);P('#24477a',L/2-24,-11,10,2);P('#3a3a44',L/2-13,-10,2,3);P('#9aa0aa',-L/2+3,-31,1,18);
  outlineC(K.x,K.c.width,K.c.height,.35);return BSP34[key]=Object.assign(K,{T,L,x0,x1,wh})}
function b34BasketSpr(ph){const key='b'+ph;if(BSP34[key])return BSP34[key];const mk=()=>b34Can(42,28,21,18),bk=mk(),fr=mk(),rx=18,ry=7,y0=-5;
  for(let lx=-rx;lx<=rx;lx++){const e=Math.sqrt(Math.max(0,1-(lx/(rx+.5))**2)),yt=y0-Math.round(ry*e),yf=y0+Math.round(ry*e);
    for(let y=yt+1;y<yf;y++)bk.P(y===yt+1?'#7a5a34':((lx+y+ph)&2)?'#c9a266':'#a8824a',lx,y,1,1);bk.P('#4a3420',lx,yt,1,1);
    fr.P('#5a3e24',lx,yf,1,1);fr.P('#3e342a',lx,yf+1,1,1);fr.P('#2a241e',lx,yf+2,1,Math.max(1,Math.round(2*e)));if((lx+ph)%3===0)fr.P('#4a3e30',lx,yf+1,1,1)}
  bk.P('#8a6a42',-11,y0-1,22,2);outlineC(fr.x,42,28,.3);return BSP34[key]={bk,fr}}
function b34BeachBoat(x,cx0,cy0,v){const P=(c,a,b,w,h)=>R(x,c,cx0+a,cy0+b,w||1,h||1);disc(x,cx0,cy0,12,'#2a241e');disc(x,cx0,cy0,11,'#4a3420');disc(x,cx0,cy0,10,'#a8824a');
  for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){if(i*i+j*j>90)continue;if(((i+j)&2)===0)P('#c9a266',i,j,1,1)}for(let i=-9;i<=9;i++){if(Math.abs(i)<9)P('#7a5a34',i,-9+Math.round(Math.abs(i)*Math.abs(i)/20),1,1)}
  P('#8a6a42',-9,-1,18,2);P('#6b4a2e',-9,0,18,1);
  if(v<.5){for(let i=0;i<12;i++){const a=i/12*6.28;P(i%2?'#2e6e52':'#3f8f6a',Math.round(Math.cos(a)*4)+2,Math.round(Math.sin(a)*3)+4,2,1)}P('#f0892a',5,4,1,1)}else{P('#2f5fa0',2,2,5,4);P('#244a80',2,2,5,1)}
  P('#8a6a42',8,-11,1,1);for(let k=0;k<10;k++)P('#8a6a42',8+k,-10+Math.round(k*.9),1,1);P('#6b4a2e',16,-3,3,4)}
// ---- boat crews (v3.5): small chibi figures drawn at boat scale, waist-up (the gunwale / rail / basket rim hides the legs) ----
// One body sprite per look and view (cached), plus two live arms: the far arm behind the body, the near arm in front. 11 px waist to
// crown (14 px with a nón lá), so a fisherman stands about as tall as the 13 px wheelhouse and ferry passengers fit under the awning.
const CREW35={};
function b34MiniSpr(o,view){const key=[o.shirt,o.skin,o.hair,o.hat,o.long?1:0,view].join('|');if(CREW35[key])return CREW35[key];
  const K=b34Can(15,17,7,15),P=K.P,hr=o.hair||'#2a1c14',sk=o.skin||'#c98a5a',sh=o.shirt||'#c0392b',sd=shade(sh,.78),ck='#e98f7c',ey='#241812';
  const C={h:hr,s:sk,e:ey,c:ck,t:sh,d:sd,n:shade(sk,.86)};
  const F=['.hhhhh.','hhhhhhh','hhhhhhh','hsssssh','hsesesh','.csssc.','..nnn..','.ttttt.','.ttttt.','.tdttt.','.ttttd.'],
        Sd=['.hhhh..','hhhhhh.','hhhhhhs','hhsssss','hhsssen','.hsssss','..nnn..','..tttt.','..ttttt','..tdttt','..tttt.'];
  const G=view==='f'?F:Sd;G.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')P(C[c],i-3,j-11,1,1)}));
  if(o.long){P(hr,-4,-8,1,4);P(hr,view==='f'?3:-3,-8,1,4)}
  if(o.hat==='cap'){P('#2f4f8f',-3,-11,7,2);P('#24406f',-3,-10,7,1);P('#2f4f8f',view==='f'?-1:3,-9,view==='f'?3:2,1)}
  else if(o.hat!=='hair'){const H=['#c9b87a','#dccb8e','#e9dba6','#e9dba6','#d8c486'];for(let i=0;i<5;i++){const w=1+i*2+(i===4?2:0);P(H[i],-Math.floor(w/2),-15+i,w,1)}P('#a8965e',-5,-10,11,1)} // nón lá
  outlineC(K.x,15,17,.38);return CREW35[key]=K}
// x,y = waist (the cut line); o.pose: stand | wave | helm | cast | paddle; o.view 'f' (facing us) or 's' (profile, facing +x)
function b34Man(P,x,y,o,t){o=o||{};const view=o.view||(o.pose==='helm'||o.pose==='cast'||o.pose==='paddle'?'s':'f'),K=b34MiniSpr(o,view),
    sh=o.shirt||'#c0392b',sk=o.skin||'#c98a5a',pose=o.pose||'stand';
  const arm=(sx,sy,ex,ey,far)=>{const sl=far?shade(sh,.7):shade(sh,.88),ss=far?shade(sk,.78):sk,n=Math.max(Math.abs(ex-sx),Math.abs(ey-sy)),k=n>2?1/n:.5,mx=Math.round(sx+(ex-sx)*k),my=Math.round(sy+(ey-sy)*k);
    const D='rgba(36,20,14,.55)';a34Line(P,mx+(ex>sx?0:1)*0,my+1,ex,ey+1,D);P(D,ex+(ex>=sx?1:-1),ey,1,1);P(sl,sx,sy,1,1);a34Line(P,mx,my,ex,ey,ss);P(ss,ex,ey,1,1)}; // short sleeve, bare forearm, a shaded knuckle so the hand reads on a light shirt
  let A;// [[sx,sy,ex,ey],[sx,sy,ex,ey]]: far arm first
  if(view==='f'){const L=[x-3,y-4],Rr=[x+3,y-4];
    if(pose==='wave'){const w=Math.round(Math.sin(t*9));A=[[...L,x-4,y-1],[...Rr,x+5+w,y-9]]}
    else if(pose==='stand')A=[[...L,x-4,y-1],[...Rr,x+4,y-1]];
    else A=[[...L,x-2,y-1],[...Rr,x+2,y-1]]}
  else{const Sf=[x,y-4],Sn=[x+1,y-4];
    if(pose==='cast'){const u=o.u||0;A=u<.35?[[...Sf,x-5,y-8],[...Sn,x-6,y-9]]:u<.55?[[...Sf,x+5,y-6],[...Sn,x+5,y-7]]:u<.8?[[...Sf,x+5,y-2],[...Sn,x+6,y-3]]:[[...Sf,x+5,y-3],[...Sn,x+5,y-4+Math.round(Math.sin(t*6))]]}
    else if(pose==='helm')A=[[...Sf,x+4,y-3],[...Sn,x+4,y-2]];
    else if(pose==='paddle'){const a=Math.round(Math.sin(t*2.2));A=[[...Sf,x+4+a,y-4],[...Sn,x+3+a,y-3]]}
    else A=[[...Sf,x+1,y-1],[...Sn,x+2,y-1]]}
  if(o.legs){const bt=o.bot||'#3b4260';P(bt,x-2,y,2,o.legs);P(bt,x+1,y,2,o.legs);P(shade(bt,.75),x-2,y+o.legs-1,2,1);P(shade(bt,.75),x+1,y+o.legs-1,2,1)}
  if(view==='s')arm(...A[0],1);cx.drawImage(K.c,x-K.ox,y-K.oy);if(view==='f')arm(...A[0],0);arm(...A[1],0);return A[1]}
const B34={town:[],island:[],init:0};
function b34Mk(o){return Object.assign({boat34:1,x:0,dir:1,sc:1,v:0,st:'moor',T:0,ph:Math.random()*20,vmax:11,wk:0,sm:0},o)}
function b34Init(){if(B34.init)return;B34.init=1;const TWn=(MAPS.town&&MAPS.town.W)||80;
  B34.town=[b34Mk({id:'w1',map:'town',kind:'fish',L:80,col:'#2f6fb5',wl:31.6*TS,edge:-1,xa:5*TS,xb:14*TS,st:'fish',T:16,shirt:'#c0392b'}),
    b34Mk({id:'w2',map:'town',kind:'sail',L:72,wl:33.5*TS,edge:-1,xa:22*TS,xb:36*TS,st:'in',shirt:'#3f7fbf',vmax:9}),
    b34Mk({id:'e1',map:'town',kind:'fish',L:72,col:'#2f8f6a',wl:33.5*TS,edge:1,xa:55*TS,xb:63*TS,st:'in',shirt:'#e8b83a'}),
    b34Mk({id:'e2',map:'town',kind:'fish',L:80,col:'#2a8a9a',wl:31.3*TS,edge:0,xa:58*TS,xb:66*TS,st:'fish',T:24,shirt:'#f4f1ea',vmax:7}),// stays between the ferry and the breakwater
    b34Mk({id:'ferry',map:'town',kind:'ferry',L:112,x:43*TS+4+56,wl:32.45*TS,dir:1}),
    b34Mk({id:'tb1',map:'town',kind:'basket',L:38,x0:20*TS,y0:30.3*TS,shirt:'#3f7fbf'}),
    b34Mk({id:'tb2',map:'town',kind:'basket',L:38,x0:53*TS,y0:30.4*TS,shirt:'#c0392b'})];
  B34.island=[b34Mk({id:'yf',map:'island',kind:'ferry',L:112,x:17*TS+4+56,wl:22.55*TS,dir:1}),
    b34Mk({id:'i1',map:'island',kind:'fish',L:64,col:'#2f6fb5',wl:22.75*TS,edge:-1,xa:2.5*TS,xb:6.5*TS,st:'fish',T:12,shirt:'#3f9a5a'}),
    b34Mk({id:'i2',map:'island',kind:'sail',L:72,wl:23.5*TS,edge:1,xa:28.6*TS,xb:29.6*TS,st:'fish',T:10,shirt:'#c0392b',vmax:8}),
    b34Mk({id:'ib1',map:'island',kind:'basket',L:38,x0:10*TS+8,y0:20.4*TS,shirt:'#e8b83a'}),
    b34Mk({id:'ib2',map:'island',kind:'basket',L:38,x0:27.5*TS,y0:4.3*TS,shirt:'#3f7fbf'})];
  for(const b of[...B34.town,...B34.island]){const mw=((MAPS[b.map]&&MAPS[b.map].W)||TWn)*TS;if(b.kind==='basket'){b.x=b.x0;b.wl=b.y0;continue}if(b.kind==='ferry')continue;
    b.dir=-b.edge||1;b.sc=b.dir;b.spot=b.cross?(b.dir>0?mw+b.L/2+24:-b.L/2-24):b.xa+Math.random()*(b.xb-b.xa);if(b.st==='fish')b.x=b.spot;else if(!b.x)b.x=b.edge<0?-b.L/2-24:mw+b.L/2+24}}
function b34Upd(b,dt){b.ph+=dt;if(b.kind==='basket'){b.x=b.x0+Math.sin(b.ph*.11)*5;b.wl=b.y0+Math.sin(b.ph*.07)*1.2;return}if(b.kind==='ferry'){b.sm-=dt;if(b.sm<=0&&CUR===b.map){b.sm=.5;const s=b34FerrySpr(b.L);a34Add({k:'smoke',x:b.x+s.wh-6,y:b.wl-37,vx:-3,vy:-5,r:1,t:2.4})}return}
  const mw=MAPS[b.map].W*TS,off=b.edge<0?-b.L/2-24:mw+b.L/2+24;let tgt=0;
  if(b.st==='in'){const d=(b.spot-b.x)*b.dir;tgt=Math.min(b.vmax,Math.sqrt(Math.max(0,d)*5));if(d<=.6){b.v=0;if(b.cross){b.st='wait2';b.T=8+Math.random()*12}else{b.st='fish';b.T=12+Math.random()*14}}}
  else if(b.st==='fish'){b.T-=dt;if(b.T<=0){b.st='turn';b.T=2.6}}
  else if(b.st==='turn'){b.T-=dt;const u=1-Math.max(0,b.T)/2.6,c=Math.cos(Math.PI*u);b.sc=b.dir*(c>=0?1:-1)*Math.max(.02,Math.sqrt(Math.abs(c)));if(b.T<=0){b.dir=-b.dir;b.sc=b.dir;if(b.edge===0){const a=b.dir>0?Math.min(b.xb,b.x+24):b.xa,c=b.dir>0?b.xb:Math.max(b.xa,b.x-24);b.spot=a+Math.random()*(c-a);b.st='in'}else b.st='out'}if(CUR===b.map&&Math.random()<dt*3)a34Add({k:'ring',x:b.x+(Math.random()-.5)*b.L*.6,y:b.wl+1,r:3,t:1})}
  else if(b.st==='out'){tgt=b.vmax;if((b.x-off)*b.dir>=0){b.st='wait';b.T=6+Math.random()*14;b.v=0}}
  else if(b.st==='wait'){b.T-=dt;if(b.T<=0){b.dir=-b.dir;b.sc=b.dir;b.spot=b.xa+Math.random()*(b.xb-b.xa);b.st='in'}}
  else if(b.st==='wait2'){b.T-=dt;if(b.T<=0){b.dir=-b.dir;b.sc=b.dir;b.spot=b.dir>0?mw+b.L/2+24:-b.L/2-24;b.st='in'}}
  if(tgt>0&&CUR===b.map&&PL.swim){const bow=b.x+b.dir*b.L/2,dx=(PL.x-bow)*b.dir,dy=Math.abs(PL.y-8-b.wl);if(dx>-b.L&&dx<36&&dy<15)tgt=0}// wait for a swimmer ahead
  b.v+=(tgt-b.v)*Math.min(1,dt*.8);b.x+=b.v*b.dir*dt;
  if(CUR===b.map&&b.v>1.5){b.wk-=dt;if(b.wk<=0){b.wk=.12;const sx=b.x-b.dir*b.L/2;a34Add({k:'wake',x:sx,y:b.wl+1+Math.random()*2,vx:-b.dir*2,vy:(Math.random()-.2)*3,t:1.8,w:3})}
    if(b.kind==='fish'){b.sm-=dt;if(b.sm<=0){b.sm=.35;const s=b34Fish(b.L,b.col);a34Add({k:'smoke',x:b.x+b.dir*(s.c0+4),y:b.wl+s.cy-20,vx:-b.dir*4,vy:-5,r:1,t:1.8})}}}}
function b34Tick(dt){if(!S)return;b34Init();for(const k of['town','island'])for(const b of B34[k])b34Upd(b,dt);
  // a swimmer is never inside a hull: slide them out to the nearer side
  if(PL.swim&&B34[CUR])for(const b of B34[CUR]){const hw=b.kind==='basket'?25:b.L/2*Math.abs(b.sc)+2,sw=PL.y-8;if(Math.abs(PL.x-b.x)>hw)continue;const up=b.kind==='basket'?12:b.kind==='ferry'?34:12,dn=b.kind==='basket'?18:7;// v3.5: the basket's footprint includes the sculling oar// the band behind a hull where a swimmer would be hidden is blocked too
    if(sw>b.wl-up&&sw<b.wl+dn){const a=b.wl+dn+8,c=b.wl-up+8;if(free(PL.x,a)&&(sw>=b.wl-5||!free(PL.x,c)))PL.y=a;else if(free(PL.x,c))PL.y=c}}}
{const _l=lifeUpdate;lifeUpdate=function(dt){_l(dt);try{b34Tick(dt)}catch(e){}}}
{const _pe=petEnts;petEnts=function(){const o=_pe();try{if(S){b34Init();const L=B34[CUR];if(L)for(const b of L)o.push({k:'pet',p:b,x:b.x,y:b.wl+(b.kind==='basket'?5:8)})}}catch(e){}return o}}
function b34Draw(b,ts){const t=ts/1000,sx=b.x-camX,sy=b.wl-camY;if(sx<-b.L-30||sx>VW+b.L+30||sy<-90||sy>VH+90)return;
  const bob=Math.sin(b.ph*1.3)*.6,tilt=b.kind==='basket'?Math.sin(b.ph*1.1)*.025:0;
  cx.save();cx.translate(Math.round(sx*SC),Math.round(sy*SC));const P=(c,x,y,w,h)=>{cx.fillStyle=c;cx.fillRect(x,y,w||1,h||1)};
  if(b.kind==='basket'){cx.scale(SC,SC);P('rgba(10,40,70,.22)',-17,2,34,2);cx.translate(0,Math.round(bob));cx.rotate(tilt);const s=b34BasketSpr(Math.floor(b.ph*.8)%4);cx.drawImage(s.bk.c,-21,-18);
    // the fisher stands in the basket (the front rim hides the legs) and sculls one oar over the rim
    const px=Math.round(Math.sin(b.ph*.15)*2),fl=Math.sin(b.ph*.05)>0?1:-1,a=Math.round(Math.sin(t*2.2));cx.save();cx.scale(fl,1);b34Man(P,px-2,2,{shirt:b.shirt,pose:'paddle'},t);cx.restore();
    cx.drawImage(s.fr.c,-21,-18);cx.save();cx.scale(fl,1);a34Line(P,px+1+a,-2,px+16+a,7,'#4a3420');a34Line(P,px+1+a,-3,px+16+a,6,'#c9a266');P('#6b4a2e',px+15+a,7,4,2);P('#8a6a42',px+16+a,7,3,1);cx.restore();
    cx.restore();if(Math.random()<.02&&CUR===b.map)a34Add({k:'ring',x:b.x+15,y:b.wl+5,r:1,t:.8});return}
  cx.scale(SC*b.sc,SC);P('rgba(10,40,70,.28)',-b.L/2+2,0,b.L-8,2);cx.translate(0,Math.round(bob*2)/2);
  // crew are drawn unsquashed: a turning hull narrows, the people on it keep their width (and face us when the boat is end-on)
  const ka=Math.abs(b.sc),crew=(x,y,o,after)=>{const g=b.sc<0?-1:1;cx.save();cx.scale(g/b.sc,1);const X=Math.round(x*ka);if(ka<.45&&o.pose!=='wave')o=Object.assign({},o,{view:'f'});const h=b34Man(P,X,y,o,t);if(after)after(h,ka);cx.restore()};
  if(b.kind==='ferry'){const s=b34FerrySpr(b.L);if(b.id==='ferry'){P('#a8743f',-b.L/2-4,-13,6,2);P('#7a4b2e',-b.L/2-4,-11,6,1);a34Line(P,-b.L/2-3,-12,-b.L/2+3,-12,'#4a3a2e')}cx.drawImage(s.c,-s.ox,-s.oy);
    // passengers: faces in the windows, three standing on the upper deck under the awning (one waves)
    const hairs=['#2a1c14','#3b2a20','#5a3a22','#1a1418','#8a5a3a'],sk=['#f1c49a','#d9a06a','#e8b88a'],tops=['#e8443a','#2f6fb5','#f4f1ea','#3f9a5a','#e8b83a','#c9b4dc'];
    {let bits=0;for(let k=0;k<6;k++)if(Math.sin(t*1.3+k*1.7)>.6)bits|=1<<k;const key='yw'+bits;let W=BSP34[key];// the six faces, cached per bob pattern (64 variants at most)
      if(!W){W=BSP34[key]=b34Can(80,8,0,0);[1,2,4,5,6,8].forEach((i,k)=>{const wx=3+i*8+1,y0=1+((bits>>k)&1);W.P(tops[k],wx,y0+4,4,1);W.P(hairs[k%5],wx,y0,4,1);W.P(hairs[k%5],wx,y0+1,1,2);W.P(sk[k%3],wx+1,y0+1,3,3);W.P('#241812',wx+3,y0+2,1,1)})}
      cx.drawImage(W.c,s.x0,-24)}
    crew(s.x0+10,-30,{shirt:'#e8443a',hat:'hair',hair:'#2a1c14',long:1,skin:'#f1c49a',legs:3,bot:'#2f3a5a',pose:Math.sin(t*.4)>.6?'wave':'stand'});crew(s.x0+26,-30,{shirt:'#f4f1ea',hat:'cap',skin:'#d9a06a',legs:3,bot:'#5a4a3a'});crew(s.x0+42,-30,{shirt:'#3f9a5a',hat:'hair',hair:'#5a3a22',skin:'#e8b88a',legs:3,bot:'#3b4260'});
    for(const q of[8,12,24,28,40,44])P('#f4f1ea',s.x0+q,-31,1,4);P('#f4f1ea',s.x0,-31,55,1);P('#c9c4b8',s.x0,-29,55,1); // the rail in front of them (posts only where people stand)
    {const wx=s.wh+8;P('#2f4f8f',wx,-40,4,1);P('#2a1c14',wx,-39,1,2);P('#d9a06a',wx+1,-39,3,3);P('#241812',wx+3,-38,1,1);P('#f4f1ea',wx,-36,4,1)} // the captain in the wheelhouse
    for(let i=0;i<6;i++)P('#e8443a',-b.L/2+4+i,-31+Math.round(Math.sin(t*5-i*.8)*.6),1,3)}
  else if(b.kind==='sail'){const s=b34SailSpr(b.L);cx.drawImage(s.c,-s.ox,-s.oy);
    crew(s.fx,s.T(s.fx)-2,{shirt:b.shirt,pose:'helm'},(h,k)=>{const tx=Math.round((s.fx-9)*k);a34Line(P,h[0],h[1],tx,s.T(s.fx-9)-3,'#5a3a22');P('#3a2414',tx-1,s.T(s.fx-9)-3,2,2)}); // steersman at the tiller
    for(let i=0;i<5;i++)P('#e8443a',s.mx+2+i,-50+Math.round(Math.sin(t*6-i*.9)*.6),1,2)}
  else{const s=b34Fish(b.L,b.col);cx.drawImage(s.c,-s.ox,-s.oy);
    {const wx=s.c0+2,wy=s.cy-10;P('#2a1c14',wx,wy,4,1);P('#2a1c14',wx,wy+1,1,1);P('#c98a5a',wx+1,wy+1,3,2);P('#241812',wx+3,wy+1,1,1);P(shade(b.shirt||'#c0392b',.8),wx,wy+3,4,1)} // the skipper in the wheelhouse window
    for(let i=0;i<7;i++)P('#d8352a',s.mx+2+i,-46+Math.round(Math.sin(t*6-i*.8)*.6),1,4);P('#ffd35c',s.mx+5,-45+Math.round(Math.sin(t*6-2.4)*.6),1,1);
    const fishing=b.st==='fish'&&ka>.95,u=((b.ph/6)%1);let hand=null;crew(s.fx,s.T(s.fx)-2,{shirt:b.shirt,pose:fishing?'cast':'stand',u},h=>{hand=h});
    if(fishing&&u>.4){const q=Math.min(1,(u-.4)/.2),nx=s.fx+4+q*8,ny=-16+q*20-Math.sin(Math.PI*q)*10,rr=1+q*7;cx.globalAlpha=u<.6?.9:Math.max(0,1-(u-.6)*3);
      for(let i=0;i<14;i++){const a=i/14*6.28;P('#e8e2d0',Math.round(nx+Math.cos(a)*rr),Math.round(ny+Math.sin(a)*rr*.35),1,1)}cx.globalAlpha=1;if(u>.6&&hand)a34Line(P,hand[0],hand[1],Math.round(nx),4,'rgba(232,226,208,.7)')}
    if(fishing&&Math.abs(u-.61)<.01&&CUR===b.map)a34Add({k:'ring',x:b.x+b.sc*(s.fx+12),y:b.wl+4,r:3,t:1.2})}
  // the hull sits in the water: a soft water line, plus a bow wave when moving
  cx.translate(0,-Math.round(bob*2)/2);P('rgba(70,140,200,.5)',-b.L/2+2,-1,b.L-9,1);if(b.v>1.5){const f=Math.floor(t*8)%2;P('rgba(255,255,255,.85)',b.L/2-6,-1,5+f,1);P('rgba(255,255,255,.7)',b.L/2-2+f,-2,3,1);P('rgba(255,255,255,.5)',-b.L/2,0,b.L*.7,1)}
  cx.restore()}
// beached basket boats on the sand (m.boats, painted once into the ground): woven, tarred, with a seat and a net
{const _bt=buildTown;buildTown=function(){const m=_bt.apply(this,arguments);try{if(m.W>=51&&m.H>=33)for(let y=29;y<=32;y++)for(let x=43;x<=50;x++)m.solid[y][x]=true}catch(e){}// the moored ferry's footprint: swim in front of it, never hidden behind it
  try{m.paint.push(x=>{for(const[a,b]of(m.boats||[]))b34BeachBoat(x,a*TS+16,b*TS+9,hash(a,b,3))})}catch(e){}return m}}
// island: the two old flat basket discs in the water become live baskets with a fisher (restore the water under them)
{const _bi=buildIsland;buildIsland=function(){const m=_bi.apply(this,arguments);try{m.paint.push(x=>{let g=null;try{g=paintGround(m)}catch(e){}if(g)for(const[a,b]of[[10,19],[22,20]])x.putImageData(g,0,0,a*TS-5,b*TS-5,27,27)})}catch(e){}return m}}
try{MAPS.island=buildIsland();bake(MAPS.island)}catch(e){console.error(e)}
