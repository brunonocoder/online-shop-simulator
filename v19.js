// ---------- v1.9: coastal village, detailed town, pets, traffic, phone shop, weather, news art, store name ----------
// Called from buildTown() while art.js is still loading: keep it self-contained (art.js helpers only).
function coastSetup(m){const S_=(a,b)=>{if(m.solid[b])m.solid[b][a]=true};
  const palms=[[2,25],[9,26],[30,25],[25,27]],boats=[[5,28],[12,28],[28,28]],umbr=[[18,27],[24,26]],poles=[[3,9],[16,9],[26,9]];
  palms.forEach(([a,b])=>S_(a,b));boats.forEach(([a,b])=>{S_(a,b);S_(a+1,b)});umbr.forEach(([a,b])=>S_(a,b));poles.forEach(([a,b])=>S_(a,b));
  for(let x=21;x<=23;x++)S_(x,25);S_(29,27);S_(31,27);
  m.coconut=[22,26];m.palms=palms;m.boats=boats;m.umbr=umbr;m.poles=poles;
  const H=(a,b,s)=>{let h=Math.imul(a*374761393+b*668265263+(s||0)*69069,1274126177);h^=h>>>13;return((h>>>0)%10000)/10000};
  m.paint.push(x=>{
    // road: centre dashes, zebra crossing, cracks and oil spots
    for(let px=0;px<m.W*TS;px+=14)if(px<12*TS||px>18*TS){R(x,'#e9e4d6',px,11*TS-1,7,2)}
    for(let i=0;i<9;i++)R(x,'#efeadf',12*TS+6+i*6,10*TS+2,4,2*TS-4);
    for(let i=0;i<40;i++){const px=Math.floor(H(i,1,3)*m.W*TS),py=10*TS+2+Math.floor(H(i,2,3)*28);if(px>12*TS&&px<18*TS)continue;if(H(i,3,3)<.5){R(x,'#7d776d',px,py,3,1);R(x,'#7d776d',px+2,py+1,2,1)}else{x.fillStyle='rgba(40,40,50,.18)';x.beginPath();x.ellipse(px,py,4,2,0,0,7);x.fill()}}
    // grass: pebbles, clover, little flowers
    for(let ty=12;ty<25;ty++)for(let tx=0;tx<m.W;tx++){if(m.g[ty][tx]!=='g'||m.solid[ty][tx])continue;const X=tx*TS,Y=ty*TS;
      if(H(tx,ty,5)>.72){const a=X+2+Math.floor(H(tx,ty,6)*11),b=Y+3+Math.floor(H(tx,ty,7)*10);R(x,'#9a958c',a,b,2,1);R(x,'#c9c4b8',a,b-1,1,1)}
      if(H(tx,ty,8)>.8){const a=X+3+Math.floor(H(tx,ty,9)*9),b=Y+3+Math.floor(H(tx,ty,10)*9),c=['#fff6c2','#ffd1e1','#c9e4ff'][Math.floor(H(tx,ty,11)*3)];R(x,c,a,b,1,1);R(x,c,a+2,b,1,1);R(x,c,a+1,b-1,1,1);R(x,c,a+1,b+1,1,1);R(x,'#ffd35c',a+1,b,1,1)}}
    // garden where the pond was: veggie beds and a water jar
    for(let r=0;r<2;r++){R(x,'#7a4b2e',1*TS+4,15*TS+r*20,4*TS,10);R(x,'#5e3a22',1*TS+4,15*TS+r*20+8,4*TS,2);for(let i=0;i<8;i++){disc(x,1*TS+10+i*7,15*TS+r*20+3,3,i%2?'#4f9a4a':'#6fbf5a');R(x,'#2f6e36',1*TS+10+i*7,15*TS+r*20+2,1,2)}}
    disc(x,6*TS+4,16*TS+8,7,'#00000025');disc(x,6*TS+4,16*TS+4,6,'#8a4a2a');disc(x,6*TS+4,16*TS+1,5,'#a85a32');R(x,'#2f6fa6',6*TS,16*TS-3,9,2);
    // laundry line by the house
    R(x,'#6b4428',0*TS+3,12*TS-10,2,22);R(x,'#6b4428',3*TS+10,12*TS-10,2,22);
    // beach: shells, footprints, coconut stall, boats, nets, chairs
    for(let i=0;i<70;i++){const px=Math.floor(H(i,7,9)*m.W*TS),py=25*TS+3+Math.floor(H(i,8,9)*(3.6*TS)),k=H(i,9,9);if(k<.25){R(x,'#f6e0e8',px,py,2,2);R(x,'#d9a6b8',px,py+1,1,1)}else if(k<.35){R(x,'#e88a5a',px,py,1,3);R(x,'#e88a5a',px-1,py+1,3,1)}else if(k<.6){R(x,'#d2b47c',px,py,2,1)}}
    for(let i=0;i<10;i++){const px=8*TS+i*9,py=26*TS+6+(i%2)*4;R(x,'#cfae74',px,py,3,2);R(x,'#cfae74',px+1,py-2,2,1)}
    const stx=21*TS,sty=25*TS;R(x,'#00000028',stx,sty+14,48,4);R(x,'#7a4b2e',stx+2,sty-10,3,24);R(x,'#7a4b2e',stx+43,sty-10,3,24);R(x,'#a86d3c',stx,sty+2,48,12);R(x,'#c98a52',stx,sty+2,48,2);R(x,'#8a5a36',stx,sty+12,48,2);
    for(let i=0;i<6;i++){disc(x,stx+8+i*7,sty,4,'#4f9a3a');disc(x,stx+7+i*7,sty-1,2,'#7cc35e')}for(let i=0;i<4;i++){disc(x,stx+11+i*8,sty-5,4,'#5aa846');disc(x,stx+10+i*8,sty-6,2,'#8fd06a')}
    {const t=typeof LANG!=='undefined'&&LANG==='en'?'COCONUT':'DỪA TƯƠI';R(x,'#2b1d16',stx+3,sty+2,42,11);R(x,'#f4efe4',stx+4,sty+3,40,9);try{signText(x,stx+24-Math.floor(signW(t)/2),sty+6,t,'#2f6e36',null)}catch(e){x.fillStyle='#2f6e36';x.font='6px Pixel';x.textAlign='center';x.textBaseline='middle';x.fillText(t,stx+24,sty+8.5)}} // PM v3.4: crisp block letters
    for(const[a,b]of boats){const cx=a*TS+16,cy=b*TS+9;disc(x,cx,cy+5,12,'#00000025');disc(x,cx,cy,12,'#5e3a22');disc(x,cx,cy,10,'#8a5a36');disc(x,cx,cy,8,'#a8743f');for(let k=-8;k<=8;k+=3){R(x,'#7a4b2e',cx+k,cy-7,1,14)}for(let k=-6;k<=6;k+=3)R(x,'#7a4b2e',cx-8,cy+k,16,1);disc(x,cx,cy,4,'#6b4428');R(x,'#c9a06a',cx-12,cy-1,24,2)}
    const nx=29*TS,ny=27*TS;R(x,'#6b4428',nx+4,ny-16,2,30);R(x,'#6b4428',nx+36,ny-16,2,30);for(let i=0;i<34;i+=2)for(let j=0;j<20;j+=2)if((i+j)%4===0)R(x,j<10?'#3f8f9a':'#2f6e7a',nx+5+i,ny-14+j+Math.round(Math.sin(i/6)*2),1,1);
    for(const[a,b]of umbr){const ux=a*TS+8,uy=b*TS+14;R(x,'#d8d2c4',ux,uy-30,1,30);R(x,'#00000020',ux-14,uy+1,28,3);[[-10,4,'#e8443a'],[6,6,'#2f6fb5']].forEach(([o,q,c])=>{R(x,c,ux+o,uy-6,7,2);R(x,c,ux+o,uy-6,1,7);R(x,c,ux+o+6,uy-6,1,7);R(x,shade(c,.7),ux+o,uy-1,7,1)})}
    for(const[a,b]of palms){const px=a*TS+8,py=b*TS+14;disc(x,px+4,py,7,'#00000028');for(let k=0;k<30;k++){const bend=Math.round(Math.sin(k/30*1.6)*5);R(x,k%4<2?'#8a6a42':'#a88456',px-2+bend,py-k,5,1)}}
  });
  m.front.push(f=>{
    for(const[a,b]of palms){const px=a*TS+8+5,py=b*TS+14-30;const fr=[[-1,-.2],[1,-.2],[-.8,.5],[.8,.5],[-.3,-1],[.4,-.9],[0,.9]];for(const[dx,dy]of fr){for(let k=0;k<16;k++){const t=k/16,X=px+dx*k*1.1,Y=py+dy*k*.8+t*t*8;R(f,k%3?'#3f8a42':'#2f6e36',X,Y,3,2);if(k%2)R(f,'#58a64c',X+(dx>0?1:-1)*1,Y+2,2,1)}}disc(f,px,py+2,3,'#7a5a32');disc(f,px+3,py+3,2,'#6b4a28');disc(f,px-3,py+3,2,'#6b4a28')}
    for(const[a,b]of umbr){const ux=a*TS+8,uy=b*TS+14-30,cols=['#e8443a','#f4efe4'];for(let k=0;k<8;k++){f.fillStyle=cols[k%2];f.beginPath();f.moveTo(ux,uy-6);f.lineTo(ux-16+k*4,uy+3);f.lineTo(ux-12+k*4,uy+3);f.closePath();f.fill()}R(f,'#b8342c',ux-16,uy+3,32,2);R(f,'#d8d2c4',ux,uy-8,1,3)}
    // power poles and the famous tangle of wires
    const tops=poles.map(([a,b])=>[a*TS+8,b*TS+14-46]);for(const[px,py]of tops){R(f,'#6e6a62',px-2,py,4,46);R(f,'#8a867c',px-2,py,1,46);R(f,'#4a4740',px-9,py+5,18,2);R(f,'#4a4740',px-7,py+12,14,2);R(f,'#c9c4b8',px-8,py+3,2,2);R(f,'#c9c4b8',px+6,py+3,2,2)}
    R(f,'#5a5f6a',tops[1][0]+2,tops[1][1]+16,7,9);R(f,'#7a808c',tops[1][0]+3,tops[1][1]+17,5,2);
    const wire=(ax,ay,bx,by,sag,col)=>{const n=Math.max(2,Math.round(Math.abs(bx-ax)/3));for(let i=0;i<=n;i++){const t=i/n;R(f,col,Math.round(ax+(bx-ax)*t),Math.round(ay+(by-ay)*t+Math.sin(t*Math.PI)*sag),2,1)}};
    for(let i=0;i<tops.length-1;i++){const[a,b]=tops[i],[c,d]=tops[i+1];[[0,5,9,'#2a2a30'],[2,6,13,'#3a3a40'],[-3,6,7,'#2a2a30'],[1,13,10,'#33333a'],[4,13,15,'#2a2a30']].forEach(([o,dy,s,col])=>wire(a+o,b+dy,c+o,d+dy,s,col))}
    wire(tops[0][0],tops[0][1]+6,0,tops[0][1]+16,6,'#2a2a30');wire(tops[2][0],tops[2][1]+6,m.W*TS,tops[2][1]+10,8,'#2a2a30');
    wire(tops[0][0],tops[0][1]+12,5*TS+4,4*TS,5,'#33333a');wire(tops[1][0],tops[1][1]+12,12*TS,4*TS+4,6,'#33333a');wire(tops[2][0],tops[2][1]+12,23*TS,4*TS+4,5,'#33333a');
    disc(f,(tops[0][0]+tops[1][0])/2,tops[0][1]+14,3,'#2a2a30');
    // laundry
    wire(0*TS+4,12*TS-9,3*TS+11,12*TS-9,3,'#e8e2d0');[['#e8443a',8],['#2f6fb5',20],['#f4efe4',33],['#ffd35c',45]].forEach(([c,o])=>{R(f,c,o,12*TS-8+Math.round(Math.sin(o/50*Math.PI)*3),7,8);R(f,shade(c,.8),o,12*TS-1+Math.round(Math.sin(o/50*Math.PI)*3),7,1)});
  })}
