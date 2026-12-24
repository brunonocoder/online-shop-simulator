// ---------- art: original pixel art in a cozy farm-sim style (procedural, no external assets) ----------
const TS=16;
function hex(c){if(c[0]!=='#'){const m=c.match(/\d+/g);return[+m[0],+m[1],+m[2]]}const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]}
function shade(c,k){const[r,g,b]=hex(c),f=v=>Math.max(0,Math.min(255,Math.round(k<1?v*k:v+(255-v)*(k-1))));return`rgb(${f(r)},${f(g)},${f(b)})`}
function hash(x,y,s=0){let h=(x*374761393+y*668265263+s*982451653)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295}
function outline(x,w,h,col){const d=x.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a),[r,g,b]=hex(col||'#2a1a12'),op=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&a[(j*w+i)*4+3]>0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if(!a[k+3]&&(op(i-1,j)||op(i+1,j)||op(i,j-1)||op(i,j+1))){o[k]=r;o[k+1]=g;o[k+2]=b;o[k+3]=255}}x.putImageData(new ImageData(o,w,h),0,0)}

// ---------- characters 16×32 ----------
const LOOKS={
 m:{skin:'#f1c49a',hair:'#3b2a20',style:'short',top:'#4b8fd6',bot:'#3b4260',shoe:'#3a2a22',pst:'swept',outfit:'tee',sst:'swept'},
 f:{skin:'#f6d0aa',hair:'#2e1d16',style:'long',top:'#ee7a62',bot:'#4f5d80',shoe:'#7a3a3a',blush:1,skirt:1,pst:'long',outfit:'blouse',collar:'#fff3ea',iris:'#6a3a22'},
 khai:{skin:'#e9b98e',hair:'#1f1a1a',style:'short',top:'#e9e1cb',bot:'#5a4838',shoe:'#2a2522',glasses:1,pst:'side',outfit:'apron',apron:'#7a4e2e',sapron:'#7a4e2e'},
 sau:{skin:'#e2ad85',hair:'#dcd8d0',style:'bun',top:'#5f9160',bot:'#2e2b2b',shoe:'#2a2522',pst:'bunO',outfit:'aoba',old:1,cheek:1},
 vy:{skin:'#f3cba6',hair:'#5a2a26',style:'long',top:'#8a46c2',bot:'#26222e',shoe:'#1a1a1a',blush:1,pst:'pony',outfit:'hoodie',earring:'#ffd35c',tie:'#ffd35c',sst:'pony'},
 tung:{skin:'#e0a77c',hair:'#1f1a17',style:'short',top:'#f08a24',bot:'#2f3f5a',shoe:'#222',cap:'#e8581f',pst:'cap',outfit:'vest',vest:'#f08a24',under:'#f4efe4',svest:1},
 minh:{skin:'#eebf93',hair:'#2a1e18',style:'short',top:'#5fae6b',bot:'#3a3f55',shoe:'#2a2522',pst:'spiky',outfit:'tee',sst:'spiky'},
 linh:{skin:'#f6d3b2',hair:'#c96b3c',style:'long',top:'#ff7eb6',bot:'#f4f1ea',shoe:'#ff7eb6',blush:1,skirt:1,pst:'wavy',outfit:'blouse',collar:'#ffffff',clip:'#ffd35c',earring:'#ffffff',iris:'#7a4a2a'},
 hang:{skin:'#efc49c',hair:'#3b2a22',style:'bun',top:'#f2c14e',bot:'#5a6b8a',shoe:'#3a2a2a',glasses:1,pst:'bob',outfit:'shirt',gframe:'#8a3a2a',blush:1,sst:'bob'},
 tu:{skin:'#e8b68c',hair:'#5d4c46',style:'bun',top:'#a2507f',bot:'#3a2c38',shoe:'#2a2522',pst:'bunO',outfit:'aoba',old:1,gray:1,earring:'#3fae7a',cheek:1},
 p1:{skin:'#e8b68c',hair:'#d9d9d9',style:'bun',top:'#7a9a5a',bot:'#4a3a32',shoe:'#2a2522',pst:'bunO',outfit:'aoba',old:1},p2:{skin:'#c98c62',hair:'#1c1410',style:'short',top:'#d9773a',bot:'#2f3a55',shoe:'#2a2522',pst:'short',outfit:'tee',beard:1},p3:{skin:'#f0c8a0',hair:'#5a3a22',style:'long',top:'#e8a0c8',bot:'#6a5a8a',shoe:'#3a2a3a',pst:'long',outfit:'blouse',blush:1},p4:{skin:'#d8a478',hair:'#4a4a4a',style:'short',top:'#3f6f9a',bot:'#5a4a3a',shoe:'#2a2522',pst:'side',outfit:'shirt',old:1},
 mom:{skin:'#eebf96',hair:'#4a3228',style:'bun',top:'#c96a5a',bot:'#3a2c38',shoe:'#2a2522',pst:'bunO',outfit:'aoba',old:1,cheek:1,gray:1},
 ut:{skin:'#e6b087',hair:'#2a1c16',style:'bun',top:'#3f8f9a',bot:'#4a3a32',shoe:'#2a2522',blush:1,pst:'bun',outfit:'apron',apron:'#3f8f9a',band:'#e8a33a'}};
