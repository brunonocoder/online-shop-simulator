// ---------- v2.0: bigger town (east district), prettier buildings, island, studio, new shop operations ----------
// eastSetup runs while art.js builds the town: self-contained (art.js helpers only)
function eastSetup(m){const S_=(a,b)=>{if(m.solid[b])m.solid[b][a]=true},fill=(a,b,c,d,t)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)m.g[y][x]=t};
  // studio + co-working (door → studio interior), night market stalls, park, pier
  for(let y=2;y<=7;y++)for(let x=33;x<=38;x++)S_(x,y);m.solid[7][35]=false;m.doors.push({x:35,y:7,to:'studio',tx:5,ty:6,dir:1});fill(35,8,35,9,'d');fill(34,8,36,8,'d');
  for(let y=4;y<=6;y++)for(let x=40;x<=44;x++)S_(x,y);fill(40,7,44,8,'d');
  fill(33,13,44,21,'g');fill(38,12,38,22,'d');fill(33,17,44,17,'d');fill(38,23,38,24,'d');[[34,14],[44,13],[35,21],[42,21],[41,14]].forEach(([a,b])=>m.g[b][a]='f');
  for(let y=15;y<=16;y++)for(let x=37;x<=39;x++)if(!(x===38&&y===16))S_(x,y);S_(38,16);
  fill(41,29,42,32,'p');
  [[33,22],[45,22],[44,23],[32,23]].forEach(([a,b])=>{if(m.g[b])S_(a,b)});
  [[36,9],[44,9],[36,12],[44,12]].forEach(([a,b])=>{m.lamps.push([a,b]);S_(a,b)});
  const tr=[[34,13,0],[43,15,'fruit'],[34,19,0],[43,19,0],[40,21,'fruit'],[33,16,0]];tr.forEach(([a,b])=>S_(a,b));m.trees.push(...tr);
  [[36,20],[40,13]].forEach(([a,b])=>{S_(a,b);S_(a+1,b)});S_(41,18);S_(42,18);
  [[35,26],[44,26],[39,27]].forEach(([a,b])=>S_(a,b));
  m.xsigns=[[35.5,5.3,11],[42.5,3.6,12],[41.5,28.4,13]];m.ferry=[41,32];
  m.paint.push(x=>{
    building(x,{x:33,y:2,w:6,roof:'#6a4f9a',wall:'plaster2',win:[1,4],door:35,awn:'#7a5aa8',sign:1});
    // night market: three stalls with lanterns
    for(let k=0;k<3;k++){const X=40*TS+k*26+2,Y=4*TS;R(x,'#00000025',X,Y+46,24,3);R(x,'#6b4428',X+1,Y+4,2,44);R(x,'#6b4428',X+21,Y+4,2,44);R(x,['#d9443a','#2f6fb5','#3f9a5a'][k],X-2,Y,28,8);for(let i=0;i<28;i+=4)R(x,'#fff4e6',X-2+i,Y+2,2,6);R(x,'#00000030',X-2,Y+8,28,2);
      R(x,'#a86d3c',X,Y+30,24,10);R(x,'#c98a52',X,Y+30,24,2);const goods=[['#f2c21c','#e8443a','#7fd6c9'],['#c9935a','#f4efe4','#8a46c2'],['#5ab86e','#ff8fb1','#ffd35c']][k];for(let i=0;i<6;i++)disc(x,X+3+i*4,Y+28,2,goods[i%3]);R(x,'#d6262d',X+10,Y+10,4,6);R(x,'#f2c21c',X+10,Y+10,4,1)}
    // park: fountain, playground, flower beds, path tiles edging
    const fx=38*TS+8,fy=16*TS+4;disc(x,fx,fy+8,22,'#00000022');disc(x,fx,fy,22,'#9a958c');disc(x,fx,fy,19,'#c9c4b8');disc(x,fx,fy,16,'#3f8fd0');disc(x,fx,fy,13,'#4a9ad8');disc(x,fx,fy,4,'#c9c4b8');R(x,'#a8d8f5',fx-8,fy-6,4,1);R(x,'#a8d8f5',fx+5,fy+4,3,1);
    const px=41*TS,py=18*TS;R(x,'#00000025',px,py+14,32,3);R(x,'#e8443a',px+2,py-12,3,26);R(x,'#e8443a',px+14,py-12,3,26);R(x,'#ffd35c',px+2,py-12,15,3);for(let i=0;i<4;i++)R(x,'#c9c4b8',px+4,py-8+i*5,9,1);for(let i=0;i<12;i++)R(x,'#2f6fb5',px+17+i,py-10+i*2,3,2);
    for(const[a,b]of[[36,20],[40,13]]){R(x,'#00000025',a*TS+1,b*TS+13,30,3);R(x,'#7a4b2e',a*TS+2,b*TS+9,3,6);R(x,'#7a4b2e',a*TS+27,b*TS+9,3,6);R(x,'#3f8f9a',a*TS,b*TS+6,32,4);R(x,'#5fb0ba',a*TS,b*TS+6,32,1);R(x,'#3f8f9a',a*TS,b*TS+1,32,3)}
    for(const[a,b]of[[35,26],[44,26],[39,27]]){const X=a*TS+8,Y=b*TS+14;disc(x,X+4,Y,7,'#00000028');for(let k=0;k<30;k++){const bend=Math.round(Math.sin(k/30*1.6)*5);R(x,k%4<2?'#8a6a42':'#a88456',X-2+bend,Y-k,5,1)}}
  });
  m.front.push(f=>{for(const[a,b]of[[35,26],[44,26],[39,27]]){const X=a*TS+8+5,Y=b*TS+14-30;for(const[dx,dy]of[[-1,-.2],[1,-.2],[-.8,.5],[.8,.5],[-.3,-1],[.4,-.9]]){for(let k=0;k<15;k++){const t=k/15;R(f,k%3?'#3f8a42':'#2f6e36',X+dx*k*1.1,Y+dy*k*.8+t*t*8,3,2)}}disc(f,X,Y+2,3,'#7a5a32')}
    for(let k=0;k<3;k++){const X=40*TS+k*26+14;for(let i=0;i<3;i++){R(f,'#3a2a1e',X-9+i*8,4*TS-3,1,4);R(f,['#e8443a','#ffd35c','#ff8fa3'][(i+k)%3],X-10+i*8,4*TS+1,3,4)}}})}
// prettier buildings: overrides art.js building() (used at bake time)
function building(x,o){const X=o.x*TS,Y=o.y*TS,Wp=o.w*TS,roofH=3*TS,wallY=Y+roofH,wallH=3*TS,H_=(a,b)=>hash(a,b,o.x*7+o.y);
  const wallC={plank:'#d9a066',brick:'#c49a7a',plaster:'#efe0c2',plaster2:'#e8ddf0'}[o.wall]||'#efe0c2';
  if(o.wall==='plank'){for(let i=0;i<Wp;i+=4){R(x,i%8?'#d9a066':'#cf955c',X+i,wallY,4,wallH);R(x,'#b07a46',X+i,wallY,1,wallH);if(H_(i,1)>.8)R(x,'#c58a52',X+i+1,wallY+Math.floor(H_(i,2)*40),2,1)}}
  else if(o.wall==='brick'){R(x,'#c49a7a',X,wallY,Wp,wallH);for(let j=0;j<wallH;j+=6){R(x,'#a97a5c',X,wallY+j,Wp,1);for(let i=(j/6%2)*6;i<Wp;i+=12){R(x,'#a97a5c',X+i,wallY+j,1,6);if(H_(i,j)>.85)R(x,'#d4ae90',X+i+2,wallY+j+2,7,3)}}}
  else{R(x,wallC,X,wallY,Wp,wallH);for(let i=0;i<Wp;i+=3)if(H_(i,3)>.7)R(x,shade(wallC,.95),X+i,wallY+Math.floor(H_(i,4)*wallH),2,2);if(o.wall==='plaster'){for(let i=0;i<Wp;i+=24)R(x,'#7a4b2e',X+i,wallY,3,wallH);R(x,'#7a4b2e',X,wallY+wallH-6,Wp,3)}}
  R(x,'#00000038',X,wallY,Wp,5);R(x,'#00000018',X,wallY+5,Wp,3);R(x,shade(wallC,.82),X,wallY,3,wallH);R(x,shade(wallC,.82),X+Wp-3,wallY,3,wallH);
  R(x,'#8f8a80',X-2,wallY+wallH-5,Wp+4,5);for(let i=0;i<Wp+4;i+=7)R(x,'#a9a49a',X-2+i,wallY+wallH-5,5,2);R(x,'#6e6a62',X-2,wallY+wallH-1,Wp+4,1);
  const curt=['#e8443a','#ffd35c','#7fd6c9','#ff8fa3','#9ec9ff'];
  for(const[wi,wx]of o.win.entries()){const px=X+wx*TS+1,py=wallY+7;R(x,'#4a2c18',px-2,py-2,18,18);R(x,'#9fd3e8',px,py,14,14);R(x,'#7fbcd6',px,py+8,14,6);R(x,'#d8f1fb',px+1,py+1,4,2);R(x,'#d8f1fb',px+1,py+1,2,5);
    const cc=curt[(o.x+wi)%curt.length];R(x,cc,px,py,4,14);R(x,cc,px+10,py,4,14);R(x,shade(cc,.8),px+3,py,1,14);R(x,shade(cc,.8),px+10,py,1,14);R(x,shade(cc,1.2),px,py,14,2);
    R(x,'#5e3a22',px+6,py,2,14);R(x,'#7a4b2e',px-3,py+14,20,3);R(x,'#9c6438',px-3,py+14,20,1);
    if(o.wall!=='brick'){R(x,'#3f7f5a',px-7,py-2,5,18);R(x,'#3f7f5a',px+16,py-2,5,18);for(let k=0;k<18;k+=3){R(x,'#2f6448',px-7,py-2+k,5,1);R(x,'#2f6448',px+16,py-2+k,5,1)}}
    R(x,'#6b4428',px-2,py+17,18,4);for(let k=0;k<5;k++){R(x,'#4f9a4a',px-1+k*3,py+15,3,3);R(x,['#ff8fb1','#ffd35c','#ffffff','#ff6b6b'][(k+wi)%4],px+k*3,py+14,2,2)}}
  const dx=X+(o.door-o.x)*TS,dy=wallY+wallH-28;R(x,'#3a2212',dx-1,dy-3,18,31);R(x,'#8a5530',dx+1,dy-1,14,28);R(x,'#9c6438',dx+2,dy,5,26);R(x,'#9c6438',dx+9,dy,5,26);R(x,'#7a4b2e',dx+7,dy-1,2,28);
  R(x,'#6b3c20',dx+3,dy+3,3,8);R(x,'#6b3c20',dx+10,dy+3,3,8);R(x,'#6b3c20',dx+3,dy+15,3,9);R(x,'#6b3c20',dx+10,dy+15,3,9);R(x,'#ffd35c',dx+12,dy+14,2,2);R(x,'#cfe8f5',dx+3,dy+2,10,4);R(x,'#00000033',dx+1,dy-1,14,2);
  R(x,'#a9a49a',dx-3,dy+27,22,3);R(x,'#c9c4b8',dx-3,dy+27,22,1);R(x,'#b8342c',dx+1,dy+24,14,3);
  R(x,'#2f2f38',dx+18,dy+4,2,6);R(x,'#ffe08a',dx+17,dy+6,4,4);R(x,'#fff3c4',dx+18,dy+7,1,1);
  if(o.sign){R(x,'#2a2433',dx-14,dy-14,44,9);R(x,'#ffd35c',dx-13,dy-13,42,1);R(x,'#ffd35c',dx-13,dy-6,42,1)}
  if(o.awn){const ay=wallY+1;for(let i=0;i<Wp;i+=8){R(x,o.awn,X+i,ay,4,10);R(x,'#fff4e6',X+i+4,ay,4,10)}for(let i=0;i<Wp;i+=4){R(x,i%8<4?o.awn:'#fff4e6',X+i,ay+10,4,1);R(x,i%8<4?o.awn:'#fff4e6',X+i+1,ay+11,2,1)}R(x,'#00000033',X,ay+12,Wp,3);R(x,shade(o.awn,1.25),X,ay,Wp,1)}
  const rc=o.roof,rD=shade(rc,.7),rL=shade(rc,1.22),rM=shade(rc,.86);R(x,rD,X-5,Y+5,Wp+10,roofH-3);
  for(let j=0;j<roofH-6;j+=5){const row=j/5|0;for(let i=-5+(row%2)*4;i<Wp+5;i+=8){const t=hash(i,j,o.x);R(x,t<.15?rM:t>.88?rL:rc,X+i,Y+8+j,7,4);R(x,rD,X+i,Y+11+j,7,1);R(x,rL,X+i,Y+8+j,1,3)}}
  R(x,rL,X-5,Y+4,Wp+10,3);R(x,shade(rc,1.4),X-5,Y+4,Wp+10,1);for(let i=-5;i<Wp+5;i+=6)R(x,rD,X+i,Y+5,1,2);R(x,rD,X-5,Y+roofH-1,Wp+10,3);R(x,'#00000055',X-5,Y+roofH+2,Wp+10,2);R(x,'#00000025',X-5,Y+roofH+4,Wp+10,2);
  if(o.chim){const cx_=X+o.chim*TS;R(x,'#8a6a5a',cx_,Y-4,10,14);for(let k=0;k<14;k+=4)R(x,'#7a5a4a',cx_,Y-4+k,10,1);R(x,'#5f4638',cx_-1,Y-6,12,3);R(x,'#2a1c14',cx_+2,Y-6,6,1)}
  if(o.flowers){R(x,'#4f9a4a',X+2,wallY+wallH-9,8,4);R(x,'#4f9a4a',X+Wp-10,wallY+wallH-9,8,4);R(x,'#ff8fb1',X+3,wallY+wallH-10,2,2);R(x,'#ffd35c',X+7,wallY+wallH-10,2,2);R(x,'#ff8fb1',X+Wp-8,wallY+wallH-10,2,2)}}
