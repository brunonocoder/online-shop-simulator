// ===== v3.4 detailed interiors (owner: interior designer) =====
// Wraps buildRoom / buildMarket / buildCafe / buildStore / buildStudio. Each wrapper keeps every interaction tile,
// NPC spot and door where it was, swaps the old art.js paint for a detailed one, and keeps other files' paints
// (e.g. the wardrobe mirror from v21ui.js). Animated touches are drawn per frame through drawUnder (under people)
// and drawFX18 (over people). Text on boards follows LANG: a map is rebaked when the language, month or tier changes.

// ---------- small helpers ----------
function i34Cache(){return i34Cache.c||(i34Cache.c={})}
function i34Mo(){try{return(typeof G!=='undefined'&&G&&typeof cal==='function')?cal():1}catch(e){return 1}}
function i34Tier(){try{return typeof tierOf==='function'?tierOf():0}catch(e){return 0}}
function i34Key(){return(typeof LANG!=='undefined'?LANG:'vi')+'|'+i34Mo()+'|'+i34Tier()+'|'+i34ShopCat()}
function i34U(){try{return(typeof S!=='undefined'&&S&&typeof G!=='undefined'&&G&&typeof dayUsed==='function')?dayUsed():1}catch(e){return 1}}
// reduced motion: the OS setting (juice.js RM is read once at load; this one follows a live change too)
function i34RM(){try{if(typeof RM!=='undefined'&&RM)return true;const q=i34RM.q||(i34RM.q=matchMedia('(prefers-reduced-motion: reduce)'));return !!q.matches}catch(e){return false}}
function i34VI(){return typeof LANG==='undefined'||LANG!=='en'}
function i34Swap(m,key,fn){const i=m.paint.findIndex(p=>String(p).indexOf(key)>=0);if(i>=0)m.paint[i]=fn;else m.paint.push(fn)}
function i34Solid(m,list){for(let y=2;y<m.H-1;y++)for(let x=1;x<m.W-1;x++)m.solid[y][x]=false;for(const[a,b]of list)if(m.solid[b])m.solid[b][a]=true}
function i34Txt(x,X,Y,s,col,sh){if(typeof signText==='function')signText(x,X,Y,s,col,sh)}
function i34TW(s){return typeof signW==='function'?signW(s):s.length*4}
function i34Dig(x,X,Y,s,col){return typeof pwDigits==='function'?pwDigits(x,X,Y,s,col):s.length*4}
// Saigon cement tile (gạch bông) pattern, cached per palette
function i34Pat(P){const k=P.join(),C=i34Cache();if(C[k])return C[k];const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d'),[b,l,a,t]=P;R(g,b,0,0,16,16);
  for(let j=0;j<16;j++)for(let i=0;i<16;i++){const px=i+.5,py=j+.5;let rc=99;for(const[qx,qy]of[[0,0],[16,0],[0,16],[16,16]])rc=Math.min(rc,Math.hypot(px-qx,py-qy));
    const dm=Math.abs(px-8)+Math.abs(py-8);if(rc<2.6)R(g,t,i,j,1,1);else if(rc>=4.4&&rc<5.8)R(g,a,i,j,1,1);if(dm<=4.6&&dm>3.3)R(g,t,i,j,1,1);else if(dm<=1.5)R(g,a,i,j,1,1)}
  R(g,l,0,0,16,1);R(g,l,0,0,1,16);C[k]=c;return c}
function i34Floor(x,m,x0,y0,x1,y1,P){const p=i34Pat(P);for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){x.drawImage(p,tx*TS,ty*TS);const h=hash(tx,ty,31);if(h<.22)R(x,'#00000009',tx*TS,ty*TS,16,16);else if(h>.9)R(x,'#ffffff10',tx*TS,ty*TS,16,16);if(hash(tx,ty,37)<.15)R(x,P[1],tx*TS+3+Math.floor(hash(tx,ty,5)*9),tx%2?ty*TS+11:ty*TS+4,2,1)}}
function i34WallShade(x,m){const W=m.W*TS,H=m.H*TS;for(let k=0;k<7;k++)R(x,`rgba(40,20,10,${(.26-k*.035).toFixed(3)})`,TS,2*TS+k,W-2*TS,1);for(let k=0;k<4;k++){const c=`rgba(40,20,10,${(.16-k*.04).toFixed(3)})`;R(x,c,TS+k,2*TS,1,H-3*TS);R(x,c,W-TS-1-k,2*TS,1,H-3*TS)}}
function i34Plain(x,m,x0,y0,x1,y1,base,seam){for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const X=tx*TS,Y=ty*TS;R(x,base,X,Y,16,16);R(x,seam,X,Y,16,1);R(x,seam,X,Y,1,16);const h=hash(tx,ty,41);if(h<.3)R(x,'#00000010',X+1,Y+1,15,15);for(let k=0;k<3;k++)R(x,'#00000014',X+Math.floor(hash(tx,ty,k)*15),Y+Math.floor(hash(ty,tx,k)*15),1,1)}}
function i34Shad(x,X,Y,w){R(x,'#00000030',X,Y,w,3)}

// ---------- props ----------
function i34Clock(x,cx0,cy0){disc(x,cx0,cy0+1,6,'#00000030');disc(x,cx0,cy0,6,'#4a2a16');disc(x,cx0,cy0,5,'#f4f1ea');R(x,'#3a3a3a',cx0,cy0-5,1,1);R(x,'#3a3a3a',cx0,cy0+4,1,1);R(x,'#3a3a3a',cx0-5,cy0,1,1);R(x,'#3a3a3a',cx0+4,cy0,1,1)}
function i34Cal(x,X,Y){R(x,'#00000028',X+1,Y+1,12,17);R(x,'#b8302a',X,Y,12,5);R(x,'#e8584a',X,Y,12,1);R(x,'#3a2a1e',X+3,Y-1,1,2);R(x,'#3a2a1e',X+8,Y-1,1,2);R(x,'#faf6ec',X,Y+5,12,11);
  const s=String(i34Mo()),w=s.length*4-1;i34Dig(x,X+6-Math.floor(w/2),Y+6,s,'#c0392b');for(let i=0;i<5;i++){R(x,'#b8ae9a',X+1+i*2,Y+12,1,1);R(x,i===4?'#c0392b':'#b8ae9a',X+1+i*2,Y+14,1,1)}R(x,'#e0d6c0',X,Y+16,12,1);R(x,'#d8cdb4',X+1,Y+17,11,1)}
function i34Cork(x,X,Y){R(x,'#00000028',X+1,Y+1,14,12);R(x,'#6b4428',X,Y,14,12);R(x,'#c9935a',X+1,Y+1,12,10);for(let k=0;k<6;k++)R(x,'#b07a44',X+2+Math.floor(hash(k,1,7)*10),Y+2+Math.floor(hash(k,2,7)*8),1,1);
  R(x,'#ffe27a',X+2,Y+2,4,4);R(x,'#ff9fb4',X+7,Y+3,4,3);R(x,'#fffaf0',X+3,Y+7,6,3);R(x,'#3a3a44',X+4,Y+8,4,1);R(x,'#9fd3e8',X+10,Y+7,2,3);R(x,'#c0392b',X+3,Y+2,1,1);R(x,'#2f6fb5',X+8,Y+3,1,1)}
function i34Window(x,X,Y,curt){R(x,'#5e3a22',X-1,Y-1,34,22);R(x,'#9fd3e8',X,Y,32,20);R(x,'#c9ecf8',X+1,Y+1,14,4);R(x,'#b6e0f0',X+17,Y+1,14,3);R(x,'#7fbcd6',X,Y+14,32,6);
  R(x,'#9aa8b0',X+2,Y+15,6,5);R(x,'#aab8c0',X+9,Y+13,7,7);R(x,'#8e9ca6',X+19,Y+16,5,4);R(x,'#a3b2ba',X+25,Y+14,6,6);for(let i=0;i<4;i++)R(x,'#d6eef6',X+10+i*2,Y+15,1,1); // rooftops outside
  R(x,'#5e3a22',X+15,Y,2,20);R(x,'#5e3a22',X,Y+9,32,2);R(x,'#7a4b2e',X-2,Y+20,36,3);R(x,'#9a6438',X-2,Y+20,36,1);
  if(curt){for(const cx0 of[X-3,X+28]){R(x,'#d98a94',cx0,Y-3,7,25);for(let k=1;k<7;k+=3)R(x,'#c27680',cx0+k,Y-3,1,25);R(x,'#eab0b8',cx0+1,Y-3,1,25)}R(x,'#6b4428',X-5,Y-4,42,2)}
  else for(let i=3;i<32;i+=5)R(x,'#4a4e58',X+i,Y,1,20)}
