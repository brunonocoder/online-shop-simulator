// ===== v3.1: sleeping in bed, a real jump-rope game in the park, clearer hand-painted shop signs =====
// ---------- sleep: walk to the bed, lie down under the blanket, Zzz, fade to night ----------
let SLEEPA=null;
function sleepHead(){const fr=FR.me&&FR.me[0]&&FR.me[0][0];if(!fr)return null;const c=document.createElement('canvas');c.width=16;c.height=15;const x=c.getContext('2d');x.drawImage(fr,0,0,16,15,0,0,16,15);
  try{const d=x.getImageData(0,0,16,15),px=d.data,at=(i,j)=>(j*16+i)*4,lum=(i,j)=>{const k=at(i,j);return px[k+3]?px[k]*.3+px[k+1]*.59+px[k+2]*.11:-1};
   // find the eyes: dark pixels with lighter (skin) pixels left and right, in the face rows
   const eyes=[];for(let j=5;j<13;j++)for(let i=3;i<13;i++){const l=lum(i,j);if(l>=0&&l<70&&lum(i-1,j)>120&&lum(i+1,j)>120&&lum(i,j-1)>110)eyes.push([i,j])}
   for(const [i,j] of eyes){const s=at(i-1,j),k=at(i,j);px[k]=px[s];px[k+1]=px[s+1];px[k+2]=px[s+2]}x.putImageData(d,0,0);x.fillStyle='#2b1d16';for(const [i,j] of eyes)x.fillRect(i-1,j,2,1)}catch(e){}
  return c}
function sleepAnim(then){if(!S||CUR!=='room'||(function(){try{return localStorage.getItem('oss1-fastsleep')==='1'}catch(e){return false}})()){then();return}
  UI=true;closeSheet&&closeSheet();UI=true;SLEEPA={t0:performance.now(),head:sleepHead(),px:PL.x,py:PL.y};PL.sleeping=1;PL.walking=false;sfx('tick');
  const f=document.createElement('div');f.id='sleepfade';document.body.appendChild(f);
  setTimeout(()=>{f.style.opacity='1'},1900);setTimeout(()=>{PL.sleeping=0;SLEEPA=null;UI=false;f.remove();PL.x=3*TS;PL.y=4*TS+8;then()},2800)}