// studio interior and the island map (built at v2.0 load; art.js helpers)
function buildStudio(){const m=interior(10,8,5);m.doors.push({x:5,y:7,to:'town',tx:35,ty:8,dir:0});
  m.paint.push(x=>{frame(x,2,0);clock(x,7,0);rug2(x,3,3,4,3);R(x,'#d8d2c4',4*TS-4,1*TS+4,2*TS+8,4);R(x,'#f4efe4',4*TS-2,1*TS+8,2*TS+4,2.5*TS);R(x,'#e8e2d0',4*TS-2,3*TS+10,2*TS+4,6);R(x,'#c9c4b8',4*TS-4,1*TS+2,2*TS+8,3);
    R(x,'#a86d3c',4*TS+2,3*TS+4,2*TS-4,8);R(x,'#c98a52',4*TS+2,3*TS+4,2*TS-4,2);ringLight(x,2,2);ringLight(x,7,2);plant(x,1,6,1);plant(x,8,6);
    for(let i=0;i<3;i++){R(x,'#2a2433',1*TS+i*6,5*TS,4,10);R(x,'#5a4a7a',1*TS+i*6,5*TS,4,2)}R(x,'#7a5aa8',6*TS,5*TS+4,3*TS,8);R(x,'#9a7ac8',6*TS,5*TS+4,3*TS,2)});
  [[4,3],[5,3],[2,2],[7,2],[1,6],[8,6],[6,5],[7,5],[8,5]].forEach(([a,b])=>m.solid[b][a]=true);return m}
function buildIsland(){const W=32,H=24,m=mkMap(W,H,'w');m.outdoor=true;m.island=true;const cx_=W/2,cy_=H/2-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot((x-cx_)/12.5,(y-cy_)/8.6)+(hash(x,y,9)-.5)*.08;m.g[y][x]=d<.78?'g':d<1?'s':'w';if(m.g[y][x]==='w')m.solid[y][x]=true}
  for(let y=16;y<=22;y++){m.g[y][15]='p';m.g[y][16]='p';m.solid[y][15]=m.solid[y][16]=false}
  for(let y=6;y<=15;y++)m.g[y][16]='d';for(let x=7;x<=25;x++)m.g[11][x]='d';[[9,8],[23,8],[11,14],[21,14],[13,6]].forEach(([a,b])=>m.g[b][a]='f');
  const S_=(a,b)=>{m.solid[b][a]=true};for(let y=3;y<=7;y++)for(let x=6;x<=11;x++)S_(x,y);m.solid[7][8]=false;for(let y=3;y<=7;y++)for(let x=22;x<=24;x++)S_(x,y);
  m.trees=[[4,10,'fruit'],[5,14,0],[27,10,0],[26,14,'fruit'],[13,15,0],[20,6,0]];m.trees.forEach(([a,b])=>S_(a,b));
  m.palms=[[3,12],[28,12],[8,16],[24,16],[12,4],[19,17]];m.palms.forEach(([a,b])=>S_(a,b));
  m.lamps=[[14,12],[18,12]];m.lamps.forEach(([a,b])=>S_(a,b));S_(19,9);S_(20,9);S_(13,9);[[4,8],[27,13],[29,9],[3,15]].forEach(([a,b])=>S_(a,b));
  m.signs=[[8.5,2.6,9],[23.5,1.5,10],[16.5,15.6,8]];m.spots={coop:[8,8],light:[23,8],ferry:[16,22]};
  m.shells=[[5,7],[27,7],[7,17],[25,17],[3,11]];
  m.paint.push(x=>{building(x,{x:6,y:2,w:6,roof:'#c9952a',wall:'plank',win:[1,4],door:8,awn:'#3f9a5a',flowers:1});
    const lx=23*TS+8,ly=8*TS;R(x,'#00000025',lx-14,ly+12,30,4);R(x,'#f4efe4',lx-9,ly-70,18,82);for(let k=0;k<82;k+=16)R(x,'#d9443a',lx-9,ly-70+k,18,8);R(x,'#c9c4b8',lx+6,ly-70,3,82);R(x,'#2a2433',lx-12,ly-80,24,10);R(x,'#ffe08a',lx-8,ly-78,16,6);R(x,'#d9443a',lx-10,ly-90,20,10);R(x,'#b8342c',lx-6,ly-96,12,6);R(x,'#7a4b2e',lx-4,ly+2,8,10);
    for(const[a,b]of m.palms){const X=a*TS+8,Y=b*TS+14;disc(x,X+4,Y,7,'#00000028');for(let k=0;k<30;k++){const bend=Math.round(Math.sin(k/30*1.6)*5);R(x,k%4<2?'#8a6a42':'#a88456',X-2+bend,Y-k,5,1)}}
    for(let i=0;i<60;i++){const px=Math.floor(hash(i,3,4)*W*TS),py=Math.floor(hash(i,5,6)*H*TS),tx=Math.floor(px/TS),ty=Math.floor(py/TS);if(m.g[ty]&&m.g[ty][tx]==='s'&&hash(i,7,8)<.6)R(x,hash(i,9,1)<.5?'#f6e0e8':'#d2b47c',px,py,2,2)}
    for(const[a,b]of[[19,9],[20,9]]){R(x,'#6b4428',a*TS+2,b*TS-8,2,22);R(x,'#6b4428',a*TS+13,b*TS-8,2,22)}R(x,'#8a6a42',19*TS+2,9*TS-7,29,2);for(let i=0;i<6;i++){R(x,'#c9c4b8',19*TS+5+i*4,9*TS-5,3,7);R(x,'#9aa7b8',19*TS+5+i*4,9*TS-1,3,2)}
    disc(x,13*TS+8,9*TS+10,6,'#00000025');for(let i=0;i<6;i++){const a=i/6*6.28;disc(x,13*TS+8+Math.cos(a)*6,9*TS+8+Math.sin(a)*4,2,'#8a867c')}R(x,'#5e3a22',13*TS+4,9*TS+6,8,2);R(x,'#e8581f',13*TS+6,9*TS+3,4,3);R(x,'#ffd35c',13*TS+7,9*TS+2,2,2);
    for(let i=0;i<5;i++){disc(x,25*TS+4+i*5,12*TS+12-(i%2)*3,3,'#5a8a3a');disc(x,25*TS+3+i*5,12*TS+11-(i%2)*3,1,'#8fbf5a')}
    for(const[a,b,r]of[[4,8,5],[27,13,4],[10,4,3],[29,9,3],[3,15,4]]){disc(x,a*TS+8,b*TS+10,r+1,'#00000020');disc(x,a*TS+8,b*TS+8,r,'#8a867c');disc(x,a*TS+7,b*TS+7,r-2,'#a9a49a')}
    for(let i=0;i<40;i++){const px=Math.floor(hash(i,11,4)*W*TS),py=Math.floor(hash(i,13,6)*H*TS),tx=Math.floor(px/TS),ty=Math.floor(py/TS);if(m.g[ty]&&m.g[ty][tx]==='g'&&!m.solid[ty][tx]){const c=['#fff6c2','#ffd1e1','#c9e4ff','#ffffff'][i%4];R(x,c,px,py,1,1);R(x,c,px+2,py,1,1);R(x,c,px+1,py-1,1,1);R(x,c,px+1,py+1,1,1);R(x,'#ffd35c',px+1,py,1,1)}}
    for(const[a,b]of[[10,19],[22,20]]){const X=a*TS+8,Y=b*TS+8;disc(x,X,Y,11,'#5e3a22');disc(x,X,Y,9,'#8a5a36');disc(x,X,Y,7,'#a8743f');for(let k=-6;k<=6;k+=3)R(x,'#7a4b2e',X+k,Y-6,1,12)}
  });
  m.front.push(f=>{for(const[a,b]of m.palms){const X=a*TS+8+5,Y=b*TS+14-30;for(const[dx,dy]of[[-1,-.2],[1,-.2],[-.8,.5],[.8,.5],[-.3,-1],[.4,-.9],[0,.9]]){for(let k=0;k<16;k++){const t=k/16;R(f,k%3?'#3f8a42':'#2f6e36',X+dx*k*1.1,Y+dy*k*.8+t*t*8,3,2)}}disc(f,X,Y+2,3,'#7a5a32')}});
  return m}
MAPS.studio=buildStudio();bake(MAPS.studio);MAPS.island=buildIsland();bake(MAPS.island);
TX.vi.places.push('ĐẢO DỪA','HTX DỪA BIỂN','HẢI ĐĂNG','STUDIO','CHỢ ĐÊM','BẾN PHÀ');TX.en.places.push('COCONUT ISLE','COCONUT CO-OP','LIGHTHOUSE','STUDIO','NIGHT MARKET','FERRY');
// ---------- island products (unique local goods: high margin, small supply) ----------
Object.assign(PROD,{cocooil:{cat:'beauty',cost:62000,ref:159000,rr:.025,base:110,season:[1,1,1,1,1,1,1,1,1,1.1,1.2,1.2],tags:['gift'],moq:50},
 strawhat:{cat:'fashion',cost:70000,ref:189000,rr:.03,base:100,season:[1.3,1.3,1.1,.9,.8,.8,.8,.8,.9,1,1.1,1.3],tags:['heat'],moq:50},
 fishtreat:{cat:'pet',cost:36000,ref:89000,rr:.02,base:140,season:[1,1,1,1,1,1,1,1,1,1,1.1,1.1],tags:[],moq:50},
 coconutbowl:{cat:'life',cost:42000,ref:119000,rr:.03,base:100,season:[1,1,1,1,1,1,1,1,1,1.1,1.3,1.3],tags:['gift'],moq:50}});