// ---------- sprite polish: soft light from the top-left on every townsperson ----------
function lightPass(x,w,h){const d=x.getImageData(0,0,w,h),a=d.data,A=(i,j)=>i<0||j<0||i>=w||j>=h?0:a[(j*w+i)*4+3];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=(j*w+i)*4;if(!a[p+3])continue;let k=1;if(!A(i-1,j)||!A(i,j-1))k=1.12;else if(!A(i+1,j))k=.84;else if(!A(i,j+1))k=.9;if(k!==1){a[p]=Math.min(255,a[p]*k);a[p+1]=Math.min(255,a[p+1]*k);a[p+2]=Math.min(255,a[p+2]*k)}}x.putImageData(d,0,0)}
function nonla(x,o){const P=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};P('#e8d8a0',0,5+o,16,1);P('#d9c685',1,4+o,14,1);P('#e8d8a0',3,3+o,10,1);P('#f2e6b8',5,2+o,6,1);P('#e8d8a0',6,1+o,4,1);P('#f6edc8',7,0+o,2,1);P('#b8a468',0,6+o,16,1);P('#c9b074',4,4+o,1,1);P('#c9b074',10,3+o,1,1)}
function frames19(L){const out=[];for(let d=0;d<4;d++){out[d]=[];for(let f=0;f<3;f++){const c=document.createElement('canvas');c.width=16;c.height=33;const x=c.getContext('2d');x.translate(0,1);drawChar(x,L,d,f);if(L.nonla)nonla(x,(f===1||f===2)?1:0);x.setTransform(1,0,0,1,0,0);lightPass(x,16,33);outlineC(x,16,33,.3);out[d][f]=c}}return out}
LOOKS.p1.nonla=1;LOOKS.p4.nonla=1;
for(const k in LOOKS)FR[k]=frames19(LOOKS[k]);
// ---------- vehicles redrawn to match people (≈34 px tall with rider) ----------
const VSPR2={};
function vehSprite(kind,col,top,helm,flip,rider,skin){const key=[kind,col,top,helm,flip,rider,skin].join();if(VSPR2[key])return VSPR2[key];
  const van=kind==='van',w=van?54:38,h=34,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),P=(cl,a,b,ww,hh)=>{x.fillStyle=cl;x.fillRect(a,b,ww||1,hh||1)},sk=skin||'#e8b48a';
  const wheel=(wx,r)=>{disc(x,wx,h-5,r,'#1e1e24');disc(x,wx,h-5,r-2,'#3a3a44');disc(x,wx,h-5,1,'#b8bcc6');P('#55555f',wx-r+1,h-5,1,1)};
  if(van){P(col,2,8,46,19);P(shade(col,1.18),2,8,46,2);P(shade(col,.78),2,24,46,3);P('#cfe8f5',37,10,10,8);P('#9fc4d8',38,11,8,6);P('#f6fbff',38,11,3,2);P(shade(col,.6),35,10,1,15);P('#f4efe4',5,13,26,7);P('#e8581f',7,14,7,4);P(shade(col,.55),16,15,13,1);P(shade(col,.55),16,17,10,1);P('#ffe7a0',48,19,3,3);P('#e8443a',1,18,1,4);P('#2a2a2a',2,27,48,2);wheel(11,5);wheel(41,5);
    if(rider){P(sk,41,12,4,4);P('#2a2a34',43,13,1,1);P(helm,40,10,6,2)}}
  else{wheel(7,5);wheel(30,5);P('#8a8e98',1,27,10,2);P('#6a6e78',1,28,8,1);
    P(col,3,19,20,7);P(shade(col,1.22),4,19,18,2);P(shade(col,.72),3,25,20,1);P('#2a2a2a',5,17,13,3);P('#3a3a44',6,17,11,1);P('#1e1e24',15,25,9,2);
    P(col,23,13,6,13);P(shade(col,1.2),23,13,2,12);P(shade(col,.72),28,14,1,12);P('#9aa0aa',28,26,2,4);P('#3a3a44',25,10,6,2);P('#c9ccd4',30,9,1,3);P('#ffe7a0',29,15,3,3);P('#fff8d8',30,15,1,1);P('#e8443a',2,20,1,3);
    if(kind==='cargo'){P('#c9935a',0,6,11,11);P('#a8743f',0,6,11,1);P('#8a5a36',0,16,11,1);P('#e8581f',3,9,5,3);P('#f4efe4',4,10,3,1)}
    if(rider){const bt=shade(top,.5),bot=shade(top,.45);
      P(bot,10,16,9,3);P(bot,17,18,3,7);P('#2a2522',17,25,5,2);
      P(top,9,6,7,11);P(shade(top,.78),9,6,1,11);P(shade(top,1.15),14,7,2,9);P(top,15,8,9,3);P(shade(top,.8),15,10,9,1);P(sk,23,9,2,3);
      P(sk,11,1,7,6);P(shade(sk,.85),11,6,7,1);P('#2a2a34',16,3,1,2);P('#b5584a',17,5,1,1);
      P(helm,9,-1,9,4);P(helm,9,2,3,4);P(shade(helm,1.3),11,-1,4,1);P(shade(helm,.7),9,5,3,1);P('#9fd0ff',16,2,2,1)}}
  outlineC(x,w,h,.33);let out=c;if(flip){out=document.createElement('canvas');out.width=w;out.height=h;const y=out.getContext('2d');y.translate(w,0);y.scale(-1,1);y.drawImage(c,0,0)}VSPR2[key]=out;return out}
const SKINS=['#e8b48a','#d9a37c','#f0c49c','#c98c62','#eebf96'];
function drawVeh(v,R2){if(!v.sk)v.sk=SKINS[Math.floor(Math.random()*SKINS.length)];const sp=vehSprite(v.kind,v.col,v.top,v.helm,v.dir<0,true,v.sk),w=sp.width;cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(v.x-camX),R2(v.y-camY),R2(w/2-3),R2(3),0,0,7);cx.fill();
  cx.drawImage(sp,R2(v.x-w/2-camX),R2(v.y-32-camY),R2(w),R2(34));if(evening()){cx.fillStyle='rgba(255,232,150,.22)';const hx=v.x+v.dir*(w/2);cx.beginPath();cx.moveTo(R2(hx-camX),R2(v.y-14-camY));cx.lineTo(R2(hx+v.dir*40-camX),R2(v.y-22-camY));cx.lineTo(R2(hx+v.dir*40-camX),R2(v.y-camY));cx.closePath();cx.fill()}}
function drawMeRide(e,R2){const L=S.look||LOOKS[S.g]||LOOKS.m,sp=vehSprite('moto','#2f9a8a',L.top,'#e8443a',PL.face===3,true,L.skin);cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(R2(e.x-camX),R2(e.y-camY),R2(15),R2(3),0,0,7);cx.fill();cx.drawImage(sp,R2(e.x-19-camX),R2(e.y-32-camY),R2(38),R2(34))}
function drawParked(b,R2){const sp=vehSprite('moto','#2f9a8a','',' ',false,false);cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(b.x-camX),R2(b.y-camY),R2(14),R2(3),0,0,7);cx.fill();cx.drawImage(sp,R2(b.x-19-camX),R2(b.y-32-camY),R2(38),R2(34))}
// traffic: riders weave around people standing in the lane instead of jamming (B: 0.35 s wait, 14 px swerve)
function trafficUpdate(dt){if(CUR!=='town'||!S){VEH.length=0;return}const mw=MP().W*TS;vehT-=dt;
  if(vehT<=0){vehT=2+Math.random()*3.5;const dir=Math.random()<.5?1:-1,r=Math.random(),kind=r<.12?'van':r<.34?'cargo':'moto',x0=dir>0?-30:mw+30,L=LOOKS[['p1','p2','p3','p4','minh','tung','hang'][Math.floor(Math.random()*7)]];
    if(!VEH.some(v=>v.dir===dir&&Math.abs(v.x-x0)<60))VEH.push({kind,dir,x:x0,y:LANE[dir],v:0,off:0,tOff:0,wait:0,max:kind==='van'?46+Math.random()*12:58+Math.random()*30,col:VCOL[Math.floor(Math.random()*VCOL.length)],top:L.top,helm:VCOL[Math.floor(Math.random()*VCOL.length)],stop:0,honk:0})}
  const obs=[[PL.x,PL.y,1],...WALKERS.filter(w=>w.init).map(w=>[w.x,w.y,0]),...(CAT.init?[[CAT.x,CAT.y,0]]:[]),...PETS.filter(p=>p.init).map(p=>[p.x,p.y,0])];
  for(const v of VEH){const lane=LANE[v.dir],len=v.kind==='van'?30:22;v.off=v.off||0;v.tOff=v.tOff||0;
    let near=null;for(const o of obs){const dx=(o[0]-v.x)*v.dir;if(dx>-6&&dx<len+26&&Math.abs(o[1]-(lane+v.off))<11){near=o;break}}
    const carAhead=VEH.some(o=>o!==v&&o.dir===v.dir&&(o.x-v.x)*v.dir>0&&(o.x-v.x)*v.dir<(o.kind==='van'||v.kind==='van'?52:40)&&Math.abs(o.y-v.y)<10);
    if(near){v.wait+=dt;if(v.wait>.35){const up=near[1]>=lane;v.tOff=up?-15:13;if(lane+v.tOff<10*TS+2)v.tOff=10*TS+2-lane;if(lane+v.tOff>12*TS-2)v.tOff=12*TS-2-lane}if(near[2]){v.stop+=dt;if(v.stop>.9&&!v.honk){v.honk=1;sfx('honk')}}}
    else{v.stop=0;if(!obs.some(o=>{const dx=(o[0]-v.x)*v.dir;return dx>-40&&dx<40&&Math.abs(o[1]-lane)<14})){v.tOff=0;v.wait=0}}
    v.off+=(v.tOff-v.off)*Math.min(1,dt*5);v.y=lane+v.off;
    const squeeze=v.wait>2.5,blocked=carAhead||(!squeeze&&near&&Math.abs(near[1]-v.y)<10),slow=squeeze?.35:Math.abs(v.off)>3?.6:1;
    v.v+=((blocked?0:v.max*slow)-v.v)*Math.min(1,dt*(blocked?7:1.6));v.x+=v.v*v.dir*dt}
  VEH=VEH.filter(v=>v.x>-80&&v.x<mw+80)}
// ---------- dogs and cats ----------
const PETS=[{k:'mun',kind:'cat',a:'#26232b',b:'#f4f1ea',home:[3,13],r:5,name:'Mun'},{k:'tam',kind:'cat',a:'#f4f1ea',b:'#e8a35a',c:'#2a2522',home:[24,9],r:4,name:'Tam Thể'},
 {k:'vang',kind:'dog',a:'#d9a05a',b:'#f0cf98',ear:'up',home:[12,16],r:7,name:'Vàng'},{k:'dom',kind:'dog',a:'#f4f1ea',b:'#2a2a2a',ear:'flop',spots:1,home:[19,26],r:8,name:'Đốm'},
 {k:'lu',kind:'dog',a:'#8a5a3a',b:'#b07a52',ear:'flop',small:1,fluff:1,home:[9,19],r:5,name:'Lu'}].map(p=>Object.assign(p,{map:'town',x:0,y:0,path:[],wait:1+Math.random()*3,dir:2,t:0,mode:'idle',init:false,mt:0}));
