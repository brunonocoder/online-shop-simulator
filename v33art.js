// ===== v3.3 Phố Mới artwork (owner: art agent) =====
// drawPhoMoi(x,m): ground/back layer for the new district (x 46..79), drawn into the baked ground canvas.
// drawPhoMoiFront(f,m): canopy roof, tree crowns, palm fronds, power wires, sign boards — drawn in front of characters.
// phoMoiSolid(): tiles that look solid (props). phoMoiLamps(): suggested street lamp tiles (for m.lamps → night glow).
// Function declarations only, no top-level data: bake may run before this file has finished loading.
function phoMoiLamps(){return [[54,9],[70,9],[59,12],[68,12],[77,12],[46,20],[57,20],[54,24],[67,20],[76,23]]}
function phoMoiTrees(){return [[62,4,0],[61,14,0],[61,17,0],[64,16,0],[58,16,'fruit'],[47,19,'fruit'],[51,19,0],[60,19,0],[47,23,0],[55,23,0],[61,23,0],[66,23,0],[73,24,'fruit'],[78,23,0]]}
function phoMoiPalms(){return [[48,26],[56,25],[67,26],[75,25],[79,27]]}
// every prop tile this file draws (lamps are listed by phoMoiLamps); the six interaction tiles are never in here
function phoMoiSolid(){const s=[[45,9],[46,9],[63,9],[78,9],[47,9],[48,9],[59,9],[60,9],[68,9],[72,9],[73,9],[52,8],[56,8],[69,8],[46,8],[79,8],[61,8],[62,8],[71,8],[72,8],
  [61,6],[62,6],[63,6],[46,13],[61,12],[64,12],[48,15],[50,15],[52,15],[54,15],[56,18],[57,18],[58,18],[56,17],[59,14],[60,14],
  [49,20],[50,20],[52,24],[53,24],[56,24],[57,24],[53,19],[54,19],[55,19],[58,19],[59,19],[49,24],[50,24],[58,23],[59,23],[69,24],[70,24],
  [66,19],[78,19],[69,20],[75,20],[76,20],[77,20],[52,27],[71,27],[60,28],[64,28],[64,25],[65,25],[59,26]];
  for(const a of [61,62,63])for(let b=2;b<=5;b++)s.push([a,b]);for(const a of [46,54,70,79])for(let b=2;b<=7;b++)s.push([a,b]);
  for(const[a,b]of phoMoiTrees())s.push([a,b]);for(const[a,b]of phoMoiPalms())s.push([a,b]);return s}
// ---------- small helpers ----------
// the map engineer (v33map.js) owns lamps, benches, bushes, motorbikes, trees, palms, umbrellas and boats; my versions are a fallback only
function pwMap(){return typeof MAP33==='object'&&MAP33&&MAP33.lamps?MAP33:null}
function pwH(a,b,s){return hash(a,b,900+(s||0))}
function pwAsph(x,X,Y,W,H){R(x,'#5b5c63',X,Y,W,H);const n=Math.floor(W*H/9);for(let i=0;i<n;i++){const a=X+Math.floor(pwH(i,X+Y,1)*W),b=Y+Math.floor(pwH(i,X-Y,2)*H),k=pwH(i,W,3);R(x,k<.45?'#50515a':k<.85?'#666770':'#74757c',a,b,1,1)}
  for(let i=0;i<Math.floor(W*H/2600);i++){const a=X+Math.floor(pwH(i,Y,4)*(W-8)),b=Y+3+Math.floor(pwH(i,X,5)*(H-6));x.fillStyle='rgba(20,20,28,.22)';x.beginPath();x.ellipse(a+4,b,4,2,0,0,7);x.fill()}}
function pwSlabs(x,X,Y,W,H,c,j,sz){R(x,c,X,Y,W,H);for(let a=X;a<X+W;a+=sz)R(x,j,a,Y,1,H);for(let b=Y;b<Y+H;b+=sz)R(x,j,X,b,W,1);
  for(let i=0;i<Math.floor(W*H/60);i++){const a=X+Math.floor(pwH(i,X*3+Y,6)*W),b=Y+Math.floor(pwH(i,Y*3+X,7)*H);R(x,pwH(i,1,8)<.5?shade(c,.94):shade(c,1.08),a,b,1,1)}}
