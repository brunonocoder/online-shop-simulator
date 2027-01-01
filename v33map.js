// ===== v3.3 Phố Mới: the town grows east (owner: map engineer) =====
// Widens MAPS.town from 46 to 80 tiles (layout contract in team/AGENTS.md). Everything here is a wrapper:
// buildTown (tiles, solids, lamps, coast, art hooks), trafficUpdate (spawns across the width), drawFlood (whole view),
// lifeUpdate/lifeEnts/near/tap (Phố Mới pedestrians). v33z.js rebuilds and bakes the town once; nothing here bakes.
// Only function declarations and `var` at top level, so a buildTown call from a later file is always safe.
var MAP33={W0:46,W:80};
function m33Tiles(m){const W0=m.W,W=MAP33.W;if(W0>=W)return;m.W0=W0;m.W=W;
  for(let y=0;y<m.H;y++){for(let x=W0;x<W;x++){m.g[y].push('g');m.solid[y].push(false)}}
  const F=(a,b,c,d,t)=>fillT(m,a,b,c,d,t),S=(a,b,c,d)=>solidR(m,a,b,c,d),U=(a,b,c,d)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)m.solid[y][x]=false},S1=(a,b)=>{m.solid[b][a]=true};
  S(W0,0,W-1,1);                                   // top tree line (art.js paints the canopy for every column)
  F(W0,8,W-1,9,'c');F(W0,10,W-1,11,'c');F(W0,12,W-1,12,'c');   // north sidewalk, main road, south sidewalk
  // shop row: post office, bank, phone shop, 24h mart (doors are not interior maps; the tile below each stays walkable)
  S(47,2,53,7);S(55,2,60,7);S(64,2,69,7);S(71,2,78,7);S(54,2,54,7);S(70,2,70,7);
  // petrol station: forecourt, two pumps, kiosk; interaction tile (51,16) stays walkable
  F(47,12,55,17,'c');S1(49,15);S1(53,15);S(54,13,55,14);
  F(62,12,63,24,'c');                              // avenue
  S(65,13,78,18);F(65,19,78,20,'d');               // Chung cư Phố Mới + front path, entrance (71,19)
  F(42,21,W-1,22,'c');U(42,21,W-1,22);             // south road (clears the old edge blocker at 45,22)
  F(39,22,41,22,'d');m.g[21][41]='d';U(39,22,41,22);m.solid[23][44]=false; // joins the dirt path at x 38
  F(W0,25,W-1,28,'s');F(W0,29,W-1,33,'w');         // coast
  S1(45,9);                                        // signpost
  // props: when the artist's v33art.js is loaded it owns the prop layout (phoMoiSolid/phoMoiLamps, it draws trees,
  // palms, lamps, benches and parked bikes itself); otherwise the fallback layout below is used and drawn here.
  const keep=(a,b)=>(b===10||b===11)||(a>=62&&a<=63&&b>=12&&b<=24)||(b>=21&&b<=22&&a>=42)||[[50,8],[57,8],[66,8],[74,8],[51,16],[71,19]].some(([x,y])=>x===a&&y===b);
  m.pmArt=typeof phoMoiSolid==='function';
  if(m.pmArt){try{for(const[a,b]of phoMoiSolid())if(a>=W0-1&&a<W&&b>=0&&b<m.H&&!keep(a,b))S1(a,b)}catch(e){console.error(e)}
    try{const L=typeof phoMoiLamps==='function'?phoMoiLamps():[];for(const[a,b]of L){m.lamps.push([a,b]);if(!keep(a,b))S1(a,b)}}catch(e){}}
  else{
  [[47,20],[50,19],[55,20],[59,19],[49,23],[52,24],[57,23],[61,24],[46,24],[60,20],[66,23],[70,24],[77,23],[64,15],[79,17]].forEach(([a,b])=>m.g[b][a]='f');
  const tr=[[48,19,0],[53,23,'fruit'],[58,19,0],[46,23,0],[60,23,0],[57,16,0],[60,13,'fruit'],[46,15,0],[62,4,0],[79,4,0],[65,24,0],[73,23,'fruit'],[79,20,0],[46,4,0]];
  tr.forEach(([a,b])=>S1(a,b));m.trees.push(...tr);
  MAP33.benches=[[50,20],[55,24],[58,13]];MAP33.benches.forEach(([a,b])=>{S1(a,b);S1(a+1,b)});
  MAP33.bushes=[[56,19],[48,24],[61,19],[64,23],[78,24],[69,23],[56,17]];MAP33.bushes.forEach(([a,b])=>S1(a,b));
  // parked motorbikes on the pavement (two tiles each)
  MAP33.motos=[[47,9,'#2f6fb5'],[59,9,'#e8443a'],[67,9,'#f4efe4'],[76,9,'#3f9a5a'],[66,20,'#8a46c2'],[76,20,'#e8b04a'],[57,18,'#d9443a']];MAP33.motos.forEach(([a,b])=>{S1(a,b);S1(a+1,b)});
  // lamps (pushed to m.lamps and painted after the placeholder, see m33Paint)
  MAP33.lamps=[[52,9],[61,9],[69,9],[78,9],[46,12],[59,12],[65,12],[77,12]];MAP33.lamps.forEach(([a,b])=>S1(a,b));
  // beach: more palms, umbrellas and boats (v19 coastSetup paints m.palms/m.umbr/m.boats: same arrays)
  const palms=[[49,26],[58,25],[67,27],[75,25]],umbr=[[54,27],[71,26]],boats=[[62,28],[77,28]];
  palms.forEach(([a,b])=>S1(a,b));umbr.forEach(([a,b])=>S1(a,b));boats.forEach(([a,b])=>{S1(a,b);S1(a+1,b)});
  if(m.palms)m.palms.push(...palms);if(m.umbr)m.umbr.push(...umbr);if(m.boats)m.boats.push(...boats)}
  // the old wire from the last power pole runs to the map edge: keep it at its old length
  m.front=m.front.map(fn=>{try{if(String(fn).includes('tangle of wires'))return f=>{const w=m.W;m.W=W0;try{fn(f)}finally{m.W=w}}}catch(e){}return fn});
  m.paint.push(x=>m33Paint(x,m));m.front.push(f=>m33Front(f,m))}