const PSPR={};
function petSprite(p,f){const key=p.k+f;if(PSPR[key])return PSPR[key];const dog=p.kind==='dog',w=dog?22:18,h=dog?16:13,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),P=(cl,a,b,ww,hh)=>{x.fillStyle=cl;x.fillRect(a,b,ww||1,hh||1)},A=p.a,B=p.b,AD=shade(A,.78),AL=shade(A,1.15),E='#1a1418';
  if(f==='sleep'){if(dog){P(A,3,8,15,6);P(AL,4,8,12,1);P(AD,3,13,15,1);P(A,14,6,6,6);P(AD,15,6,3,2);P(E,16,9,2,1);P(B,6,12,6,1);P(A,1,10,3,3)}else{P(A,3,6,12,6);P(AL,4,6,9,1);P(AD,3,11,12,1);P(A,11,4,5,5);P(A,11,3,1,1);P(A,15,3,1,1);P(E,13,6,2,1);P(A,1,8,3,3);P(A,2,11,9,1);if(p.c)P(p.c,6,7,3,2);P(B,8,9,3,2)}}
  else if(f==='sit'){if(dog){P(A,6,6,9,8);P(AL,7,6,6,1);P(B,10,8,4,5);P(A,12,1,7,7);P(AL,13,1,4,1);P(B,16,4,4,3);P(E,19,4,1,1);P(E,15,3,1,1);P(p.ear==='up'?A:AD,p.ear==='up'?12:11,p.ear==='up'?0:2,2,p.ear==='up'?2:4);P(A,7,13,3,2);P(A,12,13,3,2);P(A,3,11,4,2)}else{P(A,5,5,8,7);P(AL,6,5,5,1);P(B,9,7,3,4);P(A,9,0,7,6);P(A,9,-1,2,2);P(A,14,-1,2,2);P(B,12,3,3,2);P(E,11,2,1,1);P(E,14,2,1,1);P(A,6,11,2,2);P(A,10,11,2,2);P(A,2,7,3,5);P(A,1,5,2,3);if(p.c)P(p.c,6,6,3,3)}}
  else{const st=f===1?1:0;if(dog){const s=p.small?.85:1;P(A,4,5,12,6);P(AL,5,5,10,1);P(B,6,9,8,2);P(AD,4,10,12,1);if(p.spots){P(B,7,6,3,2);P(B,12,7,2,2);P(B,15,3,2,2)}
      P(A,14,2,6,6);P(AL,15,2,4,1);P(p.spots?A:B,18,5,4,3);P(E,21,5,1,1);P(E,17,3,1,1);if(p.ear==='up'){P(A,14,0,2,2);P(AD,14,1,1,1)}else{P(AD,14,2,2,5)}
      P(AD,5,11,2,4-st);P(A,8,11,2,3+st);P(AD,12,11,2,4-st);P(A,14,11,2,3+st);const tw=f===1?-1:0;P(A,1,2+tw,2,2);P(A,2,4+tw,2,2);P(A,3,5,2,1);if(p.fluff){P(AL,4,4,2,1);P(AL,9,4,2,1);P(AL,15,1,2,1)}}
    else{P(A,3,4,11,5);P(AL,4,4,8,1);P(B,6,7,6,2);P(AD,3,8,11,1);if(p.c){P(p.c,5,4,3,2);P(p.c,10,5,2,2)}if(p.b&&!p.c)P(p.b,11,6,2,3);
      P(A,12,1,5,5);P(A,12,0,1,1);P(A,16,0,1,1);P(B,14,3,3,2);P('#8fd06a',13,2,1,1);P('#8fd06a',15,2,1,1);P('#f08a9a',16,4,1,1);
      P(AD,4,9,1,3-st);P(A,6,9,1,2+st);P(AD,10,9,1,3-st);P(A,12,9,1,2+st);P(A,1,2,2,4);P(A,0,0,2,3)}}
  outlineC(x,w,h,.35);PSPR[key]=c;return c}
function petsUpdate(dt){if(CUR!=='town'||!S||UI)return;for(const p of PETS){
  if(!p.init){let [a,b]=p.home;for(let r=0;r<4&&!townOK(a,b);r++){a+=1}placeOn(p,a,b);p.init=true}
  const dp=Math.hypot(PL.x-p.x,PL.y-p.y);
  if(dp<18&&!p.greet){p.greet=G.month;p.mode='sit';p.path=[];p.wait=3;p.dir=PL.x>p.x?2:3;try{emote('heart',p,1.6);sfx(p.kind==='dog'?'woof':'meow')}catch(e){}}
  if(dp>70&&p.greet&&p.greet!==G.month)p.greet=0;
  if(p.path.length){stepTo(p,p.kind==='dog'?(p.small?30:38):24,dt);p.mode='walk';if(Math.abs((p.path[0]?p.path[0][0]*TS+8:p.x)-p.x)>1)p.dir=(p.path[0][0]*TS+8)>p.x?2:3;continue}
  p.walking=false;if(p.wait>0){p.wait-=dt;continue}
  const r=Math.random();if(p.kind==='dog'&&dp<60&&r<.45){const tx=Math.floor(PL.x/TS),ty=Math.floor(PL.y/TS);p.path=smoothPath(p,townRoute(Math.floor(p.x/TS),Math.floor(p.y/TS),tx,ty).slice(0,10,).slice(0,-1));p.wait=1.5;continue}
  if(r<(p.kind==='cat'?.35:.15)&&![10,11].includes(Math.floor(p.y/TS))){p.mode=Math.random()<.5?'sleep':'sit';p.wait=4+Math.random()*7;continue}
  let tx=p.home[0]+Math.round((Math.random()*2-1)*p.r),ty=p.home[1]+Math.round((Math.random()*2-1)*p.r);
  if([10,11].includes(ty))ty+=ty===10?-2:2;if(townOK(tx,ty)){p.path=smoothPath(p,townRoute(Math.floor(p.x/TS),Math.floor(p.y/TS),tx,ty).slice(0,24));p.mode='walk'}p.wait=1+Math.random()*3}}
function petEnts(){return CUR==='town'&&S?PETS.filter(p=>p.init).map(p=>({k:'pet',p,x:p.x,y:p.y})):[]}
function drawPet(p,R2,ts){const f=p.mode==='walk'&&p.walking!==false&&p.path.length?(Math.floor(ts/140)%2):p.mode==='sleep'?'sleep':p.mode==='sit'?'sit':(p.kind==='dog'&&Math.floor(ts/300)%2?1:0);
  const sp=petSprite(p,f),w=sp.width,h=sp.height,sc=p.small?.82:1,ww=w*sc,hh=h*sc;cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(p.x-camX),R2(p.y-camY),R2(ww/2-2),R2(2),0,0,7);cx.fill();
  cx.save();const X=R2(p.x-camX),Y=R2(p.y-hh-camY+1);if(p.dir===3){cx.translate(X,0);cx.scale(-1,1);cx.drawImage(sp,R2(-ww/2),Y,R2(ww),R2(hh))}else cx.drawImage(sp,X-R2(ww/2),Y,R2(ww),R2(hh));cx.restore();
  if(p.mode==='sleep'&&Math.floor(ts/900)%3===0){cx.fillStyle='#fff';cx.font=`${R2(6)}px Pixel`;cx.fillText('z',R2(p.x+6-camX),R2(p.y-hh-4-camY-(ts%900)/300))}}
{const _s=sfx;sfx=function(k){if(k==='woof'||k==='meow'){try{if(!SND.on.sfx||!audInit())return;const c=SND.ctx,t=c.currentTime+.01,d=SND.s;if(k==='woof'){tone(d,190,t,.09,'square',.07,.003,.05);tone(d,150,t+.13,.11,'square',.07,.003,.06)}else{const o=tone(d,780,t,.28,'triangle',.07,.02,.15);o.frequency.linearRampToValueAtTime(560,t+.28)}}catch(e){}return}return _s(k)}}
function petItem(p){return{id:'pet',lab:(LANG==='vi'?'Vuốt ve ':'Pet ')+p.name,map:'town',tiles:[[Math.floor(p.x/TS),Math.floor(p.y/TS)]],cx:p.x,cy:p.y-6,r:22,fn:()=>{p.path=[];p.mode='sit';p.wait=4;p.dir=PL.x>p.x?2:3;emote('heart',p,1.6);sfx(p.kind==='dog'?'woof':'meow');S.flags.petN=(S.flags.petN||0)+1;toast(PETL()[p.kind][Math.floor(Math.random()*3)].replace('{n}',p.name))}}}
const PETL=()=>LANG==='vi'?{cat:['{n} dụi đầu vào tay bạn. Grừ grừ…','{n} lăn ra cho bạn gãi bụng.','{n} nheo mắt, rồi ngủ tiếp.'],dog:['{n} vẫy đuôi tít mù!','{n} đưa chân xin bắt tay.','{n} chạy vòng quanh bạn, sủa một tiếng.']}:{cat:['{n} rubs against your hand. Purr…','{n} rolls over for a belly rub.','{n} squints at you, then goes back to sleep.'],dog:['{n} wags like crazy!','{n} offers a paw.','{n} runs a circle around you and barks once.']};
{const _n=near;near=function(){const it=_n();if(CUR!=='town')return it;let best=null,bd=19;for(const p of PETS){if(!p.init)continue;const d=Math.hypot(p.x-PL.x,p.y-PL.y);if(d<bd){bd=d;best=p}}if(best&&(!it||it.to||it.id==='life'))return petItem(best);return it}}
WALK_WP.push([9,27],[21,27],[27,26],[4,26],[15,24]);
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{drawSea19(ts)}catch(e){}}}
{const _l=lifeUpdate;lifeUpdate=function(dt){_l(dt);try{petsUpdate(dt)}catch(e){}}}
// parked scooters baked into the town (same size as the moving ones); self-contained for bake time
function moto(x,tx,ty,c){const X=tx*TS-11,Y=ty*TS-17,P=(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(X+a,Y+b,w||1,h||1)};x.fillStyle='#00000030';x.fillRect(X+3,Y+30,32,3);
  const wh=wx=>{disc(x,X+wx,Y+29,5,'#1e1e24');disc(x,X+wx,Y+29,3,'#3a3a44');disc(x,X+wx,Y+29,1,'#b8bcc6')};wh(7);wh(30);P('#8a8e98',1,27,10,2);
  P(c,3,19,20,7);P(shade(c,1.22),4,19,18,2);P(shade(c,.72),3,25,20,1);P('#2a2a2a',5,17,13,3);P('#3a3a44',6,17,11,1);P('#1e1e24',15,25,9,2);P(c,23,13,6,13);P(shade(c,1.2),23,13,2,12);P(shade(c,.72),28,14,1,12);P('#9aa0aa',28,26,2,4);P('#3a3a44',25,10,6,2);P('#c9ccd4',30,9,1,3);P('#ffe7a0',29,15,3,3);P('#e8443a',2,20,1,3)}
// sea: foam on the shore, drifting fishing boats
function drawSea19(ts){if(CUR!=='town')return;const m=MP();if(m.H<30)return;const R2=v=>Math.round(v*SC),sy=29*TS,w=m.W*TS;
  for(let px=0;px<w;px+=3){const k=Math.sin(px/23+ts/700)*2+Math.sin(px/7+ts/400),y=sy+1+k;cx.fillStyle='rgba(255,255,255,.75)';cx.fillRect(R2(px-camX),R2(y-camY),R2(3),R2(1.2));if((px/3)%4<2){cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(R2(px-camX),R2(y+3+Math.sin(px/11+ts/500)-camY),R2(3),R2(1))}}
  cx.fillStyle='rgba(210,185,130,.35)';for(let px=0;px<w;px+=4){const y=sy-3+Math.sin(px/19+ts/700)*1.5;cx.fillRect(R2(px-camX),R2(y-camY),R2(4),R2(2))}
  for(let i=0;i<2;i++){const bx=((ts/1000)*(6+i*3)+i*260)%(w+120)-60,by=(31.6+i*1.3)*TS+Math.sin(ts/600+i)*1.5,X=R2(bx-camX),Y=R2(by-camY),P=(c,a,b,ww,hh)=>{cx.fillStyle=c;cx.fillRect(X+R2(a),Y+R2(b),R2(ww),R2(hh))};
    P('#00000022',-14,4,30,2);P(i?'#2f6fb5':'#3f9a5a',-14,-2,28,5);P('#e8443a',-14,-2,28,1);P('#f4efe4',-10,1,20,1);P('#6b4428',-1,-18,1,16);P('#f4efe4',0,-17,9,11);P('#e8e2d0',0,-7,9,1);P('#2a2a30',-12,-1,2,2)}}