// tiny 3×5 digits for price boards and the "24"
function pwDigits(x,X,Y,s,col){const D={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001111'};
  let cx0=X;for(const ch of s){if(ch==='.'){R(x,col,cx0,Y+4,1,1);cx0+=2;continue}const g=D[ch];if(!g){cx0+=2;continue}for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(g[j*3+i]==='1')R(x,col,cx0+i,Y+j,1,1);cx0+=4}return cx0-X}
function pwFonts(){try{if(typeof BF7==='object'&&!BF7['2']){BF7['2']='01110100010000100010001000100011111';BF7['4']='00010001100101010010111110001000010'}}catch(e){}
  try{if(typeof SICON==='object'&&!SICON.env){Object.assign(SICON,{env:['.......','1111111','11...11','1.1.1.1','1..1..1','1111111','.......'],bank:['...1...','..111..','1111111','.1.1.1.','.1.1.1.','.1.1.1.','1111111'],
    phone:['.11111.','.1...1.','.1...1.','.1...1.','.1...1.','.11111.','.11.11.'],clk:['.11111.','1..1..1','1..1..1','1..111.','1.....1','1.....1','.11111.']})}}catch(e){}}
function pwMoto(x,tx,ty,c,flip,extra){const X=tx*TS,Y=ty*TS;x.save();if(flip){x.translate(2*X+16,0);x.scale(-1,1)}moto(x,tx,ty,c);
  if(extra==='box'){R(x,'#2b1d16',X+1,Y-2,9,8);R(x,'#c9935a',X+2,Y-1,7,6);R(x,'#efc98f',X+5,Y-1,1,6)}
  else if(extra==='helm'){disc(x,X+12,Y+1,3,'#e8443a');R(x,'#ffffff88',X+11,Y-1,2,1)}
  else if(extra==='bag'){R(x,'#f4efe4',X+4,Y-1,5,5);R(x,'#3f9a5a',X+4,Y-1,5,1)}x.restore()}
function pwStool(x,X,Y,c){R(x,'#00000025',X,Y+6,7,2);R(x,c,X,Y,7,2);R(x,shade(c,.75),X+1,Y+2,1,5);R(x,shade(c,.75),X+5,Y+2,1,5);R(x,shade(c,1.15),X,Y,7,1)}
function pwTxt(x,X,Y,t,col,sh,big){const w=big?sign7W(t):signW(t);if(big)sign7(x,X,Y,t,col,sh);else signText(x,X,Y,t,col,sh);return w}
function pwCart(x,tx,ty,kind){const X=tx*TS,Y=ty*TS,W=36,t=pwL({hu:'HỦ TIẾU',mia:'NƯỚC MÍA',bm:'BÁNH MÌ'}[kind]||'',44),ww=signW(t),CW=W,BW=Math.max(CW-2,ww+6),BX=X+1+Math.floor((CW-2-BW)/2);
  R(x,'#00000030',X,Y+14,CW,3);disc(x,X+6,Y+13,3,'#2a2a30');disc(x,X+CW-6,Y+13,3,'#2a2a30');disc(x,X+6,Y+13,1,'#9a9aa4');disc(x,X+CW-6,Y+13,1,'#9a9aa4');
  const body=kind==='mia'?'#3f9a5a':kind==='bm'?'#d9443a':'#2f6fb5';R(x,shade(body,.7),X+1,Y+2,CW-2,10);R(x,body,X+1,Y+2,CW-2,8);R(x,shade(body,1.25),X+1,Y+2,CW-2,1);
  // glass case / machine on top
  if(kind==='mia'){R(x,'#c9ccd4',X+4,Y-9,12,11);R(x,'#9a9ea8',X+5,Y-8,10,3);disc(x,X+10,Y-3,3,'#6a6e78');for(let i=0;i<5;i++)R(x,i%2?'#a8c060':'#7a9a3a',X+19+i*2,Y-14,2,16);R(x,'#e8e8c0',X+28,Y-6,5,7);R(x,'#c8d890',X+29,Y-4,3,4)}
  else{R(x,'#2b1d16',X+3,Y-9,CW-6,11);R(x,'#d8eef5',X+4,Y-8,CW-8,9);R(x,'#ffffff88',X+5,Y-7,4,2);
    if(kind==='bm')for(let i=0;i<4;i++){R(x,'#d99a4a',X+7+i*6,Y-4+(i%2),5,3);R(x,'#f0c070',X+8+i*6,Y-4+(i%2),3,1)}
    else{disc(x,X+CW-10,Y-3,4,'#8a8e98');disc(x,X+CW-10,Y-5,3,'#b8bcc6');for(let i=0;i<3;i++)R(x,'#f4efe4',X+7+i*4,Y-4,3,4);for(let k=0;k<3;k++)R(x,'#ffffff99',X+CW-12+k*2,Y-12-k*2,1,3)}}
  // painted name board on a frame above the cart
  R(x,'#5e3a22',X+2,Y-16,2,8);R(x,'#5e3a22',X+CW-4,Y-16,2,8);pwZone(BX,Y-26,BX+BW,Y-14);R(x,'#2b1d16',BX,Y-26,BW,12);R(x,'#faf6ec',BX+1,Y-25,BW-2,10);signText(x,BX+Math.floor((BW-ww)/2),Y-21,t,body,null)}
function pwPole(f,px,base){const py=base-46;R(f,'#6e6a62',px-2,py,4,46);R(f,'#8a867c',px-2,py,1,46);R(f,'#4a4740',px-9,py+5,18,2);R(f,'#4a4740',px-7,py+12,14,2);R(f,'#c9c4b8',px-8,py+3,2,2);R(f,'#c9c4b8',px+6,py+3,2,2);return[px,py]}
function pwWire(f,ax,ay,bx,by,sag,col){const n=Math.max(2,Math.round(Math.abs(bx-ax)/3));for(let i=0;i<=n;i++){const t=i/n;R(f,col,Math.round(ax+(bx-ax)*t),Math.round(ay+(by-ay)*t+Math.sin(t*Math.PI)*sag),2,1)}}
function pwTreeBase(x,a,b,v){const stub={fillRect(){},set fillStyle(c){},get fillStyle(){return''}};tree(x,stub,a,b,v)}
function pwTreeTop(f,a,b,v){const stub={fillRect(){},set fillStyle(c){},get fillStyle(){return''}};tree(stub,f,a,b,v)}
function pwPalmBase(x,a,b){const X=a*TS+8,Y=b*TS+14;disc(x,X+4,Y,7,'#00000028');for(let k=0;k<30;k++){const bend=Math.round(Math.sin(k/30*1.6)*5);R(x,k%4<2?'#8a6a42':'#a88456',X-2+bend,Y-k,5,1)}}
function pwPalmTop(f,a,b){const px=a*TS+8+5,py=b*TS+14-30;for(const[dx,dy]of[[-1,-.2],[1,-.2],[-.8,.5],[.8,.5],[-.3,-1],[.4,-.9],[0,.9]]){for(let k=0;k<16;k++){const t=k/16,X=px+dx*k*1.1,Y=py+dy*k*.8+t*t*8;R(f,k%3?'#3f8a42':'#2f6e36',X,Y,3,2);if(k%2)R(f,'#58a64c',X+(dx>0?1:-1),Y+2,2,1)}}disc(f,px,py+2,3,'#7a5a32');disc(f,px+3,py+3,2,'#6b4a28')}
// ---------- the shops on the main road ----------
function pwShops(x){pwFonts();
  try{Object.assign(SGCOL,{'47,2':'must','55,2':'blue','64,2':'lilac','71,2':'mint'});
    Object.assign(SG2,{'47,2':{t:'BƯU CỤC',bg:'white',fg:'red',sh:'redD',ic:'env'},'55,2':{t:'NGÂN HÀNG',bg:'white',fg:'cob',sh:'ink',ic:'bank'},
      '64,2':{t:'ĐIỆN THOẠI',bg:'yel',fg:'ink',sh:'mustd',ic:'phone'},'71,2':{t:'TIỆN LỢI 24H',bg:'red',fg:'yel',sh:'redD',ic:'clk'}})}catch(e){}
  building(x,{x:47,y:2,w:7,win:[1,4],door:50,awn:'#ce3a30'});
  building(x,{x:55,y:2,w:6,win:[1,3],door:59,awn:'#2f5fa8'});
  building(x,{x:64,y:2,w:6,win:[1,3],door:66,awn:'#7a5aa8'});
  building(x,{x:71,y:2,w:8,win:[1,5],door:74,awn:'#3f9a5a'});
  const oy=2*TS+74,gb=8*TS; // ground-floor opening: oy..gb
  // post office: parcels piled inside, a counter, scales; red post box outside
  {const X=47*TS;for(let k=0;k<3;k++){const bx=X+6+k*9;R(x,'#c9935a',bx,gb-9-(k%2)*3,8,9+(k%2)*3);R(x,'#efc98f',bx+3,gb-9-(k%2)*3,2,9+(k%2)*3)}
    R(x,'#faf6ec',X+Wd(7)-30,oy+9,22,6);R(x,'#ce3a30',X+Wd(7)-30,oy+9,22,1);pwDigits(x,X+Wd(7)-28,oy+10,'',SG.ink)}
  // bank: glass front, an ATM booth at tile 57 with a lit screen
  {const X=55*TS,W=6*TS;R(x,SG.ink,X+2,oy,W-4,gb-oy);R(x,'#9fc4d8',X+3,oy+1,W-6,gb-oy-1);for(let a=X+3;a<X+W-3;a+=12)R(x,'#cfe8f5',a+2,oy+2,2,gb-oy-4);for(let a=X+14;a<X+W-3;a+=16)R(x,'#55606e',a,oy+1,1,gb-oy-1);
    R(x,'#3a4a5a',X+3,oy+1,W-6,2);R(x,'#2b3a4a',X+4,gb-3,W-8,2);
    const ax=57*TS;R(x,SG.ink,ax-1,oy-1,TS+2,gb-oy+1);R(x,'#2f5fa8',ax,oy,TS,gb-oy);R(x,'#c9ccd4',ax+2,oy+3,12,gb-oy-3);R(x,'#2b1d16',ax+4,oy+5,8,6);R(x,'#7fe0f0',ax+5,oy+6,6,4);R(x,'#ffffff',ax+6,oy+7,2,1);
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)R(x,'#6a6e78',ax+5+i*2,oy+13+j*2,1,1);R(x,'#2b1d16',ax+11,oy+13,2,1);R(x,'#3f9a5a',ax+11,oy+15,2,1);
    R(x,SG.yel,ax+1,oy-6,TS-2,6);R(x,SG.ink,ax+1,oy-1,TS-2,1);sign7(x,ax+1,oy-7,'',SG.cob);signText(x,ax+3,oy-6,'ATM',SG.cob,null);
    const dx=59*TS;R(x,'#2b3a4a',dx+1,oy+1,TS-2,gb-oy-1);R(x,'#b8dcec',dx+2,oy+2,5,gb-oy-3);R(x,'#b8dcec',dx+9,oy+2,5,gb-oy-3);R(x,'#c9c4b8',dx+6,oy+9,1,3);R(x,'#c9c4b8',dx+9,oy+9,1,3)}
  // phone shop: display case with phones, a poster
  {const X=64*TS,W=6*TS;R(x,SG.ink,X+2,oy,W-4,gb-oy);R(x,'#f4f1ea',X+3,oy+1,W-6,gb-oy-1);R(x,'#e8e0f0',X+3,oy+1,W-6,4);
    for(let k=0;k<2;k++){const sx=k?X+W-36:X+4;R(x,'#2b1d16',sx,oy+8,32,gb-oy-9);R(x,'#cfe8f5',sx+1,oy+9,30,gb-oy-11);R(x,'#c9ccd4',sx+1,oy+15,30,1);
      for(let i=0;i<5;i++){const c=['#2b1d16','#7a5aa8','#e7a0a6','#3f8f8a','#e3ac45'][(i+k)%5];R(x,c,sx+3+i*6,oy+10,4,5);R(x,'#7fe0f0',sx+4+i*6,oy+11,2,3)}}
    const dx=66*TS;R(x,'#1e1618',dx+1,oy+1,TS-2,gb-oy-1);R(x,'#ffecaa66',dx+2,oy+3,TS-4,gb-oy-4)}
  // mart: glass front, shelves, fridge glow, open 24h
  {const X=71*TS,W=8*TS;R(x,SG.ink,X+2,oy,W-4,gb-oy);R(x,'#e8f4f0',X+3,oy+1,W-6,gb-oy-1);for(let a=X+3;a<X+W-3;a+=16)R(x,'#6a6e78',a,oy+1,1,gb-oy-1);
    for(let r=0;r<2;r++)for(let a=X+5;a<X+W-6;a+=3){if(Math.abs(a-(74*TS+8))<10)continue;R(x,['#e8443a','#f6ce4a','#3f9a5a','#2f6fb5','#e7a0a6','#faf6ec'][Math.floor(pwH(a,r,9)*6)],a,oy+4+r*7,2,4);R(x,'#9a9ea8',a,oy+8+r*7,3,1)}
    R(x,'#bfe8ff',X+W-24,oy+2,18,gb-oy-3);R(x,'#2b1d16',X+W-16,oy+2,1,gb-oy-3);
    const dx=74*TS;R(x,'#6a6e78',dx,oy,TS,gb-oy);R(x,'#d6f0ff',dx+1,oy+1,6,gb-oy-1);R(x,'#d6f0ff',dx+9,oy+1,6,gb-oy-1);R(x,'#ffffff',dx+2,oy+2,1,gb-oy-4)}
  // gaps between shops: narrow alleys with a back wall, a hanging lamp, clutter
  for(const ax of [46,54,70,79]){const X=ax*TS,Y=2*TS;R(x,'#7a6f66',X,Y+10,TS,6*TS-10);R(x,'#5e554e',X,Y+10,TS,3);for(let j=Y+18;j<gb;j+=8)R(x,'#6e645c',X,j,TS,1);R(x,'#3a302c',X+4,Y+60,8,36);R(x,'#4a3f3a',X+5,Y+61,6,35);
    R(x,'#2b1d16',X+7,Y+40,1,8);R(x,'#ffe08a',X+5,Y+48,5,3);if(ax!==79){R(x,'#2f6fb5',X+3,gb-10,7,8);R(x,'#255a96',X+3,gb-10,7,1)}}
}
function Wd(n){return n*TS}
// v3.4: mark a painted board so front-layer wires pass behind it (see sgWireSafe in v34art.js)
function pwZone(a,b,c,d){try{if(typeof sgZones==='function'&&sgZones.cur)sgZones.cur.push([a,b,c,d])}catch(e){}}
// v3.4: sign text in the current language, fitted to max px (sgFit lives in v34art.js)
function pwL(t,max,big){if(typeof sgFit!=='function')return t;return max?sgFit(t,max,big?sign7W:signW):sgL(t)}
// ---------- the north corner at the avenue: a sidewalk iced-tea stall under a tree ----------
function pwCorner(x,m){const X=61*TS,Y=2*TS,W=3*TS;R(x,'#5f9e3a',X,Y,W,6*TS);
  // low back wall with a mural strip, a gate post each side
  R(x,'#cfc9bc',X,Y+40,W,20);R(x,'#b6b0a3',X,Y+40,W,2);R(x,'#9a958c',X,Y+58,W,2);for(let i=0;i<W;i+=8)R(x,['#e7a0a6','#8fc0d8','#e3ac45','#8ec5ae'][(i/8)%4],X+i+1,Y+45,6,9);
  R(x,'#9a958c',X,Y+34,4,26);R(x,'#9a958c',X+W-4,Y+34,4,26);
  // tiled ground under the tree, a cooler, low table and stools
  pwSlabs(x,X,Y+60,W,36,'#d2ccbf','#b6b0a3',8);
  const ty=Y+78;R(x,'#2f6fb5',X+8,ty-10,12,12);R(x,'#faf6ec',X+8,ty-10,12,3);R(x,'#255a96',X+8,ty+1,12,1);
  R(x,'#2b1d16',X+24,ty-2,18,2);R(x,'#7a4b2e',X+26,ty,1,6);R(x,'#7a4b2e',X+39,ty,1,6);R(x,'#cfe8f5',X+27,ty-5,3,3);R(x,'#d99a4a',X+28,ty-4,1,2);R(x,'#cfe8f5',X+35,ty-5,3,3);R(x,'#d99a4a',X+36,ty-4,1,2);
  pwStool(x,X+22,ty+8,'#e8443a');pwStool(x,X+38,ty+9,'#2f6fb5');pwStool(x,X+30,ty+12,'#f6ce4a');
  // the hand-painted board on the wall
  const t=pwL('TRÀ ĐÁ',W-10),tw=signW(t),bx=X+Math.max(1,Math.floor((W-tw-8)/2));pwZone(bx,Y+44,bx+tw+8,Y+56);R(x,SG.ink,bx,Y+44,tw+8,12);R(x,'#f6ce4a',bx+1,Y+45,tw+6,10);signText(x,bx+4,Y+49,t,SG.redD,null)}