function i34Strip(x,X,Y){R(x,'#00000025',X,Y+3,13,2);R(x,'#e8e8ee',X,Y,13,4);R(x,'#b8bcc6',X,Y+3,13,1);for(let i=0;i<3;i++)R(x,'#3a3a44',X+3+i*3,Y+1,2,2);R(x,'#c0392b',X+1,Y+1,1,1)}
function i34Cable(x,pts,c){for(let i=0;i+1<pts.length;i++){const[a,b]=pts[i],[e,f]=pts[i+1],n=Math.max(Math.abs(e-a),Math.abs(f-b));for(let k=0;k<=n;k++)R(x,c||'#2a2a30',Math.round(a+(e-a)*k/n),Math.round(b+(f-b)*k/n),1,1)}}
function i34Socket(x,X,Y){R(x,'#c9c2b2',X,Y,6,5);R(x,'#f4efe4',X,Y,5,4);R(x,'#3a3a44',X+1,Y+1,1,2);R(x,'#3a3a44',X+3,Y+1,1,2)}
function i34Fridge(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X+1,Y+13,14);R(x,'#7e8a92',X+1,Y-3,14,17);R(x,'#e6ecef',X+2,Y-2,12,15);R(x,'#ffffff',X+2,Y-2,12,1);R(x,'#c8d2d8',X+2,Y+3,12,1);R(x,'#b6c0c6',X+2,Y+12,12,1);
  R(x,'#8a949c',X+11,Y,1,2);R(x,'#8a949c',X+11,Y+5,1,4);R(x,'#ff8fa3',X+4,Y,2,2);R(x,'#ffd35c',X+7,Y+6,2,2);R(x,'#7fd6c9',X+4,Y+8,3,2);R(x,'#fffaf0',X+6,Y-1,3,3);
  R(x,'#3a3a44',X+3,Y-8,5,5);R(x,'#55555f',X+3,Y-8,5,1);R(x,'#3a3a44',X+8,Y-7,2,1);R(x,'#7cf08a',X+4,Y-5,1,1);R(x,'#f4efe4',X+10,Y-7,4,4);R(x,'#c0392b',X+10,Y-6,4,1);R(x,'#d9c9a2',X+10,Y-7,4,1)}
function i34ShoeRack(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X+1,Y+13,14);R(x,'#5e3a22',X+1,Y+1,1,13);R(x,'#5e3a22',X+14,Y+1,1,13);R(x,'#9a6438',X+1,Y+1,14,2);R(x,'#9a6438',X+1,Y+8,14,2);R(x,'#7a4b2e',X+1,Y+13,14,1);
  R(x,'#f4f4f4',X+2,Y-2,5,3);R(x,'#2f6fb5',X+2,Y,5,1);R(x,'#f4f4f4',X+8,Y-2,5,3);R(x,'#2f6fb5',X+8,Y,5,1); // foam sandals on top
  R(x,'#3a3a44',X+2,Y+4,5,4);R(x,'#f4f4f4',X+2,Y+7,5,1);R(x,'#3a3a44',X+8,Y+4,5,4);R(x,'#f4f4f4',X+8,Y+7,5,1); // sneakers
  R(x,'#b85a32',X+3,Y+11,4,2);R(x,'#b85a32',X+9,Y+11,4,2);R(x,'#d9774a',X+3,Y+11,4,1)}
function i34HookStand(x,tx,ty){const X=tx*TS,Y=ty*TS;disc(x,X+8,Y+14,5,'#00000028');R(x,'#4a2a16',X+4,Y+13,9,2);R(x,'#5e3a22',X+7,Y-16,2,30);R(x,'#7a4b2e',X+7,Y-16,1,30);R(x,'#4a2a16',X+3,Y-14,10,1);
  R(x,'#6fa8d8',X+9,Y-13,6,16);R(x,'#9fc8ea',X+10,Y-13,2,15);R(x,'#4f88b8',X+14,Y-12,1,15);R(x,'#ffffff55',X+9,Y-1,6,1); // rain poncho
  disc(x,X+4,Y-9,4,'#d9443a');R(x,'#a8302a',X,Y-9,9,2);R(x,'#ffb0a0',X+2,Y-12,2,1);R(x,'#2a2a30',X+1,Y-7,7,1);R(x,'#3a3a3a',X+4,Y-5,1,4)} // helmet
function i34PackCorner(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X+1,Y+13,15);for(let k=0;k<4;k++){R(x,k%2?'#b07a44':'#c9935a',X+9+k,Y-4+k,3,18-k);R(x,'#a8743f',X+9+k,Y-4+k,3,1)}
  R(x,'#d8eef5',X+1,Y+1,7,13);R(x,'#b8d8e4',X+1,Y+1,7,1);for(let j=3;j<13;j+=3)for(let i=2;i<8;i+=3)R(x,'#ffffff',X+i,Y+j,1,1);R(x,'#9ac0ce',X+7,Y+1,1,13);
  disc(x,X+4,Y-2,3,'#b8873e');disc(x,X+4,Y-2,1,'#6b4428');R(x,'#f2a0b8',X+11,Y+6,5,7);R(x,'#d9849c',X+11,Y+6,5,1)} // bubble wrap, tape roll, mailer bags
function i34Tube(x,X,Y,w){R(x,'#8a8e98',X-1,Y-1,w+2,4);R(x,'#c9ccd4',X-1,Y-1,w+2,1);R(x,'#f4fbff',X,Y+1,w,2);R(x,'#d8e8f0',X,Y+2,w,1)}
function i34WallFan(x,X,Y){R(x,'#8a8e98',X+5,Y+7,3,6);R(x,'#55555f',X+3,Y+12,7,2);disc(x,X+6,Y+6,6,'#c9ccd4');disc(x,X+6,Y+6,5,'#e8ecf0');for(let a=0;a<6.28;a+=.78)R(x,'#a8b0b8',X+6+Math.round(Math.cos(a)*4),Y+6+Math.round(Math.sin(a)*4),1,1)}
function i34Sacks(x,tx,ty,n){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+13,16);for(let k=0;k<(n||3);k++){const yy=Y+6-k*6,xx=X+(k%2);R(x,'#b8a27a',xx+1,yy,14,8);R(x,'#e4d4ae',xx+2,yy+1,12,6);R(x,'#d2c094',xx+2,yy+6,12,1);R(x,k===1?'#2f6fb5':'#c0392b',xx+5,yy+2,6,3);R(x,'#fffaf0',xx+6,yy+3,4,1);R(x,'#a8926a',xx+1,yy,1,1);R(x,'#a8926a',xx+14,yy,1,1)}}
function i34Crates(x,tx,ty,n,c){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+13,16);for(let k=0;k<n;k++){const yy=Y+4-k*7,col=c[k%c.length];R(x,shade(col,.7),X+1,yy,14,9);R(x,col,X+2,yy+1,12,7);for(let i=3;i<13;i+=3)R(x,shade(col,.75),X+i,yy+2,1,5);R(x,shade(col,1.3),X+2,yy+1,12,1);if(k===n-1){R(x,'#9fe08a',X+3,yy-1,3,2);R(x,'#e8443a',X+7,yy-1,3,2);R(x,'#ffd35c',X+10,yy-1,3,2)}}}
function i34Cartons(x,tx,ty,n){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+13,16);for(let k=0;k<n;k++){const yy=Y+4-k*8,xx=X+1+(k%2?1:0);R(x,'#a8743f',xx,yy,14,10);R(x,'#c9935a',xx+1,yy+1,12,8);R(x,'#efc98f',xx+6,yy+1,2,8);R(x,'#fffaf0',xx+2,yy+5,3,2)}}
function i34Altar(x,X,Y){R(x,'#00000028',X,Y+11,14,2);R(x,'#8a1c18',X,Y,14,11);R(x,'#c0392b',X+1,Y+1,12,9);R(x,'#ffd35c',X,Y,14,1);R(x,'#ffd35c',X,Y+10,14,1);disc(x,X+5,Y+6,2,'#f0c080');R(x,'#e8a040',X+4,Y+7,3,2);
  R(x,'#ffe08a',X+9,Y+5,2,4);R(x,'#6b4428',X+10,Y+2,1,3);R(x,'#c0392b',X+2,Y+2,1,2);R(x,'#9fe08a',X+11,Y+7,2,2)}