const ISLP={beauty:'cocooil',fashion:'strawhat',pet:'fishtreat',life:'coconutbowl'};
Object.assign(ST.vi.pn,{cocooil:'Dầu dừa ép lạnh (Đảo Dừa)',strawhat:'Nón cói đan tay (Đảo Dừa)',fishtreat:'Cá khô cho mèo (Đảo Dừa)',coconutbowl:'Chén gáo dừa (Đảo Dừa)'});
Object.assign(ST.en.pn,{cocooil:'Cold-pressed coconut oil (Coconut Isle)',strawhat:'Hand-woven straw hat (Coconut Isle)',fishtreat:'Dried fish cat treats (Coconut Isle)',coconutbowl:'Coconut shell bowl (Coconut Isle)'});
{const _pi=prodIcon;prodIcon=function(k){if(PICON[k])return PICON[k];if(!ISLP_KEYS.includes(k))return _pi(k);const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),P=(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(a,b,w||1,h||1)};
  if(k==='cocooil'){P('#f6efd8',10,9,12,20);P('#ffffff',11,10,3,18);P('#d8cfb4',19,9,3,20);P('#6b4428',12,4,8,5);P('#8a5a36',13,4,3,2);P('#5e3a22',11,15,10,8);disc(x,16,19,3,'#f4efe4');P('#3f8a42',13,13,6,2)}
  else if(k==='strawhat'){disc(x,16,20,13,'#c9a06a');disc(x,16,20,11,'#e0bd82');disc(x,16,15,7,'#d8b272');disc(x,16,14,5,'#e8cc96');P('#d9443a',9,17,14,2);for(let i=4;i<28;i+=3)P('#b8915a',i,20,1,1)}
  else if(k==='fishtreat'){P('#e8a54b',6,6,20,24);P('#f0bd6a',7,7,3,22);P('#c48a3a',23,6,3,24);P('#f4efe4',9,12,14,12);disc(x,15,18,4,'#8fa8c0');P('#8fa8c0',19,16,4,4);P('#2a2a2a',13,17,1,1)}
  else{disc(x,16,18,12,'#6b4428');disc(x,16,16,11,'#8a5a36');disc(x,16,15,9,'#f4efe4');disc(x,16,14,8,'#e8e2d0');P('#5e3a22',4,18,24,2);for(let i=6;i<26;i+=4)P('#a8743f',i,22,2,1)}
  outlineC(x,32,32,.4);return PICON[k]=c.toDataURL()}}
const ISLP_KEYS=Object.values(ISLP);
// ---------- text ----------
const V20T={vi:{
 ferryQ:['⛴ Phà ra Đảo Dừa. Khứ hồi ₫20k, đi mất 1 ô thời gian.','Trên đảo có HTX đồ thủ công, ngọn hải đăng chụp hình sản phẩm rất ăn ảnh, và nhiều vỏ ốc đẹp dọc bãi cát.'],ferryGo:'Lên phà (₫20k · 1 ô)',ferryBack:'⛴ Về đất liền',ferryArr:'Tới Đảo Dừa! Gió biển mát rượi.',ferryHome:'Đã về bến phà.',ferryLab:'⛴ Bến phà',
 bien1:n=>[`Chào con! Cô là Hai Biển, ở HTX Dừa Biển.`,'Cả xóm đảo làm hàng bằng tay: ép dầu, đan nón, phơi cá, làm bát gáo dừa.','Hàng tụi cô không có trên mấy shop lớn. Mỗi tháng làm được ít thôi, nên bán được giá.'],
 coopT:(p,c,r,left)=>`🥥 Hàng của HTX: <b>${p}</b><br><small>Giá vốn ${c} · giá bán gợi ý ${r} · tháng này còn ${left} sản phẩm</small>`,coopAdd:f=>`Nhận bán hàng HTX (phí lên sàn ${f})`,coopBuy:(q,c)=>`Lấy ${q} sản phẩm · ${c}`,coopLeft:'Tháng này HTX hết hàng rồi. Tháng sau quay lại nha con.',coopDone:p=>`Đã nhận bán ${p}. Tháng sau lên sàn. Nhớ chụp ảnh đẹp ở hải đăng!`,coopFull:'Shop hết chỗ đăng sản phẩm mới. Mở rộng shop trước nha.',coopNote:'Hàng độc quyền: đối thủ không bán, khách ít so giá, nhưng mỗi tháng HTX chỉ làm 150 sản phẩm.',bienLab:'Cô Hai Biển',
 shell:(n)=>`🐚 Nhặt được vỏ ốc đẹp! (${n}/5)`,shellAll:'🐚 Đủ 5 vỏ ốc! Cô Hai Biển kết tặng bạn dây chuông ốc treo góc quay hàng: khách xem clip khen rần rần!',shellLab:'🐚 Vỏ ốc',
 lightLab:'📸 Chụp ảnh ở hải đăng',studioLab:'📸 Thuê studio chụp ảnh',homeShoot:'📸 Chụp ảnh sản phẩm tại nhà',pickP:'Chọn sản phẩm để chụp',
 trendLab:'📈 Xem xu hướng chợ đêm',trendT:'📈 Xu hướng tháng sau (khảo sát chợ đêm)',trendRow:(p,d)=>`${p}: ${d>=0?'↑':'↓'} ${Math.abs(d)}% so với tháng này`,trendHot:p=>`Món đang lên: <b>${p}</b>. Chuẩn bị hàng và quảng cáo trước khi đối thủ kịp nhập.`,trendNote:'Dựa trên mùa vụ và lịch sale. Tham khảo thôi, không chắc 100%.',trendDone:'Hôm nay bạn đã khảo sát rồi.',
 // mini-games
 phT:'📸 Chụp ảnh sản phẩm',phH:'Chọn phông nền, căn sản phẩm vào giữa tâm ngắm rồi bấm Chụp lúc thanh lấy nét chạm vùng xanh (3 tấm).',phBg:['Gỗ ấm','Trắng tối giản','Thiên nhiên'],phSnap:'📸 Chụp',phRes:(s,l)=>`Độ bắt mắt: ${s}/100 (${l}). Hình sản phẩm chỉn chu giúp khách dễ chốt đơn hơn.`,phLoc:{home:'tại nhà',studio:'studio',island:'hải đăng'},phPick:'Chọn phông nền:',
 seoT:'✍️ Viết tiêu đề sản phẩm',seoH:'Chạm từ khóa để thêm vào tiêu đề (tối đa 60 ký tự). Từ khóa đúng và được tìm nhiều giúp khách thấy shop. Tránh từ spam và mượn tên hãng.',seoLen:n=>`${n}/60 ký tự`,seoOk:'Đăng tiêu đề',seoVol:'lượt tìm',seoRes:(s,w)=>`Điểm tiêu đề ${s}/100.${w?' '+w:''}`,seoSpam:'Từ spam làm sàn hạ hiển thị.',seoBrand:'Mượn tên hãng có thể bị gỡ sản phẩm.',seoFirst:'Nên để tên sản phẩm ở đầu.',seoClear:'Xóa',
 kw:{beauty:['chính hãng','dưỡng ẩm','da nhạy cảm','kiềm dầu','mini size','date xa'],fashion:['form rộng','unisex','cotton','chống nắng','nhiều size','có sẵn'],pet:['cho mèo','khử mùi','an toàn','gói lớn','giá sỉ','chính hãng'],life:['tiện lợi','nhỏ gọn','sạc USB','giữ nhiệt','cao cấp','quà tặng']},spam:['rẻ nhất VN','HOT 2027 !!!'],brand:'chuẩn auth như hãng',
 lvT:'🎥 Livestream bán hàng',lvH:'Bình luận chạy liên tục. Chọn đúng cách xử lý: trả lời câu hỏi, ghim sản phẩm khi khách hỏi giá, tung mã khi khách chê đắt, chặn bình luận spam.',lvA:['💬 Trả lời','📌 Ghim SP','🎟 Tung mã','🚫 Chặn'],lvView:n=>`👀 ${n} người xem`,lvRes:(s,v)=>`Điểm phiên live: ${s}/100 · cao nhất ${v} mắt xem. Đơn tự nhiên tháng này tăng thêm!`,
 lvC:[[0,'Da dầu dùng được không shop?'],[0,'Ship mấy ngày vậy?'],[0,'Có hàng sẵn không?'],[0,'Hạn dùng tới khi nào?'],[1,'Giá bao nhiêu vậy?'],[1,'Link sản phẩm đâu ạ?'],[1,'Cho xin link với'],[2,'Có mã giảm giá không?'],[2,'Đắt quá shop ơi'],[2,'Mua 2 có bớt không?'],[3,'Kiếm tiền online 5tr/ngày, ib mình!!!'],[3,'xem live bên kia rẻ hơn kìa 🤡'],[3,'Follow chéo không?']],
 qcT:'🔍 Kiểm hàng nhập',qcH:'Hàng chạy trên băng chuyền. Chạm vào sản phẩm lỗi (móp, rò rỉ, sai màu, rách nhãn) trước khi trôi qua. Chạm nhầm hàng tốt bị trừ điểm.',qcRes:(c,d,f)=>`Loại được ${c}/${d} món lỗi · bấm nhầm ${f} món. Nhờ lọc kỹ nên tháng này giảm hẳn đơn hoàn.`,qcLab:'🔍 Kiểm hàng nhập (1 ô)',qcNone:'Chưa có hàng để kiểm.',qcDone:'Hôm nay bạn đã kiểm hàng rồi.',
 seoLap:'✍️ Viết tiêu đề SEO (mini-game) · 1 ô',liveLap:'🎥 Livestream (mini-game) · 2 ô',
 // ops board
 opsT:'📋 Việc hôm nay',ops:{buy:'Nhập hàng',seo:'Viết tiêu đề SEO',media:'Quay video / chụp ảnh',qc:'Kiểm hàng',pack:'Đóng gói',ship:'Gửi hàng cho anh Tùng',sleep:'Ngủ chốt tháng'},opsHint:'Chạm một việc để đi tới đó.',
 wardLab:'🪞 Tủ đồ',wardT:'🪞 Tủ đồ',wardOk:'Xong',
 studioFee:'Thuê studio ₫200k · 1 ô'},
en:{
 ferryQ:['⛴ Ferry to Coconut Isle. ₫20k return, the trip takes 1 time slot.','The island has a craft co-op, a lighthouse for product photos, and pretty shells on the beach.'],ferryGo:'Board the ferry (₫20k · 1 slot)',ferryBack:'⛴ Back to the mainland',ferryArr:'Welcome to Coconut Isle! Cool sea breeze.',ferryHome:'Back at the ferry pier.',ferryLab:'⛴ Ferry pier',
 bien1:n=>['Hello dear! I\'m Hai Bien from the Coconut Co-op.','The whole island makes things by hand: pressed oil, woven hats, dried fish, coconut bowls.','You won\'t find our goods in the big shops. We make only a little each month, so it sells at a good price.'],
 coopT:(p,c,r,left)=>`🥥 Co-op goods: <b>${p}</b><br><small>Cost ${c} · suggested price ${r} · ${left} left this month</small>`,coopAdd:f=>`Start selling the co-op's goods (listing fee ${f})`,coopBuy:(q,c)=>`Take ${q} units · ${c}`,coopLeft:'The co-op is sold out this month. Come back next month, dear.',coopDone:p=>`You now sell ${p}. It goes live next month. Take nice photos at the lighthouse!`,coopFull:'Your shop has no free product slot. Grow the shop first.',coopNote:'Exclusive goods: rivals don\'t sell them and buyers compare prices less, but the co-op makes only 150 a month.',bienLab:'Hai Bien',
 shell:n=>`🐚 You found a pretty shell! (${n}/5)`,shellAll:'🐚 All 5 shells! Hai Bien makes you a bracelet: buyers who visit love it.',shellLab:'🐚 Shell',
 lightLab:'📸 Photo shoot at the lighthouse',studioLab:'📸 Rent the photo studio',homeShoot:'📸 Product photos at home',pickP:'Choose a product to shoot',
 trendLab:'📈 Check night-market trends',trendT:'📈 Next month\'s trends (night-market survey)',trendRow:(p,d)=>`${p}: ${d>=0?'↑':'↓'} ${Math.abs(d)}% vs this month`,trendHot:p=>`Rising: <b>${p}</b>. Stock up and advertise before rivals do.`,trendNote:'Based on seasons and the sale calendar. A guide, not a promise.',trendDone:'You already did a survey today.',
 phT:'📸 Product photo shoot',phH:'Pick a backdrop, then press Snap when the crosshair is on the product and the focus bar is in the green. 3 shots.',phBg:['Warm wood','Clean white','Nature'],phSnap:'📸 Snap',phRes:(s,l)=>`Photo quality ${s}/100 (${l}). Good photos make more buyers tap Buy.`,phLoc:{home:'at home',studio:'studio',island:'lighthouse'},phPick:'Choose a backdrop:',
 seoT:'✍️ Write the product title',seoH:'Tap keywords to add them to the title (max 60 characters). Relevant, often-searched words help buyers find you. Avoid spam words and borrowed brand names.',seoLen:n=>`${n}/60 characters`,seoOk:'Publish title',seoVol:'searches',seoRes:(s,w)=>`Title score ${s}/100.${w?' '+w:''}`,seoSpam:'Spam words make the platform show you less.',seoBrand:'Borrowing a brand name can get the listing removed.',seoFirst:'Put the product name first.',seoClear:'Clear',
 kw:{beauty:['authentic','moisturising','sensitive skin','oil control','mini size','long expiry'],fashion:['oversized','unisex','cotton','sun protection','all sizes','in stock'],pet:['for cats','odour control','pet-safe','big pack','bulk price','authentic'],life:['handy','compact','USB charging','keeps warm','premium','gift']},spam:['cheapest in VN','HOT 2027 !!!'],brand:'same as big brand',
 lvT:'🎥 Live selling',lvH:'Comments keep coming. Pick the right move: answer questions, pin the product when asked for the price, drop a voucher when buyers say it\'s too expensive, block spam.',lvA:['💬 Answer','📌 Pin item','🎟 Voucher','🚫 Block'],lvView:n=>`👀 ${n} watching`,lvRes:(s,v)=>`Livestream ${s}/100 · peak ${v} viewers. Orders this month go up thanks to the live.`,
 lvC:[[0,'Is it OK for oily skin?'],[0,'How many days to ship?'],[0,'Is it in stock?'],[0,'When does it expire?'],[1,'How much is it?'],[1,'Where\'s the link?'],[1,'Link please'],[2,'Any discount code?'],[2,'Too expensive!'],[2,'Discount if I buy 2?'],[3,'Earn 5M a day online, DM me!!!'],[3,'the other live is cheaper lol 🤡'],[3,'follow for follow?']],
 qcT:'🔍 Check incoming stock',qcH:'Items ride the conveyor. Tap the faulty ones (dented, leaking, wrong colour, torn label) before they pass. Tapping a good item costs points.',qcRes:(c,d,f)=>`Caught ${c}/${d} faulty items · ${f} false alarms. Fewer returns this month.`,qcLab:'🔍 Check incoming stock (1 slot)',qcNone:'No stock to check yet.',qcDone:'You already checked stock today.',
 seoLap:'✍️ Write an SEO title (mini-game) · 1 slot',liveLap:'🎥 Livestream (mini-game) · 2 slots',
 opsT:'📋 Today',ops:{buy:'Buy stock',seo:'Write an SEO title',media:'Film a video / take photos',qc:'Check stock',pack:'Pack orders',ship:'Hand parcels to Tùng',sleep:'Sleep to close the month'},opsHint:'Tap a task to walk there.',
 wardLab:'🪞 Wardrobe',wardT:'🪞 Wardrobe',wardOk:'Done',studioFee:'Rent the studio ₫200k · 1 slot'}};