// ---------- painting (bake time) ----------
function m33SignBoard(x,X,Y,W,t,bg,fg){R(x,'#2b1d16',X,Y,W,11);R(x,bg,X+1,Y+1,W-2,9);R(x,'#ffffff55',X+1,Y+1,W-2,1);if(typeof signText==='function'){const tw=signW(t);signText(x,X+Math.max(2,Math.floor((W-tw)/2)),Y+3,t,fg,'#2b1d16')}}
function m33Placeholder(x,m){const B=(o,t,bg,fg)=>{try{building(x,o)}catch(e){R(x,'#c9b4dc',o.x*TS,o.y*TS,o.w*TS,6*TS)}m33SignBoard(x,o.x*TS+2,o.y*TS+57,o.w*TS-4,t,bg,fg)};
  B({x:47,y:2,w:7,win:[1,4],door:50,awn:'#e8b04a'},'BƯU CỤC','#e8b04a','#2b1d16');
  B({x:55,y:2,w:6,win:[1,4],door:57,awn:'#2f6fb5'},'NGÂN HÀNG','#2f5fa8','#faf6ec');
  B({x:64,y:2,w:6,win:[1,4],door:66,awn:'#3f8f8a'},'ĐIỆN THOẠI','#faf6ec','#ce3a30');
  B({x:71,y:2,w:8,win:[1,5],door:74,awn:'#3f9a5a'},'TIỆN LỢI 24H','#3f9a5a','#faf6ec');
  // narrow alleys between shops
  for(const a of[54,70]){R(x,'#4a3f5c',a*TS,2*TS+14,TS,4*TS+18);R(x,'#34282a',a*TS+3,2*TS+14,TS-6,4*TS+18)}
  // petrol station: forecourt markings, pumps, kiosk (canopy is in m33Front)
  const X0=47*TS,Y0=12*TS;R(x,'#00000018',X0,Y0,9*TS,6*TS);for(let i=0;i<9;i++)R(x,'#f6ce4a',X0+i*TS+4,17*TS+12,8,2);
  for(const a of[49,53]){const X=a*TS,Y=15*TS;R(x,'#00000030',X+1,Y+13,15,3);R(x,'#c0392b',X+3,Y-6,10,19);R(x,'#e8443a',X+3,Y-6,10,3);R(x,'#cfe8f0',X+5,Y-1,6,4);R(x,'#2b1d16',X+12,Y+2,2,7);R(x,'#3a3a44',X+1,Y+12,14,2)}
  {const X=54*TS,Y=13*TS;R(x,'#00000030',X+2,Y+28,30,4);R(x,'#efe2c6',X,Y-4,32,32);R(x,'#cebc98',X,Y+26,32,2);R(x,'#3f8f8a',X+3,Y+4,12,10);R(x,'#cfe8f0',X+4,Y+5,10,8);R(x,'#8a5a3a',X+19,Y+8,9,20);R(x,'#ce3a30',X,Y-6,32,4)}
  // Chung cư Phố Mới: a wide block, rows 13..18
  {const X=65*TS,Y=13*TS,Wp=14*TS;R(x,'#00000025',X+3,Y+6*TS-2,Wp,4);R(x,'#c9b4dc',X,Y,Wp,6*TS);R(x,'#9d86b8',X,Y,Wp,4);R(x,'#9d86b8',X+Wp-4,Y,4,6*TS);
    for(let r=0;r<3;r++)for(let c=0;c<13;c++){const wx=X+6+c*17,wy=Y+8+r*20;R(x,'#2b1d16',wx,wy,11,12);R(x,(r+c)%3?'#8fc0d8':'#f6ce4a',wx+1,wy+1,9,10);R(x,'#faf6ec',wx,wy+12,11,2)}
    R(x,'#2b1d16',71*TS-6,Y+5*TS-4,28,20);R(x,'#34282a',71*TS-5,Y+5*TS-3,26,19);R(x,'#cfe8f0',71*TS-3,Y+5*TS-1,10,16);R(x,'#cfe8f0',71*TS+9,Y+5*TS-1,10,16);
    m33SignBoard(x,68*TS,Y+3*TS+12,8*TS,'CHUNG CƯ PHỐ MỚI','#faf6ec','#2f5fa8')}}