function drawChar(x,L,d,f){
  if(d===3){x.save();x.translate(16,0);x.scale(-1,1);drawChar(x,L,2,f);x.restore();return}
  const P=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
  const sk=L.skin,skD=shade(sk,.84),hr=L.hair,hrD=shade(hr,.72),hrL=shade(hr,1.3),tp=L.top,tpD=shade(tp,.76),tpL=shade(tp,1.22),bt=L.bot,btD=shade(bt,.72),sh=L.shoe,E='#2b1d14',side=d===2,o=(f===1||f===2)?1:0;
  if(!side){const lA=f===1?-1:0,rA=f===2?-1:0;P(bt,5,23,3,6+lA);P(btD,7,23,1,6+lA);P(bt,8,23,3,6+rA);P(btD,10,23,1,6+rA);P(sh,5,29+lA,3,2);P(sh,8,29+rA,3,2)}
  else if(f===0){P(bt,6,23,4,6);P(btD,9,23,1,6);P(sh,6,29,5,2)}
  else{const a=f===1?1:-1;P(btD,7-a*2,23,3,6);P(bt,7+a*2,23,3,6);P(shade(sh,.8),7-a*2,29,3,2);P(sh,7+a*2,29,4,2)}
  if(!side){P(tp,4,15+o,8,9);P(tpD,10,15+o,2,9);P(tpL,5,15+o,3,1);P(tpL,4,16+o,1,3);
    if(L.skirt){P(bt,4,21+o,8,3);P(bt,3,23+o,10,2);P(btD,10,21+o,3,4)}
    const al=f===1?1:0,ar=f===2?1:0;P(tp,3,16+o-al,1,6);P(tpD,12,16+o-ar,1,6);P(sk,3,22+o-al,1,1);P(skD,12,22+o-ar,1,1)}
  else{P(tp,5,15+o,6,9);P(tpD,9,15+o,2,9);P(tpL,6,15+o,2,1);if(L.skirt){P(bt,4,21+o,8,3);P(btD,9,21+o,3,3)}
    const ax=f===1?-2:f===2?2:0;P(tpD,7+ax,16+o,2,6);P(skD,7+ax,22+o,2,1)}
  const ap=L.sapron||(L.outfit==='apron'?L.apron:null);if(ap&&d!==1){if(!side){P(ap,5,18+o,6,7);P(shade(ap,1.2),5,18+o,6,1);P(ap,5,15+o,1,3);P(ap,10,15+o,1,3)}else{P(ap,8,18+o,3,7)}}
  if(L.svest){P('#ffe24a',side?5:4,20+o,side?6:8,1)}
  P(skD,7,14+o,2,2);
  if(d===0){P(sk,3,3+o,10,11);P(skD,12,4+o,1,9);P(skD,4,13+o,8,1);
    P(hr,3,1+o,10,2);P(hr,2,3+o,12,3);P(hr,2,5+o,2,5);P(hr,12,5+o,2,5);P(hr,4,6+o,4,1);P(hr,9,6+o,2,1);P(hrL,5,2+o,4,1);P(hrD,12,5+o,1,5);
    if(L.style==='long'){P(hr,2,9+o,2,13);P(hr,12,9+o,2,13);P(hrD,13,9+o,1,13)}if(L.style==='bun'){P(hr,5,-1+o,6,3);P(hrL,6,-1+o,2,1)}
    if(L.cap){P(L.cap,2,0+o,12,5);P(shade(L.cap,.78),2,5+o,12,1);P(shade(L.cap,1.3),4,1+o,4,1)}
    P(E,5,8+o,2,2);P(E,9,8+o,2,2);P('#fff',5,8+o,1,1);P('#fff',9,8+o,1,1);
    if(L.glasses){P(E,4,7+o,4,1);P(E,8,7+o,4,1);P(E,4,7+o,1,3);P(E,11,7+o,1,3);P(E,7,7+o,2,1)}
    if(L.blush){P('#f0907c',4,11+o,2,1);P('#f0907c',10,11+o,2,1)}P('#b5584a',7,11+o,2,1);
    if(L.sst==='spiky'){P(hr,4,0+o,1,1);P(hr,7,-1+o,2,2);P(hr,11,0+o,1,1);P(hrL,8,-1+o,1,1)}if(L.sst==='swept'){P(hr,8,6+o,4,1);P(hrD,11,7+o,1,1)}if(L.sst==='bob'){P(hr,2,9+o,2,4);P(hr,12,9+o,2,4);P(hrD,13,9+o,1,4)}if(L.sst==='pony'){P(L.tie||hrD,11,2+o,2,2)}if(L.band){P(L.band,2,4+o,12,1);P(shade(L.band,.75),2,5+o,12,1)}}
  else if(d===1){P(sk,3,3+o,10,11);P(hr,3,1+o,10,2);P(hr,2,3+o,12,10);P(hrD,12,4+o,2,9);P(hrL,5,2+o,4,1);P(hrD,4,11+o,8,1);
    if(L.style==='long'&&L.sst!=='pony'){P(hr,3,13+o,10,8);P(hrD,11,13+o,2,8)}if(L.style==='bun'){P(hr,5,-1+o,6,3)}if(L.cap)P(L.cap,2,0+o,12,5);if(L.sst==='pony'){P(hr,7,12+o,3,7);P(hrD,9,12+o,1,7);P(L.tie||hrD,7,11+o,3,1)}if(L.sst==='spiky'){P(hr,5,0+o,1,1);P(hr,8,-1+o,2,2);P(hr,11,0+o,1,1)}if(L.band)P(L.band,2,4+o,12,1)}
  else{P(sk,4,3+o,9,11);P(skD,4,13+o,8,1);P(sk,13,9+o,1,2);
    P(hr,4,1+o,8,2);P(hr,3,3+o,10,3);P(hr,3,5+o,4,6);P(hrD,3,6+o,1,5);P(hrL,6,2+o,4,1);P(hr,11,5+o,2,1);
    if(L.style==='long'&&L.sst!=='pony'){P(hr,3,9+o,4,13);P(hrD,3,9+o,1,13)}if(L.sst==='pony'){P(hr,1,5+o,3,9);P(hrD,1,8+o,1,6);P(L.tie||hrD,3,5+o,1,2)}if(L.style==='bun'){P(hr,3,-1+o,5,3)}if(L.sst==='spiky'){P(hr,6,0+o,1,1);P(hr,9,-1+o,2,2)}if(L.sst==='bob'){P(hr,3,9+o,3,4)}if(L.band)P(L.band,3,4+o,10,1);
    if(L.cap){P(L.cap,3,0+o,10,5);P(shade(L.cap,.78),11,4+o,4,1)}
    P(E,10,8+o,2,2);P('#fff',11,8+o,1,1);if(L.glasses){P(E,8,7+o,5,1);P(E,9,7+o,1,3);P(E,12,7+o,1,3)}
    if(L.blush)P('#f0907c',10,11+o,2,1);P('#b5584a',11,11+o,2,1)}}
function frames(L){const out=[];for(let d=0;d<4;d++){out[d]=[];for(let f=0;f<3;f++){const c=document.createElement('canvas');c.width=16;c.height=33;const x=c.getContext('2d');x.translate(0,1);drawChar(x,L,d,f);x.setTransform(1,0,0,1,0,0);outlineC(x,16,33,.34);out[d][f]=c}}return out}
function drawPortrait36(L){const c=document.createElement('canvas');c.width=36;c.height=36;const x=c.getContext('2d'),P=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a+2,b+2,w,h)};
  const sk=L.skin,skD=shade(sk,.84),skL=shade(sk,1.12),hr=L.hair,hrD=shade(hr,.72),hrL=shade(hr,1.3),tp=L.top,tpD=shade(tp,.76),tpL=shade(tp,1.22),E='#2b1d14';
  if(L.style==='long'){P(hr,4,10,24,20);P(hrD,24,10,4,20)}
  P(tp,3,25,26,7);P(tpD,22,25,7,7);P(tpL,5,25,6,2);P(shade(tp,1.35),12,24,8,2);P(skD,12,20,8,5);P(sk,13,24,6,1);
  P(sk,7,5,18,17);P(skD,23,7,2,14);P(skD,8,21,16,1);P(skL,9,7,4,2);
  if(L.style==='bun'){P(hr,11,0,10,4);P(hrL,13,0,4,1)}
  P(hr,6,2,20,5);P(hr,5,5,3,10);P(hr,24,5,3,10);P(hr,8,7,8,2);P(hr,18,7,5,1);P(hrL,10,3,8,2);P(hrD,24,7,2,8);P(hrD,6,9,1,6);
  if(L.cap){P(L.cap,5,1,22,6);P(shade(L.cap,.75),5,7,22,2);P(shade(L.cap,1.3),9,2,7,2)}
  P(hrD,10,10,5,1);P(hrD,18,10,5,1);P(E,11,12,3,4);P(E,19,12,3,4);P('#fff',11,12,1,2);P('#fff',19,12,1,2);
  if(L.glasses){P(E,9,11,7,1);P(E,17,11,7,1);P(E,9,11,1,6);P(E,15,11,1,6);P(E,17,11,1,6);P(E,23,11,1,6);P(E,9,16,7,1);P(E,17,16,7,1);P(E,15,13,2,1)}
  P(skD,16,15,1,3);if(L.blush){P('#f0907c',9,17,3,2);P('#f0907c',21,17,3,2)}P('#b5584a',14,19,5,1);P(shade('#b5584a',.85),15,20,3,1);
  outline(x,36,36);return c}
const FR={},PORT={},PORTX={};for(const k in LOOKS){FR[k]=frames(LOOKS[k]);PORT[k]=drawPortrait(LOOKS[k]);PORTX[k]={n:PORT[k],h:drawPortrait(LOOKS[k],'h'),s:drawPortrait(LOOKS[k],'s'),a:drawPortrait(LOOKS[k],'a')}}

// ---------- tile painting (ImageData) ----------
const PAL={grass:['#5f9e3a','#6aab40','#74b648'],grassD:'#4c8a30',grassL:'#8fcf5a',dirt:['#c08b52','#c9955c','#b98149'],dirtD:'#9a6a3a',dirtL:'#d8ad75',
 stone:['#b3ab9e','#a49c8f','#bdb6aa'],stoneD:'#6f6a63',stoneL:'#d9d3c7',water:['#3f8fd0','#4a9ad8'],waterL:'#a8d8f5',waterD:'#2f6fa6',sand:'#e2c98f',
 wood:['#b9773f','#c4824a','#ae6f3a'],woodD:'#8a5329',mtile:['#d3cab8','#cbc2af'],mtileD:'#a99f8c',cafA:'#ecd9b8',cafB:'#c98b62'};
