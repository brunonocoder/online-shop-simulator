// ---------- v1.7 portraits: 64×64 busts with expressions (n neutral, h happy, s sad/worried, a surprised) ----------
function outlineC(x,w,h,k){const d=x.getImageData(0,0,w,h),a=d.data,o=new Uint8ClampedArray(a),at=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&a[(j*w+i)*4+3]>0?(j*w+i)*4:-1;k=k||.42;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=(j*w+i)*4;if(a[p+3])continue;let n=-1;for(const[u,v]of[[0,1],[0,-1],[1,0],[-1,0]]){const q=at(i+u,j+v);if(q>=0&&(n<0||a[q]+a[q+1]+a[q+2]<a[n]+a[n+1]+a[n+2]))n=q}
    if(n>=0){o[p]=a[n]*k;o[p+1]=a[n+1]*k;o[p+2]=a[n+2]*k*1.05;o[p+3]=255}}x.putImageData(new ImageData(o,w,h),0,0)}
function drawPortrait(L,ex){ex=ex||'n';const W=64,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d');
  const P=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w||1,h||1)},span=(y,a,b,col)=>{if(b>=a)P(col,a,y,b-a+1,1)};
  const ell=(cx,cy,rx,ry,col,ok)=>{for(let j=-ry;j<=ry;j++){const y=cy+j;if(ok&&!ok(y))continue;const hw=Math.floor(rx*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry)))+.45);if(hw<2&&ry>4)continue;span(y,cx-hw,cx+hw,col)}};
  const line=(x0,y0,x1,y1,col,gap)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){if(gap&&i%gap===gap-1)continue;P(col,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n))}};
  const sk=L.skin,skD=shade(sk,.87),skD2=shade(sk,.74),skL=shade(sk,1.1),hr=L.hair,hrD=shade(hr,.72),hrD2=shade(hr,.52),hrL=shade(hr,1.35),hrL2=shade(hr,1.75),tp=L.top,tpD=shade(tp,.76),tpD2=shade(tp,.6),tpL=shade(tp,1.2),
    I=L.iris||'#5a361e',E='#2a1a12',st=L.pst||L.style,fem=!!L.blush,old=!!L.old,M='#a8483e';
  const hwF=y=>y<13?0:y<16?8+(y-13)*1.4:y<=31?12:y<=40?Math.round(12-(y-31)*.56):Math.max(2,Math.round(7-(y-40)*1.1));
  // back hair
  if(st==='long'||st==='wavy'){for(let y=14;y<=58;y++){const hw=y<20?14:y<50?15:15-(y-50);const wv=st==='wavy'?Math.round(Math.sin(y/3)):0;span(y,32-hw+wv,32+hw+wv,y>40?hrD:hr)}span(58,20,44,hrD2)}
  if(st==='bob'){for(let y=14;y<=43;y++){const hw=y<40?15:15-(y-40)*2;span(y,32-hw,32+hw,hrD)}}
  if(st==='pony'){for(let y=12;y<=46;y++){const xo=Math.round(46+Math.sin(y/7)*2),hw=y<16?3:y<38?5:Math.max(1,5-(y-38));span(y,xo-hw,xo+hw,y%5?hrD:hr)}P(L.tie||'#e84a6a',43,13,5,3)}
  if(st==='bun'||st==='bunO'){ell(32,7,7,5,hr);ell(31,6,4,2,hrL);P(L.tie||hrD2,27,11,10,2)}
  // torso
  const o=L.outfit||'tee';
  for(let y=47;y<64;y++){const hw=y<52?15+Math.round((y-47)*1.8):24;span(y,32-hw,32+hw,tp);span(y,32+hw-5,32+hw,tpD);if(y>49&&y<60)span(y,32-hw+2,32-hw+3,tpL);if(y>53){P(tpD,32-hw+7,y);P(tpD2,32+hw-7,y)}}
  span(47,19,45,tpL);
  // neck
  for(let y=38;y<=49;y++)span(y,28,36,y<43?skD2:skD);P(skD2,35,43,2,6);
  // outfits
  if(o==='tee'||o==='vest'){const nc=o==='vest'?(L.under||'#f4efe4'):tp;for(let y=47;y<=50;y++)span(y,26+(y-47),38-(y-47),y<50?skD:shade(nc,.75));if(o==='vest'){for(let y=50;y<64;y++){span(y,8,24,L.vest||'#2f6f3a');span(y,40,56,L.vest||'#2f6f3a');span(y,25,39,nc)}span(56,8,24,'#ffe24a');span(56,40,56,'#ffe24a');span(57,8,24,'#d8c040');span(57,40,56,'#d8c040');P(shade(nc,.8),32,51,1,13)}}
  if(o==='shirt'||o==='blouse'){for(let y=47;y<=52;y++)span(y,28+Math.floor((y-47)/2),36-Math.floor((y-47)/2),skD);const cl=L.collar||'#f6f1e6';for(let i=0;i<6;i++){span(46+i,23+i,30,cl);span(46+i,34,41-i,cl)}span(52,28,36,shade(cl,.8));if(o==='shirt')for(const y of[54,58,62])P(shade(tp,.5),32,y,1,1);else for(let i=22;i<43;i+=3)P(cl,i,47)}
  if(o==='aoba'){for(let y=47;y<=50;y++)span(y,27+(y-47),37-(y-47),skD);span(50,29,35,tpD2);for(let k=0;k<5;k++)P(shade(tp,1.5),33+k,52+k*2,1,1);for(let i=0;i<7;i++){const a=hash(i,3,7)*40+12|0,b=53+(hash(i,9,5)*8|0),fl=shade(tp,1.4);P(fl,a,b);P(fl,a-1,b+1);P(fl,a+1,b+1);P(fl,a,b+2);P(shade(tp,1.8),a,b+1)}}
  if(o==='hoodie'){for(let y=43;y<=50;y++)span(y,22,42,y<47?tpD:tpD2);for(let y=47;y<=50;y++)span(y,27+(y-47),37-(y-47),skD);P('#f4efe4',28,50,1,7);P('#f4efe4',36,50,1,7);P('#f4efe4',27,57,2,2);P('#f4efe4',36,57,2,2)}
  if(o==='apron'){for(let y=47;y<=50;y++)span(y,26+(y-47),38-(y-47),skD);const ap=L.apron||'#8a5a34';P(ap,25,47,2,8);P(ap,37,47,2,8);for(let y=54;y<64;y++)span(y,22,42,ap);span(54,22,42,shade(ap,1.25));P(shade(ap,.7),29,58,6,4);span(58,29,34,shade(ap,1.3))}
  // ears + face
  for(let y=25;y<=34;y++){span(y,18,20,y>27&&y<32?skD:sk);span(y,44,46,skD)}P(skD2,19,28,1,3);P(skD2,45,28,1,3);
  for(let y=13;y<=44;y++){const hw=hwF(y);span(y,32-hw,32+hw,sk);if(hw>3){span(y,32+hw-1,32+hw,skD);if(y>34)span(y,32+hw-3,32+hw-2,skD)}}
  for(let y=41;y<=44;y++)span(y,32-hwF(y)+1,32+hwF(y),y>42?skD:sk);P(skL,22,32,4,2);P(skL,23,31,2,1);
  if(L.earring){P(L.earring,19,35,2,2);P(L.earring,45,35,2,2)}
  // eyes
  const eye=(cx,outer)=>{if(ex==='h'){P(E,cx-2,30);P(E,cx-1,29,3,1);P(E,cx+2,30);if(fem)P(E,cx+outer*3,29);return}
    const top=ex==='a'?26:27,bot=ex==='a'?32:31;span(top,cx-2,cx+2,E);if(fem){P(E,cx+outer*3,top-1);P(E,cx+outer*3,top)}
    for(let y=top+1;y<bot;y++){span(y,cx-2,cx+2,'#fbf6ee');span(y,cx-1,cx+1,I)}for(let y=top+2;y<bot;y++)P(shade(I,.45),cx,y);P('#ffffff',cx-1,top+1);P(skD,cx-1,bot,3,1);if(old){P(skD2,cx+outer*4,top+2);P(skD2,cx+outer*4,top+4)}};
  eye(26,-1);eye(38,1);
  // brows
  const bc=L.brow||hrD2;if(ex==='s'){span(24,23,26,bc);span(23,27,28,bc);span(23,36,37,bc);span(24,38,41,bc)}else if(ex==='a'){span(22,23,28,bc);span(22,36,41,bc)}else{span(24,23,28,bc);span(24,36,41,bc);if(!fem){span(25,23,25,bc);span(25,39,41,bc)}}
  // nose, cheeks, mouth
  P(skD2,32,32,1,3);P(skD,33,34,1,1);P(skL,31,31,1,2);
  if(fem||L.cheek){x.fillStyle='rgba(240,128,110,.55)';x.fillRect(21,34,4,2);x.fillRect(39,34,4,2)}
  if(old){P(skD2,26,37,1,2);P(skD2,38,37,1,2)}
  if(ex==='h'){span(37,29,35,'#6a2a22');span(38,30,34,'#6a2a22');span(37,30,34,'#fbf6ee');span(39,31,33,'#d4766a');P(skD,28,36);P(skD,36,36)}
  else if(ex==='s'){P(M,29,39);span(38,30,34,M);P(M,35,39)}
  else if(ex==='a'){span(37,31,33,'#6a2a22');span(38,30,34,'#6a2a22');span(39,31,33,'#6a2a22');P('#d4766a',32,39)}
  else{span(38,30,34,M);P(shade(M,.8),29,37);P(shade(M,.8),35,37);span(39,31,33,skD)}
  if(L.beard){for(let y=39;y<=44;y++)span(y,32-hwF(y)+1,32+hwF(y)-1,'rgba(60,40,30,.35)')}
  // front hair: cap with tufts, strands, uneven fringe
  const back=st==='bun'||st==='bunO'||st==='pony',lim=back?17:19;
  if(st!=='cap'){ell(32,19,15,13,hr,y=>y<=lim);for(const[tx,ty,r]of[[19,17,3],[45,17,3],[23,10,4],[41,10,4]])ell(tx,ty,r,r,hr,y=>y<=lim+1);
    for(const k of[-2,0,2])line(32+k*2,10,32+k*5,lim-1,hrD);line(21,13,19,lim,hrD);line(43,13,45,lim,hrD);
    for(const[a0,a1,yy]of[[24,28,11],[29,31,10],[35,38,11]]){span(yy,a0,a1,hrL);span(yy+1,a0+1,a1-1,hrL)}P(hrL2,26,11);P(hrL2,30,10);}
  const fringe=(f,col)=>{for(let xx=19;xx<=45;xx++){const e=Math.round(f(xx));if(e<=lim)continue;span(e,xx,xx,shade(col||hr,.8));for(let y=lim;y<e;y++)P(col||hr,xx,y)}};
  const sides=(to,w)=>{for(let y=lim;y<=to;y++){const ww=y>to-3?w-1:w;span(y,20-ww,20,y>to-4?hrD:hr);span(y,44,44+ww,y>to-4?hrD:hr)}};
  if(st==='short'||st==='spiky'){sides(31,3);fringe(xx=>21+((xx%5)<2?2:0)-(xx>40?1:0));for(const xx of[24,29,34,39])line(xx,lim,xx+1,22,hrD)}
  if(st==='swept'){sides(31,3);fringe(xx=>19.5+(xx-19)*.22+((xx%6)<2?1.5:0));for(const xx of[23,28,33,38])line(xx,lim,xx+3,20+(xx-19)*.22|0,hrD)}
  if(st==='spiky')for(const[tx,h]of[[21,4],[26,7],[32,8],[38,7],[43,4]])for(let k=0;k<h;k++){const w=Math.max(0,Math.floor((h-k)/2.5));span(8-k,tx-w,tx+w,k>h-3?hrL:hr)}
  if(st==='side'){sides(30,3);fringe(xx=>xx<27?19:19+(xx-27)*.3+((xx%5)<1?1:0));line(26,8,26,19,hrD2);line(27,lim,36,22,hrD);span(18,28,40,hrL)}
  if(st==='long'||st==='wavy'||st==='bob'){fringe(xx=>23+((xx%4)===0?1:0)-(Math.abs(xx-32)<1?2:0));line(32,7,32,21,hrD2);
    for(let y=lim;y<=(st==='bob'?40:55);y++){const wv=st==='wavy'?Math.round(Math.sin(y/3)):0;span(y,16+wv,20+wv,y>30?hrD:hr);span(y,44+wv,48+wv,y>30?hrD:hr);if(y%9===4){P(hrL,18+wv,y,1,3);P(hrL,46+wv,y,1,3)}}if(st!=='bob')span(55,17,47,hrD2)}
  if(st==='pony'){fringe(xx=>xx<30?18+(30-xx)*.35:17);sides(27,2);line(30,7,30,17,hrD2);line(41,15,43,22,hr)}
  if(st==='bun'||st==='bunO'){sides(27,3);line(32,7,32,17,hrD2);line(23,lim,21,22,hr);line(41,lim,43,22,hr);if(L.gray)for(let i=0;i<7;i++)line(22+i*3,9+(i%3),24+i*3,16,hrL2,2)}
  if(L.band){span(15,18,46,L.band);span(16,18,46,L.band);span(17,18,46,shade(L.band,.75));P(L.band,46,14,3,4);P(shade(L.band,.75),47,18,2,4)}
  if(st==='cap'){sides(30,3);ell(32,17,15,10,L.cap,y=>y<=19);ell(28,11,6,3,shade(L.cap,1.25),y=>y<=19);for(let y=19;y<=21;y++)span(y,10+(y-19),46,shade(L.cap,.72));span(19,10,46,shade(L.cap,.85));P('#fbf6ee',30,12,4,3);P(L.cap,31,13,2,1);fringe(xx=>xx>36?23:20,hr)}
  if(L.clip)P(L.clip,39,15,5,2);
  if(L.glasses){const gf=L.gframe||'#2b1d14';for(const ex0 of[26,38]){span(25,ex0-4,ex0+4,gf);span(33,ex0-4,ex0+4,gf);P(gf,ex0-4,25,1,9);P(gf,ex0+4,25,1,9);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(ex0-3,26,7,7);P('rgba(255,255,255,.5)',ex0-3,26,2,1)}span(28,31,33,gf);P(gf,19,28,3,1);P(gf,43,28,3,1)}
  outlineC(x,W,W);return c}
// expression from a dialogue line (very rough keyword match)
function exprOf(t){t=(t||'').toLowerCase().replace(/busy, sorry/g,'busy');if(/😢|😟|tiếc|buồn|lo quá|xin lỗi|đáng tiếc|khổ quá|\bsorry\b|worried|\bsad\b|afraid|unfortunately|hard time|bad news/.test(t))return's';
  if(/😮|trời ơi|trời!|thật hả\?|thiệt hả\?|thật sao|sao\?!|hả!|what\?!|really\?|\bwow\b|whoa|no way/.test(t))return'a';
  if(/😊|😄|🎉|tuyệt|chúc mừng|giỏi|vui|cảm ơn|great|congrat|awesome|well done|thank|\bnice\b|haha|\blove\b/.test(t))return'h';return'n'}