function m33Paint(x,m){
  if(m.pmArt&&typeof drawPhoMoi==='function'){try{drawPhoMoi(x,m)}catch(e){console.error(e)}return}
  // ground details first: dropped kerbs at the forecourt and the avenue, extra road cracks and beach shells
  for(const[a,b]of[[47,55],[62,63]])R(x,'#8f8a80',a*TS,12*TS,(b-a+1)*TS,2);
  for(let i=0;i<24;i++){const px=Math.floor((MAP33.W0+hash(i,1,91)*(MAP33.W-MAP33.W0))*TS),py=10*TS+2+Math.floor(hash(i,2,91)*28);R(x,'#7d776d',px,py,3,1);R(x,'#7d776d',px+2,py+1,2,1)}
  for(let i=0;i<50;i++){const px=Math.floor((MAP33.W0+hash(i,3,92)*(MAP33.W-MAP33.W0))*TS),py=25*TS+3+Math.floor(hash(i,4,92)*(3.6*TS)),k=hash(i,5,92);if(k<.3){R(x,'#f6e0e8',px,py,2,2);R(x,'#d9a6b8',px,py+1,1,1)}else if(k<.45)R(x,'#d2b47c',px,py,2,1)}
  // the art hook (artist); placeholder blocks only while it does not exist
  if(typeof drawPhoMoi==='function'){try{drawPhoMoi(x,m)}catch(e){console.error(e)}}else m33Placeholder(x,m);
  // furniture that owns solid tiles: drawn after the art so it sits in front of the facades
  for(const[a,b]of MAP33.benches||[])bench(x,a,b);for(const[a,b]of MAP33.bushes||[])bush(x,a,b);
  for(const[a,b,c]of MAP33.motos||[]){try{moto(x,a+.5,b,c)}catch(e){}}
  if(!m._pmLamps&&MAP33.lamps){m._pmLamps=1;m.lamps.push(...MAP33.lamps)}for(const[a,b]of MAP33.lamps||[])lamp(x,a,b);
  // signpost "PHỐ MỚI →" at (45,9)
  {const X=45*TS+7,Y=9*TS+15,t='PHỐ MỚI',tw=typeof signW==='function'?signW(t):30,bw=tw+14,bx=X-Math.floor(bw/2);
    disc(x,X+1,Y,4,'#00000030');R(x,'#5e3a22',X-1,Y-22,3,22);R(x,'#7a4b2e',X,Y-22,1,22);
    R(x,'#2b1d16',bx-1,Y-31,bw+2,11);R(x,'#3f8f8a',bx,Y-30,bw,9);R(x,'#ffffff40',bx,Y-30,bw,1);
    if(typeof signText==='function')signText(x,bx+2,Y-28,t,'#faf6ec','#266260');
    const ax=bx+bw-9,ay=Y-26;R(x,'#f6ce4a',ax,ay,5,1);R(x,'#f6ce4a',ax+3,ay-1,1,3);R(x,'#f6ce4a',ax+4,ay,1,1);R(x,'#f6ce4a',ax+2,ay-2,1,1);R(x,'#f6ce4a',ax+2,ay+2,1,1)}}