const V=()=>V20T[LANG];
TX.vi.names.bien='Cô Hai Biển';TX.en.names.bien='Hai Bien';TX.vi.lab.bien='Cô Hai Biển';TX.en.lab.bien='Hai Bien';
LOOKS.bien={skin:'#c98c62',hair:'#3a2a22',style:'bun',top:'#3f8f9a',bot:'#3a2c38',shoe:'#2a2522',pst:'bunO',outfit:'aoba',old:1,nonla:1,cheek:1};FR.bien=frames19(LOOKS.bien);PORT.bien=drawPortrait(LOOKS.bien);PORTX.bien={n:PORT.bien,h:drawPortrait(LOOKS.bien,'h'),s:drawPortrait(LOOKS.bien,'s'),a:drawPortrait(LOOKS.bien,'a')};
NPCS.bien={map:'island',tx:8,ty:9,dir:0};NPCS.bien.x=8*TS+8;NPCS.bien.y=9*TS+14;
ACH.push('shells','island');ST.vi.achT.shells=['Nhà sưu tầm','Nhặt đủ 5 vỏ ốc trên Đảo Dừa'];ST.en.achT.shells=['Collector','Find all 5 shells on Coconut Isle'];ST.vi.achT.island=['Hàng độc quyền','Bán hàng của HTX Dừa Biển'];ST.en.achT.island=['Exclusive goods','Sell the Coconut Co-op\'s goods'];
// ---------- ferry, island, studio, trends ----------
function ferryGo(){const v=V();say(null,v.ferryQ,[{t:v.ferryGo,dis:S.slots<1||G.cash<2e4,fn:()=>{if(!use(1))return;G.cash-=2e4;sfx('engine');FADE=1;S.d.ferry=1;if(PL.ride){PL.ride=false;S.bikeP={x:40*TS+8,y:30*TS+13};S.bikePier=1}S.onIsl=G.month;setMap('island',16,20,1);if(S.bikePier)S.bikeP={x:40*TS+8,y:30*TS+13};toast(v.ferryArr);hud();save();track('island',{m:G.month})}},{t:T.close,fn:()=>{}}])}
function ferryBack(){FADE=1;sfx('engine');S.onIsl=0;setMap('town',41,30,1);if(S.bikePier){S.bikeP={x:40*TS+8,y:30*TS+13};S.bikePier=0}toast(V().ferryHome);hud()}
function talkBien(){const v=V();if(!S.flags.bien1){S.flags.bien1=1;S.hearts.bien=S.hearts.bien||0;heart('bien');return say('bien',v.bien1(S.name),null,coopMenu)}coopMenu()}
function coopMenu(){const v=V(),k=ISLP[catOf()],P=PROD[k],has=G.prods.findIndex(p=>p.key===k),used=S.coopM===G.month?S.coopQ||0:0,left=150-used;
  const opts=[];if(has<0){const full=G.prods.length>=TIER[tierOf()].slots,f=newProdFee(G);opts.push({t:v.coopAdd(money(f)),dis:full||G.cash-estBuy()<f,fn:()=>{if(addProduct(G,k)){syncD();sfx('cash');ach('island');say('bien',[v.coopDone(pn(k))]);hud();save()}else toast(v.coopFull)}})}
  else if(left<=0)return say('bien',[v.coopLeft]);
  else[50,100,150].filter(q=>q<=left).forEach(q=>{const c=q*unitCost(G,G.prods[has],'local',q);opts.push({t:v.coopBuy(q,money(c)),dis:G.cash-estBuy()<c||S.slots<1,fn:()=>{if(G.cash-estBuy()<c)return toast(T.noCash);if(!use(1))return;const d=D.prods[has];d.delta=Math.max(0,d.delta)+q;d.ch='local';S.coopM=G.month;S.coopQ=used+q;sfx('cash');toast(T.bought(q,pn(k)));hud();save()}})});
  say('bien',[v.coopT(pn(k),money(unitCost(G,{key:k},'local',100)),money(P.ref),left)+`<br><small>${v.coopNote}</small>`],[...opts,{t:T.close,fn:()=>{}}])}
function pickShell(k){S.shells=S.shells||{};if(S.shells[k])return;S.shells[k]=1;const n=Object.keys(S.shells).length;sfx('ting');if(n>=5){ach('shells');G.rating=Math.min(100,G.rating+2);say('bien',[V().shellAll]);}else toast(V().shell(n));hud();save()}
function trendBoard(){const v=V();if(S.d.trend)return toast(v.trendDone);if(!use(1))return;S.d.trend=1;const nm=moy(G.month+1),cm=moy(G.month),f=k=>{const P=PROD[k];return SEASON[nm-1]*P.season[nm-1]*(CAMP[nm]?CAMP[nm][1]*.6+.4:1)},g=k=>{const P=PROD[k];return SEASON[cm-1]*P.season[cm-1]*(CAMP[cm]?CAMP[cm][1]*.6+.4:1)};
  const keys=[...new Set([...G.prods.map(p=>p.key),...CATP[catOf()]])].slice(0,6),rows=keys.map(k=>[k,Math.round((f(k)/g(k)-1)*100)]).sort((a,b)=>b[1]-a[1]);
  sfx('tick');say(null,[`<b>${v.trendT}</b><br>${rows.map(([k,d])=>v.trendRow(pn(k),d)).join('<br>')}<br><br>${v.trendHot(pn(rows[0][0]))}<br><small>${v.trendNote}</small>`])}
function studioShoot(){const v=V();say(null,[v.studioLab],[{t:v.studioFee,dis:S.slots<1||G.cash-estBuy()<2e5,fn:()=>{if(G.cash-estBuy()<2e5)return toast(T.noCash);photoStart('studio',()=>{G.cash-=2e5;hud()})}},{t:T.close,fn:()=>{}}])}
function photoStart(loc,pay){const v=V(),live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=G.month+1);const go=i=>{if(!use(1))return;pay&&pay();photoGame(i,loc,()=>{hud();save()})};if(live.length===1)return go(live[0][1]);say(null,[v.pickP],[...live.map(([p,i])=>({t:pn(p.key)+` · ★${((p.photo||0)/2*5).toFixed(1)}`,fn:()=>go(i)})),{t:T.close,fn:()=>{}}])}
// ---------- mini-game: photo shoot ----------
function photoGame(i,loc,done){const v=V(),p=G.prods[i],img=new Image();img.src=prodIcon(p.key);track('mini',{g:'photo',loc});const o=mgShell(v.phT,v.phH,(cvm,x,o)=>{
  const bgs=[['#c98a52','#a86d3c'],['#f4f1ea','#e2ddd2'],['#7cc35e','#3f8fd0']];let bg=-1,shots=[],t0=performance.now(),run=true,flash=0;
  const ctl=$('mgctl');ctl.innerHTML=`<p class="small">${v.phPick}</p><div class="lk-ch">${v.phBg.map((b,k)=>`<button class="sopt" data-bg="${k}">${b}</button>`).join('')}</div>`;
  ctl.querySelectorAll('[data-bg]').forEach(b=>b.onclick=()=>{bg=+b.dataset.bg;sfx('tick');ctl.innerHTML=`<button class="go" id="snap" style="width:100%;font-size:18px">${v.phSnap}</button>`;$('snap').onclick=snap;t0=performance.now()});
  const pos=t=>({x:80+Math.sin(t*1.3)*34+Math.sin(t*2.9)*10,y:92+Math.cos(t*1.1)*26}),focus=t=>(Math.sin(t*2.2)+1)/2;
  function snap(){if(bg<0||!run)return;const t=(performance.now()-t0)/1000,q=pos(t),d=Math.hypot(q.x-80,q.y-92),aim=Math.max(0,1-d/40),fz=focus(t),fs=fz>.72?1:fz>.5?.6:.25;shots.push(aim*.55+fs*.45);flash=1;sfx('click');if(shots.length>=3){run=false;setTimeout(fin,500)}}
  function fin(){ctl.innerHTML='';const best=[...shots].sort((a,b)=>b-a).slice(0,2),q=(best[0]+best[1])/2,catBest={beauty:1,fashion:2,pet:2,life:0}[catOf()],mult={home:.75,studio:.95,island:1}[loc]*(bg===catBest?1.08:1)*(loc==='island'&&bg===2?1.06:1),sc=Math.max(0,Math.min(1,q*mult));
    p.photo=Math.max(p.photo||0,Math.round(sc*2*100)/100);S.d.video=(S.d.video||0);S.d.photo=(S.d.photo||0)+1;sfx(sc>=.7?'win':'good');
    mgEnd(o,`<p><b>${v.phRes(Math.round(sc*100),v.phLoc[loc])}</b></p>`,()=>done(sc))}
  (function loop(){if(!document.body.contains(o))return;const t=(performance.now()-t0)/1000;x.fillStyle=bg<0?'#2a2433':bgs[bg][0];x.fillRect(0,0,160,200);if(bg>=0){x.fillStyle=bgs[bg][1];x.fillRect(0,130,160,70);if(bg===2){x.fillStyle='#ffe9a8';x.beginPath();x.arc(128,34,12,0,7);x.fill();x.fillStyle='#3f8fd0';x.fillRect(0,110,160,20)}}
    const q=bg<0?{x:80,y:92}:pos(t);if(img.complete)x.drawImage(img,q.x-24,q.y-24,48,48);x.strokeStyle='#fff';x.lineWidth=1;x.strokeRect(20,32,120,120);x.beginPath();x.moveTo(80,82);x.lineTo(80,102);x.moveTo(70,92);x.lineTo(90,92);x.stroke();
    const fz=bg<0?0:focus(t);x.fillStyle='#0008';x.fillRect(146,32,8,120);x.fillStyle='#3f9a5a';x.fillRect(146,32,8,34);x.fillStyle=fz>.72?'#7fe08a':fz>.5?'#ffd35c':'#e8443a';x.fillRect(144,152-fz*120,12,4);
    shots.forEach((s,k)=>{x.fillStyle=s>.7?'#7fe08a':s>.45?'#ffd35c':'#e8443a';x.fillRect(22+k*14,160,10,10)});if(flash>0){x.fillStyle=`rgba(255,255,255,${flash})`;x.fillRect(0,0,160,200);flash-=.08}requestAnimationFrame(loop)})()})}