// ---------- sidewalks and roads ----------
function pwStreets(x,m){const x0=46*TS,x1=80*TS;
  // north sidewalk rows 8..9: cement slabs, curb
  pwSlabs(x,x0,8*TS,x1-x0,2*TS,'#d2ccbf','#b6b0a3',16);R(x,'#a8a39a',x0,10*TS-2,x1-x0,2);R(x,'#d0ccc2',x0,10*TS-2,x1-x0,1);
  // main road (new asphalt) rows 10..11
  pwAsph(x,x0,10*TS,x1-x0,2*TS);R(x,'#3f4046',x0,10*TS,2,2*TS);
  for(let px=x0+4;px<x1;px+=14)if(px<60*TS||px>65*TS)R(x,'#ecebe4',px,11*TS-1,8,2);
  R(x,'#d8d6cc',x0,10*TS+2,x1-x0,1);for(let px=x0;px<x1;px++){if((px>=47*TS&&px<56*TS)||(px>=62*TS&&px<64*TS))continue;if(px%2===0)R(x,'#d8d6cc',px,12*TS-3,2,1)}
  // zebra across the main road, east of the avenue mouth
  for(let i=0;i<7;i++)R(x,'#efeadf',64*TS+4+i*6,10*TS+3,4,2*TS-6);
  // south sidewalk of the main road (row 12) from the petrol station to the east edge
  pwSlabs(x,56*TS,12*TS,6*TS,TS,'#d2ccbf','#b6b0a3',16);pwSlabs(x,64*TS,12*TS,16*TS,TS,'#d2ccbf','#b6b0a3',16);pwSlabs(x,46*TS,12*TS,TS,TS,'#d2ccbf','#b6b0a3',16);
  R(x,'#a8a39a',46*TS,12*TS,TS,2);R(x,'#a8a39a',56*TS,12*TS,6*TS,2);R(x,'#a8a39a',64*TS,12*TS,16*TS,2);R(x,'#bdb8ac',47*TS,12*TS,9*TS,2);
  // the avenue x 62..63, rows 12..24
  const ax=62*TS,aw=2*TS;pwAsph(x,ax,12*TS,aw,13*TS);
  for(let py=14*TS;py<25*TS;py+=14)if(py<19*TS||py>23*TS)R(x,'#f6ce4a',ax+15,py,2,8);
  R(x,'#d8d6cc',ax+2,13*TS,1,8*TS-4);R(x,'#d8d6cc',ax+aw-3,13*TS,1,8*TS-4);R(x,'#d8d6cc',ax+2,23*TS,1,2*TS);R(x,'#d8d6cc',ax+aw-3,23*TS,1,2*TS);
  for(const[a,b,c]of[[13,21,0],[23,25,0]]){R(x,'#a8a39a',ax-2,a*TS,2,(b-a)*TS);R(x,'#a8a39a',ax+aw,a*TS,2,(b-a)*TS)}R(x,'#a8a39a',ax-2,12*TS,2,TS);R(x,'#a8a39a',ax+aw,12*TS,2,TS);
  for(let i=0;i<4;i++)R(x,'#efeadf',ax+3,12*TS+6+i*6,aw-6,4);         // zebra at the avenue mouth
  for(let i=0;i<4;i++)R(x,'#efeadf',ax+3,19*TS+8+i*6,aw-6,4);         // zebra before the south road
  R(x,'#efeadf',ax+3,14*TS+4,aw-6,2);
  // south road rows 21..22, x 42..79
  const sx=42*TS;pwAsph(x,sx,21*TS,x1-sx,2*TS);for(let j=0;j<2*TS;j++)for(let i=0;i<6;i++)if(pwH(i,j,11)<.5-i*.08)R(x,PAL.dirt[(i+j)%3],sx+i,21*TS+j,1,1);
  for(let px=sx+10;px<x1;px+=14)if(px<61*TS||px>65*TS)R(x,'#ecebe4',px,22*TS-1,8,2);
  for(const[a,b]of[[sx+8,ax-2],[ax+aw+2,x1]]){R(x,'#a8a39a',a,21*TS-2,b-a,2);R(x,'#d0ccc2',a,21*TS-2,b-a,1);R(x,'#a8a39a',a,23*TS,b-a,2)}
  for(let i=0;i<7;i++)R(x,'#efeadf',64*TS+4+i*6,21*TS+3,4,2*TS-6);   // zebra across the south road
  // avenue ends at the beach: steps down to the sand
  for(let k=0;k<3;k++){R(x,shade('#c9c4b8',1-k*.08),ax-4,25*TS-2+k*4,aw+8,4);R(x,'#9a958c',ax-4,25*TS+1+k*4,aw+8,1)}
  for(const bx of [ax+2,ax+14,ax+26]){R(x,'#2b1d16',bx,24*TS+6,4,8);R(x,'#f6ce4a',bx,24*TS+6,4,2);R(x,'#2b1d16',bx,24*TS+9,4,1)}}