function i34Scale(x,X,Y){R(x,'#00000030',X,Y+10,12,2);R(x,'#8a8e98',X+1,Y+4,10,7);R(x,'#c9ccd4',X+1,Y+4,10,1);disc(x,X+6,Y+7,3,'#3a3a44');disc(x,X+6,Y+7,2,'#faf6ec');R(x,'#c0392b',X+6,Y+5,1,2);R(x,'#9aa0aa',X,Y,12,3);R(x,'#c9ccd4',X,Y,12,1)}
function i34Stool(x,X,Y,col){R(x,'#00000028',X+1,Y+8,10,2);R(x,shade(col,.7),X+1,Y+3,2,6);R(x,shade(col,.7),X+9,Y+3,2,6);R(x,col,X,Y,12,4);R(x,shade(col,1.35),X,Y,12,1);R(x,shade(col,.8),X+4,Y+4,4,4)}
function i34LowTable(x,tx,ty){const X=tx*TS,Y=ty*TS;disc(x,X+8,Y+13,7,'#00000025');R(x,'#8a8e98',X+3,Y+6,1,8);R(x,'#8a8e98',X+12,Y+6,1,8);R(x,'#aeb4be',X+1,Y+3,14,4);R(x,'#dde2e8',X+1,Y+3,14,1);R(x,'#7e848e',X+1,Y+6,14,1);
  R(x,'#f4f8fa',X+3,Y-2,3,5);R(x,'#6b3f22',X+3,Y,3,3);R(x,'#ffffff',X+3,Y-1,1,1);R(x,'#d8eef5',X+9,Y-1,4,4);R(x,'#c9935a',X+9,Y+1,4,2);R(x,'#8a5a36',X+12,Y-2,1,1)}
function i34Cooler(x,tx,ty){const X=tx*TS,Y=ty*TS-14;i34Shad(x,X,Y+28,16);R(x,'#2a2a30',X+1,Y,14,29);R(x,'#c0392b',X+1,Y,14,4);R(x,'#ffffff',X+6,Y+1,4,2);R(x,'#cfe8f5',X+2,Y+5,12,20);
  const cols=['#e8443a','#ffd35c','#5aa0e8','#7fd6c9','#ff8fb1','#9fe08a'];for(let r=0;r<3;r++){R(x,'#8a9aa6',X+2,Y+11+r*6,12,1);for(let i=0;i<4;i++){const c=cols[(r*4+i)%6];R(x,c,X+3+i*3,Y+6+r*6,2,5);R(x,'#ffffff88',X+3+i*3,Y+6+r*6,1,1)}}R(x,'#ffffff44',X+3,Y+5,1,20);R(x,'#55555f',X+12,Y+12,1,5);R(x,'#3a3a44',X+1,Y+25,14,4)}
function i34Bins(x,X,Y,w,rows){const pal=['#e86a5a','#5aa0e8','#f2c94c','#7fd6c9','#9a7ae2'];R(x,'#00000025',X+2,Y+rows*9+1,w,2);R(x,'#6a6e78',X,Y,2,rows*9+2);R(x,'#6a6e78',X+w-2,Y,2,rows*9+2);
  for(let r=0;r<rows;r++){const yy=Y+r*9;R(x,'#8a8e98',X,yy+8,w,2);R(x,'#b8bcc6',X,yy+8,w,1);for(let i=0;i*10+2<w-9;i++){const c=pal[(r*3+i)%5],bx=X+3+i*10;R(x,shade(c,.75),bx,yy+2,9,6);R(x,c,bx,yy+2,9,1);R(x,'#fffaf0',bx+2,yy+4,5,3);R(x,'#3a3a44',bx+3,yy+5,1,1);R(x,'#3a3a44',bx+5,yy+5,1,1)}}}
function i34Pallet(x,X,Y,w){R(x,'#00000030',X,Y+2,w,3);R(x,'#8a6a42',X,Y-1,w,3);R(x,'#b08a5a',X,Y-1,w,1);for(let i=0;i<w;i+=7)R(x,'#5e4428',X+i,Y+1,3,1)}
function i34Wrapped(x,X,Y,w,h){for(let j=0;j<h;j+=7)for(let i=0;i<w;i+=10){R(x,'#a8743f',X+i,Y+j,10,7);R(x,'#c9935a',X+i+1,Y+j+1,8,5);R(x,'#efc98f',X+i+4,Y+j+1,2,5)}R(x,'#e8f4fa55',X,Y,w,h);for(let j=1;j<h;j+=3)R(x,'#ffffff33',X,Y+j,w,1);R(x,'#ffffff66',X+1,Y,1,h)}
function i34Jack(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+13,16);R(x,'#d9a21a',X+2,Y+9,12,3);R(x,'#b8860b',X+2,Y+11,12,1);R(x,'#2a2a30',X+3,Y+12,2,2);R(x,'#2a2a30',X+11,Y+12,2,2);R(x,'#e8b82a',X+5,Y+1,3,9);R(x,'#c9302a',X+4,Y-6,1,8);R(x,'#c9302a',X+8,Y-6,1,8);R(x,'#2a2a30',X+3,Y-7,7,2)}
function i34Returns(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X+1,Y+13,14);R(x,'#3f6fae',X+2,Y+1,12,13);R(x,'#5a8ad0',X+2,Y+1,12,2);R(x,'#c9935a',X+3,Y-3,6,5);R(x,'#f2a0b8',X+8,Y-2,5,4);R(x,'#fffaf0',X+5,Y+6,6,5);
  R(x,'#c0392b',X+6,Y+8,4,1);R(x,'#c0392b',X+6,Y+7,1,1);R(x,'#c0392b',X+6,Y+9,1,1)} // returns bin with a back-arrow label
function i34Softbox(x,tx,ty){const X=tx*TS,Y=ty*TS;disc(x,X+8,Y+14,6,'#00000028');R(x,'#2a2a30',X+7,Y-10,2,24);R(x,'#2a2a30',X+2,Y+13,12,1);R(x,'#2a2a30',X+4,Y+11,2,3);R(x,'#2a2a30',X+10,Y+11,2,3);
  R(x,'#1c1c22',X-1,Y-26,18,16);R(x,'#2e2e36',X,Y-25,16,14);R(x,'#fffbee',X+1,Y-24,14,12);R(x,'#f0ead8',X+1,Y-14,14,2);R(x,'#ffffff',X+2,Y-23,5,3)}
function i34Tripod(x,tx,ty){const X=tx*TS,Y=ty*TS;disc(x,X+8,Y+13,6,'#00000025');i34Cable(x,[[X+8,Y-2],[X+2,Y+13]],'#2a2a30');i34Cable(x,[[X+8,Y-2],[X+14,Y+13]],'#2a2a30');R(x,'#2a2a30',X+7,Y-2,2,14);
  R(x,'#1c1c22',X+2,Y-11,12,9);R(x,'#3a3a44',X+3,Y-10,10,7);R(x,'#5fc7d8',X+4,Y-9,6,4);R(x,'#c9f2ec',X+4,Y-9,3,1);R(x,'#c0392b',X+11,Y-9,1,1);R(x,'#55555f',X+5,Y-13,6,2)}
function i34Reflector(x,tx,ty){const X=tx*TS,Y=ty*TS;disc(x,X+8,Y+13,6,'#00000025');disc(x,X+8,Y+2,8,'#3a3a44');disc(x,X+8,Y+2,7,'#e8c060');for(let k=-5;k<=5;k+=2)R(x,'#f6dc8a',X+8+k,Y-4+Math.abs(k),1,1);disc(x,X+6,Y,2,'#fff2b8')}
function i34Rail(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+29,16);R(x,'#8a8e98',X+1,Y-14,1,44);R(x,'#8a8e98',X+14,Y-14,1,44);R(x,'#b8bcc6',X+1,Y-14,14,1);const C=['#e7a0a6','#8fc0d8','#f6ce4a','#faf6ec','#3f8f8a'];
  for(let i=0;i<5;i++){R(x,'#55555f',X+3+i*2,Y-13,1,2);R(x,C[i],X+2+i*2,Y-11,3,14+(i%2)*4);R(x,shade(C[i],.8),X+4+i*2,Y-11,1,14+(i%2)*4)}R(x,'#5e3a22',X+2,Y+26,12,2)}
function i34Cart(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+13,16);R(x,'#3a3a44',X+2,Y-1,12,12);R(x,'#55555f',X+2,Y-1,12,1);R(x,'#2a2a30',X+3,Y+11,2,3);R(x,'#2a2a30',X+11,Y+11,2,3);
  R(x,'#1c1c22',X+1,Y-13,14,11);R(x,'#5fc7d8',X+2,Y-12,12,8);R(x,'#ffd1e1',X+3,Y-11,5,6);R(x,'#9fe08a',X+9,Y-11,4,2);R(x,'#ffd35c',X+9,Y-8,4,1);R(x,'#c9ccd4',X+5,Y-2,6,1)}