// ---------- mini-game: SEO title ----------
function seoGame(i,done){const v=V(),p=G.prods[i],c=catOf(),main=pn(p.key).replace(/ \(.*\)$/,''),kw=v.kw[c].map((w,k)=>({w,vol:1+Math.floor(hsh(p.key+w,1)*4),rel:.55+hsh(p.key+w,2)*.45})),all=[...kw,...v.spam.map(w=>({w,vol:4,rel:0,spam:1})),{w:v.brand,vol:5,rel:0,brand:1}].sort((a,b)=>hsh(a.w,3)-hsh(b.w,3));
  track('mini',{g:'seo'});const o=mgShell(v.seoT,v.seoH,(cvm,x,o)=>{cvm.style.display='none';let pick=[main];all.unshift({w:main,vol:3,rel:1,main:1});const ctl=$('mgctl');
  const draw=()=>{const title=pick.join(' '),len=title.length;ctl.innerHTML=`<div class="seo-t">${title}</div><p class="small">${v.seoLen(len)}</p><div class="seo-kw">${all.map((k,j)=>`<button class="sopt${pick.includes(k.w)?' on':''}" data-j="${j}">${k.w}<small>${'▮'.repeat(k.vol)}</small></button>`).join('')}</div><div class="btns"><button id="seox">${v.seoClear}</button><button class="go" id="seook">${v.seoOk}</button></div>`;
    ctl.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const k=all[+b.dataset.j];if(pick.includes(k.w))pick=pick.filter(w=>w!==k.w);else if((pick.join(' ')+' '+k.w).length<=60)pick.push(k.w);else{sfx('miss');return}sfx('tick');draw()});
    $('seox').onclick=()=>{pick=[];draw()};$('seook').onclick=fin};
  const fin=()=>{if(!pick.length)pick=[main];const chosen=all.filter(k=>!k.main&&pick.includes(k.w)),best=kw.map(k=>k.vol*k.rel).sort((a,b)=>b-a).slice(0,4).reduce((a,b)=>a+b,0)+3,got=3*(pick[0]===main?1:pick.includes(main)?.7:.3)+chosen.reduce((a,k)=>a+k.vol*k.rel,0),spam=chosen.filter(k=>k.spam).length,brand=chosen.some(k=>k.brand);
    let sc=Math.min(1,got/best)-.2*spam-(brand?.3:0);sc=Math.max(0,Math.min(1,sc));const warn=[spam?v.seoSpam:'',brand?v.seoBrand:'',pick[0]!==main?v.seoFirst:''].filter(Boolean).join(' ');
    p.seo=Math.max(p.seo||0,.6+.6*sc);if(brand){G.pen+=1}S.d.list=(S.d.list||0)+1;if(!D.focus.list)D.focus.list=1;if(S.q==='list')S.q='pack';sfx(sc>=.7?'win':'good');ctl.innerHTML='';mgEnd(o,`<p><b>${v.seoRes(Math.round(sc*100),warn)}</b></p>`,()=>done(sc))};
  draw()})}
// ---------- mini-game: livestream ----------
function liveGame(done){const v=V(),pool=v.lvC;track('mini',{g:'live'});const o=mgShell(v.lvT,v.lvH,(cvm,x,o)=>{
  const N=14,cm=[];let t0=performance.now(),idx=0,ok=0,bad=0,view=12,peak=12,vou=0,run=true,hearts=[];
  for(let k=0;k<N;k++){const c=pool[Math.floor(Math.random()*pool.length)];cm.push({a:c[0],t:c[1],at:.8+k*2.05,s:0,u:USERS[Math.floor(Math.random()*USERS.length)]})}
  const ctl=$('mgctl');ctl.innerHTML=`<div class="lv-btns">${v.lvA.map((a,k)=>`<button class="sopt" data-a="${k}">${a}</button>`).join('')}</div>`;
  const cur=()=>{const t=(performance.now()-t0)/1000;return cm.find(c=>!c.s&&t>=c.at&&t<c.at+4.2)};
  ctl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const c=cur();if(!c||!run)return;const a=+b.dataset.a;if(a===c.a){c.s=1;ok++;view+=6+Math.floor(Math.random()*6);for(let i=0;i<4;i++)hearts.push({x:130+Math.random()*20,y:150,v:20+Math.random()*20,l:1});sfx('good');if(a===2)vou++}else{c.s=2;bad++;view=Math.max(5,view-5);sfx('miss')}peak=Math.max(peak,view)});
  const face=PORT.me;(function loop(){if(!document.body.contains(o))return;const t=(performance.now()-t0)/1000;x.fillStyle='#2a2433';x.fillRect(0,0,160,200);x.fillStyle='#3a3050';x.fillRect(0,0,160,120);
    if(face)x.drawImage(face,48,24,64,64);const pimg=prodIcon(P0().key);if(!loop.im){loop.im=new Image();loop.im.src=pimg}if(loop.im.complete)x.drawImage(loop.im,100,70,36,36);
    x.fillStyle='#e8443a';x.fillRect(4,4,26,10);x.fillStyle='#fff';x.font='7px Pixel';x.textAlign='left';x.textBaseline='middle';x.fillText('LIVE',8,9.5);x.fillStyle='#0008';x.fillRect(34,4,64,10);x.fillStyle='#fff';x.fillText(v.lvView(view),37,9.5);
    for(const h of hearts){h.y-=h.v*.016;h.l-=.012;x.fillStyle=`rgba(255,110,140,${Math.max(0,h.l)})`;x.fillRect(h.x,h.y,4,3);x.fillRect(h.x+1,h.y+3,2,1)}hearts=hearts.filter(h=>h.l>0);
    const vis=cm.filter(c=>t>=c.at&&t<c.at+6).slice(-4);const cu=cur();vis.forEach((c,k)=>{const y=126+k*18;if(c===cu){x.fillStyle='#ffd35c';x.fillRect(3,y-1,154,18)}x.fillStyle=c.s===1?'#2f6e36':c.s===2?'#7a2e2e':(t<c.at+4.2?'#4a4060':'#333');x.fillRect(4,y,152,16);x.fillStyle='#ffd35c';x.font='6px Pixel';x.fillText(c.u,7,y+5);x.fillStyle='#fff';x.font='7px Pixel';x.fillText(c.t.slice(0,32),7,y+12)});
    cm.forEach(c=>{if(!c.s&&t>=c.at+4.2){c.s=3;bad++;view=Math.max(5,view-3)}});
    if(run&&t>cm[N-1].at+4.4){run=false;const sc=Math.max(0,Math.min(1,ok/N-.03*Math.max(0,vou-2)));D.acts.live=1;S.d.live=(S.d.live||0)+1;G.mods.push({until:G.month,org:.9+.18*sc});if(S.q==='b99')S.q='free';sfx(sc>=.7?'win':'good');ctl.innerHTML='';mgEnd(o,`<p><b>${v.lvRes(Math.round(sc*100),peak)}</b></p>`,()=>done(sc));return}
    requestAnimationFrame(loop)})()})}
// ---------- mini-game: quality check ----------
function qcGame(done){const v=V();track('mini',{g:'qc'});const o=mgShell(v.qcT,v.qcH,(cvm,x,o)=>{
  const N=16,items=[];let t0=performance.now(),caught=0,fa=0,run=true,fb=[];const keys=G.prods.filter(p=>p.live<=G.month+1).map(p=>p.key),ims={};keys.forEach(k=>{ims[k]=new Image();ims[k].src=prodIcon(k)});
  for(let k=0;k<N;k++)items.push({k:keys[k%keys.length],at:k*.8,def:Math.random()<.3?1+Math.floor(Math.random()*4):0,hit:0});const defs=items.filter(i=>i.def).length||1;
  const px=(it,t)=>-30+(t-it.at)*56;
  cvm.addEventListener('pointerdown',e=>{if(!run)return;const r=cvm.getBoundingClientRect(),mx=(e.clientX-r.left)*160/r.width,my=(e.clientY-r.top)*200/r.height,t=(performance.now()-t0)/1000;
    for(const it of items){if(it.hit)continue;const X=px(it,t);if(Math.abs(mx-X)<16&&Math.abs(my-100)<22){it.hit=1;if(it.def){caught++;sfx('good');fb.push({x:X,t,c:'#7fe08a',s:'✓'})}else{fa++;sfx('miss');fb.push({x:X,t,c:'#e8443a',s:'✗'})}return}}});
  (function loop(){if(!document.body.contains(o))return;const t=(performance.now()-t0)/1000;x.fillStyle='#e8e2d0';x.fillRect(0,0,160,200);x.fillStyle='#5a5f6a';x.fillRect(0,118,160,14);for(let k=0;k<12;k++){x.fillStyle='#7a808c';x.fillRect(((k*16-t*56)%192+192)%192-16,120,8,2)}
    x.fillStyle='#3a3f4a';x.fillRect(0,132,160,6);
    for(const it of items){const X=px(it,t);if(X<-30||X>190||it.hit)continue;const im=ims[it.k];if(im.complete){if(it.def===3){x.filter='hue-rotate(140deg)'}x.drawImage(im,X-16,84,32,32);x.filter='none'}
      if(it.def===1){x.fillStyle='#5a3a2a';x.fillRect(X-4,96,7,3);x.fillRect(X-2,94,3,7)}if(it.def===2){x.fillStyle='#7fc8f0';x.fillRect(X+6,110,3,5);x.fillRect(X+7,115,2,3)}if(it.def===4){x.fillStyle='#e8e2d0';x.fillRect(X-8,100,9,4);x.fillStyle='#2a2a2a';x.fillRect(X-8,100,9,1)}}
    for(const f of fb){const a=1-(t-f.t);if(a<=0)continue;x.globalAlpha=a;x.fillStyle=f.c;x.font='14px Pixel';x.textAlign='center';x.fillText(f.s,f.x,70-(t-f.t)*20);x.globalAlpha=1}
    x.fillStyle='#2a1c14';x.font='8px Pixel';x.textAlign='left';x.fillText(`✓ ${caught}  ✗ ${fa}`,6,14);
    if(run&&px(items[N-1],t)>180){run=false;const sc=Math.max(0,Math.min(1,(caught-fa*.5)/defs));S.d.qc=1;G.mods.push({until:G.month,rr:1-.45*sc});if(sc>=.75)G.rating=Math.min(100,G.rating+1);sfx(sc>=.7?'win':'good');mgEnd(o,`<p><b>${v.qcRes(caught,defs,fa)}</b></p>`,()=>done(sc));return}
    requestAnimationFrame(loop)})()})}
function qcStart(){const v=V();if(S.d.qc)return toast(v.qcDone);const any=G.prods.some((p,i)=>p.stock>0||(D.prods[i]&&D.prods[i].delta>0));if(!any)return toast(v.qcNone);if(!use(1))return;qcGame(()=>{hud();save()})}
// ---------- hook new interactions into the world ----------
{const add=it=>{it.cx=it.cx??it.tiles.reduce((a,t)=>a+t[0]*TS+8,0)/it.tiles.length;it.cy=it.cy??it.tiles.reduce((a,t)=>a+t[1]*TS+8,0)/it.tiles.length;ITEMS.push(it)};
  add({id:'ferry',map:'town',tiles:[[41,31],[42,31]],r:26,fn:ferryGo,get lab(){return V().ferryLab}});
  add({id:'ferryB',map:'island',tiles:[[15,21],[16,21]],r:26,fn:ferryBack,get lab(){return V().ferryBack}});
  add({id:'trend',map:'town',tiles:[[41,7],[42,7],[43,7]],r:26,fn:trendBoard,get lab(){return V().trendLab}});
  add({id:'shoot',map:'studio',tiles:[[4,4],[5,4]],r:26,fn:studioShoot,get lab(){return V().studioLab}});
  add({id:'light',map:'island',tiles:[[23,9]],r:26,fn:()=>photoStart('island'),get lab(){return V().lightLab}});
  add({id:'bien',npc:'bien',map:'island',tiles:[[8,9]],cx:NPCS.bien.x,cy:NPCS.bien.y-12,r:26,fn:talkBien});
  add({id:'mirror',map:'room',tiles:[[5,1]],r:34,fn:wardrobe,get lab(){return V().wardLab}});
  MAPS.island.shells.forEach(([a,b],k)=>add({id:'shell'+k,map:'island',tiles:[[a,b]],r:20,when:()=>!(S.shells&&S.shells[k]),fn:()=>pickShell(k),get lab(){return V().shellLab}}))}