// ---------- petrol station ----------
function pwPetrol(x){const X=47*TS,Y=12*TS,W=9*TS,H=6*TS;
  pwSlabs(x,X,Y+2,W,H-2,'#cdc9bf','#aea99e',32);
  for(let i=0;i<9;i++){const a=X+8+Math.floor(pwH(i,1,20)*(W-20)),b=Y+20+Math.floor(pwH(i,2,20)*(H-30));x.fillStyle='rgba(40,40,50,.14)';x.beginPath();x.ellipse(a,b,5,2.5,0,0,7);x.fill()}
  // painted arrows and the edge kerb
  for(const[a,b]of[[X+14,Y+82],[X+W-30,Y+82]]){R(x,'#faf6ec',a,b,12,2);R(x,'#faf6ec',a+10,b-2,1,6);R(x,'#faf6ec',a+11,b-1,1,4)}
  R(x,'#f6ce4a',X,Y+H-3,W,3);for(let a=X;a<X+W;a+=8)R(x,'#2b1d16',a,Y+H-3,4,3);
  // shadow of the canopy
  x.fillStyle='rgba(30,30,50,.16)';x.fillRect(X+14,Y+24,6.25*TS,46);
  // pump islands, columns, pumps
  for(const tx of [49,53]){const cx0=tx*TS+8,iy=15*TS;R(x,'#00000025',cx0-15,iy+12,32,4);R(x,'#9a958c',cx0-15,iy+3,30,11);R(x,'#c9c4b8',cx0-15,iy+3,30,3);
    for(const bx of [cx0-15,cx0+11]){R(x,'#2b1d16',bx,iy-4,4,9);R(x,'#f6ce4a',bx,iy-4,4,2);R(x,'#f6ce4a',bx,iy,4,2)}
    R(x,'#6e6a62',cx0-11,Y+36,4,iy-Y-30);R(x,'#8a867c',cx0-11,Y+36,1,iy-Y-30);
    const px=cx0-6,py=iy-21;R(x,SG.ink,px-1,py-1,14,27);R(x,'#ece8de',px,py,12,25);R(x,'#ce3a30',px,py,12,5);R(x,'#f6ce4a',px,py+5,12,1);
    R(x,'#2b1d16',px+2,py+8,8,5);pwDigits(x,px+3,py+8,'',SG.yel);R(x,'#7cf08a',px+3,py+9,5,1);R(x,'#7cf08a',px+3,py+11,3,1);
    R(x,'#3f9a5a',px+2,py+15,3,3);R(x,'#f6ce4a',px+7,py+15,3,3);R(x,'#2b1d16',px+12,py+8,2,6);R(x,'#2b1d16',px+13,py+13,1,8);R(x,'#2b1d16',px+11,py+20,3,1);R(x,'#9a958c',px,py+22,12,3)}
  // kiosk (oil, drinks, cashier)
  {const kx=54*TS+2,ky=13*TS-6,kw=28;R(x,'#00000028',kx,ky+42,kw+2,4);R(x,'#ece8de',kx,ky+8,kw,36);R(x,'#cfc9bc',kx+kw-3,ky+8,3,36);R(x,'#ce3a30',kx-1,ky,kw+2,9);R(x,'#f6ce4a',kx-1,ky+9,kw+2,2);{const t=pwL('NHỚT',kw-4);signText(x,kx+1+Math.floor((kw-signW(t))/2),ky+2,t,SG.white,SG.redD)}
    R(x,SG.ink,kx+3,ky+14,14,12);R(x,'#9fc4d8',kx+4,ky+15,12,10);R(x,'#cfe8f5',kx+5,ky+16,3,3);R(x,'#2b1d16',kx+19,ky+18,7,26);R(x,'#4a3f3a',kx+20,ky+19,5,25);
    for(let i=0;i<4;i++){R(x,['#f6ce4a','#2f6fb5','#3f9a5a','#ce3a30'][i],kx+3+i*3,ky+33,2,7);R(x,'#2b1d16',kx+3+i*3,ky+33,2,1)}}
  // price board on a pole at (46,13)
  {const px=46*TS+8;R(x,'#00000025',px-4,13*TS+13,9,3);R(x,'#6e6a62',px-1,12*TS+4,3,TS+10)}}