function drawSleep(ts){if(!SLEEPA||CUR!=='room')return;const R2=v=>Math.round(v*SC),t=(ts-SLEEPA.t0)/1000,P=(c,a,b,w,h)=>{cx.fillStyle=c;cx.fillRect(R2(a-camX),R2(b-camY),R2(w),R2(h))};
  const bx=17,by=29,breathe=Math.sin(t*2.2)>0?0:1; // head on the left pillow area, centred on the bed
  if(SLEEPA.head)cx.drawImage(SLEEPA.head,R2(bx+7-camX),R2(by+breathe*.5-camY),R2(16),R2(15));
  // blanket over the body, with the check pattern and a fold
  const top=by+12+breathe;P('#3f6fae',bx+1,top,30,62-top);for(let yy=top;yy<62;yy+=4)for(let xx=bx+1;xx<bx+31;xx+=4)if(((xx+yy)>>2)%2)P('#5b8fd0',xx,yy,2,2);P('#f4f4f4',bx+1,top,30,2);P('#2a4f8a',bx+1,top+2,30,1);
  P('#e0aa80',bx+20,top-1,4,2); // a hand on the blanket
  for(let k=0;k<3;k++){const ph=(t*.7+k*.33)%1;cx.globalAlpha=Math.max(0,1-ph);cx.fillStyle='#faf6ec';cx.font=`bold ${R2(5+k*1.5)}px Pixel, monospace`;cx.fillText('z',R2(bx+24+ph*10+k*2-camX),R2(by+2-ph*16-camY));cx.globalAlpha=1}}
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{drawSleep(ts)}catch(e){}}}
bed30=function(){const n=WPM(),last=WK()>=n,go=()=>sleepAnim(closeMonthR);say(null,[last?WKX().bedLast:WKX().bed(WK()+1)],[{t:T.sleepY,fn:go},...(napOK()?[{t:lx().nap,fn:nap}]:[]),{t:T.sleepN,fn:()=>{}}])};bed=bed30;
// ---------- jump rope in the park: two kids turn, one jumps in time; they trip and swap; you can join ----------
const ROPE={x:41*TS,y:19*TS+12};
const RPK=[['#e8443a','#2a1c14'],['#7fb069','#5a3a22'],['#ffd35c','#2a1c14'],['#4b7fd6','#1c1410']];
const ropeOn=()=>{const u=dayUsed();return CUR==='town'&&u>=2.5&&u<4.5&&!wkWx().rain};
function ropeDraw(P,R2,t){const {x,y}=ROPE,cyc=t%13,trip=cyc>11.2,sw=Math.floor(t/13)%3,om=Math.PI*2*(1.05+Math.min(.5,(cyc/11)*.35));
  const th=trip?Math.PI*.98:om*cyc,c=Math.cos(th),s=Math.sin(th),hand=y-13;
  const ki=[0,1,2].map(i=>RPK[(i+sw)%RPK.length]);
  // jumper height: in the air while the rope sweeps under the feet (cos≈1)
  const h=trip?0:Math.max(0,Math.pow(Math.max(0,c),3))*7,land=!trip&&c>.98?1:0;
  const rope=front=>{if((s>0)!==front)return;const cyY=hand+(trip?16:17*c)+s*2;cx.strokeStyle=front?'#ffffff':'#d8d2c8';cx.lineWidth=Math.max(1,SC*.6);cx.beginPath();cx.moveTo(R2(x-12-camX),R2(hand+s*-1-camY));cx.quadraticCurveTo(R2(x-camX),R2(cyY*2-hand-camY),R2(x+12-camX),R2(hand-s*-1-camY));cx.stroke()};
  // turners (arms circle with the rope)
  tinyPerson(P,x-16,y,ki[0][0],1,ki[0][1],1);tinyPerson(P,x+16,y,ki[1][0],1,ki[1][1],1);P(x-13+Math.round(s*1.5),hand-1+Math.round(c*1.5),2,2,'#e0aa80');P(x+11-Math.round(s*1.5),hand-1+Math.round(c*1.5),2,2,'#e0aa80');
  rope(false);
  if(trip){tinyPerson(P,x,y+2,ki[2][0],1,ki[2][1],1);if(Math.floor(t*4)%2)P(x+4,y-26,8,6,'#faf6ec'),P(x+6,y-24,1,2,'#d8342c'),P(x+9,y-24,1,2,'#d8342c')}
  else tinyPerson(P,x,y-Math.round(h)+land,ki[2][0],h>2?1:0,ki[2][1],1);
  rope(true);
  // jump counter above the jumper
  const n=Math.floor((trip?om*11.2:th)/(Math.PI*2));if(n>0){cx.fillStyle='#2b1d16';cx.font=`bold ${R2(6)}px Pixel, monospace`;cx.fillText(String(n),R2(x-2-camX),R2(y-30-camY))}}