// ---------- English mode: Vietnamese names without tone marks (DOM text + canvas text) ----------
const DT=new Map();function deTone(s){if(typeof s!=='string'||!/[^\x00-\x7F]/.test(s))return s;if(/caf[éÉ]|CAFÉ/.test(s)&&!/[^\x00-\x7FéÉ]/.test(s))return s;let r=DT.get(s);if(r!=null)return r;r=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').normalize('NFC');if(DT.size>4000)DT.clear();DT.set(s,r);return r}
function deToneNode(n){if(LANG!=='en')return;if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest('[data-l],textarea,script,style,[data-raw]'))return;const v=n.nodeValue,r=deTone(v);if(r!==v)n.nodeValue=r;return}if(n.nodeType===1&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)){const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode()))deToneNode(t)}}
new MutationObserver(ms=>{if(LANG!=='en')return;for(const m of ms){if(m.type==='characterData')deToneNode(m.target);else m.addedNodes.forEach(deToneNode)}}).observe(document.body,{subtree:true,childList:true,characterData:true});
{const P=CanvasRenderingContext2D.prototype,f=P.fillText,s=P.strokeText;P.fillText=function(t,...a){return f.call(this,LANG==='en'?deTone(String(t)):t,...a)};P.strokeText=function(t,...a){return s.call(this,LANG==='en'?deTone(String(t)):t,...a)}}
// ---------- store name (asked on day 1) ----------
for(const L of['vi','en'])for(const c in ST[L].catW){const W=ST[L].catW[c],f=W.shop;W.shop=n=>S&&S.shopName?S.shopName:f(n)}
const N19={vi:{t:'🏪 Đặt tên cho shop',p:'Tên này hiện trên sàn, trong đánh giá và tin nhắn của khách. Sau này đổi được trong app Shop.',ok:'Lưu tên shop',sug:'Gợi ý:',saved:n=>`Shop "${n}" đã lên sàn!`,edit:'✏️ Đổi tên'},en:{t:'🏪 Name your shop',p:'Buyers see this name on the marketplace, in reviews and in chats. You can change it later in the Shop app.',ok:'Save shop name',sug:'Ideas:',saved:n=>`"${n}" is now open on the marketplace!`,edit:'✏️ Rename'}};
function shopNameAsk(done){const t=N19[LANG],nm=LANG==='en'?deTone(S.name):S.name,short=nm.trim().split(/\s+/).pop(),w={beauty:['Beauty','Xinh'],fashion:['Closet','Style'],pet:['Pet','Boss'],life:['Home','Nhà']}[catOf()],
  sug=LANG==='vi'?[`${short} ${w[0]}`,`Nhà ${short}`,`Tiệm ${w[1]} ${short}`]:[`${short} ${w[0]}`,`${short}'s Corner`,`Little ${short} ${w[0]}`],def=S.shopName||ST[LANG].catW[catOf()].shop(nm);
  sheet(`<div class="dtext"><p><b>${t.t}</b></p><p class="p">${t.p}</p><input id="snm" maxlength="24" value="${def.replace(/"/g,'&quot;')}" style="width:100%;box-sizing:border-box;font:18px 'Body',system-ui;padding:8px;border:2px solid #c9a06a;border-radius:8px;background:#fffaf0">
   <p class="small" style="margin:8px 0 4px">${t.sug}</p><div class="sgrp">${sug.map(s=>`<button class="sopt" data-s="${s.replace(/"/g,'&quot;')}">${s}</button>`).join('')}</div><div class="btns"><button class="go" id="snok">${t.ok}</button></div></div>`,'dlg');
  document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{$('snm').value=b.dataset.s;sfx('tick')});
  $('snok').onclick=()=>{const v=$('snm').value.replace(/[<>]/g,'').trim().slice(0,24);if(v)S.shopName=v;sfx('great');closeSheet();toast(t.saved(S.shopName||def));track('shopname');save();done&&done()}}
function storyBeat19(m,once){if(S.y2)return false;if(m===1&&!S.shopName&&once('nameShop')){shopNameAsk(beat);return true}return false}
// ---------- pixel product art ----------
const PICON={};
function prodIcon(key){if(PICON[key])return PICON[key];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),P=(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(a,b,w||1,h||1)};
  const bottle=(body,cap,lab,w,h,neck)=>{const X=16-w/2,Y=30-h;P(cap,X+w/2-neck/2,Y-5,neck,5);P(shade(cap,1.25),X+w/2-neck/2,Y-5,1,5);P(body,X,Y,w,h);P(shade(body,1.2),X+1,Y+1,2,h-2);P(shade(body,.8),X+w-2,Y,2,h);P(lab,X+2,Y+Math.round(h*.35),w-4,Math.round(h*.35));P(shade(lab,.75),X+3,Y+Math.round(h*.45),w-6,1)};
  const shirt=(col,hood,long)=>{P(col,7,8,18,20);P(col,2,8,6,long?18:8);P(col,24,8,6,long?18:8);P(shade(col,1.2),8,9,3,18);P(shade(col,.78),22,8,3,20);P(shade(col,.7),12,7,8,3);if(hood){P(shade(col,.85),10,3,12,6);P(shade(col,.6),13,5,6,3);P('#f4efe4',15,12,1,5);P('#f4efe4',17,12,1,5)}};
  switch(key){
   case'sunscreen':{P('#f4efe4',9,8,14,21);P('#ffffff',10,9,3,19);P('#d8d2c4',20,8,3,21);P('#f28a3a',9,4,14,4);P('#ffb066',10,4,4,2);P('#f28a3a',11,15,10,8);P('#ffd35c',13,17,6,4);P('#c9c4b8',9,28,14,2);break}
   case'micellar':bottle('#f8c8d8','#f4efe4','#ffffff',12,22,6);break;
   case'liptint':{P('#3a2a34',13,10,6,19);P('#5a4454',14,11,2,17);P('#e8445a',13,4,6,7);P('#ff7a8a',14,5,2,4);P('#c0c0c8',12,9,8,2);break}
   case'serum':bottle('#c9822a','#2a2a2a','#f4efe4',12,17,4);P('#2a2a2a',14,3,4,5);P('#f4efe4',15,1,2,3);break;
   case'uvhoodie':shirt('#6fbf8a',1,1);break;case'tee':shirt('#4b8fd6',0,0);P('#f4efe4',12,14,8,6);P('#e85b3a',13,15,6,4);break;
   case'trousers':{P('#d8c39a',8,4,16,6);P('#d8c39a',8,9,7,21);P('#d8c39a',17,9,7,21);P(shade('#d8c39a',1.15),9,10,2,19);P(shade('#d8c39a',.78),22,9,2,21);P('#8a6a3a',8,4,16,2);P('#5e3a22',15,6,2,2);break}
   case'windbreaker':shirt('#2f4f7a',0,1);P('#c9ccd4',15,8,2,20);P('#e8443a',7,16,18,2);break;
   case'litter':case'kibble':{const col=key==='litter'?'#7a9a5a':'#e8a54b';P(col,6,6,20,24);P(shade(col,1.2),7,7,3,22);P(shade(col,.78),23,6,3,24);P(shade(col,.6),6,4,20,3);P('#f4efe4',9,13,14,10);
     if(key==='kibble'){P('#2a2a2a',12,17,8,1);P('#2a2a2a',11,16,1,3);P('#2a2a2a',20,16,1,3)}else{disc(x,16,18,3,'#e8a35a');P('#e8a35a',13,14,2,2);P('#e8a35a',17,14,2,2)}break}
   case'shampoo':bottle('#7fd6c9','#2f6fb5','#ffffff',14,20,6);disc(x,16,19,2,'#2f6fb5');P('#2f6fb5',13,16,1,1);P('#2f6fb5',18,16,1,1);break;
   case'fountain':{P('#e8e2d0',6,14,20,15);P('#ffffff',7,15,3,13);P('#c9c4b8',23,14,3,15);P('#7fc8f0',8,10,16,5);P('#b8e2f8',10,11,5,2);P('#7fc8f0',15,5,2,6);P('#b8e2f8',14,4,4,2);P('#3f9a5a',12,22,8,2);break}
   case'fan':{disc(x,16,12,9,'#f4efe4');disc(x,16,12,7,'#9fd0ff');for(let a=0;a<3;a++){const t=a*2.1;P('#ffffff',16+Math.round(Math.cos(t)*4)-1,12+Math.round(Math.sin(t)*4)-1,3,3)}disc(x,16,12,2,'#2f6fb5');P('#f4efe4',14,20,4,10);P('#ee7fac',14,24,4,2);break}
   case'tumbler':{P('#3f9a5a',10,6,12,23);P(shade('#3f9a5a',1.25),11,7,3,21);P(shade('#3f9a5a',.75),19,6,3,23);P('#c9ccd4',9,3,14,4);P('#e8e2d0',10,3,4,1);P('#2a2a2a',22,4,3,2);break}
   case'candle':{P('#d9c6a8',9,12,14,17);P('#f4e8d0',10,13,3,15);P('#b8a488',20,12,3,17);P('#8a6a3a',9,12,14,2);P('#2a2a2a',16,8,1,4);P('#ffb02e',15,3,3,5);P('#fff3b0',16,5,1,2);P('#f08a9a',11,19,10,5);break}
   case'storagebox':{P('#c9e0f6',4,16,24,13);P('#e8f2fc',5,17,4,11);P('#8fb8de',4,16,24,2);P('#f6c9a8',7,5,18,11);P('#fde4cf',8,6,4,9);P('#e0a882',7,5,18,2);P('#3a3a44',14,10,4,2);P('#3a3a44',14,22,4,2);break}
   default:{P('#c9935a',6,8,20,20);P('#a8743f',6,8,20,3);P('#e8581f',13,12,6,4)}}
  outlineC(x,32,32,.4);return PICON[key]=c.toDataURL()}