function i34IceBox(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X+1,Y+13,14);R(x,'#d8dcd8',X+1,Y+2,14,12);R(x,'#f4f6f4',X+1,Y+2,14,3);R(x,'#c0c4c0',X+1,Y+5,14,1);R(x,'#2f6fb5',X+4,Y+8,8,2);R(x,'#d8eef5',X+3,Y,4,2);R(x,'#d8eef5',X+9,Y+1,3,1)} // styrofoam ice box
function i34Rolls(x,tx,ty){const X=tx*TS,Y=ty*TS;i34Shad(x,X,Y+13,16);const C=['#e7a0a6','#8fc0d8','#a9a39a'];for(let i=0;i<3;i++){const c=C[i];R(x,c,X+2+i*4,Y-14+i*2,4,28-i*2);R(x,shade(c,1.2),X+2+i*4,Y-14+i*2,1,28-i*2);R(x,shade(c,.75),X+5+i*4,Y-14+i*2,1,28-i*2);disc(x,X+4+i*4,Y-14+i*2,1,shade(c,.6))}} // backdrop rolls leaning in the corner
function i34String(f,x0,x1,y){const C=['#ffd35c','#ff8fa3','#7fd6c9','#9fe08a'];for(let x=x0;x<=x1;x++){const t=((x-x0)%48)/48,yy=y+Math.round(Math.sin(t*Math.PI)*3);R(f,'#3a3a3a',x,yy,1,1);if((x-x0)%6===3){R(f,C[((x-x0)/6|0)%4],x,yy+1,2,2)}}} // café string lights
// ---------- ROOM (player's room; upgrades from ROOMUP) ----------
function i34RoomPaint(x){const m=MAPS.room&&MAPS.room.i34?MAPS.room:null;const W={W:10,H:8};
  i34Floor(x,W,1,2,8,6,['#eadfc6','#cdb993','#c8775a','#5f9c8f']);i34WallShade(x,W);
  // wall: photo, calendar, lantern, clock, cork board with order slips, window, socket
  frame(x,1,0);i34Cal(x,36,4);lantern(x,3,0);i34Clock(x,72,10);i34Cork(x,79,5);i34Window(x,96,3,1);i34Socket(x,106,25);
  R(x,'#3f8a42',115,17,2,2);R(x,'#58a64c',117,16,2,3);R(x,'#b85a32',114,20,6,3);R(x,'#d9774a',114,20,6,1); // windowsill cactus
  rug2(x,3,4,4,2);paintBed2(x,1,2);nightstand(x,3,2);desk2(x,4,2);bookcase(x,8,2);
  R(x,'#3f8a42',128,14,2,8);R(x,'#58a64c',127,17,2,2);R(x,'#58a64c',130,20,2,2); // pothos trailing from the bookcase
  // cables: laptop and lamp to a power strip under the window, strip to the wall socket
  i34Strip(x,97,40);i34Cable(x,[[95,41],[97,42]]);i34Cable(x,[[108,40],[108,30]],'#3a3a44');
  if(ROOMUP.table)packTable(x,7,5);else boxes(x,7,5);
  if(ROOMUP.table){R(x,'#b8873e',115+4,78,4,3);R(x,'#c0392b',114+4,77,6,1);R(x,'#f2a0b8',129,79,8,5);R(x,'#d9849c',129,79,8,1)}else{R(x,'#b8873e',128,84,5,3);disc(x,130,85,1,'#6b4428')}
  plant(x,1,6,1);i34HookStand(x,2,6);i34ShoeRack(x,3,6);
  if(ROOMUP.printer)labelPrinter(x,5,2);if(ROOMUP.ring){ringLight(x,6,2);i34Cable(x,[[104,46],[102,44]],'#2a2a30')}if(ROOMUP.shelf)shelfRack(x,1,4)}
function i34RoomLate(x){i34Fridge(x,8,4);i34PackCorner(x,8,6)}

// ---------- MARKET (Bà Sáu's wholesale) ----------
function i34MarketPaint(x){const W={W:12,H:8};i34WallShade(x,W);
  // worn floor: drain, wet patches, straw and spilled rice
  for(let i=0;i<5;i++)R(x,'#8e98a4',60+i*3,104,2,6);R(x,'#6a727c',59,103,16,1);R(x,'#6a727c',59,110,16,1);
  for(const[a,b,w]of[[40,84,10],[120,92,14],[146,74,8]]){R(x,'#8aa0b455',a,b,w,4);R(x,'#ffffff30',a+2,b+1,3,1)}
  for(let k=0;k<26;k++){const px=20+Math.floor(hash(k,3,11)*150),py=70+Math.floor(hash(k,4,11)*40);R(x,k%3?'#f4eede':'#d8b86a',px,py,k%3?1:2,1)}
  R(x,'#c9935a',84,86,20,12);R(x,'#b07a44',84,86,20,1);R(x,'#a8743f',90,92,8,1); // flattened carton as a floor mat
  // wall: tubes, goods rack, wall fan, price board, altar, second rack
  i34Tube(x,22,1,34);i34Tube(x,136,1,34);
  // v3.5: rack | price board | (Bà Sáu, tear-off calendar) | fan | altar | rack — nothing busy sits behind her head
  i34MRack(x,16,3,26);
  R(x,'#5e3a22',43,3,50,31);R(x,'#2f3b33',44,4,48,29);R(x,'#3a4a40',44,4,48,1);i34MBoard(x,44,4);
  i34TearCal(x,98,2);i34WallFan(x,114,5);i34Altar(x,129,8);i34MRack(x,145,3,31);
  // counter with scale, baskets, calculator, notebook, price tags
  i34Sacks(x,1,2,2);i34Crates(x,2,2,2,['#3f9a5a','#e8a02a']);i34Sacks(x,9,2,2);i34Crates(x,10,2,2,['#c0392b','#2f6fb5']);i34Cartons(x,10,3,2);
  i34MCounter(x);
  i34Crates(x,1,6,3,['#2f6fb5','#c0392b','#2f6fb5']);i34Cartons(x,2,6,2);i34Sacks(x,9,6,3);i34Sacks(x,10,6,2);i34Crates(x,10,4,2,['#e8a02a','#3f9a5a']);i34Cartons(x,10,5,2)}
function i34MRack(x,X,Y,w){R(x,'#00000025',X+1,Y+28,w,2);R(x,'#6a6e78',X,Y,2,29);R(x,'#6a6e78',X+w-2,Y,2,29);const C=['#e8443a','#ffd35c','#5aa0e8','#f2a0b8','#9fe08a','#c98a52','#faf6ec'];
  for(let r=0;r<3;r++){const yy=Y+r*9;R(x,'#8a8e98',X,yy+8,w,2);R(x,'#b8bcc6',X,yy+8,w,1);for(let i=3;i<w-3;){const k=Math.floor(hash(X+i,r,3)*7),c=C[k];let bw;
      if(r===0){bw=3;R(x,c,X+i,yy+2,2,6);R(x,shade(c,.7),X+i,yy+2,2,1);R(x,'#ffffff66',X+i,yy+3,1,3)} // bottles
      else if(r===1){bw=6;R(x,c,X+i,yy+3,5,5);R(x,'#ffffff88',X+i+1,yy+4,3,1);R(x,shade(c,.7),X+i,yy+7,5,1)} // noodle packs
      else{bw=7;R(x,'#d8c39a',X+i,yy+3,6,5);R(x,'#b8a27a',X+i,yy+3,6,1);R(x,c,X+i+2,yy+5,2,2)} // small sacks
      i+=bw}
    for(let i=4;i<w-4;i+=11){R(x,'#fffaf0',X+i,yy+8,4,2);R(x,'#c0392b',X+i+1,yy+8,2,1)}}} // price tags on the shelf lip
// v3.5: Bà Sáu wholesales the player's own line (cosmetics by default), so the board shows carton tiers for two goods of the
// shop's category, with the real bulk discounts (tierMult in engine1.js: 300+ units -12%, 1000+ -20%). It hangs left of her
// spot, clear of her head and the altar.
function i34ShopCat(){try{return typeof catOf==='function'&&typeof S!=='undefined'&&S?catOf():'beauty'}catch(e){return'beauty'}}
function i34Sym(x,X,Y,s,col){const D={'+':['...','.1.','111','.1.','...'],'-':['...','...','111','...','...'],'%':['1..1','..1.','..1.','.1..','1..1']};let c0=X;for(const ch of s){const g=D[ch];if(g){g.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='1')R(x,col,c0+i,Y+j,1,1)}));c0+=g[0].length+1}else c0+=i34Dig(x,c0,Y,ch,col)}return c0-X}
function i34SymW(s){let w=0;for(const ch of s)w+=ch==='%'?5:4;return w-1}
function i34GoodIco(x,X,Y,k){const r=(c,a,b,w,h)=>R(x,c,X+a,Y+b,w,h);
  switch(k){
   case'sun':r('#f28a3a',1,0,3,1);r('#faf6ec',0,1,5,5);r('#f28a3a',1,3,3,2);r('#ffd35c',2,3,1,1);break;      // sunscreen bottle
   case'lip':r('#e8443a',1,0,3,2);r('#e8c070',1,2,3,1);r('#2a2a30',1,3,3,3);r('#55555f',1,3,1,3);break;      // lipstick
   case'tee':r('#5aa0e8',0,0,5,2);r('#5aa0e8',1,2,3,4);r('#2f6fb5',2,0,1,1);break;                          // T-shirt
   case'hood':r('#9aa0aa',1,0,3,1);r('#9aa0aa',0,1,5,5);r('#6a6e78',2,1,1,2);break;                          // hoodie
   case'kib':r('#c98a52',0,1,5,5);r('#a86d3c',0,1,5,1);r('#faf6ec',1,3,3,2);r('#c98a52',2,3,1,1);break;      // kibble bag
   case'lit':r('#5aa0e8',0,0,5,6);r('#faf6ec',1,2,3,2);break;                                                 // litter box
   case'cup':r('#9fe08a',1,0,3,1);r('#3f9a5a',1,1,3,5);r('#9fe08a',1,3,3,1);break;                          // tumbler
   default:r('#faf6ec',1,1,3,5);r('#ffd35c',2,0,1,1);r('#e8a040',2,1,1,1)}}                                  // candle