ITEMS.push({id:'rope',map:'town',tiles:[[41,19]],r:34,cx:ROPE.x,cy:ROPE.y-6,get lab(){return LANG==='vi'?'Nhảy dây với tụi nhỏ':'Jump rope with the kids'},fn:()=>{if(!ropeOn()){toast(LANG==='vi'?'Tụi nhỏ chưa ra chơi (chiều nắng mới ra).':'The kids aren\'t out yet (sunny afternoons).');return}ropeGame()}});
Object.assign(LX.vi.src||(LX.vi.src={}),{rope:'nhảy dây'});Object.assign(LX.en.src||(LX.en.src={}),{rope:'jump rope'});
// mini-game: tap / Space / ↑ when the rope comes down to your feet
function ropeGame(){const vi=LANG==='vi';sfx('click');
  sheet(`<div class="dtext rg"><p><b>${vi?'Nhảy dây':'Jump rope'}</b></p><p class="small">${vi?'Bấm (hoặc phím cách) đúng lúc dây quét xuống chân. Nhảy được 10 cái: tỉnh người, +1 ô thời gian (tính chung giới hạn mỗi ngày).':'Tap (or Space) just as the rope sweeps down to your feet. Make 10 jumps to wake yourself up: +1 time slot (shares the daily limit).'}</p>
   <canvas id="rgc" width="200" height="140"></canvas><p id="rgs" class="news">${vi?'Bấm để bắt đầu':'Tap to start'}</p><div class="btns"><button class="go" id="rgj">${vi?'NHẢY':'JUMP'}</button><button id="rgx">${vi?'Thôi':'Stop'}</button></div></div>`,'dlg');
  const c=$('rgc'),x=c.getContext('2d'),P=(a,b,w,h,cl)=>{if(typeof a==='string'){const t=a;a=b;b=w;w=h;h=cl;cl=t}x.fillStyle=cl;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};x.imageSmoothingEnabled=false;
  let st='ready',th=Math.PI,om=Math.PI*2*.8,air=0,vy=0,yv=0,n=0,last=performance.now(),run=true,best=S.ropeBest||0,passed=false;
  const kid=(px,py,col,hair,up)=>{const k=1.5,Q=(a,b,w,h,c)=>P(px+a*k,py+b*k,w*k,h*k,c);Q(-3,-20,6,6,'#e0aa80');Q(-3,-21,6,2,hair);Q(-2,-18,1,1,'#2b1d16');Q(1,-18,1,1,'#2b1d16');Q(-4,-14,8,8,col);Q(-3,-6,2,6,'#3a4a6a');Q(1,-6,2,6,'#3a4a6a');if(up){Q(-6,-17,2,5,'#e0aa80');Q(4,-17,2,5,'#e0aa80')}else{Q(-6,-13,2,5,'#e0aa80');Q(4,-13,2,5,'#e0aa80')}};
  const jump=()=>{if(st==='ready'){st='play';$('rgs').textContent='0';return}if(st==='over'){st='ready';n=0;th=Math.PI;om=Math.PI*2*.8;$('rgs').textContent=vi?'Bấm để bắt đầu':'Tap to start';return}if(air<=0){vy=-95;air=1;sfx('tick')}};
  $('rgj').onclick=jump;const kd=e=>{if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();jump()}};addEventListener('keydown',kd);
  const end=()=>{run=false;removeEventListener('keydown',kd)};
  $('rgx').onclick=()=>{end();closeSheet()};
  const loop=now=>{if(!run||!document.getElementById('rgc')){end();return}const dt=Math.min(.05,(now-last)/1000);last=now;
    if(st==='play'){const before=Math.cos(th);th+=om*dt;const cth=Math.cos(th);
      if(air>0){yv+=vy*dt;vy+=330*dt;if(yv>=0){yv=0;vy=0;air=0}}
      // the rope reaches the feet when cos crosses its maximum
      const k=Math.floor(th/(Math.PI*2)),kPrev=Math.floor((th-om*dt)/(Math.PI*2));if(k!==kPrev){if(yv<-3){n++;$('rgs').textContent=String(n);om=Math.min(Math.PI*2*1.7,om+Math.PI*2*.04);sfx(n%5?'coin':'chime')}else{st='over';sfx('lose');S.ropeBest=Math.max(best,n);
        const won=n>=10;let msg=(vi?`Vấp dây! Được ${n} cái.`:`Tripped! ${n} jumps.`)+(S.ropeBest>best?(vi?' Kỷ lục mới!':' New best!'):'');if(won&&boost('rope'))msg+=vi?' Tỉnh cả người.':' Wide awake.';else if(won)msg+=vi?' (Hôm nay đã nạp năng lượng rồi.)':' (Already recharged today.)';
        $('rgs').textContent=msg+' '+(vi?'Bấm để chơi lại.':'Tap to play again.');best=S.ropeBest;save()}}}
    // draw
    P('#bfe3a0',0,0,200,140);P('#a8d08a',0,110,200,30);for(let i=0;i<20;i++)P('#93c278',(i*37)%200,112+(i*11)%26,2,1);
    const hand=100,cs=Math.cos(th),sn=Math.sin(th),ropeL=front=>{if((sn>0)!==front)return;x.strokeStyle=front?'#fff':'#ddd5c8';x.lineWidth=2;x.beginPath();x.moveTo(44,hand+(sn>0?-2:2));x.quadraticCurveTo(100,hand+2*(st==='over'?26:28*cs)+sn*4,156,hand+(sn>0?2:-2));x.stroke()};
    kid(36,126,'#e8443a','#2a1c14',cs<0);kid(164,126,'#7fb069','#5a3a22',cs<0);ropeL(false);
    const py=118+yv*.35;P(92,py-26,16,12,'#e0aa80');P(92,py-28,16,4,'#2b1d16');P(96,py-21,2,2,'#2b1d16');P(102,py-21,2,2,'#2b1d16');P(90,py-14,20,14,'#3f6fae');P(93,py,5,8,'#2a2522');P(102,py,5,8,'#2a2522');if(st==='over')P(98,py-17,4,2,'#d8342c');
    ropeL(true);x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(100,127,10-Math.min(6,-yv*.08),2,0,0,7);x.fill();
    requestAnimationFrame(loop)};requestAnimationFrame(loop)}