function rgb(c){return hex(c)}
function paintGround(map){const w=map.W*TS,h=map.H*TS,img=new ImageData(w,h),a=img.data,set=(x,y,c)=>{if(x<0||y<0||x>=w||y>=h)return;const[r,g,b]=typeof c==='string'?rgb(c):c,k=(y*w+x)*4;a[k]=r;a[k+1]=g;a[k+2]=b;a[k+3]=255};
  const C={};const cc=c=>C[c]||(C[c]=rgb(c));const T=(tx,ty)=>tx<0||ty<0||tx>=map.W||ty>=map.H?'#':map.g[ty][tx];
  for(let ty=0;ty<map.H;ty++)for(let tx=0;tx<map.W;tx++){const t=map.g[ty][tx],X=tx*TS,Y=ty*TS;
    for(let j=0;j<TS;j++)for(let i=0;i<TS;i++){const x=X+i,y=Y+j,n=hash(x,y),n2=hash(x>>2,y>>2,7);let c;
      switch(t){
      case'g':case'f':c=n<.06?PAL.grassD:n>.95?PAL.grassL:PAL.grass[n2<.33?0:n2<.7?1:2];break;
      case'd':c=n<.08?PAL.dirtD:n>.94?PAL.dirtL:PAL.dirt[n2<.4?0:n2<.8?1:2];break;
      case'c':{const row=y>>2,ox=(row%2)*3,sx=(x+ox)%6,sy=y%4,id=hash((x+ox)/6|0,row,3);c=sx===0||sy===0?PAL.stoneD:sx===1||sy===1?PAL.stoneL:id<.33?PAL.stone[0]:id<.66?PAL.stone[1]:PAL.stone[2];if(n>.97)c=PAL.stoneD;break}
      case'w':{c=PAL.water[n2<.5?0:1];if((y%6===0)&&hash(x>>2,y,5)>.7)c=PAL.waterL;if(map.outdoor&&ty>=30){const dp=Math.min(1,(ty-29.5)/4);c=shade(c,1-dp*.28)}break}
      case'p':{const r=j%5,seam=r===0,post=(i<2||i>13)&&j%8<3;c=post?'#4a2c18':seam?'#6b4428':n<.08?'#8a5a36':(Math.floor(i/5)+Math.floor(j/5))%2?'#b07a46':'#a86d3c';break}
      case's':{const wet=T(tx,ty+1)==='w'&&j>9;c=wet?(n<.1?'#bfa06a':'#d4b77d'):n<.05?'#d2b47c':n>.96?'#fff3cf':n2<.5?'#ead6a0':'#e4cd94';if(!wet&&hash(x,y,77)>.996)c='#f6e0e8';break}
      case'F':{const r=j>>2,ox=(r%2)*8,seam=(i+ox)%16===0||j%4===0;c=seam?PAL.woodD:n<.06?shade(PAL.wood[0],.88):PAL.wood[r%3];break}
      case'M':c=(i%8===0||j%8===0)?PAL.mtileD:PAL.mtile[((x>>3)+(y>>3))%2];if(n>.96)c=PAL.mtileD;break;
      case'K':c=((x>>3)+(y>>3))%2?PAL.cafA:PAL.cafB;if(n<.04)c=shade(c,.92);break;
      case'W':{const wy=ty*TS+j;c=wy<2?'#b98d5a':wy<21?((x%8===0)?'#d6b986':((x%8===4&&wy%6===3)?'#d9a0a0':'#ead4a6')):wy<23?'#c48a52':wy<24?'#8a5329':wy>29?'#6e4220':((x%8===0)?'#7d4c26':'#9a6233');break}
      case'V':c=(j===0&&T(tx,ty-1)!=='V')?'#3a2418':'#231a20';break;
      default:c='#231a20'}
      set(x,y,cc(c))}
    // edges: grass tufts over dirt/stone borders, sand ring around water
    if(t==='d'||t==='c'){for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const nt=T(tx+dx,ty+dy);if(nt==='g'||nt==='f'){for(let k=0;k<TS;k++){const ex=dx?(dx<0?X:X+TS-1):X+k,ey=dy?(dy<0?Y:Y+TS-1):Y+k;if(hash(ex,ey,11)<.55)set(ex,ey,cc(PAL.grass[1]));if(hash(ex,ey,12)<.25)set(ex+(dx?(dx<0?1:-1):0),ey+(dy?(dy<0?1:-1):0),cc(PAL.grassD))}}}}
    if(t==='w'){for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const nt=T(tx+dx,ty+dy);if(nt!=='w'&&nt!=='#'&&nt!=='s'&&nt!=='p'){for(let k=0;k<TS;k++)for(let q=0;q<3;q++){const ex=dx?(dx<0?X+q:X+TS-1-q):X+k,ey=dy?(dy<0?Y+q:Y+TS-1-q):Y+k;set(ex,ey,cc(q<2?PAL.sand:PAL.waterD))}}}}
    if(t==='g'){for(let k=0;k<3;k++){const h1=hash(tx,ty,20+k);if(h1>.55){const gx=X+2+Math.floor(hash(tx,ty,30+k)*11),gy=Y+3+Math.floor(hash(tx,ty,40+k)*10);set(gx,gy,cc(PAL.grassD));set(gx+2,gy,cc(PAL.grassD));set(gx+1,gy+1,cc(PAL.grassD));set(gx+1,gy-1,cc(PAL.grassL))}}}
    if(t==='f'){const cols=['#ff8fb1','#ffd35c','#9ec9ff','#ffffff','#ff6b6b'];for(let k=0;k<4;k++){const fx=X+2+Math.floor(hash(tx,ty,50+k)*12),fy=Y+2+Math.floor(hash(tx,ty,60+k)*12),fc=cc(cols[Math.floor(hash(tx,ty,70+k)*cols.length)]);set(fx,fy,fc);set(fx+1,fy,fc);set(fx,fy+1,fc);set(fx+1,fy+1,cc('#fff3b0'));set(fx,fy+2,cc(PAL.grassD))}}}
  return img}

// ---------- object painters (canvas) ----------
function R(x,c,a,b,w,h){x.fillStyle=c;x.fillRect(a,b,w,h)}
function disc(x,cx,cy,r,c){x.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));x.fillRect(cx-w,cy+j,w*2+1,1)}}
function building(x,o){const X=o.x*TS,Y=o.y*TS,Wp=o.w*TS,roofH=3*TS,wallY=Y+roofH,wallH=3*TS;
  // wall
  if(o.wall==='plank'){for(let i=0;i<Wp;i+=4){R(x,i%8?'#d9a066':'#cf955c',X+i,wallY,4,wallH);R(x,'#b07a46',X+i,wallY,1,wallH)}}
  else if(o.wall==='brick'){R(x,'#c49a7a',X,wallY,Wp,wallH);for(let j=0;j<wallH;j+=6){R(x,'#a97a5c',X,wallY+j,Wp,1);for(let i=(j/6%2)*6;i<Wp;i+=12)R(x,'#a97a5c',X+i,wallY+j,1,6)}}
  else{R(x,'#efe0c2',X,wallY,Wp,wallH);for(let i=0;i<Wp;i+=24)R(x,'#7a4b2e',X+i,wallY,3,wallH);R(x,'#7a4b2e',X,wallY+wallH-6,Wp,3)}
  R(x,'#00000044',X,wallY,Wp,4);R(x,'#7a5a3c',X,wallY+wallH-2,Wp,2);
  // windows
  for(const wx of o.win){const px=X+wx*TS+2,py=wallY+8;R(x,'#5e3a22',px-1,py-1,14,14);R(x,'#9fd3e8',px,py,12,12);R(x,'#c9ecf8',px+1,py+1,4,2);R(x,'#c9ecf8',px+1,py+1,2,4);R(x,'#5e3a22',px+5,py,2,12);R(x,'#5e3a22',px,py+5,12,2);R(x,'#7a4b2e',px-2,py+12,16,3);if(o.flowers){R(x,'#4f9a4a',px-1,py+15,14,3);R(x,'#ff8fb1',px+1,py+14,2,2);R(x,'#ffd35c',px+6,py+14,2,2);R(x,'#ff8fb1',px+10,py+14,2,2)}}
  // door
  const dx=X+(o.door-o.x)*TS,dy=wallY+wallH-26;R(x,'#4a2c18',dx+1,dy-1,14,27);R(x,'#8a5530',dx+2,dy,12,26);R(x,'#9c6438',dx+3,dy+1,4,24);R(x,'#7a4b2e',dx+7,dy,1,26);R(x,'#ffd35c',dx+11,dy+13,2,2);R(x,'#00000033',dx+2,dy,12,2);
  // awning
  if(o.awn){const ay=wallY+2;for(let i=0;i<Wp;i+=8){R(x,o.awn,X+i,ay,4,9);R(x,'#fff4e6',X+i+4,ay,4,9)}for(let i=0;i<Wp;i+=4)R(x,i%8<4?o.awn:'#fff4e6',X+i+1,ay+9,2,2);R(x,'#00000033',X,ay+11,Wp,2)}
  // roof (shingles)
  const rc=o.roof,rD=shade(rc,.72),rL=shade(rc,1.2);R(x,rD,X-4,Y+6,Wp+8,roofH-4);
  for(let j=0;j<roofH-6;j+=5){const row=j/5|0;for(let i=-4+(row%2)*4;i<Wp+4;i+=8){const t=hash(i,j,o.x);R(x,t<.15?rD:t>.85?rL:rc,X+i,Y+8+j,7,4);R(x,rD,X+i,Y+12+j,7,1)}}
  R(x,rL,X-4,Y+6,Wp+8,3);R(x,rD,X-4,Y+roofH-1,Wp+8,3);R(x,'#00000055',X-4,Y+roofH+1,Wp+8,2);
  if(o.chim){R(x,'#8a6a5a',X+o.chim*TS,Y-4,10,14);R(x,'#6f5446',X+o.chim*TS,Y-4,10,3)}}