// ---------- the shop as buyers see it + product page ----------
const SV={vi:{tabP:'Sản phẩm',tabR:'Đánh giá',resp:'Phản hồi chat',online:'Online 5 phút trước',fol:'Người theo dõi',soldS:'Đã bán',detail:'Chi tiết sản phẩm',stock:n=>`Còn ${n} sản phẩm`,out:'Hết hàng',ship:'🚚 Giao từ TP.HCM · 1–3 ngày',free:'Miễn phí vận chuyển (đơn sale)',vx:'🎟 Voucher Xtra: giảm thêm cho khách',sale:c=>`🔥 Đang tham gia ${c}`,desc:'Mô tả',revT:'Đánh giá sản phẩm',all:n=>`Xem tất cả (${n})`,chat:'💬 Chat',cart:'Thêm vào giỏ',buy:'Mua ngay',mine:'Đây là shop của bạn đó 😄',see:'Xem shop',reply:'Phản hồi của shop',vName:'Phân loại: ',noRev:'Chưa có đánh giá.',tipP:'Số đã bán, sao và đánh giá thay đổi theo cách bạn bán hàng mỗi tháng.',
  descs:{beauty:['✔ Hàng có hóa đơn nhập, hạn dùng trên 12 tháng','✔ Đóng gói chống sốc, bọc chống nước','✔ Đổi trả 7 ngày nếu lỗi do shop'],fashion:['✔ Chất vải đúng mô tả, có bảng size','✔ Ảnh shop tự chụp','✔ Đổi size trong 7 ngày'],pet:['✔ Hàng có hóa đơn nhập, còn hạn dài','✔ Đóng gói kín, không rách bao','✔ Tư vấn chọn loại hợp với bé'],life:['✔ Hàng đúng mô tả, đã kiểm tra trước khi gửi','✔ Bảo hành 7 ngày nếu lỗi','✔ Đóng gói chống sốc']},
  R:{5:['Hàng y hình, gói kỹ lắm. Shop tư vấn nhiệt tình.','Giao nhanh, dùng thích, sẽ ủng hộ tiếp.','Mua lần thứ ba rồi, chưa thất vọng lần nào.','Đóng gói cẩn thận, có cả thiệp cảm ơn dễ thương.','Giá hợp lý, chất lượng ổn so với tiền.'],4:['Hàng ổn, giao hơi chậm chút.','Dùng được, hộp hơi móp nhẹ.','Ổn trong tầm giá. Shop trả lời tin nhắn nhanh.'],3:['Bình thường, không như mong đợi lắm.','Hàng tạm được, giao hơi lâu.'],2:['Giao trễ 4 ngày, nhắn shop mới trả lời.','Hộp móp, hơi khác hình.'],1:['Hàng không giống mô tả.','Giao sai phân loại, nhắn shop chưa thấy trả lời.']},
  sp:{hang:['Hộp móp méo, giao trễ. Thất vọng.','Shop gửi hộp mới và xin lỗi đàng hoàng. Sửa lại 5 sao, sẽ mua tiếp!'],instr:'Dùng không được, phí tiền.',fake:['HÀNG GIẢ!!! đừng mua','lừa đảo','1 sao cho biết']}},
 en:{tabP:'Products',tabR:'Reviews',resp:'Chat reply rate',online:'Online 5 min ago',fol:'Followers',soldS:'sold',detail:'Product details',stock:n=>`${n} in stock`,out:'Sold out',ship:'🚚 Ships from Ho Chi Minh City · 1–3 days',free:'Free shipping (sale orders)',vx:'🎟 Voucher Xtra: extra discount for buyers',sale:c=>`🔥 Joining ${c}`,desc:'Description',revT:'Product reviews',all:n=>`See all (${n})`,chat:'💬 Chat',cart:'Add to cart',buy:'Buy now',mine:'This is your own shop 😄',see:'View shop',reply:'Seller reply',vName:'Variant: ',noRev:'No reviews yet.',tipP:'Units sold, stars and reviews change with how you run the shop each month.',
  descs:{beauty:['✔ Invoiced stock, 12+ months before expiry','✔ Shock-proof, waterproof packing','✔ 7-day returns if it\'s our fault'],fashion:['✔ Fabric as described, size chart included','✔ Photos taken by the shop','✔ Size exchange within 7 days'],pet:['✔ Invoiced stock with long expiry','✔ Sealed packing, no torn bags','✔ We help you choose for your pet'],life:['✔ As described, checked before shipping','✔ 7-day warranty for defects','✔ Shock-proof packing']},
  R:{5:['Exactly like the photos, packed really well.','Fast delivery, love it, will buy again.','Third time buying here, never disappointed.','Careful packing and a cute thank-you card.','Fair price, good quality for the money.'],4:['Good item, delivery a bit slow.','Works fine, box slightly dented.','Fine for the price. Quick replies in chat.'],3:['Okay, not quite what I expected.','Acceptable, delivery took a while.'],2:['4 days late, the shop only replied after I asked.','Dented box, a bit different from the photo.'],1:['Not as described.','Wrong variant, no reply from the shop yet.']},
  sp:{hang:['Dented box and late delivery. Disappointed.','The shop sent a new one and apologised properly. Changed to 5 stars, will buy again!'],instr:'Doesn\'t work. Waste of money.',fake:['FAKE!!! don\'t buy','scam','1 star just because']}}};
const SVx=()=>SV[LANG];
const hsh=(a,b)=>{let h=0;const s=a+'|'+b;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return(h%10000)/10000};
const fmtK=n=>n>=1000?(Math.round(n/100)/10).toLocaleString(LANG==='vi'?'vi-VN':'en-US')+'k':String(Math.round(n));
const soldOf=k=>G.hist.reduce((a,h)=>a+((h.rows||[]).find(r=>r.key===k)||{sold:0}).sold,0);
const starAvg=()=>Math.max(1,Math.min(5,5-.5*Math.pow(Math.max(0,100-G.rating)/30,1.3)));
const USERS=['ng***h','tr***2','m***y','ha***9','b***n','th***t','k***a','l***7','ph***c','du***g','an***1','vy***o'];
function reviewsOf(i){const p=G.prods[i],v=SVx(),av=starAvg(),n=Math.max(0,Math.round(p.reviews||0)),out=[],F=S.flags;
  if(i===0){if(F.fakeHit&&!F.fakeDone)v.sp.fake.forEach((t,k)=>out.push({u:['xx***1','qq***9','zz***0'][k],s:1,t,m:5}));
    if(F.instr)out.push({u:'lo***n',s:2,t:v.sp.instr,m:6});if(F.hangN)out.push(F.hangFan?{u:'ha***g',s:5,t:v.sp.hang[1],m:10}:{u:'ha***g',s:1,t:v.sp.hang[0],m:4})}
  for(let k=0;k<Math.min(n,12);k++){const h=hsh(p.key,k),s=Math.max(1,Math.min(5,Math.round(av+(h-.5)*2.6+.3))),pool=v.R[s];out.push({u:USERS[Math.floor(hsh(p.key,k+50)*USERS.length)],s,t:pool[Math.floor(hsh(p.key,k+99)*pool.length)],m:Math.max(1,G.month-1-Math.floor(k/3))})}
  return out.sort((a,b)=>b.m-a.m)}
function starBar(s){return `<span class="sv-st">${'★'.repeat(Math.round(s))}<i>${'★'.repeat(5-Math.round(s))}</i></span>`}
function priceOf(i){const p=G.prods[i],d=D.prods[i]||{},pm=d.promo||0,base=d.price||refPrice(G,p);return{base,pm,pr:Math.round(base*(1-pm)/1000)*1000}}
function shopView(tab){const v=SVx(),c=catOf(),name=ST[LANG].catW[c].shop(S.name),tot=G.hist.reduce((a,h)=>a+h.sold,0),av=starAvg(),camp=CAMP[cal()],join=!!(camp&&D.join),col={beauty:'#e8708f',fashion:'#4b7fd6',pet:'#e8a54b',life:'#3f9a7a'}[c];
  const live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=G.month);
  const grid=live.map(([p,i])=>{const{base,pm,pr}=priceOf(i);return`<button class="sv-card" data-pi="${i}"><div class="sv-img" style="background:${['#fde4cf','#dcebfa','#e2f3d8','#f6e2f6'][i%4]}"><img src="${prodIcon(p.key)}" alt="">${pm?`<em>−${Math.round(pm*100)}%</em>`:''}${p.stock<=0?`<span class="sv-out">${v.out}</span>`:''}${G.mall?'<b class="sv-mall">Mall</b>':''}</div><div class="sv-inf"><p>${pn(p.key)}</p><div><b>${money(pr)}</b>${pm?` <s>${money(base)}</s>`:''}</div><small>★ ${av.toFixed(1)} · ${v.soldS==='sold'?fmtK(soldOf(p.key))+' sold':'Đã bán '+fmtK(soldOf(p.key))}</small></div></button>`}).join('');
  const revs=tab==='r'?reviewsOf(0).slice(0,8).map(revHtml).join('')||`<p class="sv-empty">${v.noRev}</p>`:'';
  sheet(`<div class="phone sv"><div class="pbar"><span>9:41</span><span>📶 🔋</span></div>
   <div class="sv-ban" style="background:linear-gradient(135deg,${col},${shade(col,.7)})"><img class="sv-av" src="${purl('me')}" alt=""><div class="sv-hd"><b>${name}${G.mall?' <span class="mallb">Mall</span>':''}</b><small>${v.online}</small><button class="sv-edit" id="svn">${N19[LANG].edit}</button></div></div>
   <div class="sv-stats"><div><b>${av.toFixed(1)} ★</b><small>${v.tabR}</small></div><div><b>${fmtK(tot)}</b><small>${v.soldS==='sold'?'Sold':'Đã bán'}</small></div><div><b>${fmtK(80+Math.round(tot*.3))}</b><small>${v.fol}</small></div><div><b>${Math.min(99,90+Math.round(G.rating/12))}%</b><small>${v.resp}</small></div></div>
   ${D.vx||join?`<div class="sv-vou">${D.vx?`<span>${v.vx}</span>`:''}${join?`<span>${v.sale(camp[0])}</span>`:''}</div>`:''}
   <div class="sv-tabs"><button data-t="p" class="${tab!=='r'?'on':''}">${v.tabP} (${live.length})</button><button data-t="r" class="${tab==='r'?'on':''}">${v.tabR} (${fmtK(G.prods.reduce((a,p)=>a+(p.reviews||0),0))})</button></div>
   ${tab==='r'?`<div class="sv-revs">${revs}</div>`:`<div class="sv-grid">${grid}</div>`}<p class="sv-tip">${STx.shopV.tip}</p><div class="btns"><button class="go" id="pok">${T.close}</button></div></div>`,'panel phonewrap');
  $('pok').onclick=()=>{sfx('click');closeSheet()};$('svn').onclick=()=>shopNameAsk(()=>shopView());document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{sfx('tick');shopView(b.dataset.t)});document.querySelectorAll('[data-pi]').forEach(b=>b.onclick=()=>{sfx('click');productPage(+b.dataset.pi)})}
function revHtml(r){return`<div class="sv-rev"><div class="sv-ru"><i>${r.u[0].toUpperCase()}</i><b>${r.u}</b>${starBar(r.s)}</div><p>${r.t}</p><small>${T.month(moy(r.m),Math.ceil(r.m/12))}</small></div>`}
function productPage(i){const v=SVx(),p=G.prods[i],c=catOf(),{base,pm,pr}=priceOf(i),av=starAvg(),sold=soldOf(p.key),revs=reviewsOf(i),n=Math.max(revs.length,Math.round(p.reviews||0)),camp=CAMP[cal()],join=!!(camp&&D.join);
  const sr=reviewsOf(i).filter(r=>r.s<=2&&r.u.includes('*')&&!USERS.includes(r.u)),dist=[5,4,3,2,1].map(s=>{let k=0;for(let j=0;j<60;j++){const h=hsh(p.key,j);if(Math.max(1,Math.min(5,Math.round(av+(h-.5)*2.6+.3)))===s)k++}k+=3*sr.filter(r=>r.s===s).length;return[s,k/(60+3*sr.length)]});
  sheet(`<div class="phone sv"><div class="pbar"><span>9:41</span><span>📶 🔋</span></div><div class="sv-top"><button class="mini" id="svb">◂</button><b>${v.detail}</b></div>
   <div class="sv-big" style="background:${['#fde4cf','#dcebfa','#e2f3d8','#f6e2f6'][i%4]}"><img src="${prodIcon(p.key)}" alt="">${pm?`<em>−${Math.round(pm*100)}%</em>`:''}</div>
   <div class="sv-sec"><div class="sv-pr"><b>${money(pr)}</b>${pm?`<s>${money(base)}</s>`:''}<span>${v.soldS==='sold'?fmtK(sold)+' sold':'Đã bán '+fmtK(sold)}</span></div><h3>${pn(p.key)}</h3>
    <div class="sv-rr">${starBar(av)} <b>${av.toFixed(1)}</b> · ${fmtK(n)} ${v.tabR.toLowerCase()}</div>
    <p class="${p.stock>0?'':'neg'}">${p.stock>0?v.stock(fmtN(p.stock)):v.out}</p></div>
   <div class="sv-sec sv-ship"><p>${v.ship}</p>${join?`<p>${v.free}</p><p>${v.sale(camp[0])}</p>`:''}${D.vx?`<p>${v.vx}</p>`:''}</div>
   <div class="sv-sec sv-shop"><img class="sv-av" src="${purl('me')}" alt=""><div><b>${ST[LANG].catW[c].shop(S.name)}</b><small>★ ${av.toFixed(1)} · ${fmtK(G.hist.reduce((a,h)=>a+h.sold,0))} ${v.soldS==='sold'?'sold':'đã bán'}</small></div><button class="mini" id="svs">${v.see}</button></div>
   <div class="sv-sec"><b>${v.desc}</b>${v.descs[c].map(t=>`<p>${t}</p>`).join('')}</div>
   <div class="sv-sec"><b>${v.revT}</b><div class="sv-dist"><div class="sv-avg"><b>${av.toFixed(1)}</b><small>/5</small>${starBar(av)}</div><div>${dist.map(([s,f])=>`<div class="sv-bar"><span>${s}★</span><i><u style="width:${Math.round(f*100)}%"></u></i></div>`).join('')}</div></div>
    ${revs.slice(0,4).map(revHtml).join('')||`<p class="sv-empty">${v.noRev}</p>`}${n>4?`<p class="sv-all">${v.all(fmtK(n))}</p>`:''}</div>
   <div class="sv-buy"><button id="sv1">${v.chat}</button><button id="sv2">${v.cart}</button><button id="sv3" class="go">${v.buy}</button></div><p class="sv-tip">${v.tipP}</p></div>`,'panel phonewrap');
  $('svb').onclick=()=>{sfx('click');shopView()};$('svs').onclick=()=>shopView();['sv1','sv2','sv3'].forEach(k=>$(k).onclick=()=>{sfx('tick');toast(v.mine)});const sh=$('ui').firstChild;if(sh)sh.scrollTop=0}
