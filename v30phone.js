// ===== v3.0 phone life: buyer avatars, short-video feed, photo gallery, and the monthly newspaper "Báo Chợ Phiên" =====
Object.assign(LX.vi.apps,{vid:'Video ngắn',gal:'Ảnh shop'});Object.assign(LX.en.apps,{vid:'Videos',gal:'Photos'});
Object.assign(PXI,{clap:['kkkkkkkkkk','kwkkwkkwkk','kkkkkkkkkk','kwwwwwwwwk','kwwwwwwwwk','kwwkwwwwwk','kwwkkwwwwk','kwwkkkwwwk','kwwwwwwwwk','kkkkkkkkkk'],
 frame:['kkkkkkkkkk','knnnnnnnnk','knllllllnk','knllyllnlk','knlllllllk','knlgglllnk','kngggglgnk','kngggggggk','knnnnnnnnk','kkkkkkkkkk']});
Object.assign(EMAP,{'🎬':'clap','🖼':'frame'});
// ---------- avatars: a tiny pixel face from the buyer's name ----------
const AVU={};
function avUrl(name){name=String(name||'?');if(AVU[name])return AVU[name];const h=k=>hsh('av'+name,k),c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d'),P=(cl,a,b,w,hh)=>{x.fillStyle=cl;x.fillRect(a,b,w||1,hh||1)};
  const bg=['#f6ce4a','#9fd3e8','#ee7fac','#8fd18a','#f0a35a','#c8b6f0'][Math.floor(h(1)*6)],skin=['#f2c9a0','#e0aa80','#c98c62','#a8704a'][Math.floor(h(2)*4)],hair=['#1c1410','#3a2418','#6a4224','#c9a46a','#d84a8a'][Math.floor(h(3)*5)],long=h(4)<.5;
  P(bg,0,0,12,12);P(hair,3,1,6,3);if(long){P(hair,2,3,2,6);P(hair,8,3,2,6)}P(skin,3,3,6,6);P(hair,3,3,6,1);P('#2b1d16',4,5);P('#2b1d16',7,5);if(h(5)<.5)P('#d8342c',5,7,2,1);else P('#8a5a3a',5,7,2,1);P(['#2f6fb5','#d8342c','#3f8f8a','#f4f4f4'][Math.floor(h(6)*4)],2,10,8,2);
  return AVU[name]=c.toDataURL()}
// ---------- short-video feed ----------
let VIDA=0,VIDI=0;
function vidFeed(){const vi=LANG==='vi',p0=G.prods[0],L=lastSold(),mine=!!(S.d.video||D.focus.media),pn0=pn(p0.key).split(' (')[0],k=Math.round,sh=S.name||'Shop';
  const out=[];if(mine)out.push({who:sh,me:1,cap:vi?`Mở hộp ${pn0} siêu xinh 😍 #review`:`Unboxing ${pn0} 😍 #review`,v:k(400+L*22),l:k(30+L*1.6),k:'unbox',c:'#ee7fac'});
  out.push({who:'VyVy Store',cap:vi?'Sale cuối tháng, chốt đơn liền tay!':'End-of-month sale, order now!',v:k(2000+L*30),l:k(120+L*2),k:'sale',c:'#d8342c'});
  out.push({who:vi?'Bé Na review':'Na reviews',cap:vi?'Thử 3 món dưới 100k, món nào đáng tiền?':'3 things under 100k: which is worth it?',v:k(900+hsh('v1',G.month)*5000),l:k(60+hsh('v2',G.month)*400),k:'review',c:'#3f8f8a'});
  if(S.flags.linh)out.push({who:'Linh (KOL)',cap:vi?'Live tối nay 20h, săn deal cùng Linh nha!':'Live tonight at 8pm, hunt deals with me!',v:k(8000+L*40),l:k(700+L*3),k:'live',c:'#8a46c2'});
  out.push({who:vi?'Hội Seller':'Seller forum',cap:vi?'Mẹo: quay video đóng gói có mã đơn để khỏi bị bom hàng':'Tip: film your packing with the order ID on screen',v:k(1500+hsh('v3',G.month)*3000),l:k(90+hsh('v4',G.month)*200),k:'tip',c:'#2f6fb5'});
  if(wkWx().storm||wkFlood())out.push({who:vi?'Tin nhanh':'News',cap:vi?'Bão vào miền Trung, hàng đi tỉnh chậm 3–7 ngày':'Storm hits the centre, parcels delayed 3–7 days',v:k(30000+hsh('v5',G.month)*20000),l:k(1200),k:'news',c:'#5d6b80'});
  return out}