// laptop: SEO title game, interactive livestream, home photo shoot; box: stock check
{const _m=menu;menu=function(who,text,opts){if(text===T.laptop&&S&&G){const v=V();opts=opts.filter(o=>!(o.t&&o.t.startsWith(T.live)));
  opts.splice(Math.max(0,opts.length-1),0,{t:v.seoLap+(S.d.list?' ✓':''),dis:S.d.list>=2,fn:()=>{const live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=G.month+1);const go=i=>{if(!use(1))return;seoGame(i,()=>{hud();save()})};if(live.length===1)return go(live[0][1]);say(null,[v.pickP],live.map(([p,i])=>({t:pn(p.key),fn:()=>go(i)})))}},
   {t:v.liveLap+(S.d.live?' ✓':''),dis:S.d.live>=1,fn:()=>{if(stockNow()<=0)return toast(T.needStock);if(!use(2))return;liveGame(()=>{hud();save()})}},{t:v.homeShoot+(LANG==='vi'?' · 1 ô':' · 1 slot')+((S.d.photo||0)>=1?' ✓':''),dis:(S.d.photo||0)>=2,fn:()=>photoStart('home')})}
  if(text&&text.startsWith&&text.startsWith(T.packT)&&S&&G){opts=[...opts,{t:V().qcLab+(S.d.qc?' ✓':''),dis:!!S.d.qc,fn:qcStart}]}
  return (text===T.laptop&&S&&G&&!opts.__g)?groupLap(who,text,opts,_m):_m(who,text,opts)}}
// ---------- calmer, smoother traffic (no up-down jitter) ----------
function trafficUpdate(dt){if(CUR!=='town'||!S){VEH.length=0;return}const mw=MP().W*TS;vehT-=dt;
  if(vehT<=0){vehT=5+Math.random()*5;if(VEH.length<4){const dir=Math.random()<.5?1:-1,r=Math.random(),kind=r<.1?'van':r<.32?'cargo':'moto',x0=dir>0?-30:mw+30,L=LOOKS[['p1','p2','p3','p4','minh','tung','hang'][Math.floor(Math.random()*7)]];
    if(!VEH.some(v=>v.dir===dir&&Math.abs(v.x-x0)<80))VEH.push({kind,dir,x:x0,y:LANE[dir],v:0,off:0,side:0,wait:0,max:kind==='van'?44+Math.random()*10:56+Math.random()*24,col:VCOL[Math.floor(Math.random()*VCOL.length)],top:L.top,helm:VCOL[Math.floor(Math.random()*VCOL.length)],stop:0,honk:0})}}
  const obs=[[PL.x,PL.y,1],...WALKERS.filter(w=>w.init).map(w=>[w.x,w.y,0]),...(CAT.init?[[CAT.x,CAT.y,0]]:[]),...PETS.filter(p=>p.init).map(p=>[p.x,p.y,0])];
  for(const v of VEH){const lane=LANE[v.dir],len=v.kind==='van'?30:22;v.off=v.off||0;v.side=v.side||0;v.wait=v.wait||0;v.stop=v.stop||0;
    let near=null;for(const o of obs){const dx=(o[0]-v.x)*v.dir;if(dx>-8&&dx<len+30&&Math.abs(o[1]-v.y)<10){near=o;break}}
    const carAhead=VEH.some(o=>o!==v&&Math.abs(o.y-v.y)<10&&(o.x-v.x)*v.dir>0&&(o.x-v.x)*v.dir<(o.dir!==v.dir?64:o.kind==='van'||v.kind==='van'?54:42));if(v.side&&VEH.some(o=>o!==v&&o.dir!==v.dir&&Math.abs(o.y-(lane+v.side*14))<12&&(o.x-v.x)*v.dir>0&&(o.x-v.x)*v.dir<110))v.side=0;
    const anyClose=obs.some(o=>{const dx=(o[0]-v.x)*v.dir;return dx>-34&&dx<len+40&&Math.abs(o[1]-lane)<13});
    if(near){v.wait+=dt;if(!v.side&&v.wait>.3){let want=near[1]>=lane?-1:1;if((want>0?12*TS-3-lane:lane-10*TS-3)<10)want=-want;const ty=lane+want*14,oncoming=VEH.some(o=>o!==v&&o.dir!==v.dir&&Math.abs(o.y-ty)<10&&Math.abs(o.x-v.x)<70);if(!oncoming)v.side=want}
      if(near[2]){v.stop+=dt;if(v.stop>1.2&&!v.honk){v.honk=1;sfx('honk')}}}
    else{v.stop=0;if(!anyClose){v.side=0;v.wait=0}}
    const tgt=Math.max(10*TS+3-lane,Math.min(12*TS-3-lane,v.side*14)),stepL=22*dt;v.off+=Math.max(-stepL,Math.min(stepL,tgt-v.off));v.y=lane+v.off;
    const squeeze=v.wait>2.6,blocked=carAhead||(!squeeze&&near&&Math.abs(near[1]-v.y)<10),slow=squeeze?.35:Math.abs(v.off)>3?.6:1;
    v.v+=((blocked?0:v.max*slow)-v.v)*Math.min(1,dt*(blocked?6:1.4));v.x+=v.v*v.dir*dt}
  VEH=VEH.filter(v=>v.x>-80&&v.x<mw+80)}
// ---------- island life: crabs ----------
const CRABS=[[6,15],[26,15],[12,18],[21,18]].map(([a,b])=>({x:a*TS+8,y:b*TS+12,hx:a*TS+8,t:Math.random()*5,d:1}));
function crabsDraw(ts){if(CUR!=='island')return;const R2=v=>Math.round(v*SC);for(const c of CRABS){c.t+=.016;if(Math.sin(c.t*.7)>0)c.x+=c.d*.35;if(Math.abs(c.x-c.hx)>26)c.d*=-1;const X=c.x-camX,Y=c.y-camY,P=(a,b,w,h,col)=>{cx.fillStyle=col;cx.fillRect(R2(X+a),R2(Y+b),R2(w),R2(h))},l=Math.floor(ts/120)%2;
  P(-4,1,8,1,'#00000030');P(-3,-3,6,4,'#e8582f');P(-2,-4,4,1,'#ff7a4a');P(-5,-2+l,2,2,'#e8582f');P(3,-2+(1-l),2,2,'#e8582f');P(-2,-5,1,1,'#1a1418');P(1,-5,1,1,'#1a1418');P(-4,0,1,2,'#c8481f');P(3,0,1,2,'#c8481f')}}
function mirrorDraw(){if(CUR!=='room')return;const R2=v=>Math.round(v*SC),X=5*TS+3-camX,Y=1*TS-6-camY,P=(a,b,w,h,c)=>{cx.fillStyle=c;cx.fillRect(R2(X+a),R2(Y+b),R2(w),R2(h))};P(0,0,10,24,'#6b4428');P(1,1,8,22,'#9fd3e8');P(2,2,3,6,'#d8f1fb');P(1,15,8,8,'#7fbcd6');P(-1,24,12,2,'#5e3a22')}
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{crabsDraw(ts);mirrorDraw();ferryDraw(ts)}catch(e){}}}
function ferryDraw(ts){if(CUR!=='town')return;const R2=v=>Math.round(v*SC),bx=43.2*TS-camX,by=31.6*TS+Math.sin(ts/700)*1.2-camY,P=(a,b,w,h,c)=>{cx.fillStyle=c;cx.fillRect(R2(bx+a),R2(by+b),R2(w),R2(h))};
  P(-4,10,40,3,'#00000025');P(-4,0,40,10,'#f4efe4');P(-4,7,40,3,'#2f6fb5');P(-2,0,36,2,'#d9443a');P(6,-14,20,14,'#e8e2d0');P(8,-12,4,4,'#9fd3e8');P(14,-12,4,4,'#9fd3e8');P(20,-12,4,4,'#9fd3e8');P(5,-16,22,2,'#d9443a');P(24,-24,3,10,'#3a3a44')}
// ---------- wardrobe (change your look any time) ----------
function wardrobe(){const z=Z19(),v=V(),L=S.look||(S.look=customLook(S.g));let PV=null,KEY='';
  const sw=(k,arr)=>`<div class="lk-sw">${arr.map(c=>`<button class="lk-c${L[k]===c?' on':''}" data-wk="${k}" data-v="${c}" style="background:${c}"></button>`).join('')}</div>`,ch=(k,obj,cur)=>`<div class="lk-ch">${Object.keys(obj).map(c=>`<button class="sopt${cur===c?' on':''}" data-wk="${k}" data-v="${c}">${obj[c]}</button>`).join('')}</div>`;
  const draw=()=>{const cs=Object.keys(LOOK0.style).find(s=>LOOK0.style[s].pst===L.pst)||'';sheet(`<div class="dtext"><p><b>${v.wardT}</b></p><div class="lk"><div class="lk-prev"><canvas id="wkc" width="48" height="99"></canvas><canvas id="wkp" width="64" height="64"></canvas></div><div class="lk-opts">
   <p class="lblc">${z.skin}</p>${sw('skin',LOOK0.skin)}<p class="lblc">${z.hair}</p>${ch('style',z.styles,cs)}<p class="lblc">${z.hairC}</p>${sw('hair',LOOK0.hair)}<p class="lblc">${z.outfit}</p>${ch('outfit',z.outfits,L.outfit)}<p class="lblc">${z.top}</p>${sw('top',LOOK0.top)}<p class="lblc">${z.bot}</p>${ch('skirt',{0:z.pants,1:z.skirt},L.skirt?'1':'0')}</div></div><div class="btns"><button class="go" id="wok">${v.wardOk}</button></div></div>`,'dlg');
    document.querySelectorAll('[data-wk]').forEach(b=>b.onclick=()=>{const k=b.dataset.wk,val=b.dataset.v;if(k==='style'){delete L.cap;Object.assign(L,LOOK0.style[val])}else if(k==='skirt')L.skirt=+val;else L[k]=val;sfx('tick');draw()});
    $('wok').onclick=()=>{applyMe();closeSheet();save();toast('✨')}};
  draw();(function lp(ts){const a=$('wkc');if(!a)return;const key=JSON.stringify(L);if(key!==KEY){KEY=key;PV=frames19(L);const p=$('wkp');p.getContext('2d').clearRect(0,0,64,64);p.getContext('2d').drawImage(drawPortrait(L,'h'),0,0)}const x=a.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,48,99);x.drawImage(PV[[0,2,1,3][Math.floor(ts/1600)%4]][[1,0,2,0][Math.floor(ts/180)%4]],0,0,48,99);requestAnimationFrame(lp)})(0)}
// ---------- ops board: today's tasks, tap to walk there ----------
let OPSOPEN=!matchMedia('(max-width:700px)').matches;
function opsTasks(){if(!S||!G||S.stage!=='day')return[];const est=Math.round(lastSold()*1.1+10),need=G.prods.some((p,i)=>p.live<=G.month&&p.stock+Math.max(0,(D.prods[i]||{}).delta||0)<Math.max(30,est/G.prods.length));
  return[['buy','sau',!need],['seo','desk',S.d.list>=1],['media','desk',(S.d.video||0)+(S.d.photo||0)>=1],['qc','box',!!S.d.qc],['pack','box',packCap()>=est],['ship','tung',!!S.d.ship],['sleep','bed',false]]}