// ---------- news header art ----------
const NART={};
function newsArt(k){if(NART[k])return NART[k];const W=160,H=56,c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.scale(2,2);x.imageSmoothingEnabled=false;const P=(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(a,b,w||1,h||1)},TX_=(t,a,b,sz,col,al)=>{x.font=`${sz||8}px Pixel`;x.fillStyle=col||'#2a1c14';x.textAlign=al||'left';x.textBaseline='middle';x.fillText(t,a,b)},vi=LANG==='vi';
  const bg=['#dcebfa','#fde4cf','#e8e2f6','#e2f3d8','#fbe3e3'][k];P(bg,0,0,W,H);for(let i=0;i<W;i+=8)P(shade(bg,.96),i,0,4,H);
  if(k===0){P('#2a2433',16,6,34,46);P('#f7f3ea',19,10,28,36);P('#e85b3a',19,10,28,7);TX_(vi?'Doanh thu':'Payout',33,26,6,'#555','center');TX_('₫1.000k',33,33,7,'#2a1c14','center');P('#c0392b',72,14,40,22);P('#e8443a',73,15,38,20);TX_('−1,5%',92,25,10,'#fff','center');TX_(vi?'1% GTGT + 0,5% TNCN':'1% VAT + 0.5% PIT',92,44,6,'#2a1c14','center');for(let i=0;i<4;i++){disc(x,128+i*6,40-i*3,5,'#c99a2a');disc(x,128+i*6,39-i*3,4,'#f2c21c');P('#fff3b0',126+i*6,37-i*3,2,1)}}
  else if(k===1){P('#00000022',30,46,52,4);P('#c9935a',30,14,52,32);P('#e0ad72',30,14,52,4);P('#a8743f',54,14,4,32);P('#f4efe4',36,24,14,10);P('#e8581f',37,25,6,3);P('#2a2a2a',37,30,11,1);P('#f4efe4',96,14,48,22);P('#c0392b',96,14,48,4);x.fillStyle='#f4efe4';x.beginPath();x.moveTo(96,14);x.lineTo(90,25);x.lineTo(96,36);x.fill();disc(x,94,25,2,'#c9935a');TX_('+₫3.000',120,27,10,'#c0392b','center');TX_(vi?'mỗi đơn':'per order',120,44,7,'#2a1c14','center')}
  else if(k===2){P('#4a2a5a',18,10,36,40);P('#6a3a7a',18,10,4,40);P('#f2c21c',26,16,22,2);TX_(vi?'LUẬT':'LAW',36,26,8,'#f2c21c','center');TX_('TMĐT',36,36,7,'#f2c21c','center');P('#f4efe4',66,16,44,28);P('#2f6fb5',66,16,44,6);disc(x,78,32,6,'#e8b48a');P('#2a1c14',73,25,10,3);P('#2a2a2a',76,31,1,1);P('#2a2a2a',80,31,1,1);for(let i=0;i<3;i++)P('#9aa7b8',88,26+i*5,18-i*4,2);P('#8a5a36',122,30,30,6);P('#6b4428',134,20,8,26);P('#a86d3c',122,30,30,2);P('#5e3a22',118,46,38,4)}
  else if(k===3){P('#00000022',40,48,56,3);P('#d9a066',44,24,48,24);P('#b5523b',38,14,60,12);P('#d06a50',40,14,56,3);P('#7a4b2e',62,34,12,14);P('#cfe8f5',48,30,10,8);P('#cfe8f5',78,30,10,8);P('#e8443a',44,22,48,4);for(let i=0;i<6;i++)P(i%2?'#f4efe4':'#e8443a',44+i*8,22,8,4);disc(x,124,26,14,'#3f9a5a');disc(x,124,26,12,'#5ab86e');P('#fff',117,26,4,3);P('#fff',120,29,3,3);P('#fff',123,22,3,8);P('#fff',126,20,3,4);TX_('≤ ₫1 '+(vi?'tỷ':'B'),124,49,8,'#2a1c14','center')}
  else{for(const[a,t,col]of[[28,'31/12','#8a1f1f'],[96,'1/1','#2f6fb5']]){P('#00000022',a+2,12,40,38);P('#f7f3ea',a,10,40,38);P(col,a,10,40,10);P('#c9c4b8',a+8,7,3,6);P('#c9c4b8',a+29,7,3,6);TX_(t,a+20,32,11,'#2a1c14','center')}TX_('8%',48,45,8,'#3f9a5a','center');TX_('10%',116,45,8,'#c0392b','center');TX_('→',82,30,12,'#2a1c14','center')}
  return NART[k]=c.toDataURL()}
function newsApp(){const y=Y(),R=lx();sheet(`<div class="ph"><div class="phh"><button class="mini" id="phb">${R.back}</button><b>${y.newsT}</b></div><div class="phbody">${y.news.map((n,k)=>`<div class="pcard nws"><img class="nimg" src="${newsArt(k)}" alt=""><small class="ndate">${n[0]} · ${y.newsReal}</small><b class="nt">${n[1]}</b><p class="small">${n[2]}</p><p class="small"><b>${y.newsMean}:</b> ${n[3]}</p><small class="nsrc">${n[4]}</small></div>`).join('')}<p class="small">${y.newsNote}</p></div><div class="phhome"><i></i></div></div>`,'phonesh');$('phb').onclick=()=>phone()}
// ---------- weather app (HCMC climate normals, simplified: posture B) ----------
const WXC={hi:[31,32,33,34,34,32,31,31,31,31,31,30],lo:[21,22,23,25,25,25,24,24,24,24,23,22],rd:[2,1,2,5,15,21,23,22,23,21,12,5],hum:[70,68,69,72,79,83,84,84,85,84,80,75]};
const WXT={vi:{t:'🌦 Thời tiết',city:'TP. Hồ Chí Minh',st:{sun:'Nắng',partly:'Nắng, có mây',cloud:'Nhiều mây',rain:'Mưa rào',storm:'Mưa giông'},feel:'Cảm giác như',hum:'Độ ẩm',rain:'Khả năng mưa',wind:'Gió',uv:'Chỉ số UV',uvL:['Thấp','Trung bình','Cao','Rất cao'],hours:['6h','9h','12h','15h','18h','21h'],days:['T2','T3','T4','T5','T6','T7','CN'],next:'5 ngày tới',shop:'Ảnh hưởng tới shop',now:'Bây giờ',season:c=>c>=5&&c<=11?'Mùa mưa':'Mùa khô',
  tips:{hot:{beauty:'Nắng gắt: kem chống nắng, xịt khoáng bán chạy.',fashion:'Nắng gắt: áo khoác chống nắng, đồ mỏng nhẹ được tìm nhiều.',pet:'Trời nóng: máy lọc nước, cát khử mùi được hỏi nhiều.',life:'Trời nóng: quạt mini, ly giữ nhiệt bán chạy.'},rain:'Mưa chiều: shipper dễ giao trễ. Bọc nilon chống nước để giảm hàng hoàn.',rain2:'Trời mưa, khách ở nhà lướt app nhiều hơn buổi tối.',cool:'Trời se lạnh, mùa mua sắm cuối năm và Tết: chuẩn bị hàng sớm.',ok:'Trời đẹp: giao hàng thuận lợi.'},note:'Số liệu theo khí hậu trung bình TP.HCM, đơn giản hóa cho game.'},
 en:{t:'🌦 Weather',city:'Ho Chi Minh City',st:{sun:'Sunny',partly:'Partly cloudy',cloud:'Cloudy',rain:'Showers',storm:'Thunderstorms'},feel:'Feels like',hum:'Humidity',rain:'Chance of rain',wind:'Wind',uv:'UV index',uvL:['Low','Moderate','High','Very high'],hours:['6am','9am','12pm','3pm','6pm','9pm'],days:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],next:'Next 5 days',shop:'What it means for your shop',now:'Now',season:c=>c>=5&&c<=11?'Rainy season':'Dry season',
  tips:{hot:{beauty:'Strong sun: sunscreen and face mist sell well.',fashion:'Strong sun: UV jackets and light clothes get searched a lot.',pet:'Hot days: water fountains and odour-control litter get more questions.',life:'Hot days: mini fans and tumblers sell well.'},rain:'Afternoon rain: couriers run late. Wrap parcels in plastic to cut returns.',rain2:'When it rains, buyers stay home and browse more in the evening.',cool:'Cooler weather and the year-end and Tết shopping season: stock up early.',ok:'Nice weather: smooth deliveries.'},note:'Based on average Ho Chi Minh City climate, simplified for the game.'}};
const WIC={};
function wxIcon(t){if(WIC[t])return WIC[t];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),P=(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(a,b,w||1,h||1)};
  const sun=(sx,sy,r)=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;P('#f2a81c',Math.round(sx+Math.cos(a)*(r+4))-1,Math.round(sy+Math.sin(a)*(r+4))-1,3,3)}disc(x,sx,sy,r,'#f2a81c');disc(x,sx,sy,r-1,'#ffd35c');P('#fff3b0',sx-r+3,sy-r+3,3,2)};
  const cloud=(cx_,cy_,col)=>{disc(x,cx_-6,cy_+2,6,col);disc(x,cx_+1,cy_-2,8,col);disc(x,cx_+8,cy_+3,5,col);P(col,cx_-12,cy_+3,26,6);P(shade(col,.85),cx_-12,cy_+8,26,1)};
  if(t==='sun')sun(16,16,8);else if(t==='partly'){sun(11,11,6);cloud(18,18,'#f4f7fb')}else if(t==='cloud'){cloud(14,12,'#c9d1dc');cloud(18,18,'#eef2f7')}
  else{cloud(16,12,t==='storm'?'#8a94a6':'#b8c4d4');for(let i=0;i<4;i++)P('#3f8fd0',8+i*5,24+(i%2)*2,1,4);if(t==='storm'){P('#ffd35c',17,20,3,2);P('#ffd35c',15,22,3,2);P('#ffd35c',17,24,3,2);P('#ffd35c',15,26,2,3)}}
  outlineC(x,32,32,.45);return WIC[t]=c.toDataURL()}
function wxToday(off){const c=moy(G.month+(off?0:0)),k=c-1,h=hsh('wx'+G.month,off||0),rainy=isRainy()&&!off,pr=WXC.rd[k]/30;
  const st=rainy?(h>.7?'storm':'rain'):h<pr?'rain':h<pr+.25?'partly':h<pr+.35?'cloud':'sun',hi=WXC.hi[k]+Math.round((h-.5)*2),lo=WXC.lo[k]+Math.round((hsh('lo'+G.month,off||0)-.5)*2);
  const rain=rainy||st==='rain'||st==='storm'?Math.round(65+h*30):st==='cloud'?Math.round(30+pr*40):st==='partly'?Math.round(10+pr*40):Math.round(pr*25);return{c,st,hi,lo,rain,hum:WXC.hum[k]+Math.round((h-.5)*6)}}