function pwPetrolFront(f){const X=47*TS+14,W=6.25*TS,Y=12*TS+2;
  R(f,'#00000022',X+2,Y+30,W,3);R(f,'#bfbab0',X,Y,W,4);R(f,'#e9e6de',X,Y+1,W,14);for(let a=X+12;a<X+W;a+=16)R(f,'#d8d4ca',a,Y+1,1,14);R(f,'#faf8f2',X,Y+1,W,1);
  R(f,'#faf6ec',X,Y+15,W,1);R(f,'#ce3a30',X,Y+16,W,10);R(f,'#f6ce4a',X,Y+26,W,3);R(f,'#962622',X,Y+29,W,1);
  const t=pwL('XĂNG DẦU PHỐ MỚI',W-10),w=signW(t);signText(f,X+Math.floor((W-w)/2),Y+19,t,'#faf6ec','#962622');
  // price board
  const px=46*TS+8,bx=px-20,by=12*TS-26,bt=pwL('GIÁ XĂNG',34),bw=Math.max(34,signW(bt)+6);R(f,SG.ink,bx,by,bw,32);R(f,'#ce3a30',bx+1,by+1,bw-2,10);signText(f,bx+Math.floor((bw-signW(bt))/2),by+4,bt,SG.white,null);R(f,'#2b1d16',bx+1,by+11,bw-2,20);
  R(f,'#3f9a5a',bx+2,by+13,8,7);pwDigits(f,bx+3,by+14,'95',SG.white);pwDigits(f,bx+13,by+14,'24.150',SG.yel);R(f,'#2f5fa8',bx+2,by+22,8,7);pwDigits(f,bx+3,by+23,'92',SG.white);pwDigits(f,bx+13,by+23,'22.870',SG.yel)}
// ---------- the lot between the petrol station and the avenue ----------
function pwLot(x,m){if(typeof sgLot==='function'){sgLot(x);if(!pwMap())bench(x,59,14);return}const Y=18*TS;for(let i=0;i<5;i++)R(x,'#efeadf',56*TS+i*16,Y+1,1,14);R(x,'#efeadf',56*TS,Y+14,4*TS,1);
  if(!pwMap())[['#d9443a','helm'],['#2f6fb5',''],['#2b2b30','box']].forEach(([c,e],i)=>pwMoto(x,56+i,18,c,0,e));
  if(!pwMap())bench(x,59,14);R(x,'#5e3a22',56*TS+6,Y-14,2,14);R(x,SG.ink,56*TS-3,Y-24,22,12);R(x,'#f6ce4a',56*TS-2,Y-23,20,10);signText(x,56*TS,Y-19,'GIỮ XE',SG.ink,null)}