function opsRender(){let el=$('ops');const t=opsTasks();if(!t.length||UI&&!el){if(el)el.style.display='none';return}if(!el){document.body.insertAdjacentHTML('beforeend','<div id="ops"></div>');el=$('ops')}
  const v=V(),done=t.filter(x=>x[2]).length,html=`<button id="opsh">${v.opsT} ${done}/${t.length} ${OPSOPEN?'▾':'▸'}</button>${OPSOPEN?`<div class="opsl">${t.map(([k,id,d])=>`<button class="opsi${d?' done':''}" data-op="${id}">${d?'✓':'○'} ${v.ops[k]}</button>`).join('')}</div>`:''}`;
  if(el.dataset.h!==html){el.innerHTML=html;el.dataset.h=html;$('opsh').onclick=()=>{OPSOPEN=!OPSOPEN;opsRender()};el.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{if(UI)return;const it=allItems().find(i=>i.id===b.dataset.op&&(!i.npc||here(i.npc)));if(it){sfx('tick');goTo(it)}})}
  el.style.display=UI||CUR==='island'?'none':'block'}
setInterval(()=>{try{opsRender()}catch(e){}},400);
document.head.insertAdjacentHTML('beforeend',`<style>
#ops{position:fixed;left:10px;top:70px;z-index:4;max-width:230px;font-family:"Pixel","Body",system-ui}#ops button{margin:0;box-shadow:none}
#opsh{background:#fbe8c0;border:3px solid #3a2a1e;border-radius:8px;padding:5px 10px;font-size:15px;color:#3a2a1e}
.opsl{display:flex;flex-direction:column;gap:3px;margin-top:4px;background:#fbe8c0e8;border:3px solid #3a2a1e;border-radius:8px;padding:5px}
.opsi{background:none!important;border:none!important;text-align:left;padding:3px 4px!important;font-size:15px;color:#3a2a1e;border-radius:4px!important}.opsi:hover{background:#ffd35c55!important}.opsi.done{opacity:.55;text-decoration:line-through}
@media(max-width:700px){#ops{top:58px;left:6px;max-width:200px}#opsh,.opsi{font-size:12px}}
.seo-t{background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:8px;font:16px system-ui;min-height:2.6em;color:#222}.seo-kw{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}.seo-kw .sopt{display:flex;flex-direction:column;align-items:center;font-size:13px;padding:4px 7px}.seo-kw small{color:#3f9a5a;font-size:9px;letter-spacing:-1px}
.lv-btns{display:grid;grid-template-columns:1fr 1fr;gap:5px}.lv-btns .sopt{font-size:15px;padding:9px 4px}
</style>`);
// ---------- title screen, new-game setup, settings, about ----------
const MT={vi:{cont:'▶ Tiếp tục',newg:'✨ Chơi mới',set:'⚙️ Cài đặt',ach:'🏆 Thành tựu',about:'ℹ️ Giới thiệu',back:'◂ Quay lại',tag:'Một năm mở shop online ở thị trấn ven biển',newT:'Chơi mới',s1:'1 · Nhân vật',s2:'2 · Bán gì',s3:'3 · Độ khó',start:'Bắt đầu ▶',saveM:(m,c)=>`${m} · ${c}`,ver:'v2.0',
  setT:'Cài đặt',lang:'Ngôn ngữ',music:'Nhạc nền',sfx:'Âm thanh',autoD:'Tự chạy hội thoại',text:'Cỡ chữ',on:'Bật',off:'Tắt',norm:'Thường',big:'Lớn',run:'Tốc độ đi mặc định',runL:['Đi bộ','Chạy ×2','Chạy ×3'],
  aboutT:'Giới thiệu',aboutP:['Trò chơi mô phỏng vận hành shop online: phí sàn, thuế, dòng tiền, tồn kho, quảng cáo, đánh giá, nợ và lãi.','Mọi nhân vật, cửa hàng, sàn và địa điểm đều hư cấu. Số liệu được đơn giản hóa. Thông tin luật & thuế cập nhật tới 24/12/2026, không phải tư vấn pháp lý, thuế hay tài chính.','Phát triển bởi Tiến Phát (Phat) cùng Claude. Mã nguồn mở trên GitHub.'],achT:'Thành tựu',achN:(a,b)=>`Đã mở ${a}/${b}`,
  catD:{beauty:'Biên lời tốt, nhiều mùa sale. Khách hay so giá.',fashion:'Theo mùa rõ, nhiều size dễ hoàn hàng.',pet:'Khách quay lại đều, hàng cồng kềnh.',life:'Đa dạng, hợp làm quà dịp cuối năm.'}},
 en:{cont:'▶ Continue',newg:'✨ New game',set:'⚙️ Settings',ach:'🏆 Achievements',about:'ℹ️ About',back:'◂ Back',tag:'One year running an online shop in a seaside town',newT:'New game',s1:'1 · Character',s2:'2 · What to sell',s3:'3 · Difficulty',start:'Start ▶',saveM:(m,c)=>`${m} · ${c}`,ver:'v2.0',
  setT:'Settings',lang:'Language',music:'Music',sfx:'Sound effects',autoD:'Auto-advance dialogue',text:'Text size',on:'On',off:'Off',norm:'Normal',big:'Large',run:'Default walking speed',runL:['Walk','Run ×2','Run ×3'],
  aboutT:'About',aboutP:['A game about running an online shop: platform fees, tax, cash, stock, ads, reviews, debt and interest.','All characters, shops, platforms and places are fictional. Numbers are simplified. Law & tax info is current as of 24 Dec 2026 and is not legal, tax or financial advice.','Made by Phat with Claude. Source code is public on GitHub.'],achT:'Achievements',achN:(a,b)=>`${a}/${b} unlocked`,
  catD:{beauty:'Good margins, many sale days. Buyers compare prices.',fashion:'Strong seasons; many sizes mean more returns.',pet:'Loyal repeat buyers; bulky items.',life:'Varied goods, great as year-end gifts.'}}};
const MTx=()=>MT[LANG];
let TVIEW='title';try{if(localStorage.getItem('oss1-big')==='1')document.body.classList.add('bigtext')}catch(e){}
function startScreen20(){const c=$('startCard'),sv=loadSave(),t=MTx();c.classList.add('tv2');
  const langs=`<div class="tv-lang"><button data-l="vi" aria-pressed="${LANG==='vi'}">VI</button><button data-l="en" aria-pressed="${LANG==='en'}">EN</button></div>`;
  if(TVIEW==='title'){let card='';if(sv){const L=sv.S.look||LOOKS[sv.S.g]||LOOKS.m,pt=drawPortrait(L,'h').toDataURL(),shop=sv.S.shopName||ST[LANG].catW[sv.S.cat||'beauty'].shop(sv.S.name);card=`<button class="go tv-cont" id="ct"><img src="${pt}" alt=""><span><b>${t.cont}</b><small>${sv.S.name} · ${shop}</small><small>${t.saveM(T.month(moy(sv.G.month),Math.ceil(sv.G.month/12)),money(sv.G.cash))}</small></span></button>`}
    c.innerHTML=`${langs}<div class="tv-logo"><canvas id="tvl" width="160" height="40"></canvas><h1 class="title">Online Shop<br>Simulator</h1><p class="sub">${t.tag}</p></div>${card}
     <button class="${sv?'':'go'} tv-b" id="newg">${t.newg}</button><div class="tv-row"><button class="tv-b" id="setb">${t.set}</button><button class="tv-b" id="achb">${t.ach}</button></div><button class="tv-b" id="aboutb">${t.about}</button><p class="note">${T.fic} · ${t.ver}</p>`;
    $('newg').onclick=()=>{sfx('click');TVIEW='new';startScreen()};$('setb').onclick=()=>{sfx('click');TVIEW='set';startScreen()};$('achb').onclick=()=>{sfx('click');TVIEW='ach';startScreen()};$('aboutb').onclick=()=>{sfx('click');TVIEW='about';startScreen()};
    if(sv)$('ct').onclick=()=>{track('continue');S=sv.S;G=sv.G;D=sv.D;debtMigrate();rebuildTown(tierOf());roomSync();applyMe();setMap('room',2,4,0);$('start').style.display='none';UI=false;hud();if(S.stage==='closed')afterClose(S.closedM||G.month-1);else if(S.stage==='wkm')weekMorning();else if(S.stage==='morning')showMorning();else beat()};
    tvLogo()}
  else if(TVIEW==='new'){c.innerHTML=`<div class="tv-top"><button class="mini" id="tvb">${t.back}</button><b>${t.newT}</b>${langs}</div>
     <div class="tv-steps"><a href="#tvs1">${t.s1}</a><a href="#tvs2">${t.s2}</a><a href="#tvs3">${t.s3}</a></div>
     <h3 id="tvs1" class="tv-h">${t.s1}</h3><div class="looks"><button data-g="m" aria-pressed="${pick==='m'}"><canvas width="16" height="33"></canvas><b>${T.male}</b></button><button data-g="f" aria-pressed="${pick==='f'}"><canvas width="16" height="33"></canvas><b>${T.female}</b></button></div>
     <label for="nm">${T.yourName}</label><input id="nm" maxlength="14" placeholder="${pick==='m'?T.defM:T.defF}">${lookPanel().split('</details>')[0]+'</details>'}
     <h3 id="tvs2" class="tv-h">${t.s2}</h3><div class="cats">${Object.keys(CATP).map(k=>`<button data-c="${k}" aria-pressed="${pickCat===k}"><span class="tv-ci">${CATP[k].slice(0,3).map(q=>`<img src="${prodIcon(q)}" alt="">`).join('')}</span><b>${T.catN[k]}</b><small>${t.catD[k]}</small></button>`).join('')}</div>
     <h3 id="tvs3" class="tv-h">${t.s3}</h3><div class="lk-ch tv-df">${Object.keys(DIFFS).map(k=>`<button class="sopt${DIFFP===k?' on':''}" data-df="${k}">${Z19().dn[k]}</button>`).join('')}</div><p class="small lk-dd">${Z19().dd[DIFFP]}</p>
     <button class="go" id="go" style="width:100%;margin-top:10px;text-align:center;font-size:20px">${t.start}</button>`;
    const nmv=startScreen.nm||'';$('nm').value=nmv;$('nm').oninput=()=>{startScreen.nm=$('nm').value};
    $('tvb').onclick=()=>{TVIEW='title';startScreen()};
    const rer=()=>{startScreen.nm=$('nm').value;startScreen()};
    c.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{pick=b.dataset.g;sfx('tick');rer()});c.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{pickCat=b.dataset.c;sfx('tick');rer()});
    c.querySelectorAll('[data-df]').forEach(b=>b.onclick=()=>{DIFFP=b.dataset.df;try{localStorage.setItem('oss1-diff',DIFFP)}catch(e){}sfx('tick');rer()});
    c.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const k=b.dataset.lk,cu=CUSTOM[pick]||(CUSTOM[pick]={});let v=b.dataset.v;if(k==='skirt')v=+v;cu[k]=v;try{localStorage.setItem('oss1-look',JSON.stringify(CUSTOM))}catch(e){}sfx('tick');rer()});
    const dd=c.querySelector('.lkd');if(dd)dd.ontoggle=()=>{LKOPEN=dd.open};PRVK='';
    c.querySelectorAll('.tv-steps a').forEach(a=>a.onclick=e=>{e.preventDefault();const el=$(a.getAttribute('href').slice(1));if(el)el.scrollIntoView({behavior:'smooth',block:'start'})});
    $('go').onclick=()=>{const name=$('nm').value.trim()||(pick==='m'?T.defM:T.defF);S=newState(pick,name);S.cat=pickCat;S.diff=DIFFP;S.look=customLook(pick);G=newGame({seed:Math.floor(Math.random()*1e9),name,setup:'home',start:DIFFS[DIFFP].cash,months:12,first:CATP[pickCat][0],first0:'sunscreen',mode:'story'});G.opex=3e6;G.prods[0].reviews=20;diffApply();D=freshD();
      applyMe();rebuildTown(0);roomSync();setMap('room',2,4,0);try{localStorage.removeItem('oss1-save')}catch(e){}track('start',{lang:LANG,g:pick,diff:DIFFP,phone:matchMedia('(pointer:coarse)').matches?1:0});TVIEW='title';$('start').style.display='none';cutscene(()=>chapterIntro(1,()=>{hud();showMorning()}))}}
  else if(TVIEW==='set'){const tg=(id,on)=>`<div class="tv-tg"><button data-st="${id}" data-v="1" aria-pressed="${!!on}">${t.on}</button><button data-st="${id}" data-v="0" aria-pressed="${!on}">${t.off}</button></div>`,big=document.body.classList.contains('bigtext');
    c.innerHTML=`<div class="tv-top"><button class="mini" id="tvb">${t.back}</button><b>${t.setT}</b></div><div class="tv-set"><p>${t.lang}</p>${langs}<p>${t.music}</p>${tg('music',SND.on.music)}<p>${t.sfx}</p>${tg('sfx',SND.on.sfx)}<p>${t.autoD}</p>${tg('auto',AUTO_D)}
     <p>${t.text}</p><div class="tv-tg"><button data-st="big" data-v="0" aria-pressed="${!big}">${t.norm}</button><button data-st="big" data-v="1" aria-pressed="${big}">${t.big}</button></div><p>${t.run}</p><div class="tv-tg">${t.runL.map((r,i)=>`<button data-st="run" data-v="${i}" aria-pressed="${RUN===i}">${r}</button>`).join('')}</div></div>`;
    $('tvb').onclick=()=>{TVIEW='title';startScreen()};
    c.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const k=b.dataset.st,v=+b.dataset.v;if(k==='music'||k==='sfx'){SND.on[k]=!!v;try{localStorage.setItem('oss1-snd',JSON.stringify(SND.on))}catch(e){}if(SND.on.music)try{musicStart()}catch(e){}sndApply();sndBtn()}
      else if(k==='auto'){AUTO_D=!!v;try{localStorage.setItem('oss1-auto',v?'1':'0')}catch(e){}}else if(k==='big'){document.body.classList.toggle('bigtext',!!v);try{localStorage.setItem('oss1-big',v?'1':'0')}catch(e){}}else if(k==='run'){RUN=v;try{localStorage.setItem('oss1-run',String(v))}catch(e){}runBtn()}sfx('tick');startScreen()})}
  else if(TVIEW==='ach'){const a=achGet();c.innerHTML=`<div class="tv-top"><button class="mini" id="tvb">${t.back}</button><b>${t.achT}</b></div><p class="small">${t.achN(a.filter(k=>ACH.includes(k)).length,ACH.length)}</p><div class="tv-ach">${ACH.map(k=>{const n=STx.achT[k]||[k,''];return`<div class="${a.includes(k)?'on':''}"><b>${a.includes(k)?'🏆':'🔒'} ${n[0]}</b><small>${n[1]}</small></div>`}).join('')}</div>`;$('tvb').onclick=()=>{TVIEW='title';startScreen()}}
  else{c.innerHTML=`<div class="tv-top"><button class="mini" id="tvb">${t.back}</button><b>${t.aboutT}</b></div>${t.aboutP.map(p=>`<p class="p">${p}</p>`).join('')}<p class="small"><a href="https://github.com/brunonocoder/online-shop-simulator" target="_blank" rel="noopener">github.com/brunonocoder/online-shop-simulator</a></p>`;$('tvb').onclick=()=>{TVIEW='title';startScreen()}}
  c.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;T=TX[LANG];STx=ST[LANG];try{localStorage.setItem('oss1-lang',LANG)}catch(e){}if(TVIEW==='new')startScreen.nm=$('nm')?$('nm').value:'';startScreen();setHint()})}