function tree(g,f,tx,ty,v){const cx=tx*TS+8,by=ty*TS+14;disc(g,cx,by,9,'#00000030');
  R(g,'#6b4428',cx-3,by-14,6,14);R(g,'#8a5a36',cx-2,by-14,2,14);R(g,'#6b4428',cx-5,by-2,10,2);
  const C=v?['#2f6e36','#3f8a42','#58a64c','#7cc35e']:['#356f2e','#4a8f38','#63ab48','#86c95f'],blobs=[[0,-26,12],[-8,-20,9],[8,-20,9],[-5,-32,8],[6,-31,8],[0,-16,9]];
  for(const[bx,byy,r]of blobs)disc(f,cx+bx,by+byy,r,C[0]);for(const[bx,byy,r]of blobs)disc(f,cx+bx-1,by+byy-1,r-2,C[1]);
  for(const[bx,byy,r]of blobs)disc(f,cx+bx-3,by+byy-3,Math.max(2,r-6),C[2]);for(let k=0;k<10;k++){const a=hash(tx,ty,k),b=hash(ty,tx,k);R(f,C[3],cx-10+Math.floor(a*16),by-38+Math.floor(b*18),2,2)}
  if(v==='fruit')for(let k=0;k<5;k++)R(f,'#e8443a',cx-9+Math.floor(hash(tx,k,3)*18),by-34+Math.floor(hash(k,ty,4)*20),2,2)}