function wxApp(){const R=lx(),w=WXT[LANG],d=wxToday(0),slot=Math.min(5,Math.floor(dayUsed())),curve=[.15,.5,.9,1,.65,.35],tNow=Math.round(d.lo+(d.hi-d.lo)*curve[slot]),feel=Math.round(tNow+(d.hum-60)/8),
  uv=d.st==='sun'?(d.c>=2&&d.c<=5?3:2):d.st==='partly'?2:1,wind=8+Math.round(hsh('wd'+G.month,0)*10),bg=d.st==='sun'?'linear-gradient(#5aa8e8,#9fd0ff)':d.st==='partly'?'linear-gradient(#6fa8d8,#c9e0f6)':'linear-gradient(#5d6b80,#9aa7b8)';
  const hours=w.hours.map((hh,i)=>{const ti=Math.round(d.lo+(d.hi-d.lo)*curve[i]),wet=(d.st==='rain'||d.st==='storm')&&(i===3||i===4),ic=wet?d.st:i===5?'cloud':i<2&&d.st!=='sun'?'cloud':d.st==='rain'||d.st==='storm'?'partly':d.st;return`<div class="wx-h ${i===slot?'on':''}"><small>${i===slot?w.now:hh}</small><img src="${wxIcon(ic)}" alt=""><b>${ti}°</b></div>`}).join('');
  const wd=(G.month*3)%7,days=[1,2,3,4,5].map(o=>{const q=wxToday(o);return`<div class="wx-d"><span>${w.days[(wd+o)%7]}</span><img src="${wxIcon(q.st)}" alt=""><small>💧${q.rain}%</small><b>${q.hi}° <i>${q.lo}°</i></b></div>`}).join('');
  const tips=[];if(d.st==='rain'||d.st==='storm'){tips.push(w.tips.rain,w.tips.rain2)}else if(d.hi>=33)tips.push(w.tips.hot[catOf()]);else if([11,12,1].includes(d.c))tips.push(w.tips.cool);else tips.push(w.tips.ok);
  sheet(`<div class="ph"><div class="phh"><button class="mini" id="phb">${R.back}</button><b>${w.t}</b></div><div class="phbody wx">
   <div class="wx-now" style="background:${bg}"><small>${w.city} · ${w.season(d.c)}</small><div class="wx-row"><img class="wx-big" src="${wxIcon(d.st)}" alt=""><div><b class="wx-t">${tNow}°</b><span>${w.st[d.st]}</span><small>↑${d.hi}° ↓${d.lo}°</small></div></div></div>
   <div class="wx-grid"><div><small>${w.feel}</small><b>${feel}°</b></div><div><small>${w.hum}</small><b>${d.hum}%</b></div><div><small>${w.rain}</small><b>${d.rain}%</b></div><div><small>${w.wind}</small><b>${wind} km/h</b></div><div><small>${w.uv}</small><b>${w.uvL[uv]}</b></div><div><small>🌅 / 🌇</small><b>5:40 · 17:50</b></div></div>
   <div class="wx-hrs">${hours}</div><p class="wx-lbl">${w.next}</p><div class="wx-days">${days}</div>
   <div class="wx-tip"><b>${w.shop}</b>${tips.map(t=>`<p>${t}</p>`).join('')}</div><p class="small">${w.note}</p></div><div class="phhome"><i></i></div></div>`,'phonesh');$('phb').onclick=()=>phone()}
{const _p=phone;phone=function(a){if(a==='wx'&&S&&G)return wxApp();return _p(a)}}
// ---------- coconut stall on the beach (+1 slot boost, like the bánh mì cart) ----------
LX.vi.src.coco='nước dừa';LX.en.src.coco='coconut';
function coconut(){const b=boostOf(),c=15000,vi=LANG==='vi';say(null,[b.n>=BOOST_MAX&&!b.coco?lx().boostCap:(vi?'🥥 Dừa xiêm mát lạnh, chặt tại chỗ.':'🥥 An ice-cold young coconut, cut open on the spot.')],[{t:(vi?'Mua trái dừa · ':'Buy a coconut · ')+money(c)+(vi?' (+1 ô)':' (+1 slot)'),dis:!!b.coco||b.n>=BOOST_MAX||G.cash-estBuy()<c,fn:()=>{G.cash-=c;sfx('cash');if(boost('coco'))toast(vi?'Mát cả người! Làm tiếp thôi.':'So refreshing! Back to work.')}}])}
{const it={id:'coco',map:'town',tiles:[[21,26],[22,26],[23,26]],r:26,fn:coconut,get lab(){return LANG==='vi'?'🥥 Dừa tươi':'🥥 Coconut stall'}};it.cx=it.tiles.reduce((a,t)=>a+t[0]*TS+8,0)/3;it.cy=26*TS+8;ITEMS.push(it)}
document.head.insertAdjacentHTML('beforeend',`<style>
#cutcap{font-size:clamp(19px,2.7vw,30px)!important;line-height:1.45!important;min-height:4.6em!important;text-shadow:0 2px 3px #000}
#hint{font-size:17px!important;opacity:.85!important}
.sv{font-family:system-ui,sans-serif}.sv-ban{display:flex;gap:10px;align-items:center;padding:12px;color:#fff}.sv-av{width:52px;height:52px;border-radius:50%;background:#fff;border:2px solid #fff;image-rendering:pixelated;object-fit:cover}
.sv-hd{display:flex;flex-direction:column;flex:1;min-width:0}.sv-hd b{font-size:18px;line-height:1.2}.sv-hd small{opacity:.9;font-size:12px}.sv-edit{align-self:flex-start;margin:4px 0 0;padding:2px 8px;font:12px system-ui;background:#ffffff33;color:#fff;border:1px solid #fff8;border-radius:10px}
.sv-stats{display:grid;grid-template-columns:repeat(4,1fr);background:#fff;padding:8px 4px;text-align:center;border-bottom:1px solid #eee}.sv-stats div{display:flex;flex-direction:column}.sv-stats b{font-size:15px;color:#222}.sv-stats small{font-size:11px;color:#888}
.sv-vou{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;background:#fff4ef}.sv-vou span{font-size:12px;color:#c0392b;border:1px dashed #e85b3a;border-radius:4px;padding:2px 6px;background:#fff}
.sv-tabs{display:flex;background:#fff;border-bottom:1px solid #eee}.sv-tabs button{flex:1;margin:0;border:none;background:none;box-shadow:none;font:600 14px system-ui;color:#666;padding:9px;border-radius:0}.sv-tabs .on{color:#e85b3a;border-bottom:2px solid #e85b3a}
.sv-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px}.sv-card{display:block;margin:0;padding:0;text-align:left;background:#fff;border:none;border-radius:8px;overflow:hidden;box-shadow:0 1px 3px #0002;font-family:system-ui;color:#222}
.sv-img{position:relative;height:110px;display:flex;align-items:center;justify-content:center}.sv-img img{width:76px;height:76px;image-rendering:pixelated}.sv-img em{position:absolute;top:0;right:0;background:#ffd35c;color:#c0392b;font:700 12px system-ui;font-style:normal;padding:2px 5px}
.sv-out{position:absolute;inset:auto 0 0 0;background:#0008;color:#fff;font:600 12px system-ui;text-align:center;padding:3px}.sv-mall{position:absolute;top:4px;left:4px;background:#d0011b;color:#fff;font:700 10px system-ui;padding:1px 4px;border-radius:2px}
.sv-inf{padding:6px 8px 8px}.sv-inf p{margin:0 0 3px;font-size:14px;line-height:1.25;min-height:2.5em}.sv-inf b{color:#e85b3a;font-size:16px}.sv-inf s{color:#aaa;font-size:12px}.sv-inf small{display:block;color:#777;font-size:12px;margin-top:2px}
.sv-tip{color:#666;font-size:13px;padding:6px 12px;margin:0}.sv-top{display:flex;align-items:center;gap:8px;background:#fff;padding:6px 10px;border-bottom:1px solid #eee}.sv-top b{font-size:16px}
.sv-big{position:relative;height:200px;display:flex;align-items:center;justify-content:center}.sv-big img{width:150px;height:150px;image-rendering:pixelated}.sv-big em{position:absolute;top:8px;right:8px;background:#ffd35c;color:#c0392b;font:700 14px system-ui;font-style:normal;padding:3px 7px;border-radius:3px}
.sv-sec{background:#fff;margin-top:8px;padding:10px 12px}.sv-sec p{margin:4px 0;font-size:14px;color:#333}.sv-sec h3{margin:6px 0;font-size:17px;font-weight:500;color:#222}.sv-sec>b{font-size:15px;color:#222}
.sv-pr{display:flex;align-items:baseline;gap:8px}.sv-pr b{color:#e85b3a;font-size:24px}.sv-pr s{color:#aaa;font-size:14px}.sv-pr span{margin-left:auto;font-size:13px;color:#666}
.sv-rr{font-size:14px;color:#555}.sv-st{color:#f2a81c;letter-spacing:1px}.sv-st i{color:#ddd;font-style:normal}
.sv-shop{display:flex;align-items:center;gap:10px}.sv-shop div{flex:1;display:flex;flex-direction:column}.sv-shop small{color:#777;font-size:12px}.sv-shop .sv-av{width:40px;height:40px;border:1px solid #eee}
.sv-dist{display:flex;gap:14px;align-items:center;margin:8px 0}.sv-avg{display:flex;flex-direction:column;align-items:center}.sv-avg b{font-size:28px;color:#e85b3a}.sv-avg small{color:#888}.sv-dist>div:last-child{flex:1}
.sv-bar{display:flex;align-items:center;gap:6px;font-size:12px;color:#666}.sv-bar i{flex:1;height:6px;background:#eee;border-radius:3px;overflow:hidden}.sv-bar u{display:block;height:100%;background:#f2a81c}
.sv-rev{border-top:1px solid #f0f0f0;padding:8px 0}.sv-ru{display:flex;align-items:center;gap:6px;font-size:13px;white-space:nowrap}.sv-ru .sv-st{margin-left:auto;font-size:12px}.sv-ru i{width:24px;height:24px;border-radius:50%;background:#e8e2d0;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;color:#7a5a3a}.sv-ru b{font-weight:500;color:#333}
.sv-rev p{margin:4px 0 2px 30px!important;font-size:14px}.sv-rev small{margin-left:30px;color:#999;font-size:12px}.sv-revs{background:#fff;padding:4px 12px}.sv-empty{color:#999;text-align:center;padding:16px}.sv-all{text-align:center;color:#e85b3a!important;font-weight:600}
.sv-buy{display:grid;grid-template-columns:1fr 1.3fr 1.3fr;gap:6px;padding:10px 10px 4px}.sv-buy button{margin:0;font:600 14px system-ui;padding:10px 4px}#sv2{background:#fff4ef;color:#e85b3a;border-color:#e85b3a}#sv3{background:#e85b3a;color:#fff}
.nimg{display:block;width:calc(100% + 20px);margin:-8px -10px 6px;image-rendering:pixelated;border-bottom:2px solid #c9a06a}
.wx .wx-now{border-radius:10px;padding:10px 12px;color:#fff;text-shadow:0 1px 2px #0005}.wx-now small{font-size:13px}.wx-row{display:flex;align-items:center;gap:10px}.wx-big{width:96px;height:96px;image-rendering:pixelated;animation:wxb 3s ease-in-out infinite}@keyframes wxb{50%{transform:translateY(-4px)}}
.wx-row div{display:flex;flex-direction:column}.wx-t{font-size:48px;line-height:1}.wx-row span{font-size:18px}.wx-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:8px 0}.wx-grid div{background:#fffaf0;border-radius:8px;padding:6px;display:flex;flex-direction:column}.wx-grid small{font-size:12px;color:#7a5a3a}.wx-grid b{font-size:16px;font-weight:400}
.wx-hrs{display:flex;gap:4px;overflow-x:auto}.wx-h{flex:1;min-width:46px;background:#fffaf0;border-radius:8px;padding:5px 2px;display:flex;flex-direction:column;align-items:center}.wx-h.on{background:#ffd35c}.wx-h small{font-size:12px}.wx-h img{width:32px;height:32px;image-rendering:pixelated}.wx-h b{font-size:15px;font-weight:400}
.wx-lbl{margin:10px 0 4px;font-size:15px}.wx-d{display:grid;grid-template-columns:44px 32px 1fr auto;align-items:center;gap:6px;padding:3px 6px;background:#fffaf0;border-radius:6px;margin-bottom:3px}.wx-d img{width:28px;height:28px;image-rendering:pixelated}.wx-d small{font-size:13px;color:#2f6fa6}.wx-d b{font-weight:400;font-size:15px}.wx-d i{color:#999;font-style:normal}
.wx-tip{background:#fff4d6;border:2px dashed #e8a54b;border-radius:8px;padding:8px 10px;margin:10px 0 6px}.wx-tip p{margin:4px 0;font-size:14px}
</style>`);
// ---------- difficulty (B: starting values, tuned with the bots) ----------
const DIFFS={easy:{cash:130e6,rate:.01,org:1.15,plans:8,fee:.03,duy:9},normal:{cash:100e6,rate:.02,org:1,plans:4,fee:.05,duy:8},hard:{cash:95e6,rate:.03,org:.93,plans:2,fee:.1,duy:8}};
let DIFFP='normal';try{DIFFP=localStorage.getItem('oss1-diff')||'normal';if(!DIFFS[DIFFP])DIFFP='normal'}catch(e){}
const diffOf=()=>DIFFS[(S&&S.diff)||'normal']||DIFFS.normal;
function diffApply(){const d=diffOf();if(d.org!==1)G.mods.push({until:9999,org:d.org,diff:1});if(S.debts&&S.debts.duy)S.debts.duy.due=d.duy}
// ---------- character look ----------
const LOOK0={skin:['#f6d0aa','#f1c49a','#e3a97e','#c98c62','#a86f4c'],hair:['#1e1614','#3b2a20','#6b4428','#8a3a2a','#c9a06a'],top:['#4b8fd6','#ee7a62','#3f9a5a','#e8b04a','#8a46c2','#f4efe4','#2a2a34'],
 style:{short:{style:'short',pst:'swept',sst:'swept'},spiky:{style:'short',pst:'spiky',sst:'spiky'},side:{style:'short',pst:'side',sst:''},bob:{style:'short',pst:'bob',sst:'bob'},long:{style:'long',pst:'long',sst:''},pony:{style:'long',pst:'pony',sst:'pony'},bun:{style:'bun',pst:'bun',sst:''},cap:{style:'short',pst:'cap',sst:'',cap:'#d9443a'}},
 outfit:['tee','shirt','hoodie','blouse']};