function i34MBoard(x,X,Y){const vi=i34VI(),h=vi?'GIÁ SỈ':'BULK',ic={beauty:['sun','lip'],fashion:['tee','hood'],pet:['kib','lit'],life:['cup','can']}[i34ShopCat()]||['sun','lip'],
    L=[['300+','-12%'],['1000+','-20%']];
  const hw=signW(h);signText(x,X+24-Math.floor(hw/2),Y+3,h,'#ffd35c','#00000060');R(x,'#ffd35c40',X+4,Y+10,40,1);
  for(let i=0;i<2;i++){const y=Y+14+i*8;i34GoodIco(x,X+2,y-1,ic[i]);i34Sym(x,X+9,y,L[i][0],'#faf6ec');i34Sym(x,X+46-i34SymW(L[i][1]),y,L[i][1],'#9fe08a')}}
// a tear-off calendar (current month) above Bà Sáu's spot (the only thing on the wall behind her head)
function i34TearCal(x,X,Y){R(x,'#00000025',X+1,Y+1,12,11);R(x,'#c0392b',X,Y,12,3);R(x,'#faf6ec',X,Y+3,12,8);R(x,'#e8e2d0',X,Y+10,12,1);R(x,'#5e3a22',X+5,Y-1,2,1);
  const d=String(i34Mo());i34Dig(x,X+6-Math.floor((d.length*4-1)/2),Y+4,d,'#c0392b')}
function i34MCounter(x){const X=32,Y=48,W=128;R(x,'#00000030',X,Y+14,W,3);R(x,'#5e3a22',X,Y+2,W,13);R(x,'#a86d3c',X,Y+2,W,4);R(x,'#c48a52',X,Y+2,W,1);
  R(x,'#3a2a1e',X+2,Y+7,60,7);R(x,'#9fd3e8',X+3,Y+7,58,6);R(x,'#c9ecf8',X+3,Y+7,58,1);for(let i=5;i<58;i+=6){R(x,['#e8443a','#ffd35c','#9fe08a','#f2a0b8','#c98a52'][(i/6|0)%5],X+i,Y+9,4,4)} // glass display
  for(let i=64;i<W;i+=16)R(x,'#4a2a16',X+i,Y+6,1,9);
  i34Scale(x,X+6,Y-8);for(let i=0;i<3;i++)disc(x,X+9+i*3,Y-10,2,['#e8443a','#ffd35c','#9fe08a'][i]); // fruit on the scale
  for(const[bx,c]of[[30,'#ffd35c'],[48,'#e8443a'],[96,'#9fe08a'],[112,'#f2a0b8']]){R(x,'#8a5a36',X+bx-1,Y-2,14,5);R(x,'#c9a46a',X+bx,Y-2,12,4);for(let i=0;i<4;i++)disc(x,X+bx+2+i*3,Y-3,2,c);R(x,'#fffaf0',X+bx+4,Y+1,5,3);R(x,'#c0392b',X+bx+5,Y+2,3,1)}
  R(x,'#3a3a44',X+66,Y-3,8,6);R(x,'#9fe08a',X+67,Y-2,6,1);for(let i=0;i<3;i++)R(x,'#c9ccd4',X+67+i*2,Y,1,1);R(x,'#faf6ec',X+78,Y-2,10,5);R(x,'#2f6fb5',X+78,Y-2,1,5);for(let i=0;i<3;i++)R(x,'#8a8e98',X+80,Y-1+i*1.5,6,1);
  R(x,'#f4f8fa',X+90,Y-4,3,5);R(x,'#c98a52',X+90,Y-2,3,3)} // tea glass (steam in fx)

// ---------- CAFE (Khải's) ----------
function i34CafePaint(x){const W={W:11,H:8};i34WallShade(x,W);for(let k=0;k<12;k++){const px=70+Math.floor(hash(k,1,13)*30),py=96+Math.floor(hash(k,2,13)*14);R(x,'#00000010',px,py,3,2)}
  i34Window(x,16,3,1);
  R(x,'#5e3a22',52,8,26,2);R(x,'#7a4b2e',52,8,26,1);for(let i=0;i<4;i++){R(x,'#d8eef5',54+i*6,3,4,5);R(x,'#ffffff',54+i*6,3,1,5)}R(x,'#6b3f22',55,5,2,3);
  R(x,'#5e3a22',52,17,26,2);for(let i=0;i<3;i++){R(x,'#f4efe4',54+i*8,11,5,6);R(x,'#c0392b',54+i*8,13,5,2)} // shelf: glasses, condensed milk tins
  R(x,'#5e3a22',83,2,50,30);R(x,'#2f3b33',84,3,48,28);R(x,'#3a4a40',84,3,48,1);i34CBoard(x,84,3);
  R(x,'#1c1c22',136,3,22,14);R(x,'#2a2a30',137,4,20,12);R(x,'#55555f',145,17,4,2);R(x,'#3a3a44',134,9,2,2); // TV (screen animated)
  i34CBar(x);
  arcade(x,9,2);i34Cooler(x,1,4);i34IceBox(x,1,5);pot(x,1,6);
  i34LowTable(x,8,3);i34Stool(x,146,52,'#c0392b');i34LowTable(x,3,5);i34Stool(x,66,84,'#2f6fb5');i34LowTable(x,7,6);i34Stool(x,130,100,'#c0392b');i34Stool(x,98,100,'#3f9a5a');
  // stack of stools with the café cat asleep on top (tail in fx)
  for(let k=0;k<4;k++)i34Stool(x,146,100-k*3,k%2?'#2f6fb5':'#c0392b');
  i34Cat(x,146,84)}
function i34Cat(x,X,Y){R(x,'#00000025',X+1,Y+8,12,2);R(x,'#d9822b',X+1,Y+2,11,6);R(x,'#e89a44',X+2,Y+2,9,2);for(let i=3;i<11;i+=3)R(x,'#b8641c',X+i,Y+3,1,4);R(x,'#d9822b',X+8,Y,5,5);R(x,'#e89a44',X+9,Y,3,1);R(x,'#d9822b',X+8,Y-1,1,1);R(x,'#d9822b',X+12,Y-1,1,1);R(x,'#ffb0a0',X+9,Y+3,1,1);R(x,'#3a2a1e',X+10,Y+2,2,1);R(x,'#faf6ec',X+9,Y+4,3,1)}
function i34CBoard(x,X,Y){const vi=i34VI(),h=vi?'THỰC ĐƠN':'MENU',L=vi?[['ĐEN ĐÁ','18'],['SỮA ĐÁ','22']]:[['BLACK','18'],['MILK','22']];
  // PM (QA v3.4): two lines at an 8 px pitch so Vietnamese tone marks stay clear; the light string skips the board
  const hw=signW(h);signText(x,X+24-Math.floor(hw/2),Y+4,h,'#ffd35c','#00000060');R(x,'#ffd35c40',X+4,Y+11,40,1);
  for(let i=0;i<2;i++){const y=Y+15+i*8;signText(x,X+2,y,L[i][0],'#faf6ec',null);i34Dig(x,X+35,y,L[i][1],'#9fe08a');signText(x,X+43,y,'K','#9fe08a',null)}}