function m33Front(f,m){
  if(m.pmArt&&typeof drawPhoMoiFront==='function'){try{drawPhoMoiFront(f,m)}catch(e){console.error(e)}return}
  // festoon lights between the new lamps on the north pavement
  for(const[a,b]of[[52,61],[61,69],[69,78]])lights(f,a*TS+9,9*TS-10,b*TS+9,9*TS-10);
  if(typeof drawPhoMoiFront==='function'){try{drawPhoMoiFront(f,m)}catch(e){console.error(e)}return}
  // placeholder petrol canopy over the pumps
  const X=47*TS+6,Y=12*TS+10,Wp=7*TS;R(f,'#00000020',X+4,Y+14,Wp,4);for(const px of[X+8,X+Wp-12])R(f,'#d8d2c4',px,Y+14,4,2*TS+8);
  R(f,'#faf6ec',X,Y,Wp,12);R(f,'#ce3a30',X,Y+9,Wp,4);R(f,'#2b1d16',X,Y+13,Wp,1);if(typeof signText==='function'){const t='CÂY XĂNG',tw=signW(t);signText(f,X+Math.floor((Wp-tw)/2),Y+2,t,'#ce3a30','#962622')}}
// ---------- the wider town ----------
{const _bt=buildTown;buildTown=function(t){const m=_bt.apply(this,arguments);try{m33Tiles(m)}catch(e){console.error(e)}return m}}
// ---------- traffic: spawn across the whole road, and a few more vehicles for the longer road ----------
var mVT33=3;
{const _tu=trafficUpdate;trafficUpdate=function(dt){for(const v of VEH)v._pm=1;_tu(dt);if(CUR!=='town'||!S)return;try{
  const mw=MP().W*TS,free=(x,dir)=>!VEH.some(o=>o.dir===dir&&Math.abs(o.x-x)<90),here=dir=>dir>0?camX-34:camX+VW+34,ok=x=>x>40&&x<mw-40;
  // a vehicle that just entered at a map edge far from the camera starts just outside the view instead
  for(const v of VEH){if(v._pm)continue;v._pm=1;const x0=here(v.dir),far=Math.abs(v.x-(camX+VW/2))>VW;if(far&&ok(x0)&&Math.random()<.7&&free(x0,v.dir))v.x=x0}
  // the longer road gets a few more vehicles, spawned just outside the view when the view is quiet
  mVT33-=dt;if(mVT33<=0){mVT33=4+Math.random()*4;const cap=Math.min(6,Math.round(4*MP().W/MAP33.W0)),inView=VEH.filter(v=>v.x>camX-160&&v.x<camX+VW+160).length;if(VEH.length<cap&&inView<2){const dir=Math.random()<.5?1:-1,x0=here(dir);
    if(ok(x0)&&free(x0,dir)){const r=Math.random(),kind=r<.1?'van':r<.32?'cargo':'moto',L=LOOKS[['p1','p2','p3','p4','minh','tung','hang'][Math.floor(Math.random()*7)]];
      VEH.push({kind,dir,x:x0,y:LANE[dir],v:0,off:0,side:0,wait:0,max:kind==='van'?44+Math.random()*10:56+Math.random()*24,col:VCOL[Math.floor(Math.random()*VCOL.length)],top:L.top,helm:VCOL[Math.floor(Math.random()*VCOL.length)],stop:0,honk:0,_pm:1})}}}}catch(e){}}}