// ---------- shop signs: taller 5×7 hand-painted letters on light boards, with a little icon ----------
const BF7={A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',C:'01111100001000010000100001000001111',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',
 G:'01111100001000010011100011000101111',H:'10001100011000111111100011000110001',I:'111010010010010010111',K:'10001100101010011000101001001010001',L:'10000100001000010000100001000011111',
 M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',P:'11110100011000111110100001000010000',R:'11110100011000111110101001001010001',
 S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',V:'10001100011000110001100010101000100',X:'10001100010101000100010101000110001',
 Y:'10001100010101000100001000010000100',F:'11111100001000011110100001000010000',Q:'01110100011000110001101011001001101',W:'10001100011000110101101011101110001'};
function glyph7(ch){const g=BF7[ch];if(!g)return null;const w=g.length/7,rows=[];for(let i=0;i<g.length;i+=w)rows.push(g.slice(i,i+w));return rows}
// tone marks for the 7-row font (x relative to a 5-wide letter, y relative to the letter top)
const BM7={'\u0301':[[3,-3],[2,-2]],'\u0300':[[1,-3],[2,-2]],'\u0309':[[1,-3],[2,-3],[3,-3],[3,-2],[2,-2]],'\u0303':[[0,-2],[1,-3],[2,-2],[3,-3]],'\u0302':[[1,-2],[2,-3],[3,-2]],'\u0306':[[1,-3],[2,-2],[3,-3]],'\u0323':[[2,8]]};
function sign7W(s){let w=0;for(const ch of s){if(ch===' '){w+=4;continue}const d=ch.normalize('NFD'),b=d[0].toUpperCase(),g=glyph7(b==='Đ'?'D':b);w+=(g?g[0].length:3)+1+(d.includes('\u031b')?1:0)}return w-1}
function sign7(x,X,Y,s,col,sh){let cx0=X;for(const ch of s){if(ch===' '){cx0+=4;continue}const d=ch.normalize('NFD'),base=d[0].toUpperCase(),mk=d.slice(1),dd=ch==='Đ'||ch==='đ';const g=glyph7(dd?'D':base);if(!g){cx0+=4;continue}const w=g[0].length,horn=mk.includes('\u031b');
  for(let j=0;j<7;j++)for(let i=0;i<w;i++)if(g[j][i]==='1'){if(sh)R(x,sh,cx0+i+1,Y+j+1,1,1)}
  for(let j=0;j<7;j++)for(let i=0;i<w;i++)if(g[j][i]==='1')R(x,col,cx0+i,Y+j,1,1);
  if(dd)R(x,col,cx0-1,Y+3,3,1);if(horn){R(x,col,cx0+w,Y-2,1,2);R(x,col,cx0+w-1,Y-2,1,1)}
  const hat=mk.includes('\u0302')||mk.includes('\u0306');let dx=0;for(const m of mk){if(m==='\u031b')continue;const pts=BM7[m];if(!pts)continue;const tone=!(m==='\u0302'||m==='\u0306'||m==='\u0323');const ox=(w===3?-1:0)+(hat&&tone?3:0);for(const [a,b] of pts)R(x,col,cx0+a+ox,Y+b,1,1)}
  cx0+=w+1+(horn?1:0)}return cx0-X}