// ---------- Chung cư Phố Mới ----------
function pwApts(x){const X=65*TS,W=14*TS,top=13*TS,bot=19*TS,wall='#ecdcb8',wallD='#cdb98e',slab='#b9a57c';
  R(x,'#00000028',X+3,bot-2,W,5);
  // roof: tanks, antenna, sign board
  R(x,'#9a958c',X,top-3,W,10);R(x,'#c9c4b8',X,top-3,W,2);
  for(const t of [X+10,X+W-34]){R(x,'#9a958c',t,top-16,22,14);R(x,'#d9dcde',t+1,top-16,20,12);R(x,'#ffffff',t+3,top-15,3,10);R(x,'#9a958c',t+1,top-10,20,1)}
  R(x,'#4a4740',X+W-50,top-26,1,24);R(x,'#4a4740',X+W-56,top-22,13,1);R(x,'#4a4740',X+W-54,top-18,9,1);
  const t=pwL('CHUNG CƯ PHỐ MỚI',W-40,1),tw=sign7W(t),bw=tw+12,bx=X+Math.floor((W-bw)/2),by=top-17;R(x,'#4a4740',bx+8,by+12,2,6);R(x,'#4a4740',bx+bw-10,by+12,2,6);R(x,SG.ink,bx,by,bw,14);R(x,SG.cob,bx+1,by+1,bw-2,12);R(x,'#faf6ec',bx+2,by+1,bw-4,1);sign7(x,bx+6,by+4,t,'#faf6ec',SG.ink);
  // walls
  R(x,wall,X,top+7,W,bot-top-7);R(x,wallD,X+W-4,top+7,4,bot-top-7);R(x,wallD,X,top+7,W,1);
  // stair core with breeze blocks (gạch bông gió) above the entrance
  const cx0=71*TS-2;R(x,'#d8c8a4',cx0,top+7,20,bot-top-27);for(let j=top+9;j<bot-22;j+=4)for(let i=cx0+2;i<cx0+18;i+=4){R(x,'#8a7a5a',i,j,2,2);R(x,'#f4e8cc',i+2,j+2,1,1)}
  // five upper floors of flats, 14 px each
  const LC=['#e8443a','#2f6fb5','#faf6ec','#f6ce4a','#e7a0a6','#3f9a5a','#c9b4dc'];
  for(let fl=0;fl<5;fl++){const fy=top+8+fl*14;R(x,slab,X,fy+13,W,1);
    for(let u=0;u<6;u++){const ux=X+(u<3?2+u*31:118+(u-3)*33);const h=pwH(u,fl,30),h2=pwH(fl,u,31);
      R(x,SG.ink,ux+3,fy+1,10,8);R(x,h>.55?'#ffe9a0':'#5a6e8a',ux+4,fy+2,8,6);R(x,'#ffffff55',ux+4,fy+2,3,1);R(x,SG.ink,ux+8,fy+2,1,6);
      R(x,'#7a6f66',ux+15,fy+1,10,9);R(x,'#3a302c',ux+16,fy+2,8,8);
      if(h2>.45){R(x,'#faf6ec',ux+3,fy-1,7,4);R(x,'#cfc9bc',ux+3,fy+2,7,1);for(let k=0;k<3;k++)R(x,'#9a958c',ux+4+k*2,fy,1,2)} // AC unit
      // balcony: rail, maybe a grille cage, laundry or plants
      R(x,'#8a8e98',ux+13,fy+9,15,1);R(x,'#8a8e98',ux+13,fy+12,15,1);for(let k=ux+14;k<ux+28;k+=2)R(x,'#8a8e98',k,fy+9,1,4);
      if(h>.7){for(let k=ux+13;k<ux+29;k+=3)R(x,'#6a6e78',k,fy,1,10);R(x,'#6a6e78',ux+13,fy,16,1)}
      if(h2<.5){R(x,'#c9c4b8',ux+14,fy+2,13,1);for(let k=0;k<3;k++)if(pwH(u+k,fl,32)>.25)R(x,LC[Math.floor(pwH(u*3+k,fl,33)*LC.length)],ux+15+k*4,fy+3,3,4+(k%2))}
      if(h>.3&&h<.8){disc(x,ux+25,fy+8,2,'#3f8a42');R(x,'#58a64c',ux+24,fy+6,2,1);R(x,'#b85a32',ux+24,fy+9,3,2)}}}
  // ground floor: bike park, lobby, guard booth, small pharmacy
  const gy=bot-20;R(x,'#d8c8a4',X,gy,W,20);R(x,slab,X,gy,W,2);
  R(x,SG.ink,X+6,gy+4,52,16);R(x,'#2a2226',X+7,gy+5,50,15);for(let i=0;i<4;i++){disc(x,X+12+i*12,gy+17,2,'#55555f');R(x,['#d9443a','#2f6fb5','#3f9a5a','#e3ac45'][i],X+11+i*12,gy+12,8,3)}
  for(let i=X+6;i<X+58;i+=8){R(x,'#f6ce4a',i,gy+4,4,2);R(x,SG.ink,i+4,gy+4,4,2)}
  const lx=71*TS-6;R(x,SG.ink,lx,gy+2,28,18);R(x,'#9fc4d8',lx+1,gy+3,26,17);R(x,'#cfe8f5',lx+3,gy+4,3,14);R(x,'#55606e',lx+13,gy+3,2,17);R(x,'#ffe9a066',lx+15,gy+4,10,15);
  R(x,'#ce3a30',lx-4,gy-4,36,4);R(x,'#962622',lx-4,gy,36,1);R(x,'#c9c4b8',lx-2,bot-2,32,2);R(x,'#e8e4da',lx,bot-4,28,2);
  // guard booth (bảo vệ) at tile 73-74
  {const bx=73*TS;R(x,'#00000030',bx,bot,32,3);R(x,'#2f5fa8',bx-1,gy-6,34,5);R(x,'#255a96',bx-1,gy-2,34,1);R(x,'#ece8de',bx,gy-1,32,bot-gy+1);R(x,SG.ink,bx+3,gy+2,14,9);R(x,'#9fc4d8',bx+4,gy+3,12,7);R(x,'#e0aa80',bx+8,gy+6,4,3);R(x,'#2f4a7a',bx+7,gy+5,6,1);
    R(x,'#2f5fa8',bx+1,gy+10,30,9);{const t=pwL('BẢO VỆ',28);signText(x,bx+16-Math.ceil(signW(t)/2),gy+12,t,SG.white,null)}R(x,'#ce3a30',bx+32,gy+8,18,2);for(let i=0;i<18;i+=6)R(x,'#faf6ec',bx+35+i,gy+8,3,2);R(x,'#4a4740',bx+48,gy+10,2,10)}
  // pharmacy (green cross), far right
  {const px=X+W-44;R(x,SG.ink,px,gy+2,40,18);R(x,'#e8f4f0',px+1,gy+3,38,17);R(x,'#3f9a5a',px,gy-4,40,6);R(x,'#faf6ec',px+17,gy-3,6,4);R(x,'#3f9a5a',px+19,gy-3,2,4);R(x,'#3f9a5a',px+18,gy-2,4,2);R(x,'#faf6ec',px+19,gy-4,2,6);R(x,'#faf6ec',px+17,gy-2,6,2);
    for(let i=0;i<10;i++)R(x,['#e8443a','#faf6ec','#2f6fb5','#f6ce4a'][i%4],px+4+i*3,gy+8,2,4);R(x,'#9a9ea8',px+3,gy+12,34,1)}
  // forecourt pavers (rows 19..20), planters, bike rack
  const py=19*TS;for(let j=0;j<2*TS;j+=4)for(let i=0;i<W;i+=8){const o=(j/4%2)*4;R(x,pwH(i,j,40)<.5?'#c98b62':'#b87a52',X+i+o,py+j,7,3)}R(x,'#9a6040',X,py,W,1);
  R(x,'#e8e4da',71*TS-10,py,36,2*TS);for(let j=py;j<py+2*TS;j+=8)R(x,'#cfc9bc',71*TS-10,j,36,1);
  for(const tx of [66,78]){const cx1=tx*TS+8;R(x,'#9a958c',cx1-7,py+4,14,10);R(x,'#c9c4b8',cx1-7,py+4,14,2);disc(x,cx1,py+2,6,'#3a7a34');disc(x,cx1-1,py+1,4,'#4f9a3f');R(x,'#ff8fb1',cx1+2,py,2,2);R(x,'#ffd35c',cx1-4,py+2,2,2)}
  if(!pwMap()){if(typeof sgAptBikes==='function')sgAptBikes(x);else for(let i=0;i<3;i++)pwMoto(x,75+i,20,['#2b2b30','#e8443a','#7fb069'][i],0,i===1?'helm':'')}
  plant(x,69,20,1)}
// ---------- pocket park ----------
function pwPark(x,m){const mp=pwMap();
  for(const[a,b,c]of[[46,20,61],[46,23,61]]){for(let i=a;i<=c;i++)if(pwH(i,b,50)>.6){const X=i*TS,Y=b*TS;for(let k=0;k<4;k++){const fx=X+2+Math.floor(pwH(i,k,51)*12),fy=Y+3+Math.floor(pwH(k,i,52)*10);R(x,['#ff8fb1','#ffd35c','#faf6ec','#e8443a'][k],fx,fy,2,2)}}}
  // a gravel loop path along the strips
  for(const b of [19,24]){const Y=b*TS+(b===19?10:2);for(let i=46*TS;i<61*TS;i+=3)if(pwH(i,b,53)<.8)R(x,pwH(i,b,54)<.5?'#d8c8a4':'#c9b890',i,Y+Math.floor(pwH(i,b,55)*3),2,2)}
  if(!mp){bench(x,49,20);bench(x,52,24);bench(x,56,24);bench(x,69,24)}
  {const X=58*TS,Y=19*TS;R(x,'#00000025',X,Y+13,32,3);R(x,'#9a958c',X,Y+3,32,11);R(x,'#c9c4b8',X,Y+3,32,2);R(x,'#7a4b2e',X+2,Y+5,28,4);for(let i=0;i<7;i++){disc(x,X+4+i*4,Y+3,3,i%2?'#3f8a42':'#4f9a3f');R(x,['#ff8fb1','#ffd35c','#e8443a','#faf6ec'][i%4],X+3+i*4,Y+1,2,2)}}
  // street food cart (hủ tiếu) with stools on the park edge
  pwCart(x,53,19,'hu');pwStool(x,53*TS+2,20*TS+5,'#e8443a');pwStool(x,54*TS+4,20*TS+7,'#2f6fb5');pwStool(x,55*TS+4,20*TS+4,'#e8443a');R(x,'#2f6fb5',54*TS-6,20*TS+1,12,2);R(x,'#255a96',54*TS-4,20*TS+3,1,6);R(x,'#255a96',54*TS+4,20*TS+3,1,6);
  // drinks kiosk
  {const X=49*TS,Y=24*TS;R(x,'#00000030',X,Y+14,32,4);R(x,'#3f8f8a',X+1,Y-2,30,16);R(x,'#5fb0ba',X+1,Y-2,30,2);R(x,'#faf6ec',X+4,Y+2,24,6);for(let i=0;i<6;i++)R(x,['#e8443a','#f6ce4a','#3f9a5a','#2f6fb5','#e7a0a6','#faf6ec'][i],X+5+i*4,Y+3,2,4);
    for(let i=0;i<32;i+=6){R(x,'#e8443a',X+i,Y-12,3,7);R(x,'#faf6ec',X+i+3,Y-12,3,7)}R(x,'#5e3a22',X+1,Y-12,2,12);R(x,'#5e3a22',X+29,Y-12,2,12);
    const t=pwL('GIẢI KHÁT',40),tw=signW(t);R(x,'#2b1d16',X+16-Math.ceil(tw/2)-3,Y-25,tw+6,13);R(x,'#f6ce4a',X+16-Math.ceil(tw/2)-2,Y-24,tw+4,11);signText(x,X+16-Math.ceil(tw/2),Y-20,t,SG.redD,null)}
  // outdoor gym: a walker and a twister
  for(const[gx,k]of[[58,0],[59,1]]){const X=gx*TS,Y=23*TS;R(x,'#00000025',X+1,Y+13,14,3);R(x,'#3f9a5a',X+7,Y-8,2,22);R(x,'#3f9a5a',X+2,Y-8,12,2);
    if(k){disc(x,X+8,Y+11,4,'#f6ce4a');disc(x,X+8,Y+11,2,'#e3ac45')}else{R(x,'#f6ce4a',X+2,Y+2,3,10);R(x,'#f6ce4a',X+11,Y,3,10);R(x,'#2b1d16',X+1,Y+12,5,1);R(x,'#2b1d16',X+10,Y+10,5,1)}}}