const Z19T={vi:{look:'Ngoại hình',skin:'Màu da',hair:'Tóc',hairC:'Màu tóc',top:'Màu áo',outfit:'Kiểu áo',bot:'Quần / váy',pants:'Quần',skirt:'Váy',styles:{short:'Vuốt',spiky:'Dựng',side:'Rẽ ngôi',bob:'Bob',long:'Dài',pony:'Đuôi ngựa',bun:'Búi',cap:'Mũ lưỡi trai'},outfits:{tee:'Áo thun',shirt:'Sơ mi',hoodie:'Hoodie',blouse:'Áo kiểu'},
  diff:'Độ khó',dn:{easy:'Dễ',normal:'Vừa',hard:'Khó'},dd:{easy:'Vốn ₫130tr · app vay lãi 1%/tháng · khách nhiều hơn 15% · Duy chờ tới tháng 1 · Khải lên kế hoạch 8 lần',normal:'Vốn ₫100tr · lãi 2%/tháng · Khải lên kế hoạch 4 lần. Mức khuyên dùng.',hard:'Vốn ₫95tr · lãi 3%/tháng, phạt trễ 10% · khách ít hơn 7% · Khải chỉ giúp 2 lần'},
  end:'🏁 Kết thúc ván ngay',endQ:m=>[`Kết thúc ván ở ${m}?`,'Các tháng còn lại sẽ bỏ qua. Tiền mặt hiện có sẽ dùng để trả nợ còn lại, rồi bạn xem kết thúc và bảng tổng kết.','Dữ liệu lưu hiện tại sẽ bị xóa.'],endY:'Kết thúc và xem kết quả',endN:'Chơi tiếp',end2:'🏁 Kết thúc năm 2 ngay'},
 en:{look:'Look',skin:'Skin',hair:'Hair',hairC:'Hair colour',top:'Top colour',outfit:'Top',bot:'Bottom',pants:'Trousers',skirt:'Skirt',styles:{short:'Swept',spiky:'Spiky',side:'Side part',bob:'Bob',long:'Long',pony:'Ponytail',bun:'Bun',cap:'Cap'},outfits:{tee:'T-shirt',shirt:'Shirt',hoodie:'Hoodie',blouse:'Blouse'},
  diff:'Difficulty',dn:{easy:'Easy',normal:'Normal',hard:'Hard'},dd:{easy:'₫130M to start · loan app 1%/month · 15% more buyers · Duy waits until January · Khải plans 8 times',normal:'₫100M to start · 2%/month · Khải plans 4 times. Recommended.',hard:'₫95M to start · 3%/month, 10% late fee · 7% fewer buyers · Khải helps only twice'},
  end:'🏁 End the game now',endQ:m=>[`End the game in ${m}?`,'The remaining months are skipped. Your cash pays what you still owe, then you see your ending and summary.','Your saved game will be deleted.'],endY:'End and see results',endN:'Keep playing',end2:'🏁 End Year 2 now'}};
const Z19=()=>Z19T[LANG];
let CUSTOM={};try{CUSTOM=JSON.parse(localStorage.getItem('oss1-look')||'{}')}catch(e){}
function customLook(g){const b=LOOKS[g]||LOOKS.m,c=CUSTOM[g]||{},L=Object.assign({},b);if(c.skin)L.skin=c.skin;if(c.hair)L.hair=c.hair;if(c.top)L.top=c.top;if(c.outfit)L.outfit=c.outfit;if(c.style){delete L.cap;Object.assign(L,LOOK0.style[c.style])}if(c.skirt!=null)L.skirt=c.skirt;return L}
function applyMe(){const L=(S&&S.look)||customLook(S?S.g:pick);FR.me=frames19(L);PORT.me=drawPortrait(L);PORTX.me={n:PORT.me,h:drawPortrait(L,'h'),s:drawPortrait(L,'s'),a:drawPortrait(L,'a')};try{delete PURL.me}catch(e){}}
let PRVF=null,PRVK="",LKOPEN=true;
function lookPanel(){const z=Z19(),c=CUSTOM[pick]||(CUSTOM[pick]={}),L=customLook(pick),sw=(k,arr)=>`<div class="lk-sw">${arr.map(v=>`<button class="lk-c${L[k]===v?' on':''}" data-lk="${k}" data-v="${v}" style="background:${v}" aria-label="${v}"></button>`).join('')}</div>`,
  ch=(k,obj,cur)=>`<div class="lk-ch">${Object.keys(obj).map(v=>`<button class="sopt${cur===v?' on':''}" data-lk="${k}" data-v="${v}">${obj[v]}</button>`).join('')}</div>`,curStyle=c.style||Object.keys(LOOK0.style).find(s=>LOOK0.style[s].pst===L.pst)||'';
  return`<details class="lkd" ${LKOPEN?'open':''}><summary>🎨 ${z.look}</summary><div class="lk"><div class="lk-prev"><canvas id="lkc" width="48" height="99"></canvas><canvas id="lkp" width="64" height="64"></canvas></div><div class="lk-opts"><p class="lblc">${z.skin}</p>${sw('skin',LOOK0.skin)}<p class="lblc">${z.hair}</p>${ch('style',z.styles,curStyle)}<p class="lblc">${z.hairC}</p>${sw('hair',LOOK0.hair)}
   <p class="lblc">${z.outfit}</p>${ch('outfit',z.outfits,L.outfit)}<p class="lblc">${z.top}</p>${sw('top',LOOK0.top)}<p class="lblc">${z.bot}</p>${ch('skirt',{0:z.pants,1:z.skirt},L.skirt?'1':'0')}</div></div></details>
   <p class="lblc">${z.diff}</p><div class="lk-ch">${Object.keys(DIFFS).map(k=>`<button class="sopt${DIFFP===k?' on':''}" data-df="${k}">${z.dn[k]}</button>`).join('')}</div><p class="small lk-dd">${z.dd[DIFFP]}</p>`}
function lookDraw(ts){const a=$('lkc');if(!a){PRVF=null;return}const L=customLook(pick),key=JSON.stringify(L);if(key!==PRVK){PRVK=key;PRVF=frames19(L);const p=$('lkp');if(p){const x=p.getContext('2d');x.clearRect(0,0,64,64);x.drawImage(drawPortrait(L,'h'),0,0)}}
  const x=a.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,48,99);const d=[0,2,1,3][Math.floor(ts/1600)%4];x.drawImage(PRVF[d][[1,0,2,0][Math.floor(ts/180)%4]],0,0,48,99)}
(function lk(ts){try{lookDraw(ts)}catch(e){}requestAnimationFrame(lk)})(0);
{const _ss=startScreen;startScreen=function(){_ss();const lo=document.querySelector('#startCard .looks');if(!lo)return;lo.insertAdjacentHTML('afterend',lookPanel());PRVK='';const dd=document.querySelector('.lkd');if(dd)dd.ontoggle=()=>{LKOPEN=dd.open};
  document.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{const k=b.dataset.lk,c=CUSTOM[pick]||(CUSTOM[pick]={});let v=b.dataset.v;if(k==='skirt')v=+v;c[k]=v;try{localStorage.setItem('oss1-look',JSON.stringify(CUSTOM))}catch(e){}sfx('tick');const nm=$('nm').value;startScreen();$('nm').value=nm});
  document.querySelectorAll('[data-df]').forEach(b=>b.onclick=()=>{DIFFP=b.dataset.df;try{localStorage.setItem('oss1-diff',DIFFP)}catch(e){}sfx('tick');const nm=$('nm').value;startScreen();$('nm').value=nm})}}
// ---------- end the game early (menu) ----------
function endNow(){const z=Z19(),m=T.month(moy(G.month),Math.ceil(G.month/12));say(null,z.endQ(m),[{t:z.endY,fn:()=>{track('endearly',{m:G.month});S.early=G.month;G.over='done';try{localStorage.removeItem('oss1-save')}catch(e){}if(S.y2)return yearTwoEnd();ending();const y=$('y2');if(y)y.remove();try{localStorage.removeItem('oss1-save')}catch(e){}}},{t:z.endN,fn:()=>{}}])}
{const _sm=showMenu;showMenu=function(){_sm();const b=$('m3');if(b&&S&&G&&!G.over){b.insertAdjacentHTML('beforebegin',`<button id="m7">${S.y2?Z19().end2:Z19().end}</button>`);$('m7').onclick=()=>{$('helpov').remove();endNow()}}}}
document.head.insertAdjacentHTML('beforeend',`<style>
.screen{align-items:flex-start!important}.screen>.card{margin-top:auto;margin-bottom:auto}.lkd{background:#fffaf0;border:2px solid #c9a06a;border-radius:10px;padding:6px 8px;margin:8px 0}.lkd summary{cursor:pointer;font-size:16px}.lk{display:flex;gap:10px;align-items:flex-start;margin:8px 0}.lk-prev{display:flex;flex-direction:column;align-items:center;gap:6px;background:#fffaf0;border:2px solid #c9a06a;border-radius:10px;padding:8px}
#lkc{width:72px;height:148px;image-rendering:pixelated}#lkp{width:64px;height:64px;image-rendering:pixelated;border-radius:8px;background:#e8d8b8}.lk-opts{flex:1;min-width:0}.lk-opts .lblc{margin:4px 0 2px}
.lk-sw{display:flex;flex-wrap:wrap;gap:5px}.lk-c{width:26px;height:26px;margin:0;padding:0;border-radius:50%;border:2px solid #3a2a1e;box-shadow:none}.lk-c.on{outline:3px solid #ffd35c;outline-offset:1px}
.lk-ch{display:flex;flex-wrap:wrap;gap:4px}.lk-ch .sopt{flex:0 1 auto;padding:4px 8px;font-size:13px}.lk-dd{margin:4px 0 8px}
</style>`);