// ---------- flood: v30wx sizes the water by innerWidth/SC, which is half the view on a 2× screen; fill the rest ----------
if(typeof drawFlood==='function'){const _df=drawFlood;drawFlood=function(ts){_df(ts);try{if(!S||!G||CUR!=='town'||!wkFlood())return;const m=MAPS.town,R2=v=>Math.round(v*SC),t=ts/1000;
  const xa=Math.min(m.W,Math.ceil((camX+innerWidth/SC)/TS)+1),xb=Math.min(m.W-1,Math.ceil((camX+VW)/TS));
  for(let y=10;y<=11;y++)for(let x=Math.max(0,xa);x<=xb;x++){const px=x*TS-camX,py=y*TS-camY;cx.fillStyle='rgba(104,124,112,.72)';cx.fillRect(R2(px),R2(py),R2(TS)+1,R2(TS)+1);const w=(Math.sin(t*1.6+x*.9+y*1.7)+1)/2;cx.fillStyle=`rgba(210,232,238,${.18+.25*w})`;cx.fillRect(R2(px+((x*7+Math.floor(t*6))%12)),R2(py+4+((y*5)%8)),R2(4),R2(1))}
  for(const dx of[49,56,65,73]){const px=dx*TS-camX,py=9*TS+11-camY;if(px<-20||px>VW)continue;for(let k=0;k<3;k++){cx.fillStyle=k%2?'#bfa26a':'#cdb27a';cx.fillRect(R2(px+k*5),R2(py),R2(6),R2(4));cx.fillStyle='#8a7444';cx.fillRect(R2(px+k*5),R2(py+3),R2(6),R2(1))}}}catch(e){}}}
// ---------- Phố Mới pedestrians: four locals with their own beats (they never step onto the main road) ----------
var MLOOK33={pm1:{skin:'#f3cba6',hair:'#2a1810',style:'long',top:'#faf6ec',bot:'#2b2f5a',shoe:'#1a1a1a',blush:1,skirt:1,pst:'pony',outfit:'blouse',collar:'#ffffff',sst:'pony'},
 pm2:{skin:'#e0aa80',hair:'#d9d9d9',style:'short',top:'#7fb069',bot:'#4a4a4a',shoe:'#2a2522',pst:'short',outfit:'tee',old:1},
 pm3:{skin:'#d9a37c',hair:'#1c1410',style:'short',top:'#e8443a',bot:'#2a2a34',shoe:'#f4f4f4',pst:'spiky',outfit:'tee',sst:'spiky'},
 pm4:{skin:'#efc19a',hair:'#3b2a22',style:'bun',top:'#e3ac45',bot:'#5a3a32',shoe:'#3a2a22',pst:'bunO',outfit:'aoba',cheek:1}};