function vidApp(){const R=lx(),f=vidFeed();VIDI=Math.min(VIDI,f.length-1);const v=f[VIDI],vi=LANG==='vi';
  phWrap(R.apps.vid,`<div class="vidbox"><canvas id="vidc" width="180" height="300"></canvas><div class="vidov"><b>@${v.who}</b><p>${v.cap}</p><span>▶ ${fmtN(v.v)} · ♥ ${fmtN(v.l)}</span></div>
   <div class="vidnav"><button class="mini" id="vprev">▲</button><small>${VIDI+1}/${f.length}</small><button class="mini" id="vnext">▼</button></div></div>${v.me?`<p class="small">${vi?'Video của shop bạn. Càng nhiều người xem, đơn tự nhiên càng tăng.':'Your shop\'s video. More views, more organic orders.'}</p>`:!f.some(x=>x.me)?`<p class="small">${vi?'Shop bạn chưa có video tháng này. Quay video ở bàn làm việc nha.':'No video from your shop this month. Film one at your desk.'}</p>`:''}`,'vid');
  $('vprev').onclick=()=>{VIDI=Math.max(0,VIDI-1);sfx('tick');vidApp()};$('vnext').onclick=()=>{VIDI=(VIDI+1)%f.length;sfx('tick');vidApp()};
  const c=$('vidc'),x=c.getContext('2d'),P=(cl,a,b,w,h)=>{x.fillStyle=cl;x.fillRect(a,b,w,h)},ic=new Image();ic.src=prodIcon(G.prods[0].key);const t0=performance.now(),run=++VIDA;
  const loop=ts=>{if(run!==VIDA||!document.getElementById('vidc'))return;const t=(ts-t0)/1000;x.imageSmoothingEnabled=false;P(v.c,0,0,180,300);for(let i=0;i<14;i++)P('rgba(255,255,255,.08)',(i*31+t*20)%200-20,(i*47)%300,10,10);
    // a person holding up the product, bobbing to the music
    const b=Math.round(Math.sin(t*6)*3),cx0=90;P('#2b1d16',cx0-18,120+b,36,10);P('#e0aa80',cx0-14,128+b,28,26);P('#2b1d16',cx0-8,138+b,4,4);P('#2b1d16',cx0+5,138+b,4,4);P('#d8342c',cx0-4,148+b,8,2);
    P(v.k==='live'?'#8a46c2':'#f4f4f4',cx0-24,156+b,48,60);P('#e0aa80',cx0+22,150+b-Math.round(Math.abs(Math.sin(t*3))*14),10,10);
    if(ic.complete)x.drawImage(ic,cx0+18,118+b-Math.round(Math.abs(Math.sin(t*3))*14),40,40);
    for(let i=0;i<4;i++){const ph=(t*.6+i*.25)%1;x.globalAlpha=1-ph;P('#ff5a7a',150+Math.sin(ph*6+i)*8,250-ph*150,8,7);x.globalAlpha=1}
    if(v.k==='live'){P('#d8342c',8,8,38,14);x.fillStyle='#fff';x.font='bold 10px Pixel, monospace';x.fillText('LIVE',14,19)}
    const prog=(t%8)/8;P('rgba(255,255,255,.35)',0,296,180,4);P('#fff',0,296,180*prog,4);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
// ---------- photo gallery: every product shoot you've done ----------
function galApp(){const R=lx(),vi=LANG==='vi',bgs=['#f2e6d0','#cfe8f0','#f8d6e0','#e3f0d0','#efe2c6'],props=['☀','🪴','🧺','✨'];
  const shots=[];G.prods.forEach((p,i)=>{const n=Math.max(0,Math.min(3,Math.round((p.photo||0)*3)))||((S.d.photo&&i===0)?1:0);for(let k=0;k<Math.max(1,n);k++)shots.push({p,k,real:k<n})});
  phWrap(R.apps.gal,`<p class="small">${vi?'Ảnh sản phẩm bạn đã chụp. Ảnh đẹp giúp khách bấm vào nhiều hơn.':'Product photos you have shot. Good photos get more clicks.'}</p><div class="galg">${shots.map((s,i)=>`<div class="galc ${s.real?'':'ph0'}" style="background:${bgs[(i+s.k)%bgs.length]}"><img src="${prodIcon(s.p.key)}" alt=""><small>${s.real?pn(s.p.key).split(' (')[0]:(vi?'Chưa chụp':'Not shot yet')}</small></div>`).join('')}</div>`,'gal')}
{const _p=phone;phone=function(a){if(S&&G){if(a==='vid'){PHCTX=1;return vidApp()}if(a==='gal'){PHCTX=1;return galApp()}if(a==='paper')return paperShow(true)}return _p.apply(this,arguments)}}
// ---------- Báo Chợ Phiên: the morning paper after each month closes ----------
const BPT={vi:{mast:'BÁO CHỢ PHIÊN',sub:'Tin tức · Giá cả · Chuyện xóm chợ',no:n=>`Số ${n}`,price:'Giá: 3.000đ',more:'Đọc tiếp ▸',save:'Nhấn giữ ảnh để lưu hoặc chia sẻ',col:{mk:'TIN SÀN',wx:'THỜI TIẾT',hood:'CHUYỆN XÓM',ask:'HỎI ĐÁP NGƯỜI BÁN',price:'GIÁ CHỢ SỈ',ads:'RAO VẶT'}},
 en:{mast:'THE MARKET DAY TIMES',sub:'News · Prices · Neighbourhood life',no:n=>`Issue ${n}`,price:'Price: ₫3,000',more:'Read on ▸',save:'Long-press the image to save or share it',col:{mk:'PLATFORM NEWS',wx:'WEATHER',hood:'NEIGHBOURHOOD',ask:'SELLER Q&A',price:'WHOLESALE PRICES',ads:'CLASSIFIEDS'}}};
function paperData(){const vi=LANG==='vi',h=G.hist[G.hist.length-1]||{sold:0,profit:0},shop=S.name||(vi?'Shop của bạn':'Your shop'),pf=(S.perfH||{})[G.month-1]||{},rank=pf.rank||0,nc=cal(),camp=CAMP[nc],r=x=>x[Math.floor(hsh('pp'+G.month,x.length)*x.length)%x.length];
  const good=h.profit>0,big=h.sold>=lastSold()*1.15;
  const lead=vi?(good&&big?[`${shop} chốt ${fmtN(h.sold)} đơn, lãi ${money(h.profit)}`,`Một shop nhỏ trong hẻm đang lên hạng #${rank||'?'} ngành hàng.`]:good?[`${shop} có lãi tháng thứ ${G.hist.filter(x=>x.profit>0).length}`,`${fmtN(h.sold)} đơn, lãi ${money(h.profit)}. Chủ shop nói: "Từ từ mà chắc."`]:[`${shop} lỗ ${money(Math.abs(h.profit))}: chuyện chưa kể sau những đơn hàng`,`${fmtN(h.sold)} đơn mà vẫn lỗ. Người trong nghề nói: xem lại phí, quảng cáo và hàng hoàn.`])
   :(good&&big?[`${shop} ships ${fmtN(h.sold)} orders, makes ${money(h.profit)}`,`A small alley shop climbs to #${rank||'?'} in its category.`]:good?[`${shop} in profit for month ${G.hist.filter(x=>x.profit>0).length}`,`${fmtN(h.sold)} orders, ${money(h.profit)} profit. The owner says: "Slow and steady."`]:[`${shop} loses ${money(Math.abs(h.profit))}: the story behind the orders`,`${fmtN(h.sold)} orders and still a loss. Insiders say: check fees, ads and returns.`]);
  const mk=vi?[camp?`Sàn chuẩn bị sale ${nc}.${nc}: shop nhỏ nên đăng ký flash sale sớm, giá phải thấp hơn giá thấp nhất 4 tuần qua.`:'Tháng này không có ngày sale lớn: thời điểm tốt để sửa ảnh, viết lại mô tả.',r(['Phí xử lý đơn ₫3.000/đơn vẫn áp dụng, người bán nhỏ than lãi mỏng.','Sàn siết bình luận "huỷ đơn giùm shop": bot quét từ khoá, phạt 2 điểm.','Shop huỷ đơn trên 2–3% bị giảm lượt xem trước cả khi có điểm phạt, nhiều người bán phản ánh.'])]
   :[camp?`The platform is gearing up for the ${nc}.${nc} sale: small shops should register flash sales early, below the lowest price of the last 4 weeks.`:'No big sale this month: a good time to fix photos and rewrite listings.',r(['The ₫3,000 per-order fee still applies; small sellers say margins are thin.','The platform cracks down on "please cancel for us" chats: keyword bots, 2 points each.','Sellers report traffic drops when cancellations pass 2–3%, even before any points.'])];
  const rainy=[5,6,7,8,9,10,11].includes(nc),stormy=[9,10,11].includes(nc);
  const wx=vi?(stormy?'Mùa bão miền Trung: chuẩn bị bọc chống nước, nhắn khách tỉnh trước. Hẻm trũng có thể ngập.':rainy?'Mùa mưa: chiều nào cũng mưa rào, shipper hay tới trễ. Đóng gói sớm trước 3 giờ chiều.':'Trời khô ráo, nắng đẹp. Đồ chống nắng, nón, nước uống bán chạy.')
   :(stormy?'Storm season up central: waterproof your parcels and warn provincial buyers. Low alleys may flood.':rainy?'Rainy season: daily afternoon showers, couriers run late. Pack before 3 pm.':'Dry and sunny. Sun care, hats and drinks sell well.');
  const hoodA=vi?['Quán cà phê anh Khải ra món cà phê muối, khách xếp hàng tới đầu hẻm.','Xe bánh mì đầu chợ tăng giá 2.000đ, bà con vẫn ủng hộ.','Bọn nhỏ trong xóm thả diều trên bãi biển chiều chủ nhật.','Bà Tám nói cây bàng trước quán rụng lá nhiều nhất từ năm ngoái tới giờ.','Ông Bảy đọc báo xong là kể cho cả xóm nghe, khỏi ai cần mua.','Chú chó Đốm lại theo một shipper đi hết ba con hẻm.']
   :['Khải\'s café launches salted coffee; the queue reaches the end of the alley.','The bánh mì cart puts its price up by ₫2,000; nobody seems to mind.','Kids fly kites on the beach on Sunday afternoon.','Bà Tám says the tree outside the café has never dropped so many leaves.','Ông Bảy reads the paper and retells it to the whole lane, so nobody else buys one.','Đốm the dog followed a courier through three alleys again.'];
  const hood=[r(hoodA),hoodA[(Math.floor(hsh('h2',G.month)*hoodA.length)+2)%hoodA.length]];
  if(S.pmLog){const last=S.pmLog.filter(x=>x.m===G.month-1).slice(-1)[0];if(last){const m={T7:vi?'Một chủ shop trẻ cho shipper mượn xe ngày siêu sale.':'A young shop owner lent a courier their motorbike on sale day.',F5:vi?'Đám cưới anh Duy được bạn bè góp tay lo tiền cọc.':'Friends helped Duy with his wedding deposit.',S8:vi?'Sạp bà Sáu bắt đầu nhận đơn sỉ qua điện thoại nhờ cậu cháu nội.':'Mrs Sáu\'s stall now takes wholesale orders by phone, thanks to her grandson.',K1:vi?'KOL Linh mất giọng, chủ shop tự lên sóng thế.':'KOL Linh lost her voice; a shop owner went live instead.'}[last.id];if(m)hood.unshift(m)}}
  const ask=vi?r([['Hỏi: Đăng ký flash sale giảm 40% mà vẫn bị từ chối?','Đáp: Kiểm tra giá thấp nhất 4 tuần qua. Đợt xả hàng trước của bạn có thể đã kéo giá sàn xuống.'],['Hỏi: Shipper bấm "shop chưa chuẩn bị hàng" thì sao?','Đáp: Chụp ảnh hàng chờ có giờ, giữ nhật ký cuộc gọi, khiếu nại trong tuần đầu.'],['Hỏi: Bật chế độ tạm nghỉ khi ngập có nên không?','Đáp: Nghỉ thì khỏi bị phạt nhưng tụt hạng 1–2 tuần. Có thể chuyển hàng đặt trước.']])
   :r([['Q: My 40%-off flash sale got rejected?','A: Check the lowest price of the last 4 weeks. Your own clearance sale may have set a new floor.'],['Q: The courier tapped "shop not ready". Now what?','A: Keep timestamped photos and the call log, and appeal in the first week.'],['Q: Should I turn on vacation mode in a flood?','A: You avoid points but lose ranking for 1–2 weeks. Pre-order is the other option.']]);
  const pr=G.prods.slice(0,3).map(p=>[pn(p.key).split(' (')[0],money(Math.round(p.cost*(1+(hsh('pc'+p.key,G.month)-.5)*.06)/1000)*1000)]);
  const ads=vi?['CẦN GẤP: người gói hàng ca tối, biết dán băng keo thẳng. Gặp chị Út.','BÁN: kệ sắt 5 tầng, còn mới 90%. Liên hệ Duy.','NHẬN: chụp ảnh sản phẩm nền trắng, giá sinh viên. Studio Ảnh đầu chợ.','MẤT: một cuộn băng keo trong, ai thấy trả giùm Minh.']:['WANTED: evening packer who tapes straight. Ask Út.','FOR SALE: 5-shelf steel rack, like new. Call Duy.','SERVICE: white-background product photos, student prices. The studio by the market.','LOST: one roll of clear tape. Please return it to Minh.'];
  return{lead,mk,wx,hood:hood.slice(0,2),ask,pr,ads:[r(ads),ads[(Math.floor(hsh('a2',G.month)*ads.length)+1)%ads.length]],issue:G.month-1+(S.y2?12:0)}}
function paperCanvas(){const t=BPT[LANG]||BPT.vi,d=paperData(),W=360,H=640,c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.scale(2,2);
  const INK='#2b1d16',RED='#d8342c',TEAL='#3f8f8a',F=(s,b)=>`${b?'bold ':''}${s}px Pixel, monospace`;
  x.fillStyle='#f4eedf';x.fillRect(0,0,W,H);for(let i=0;i<900;i++){x.fillStyle='rgba(43,29,22,.05)';x.fillRect((i*73)%W,(i*131)%H,1,1)}
  const wrap=(s,X,Y,w,lh,font,col,max)=>{x.font=font;x.fillStyle=col;const ws=String(s).split(' ');let line='',y=Y,n=0;for(const wd of ws){const tt=line?line+' '+wd:wd;if(x.measureText(tt).width>w&&line){x.fillText(line,X,y);y+=lh;line=wd;if(++n>=(max||99)-1){}}else line=tt}if(line){x.fillText(line,X,y);y+=lh}return y};
  // masthead with misregistered red/teal print
  x.textAlign='center';x.font=F(30,1);x.fillStyle=TEAL;x.fillText(t.mast,W/2+2,44);x.fillStyle=RED;x.fillText(t.mast,W/2,42);x.font=F(10);x.fillStyle=INK;x.fillText(t.sub,W/2,58);
  x.fillRect(14,64,W-28,2);x.textAlign='left';x.font=F(10);x.fillText(t.no(d.issue)+' · '+(T.month0||T.month)(cal(),yr()),14,78);x.textAlign='right';x.fillText(t.price,W-14,78);x.textAlign='left';x.fillRect(14,84,W-28,1);
  // halftone block behind the lead
  for(let yy=92;yy<180;yy+=4)for(let xx=14;xx<W-14;xx+=4){const r=.4+.9*((xx+yy)%40)/40;x.fillStyle='rgba(216,52,44,.18)';x.beginPath();x.arc(xx,yy,r,0,7);x.fill()}
  let y=wrap(d.lead[0].toUpperCase(),20,112,W-40,20,F(17,1),INK,3);y=wrap(d.lead[1],20,y+2,W-40,14,F(11),INK);
  y=Math.max(y,186);const col=(title,X,Y,w,color)=>{x.fillStyle=color;x.fillRect(X,Y-10,w,13);x.fillStyle='#fff';x.font=F(9,1);x.fillText(title,X+4,Y);return Y+16};
  const L=14,R0=W/2+4,cw=W/2-18;let yl=col(t.col.mk,L,y+10,cw,INK);for(const s of d.mk)yl=wrap('■ '+s,L,yl,cw,12,F(9.5),INK)+4;
  yl=col(t.col.wx,L,yl+8,cw,TEAL);yl=wrap(d.wx,L,yl,cw,12,F(9.5),INK)+4;
  let yr2=col(t.col.hood,R0,y+10,cw,RED);for(const s of d.hood)yr2=wrap('■ '+s,R0,yr2,cw,12,F(9.5),INK)+4;
  yr2=col(t.col.price,R0,yr2+8,cw,INK);for(const [n,p] of d.pr){x.font=F(9.5);x.fillStyle=INK;x.fillText(n.slice(0,18),R0,yr2);x.textAlign='right';x.fillText(p,R0+cw,yr2);x.textAlign='left';yr2+=13}
  let yy=Math.max(yl,yr2)+10;x.fillStyle=INK;x.fillRect(14,yy-8,W-28,1);yy=col(t.col.ask,L,yy+6,W-28,TEAL);yy=wrap(d.ask[0],L,yy,W-28,12,F(10,1),INK);yy=wrap(d.ask[1],L,yy,W-28,12,F(9.5),INK)+6;
  yy=col(t.col.ads,L,yy+4,W-28,RED);x.setLineDash([3,2]);for(const a of d.ads){x.strokeStyle=INK;const y0=yy-9;const y1=wrap(a,L+4,yy+2,W-36,12,F(9.5),INK);x.strokeRect(L,y0,W-28,y1-y0-2);yy=y1+12}x.setLineDash([]);
  // a printed photo of the street to fill the page
  const ph=H-30-yy;if(ph>70){const X=L,Y=yy,PW=W-28,PH=Math.min(150,ph-16),P=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
   P('#e8dcc4',X,Y,PW,PH);const cols=['#9fd0c0','#f2c94c','#f4a6b8','#9cc3e4'];for(let i=0;i<4;i++){const hx=X+6+i*(PW-12)/4,hw=(PW-12)/4-4;P(cols[(i+G.month)%4],hx,Y+10,hw,PH-28);P(INK,hx,Y+10,hw,2);P('#5a8a5a',hx+3,Y+18,hw-6,8);for(let k=0;k<3;k++)P('#3f6a4a',hx+5+k*(hw-10)/3,Y+19,2,6);
     P(i%2?RED:TEAL,hx-2,Y+PH*.48,hw+4,6);for(let k=0;k<hw;k+=6)P('#fff',hx+k,Y+PH*.48,3,6);P('#6f655a',hx+4,Y+PH*.48+8,hw-8,PH*.52-26);for(let k=0;k<6;k++)P('#5a5248',hx+4,Y+PH*.48+10+k*4,hw-8,1)}
   P('#8c8478',X,Y+PH-18,PW,18);const bx=X+PW*.62;P(RED,bx,Y+PH-26,26,7);P(INK,bx+2,Y+PH-19,6,6);P(INK,bx+18,Y+PH-19,6,6);for(let k=0;k<3;k++)P('#be905a',bx+2,Y+PH-36-k*8,14,8);P('#e0aa80',bx-6,Y+PH-44,7,7);P(TEAL,bx-8,Y+PH-37,10,12);
   if([5,6,7,8,9,10,11].includes(cal()))for(let k=0;k<70;k++){x.fillStyle='rgba(60,90,110,.35)';x.fillRect(X+((k*37)%PW),Y+((k*53)%PH),1,5)}
   for(let yy2=Y;yy2<Y+PH;yy2+=3)for(let xx=X;xx<X+PW;xx+=3){if((xx+yy2)%6===0){x.fillStyle='rgba(43,29,22,.10)';x.fillRect(xx,yy2,1,1)}}
   x.strokeStyle=INK;x.lineWidth=1.5;x.strokeRect(X,Y,PW,PH);x.font=F(8);x.fillStyle=INK;x.fillText(LANG==='vi'?'Ảnh: Hẻm chợ một chiều trong tuần. (Báo Chợ Phiên)':'Photo: the market alley one afternoon this week.',X,Y+PH+11)}
  x.font=F(8);x.fillStyle='rgba(43,29,22,.6)';x.textAlign='center';x.fillText('Online Shop Simulator · tienphat-nguyen-work.vercel.app',W/2,H-10);
  // slight misregistration: a faint teal ghost of the whole page
  return c}
function paperShow(fromPhone,then){let url='';try{url=paperCanvas().toDataURL('image/png')}catch(e){console.error(e);return then&&then()}const t=BPT[LANG]||BPT.vi;S.paperM=G.month;save();
  sheet(`<div class="dtext paper"><img src="${url}" alt="${t.mast}" class="papimg"><p class="small">${t.save}</p><div class="btns">${navigator.share?`<button id="papsh">📤</button>`:''}<button class="go" id="nx">${fromPhone?lx().back||'OK':t.more}</button></div></div>`,'dlg');
  $('nx').onclick=()=>{sfx('click');closeSheet();if(then)then();else if(fromPhone)phone()};
  const s=$('papsh');if(s)s.onclick=async()=>{try{const b=await (await fetch(url)).blob();const f=new File([b],'bao-cho-phien.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:t.mast});else await navigator.share({title:t.mast,text:paperData().lead[0]})}catch(e){}}}
// show the paper on the first morning of each new month (from month 2)
{const _sm=showMorning;showMorning=function(){if(S&&G&&G.hist.length&&S.paperM!==G.month&&!S.paperSkip){const a=arguments,self=this;return paperShow(false,()=>_sm.apply(self,a))}return _sm.apply(this,arguments)}}
// the news app gets a link to today's paper
{const _na=typeof newsApp==='function'?newsApp:null;if(_na)newsApp=function(){const r=_na.apply(this,arguments);try{const ph=document.querySelector('#ui .ph');if(ph&&G.hist.length){const b=document.createElement('button');b.className='go';b.textContent='📰 '+(BPT[LANG]||BPT.vi).mast;b.onclick=()=>paperShow(true);const host=ph.querySelector('.phb')||ph;host.insertBefore(b,host.children[1]||null)}}catch(e){}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>img.sav{width:18px;height:18px;image-rendering:pixelated;vertical-align:-4px;margin-right:4px;border:1px solid #2b1d16}
.vidbox{position:relative;margin:0 auto;width:180px}.vidbox canvas{width:180px;height:300px;image-rendering:pixelated;border:3px solid #2b1d16;display:block}.vidov{position:absolute;left:6px;right:6px;bottom:36px;color:#fff;text-shadow:1px 1px 0 #000;font-size:12px}.vidov p{margin:2px 0}.vidnav{display:flex;justify-content:space-between;align-items:center;margin-top:4px}
.galg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.galc{border:2px solid #2b1d16;padding:6px 4px;text-align:center;box-shadow:2px 2px 0 #3f8f8a}.galc img{width:48px;height:48px;image-rendering:pixelated;display:block;margin:0 auto 2px}.galc small{font-size:10px;display:block;line-height:1.2}.galc.ph0{opacity:.45;filter:grayscale(1)}
.paper .papimg{width:100%;max-width:360px;display:block;margin:0 auto;border:2px solid #2b1d16;box-shadow:4px 4px 0 #d8342c,7px 7px 0 #3f8f8a}</style>`);