function i34CBar(x){const X=16,Y=32,W=64;R(x,'#00000030',X,Y+14,W,3);R(x,'#4a2a16',X,Y+2,W,13);R(x,'#8a5a36',X+1,Y+6,W-2,8);for(let i=3;i<W;i+=4)R(x,'#6b3f22',X+i,Y+6,1,8);R(x,'#b07a44',X,Y+2,W,4);R(x,'#d09a5e',X,Y+2,W,1);
  R(x,'#efe2c6',X+40,Y+8,18,5);R(x,'#c0392b',X+42,Y+9,14,1);R(x,'#c0392b',X+42,Y+11,10,1); // little sign plate
  for(let i=0;i<3;i++){const px=X+3+i*7;R(x,'#d8eef5',px,Y-1,5,4);R(x,'#6b3f22',px,Y+1,5,2);R(x,'#c9ccd4',px,Y-5,5,4);R(x,'#e8ecf0',px,Y-5,5,1);R(x,'#8a8e98',px+1,Y-6,3,1)} // phin filters on glasses
  R(x,'#d8eef5',X+24,Y-6,6,8);R(x,'#6b3f22',X+24,Y-1,6,3);R(x,'#ffffff',X+24,Y-6,1,8);R(x,'#d8eef5',X+31,Y-4,5,6);R(x,'#c9935a',X+31,Y-1,5,3); // bean jars
  R(x,'#3a3a44',X+44,Y-8,14,10);R(x,'#55555f',X+44,Y-8,14,1);R(x,'#9fe08a',X+46,Y-6,6,2);R(x,'#c9ccd4',X+46,Y-2,10,2);R(x,'#ffd35c',X+55,Y-6,2,2); // cash register
  R(x,'#5aa0e8',X+59,Y-3,4,5);R(x,'#d8eef5',X+59,Y-3,4,1)} // ice bucket

// ---------- STORE / WAREHOUSE (tier 1 shop, tier 2 brand) ----------
function i34StorePaint(x){const t=Math.max(1,i34Tier()),W={W:12,H:8};
  if(t>1){i34Plain(x,W,1,2,10,6,'#9aa89c','#8a988c');R(x,'#e8c02a',16,78,160,2);R(x,'#e8c02a',16,102,72,2);for(let i=16;i<176;i+=8)R(x,'#2a2a30',i,78,4,2)}
  else i34Plain(x,W,1,2,10,6,'#b4aea4','#a29c92');
  i34WallShade(x,W);
  i34Tube(x,24,1,30);i34Tube(x,130,1,30);
  // stock board (stockS at 1..3,1)
  R(x,'#8a8e98',17,3,46,23);R(x,'#faf8f2',18,4,44,21);const h=i34VI()?'TỒN KHO':'STOCK';i34Txt(x,20,6,h,'#2f5fa8');
  for(let i=0;i<5;i++){const bh=3+Math.floor(hash(i,t,9)*7);R(x,['#5aa0e8','#e86a5a','#3f9a5a','#e3ac45','#9a7ae2'][i],21+i*5,23-bh,3,bh)}R(x,'#3a3a44',20,23,26,1);
  R(x,'#ffe27a',49,14,6,5);R(x,'#ff9fb4',56,14,5,5);R(x,'#9fe08a',49,20,5,4);R(x,'#3a3a44',50,16,4,1);R(x,'#3a3a44',57,16,3,1);R(x,'#c0392b',20,12,26,1);
  i34Clock(x,72,10);i34Window(x,80,3,0);
  i34Bins(x,120,2,56,3);
  // packing line (packS at 6..9,3)
  i34SLine(x,t);
  // floor stock
  if(t>1){i34Pallet(x,17,105,30);i34Wrapped(x,18,78,28,27);i34Pallet(x,145,91,30);i34Wrapped(x,146,70,28,21)}
  else{i34Cartons(x,1,5,2);i34Cartons(x,2,5,1);i34Cartons(x,1,6,1);i34Sacks(x,2,6,2);i34Cartons(x,9,5,2);i34Cartons(x,10,5,1)}
  i34Bins(x,16,56,16,2);i34Jack(x,10,4);i34Returns(x,10,6)}
function i34SLine(x,t){const X=96,Y=48,W=64;R(x,'#00000030',X,Y+14,W,3);R(x,'#55555f',X+2,Y+8,2,7);R(x,'#55555f',X+W-4,Y+8,2,7);R(x,'#55555f',X+30,Y+8,2,7);
  R(x,'#6a6e78',X,Y+2,W,7);R(x,'#8a8e98',X,Y+2,W,1);for(let i=2;i<W;i+=4)R(x,'#c9ccd4',X+i,Y+3,2,4);R(x,'#3a3a44',X,Y+8,W,1); // roller conveyor
  R(x,'#b07a44',X+6,Y+10,20,4);R(x,'#c9935a',X+36,Y+10,20,4); // flat cartons on the shelf below
  R(x,'#3a3a44',X+2,Y-5,10,6);R(x,'#9fe08a',X+4,Y-4,6,2);R(x,'#c9ccd4',X+2,Y,10,1); // digital scale
  R(x,'#55555f',X+W-14,Y-6,12,7);R(x,'#e8e8ee',X+W-13,Y-5,10,5);R(x,'#fffaf0',X+W-11,Y-9,6,4);R(x,'#3a3a44',X+W-10,Y-8,4,1); // label printer
  R(x,'#b8873e',X+16,Y-2,5,3);R(x,'#3a3a44',X+15,Y-3,7,1);R(x,'#d8eef5',X+W-24,Y-5,6,7);for(let i=0;i<3;i++)R(x,'#ffffff',X+W-23+i*2,Y-3+i,1,1); // tape gun, bubble wrap
  if(t<2){R(x,'#c9935a',X+28,Y-6,10,8);R(x,'#a8743f',X+28,Y-6,10,1);R(x,'#efc98f',X+32,Y-6,2,8)}
  else{R(x,'#1c1c22',X+20,Y-30,24,14);R(x,'#2a2d36',X+21,Y-29,22,12);R(x,'#55555f',X+31,Y-16,2,18)}} // order monitor (tier 2)

// ---------- STUDIO ----------
function i34StudioPaint(x){const W={W:10,H:8};i34WallShade(x,W);
  i34Clock(x,23,9);R(x,'#1c1c22',132,4,12,8);R(x,'#3a1414',133,5,10,6);R(x,'#55555f',137,12,2,3); // on-air lamp (lit in fx)
  // seamless paper backdrop on stands, product plinth on the set
  R(x,'#2a2a30',58,6,2,52);R(x,'#2a2a30',100,6,2,52);R(x,'#3a3a44',56,5,48,3);R(x,'#e8e2d0',60,7,40,3);
  for(let y=10;y<64;y++){const k=y<46?0:(y-46)/18;R(x,k?shade('#f4efe4',1+k*.1):'#f0eadb',60-Math.round(k*4),y,40+Math.round(k*8),1)}
  R(x,'#00000020',58,64,44,2);R(x,'#faf8f2',72,48,16,12);R(x,'#e8e2d0',72,58,16,2);R(x,'#ffffff',72,48,16,1);
  R(x,'#e7a0a6',76,40,5,8);R(x,'#c27680',76,40,5,1);R(x,'#faf6ec',77,38,3,2);R(x,'#8fc0d8',82,43,5,5);R(x,'#6898b6',82,43,5,1); // product bottle + box
  i34Rolls(x,8,2);i34Softbox(x,2,2);i34Softbox(x,7,2);i34Rail(x,1,3);
  R(x,'#00000030',17,93,14,3);R(x,'#7a4b2e',17,80,14,14);R(x,'#9a6438',17,80,14,2);R(x,'#9a6438',17,86,14,1);R(x,'#e8c070',19,76,3,4);R(x,'#8fc0d8',24,77,4,3);R(x,'#faf6ec',20,82,4,4);R(x,'#c46242',25,82,3,4); // prop shelf
  plant(x,1,6,1);plant(x,8,6);
  // sofa
  R(x,'#00000030',97,93,46,3);R(x,'#5a4a7a',97,78,46,15);R(x,'#7a5aa8',99,80,42,8);R(x,'#9a7ac8',99,80,42,2);R(x,'#5a4a7a',119,80,1,8);R(x,'#ffd1e1',102,78,8,6);R(x,'#c9e4ff',131,78,8,6);R(x,'#4a3a6a',97,90,46,3);
  i34Cart(x,8,3);i34Tripod(x,4,6);
  // gaffer-taped cables and set marks
  i34Cable(x,[[40,46],[42,62],[30,62]],'#2a2a30');i34Cable(x,[[120,46],[122,52],[130,52]],'#2a2a30');i34Cable(x,[[76,100],[76,106],[140,106]],'#2a2a30');
  for(const[a,b]of[[41,56],[120,49],[104,105]]){R(x,'#e8c02a',a,b,5,2)}R(x,'#e8443a',78,68,1,5);R(x,'#e8443a',76,70,5,1)}