var MNAME33={vi:{pm1:'Chị Thảo',pm2:'Chú Năm',pm3:'Anh Khoa',pm4:'Cô Lan'},en:{pm1:'Thảo',pm2:'Uncle Năm',pm3:'Khoa',pm4:'Cô Lan'}};
var MTXT33={vi:{pm1:['Chị Thảo đi vội, tay cầm ly trà sữa.','"Phố Mới giờ cái gì cũng có: bưu cục, ngân hàng, tiệm điện thoại. Khỏi chạy xa nữa em ơi."'],
  pm2:['Chú Năm đi bộ thể dục quanh công viên.','"Hồi xưa khúc này toàn ruộng rau muống đó con. Giờ lên chung cư hết trơn."'],
  pm3:['Anh Khoa chạy bộ, mồ hôi nhễ nhại.','"Đại lộ mới rộng re, chạy xe máy đã lắm. Nhớ ghé cây xăng đầu đường đổ xăng nha!"'],
  pm4:['Cô Lan xách túi đồ từ tiệm tiện lợi về.','"Cô ở chung cư Phố Mới. Hàng xóm cô đặt hàng online hoài, giao lẹ là tụi nó mê lắm."']},
 en:{pm1:['Thảo hurries past, bubble tea in hand.','"New Town has everything now: post office, bank, phone shop. No more long trips."'],
  pm2:['Uncle Năm takes his walk around the park.','"This used to be water-spinach fields, you know. Now it\'s apartments everywhere."'],
  pm3:['Khoa is out jogging, drenched in sweat.','"The new avenue is so wide, great for riding. Fill up at the petrol station by the road!"'],
  pm4:['Cô Lan carries a bag home from the mart.','"I live in the New Town apartments. My neighbours order online all the time, and they love fast delivery."']}};
var PEDS33=[{k:'pm1',spd:30,wp:[[46,8],[50,9],[55,8],[57,9],[62,8],[66,9],[72,8],[74,9],[79,8]]},
 {k:'pm2',spd:22,wp:[[47,19],[52,20],[56,20],[60,19],[48,24],[54,23],[59,24],[46,18],[58,17],[61,21]]},
 {k:'pm3',spd:46,wp:[[64,13],[64,20],[62,24],[70,22],[78,21],[50,22],[44,21],[56,12],[64,12],[79,14]]},
 {k:'pm4',spd:26,wp:[[71,20],[66,19],[77,19],[79,15],[64,16],[71,23],[75,24],[67,24],[63,20]]}].map((p,i)=>Object.assign(p,{x:0,y:0,path:[],wait:1+i*1.5,dir:0,t:0,init:false,walking:false}));
for(const k in MLOOK33){LOOKS[k]=MLOOK33[k];try{FR[k]=frames19(MLOOK33[k])}catch(e){}}
function m33OK(tx,ty){const m=MAPS.town;return m.W>=MAP33.W&&tx>=40&&ty>=2&&tx<m.W&&ty<m.H&&ty!==10&&ty!==11&&!m.solid[ty][tx]&&m.g[ty][tx]!=='w'&&!m.doors.some(d=>d.x===tx&&d.y===ty)}
function m33Route(sx,sy,gx,gy){const m=MAPS.town,W=m.W,prev=new Int16Array(W*m.H).fill(-2),s=sy*W+sx,g=gy*W+gx,q=[s];prev[s]=-1;
  for(let h=0;h<q.length;h++){const c=q[h];if(c===g)break;const x=c%W,y=(c/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=ny*W+nx;if(!m33OK(nx,ny)||prev[n]!==-2)continue;prev[n]=c;q.push(n)}}
  if(prev[g]===-2)return[];const out=[];let c=g;while(c!==s&&c>=0){out.unshift([c%W,(c/W)|0]);c=prev[c]}return out}