function bush(x,tx,ty){const cx=tx*TS+8,cy=ty*TS+9;disc(x,cx,cy+5,7,'#00000025');disc(x,cx,cy,7,'#3a7a34');disc(x,cx-1,cy-1,5,'#4f9a3f');disc(x,cx-2,cy-2,2,'#7cc35e');R(x,'#ff8fb1',cx+2,cy-1,2,2);R(x,'#ff8fb1',cx-4,cy+2,2,2)}
function fence(x,tx,ty,n){const X=tx*TS,Y=ty*TS;for(let i=0;i<n;i++){R(x,'#9a6a3c',X+i*TS+1,Y+3,3,12);R(x,'#b8844e',X+i*TS+1,Y+3,1,12);R(x,'#9a6a3c',X+i*TS,Y+6,TS,2);R(x,'#9a6a3c',X+i*TS,Y+11,TS,2);R(x,'#c99a62',X+i*TS,Y+6,TS,1)}}
function lamp(x,tx,ty){const cx=tx*TS+8,by=ty*TS+15;disc(x,cx,by,4,'#00000030');R(x,'#2f2f38',cx-1,by-26,3,26);R(x,'#2f2f38',cx-3,by-2,7,2);R(x,'#2f2f38',cx-4,by-32,9,2);R(x,'#ffe08a',cx-3,by-30,7,5);R(x,'#fff3c4',cx-2,by-29,2,2);R(x,'#2f2f38',cx-4,by-25,9,2)}
function bench(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000025',X+1,Y+13,30,3);R(x,'#7a4b2e',X+2,Y+9,3,6);R(x,'#7a4b2e',X+27,Y+9,3,6);R(x,'#a86d3c',X,Y+6,32,4);R(x,'#c98a52',X,Y+6,32,1);R(x,'#a86d3c',X,Y+1,32,3);R(x,'#7a4b2e',X+2,Y+1,2,8);R(x,'#7a4b2e',X+28,Y+1,2,8)}
function crate(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000025',X+1,Y+13,15,3);R(x,'#a8743f',X+1,Y+2,14,12);R(x,'#7a4b2e',X+1,Y+2,14,1);R(x,'#7a4b2e',X+1,Y+13,14,1);R(x,'#7a4b2e',X+1,Y+7,14,1);R(x,'#c48f56',X+2,Y+3,12,2)}
function sack(x,tx,ty){const cx=tx*TS+8,cy=ty*TS+9;disc(x,cx,cy+4,6,'#00000025');disc(x,cx,cy,6,'#d8c39a');disc(x,cx-1,cy-1,4,'#e8d6b0');R(x,'#a88a5a',cx-2,cy-7,4,3)}
function barrel(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000025',X+2,Y+13,12,3);R(x,'#8a5a36',X+3,Y+1,10,14);R(x,'#a86d3c',X+4,Y+1,3,14);R(x,'#4a4a52',X+3,Y+4,10,1);R(x,'#4a4a52',X+3,Y+11,10,1);R(x,'#6b4428',X+3,Y+1,10,1)}
function kiosk(x,o){const X=o.x*TS,Y=o.y*TS,W=o.w*TS;R(x,'#00000030',X,Y+28,W,4);R(x,'#d26a1f',X,Y+12,W,18);R(x,'#e98a3a',X,Y+12,W,3);R(x,'#9a4a14',X,Y+27,W,3);
  for(let i=4;i<W-8;i+=12){R(x,'#d7a56b',X+i,Y+4,10,9);R(x,'#b98446',X+i+4,Y+4,2,9);R(x,'#efc98f',X+i+1,Y+5,3,2)}R(x,'#d7a56b',X+8,Y-4,10,8);R(x,'#b98446',X+12,Y-4,2,8);
  for(let i=0;i<W;i+=8){R(x,'#e8581f',X+i,Y-14,4,8);R(x,'#fff4e6',X+i+4,Y-14,4,8)}R(x,'#5a3a22',X+2,Y-14,2,28);R(x,'#5a3a22',X+W-4,Y-14,2,28)}
function table(x,tx,ty,umb){const cx=tx*TS+8,cy=ty*TS+8;disc(x,cx,cy+6,6,'#00000025');R(x,'#6b4428',cx-1,cy,3,8);disc(x,cx,cy-1,6,'#a86d3c');disc(x,cx-1,cy-2,4,'#c48a52');R(x,'#fff',cx-3,cy-4,3,3);R(x,'#7a4b2e',cx-2,cy-3,1,1);
  if(umb){R(x,'#ddd',cx,cy-20,1,18);disc(x,cx,cy-22,9,'#e8443a');for(let a=-8;a<=8;a+=4)R(x,'#fff4e6',cx+a,cy-24,2,6)}}
function chair(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#7a4b2e',X+4,Y+4,8,3);R(x,'#7a4b2e',X+4,Y+7,2,7);R(x,'#7a4b2e',X+10,Y+7,2,7);R(x,'#a86d3c',X+4,Y+7,8,3)}
function pot(x,tx,ty,c){const cx=tx*TS+8,by=ty*TS+15;disc(x,cx,by-1,5,'#00000025');R(x,'#b85a32',cx-4,by-8,8,7);R(x,'#d0703f',cx-4,by-8,8,2);disc(x,cx,by-13,6,c||'#3f8a42');disc(x,cx-1,by-14,4,'#5aae55');R(x,'#86c95f',cx-3,by-16,2,2)}
// interiors
function paintBed(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+2,Y+30,28,3);R(x,'#7a4b2e',X+1,Y-6,30,9);R(x,'#9a6438',X+2,Y-5,28,3);R(x,'#7a4b2e',X+1,Y+2,30,29);
  R(x,'#f4f1ea',X+4,Y+3,24,7);R(x,'#d9d3c7',X+4,Y+8,24,2);for(let j=0;j<18;j+=6)for(let i=0;i<24;i+=6)R(x,((i+j)/6)%2?'#5f86b8':'#7fa8d8',X+4+i,Y+11+j,6,6);R(x,'#ffffff44',X+4,Y+11,24,1)}
function desk(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+1,Y+14,30,3);R(x,'#7a4b2e',X,Y+2,32,12);R(x,'#a86d3c',X,Y+2,32,3);R(x,'#6b4428',X+2,Y+14,3,2);R(x,'#6b4428',X+27,Y+14,3,2);
  R(x,'#3a3f4a',X+5,Y-8,14,10);R(x,'#7fd6c9',X+6,Y-7,12,8);R(x,'#c9f2ec',X+7,Y-6,5,1);R(x,'#ffd35c',X+8,Y-4,6,1);R(x,'#c9ccd4',X+3,Y+2,18,2);
  R(x,'#ffd35c',X+23,Y-6,6,4);R(x,'#3a3a3a',X+25,Y-2,2,4);R(x,'#fff',X+22,Y+4,4,4);R(x,'#a0522d',X+23,Y+5,2,1)}
function shelf(x,tx,ty,w,kind){const X=tx*TS,Y=ty*TS-14,W=w*TS;R(x,'#5e3a22',X,Y,W,30);R(x,'#7a4b2e',X+1,Y+1,W-2,28);
  const cols=kind==='jar'?['#ff8fa3','#7fd6c9','#ffd35c','#c9a0ff','#9fe08a']:['#c0392b','#2e86de','#27ae60','#f39c12','#8e44ad','#16a085'];
  for(let r=0;r<3;r++){R(x,'#5e3a22',X+1,Y+9+r*9,W-2,1);for(let i=2;i<W-3;i+=kind==='jar'?6:3){const c=cols[Math.floor(hash(tx*7+i,r,ty)*cols.length)];if(kind==='jar'){R(x,c,X+i,Y+3+r*9,5,6);R(x,'#ffffff66',X+i+1,Y+4+r*9,1,3)}else R(x,c,X+i,Y+2+r*9+Math.floor(hash(i,r)*2),2,7-Math.floor(hash(i,r)*2))}}}
function rug(x,tx,ty,w,h){const X=tx*TS,Y=ty*TS,W=w*TS,H=h*TS;R(x,'#b8504a',X+2,Y+2,W-4,H-4);R(x,'#e8c070',X+4,Y+4,W-8,H-8);R(x,'#b8504a',X+6,Y+6,W-12,H-12);for(let i=10;i<W-10;i+=8)R(x,'#e8c070',X+i,Y+H/2-1,4,2)}
function boxes(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+1,Y+13,30,3);for(const[a,b,w,h]of[[1,4,14,11],[16,6,14,9],[6,-6,12,10]]){R(x,'#c9935a',X+a,Y+b,w,h);R(x,'#a8743f',X+a,Y+b,w,1);R(x,'#efc98f',X+a+w/2-1,Y+b,2,h);R(x,'#a8743f',X+a,Y+b+h-1,w,1)}R(x,'#e0d4b8',X+24,Y+1,6,5);R(x,'#9a8a6a',X+26,Y+3,2,1)}
function wallWindow(x,tx,ty){const X=tx*TS,Y=ty*TS+3;R(x,'#5e3a22',X-1,Y-1,34,22);R(x,'#9fd3e8',X,Y,32,20);R(x,'#c9ecf8',X+2,Y+2,8,3);R(x,'#5e3a22',X+15,Y,2,20);R(x,'#5e3a22',X,Y+9,32,2);R(x,'#e8a0a0',X-3,Y-2,6,24);R(x,'#e8a0a0',X+29,Y-2,6,24);R(x,'#7a4b2e',X-2,Y+20,36,3)}
function counter(x,tx,ty,w,kind){const X=tx*TS,Y=ty*TS,W=w*TS;R(x,'#00000030',X,Y+14,W,3);R(x,'#7a4b2e',X,Y+2,W,13);R(x,'#a86d3c',X,Y+2,W,4);R(x,'#c48a52',X,Y+2,W,1);for(let i=8;i<W;i+=16)R(x,'#6b4428',X+i,Y+7,1,8);
  if(kind==='market')for(let i=2;i<W-10;i+=14){disc(x,X+i+6,Y+1,5,'#c9a46a');disc(x,X+i+6,Y-1,4,['#e8443a','#ffd35c','#9fe08a','#ff8fb1'][(i/14|0)%4])}
  if(kind==='cafe'){R(x,'#4a4a52',X+4,Y-10,14,13);R(x,'#c0c0c8',X+6,Y-8,10,3);R(x,'#2a2a30',X+9,Y-3,4,3);R(x,'#fff',X+24,Y-2,4,4);R(x,'#fff',X+30,Y-2,4,4);R(x,'#f4d0a0',X+40,Y-6,14,8);R(x,'#ffffff88',X+40,Y-6,14,1);disc(x,X+44,Y-3,2,'#e88a8a');disc(x,X+50,Y-3,2,'#8a5a36')}}
function chalk(x,tx,ty){const X=tx*TS,Y=ty*TS+3;R(x,'#5e3a22',X-1,Y-1,34,22);R(x,'#2f3b33',X,Y,32,20);R(x,'#fff',X+4,Y+4,12,1);R(x,'#fff',X+4,Y+8,18,1);R(x,'#ffd35c',X+4,Y+12,10,1);R(x,'#fff',X+4,Y+16,16,1)}
function lantern(x,tx,ty){const cx=tx*TS+8,Y=ty*TS;R(x,'#5e3a22',cx,Y,1,6);R(x,'#e8443a',cx-4,Y+6,9,8);R(x,'#ffd35c',cx-2,Y+8,5,4)}
function mat(x,tx,ty){R(x,'#8a4a3a',tx*TS+2,ty*TS+3,12,10);R(x,'#a85a4a',tx*TS+3,ty*TS+4,10,8)}

// ---------- maps ----------

// ---------- v1.4 detail painters ----------
function paintBed2(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000038',X+1,Y+29,31,4);
  R(x,'#4a2a16',X,Y-9,32,13);R(x,'#7a4b2e',X+1,Y-8,30,11);R(x,'#9a6438',X+2,Y-7,28,2);for(let i=4;i<30;i+=6)R(x,'#5e3a22',X+i,Y-4,2,6);R(x,'#b07a44',X+1,Y-9,30,1);
  R(x,'#4a2a16',X,Y+2,32,29);R(x,'#7a4b2e',X+1,Y+3,30,27);
  R(x,'#efe9dc',X+3,Y+3,12,7);R(x,'#efe9dc',X+17,Y+3,12,7);R(x,'#d3ccbd',X+3,Y+8,12,2);R(x,'#d3ccbd',X+17,Y+8,12,2);R(x,'#ffffff',X+4,Y+4,5,2);R(x,'#ffffff',X+18,Y+4,5,2);
  R(x,'#3f5f99',X+2,Y+11,28,18);for(let j=0;j<16;j+=4)for(let i=0;i<28;i+=4)if(((i+j)/4)%2)R(x,'#5a82c4',X+2+i,Y+12+j,4,4);
  R(x,'#f2e6c8',X+2,Y+11,28,3);R(x,'#d9c9a2',X+2,Y+13,28,1);R(x,'#2f4a7a',X+2,Y+27,28,2);R(x,'#ffffff30',X+3,Y+15,1,12);
  R(x,'#4a2a16',X,Y+29,32,3);R(x,'#9a6438',X+1,Y+29,30,1)}
function nightstand(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+1,Y+13,14,3);R(x,'#4a2a16',X+1,Y+1,14,13);R(x,'#9a6438',X+2,Y+2,12,11);R(x,'#b07a44',X+2,Y+2,12,2);R(x,'#7a4b2e',X+3,Y+6,10,1);R(x,'#ffd35c',X+7,Y+8,2,1);
  R(x,'#3a3a3a',X+7,Y-5,2,7);R(x,'#ffe7a0',X+3,Y-11,10,7);R(x,'#f5c15a',X+3,Y-5,10,1);disc(x,X+8,Y-8,9,'#ffe9a018')}