// ---------- coast ----------
function pwCoast(x,m){const mp=pwMap();
  for(let i=0;i<40;i++){const px=46*TS+Math.floor(pwH(i,7,60)*34*TS),py=25*TS+3+Math.floor(pwH(i,8,60)*(3.6*TS)),k=pwH(i,9,60);if(k<.3){R(x,'#e88a5a',px,py,1,3);R(x,'#e88a5a',px-1,py+1,3,1)}else if(k<.6)R(x,'#d2b47c',px,py,2,1)}
  // a seafood grill stall on the sand by the avenue steps
  {const X=64*TS+4,Y=25*TS+4;R(x,'#00000028',X,Y+14,30,3);R(x,'#7a4b2e',X+1,Y+2,28,11);R(x,'#a86d3c',X+1,Y+2,28,2);R(x,'#3a3a40',X+4,Y-2,14,4);for(let i=0;i<4;i++)R(x,'#e88a5a',X+5+i*3,Y-3,2,1);for(let k=0;k<3;k++)R(x,'#ffffff77',X+6+k*4,Y-8-k,1,3);
    R(x,'#4f8fd5',X+21,Y-6,7,8);R(x,'#cfe8f5',X+22,Y-5,5,3)}
  if(!mp){for(const[a,b]of phoMoiPalms())pwPalmBase(x,a,b);
    for(const[a,b]of[[52,27],[71,27]]){const ux=a*TS+8,uy=b*TS+14;R(x,'#d8d2c4',ux,uy-30,1,30);R(x,'#00000020',ux-14,uy+1,28,3)}
    for(const[a,b]of[[60,28],[64,28]]){const cx0=a*TS+8,cy=b*TS+10;disc(x,cx0,cy+4,9,'#00000025');disc(x,cx0,cy,9,'#4a3a22');disc(x,cx0,cy,8,'#7a5a32');disc(x,cx0,cy,6,'#5e4426');for(let k=-6;k<=6;k+=2)R(x,'#8a6a42',cx0+k,cy-7,1,14);disc(x,cx0,cy,4,'#4a3a22')}}
  // deck chairs by the umbrellas
  for(const[a,b]of(mp?[[54,27],[71,26]]:[[52,27],[71,27]])){const ux=a*TS+8,uy=b*TS+14;for(const[o,c]of[[-16,'#2f6fb5'],[9,'#e8443a']]){R(x,'#00000020',ux+o,uy+2,9,3);R(x,c,ux+o,uy-4,9,5);for(let k=0;k<9;k+=3)R(x,'#faf6ec',ux+o+k,uy-4,1,5);R(x,'#8a6a42',ux+o,uy+1,1,3);R(x,'#8a6a42',ux+o+8,uy+1,1,3)}}
  // lifeguard chair
  {const X=59*TS,Y=26*TS;R(x,'#00000025',X,Y+13,16,3);R(x,'#faf6ec',X+2,Y-14,2,28);R(x,'#faf6ec',X+12,Y-14,2,28);for(let j=-10;j<12;j+=6)R(x,'#faf6ec',X+2,Y+j,12,1);R(x,'#e8443a',X,Y-18,16,5);R(x,'#f6ce4a',X,Y-13,16,2);R(x,'#e8443a',X+6,Y-30,1,12);R(x,'#e8443a',X+7,Y-30,5,4)}
  // tetrapod breakwater out in the water
  for(let i=0;i<10;i++){const X=70*TS+i*16+Math.floor(pwH(i,1,61)*6),Y=30*TS+Math.floor(pwH(i,2,61)*8);disc(x,X+6,Y+8,6,'#2f6fa6');R(x,'#9a958c',X+2,Y+2,9,7);R(x,'#c9c4b8',X+3,Y+2,4,2);R(x,'#9a958c',X+4,Y-1,4,4);R(x,'#77726a',X+2,Y+8,9,1);for(let k=0;k<3;k++)R(x,'#a8d8f5',X+Math.floor(pwH(i,k,62)*12),Y+10,2,1)}}
// ---------- sidewalk props ----------
function pwPostBox(x,tx,ty){const X=tx*TS,Y=ty*TS;R(x,'#00000030',X+2,Y+13,13,3);R(x,'#2b1d16',X+2,Y-9,13,23);R(x,'#ce3a30',X+3,Y-8,11,21);R(x,'#e8483e',X+3,Y-8,2,21);R(x,'#962622',X+2,Y-11,13,3);R(x,'#ce3a30',X+3,Y-12,11,2);
  R(x,'#2b1d16',X+5,Y-5,7,2);R(x,'#faf6ec',X+4,Y,9,8);sIcon(x,X+5,Y+1,'env','#ce3a30');R(x,'#2b1d16',X+3,Y+12,11,1)}
function pwProps(x,m){const mp=pwMap();
  if(!mp){pwMoto(x,46.75,9,'#e8443a',0,'box');pwMoto(x,48.125,9,'#f6ce4a',0,'box');pwMoto(x,58.5,9,'#2b2b30',0,'helm');pwMoto(x,60.375,9,'#7fb069',1,'');pwMoto(x,68,9,'#c9b4dc',0,'bag');pwMoto(x,71.75,9,'#2f6fb5',0,'helm');pwMoto(x,73.125,9,'#e3ac45',1,'bag')}
  else{// the post office's own delivery bike, loaded with parcels
    pwMoto(x,49,9,'#f6ce4a',0,'box')}
  pwPostBox(x,52,8);plant(x,56,8,1);plant(x,69,8);pot(x,79,8,'#3f8a42');plant(x,46,8);
  pwCart(x,61,8,'mia');pwStool(x,60*TS+6,8*TS+9,'#e8443a');
  pwCart(x,71,8,'bm');
  manhole(x,58,11);manhole(x,70,10);manhole(x,46,21);manhole(x,73,21)}