function m33Straight(p,path){const out=[];for(const q of path){const l=out[out.length-1],ll=out[out.length-2];if(l&&ll&&((l[0]===ll[0]&&q[0]===l[0])||(l[1]===ll[1]&&q[1]===l[1])))out[out.length-1]=q;else out.push(q)}return out}
function m33PedsUpdate(dt){if(CUR!=='town'||!S||UI||MAPS.town.W<MAP33.W)return;
  for(const p of PEDS33){const ok=p.wp.filter(([a,b])=>m33OK(a,b));if(!ok.length)continue;
    if(!p.init){const q=ok[Math.floor(Math.random()*ok.length)];placeOn(p,q[0],q[1]);p.init=true}
    if(p.wait>0){p.wait-=dt;p.walking=false;continue}
    if(!p.path.length){const q=ok[Math.floor(Math.random()*ok.length)];p.path=m33Straight(p,m33Route(Math.floor(p.x/TS),Math.floor(p.y/TS),q[0],q[1]).slice(0,40));p.wait=1.5+Math.random()*4;p.walking=false;continue}
    if(Math.hypot(PL.x-p.x,PL.y-p.y)<13){p.walking=false;p.v=0;p.blk=(p.blk||0)+dt;if(p.blk>1.5){p.blk=0;p.path=[]}continue}p.blk=0;stepTo(p,p.spd,dt)}}
function m33Chat(k){let L=null;try{if(typeof phoMoiChat==='function')L=phoMoiChat('ped'+k.slice(2))}catch(e){}return L&&L.length?L:(MTXT33[LANG]||MTXT33.vi)[k]}
function m33Item(p){return{id:'life',lab:(MNAME33[LANG]||MNAME33.vi)[p.k],map:'town',tiles:[[Math.floor(p.x/TS),Math.floor(p.y/TS)]],cx:p.x,cy:p.y-8,r:24,fn:()=>{p.wait=Math.max(p.wait,4);p.path=[];p.dir=face(p);sfx('tick');say(null,m33Chat(p.k))}}}
{const _l=lifeUpdate;lifeUpdate=function(dt){_l(dt);try{m33PedsUpdate(dt)}catch(e){}}}
{const _le=lifeEnts;lifeEnts=function(){const o=_le();if(CUR!=='town'||MAPS.town.W<MAP33.W)return o;for(const p of PEDS33)if(p.init)o.push({k:p.k,x:p.x,y:p.y,dir:p.dir,mv:p.walking,f:p.walking?[1,0,2,0][Math.floor(p.t*6.5)%4]:0});return o}}
{const _n=near;near=function(){const it=_n();if(CUR!=='town'||(it&&it.id!=='life'))return it;let best=null,bd=22;for(const p of PEDS33){if(!p.init)continue;const d=Math.hypot(p.x-PL.x,p.y-PL.y);if(d<=bd){bd=d;best=p}}return best?m33Item(best):it}}
{const _tap=tap;tap=function(sx,sy){try{if(CUR==='town'&&S&&!UI){const wx=sx*DPR/SC+camX,wy=sy*DPR/SC+camY,p=PEDS33.find(p=>p.init&&Math.abs(wx-p.x)<=9&&wy>=p.y-32&&wy<=p.y+3);if(p){if(typeof AP!=='undefined'&&AP)apEnd(true);p.wait=Math.max(p.wait,5);p.path=[];const it=m33Item(p);mark={x:it.cx,y:it.cy,t:.5};goTo(it);return}}}catch(e){}return _tap(sx,sy)}}
// a cat that lives by the apartments
try{if(typeof PETS!=='undefined'&&!PETS.some(p=>p.k==='bong'))PETS.push({k:'bong',kind:'cat',a:'#9a9aa2',b:'#f4f1ea',home:[72,23],r:4,name:'Bông',map:'town',x:0,y:0,path:[],wait:2,dir:2,t:0,mode:'idle',init:false,mt:0})}catch(e){}