// little 7×7 icons painted on the boards
const SICON={cart:['1......','1111111','.1....1','.1...1.','.11111.','.......','..1.1..'],cup:['.1.1...','..1.1..','1111111','1....11','1....1.','.1111..','1111111'],box:['1111111','1..1..1','1111111','1.....1','1.....1','1.....1','1111111'],
 cam:['..111..','1111111','1..1..1','1.1.1.1','1..1..1','1111111','.......'],coco:['..1.1..','...1...','.11111.','1111111','1111111','.11111.','..111..'],bag:['..111..','.1...1.','1111111','1.....1','1.....1','1.....1','1111111']};
function sIcon(x,X,Y,k,col){const g=SICON[k];if(!g)return;g.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='1')R(x,col,X+i,Y+j,1,1)}))}
const SG2={'1,2':{t:'SHOP ONLINE',bg:'yel',fg:'red',sh:'redD',ic:'bag'},'10,2':{t:'CHỢ SỈ BÀ SÁU',bg:'cob',fg:'yel',sh:'ink',ic:'cart'},'22,2':{t:'CÀ PHÊ KHẢI',bg:'white',fg:'teal',sh:'tealD',ic:'cup'},
 '23,13':{t:'KHO HÀNG',bg:'yel',fg:'red',sh:'redD',ic:'box'},'33,2':{t:'STUDIO ẢNH',bg:'white',fg:'cob',sh:'ink',ic:'cam'},'6,2':{t:'HTX DỪA BIỂN',bg:'teal',fg:'white',sh:'tealD',ic:'coco'}};
{const _b=building;building=function(x,o){_b.apply(this,arguments);const key=o.x+','+o.y,s=SG2[key];if(!s)return;const X=o.x*TS,Y=o.y*TS,Wp=o.w*TS,sy=Y+56;
  // board: ink frame, light fill, a thin coloured inner line, bolts at the corners
  const top=sy-5,bot=sy+12,bg=SG[s.bg],fg=SG[s.fg];R(x,SG.ink,X+1,top,Wp-2,bot-top+1);R(x,bg,X+2,top+1,Wp-4,bot-top-1);R(x,'#ffffff44',X+2,top+1,Wp-4,1);R(x,fg,X+3,top+1,Wp-6,1);R(x,fg,X+3,bot-2,Wp-6,1);
  R(x,SG.concd,X+3,top+1,1,1);R(x,SG.concd,X+Wp-4,top+1,1,1);
  const tw=sign7W(s.t),room=Wp-8,useIc=tw+20<=room,useF7=tw<=room;
  if(useF7){const total=tw+(useIc?18:0),sx=X+Math.floor((Wp-total)/2);if(useIc){sIcon(x,sx,sy+1,s.ic,fg);sIcon(x,sx+total-7,sy+1,s.ic,fg)}sign7(x,sx+(useIc?9:0),sy+1,s.t,fg,SG[s.sh])}
  else{const t2=signW(s.t);signText(x,X+Math.max(3,Math.floor((Wp-t2)/2)),sy+3,s.t,fg,SG[s.sh])}}}
try{MAPS.town=buildTown(MAPS.town.tier||0);bake(MAPS.town)}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<style>#sleepfade{position:fixed;inset:0;background:#0b0a1a;opacity:0;transition:opacity .8s;z-index:55;pointer-events:none}.rg canvas{width:100%;max-width:400px;image-rendering:pixelated;border:3px solid #2b1d16;display:block;margin:6px auto}</style>`);