// ---------- wrappers: keep tiles, swap art, rebuild ----------
{const _b=buildRoom;buildRoom=function(){const m=_b.apply(this,arguments);try{i34Swap(m,'paintBed2(',i34RoomPaint);m.paint.push(i34RoomLate);m.wins=[];
  const mir=m.paint.some(p=>String(p).indexOf('mirrorPaint')>=0),L=[[1,2],[2,2],[1,3],[2,3],[3,2],[4,2],[5,2],[8,2],[7,5],[8,5],[8,6],[1,6],[2,6],[3,6],[8,4]];if(mir)L.push([8,3]);if(ROOMUP.ring)L.push([6,2]);if(ROOMUP.shelf)L.push([1,4],[1,5]);i34Solid(m,L);
  m.i34={kind:'room',key:i34Key(),win:[[6,2]],fans:[[80,60,15]],clock:[72,10],lamps:[[56,22,34,'255,214,120'],[75,28,20,'120,220,240']],leds:[[98,41,'#ff5a4a',0],[90,34,'#ffb04a',1]],steam:[]}}catch(e){console.error(e)}return m}}
{const _b=buildMarket;buildMarket=function(){const m=_b.apply(this,arguments);try{i34Swap(m,'counter(x,2,3,8',i34MarketPaint);
  i34Solid(m,[[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[1,6],[2,6],[9,6],[10,6],[10,4],[10,5],[1,2],[2,2],[3,2],[4,2],[5,2],[7,2],[8,2],[9,2],[10,2],[10,3]]);
  m.front.push(f=>i34MHang(f));m.i34={kind:'market',key:i34Key(),win:[],fans:[],wfan:[120,11],tubes:[[22,1,34,0],[136,1,34,1]],lamps:[[132,12,16,'255,80,60']],leds:[],steam:[]};m.i34.steam=[[123,43],[139,9]]}catch(e){console.error(e)}return m}}
function i34MHang(f){R(f,'#3a3a3a',16,2,160,1);const items=[[20,'g'],[27,'c'],[34,'b'],[148,'b'],[156,'c'],[164,'s'],[171,'g']]; // v3.5: clear of the price board
  for(const[X,k]of items){R(f,'#5e3a22',X+2,2,1,3);if(k==='g'){for(let i=0;i<3;i++){disc(f,X+2,7+i*3,2,'#f4eede');R(f,'#b89ac8',X+1,7+i*3,1,1)}}
    else if(k==='c'){for(let i=0;i<5;i++)R(f,i%2?'#e8443a':'#c0392b',X+1+(i%2),5+i*2,2,2);R(f,'#3f9a5a',X+2,4,1,1)}
    else if(k==='b'){R(f,'#ffd35c',X,5,6,8);R(f,'#e8443a',X+1,7,4,2);R(f,'#ffffff88',X,5,6,1);R(f,'#ffd35c',X+6,6,5,7);R(f,'#5aa0e8',X+7,8,3,2)}
    else{R(f,'#2f6fb5',X-1,5,8,3);R(f,'#5aa0e8',X,8,6,3);R(f,'#2f6fb5',X+1,11,4,2)}}}
{const _b=buildCafe;buildCafe=function(){const m=_b.apply(this,arguments);try{i34Swap(m,'chalk(x,6,0)',i34CafePaint);
  i34Solid(m,[[1,2],[2,2],[3,2],[4,2],[9,2],[8,3],[9,3],[3,5],[4,5],[7,6],[8,6],[6,6],[1,6],[1,4],[1,5],[9,6]]);m.wins=[];
  m.front.push(f=>{i34String(f,16,80,1);i34String(f,136,160,1)});
  m.i34={kind:'cafe',key:i34Key(),win:[[1,2]],fans:[[72,70,14]],lamps:[[147,10,20,'140,220,140'],[24,56,18,'200,230,255']],leds:[],steam:[[20,26],[27,26],[34,26],[132,45],[52,77],[116,93]],phin:[[21,30],[28,30],[35,30]],tv:[138,5,18,10],cat:[146,84]}}catch(e){console.error(e)}return m}}
{const _b=buildStore;buildStore=function(){const m=_b.apply(this,arguments);try{i34Swap(m,'counter(x,6,3,4',i34StorePaint);m.wins=[];
  i34Solid(m,[[6,3],[7,3],[8,3],[9,3],[1,4],[1,5],[2,5],[1,6],[2,6],[10,4],[9,5],[10,5],[10,6]]);
  m.i34={kind:'store',key:i34Key(),tier:i34Tier(),win:[[5,2]],fans:[],clock:[72,10],tubes:[[24,1,30,0],[130,1,30,1]],lamps:[],leds:[[154,45,'#7cf08a',1]],steam:[],belt:[96,160,49]}}catch(e){console.error(e)}return m}}
{const _b=buildStudio;buildStudio=function(){const m=_b.apply(this,arguments);try{i34Swap(m,'ringLight(x,2,2)',i34StudioPaint);
  i34Solid(m,[[4,3],[5,3],[2,2],[7,2],[1,2],[1,3],[1,4],[1,5],[1,6],[8,6],[6,5],[7,5],[8,5],[8,3],[8,2],[4,6]]);
  m.i34={kind:'studio',key:i34Key(),win:[],fans:[],clock:[23,9],soft:[[40,14],[120,14]],lamps:[],leds:[],steam:[],rec:[132,4]}}catch(e){console.error(e)}return m}}
// talk to Bà Sáu across the counter (she used to be reachable only from behind it)
// v3.5: 50 px lets you talk to her from anywhere along the front of the counter (x ~72..136 at row 4), not only dead centre
{const it=ITEMS.find(i=>i.id==='sau');if(it)it.r=Math.max(it.r||0,50)}
// the store follows the shop tier; rebuild it on entry when the tier changed
{const _s=setMap;setMap=function(k){try{if(k==='store'&&MAPS.store&&MAPS.store.i34&&MAPS.store.i34.tier!==i34Tier()){MAPS.store=buildStore();bake(MAPS.store)}}catch(e){}return _s.apply(this,arguments)}}

// ---------- per-frame drawing ----------
function i34P(c,x,y,w,h){cx.fillStyle=c;const X=Math.round((x-camX)*SC),Y=Math.round((y-camY)*SC);cx.fillRect(X,Y,Math.max(1,Math.round((x+w-camX)*SC)-X),Math.max(1,Math.round((y+h-camY)*SC)-Y))}
function i34Glow(x,y,r,col,a){const X=(x-camX)*SC,Y=(y-camY)*SC,g=cx.createRadialGradient(X,Y,0,X,Y,r*SC);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);cx.fillStyle=g;cx.fillRect(X-r*SC,Y-r*SC,2*r*SC,2*r*SC)}
function i34Line(x0,y0,x1,y1,c,w){const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)));for(let k=0;k<=n;k++)i34P(c,x0+(x1-x0)*k/n-(w||1)/2,y0+(y1-y0)*k/n-(w||1)/2,w||1,w||1)}
function i34Sun(m,ts){const u=i34U(),I=m.i34;cx.save();cx.beginPath();cx.rect((TS-camX)*SC,(2*TS-camY)*SC,(m.W-2)*TS*SC,(m.H-3)*TS*SC);cx.clip();for(const[wx,ww]of I.win||[]){const x0=wx*TS+1,x1=(wx+ww)*TS-1,xm=(x0+x1)/2,y0=2*TS,ymax=(m.H-1)*TS-1;let col,al,s,L;
    if(u<4){const t=u/4;s=(.5-t)*44;L=22+Math.abs(t-.5)*36;al=.17-Math.abs(t-.5)*.06;col=t<.62?'255,246,205':'255,190,112'}else{s=4;L=26;al=.06;col='150,170,255'}
    const Q=(a,b,c0,d)=>{const pt=(x,y)=>[(x+s*(y-y0)/L-camX)*SC,(Math.min(y,ymax)-camY)*SC];cx.beginPath();let p=pt(a,c0);cx.moveTo(p[0],p[1]);p=pt(b,c0);cx.lineTo(p[0],p[1]);p=pt(b,d);cx.lineTo(p[0],p[1]);p=pt(a,d);cx.lineTo(p[0],p[1]);cx.closePath();cx.fill()};
    cx.fillStyle=`rgba(${col},${al.toFixed(3)})`;const ym=y0+L*.45;Q(x0,xm-1,y0,ym-1);Q(xm+1,x1,y0,ym-1);Q(x0,xm-1,ym+1,y0+L);Q(xm+1,x1,ym+1,y0+L);
    if(u<4)for(let i=0;i<6;i++){const yy=y0+((i*53+ts/140)%L),xx=x0+((i*37+ts/90)%(x1-x0))+s*(yy-y0)/L;cx.globalAlpha=.35+.3*Math.sin(ts/400+i);i34P('#fffbe8',xx,yy,1,1);cx.globalAlpha=1}}cx.restore()}