function desk2(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000035',X,Y+14,32,3);R(x,'#4a2a16',X,Y+1,32,14);R(x,'#9a6438',X+1,Y+2,30,12);R(x,'#c48a52',X+1,Y+2,30,2);
  R(x,'#7a4b2e',X+20,Y+5,10,8);R(x,'#7a4b2e',X+20,Y+8,10,1);R(x,'#ffd35c',X+24,Y+6,2,1);R(x,'#ffd35c',X+24,Y+10,2,1);R(x,'#5e3a22',X+2,Y+14,3,2);R(x,'#5e3a22',X+27,Y+14,3,2);
  R(x,'#2a2d36',X+4,Y-9,15,11);R(x,'#5fc7d8',X+5,Y-8,13,8);R(x,'#c9f2ec',X+6,Y-7,6,1);R(x,'#ffd35c',X+6,Y-5,8,1);R(x,'#ff8fa3',X+6,Y-3,4,1);R(x,'#b8bcc8',X+3,Y+1,17,2);R(x,'#8a8e9a',X+3,Y+2,17,1);disc(x,X+11,Y-4,10,'#7fe0f010');
  R(x,'#f4f1ea',X+23,Y-3,5,5);R(x,'#c0392b',X+24,Y-2,3,1);R(x,'#3a3a3a',X+28,Y-1,1,3);
  R(x,'#5e3a22',X+8,Y+17,14,5);R(x,'#7a4b2e',X+8,Y+16,14,2)}
function bookcase(x,tx,ty){const X=tx*TS,Y=ty*TS-18;R(x,'#00000030',X,Y+33,16,3);R(x,'#4a2a16',X,Y,16,34);R(x,'#7a4b2e',X+1,Y+1,14,32);
  const cols=['#c0392b','#2e86de','#27ae60','#f39c12','#8e44ad','#16a085','#e8c070'];for(let r=0;r<3;r++){R(x,'#4a2a16',X+1,Y+11+r*10,14,2);for(let i=2;i<14;i+=2){const h=6+Math.floor(hash(i,r,tx)*3);R(x,cols[Math.floor(hash(tx+i,r)*cols.length)],X+i,Y+11+r*10-h,2,h)}}
  disc(x,X+8,Y-3,4,'#3f8a42');disc(x,X+6,Y-5,3,'#58a64c');R(x,'#b85a32',X+5,Y-1,6,2)}
function plant(x,tx,ty,big){const cx=tx*TS+8,by=ty*TS+15;disc(x,cx,by-1,6,'#00000028');R(x,'#8a3f22',cx-5,by-9,10,9);R(x,'#b85a32',cx-4,by-9,8,8);R(x,'#d9774a',cx-4,by-9,8,2);
  const L=big?[[-7,-20],[6,-21],[-4,-26],[3,-27],[0,-17],[-9,-14],[8,-15]]:[[-5,-14],[4,-15],[0,-18],[-2,-12]];for(const[a,b]of L){disc(x,cx+a,by+b,big?4:3,'#2f6e36');disc(x,cx+a,by+b-1,big?3:2,'#4f9a4a')}R(x,'#2f6e36',cx-1,by-14,2,6)}
function frame(x,tx,ty){const X=tx*TS+2,Y=ty*TS+5;R(x,'#5e3a22',X-1,Y-1,14,12);R(x,'#9fd3e8',X,Y,12,10);R(x,'#6aab40',X,Y+6,12,4);disc(x,X+8,Y+3,2,'#ffd35c')}
function clock(x,tx,ty){const cx=tx*TS+8,cy=ty*TS+10;disc(x,cx,cy,6,'#4a2a16');disc(x,cx,cy,5,'#f4f1ea');R(x,'#3a3a3a',cx,cy-4,1,4);R(x,'#3a3a3a',cx,cy,3,1)}
function rug2(x,tx,ty,w,h){const X=tx*TS,Y=ty*TS,W=w*TS,H=h*TS;R(x,'#00000020',X+3,Y+3,W-4,H-4);R(x,'#8a3a36',X+2,Y+2,W-4,H-4);R(x,'#c05a4a',X+3,Y+3,W-6,H-6);R(x,'#e8c070',X+6,Y+6,W-12,H-12);R(x,'#c05a4a',X+8,Y+8,W-16,H-16);
  for(let i=12;i<W-12;i+=8){R(x,'#e8c070',X+i,Y+H/2-2,4,4);R(x,'#8a3a36',X+i+1,Y+H/2-1,2,2)}for(let i=4;i<W-4;i+=3){R(x,'#e8d8b0',X+i,Y,1,2);R(x,'#e8d8b0',X+i,Y+H-2,1,2)}}
function moto(x,tx,ty,c){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X,Y+13,18,3);disc(x,X+3,Y+11,3,'#222');disc(x,X+15,Y+11,3,'#222');disc(x,X+3,Y+11,1,'#999');disc(x,X+15,Y+11,1,'#999');
  R(x,c,X+3,Y+5,12,5);R(x,shade(c,.7),X+3,Y+9,12,1);R(x,'#2a2a2a',X+5,Y+3,7,2);R(x,'#c0c0c8',X+14,Y+2,2,6);R(x,'#ffe7a0',X+15,Y+5,2,2)}
function cart(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X,Y+14,30,3);disc(x,X+6,Y+13,3,'#333');disc(x,X+24,Y+13,3,'#333');R(x,'#2f6fb5',X+1,Y+3,28,9);R(x,'#4f8fd5',X+1,Y+3,28,2);
  R(x,'#cfe8f5',X+3,Y-5,24,8);R(x,'#ffffff66',X+4,Y-4,6,2);R(x,'#e8b04a',X+6,Y-2,8,3);R(x,'#d98a3a',X+16,Y-2,8,3);R(x,'#d9443a',X,Y-12,30,5);for(let i=0;i<30;i+=6)R(x,'#fff',X+i,Y-12,3,5);R(x,'#7a4b2e',X+1,Y-7,2,4);R(x,'#7a4b2e',X+27,Y-7,2,4)}
function bin(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+3,Y+13,10,3);R(x,'#2f7a4a',X+4,Y+3,8,11);R(x,'#3f9a5a',X+3,Y+2,10,2);R(x,'#ffffff55',X+5,Y+5,1,7)}
function manhole(x,tx,ty){const cx=tx*TS+8,cy=ty*TS+8;disc(x,cx,cy,5,'#5e5e66');disc(x,cx,cy,4,'#7a7a84');R(x,'#5e5e66',cx-3,cy,7,1);R(x,'#5e5e66',cx,cy-3,1,7)}
function lights(f,ax,ay,bx,by){const N=Math.round((bx-ax)/6);for(let i=0;i<=N;i++){const t=i/N,px=ax+(bx-ax)*t,py=ay+(by-ay)*t+Math.sin(t*Math.PI)*10;R(f,'#3a3a3a',px,py,2,1);if(i%1===0&&i>0&&i<N)R(f,['#ffd35c','#ff8fa3','#7fd6c9','#9fe08a'][i%4],px,py+1,2,2)}}
function arcade(x,tx,ty){const X=tx*TS,Y=ty*TS-14;R(x,'#00000035',X,Y+29,16,3);R(x,'#2a1c40',X+1,Y,14,30);R(x,'#4a3a7a',X+2,Y+1,12,28);R(x,'#ff8fa3',X+2,Y+1,12,3);R(x,'#14111a',X+3,Y+6,10,8);R(x,'#7fe0f0',X+4,Y+7,8,6);R(x,'#ffd35c',X+6,Y+9,3,2);R(x,'#c9935a',X+3,Y+16,10,4);R(x,'#e8443a',X+5,Y+17,2,2);R(x,'#2f6fb5',X+9,Y+17,2,2);R(x,'#14111a',X+5,Y+22,6,1)}

// ---------- v1.6 props: mailbox, shop upgrades ----------
var ROOMUP={};
function mailboxArt(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+3,Y+13,11,3);R(x,'#4a2a16',X+7,Y+2,3,12);R(x,'#6b3f22',X+8,Y+2,1,12);
  R(x,'#2a1c14',X+1,Y-6,15,9);R(x,'#3f6fae',X+2,Y-5,13,7);R(x,'#6a98d8',X+2,Y-5,13,1);R(x,'#2a4f86',X+2,Y+1,13,1);R(x,'#1c3560',X+5,Y-3,7,1);R(x,'#ffd35c',X+12,Y-1,2,1);
  R(x,'#5e3a22',X+15,Y-11,1,8);R(x,'#e8443a',X+15,Y-11,4,3);R(x,'#b8302a',X+15,Y-9,4,1)}