function pwTrafficLight(x,tx,ty,face){const cx0=tx*TS+8,by=ty*TS+14;disc(x,cx0,by,4,'#00000030');R(x,'#3a3a40',cx0-1,by-34,3,34);R(x,'#3a3a40',cx0-3,by-2,7,2);R(x,'#f6ce4a',cx0-1,by-12,3,2);R(x,'#2b1d16',cx0-1,by-10,3,1)}
function pwTrafficHead(f,tx,ty,face){const cx0=tx*TS+8,by=ty*TS+14,hx=cx0+(face>0?2:-9),hy=by-46;R(f,'#3a3a40',cx0-1,hy+2,3,12);R(f,'#2b1d16',hx,hy,8,22);R(f,'#3a3a40',hx+1,hy+1,6,20);
  disc(f,hx+4,hy+4,2,'#5a2020');disc(f,hx+4,hy+10,2,'#5a4a20');disc(f,hx+4,hy+16,2,'#7cf08a');R(f,'#d8ffd8',hx+3,hy+15,1,1);R(f,'#2b1d16',hx-1,hy+1,1,20);R(f,'#2b1d16',hx+8,hy+1,1,20);
  // a countdown box and the little pedestrian light
  R(f,'#2b1d16',hx,hy+23,8,7);pwDigits(f,hx+1,hy+24,'25',SG.red)}
function pwLamps(x,m){let L=(m.lamps||[]).filter(([a,b])=>a>=46);if(!L.length)L=phoMoiLamps();for(const[a,b]of L)lamp(x,a,b)}
// ---------- signpost "PHỐ MỚI →" at (45,9) ----------
function pwSignpost(x){const cx0=45*TS+8,by=9*TS+14;disc(x,cx0,by,4,'#00000030');R(x,'#4a4740',cx0-2,by-24,3,24);R(x,'#6e6a62',cx0-2,by-24,1,24);R(x,'#4a4740',cx0-3,by-2,7,2)}
function pwSignpostFront(f){const cx0=45*TS+8,by=9*TS+14,t=pwL('PHỐ MỚI',60,1),tw=sign7W(t),w=tw+20,X=cx0-26,Y=by-35;
  R(f,'#00000030',X+2,Y+2,w,14);R(f,SG.ink,X,Y,w,14);R(f,SG.ink,X+w,Y+1,1,12);R(f,SG.ink,X+w+1,Y+2,1,10);R(f,SG.ink,X+w+2,Y+3,1,8);R(f,SG.ink,X+w+3,Y+4,1,6);R(f,SG.ink,X+w+4,Y+5,1,4);
  R(f,SG.teal,X+1,Y+1,w-1,12);for(let k=0;k<4;k++)R(f,SG.teal,X+w+k,Y+2+k,1,10-2*k);R(f,'#ffffff44',X+1,Y+1,w-1,1);
  sign7(f,X+4,Y+4,t,SG.white,SG.tealD);const ax=X+tw+8;R(f,SG.white,ax,Y+6,8,2);R(f,SG.white,ax+6,Y+4,1,6);R(f,SG.white,ax+7,Y+5,1,4);R(f,SG.white,ax+8,Y+6,1,2)}
// ---------- public entry points ----------
function pwOwnTrees(m){return !(m.trees||[]).some(t=>t[0]>=46)}
function drawPhoMoi(x,m){if(!m||m.W<80)return;const step=(n,fn)=>{try{fn()}catch(e){console.error('drawPhoMoi '+n,e)}},mp=pwMap();
  step('streets',()=>pwStreets(x,m));step('corner',()=>pwCorner(x,m));step('shops',()=>pwShops(x));step('petrol',()=>pwPetrol(x));step('lot',()=>pwLot(x,m));
  step('apts',()=>pwApts(x));step('park',()=>pwPark(x,m));step('coast',()=>pwCoast(x,m));step('props',()=>pwProps(x,m));
  if(pwOwnTrees(m))step('trees',()=>{for(const[a,b,v]of phoMoiTrees())pwTreeBase(x,a,b,v)});
  step('lights',()=>{pwTrafficLight(x,61,12,1);pwTrafficLight(x,64,12,-1)});if(!mp)step('lamps',()=>pwLamps(x,m));step('signpost',()=>pwSignpost(x))}
function drawPhoMoiFront(f,m){if(!m||m.W<80)return;const step=(n,fn)=>{try{fn()}catch(e){console.error('drawPhoMoiFront '+n,e)}},mp=pwMap();
  step('petrol',()=>pwPetrolFront(f));
  if(pwOwnTrees(m))step('trees',()=>{for(const[a,b,v]of phoMoiTrees())pwTreeTop(f,a,b,v)});
  if(!mp){step('palms',()=>{for(const[a,b]of phoMoiPalms())pwPalmTop(f,a,b)});
    step('umbr',()=>{for(const[a,b]of[[52,27],[71,27]]){const ux=a*TS+8,uy=b*TS+14-30,cols=[a===52?'#2f6fb5':'#3f9a5a','#f4efe4'];for(let k=0;k<8;k++){f.fillStyle=cols[k%2];f.beginPath();f.moveTo(ux,uy-6);f.lineTo(ux-16+k*4,uy+3);f.lineTo(ux-12+k*4,uy+3);f.closePath();f.fill()}R(f,shade(cols[0],.7),ux-16,uy+3,32,2)}})}
  step('lights',()=>{pwTrafficHead(f,61,12,1);pwTrafficHead(f,64,12,-1)});
  step('wires',()=>{const base=9*TS+14,P=[46,63,78].map(t=>pwPole(f,t*TS+8,base));
    for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1];[[0,5,6,'#2a2a30'],[2,6,9,'#3a3a40'],[-3,6,5,'#2a2a30'],[1,13,8,'#33333a'],[4,13,12,'#2a2a30']].forEach(([o,dy,s2,col])=>pwWire(f,a+o,b+dy,c+o,d+dy,s2,col))}
    pwWire(f,P[0][0],P[0][1]+6,40*TS,P[0][1]+10,5,'#2a2a30');pwWire(f,P[2][0],P[2][1]+6,80*TS,P[2][1]+8,3,'#2a2a30');
    for(const[p,X2,Y2]of[[0,46*TS+12,4*TS+6],[1,60*TS+12,6*TS+4],[1,63*TS+10,4*TS+8],[2,79*TS+6,4*TS+6]])pwWire(f,P[p][0],P[p][1]+12,X2,Y2,3,'#33333a');
    for(const[a,b]of P){disc(f,a+5,b+16,3,'#2a2a30');R(f,'#5a5f6a',a+2,b+18,7,9);R(f,'#7a808c',a+3,b+19,5,2)}
    const tx0=(P[1][0]+P[2][0])/2;disc(f,tx0,P[1][1]+16,4,'#2a2a30');disc(f,tx0+3,P[1][1]+14,2,'#3a3a40');R(f,'#2a2a30',tx0-1,P[1][1]+20,1,8)});
  step('signpost',()=>pwSignpostFront(f))}