function tvLogo(){const cv=$('tvl');if(!cv)return;const x=cv.getContext('2d');x.imageSmoothingEnabled=false;let t0=performance.now();const im=new Image();im.src=prodIcon(CATP[pickCat][0]);
  (function lp(ts){if(!document.body.contains(cv))return;const t=Math.max(0,(ts-t0)/1000);x.clearRect(0,0,160,40);x.fillStyle='#00000020';x.fillRect(0,36,160,2);const px=((t*24)%200)-20,fr=FR[pick]||FR.m;x.drawImage(fr[2][[1,0,2,0][Math.floor(t*6)%4]],px,3,16,33);
    if(im.complete)x.drawImage(im,px-16,18,14,14);const cat=petSprite(PETS[0],Math.floor(t*5)%2);x.drawImage(cat,px-40,24,18,13);requestAnimationFrame(lp)})(t0)}
// in-game menu: bigger, with settings
function showMenu20(){if($('helpov')||$('mg'))return;const t=MTx(),o=document.createElement('div');o.id='helpov';
  o.innerHTML=`<div class="sheet dlg panel"><div class="dtext"><p><b>${STx.menuT}</b></p><div class="tv-menu"><button class="go" id="m1">▶ ${STx.menuResume}</button><button id="m2">❓ ${T.help}</button><button id="m4">🏆 ${STx.achH} (${achGet().filter(k=>ACH.includes(k)).length}/${ACH.length})</button><button id="m8">${t.set}</button><button id="m5">${FB().btn}</button>${PT?`<button id="m6">${FB().pt}</button>`:''}${S&&G&&!G.over?`<button id="m7">${S.y2?Z19().end2:Z19().end}</button>`:''}<button id="m3">🏠 ${STx.menuTitle}</button></div><p class="small">${STx.menuNote}</p></div></div>`;document.body.appendChild(o);
  $('m1').onclick=()=>{sfx('click');o.remove()};$('m2').onclick=()=>{o.remove();showHelp()};$('m4').onclick=()=>{o.remove();achPanel()};$('m5').onclick=()=>{o.remove();survey('menu')};if($('m6'))$('m6').onclick=()=>{o.remove();ptPanel()};if($('m7'))$('m7').onclick=()=>{o.remove();endNow()};
  $('m8').onclick=()=>{o.remove();gameSettings()};$('m3').onclick=()=>{try{save()}catch(e){}sfx('click');location.reload()}}
startScreen=startScreen20;showMenu=showMenu20;startScreen.nm='';
function gameSettings(){const t=MTx(),tg=(id,on)=>`<div class="tv-tg"><button data-st="${id}" data-v="1" aria-pressed="${!!on}">${t.on}</button><button data-st="${id}" data-v="0" aria-pressed="${!on}">${t.off}</button></div>`,big=document.body.classList.contains('bigtext');
  sheet(`<div class="dtext"><p><b>${t.setT}</b></p><div class="tv-set"><p>${t.music}</p>${tg('music',SND.on.music)}<p>${t.sfx}</p>${tg('sfx',SND.on.sfx)}<p>${t.autoD}</p>${tg('auto',AUTO_D)}<p>${t.text}</p><div class="tv-tg"><button data-st="big" data-v="0" aria-pressed="${!big}">${t.norm}</button><button data-st="big" data-v="1" aria-pressed="${big}">${t.big}</button></div></div><div class="btns"><button class="go" id="gsok">OK</button></div></div>`,'dlg');
  document.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const k=b.dataset.st,v=+b.dataset.v;if(k==='music'||k==='sfx'){SND.on[k]=!!v;try{localStorage.setItem('oss1-snd',JSON.stringify(SND.on))}catch(e){}if(SND.on.music)try{musicStart()}catch(e){}sndApply();sndBtn()}else if(k==='auto'){AUTO_D=!!v;try{localStorage.setItem('oss1-auto',v?'1':'0')}catch(e){}}else{document.body.classList.toggle('bigtext',!!v);try{localStorage.setItem('oss1-big',v?'1':'0')}catch(e){}}sfx('tick');gameSettings()});$('gsok').onclick=closeSheet}
document.head.insertAdjacentHTML('beforeend',`<style>
.tv2{max-width:520px!important}.tv-lang{display:flex;gap:4px;justify-content:flex-end}.tv-lang button{padding:3px 10px;font-size:13px;margin:0}.tv-lang button[aria-pressed=true]{background:linear-gradient(#ffe9a8,#f3c27e);outline:2px solid #5c9e34}
.tv-logo{text-align:center}.tv-logo canvas{width:320px;max-width:90%;height:80px;image-rendering:pixelated}.tv-logo .title{margin:0}
.tv-b{width:100%;margin:6px 0;font-size:18px;padding:12px}.tv-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tv-row .tv-b{margin:0}
.tv-cont{display:flex!important;align-items:center;gap:12px;width:100%;margin:10px 0 6px;text-align:left;padding:10px 12px}.tv-cont img{width:56px;height:56px;image-rendering:pixelated;border-radius:8px;background:#fff8}.tv-cont span{display:flex;flex-direction:column}.tv-cont b{font-size:20px}.tv-cont small{font-size:13px;opacity:.85}
.tv-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}.tv-top b{font-size:20px;flex:1}.tv-top .tv-lang{margin-left:auto}
.tv-steps{position:sticky;top:0;z-index:2;display:flex;gap:6px;background:var(--parch,#f6e3b4);padding:6px 0;margin:0 -2px}.tv-steps a{flex:1;text-align:center;font-size:13px;padding:5px;border:2px solid #c9a06a;border-radius:8px;color:#3a2a1e;text-decoration:none;background:#fffaf0}
.tv-h{margin:14px 0 6px;font-size:17px;border-bottom:2px dashed #c9a06a;padding-bottom:3px}.tv-ci{display:flex;gap:2px}.tv-ci img{width:26px;height:26px;image-rendering:pixelated}.tv-df .sopt{flex:1;font-size:16px;padding:8px}
.tv-set p{margin:10px 0 4px}.tv-tg{display:flex;gap:4px}.tv-tg button{flex:1;margin:0;padding:7px}.tv-tg button[aria-pressed=true]{background:linear-gradient(#ffe9a8,#f3c27e);outline:2px solid #5c9e34}
.tv-ach{display:grid;grid-template-columns:1fr 1fr;gap:6px}.tv-ach div{background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:6px;opacity:.55}.tv-ach div.on{opacity:1;border-color:#5c9e34}.tv-ach b{display:block;font-size:13px}.tv-ach small{font-size:11px}
.tv-menu{display:grid;grid-template-columns:1fr 1fr;gap:6px}.tv-menu button{margin:0;padding:10px 6px;font-size:15px}.tv-menu .go{grid-column:1/-1}
body.bigtext #ui .sheet,body.bigtext #helpov .sheet,body.bigtext .mgc{zoom:1.15}body.bigtext #hud,body.bigtext #quest{zoom:1.1}
</style>`);
WALK_WP.push([36,14],[40,19],[34,9],[43,8],[38,23],[44,16]);
// island: remind the player to take the ferry home when the day is over
let islandWarn=0;setInterval(()=>{try{if(S&&CUR==='island'&&S.slots<=0&&islandWarn!==G.month){islandWarn=G.month;toast(LANG==='vi'?'⏳ Hết giờ rồi! Ra bến phà về nhà ngủ chốt tháng.':'⏳ Out of time! Take the ferry home and sleep to close the month.')}}catch(e){}},1000);
{const _q=QTARGET;Object.defineProperty(window,'__qt',{value:1})}
// ---------- laptop menu grouped: sell now / marketing / reports & shop ----------
const LG={vi:{mkt:n=>`📣 Marketing & nội dung (${n})`,mng:'🛠 Báo cáo & quản lý shop',mktT:'📣 Marketing & nội dung: kéo lượt xem, tăng uy tín',mngT:'🛠 Báo cáo, kỹ năng, sản phẩm, nâng cấp',back:'◂ Quay lại'},en:{mkt:n=>`📣 Marketing & content (${n})`,mng:'🛠 Reports & shop management',mktT:'📣 Marketing: get seen and trusted',mngT:'🛠 Reports, skills, products, upgrades',back:'◂ Back'}};
function groupLap(who,text,opts,base){const g=LG[LANG],isM=o=>[T.lst,T.vid,V().seoLap,V().liveLap,V().homeShoot].some(s=>o.t&&o.t.startsWith(s.split(' · ')[0])),isR=o=>[STx.repBtn,STx.shopBtn,STx.skBtn,STx.newBtn,mx().up,STx.mallBtn,STx.mallOn].some(s=>s&&o.t&&o.t.startsWith(s));
    const mk=opts.filter(isM),mg=opts.filter(o=>isR(o)&&!isM(o)),top=opts.filter(o=>!isM(o)&&!isR(o)),left=mk.filter(o=>!o.dis).length;
    const sub=(title,list)=>()=>{const l=[...list,{t:g.back,fn:()=>laptop()}];l.__g=1;base(null,title,l)};
    const out=[...top,{t:g.mkt(left),fn:sub(g.mktT,mk)},{t:g.mng,fn:sub(g.mngT,mg)}];out.__g=1;return base(who,text,out)}