function i34Fan(ts,X,Y,r){const a=ts/1000*3.6;i34P('#d8d2c4',X-2,Y-12,4,2);i34P('#8a8478',X-2,Y-10,4,1);i34P('#b8b0a0',X-.5,Y-10,1,8);
  cx.fillStyle='rgba(255,255,255,.07)';cx.beginPath();cx.ellipse((X-camX)*SC,(Y-camY)*SC,r*SC,r*.38*SC,0,0,7);cx.fill();
  for(let k=0;k<3;k++){const an=a+k*2.0944;for(const[off,al]of[[-.28,.2],[0,.85]]){cx.globalAlpha=al;const ex=Math.cos(an+off),ey=Math.sin(an+off)*.38;for(let t=3;t<=r;t++){const w=t<r*.5?2:3;i34P(t%5===0?'#b8b0a0':'#ece6d6',X+ex*t-w/2,Y+ey*t-1,w,2)}}}
  cx.globalAlpha=1;i34P('#a8a090',X-3,Y-2,6,3);i34P('#ece6d6',X-2,Y-2,4,1)}
function i34Under(ts){const m=MP();if(!m||m.outdoor||!m.i34)return;const I=m.i34,k=i34Key();
  if(I.kind==='store'&&I.tier!==i34Tier()){MAPS.store=buildStore();bake(MAPS.store);return}
  if(I.key!==k){I.key=k;bake(m)}
  i34Sun(m,ts);const u=i34U();
  for(const[wx]of I.win||[]){const X=wx*TS,Y=3;if(u<3)break;const col=u>=4?'rgba(18,26,64,.82)':`rgba(255,140,70,${((u-3)*.3).toFixed(2)})`;for(const[a,b,w,h]of[[0,0,15,9],[17,0,15,9],[0,11,15,9],[17,11,15,9]])i34P(col,X+a,Y+b,w,h);
    if(u>=4){for(let i=0;i<7;i++){const lx=X+2+Math.floor(hash(i,wx,5)*28),ly=Y+12+Math.floor(hash(i,wx,6)*7);if(lx%17<15)i34P(hash(i,wx,7)<.5?'#ffd98a':'#fff2c0',lx,ly,1,1)}i34P('#f4f0d8',X+5,Y+2,2,2);i34P('#cfe0ff',X+24,Y+4,1,1);i34P('#cfe0ff',X+20,Y+1,1,1)}
    if(I.kind==='store')for(let i=3;i<32;i+=5)i34P('#4a4e58',X+i,Y,1,20)}
  if(I.clock){const[c0,c1]=I.clock,hr=7+u*2.5,mn=(hr%1)*60,ha=((hr%12)/12)*6.283-1.571,ma=(mn/60)*6.283-1.571;i34Line(c0+.5,c1+.5,c0+.5+Math.cos(ma)*4,c1+.5+Math.sin(ma)*4,'#3a3a3a');i34Line(c0+.5,c1+.5,c0+.5+Math.cos(ha)*2.6,c1+.5+Math.sin(ha)*2.6,'#c0392b')}
  for(const[x,y,c,mode]of I.leds||[]){const on=mode?Math.sin(ts/260+x)>-.2:true;if(on)i34P(c,x,y,1,1)}
  if(I.phin)for(const[x,y]of I.phin){const ph=((ts/700)+x*.13)%1;if(ph<.7)i34P('#4a2a16',x+1,y+ph*3,1,1)}
  if(I.tv){const[X,Y,w,h]=I.tv,t=ts/1000;if(u>=6){i34P('#101018',X,Y,w,h)}else{i34P('#3f9a4a',X,Y,w,h);i34P('#4fae5a',X,Y,w,2);i34P('#e8f4e8',X+w/2,Y,1,h);i34P('#e8f4e8',X,Y+h/2,w,.5);
      const bx=X+2+((Math.sin(t*.9)+1)/2)*(w-5),by=Y+2+((Math.sin(t*1.7)+1)/2)*(h-5);for(let i=0;i<3;i++){i34P('#e8443a',X+3+((Math.sin(t*.9+i*2)+1)/2)*(w-6),Y+2+i*3,1,2);i34P('#2f6fb5',X+4+((Math.sin(t*.8+i*1.5+1)+1)/2)*(w-7),Y+3+i*2.5,1,2)}i34P('#ffffff',bx,by,1,1)}}
  if(I.cat){const[X,Y]=I.cat,w=Math.sin(ts/520);i34P('#d9822b',X,Y+4,2,1);i34P('#d9822b',X-1-Math.round(w),Y+3+Math.round(w*.6),2,1);i34P('#b8641c',X-2-Math.round(w*1.6),Y+2+Math.round(w),1,1);
    if(Math.sin(ts/1400)>0){cx.globalAlpha=.7;cx.fillStyle='#faf6ec';cx.font=`bold ${Math.round(4*SC)}px Pixel, monospace`;cx.fillText('z',(X+13-camX)*SC,(Y-2-((ts/90)%8)-camY)*SC);cx.globalAlpha=1}}
  if(I.belt){const[a,b,y]=I.belt;if(I.tier>1){for(let i=0;i<3;i++){const p=14+((ts/40)+i*16)%(b-a-39);i34P('#a8743f',a+p,y-6,9,7);i34P('#c9935a',a+p+1,y-5,7,5);i34P('#fffaf0',a+p+2,y-4,3,2)}
      i34P('#2a2d36',a+21,y-29,22,12);for(let i=0;i<3;i++){const w2=6+((Math.floor(ts/900)+i*3)%9)*1.4;i34P(['#9fe08a','#ffd35c','#5fc7d8'][i],a+23,y-27+i*4,w2,2)}i34P('#ff5a4a',a+40,y-28,1,1)}}
  if(I.rec){const on=Math.sin(ts/500)>0;if(on){i34P('#ff5a4a',I.rec[0]+1,I.rec[1]+1,10,6);i34P('#ffb0a0',I.rec[0]+2,I.rec[1]+2,3,1);i34Glow(I.rec[0]+6,I.rec[1]+4,10,'255,90,70',.25)}}}
function i34Over(ts){const m=MP();if(!m||m.outdoor||!m.i34)return;const I=m.i34,u=i34U();
  for(const[x,y,w,bad]of I.tubes||[]){const fl=bad&&hash(Math.floor(ts/70),3,7)<.07;if(fl){i34P('#8a9098',x,y+1,w,2);continue}i34P('#ffffff',x,y+1,w,2);cx.globalAlpha=u>=4?.16:.08;i34P('#e8f6ff',x-6,y+3,w+12,20);cx.globalAlpha=1}
  for(const[x,y,r]of I.fans||[])i34Fan(ts,x,y,r);
  if(I.wfan){const[X,Y]=I.wfan,a=ts/1000*9,pan=Math.sin(ts/2400)*.35;for(let k=0;k<3;k++){const an=a+k*2.0944;cx.globalAlpha=.5;for(let t=1;t<=4;t++)i34P('#7fb0d8',X+Math.cos(an)*t*(1-Math.abs(pan)*.6),Y+Math.sin(an)*t,1.5,1.5)}cx.globalAlpha=1;i34P('#55555f',X-1+pan*2,Y-1,2,2)}
  for(const[x,y]of I.steam||[])for(let k=0;k<3;k++){const ph=((ts/1500)+k/3+x*.01)%1;cx.globalAlpha=(1-ph)*.45;i34P('#ffffff',x+Math.sin(ph*6+k+x)*1.6,y-ph*9,1.5,1.5)}cx.globalAlpha=1;
  if(I.soft){const fl=!i34RM()&&(ts%5200)<110;for(const[x,y]of I.soft){i34Glow(x,y,fl?60:22,'255,250,232',fl?.5:.18)}if(fl){cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(0,0,cv.width,cv.height)}}
  if(u>=4)for(const[x,y,r,col]of I.lamps||[])i34Glow(x,y,r,col,.22)}
{const _u=typeof drawUnder==='function'?drawUnder:null;drawUnder=function(ts){if(_u)_u(ts);try{i34Under(ts)}catch(e){}}}
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{i34Over(ts)}catch(e){}}}

// rebuild every interior now that the wrappers are in place (interiors are not rebuilt by v34z.js)
try{ROOMUP=(typeof G!=='undefined'&&G&&G.up)||ROOMUP||{};MAPS.room=buildRoom();bake(MAPS.room)}catch(e){console.error(e)}
try{MAPS.market=buildMarket();bake(MAPS.market)}catch(e){console.error(e)}
try{MAPS.cafe=buildCafe();bake(MAPS.cafe)}catch(e){console.error(e)}
try{MAPS.store=buildStore();bake(MAPS.store)}catch(e){console.error(e)}
try{MAPS.studio=buildStudio();bake(MAPS.studio)}catch(e){console.error(e)}