function ringLight(x,tx,ty){const X=tx*TS,Y=ty*TS,c0=X+8,cy=Y-11;R(x,'#00000030',X+3,Y+13,10,3);R(x,'#3a3a44',c0,cy+6,1,20);R(x,'#3a3a44',c0-4,Y+13,9,2);R(x,'#55555f',c0-1,Y+12,3,1);
  disc(x,c0,cy,11,'#fff6c810');for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){const d=Math.hypot(i,j);if(d>4.6&&d<=6.4)R(x,j<0?'#fffbe8':'#f3ecd0',c0+i,cy+j,1,1);else if(d>6.4&&d<=7.4)R(x,'#3a3a44',c0+i,cy+j,1,1)}
  R(x,'#2a2a34',c0-1,cy-2,3,5);R(x,'#5fc7d8',c0,cy-1,1,3)}
function packTable(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000035',X+1,Y+13,30,3);R(x,'#4a2a16',X,Y+1,32,10);R(x,'#b07a44',X+1,Y+2,30,7);R(x,'#d09a5e',X+1,Y+2,30,1);R(x,'#6b3f22',X+1,Y+9,30,2);
  R(x,'#5e3a22',X+2,Y+11,3,4);R(x,'#5e3a22',X+27,Y+11,3,4);R(x,'#3a2a1e',X+3,Y+5,26,1);
  for(const[a,b,w,h]of[[3,-6,11,9],[5,-12,8,6]]){R(x,'#c9935a',X+a,Y+b,w,h);R(x,'#a8743f',X+a,Y+b,w,1);R(x,'#efc98f',X+a+Math.floor(w/2)-1,Y+b,2,h)}
  disc(x,X+21,Y+1,3,'#9aa0aa');disc(x,X+21,Y+1,1,'#4a4e58');R(x,'#fffaf0',X+25,Y-1,5,3);R(x,'#c0392b',X+26,Y,3,1)}
function shelfRack(x,tx,ty){const X=tx*TS,Y=ty*TS-6;R(x,'#00000030',X+1,Y+35,15,3);R(x,'#6a6e78',X+1,Y,2,37);R(x,'#6a6e78',X+13,Y,2,37);
  const C=['#e86a5a','#5aa0e8','#f2c94c','#7fd6c9','#ee7fac','#9a7ae2'];[2,13,24].forEach((b,k)=>{R(x,'#8a8e98',X+1,Y+b+8,14,2);R(x,'#b8bcc6',X+1,Y+b+8,14,1);for(let i=0;i<3;i++){const c=C[(k*3+i)%6];R(x,c,X+3+i*4,Y+b+2,3,6);R(x,'#ffffff55',X+3+i*4,Y+b+2,3,1)}})}
function labelPrinter(x,tx,ty){const X=tx*TS+5,Y=ty*TS-4;R(x,'#00000030',X,Y+6,12,2);R(x,'#55555f',X,Y,12,7);R(x,'#e8e8ee',X+1,Y+1,10,5);R(x,'#3a3a44',X+2,Y+1,8,1);R(x,'#fffaf0',X+3,Y-3,6,4);R(x,'#3a3a44',X+4,Y-2,4,1);R(x,'#7cf08a',X+9,Y+4,1,1)}

function interiorFX(m,g){const W=m.W*TS,H=m.H*TS;
  for(let k=0;k<7;k++){g.fillStyle=`rgba(40,20,10,${.26-k*.035})`;g.fillRect(TS,2*TS+k,W-2*TS,1)}
  for(let k=0;k<4;k++){g.fillStyle=`rgba(40,20,10,${.16-k*.04})`;g.fillRect(TS+k,2*TS,1,H-3*TS);g.fillRect(W-TS-1-k,2*TS,1,H-3*TS)}
  for(const[wx,ww]of(m.wins||[])){const x0=wx*TS,x1=x0+ww*TS;g.fillStyle='rgba(255,236,180,.13)';g.beginPath();g.moveTo(x0,2*TS);g.lineTo(x1,2*TS);g.lineTo(x1+18,5.2*TS);g.lineTo(x0+18,5.2*TS);g.closePath();g.fill()}
  g.fillStyle='#c8732e';for(let ty=0;ty<m.H;ty++)for(let tx=0;tx<m.W;tx++){if(m.g[ty][tx]!=='V')continue;const T=(a,b)=>a>=0&&b>=0&&a<m.W&&b<m.H?m.g[b][a]:'V',X=tx*TS,Y=ty*TS;
    if(T(tx+1,ty)!=='V')g.fillRect(X+TS-3,Y,3,TS);if(T(tx-1,ty)!=='V')g.fillRect(X,Y,3,TS);if(T(tx,ty-1)!=='V')g.fillRect(X,Y,TS,3);if(T(tx,ty+1)!=='V')g.fillRect(X,Y+TS-3,TS,3)}
  g.fillStyle='#8a4a1e';for(let ty=0;ty<m.H;ty++)for(let tx=0;tx<m.W;tx++){if(m.g[ty][tx]!=='V')continue;const T=(a,b)=>a>=0&&b>=0&&a<m.W&&b<m.H?m.g[b][a]:'V',X=tx*TS,Y=ty*TS;
    if(T(tx+1,ty)!=='V')g.fillRect(X+TS-4,Y,1,TS);if(T(tx-1,ty)!=='V')g.fillRect(X+3,Y,1,TS);if(T(tx,ty-1)!=='V')g.fillRect(X,Y+3,TS,1);if(T(tx,ty+1)!=='V')g.fillRect(X,Y+TS-4,TS,1)}}

function mkMap(W,H,fill){return{W,H,g:Array.from({length:H},()=>Array(W).fill(fill)),solid:Array.from({length:H},()=>Array(W).fill(false)),doors:[],paint:[],front:[],lamps:[],signs:[]}}
const fillT=(m,a,b,c,d,t)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)m.g[y][x]=t};
const solidR=(m,a,b,c,d)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)if(m.solid[y])m.solid[y][x]=true};
function buildTown(tier){tier=tier||0;const m=mkMap(46,34,'g');m.outdoor=true;m.tier=tier;
  fillT(m,0,10,45,11,'c');fillT(m,11,12,19,17,'c');fillT(m,4,8,4,9,'d');fillT(m,14,8,14,9,'d');fillT(m,25,8,25,9,'d');fillT(m,13,8,15,8,'d');fillT(m,24,8,26,8,'d');
  fillT(m,1,14,6,17,'g');[[1,14],[2,14],[5,14],[6,14],[1,17],[6,17],[3,16],[4,15]].forEach(([a,b])=>m.g[b][a]='f');fillT(m,15,18,15,25,'d');fillT(m,0,25,45,28,'s');fillT(m,0,29,45,33,'w');fillT(m,15,25,15,25,'d');fillT(m,8,20,22,20,'d');
  [[1,8],[2,8],[6,8],[7,8],[20,13],[21,13],[9,15],[9,16],[22,17],[0,12],[31,13],[2,12],[3,12]].forEach(([x,y])=>m.g[y][x]='f');
  fillT(m,23,13,29,18,tier?'g':'d');fillT(m,23,20,26,20,'d');m.g[19][26]='d';
  solidR(m,0,0,45,1);solidR(m,1,2,7,7);solidR(m,10,2,19,7);solidR(m,22,2,29,7);solidR(m,13,13,16,14);
  m.solid[7][4]=m.solid[7][14]=m.solid[7][25]=false;m.solid[8][2]=true;
  m.doors.push({x:4,y:7,to:'room',tx:4,ty:6,dir:1},{x:14,y:7,to:'market',tx:6,ty:6,dir:1},{x:25,y:7,to:'cafe',tx:5,ty:6,dir:1});
  if(tier){solidR(m,23,13,29,18);m.solid[18][26]=false;m.doors.push({x:26,y:18,to:'store',tx:6,ty:6,dir:1})}else{solidR(m,23,13,29,18)}
  m.paint.push(x=>{for(let i=0;i<m.W;i++){disc(x,i*TS+8,10,12,'#2f6e36');disc(x,i*TS+6,6,9,'#3f8a42');R(x,'#58a64c',i*TS+3,2,3,3)}
    building(x,{x:1,y:2,w:7,roof:'#b5523b',wall:'plank',win:[1,5],door:4,chim:5,flowers:1});
    building(x,{x:10,y:2,w:10,roof:'#4f8a5c',wall:'brick',win:[1,2,6,8],door:14,awn:'#3f9a5a'});
    building(x,{x:22,y:2,w:8,roof:'#3f6fae',wall:'plaster',win:[1,6],door:25,awn:'#d9443a'});
    kiosk(x,{x:13,y:13,w:4});fence(x,0,9,4);fence(x,5,9,4);crate(x,10,8);crate(x,19,8);sack(x,11,8);barrel(x,18,8);table(x,28,9,1);chair(x,27,9);chair(x,29,9);
    if(tier)building(x,{x:23,y:13,w:7,roof:tier>1?'#c9952a':'#8a6a3a',wall:tier>1?'plaster':'plank',win:[1,5],door:26,awn:tier>1?'#2f6fb5':null});else{fence(x,23,13,3);fence(x,27,13,3);fence(x,23,18,3);fence(x,27,18,3);crate(x,24,15);crate(x,28,16);sack(x,25,17)}
    mailboxArt(x,2,8);bench(x,6,12);bench(x,20,16);moto(x,18,16,'#d9443a');cart(x,26,12);bin(x,20,8);plant(x,12,8);plant(x,16,8,1);plant(x,23,8,1);plant(x,27,8);manhole(x,16,10);manhole(x,5,11);manhole(x,27,11);
    R(x,'#a8a39a',0,10*TS-2,m.W*TS,2);R(x,'#d0ccc2',0,10*TS-2,m.W*TS,1);R(x,'#a8a39a',0,12*TS,11*TS,2);R(x,'#a8a39a',20*TS,12*TS,(m.W-20)*TS,2);[[0,22],[1,23],[5,23],[10,23],[19,23],[26,23],[31,22],[30,23],[8,22],[24,22]].forEach(([a,b])=>bush(x,a,b))});
  [[0,9],[1,9],[2,9],[3,9],[5,9],[6,9],[7,9],[8,9],[10,8],[19,8],[11,8],[18,8],[28,9],[6,12],[7,12],[20,16],[21,16],[18,16],[26,12],[27,12],[20,8],[12,8],[16,8],[23,8],[27,8],[0,22],[1,23],[5,23],[10,23],[19,23],[26,23],[31,22],[30,23],[8,22],[24,22]].forEach(([a,b])=>m.solid[b][a]=true);
  const trees=[[9,14,0],[3,21,'fruit'],[12,22,0],[20,22,0],[28,19,'fruit'],[30,16,0],[26,21,0],[7,18,0],[22,19,0],[17,21,0]];
  m.trees=trees;trees.forEach(([a,b])=>m.solid[b][a]=true);
  [[9,9],[21,9],[9,12],[21,12],[30,9]].forEach(([a,b])=>{m.lamps.push([a,b]);m.solid[b][a]=true});m.paint.push(x=>m.lamps.forEach(([a,b])=>lamp(x,a,b)));m.front=[f=>{lights(f,9*TS+9,9*TS-10,21*TS+9,9*TS-10);lights(f,21*TS+9,9*TS-10,30*TS+9,9*TS-10)}];
  eastSetup(m);coastSetup(m);m.signs=[...(m.xsigns||[]),[4.5,5.3,0],[14.5,5.3,1],[25.5,5.3,2],[14.5,12.5,3],[17.5,24.6,7],tier?[26.5,16.3,tier>1?6:5]:[26.5,15.6,4]];return m}
function interior(W,H,exitX){const m=mkMap(W,H,'F');for(let x=0;x<W;x++){m.g[0][x]='W';m.g[1][x]='W';m.g[H-1][x]='V'}for(let y=0;y<H;y++){m.g[y][0]='V';m.g[y][W-1]='V'}m.wallTop=0;
  for(let x=0;x<W;x++){m.solid[0][x]=m.solid[1][x]=m.solid[H-1][x]=true}for(let y=0;y<H;y++){m.solid[y][0]=m.solid[y][W-1]=true}
  m.g[H-1][exitX]='F';m.solid[H-1][exitX]=false;m.paint.push(x=>mat(x,exitX,H-1));return m}
function buildRoom(){const m=interior(10,8,4);m.doors.push({x:4,y:7,to:'town',tx:4,ty:8,dir:0});
  m.wins=[[6,2]];m.paint.push(x=>{wallWindow(x,6,0);frame(x,1,0);clock(x,4,0);rug2(x,3,4,4,2);paintBed2(x,1,2);nightstand(x,3,2);desk2(x,4,2);bookcase(x,8,2);if(ROOMUP.table)packTable(x,7,5);else boxes(x,7,5);plant(x,8,6,1);plant(x,1,6);lantern(x,3,0);if(ROOMUP.printer)labelPrinter(x,5,2);if(ROOMUP.ring)ringLight(x,6,2);if(ROOMUP.shelf)shelfRack(x,1,4)});
  solidR(m,1,2,2,3);solidR(m,3,2,5,2);solidR(m,8,2,8,2);solidR(m,7,5,8,5);m.solid[6][8]=true;m.solid[6][1]=true;if(ROOMUP.ring)m.solid[2][6]=true;if(ROOMUP.shelf)solidR(m,1,4,1,5);return m}
function buildMarket(){const m=interior(12,8,6);for(let x=0;x<12;x++)m.g[2][x]=m.g[2][x]==='F'?'M':m.g[2][x];for(let y=2;y<7;y++)for(let x=1;x<11;x++)m.g[y][x]='M';m.doors.push({x:6,y:7,to:'town',tx:14,ty:8,dir:0});
  m.paint.push(x=>{shelf(x,1,1,3,'jar');shelf(x,8,1,3,'jar');plant(x,4,1);plant(x,7,1,1);counter(x,2,3,8,'market');crate(x,1,6);crate(x,2,6);sack(x,9,6);sack(x,10,6);barrel(x,10,4);lantern(x,5,0);lantern(x,7,0)});
  solidR(m,2,3,9,3);solidR(m,1,1,3,1);solidR(m,8,1,10,1);m.solid[6][1]=m.solid[6][2]=m.solid[6][9]=m.solid[6][10]=m.solid[4][10]=true;return m}
function buildCafe(){const m=interior(11,8,5);for(let y=2;y<7;y++)for(let x=1;x<10;x++)m.g[y][x]='K';m.doors.push({x:5,y:7,to:'town',tx:25,ty:8,dir:0});
  m.wins=[[1,2]];m.paint.push(x=>{chalk(x,6,0);wallWindow(x,1,0);frame(x,9,0);counter(x,1,2,4,'cafe');plant(x,9,6,1);table(x,8,3);chair(x,9,3);table(x,3,5);chair(x,4,5);table(x,7,6);chair(x,8,6);arcade(x,9,2);pot(x,1,6);lantern(x,3,0);lantern(x,8,0)});
  solidR(m,1,2,4,2);m.solid[3][8]=m.solid[3][9]=m.solid[5][3]=m.solid[5][4]=m.solid[6][7]=m.solid[6][8]=m.solid[2][9]=m.solid[6][1]=true;return m}
function buildStore(){const m=interior(12,8,6);m.doors.push({x:6,y:7,to:'town',tx:26,ty:19,dir:0});
  m.wins=[[5,2]];m.paint.push(x=>{shelf(x,1,1,3,'jar');shelf(x,8,1,3,'jar');wallWindow(x,5,0);clock(x,4,0);counter(x,6,3,4,'market');boxes(x,1,5);boxes(x,9,5);crate(x,1,4);crate(x,10,4);sack(x,2,6);barrel(x,10,6);lantern(x,4,0);lantern(x,8,0)});
  solidR(m,1,1,3,1);solidR(m,8,1,10,1);solidR(m,6,3,9,3);solidR(m,1,5,2,5);solidR(m,9,5,10,5);m.solid[4][1]=m.solid[4][10]=m.solid[6][2]=m.solid[6][10]=m.solid[6][1]=true;return m}
const MAPS={town:buildTown(0),room:buildRoom(),market:buildMarket(),cafe:buildCafe(),store:buildStore()};
function bake(m){const w=m.W*TS,h=m.H*TS;m.gc=document.createElement('canvas');m.gc.width=w;m.gc.height=h;const g=m.gc.getContext('2d');g.putImageData(paintGround(m),0,0);
  m.fc=document.createElement('canvas');m.fc.width=w;m.fc.height=h;const f=m.fc.getContext('2d');if(!m.outdoor)interiorFX(m,g);for(const p of m.paint)p(g);if(m.trees)m.trees.forEach(([a,b,v])=>tree(g,f,a,b,v));(m.front||[]).forEach(p=>p(f))}
for(const k in MAPS)bake(MAPS[k]);
function rebuildTown(t){if(MAPS.town.tier===t)return;MAPS.town=buildTown(t);bake(MAPS.town)}
