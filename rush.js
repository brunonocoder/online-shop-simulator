// ---------- Sales Rush: one live evening of orders (buyers react to your price, chat, haggle, COD bombs) ----------
const RX={
vi:{title:'⚡ Giờ cao điểm',lap:'⚡ Giờ cao điểm (trực shop buổi tối)',lapNew:'MỚI',
 intro:`8–9 giờ tối là lúc khách ghé shop đông nhất. Xem khách phản ứng với giá bán và chốt đơn:<ul><li>😍 hời quá · 🙂 vừa giá → khách tự chốt</li><li>😐 phân vân → tung mã giảm 5% để kéo đơn</li><li>💬 tin nhắn → bấm <b>Trả lời</b> trước khi khách thoát</li><li>🙏 trả giá → tùy bạn quyết</li><li>🚩 đơn COD đáng ngờ → gọi xác nhận trước</li></ul><small>Đây là buổi tối mô phỏng để bạn đọc phản ứng khách hàng. Doanh số thật vẫn tính vào cuối tháng. Trả lời nhanh giúp tăng tỉ lệ chốt đơn cả tháng.</small>`,
 start:'Mở shop ▸',end:'Kết thúc sớm',love:'Hời quá, đặt liền!',ok:'Chốt đơn.',meh:'Phân vân quá…',meh2:'Thôi để mai tính.',mad:'Mắc quá, thôi khỏi.',vou:'🎟 Tặng mã 5%',vouUsed:'Có mã giảm, chốt luôn!',
 reply:'Trả lời',chats:['Shop ơi còn hàng không ạ?','Ship về Đà Nẵng mấy ngày shop?','Hàng có giống hình không shop?','Có màu khác không ạ?','Hàng chính hãng không shop?','Hôm nay đặt mai có giao không?','Có hướng dẫn dùng không shop?'],
 replied:'Cảm ơn shop, đặt luôn!',lookMore:'Cảm ơn shop, để mình xem thêm.',slow:'Shop rep chậm quá…',
 hag:n=>`Bớt ${n} nha shop 🥺`,yes:'Đồng ý',gift:'Tặng quà nhỏ',no:'Giữ giá',agreed:'Chốt! Cảm ơn shop.',gifted:'Ôi có quà, chốt luôn!',heldYes:'Thôi được, chốt giá này.',heldNo:'Vậy mình qua shop khác nha.',
 bomb:q=>`🚩 Đơn COD ${q} hộp · tài khoản mới tạo · chưa có đánh giá · địa chỉ "gần chợ"`,bOk:'Xác nhận đơn',bCall:'📞 Gọi xác nhận',bCaught:'Gọi không ai nghe → huỷ đơn. Thoát một đơn bom!',bLegit:'Khách nghe máy, xác nhận. Giao bình thường.',bIn:'Đã xác nhận đơn…',
 combo:n=>`Combo x${n}!`,sumT:'Hết giờ cao điểm',sOrd:(n,v)=>`🛒 <b>${n}/${v}</b> khách ghé đã đặt hàng (tỉ lệ chốt <b>${v?Math.round(n/v*100):0}%</b>)`,sChat:(a,b)=>`💬 Trả lời <b>${a}/${b}</b> tin nhắn`,
 sHag:(n,t,p)=>`🙏 Bớt giá cho ${n} khách, tổng ${t}. Mỗi lần bớt như vậy mất khoảng <b>${p}%</b> tiền lời của đơn đó.`,sGift:n=>`🎁 Tặng quà nhỏ cho ${n} khách (khách vui, dễ đánh giá tốt)`,
 sCaught:n=>`🚩 Chặn được <b>${n}</b> đơn bom`,sIn:(n,c)=>`⚠ Đã nhận ${n} đơn COD đáng ngờ. Nếu bị bom hàng, shop tốn phí hoàn hai chiều khoảng ${c}/đơn.`,
 rHead:(k,p)=>`Phản ứng của khách với <b>${k}</b> (giá ${p}):`,tHigh:r=>`Khá nhiều khách chê giá cao. Giá thị trường tầm ${r}: thử hạ giá hoặc bật khuyến mãi.`,tLow:'Nhiều khách khen quá hời. Bạn có thể nhích giá lên chút để lời dày hơn.',tOk:'Giá đang vừa với đa số khách.',
 eff:(c,r)=>`Tháng này: tỉ lệ chốt đơn <b>+${c}%</b>${r?` · điểm shop <b>+${r}</b>`:''}`,best:n=>`Combo cao nhất: x${n}`,done:'Xong',
 rlog:(p,a)=>`⚡ Lần trực trước (giá ${p}): 😍${a[0]} 🙂${a[1]} 😐${a[2]} 😠${a[3]}`,bombLine:'Đơn COD bị bom',used:'Tháng này bạn đã trực giờ cao điểm rồi.',
 names:['meomun_98','chi.ha92','tuananh.nt','ngocnhi_','be.bong','hoang.long','thao.my','kimchi.ng','duy_khang','an.nhien','minh.chau','bao.ngoc','quoc.huy','lan.anh_','tien.dat','phuong.vy','gau.truc','nhu.y']},
en:{title:'⚡ Rush Hour',lap:'⚡ Rush Hour (watch the shop tonight)',lapNew:'NEW',
 intro:`8–9 PM is when most buyers visit. Watch how they react to your price and close the sales:<ul><li>😍 great deal · 🙂 fair price → they order by themselves</li><li>😐 unsure → give a 5% voucher to close</li><li>💬 messages → tap <b>Reply</b> before they leave</li><li>🙏 asking for a discount → your call</li><li>🚩 suspicious cash-on-delivery order → call to confirm first</li></ul><small>This is a simulated evening so you can read buyers' reactions. Real sales are still counted at month end. Fast replies raise your conversion for the whole month.</small>`,
 start:'Open shop ▸',end:'End early',love:'What a deal, ordering!',ok:'Ordered.',meh:'Hmm, not sure…',meh2:'Maybe tomorrow.',mad:'Too pricey, no thanks.',vou:'🎟 Give 5% off',vouUsed:'Got a voucher, ordering!',
 reply:'Reply',chats:['Is this still in stock?','How many days to ship to Da Nang?','Does it look like the photos?','Any other colours?','Is it authentic?','If I order today, does it arrive tomorrow?','Does it come with instructions?'],
 replied:'Thanks, ordering now!',lookMore:'Thanks, I\'ll look around.',slow:'So slow to reply…',
 hag:n=>`${n} off please? 🥺`,yes:'Agree',gift:'Add a small gift',no:'Hold the price',agreed:'Deal! Thank you.',gifted:'A gift? Ordering!',heldYes:'Fine, I\'ll take it.',heldNo:'I\'ll check another shop then.',
 bomb:q=>`🚩 Cash-on-delivery order, ${q} units · brand-new account · no reviews · address "near the market"`,bOk:'Confirm order',bCall:'📞 Call to confirm',bCaught:'Nobody answers → order cancelled. Bomb avoided!',bLegit:'The buyer answers and confirms. Ship as usual.',bIn:'Order confirmed…',
 combo:n=>`Combo x${n}!`,sumT:'Rush hour is over',sOrd:(n,v)=>`🛒 <b>${n}/${v}</b> visitors ordered (conversion <b>${v?Math.round(n/v*100):0}%</b>)`,sChat:(a,b)=>`💬 Replied to <b>${a}/${b}</b> messages`,
 sHag:(n,t,p)=>`🙏 Gave ${n} buyers a discount, ${t} in total. Each one cost about <b>${p}%</b> of that order's profit.`,sGift:n=>`🎁 Small gifts for ${n} buyers (happy buyers leave better reviews)`,
 sCaught:n=>`🚩 Stopped <b>${n}</b> fake orders`,sIn:(n,c)=>`⚠ You accepted ${n} suspicious cash-on-delivery orders. If they refuse delivery, you pay two-way shipping, about ${c} each.`,
 rHead:(k,p)=>`How buyers reacted to <b>${k}</b> at ${p}:`,tHigh:r=>`Many buyers found it pricey. The market price is about ${r}: try a lower price or a promotion.`,tLow:'Many buyers thought it was a steal. You could raise the price a little and still sell.',tOk:'Your price suits most buyers.',
 eff:(c,r)=>`This month: conversion <b>+${c}%</b>${r?` · shop score <b>+${r}</b>`:''}`,best:n=>`Best combo: x${n}`,done:'Done',
 rlog:(p,a)=>`⚡ Last rush at ${p}: 😍${a[0]} 🙂${a[1]} 😐${a[2]} 😠${a[3]}`,bombLine:'Refused COD orders',used:'You already watched the shop this month.',
 names:['meomun_98','chi.ha92','tuananh.nt','ngocnhi_','be.bong','hoang.long','thao.my','kimchi.ng','duy_khang','an.nhien','minh.chau','bao.ngoc','quoc.huy','lan.anh_','tien.dat','phuong.vy','gau.truc','nhu.y']}};
const rx=()=>RX[LANG];
let FACES=null;
function buyerFaces(){if(FACES)return FACES;FACES=[];const sk=['#f2c9a0','#e8b48a','#d39a6e','#f5d6b8'],hr=['#2a1c14','#4a2e1a','#6b3f22','#1c1c28','#8a5a2e','#3a2a3e'],sh=['#d9443a','#3f6fae','#3f9a5a','#e8b04a','#ee7fac','#6a4ce2'];
  for(let i=0;i<12;i++){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),f=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h)},s=sk[i%4],h=hr[(i*5)%6],t=sh[(i*7)%6];
    f('#bfe3f0',0,0,16,16);f(t,2,13,12,3);f(t,1,14,14,2);f(s,6,11,4,2);f(s,4,4,8,8);f(s,3,6,1,3);f(s,12,6,1,3);
    f(h,3,2,10,3);f(h,3,4,2,3);f(h,11,4,2,3);if(i%3===0){f(h,2,5,2,8);f(h,12,5,2,8)}if(i%4===1){f(h,5,1,6,2)}if(i%4===3){f(h,4,4,4,1)}
    f('#2a1c14',6,8,1,2);f('#2a1c14',9,8,1,2);f('#ffffff',6,8,1,1);f('#ffffff',9,8,1,1);if(i%5===2){f('#3a2a1e',5,7,3,1);f('#3a2a1e',8,7,3,1)}
    f('#e89a8a',5,10,1,1);f('#e89a8a',10,10,1,1);f(i%2?'#c96a5a':'#a8503f',7,11,2,1);FACES.push(c.toDataURL())}return FACES}
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function rushGame(done){track('mini',{g:'rush'});const R=rx(),list=rushList();if(!list.length)return toast(T.needStock);
  UI=true;const o=document.createElement('div');o.id='mg';o.innerHTML=`<div class="mgc rushc"><b class="mgt">${R.title}</b><div class="p small rintro">${R.intro}</div><button class="go" id="mgGo">${R.start}</button></div>`;document.body.appendChild(o);
  const info=list.map(({p,i})=>{const d=D.prods[i]||{},eff=Math.round((d.price||refPrice(G,p))*(1-(d.promo||0))),P=PROD[p.key],u=unit(G,p,eff,0,false,{vx:!!D.vx});return{p,key:p.key,eff,ref:P.ref*drift(G),sig:clamp(.3/CATINFO[P.cat].el,.1,.22),contrib:u.contrib,d:[0,0,0,0]}});
  const react=(f,b)=>{const w=f.ref*(.92+.16*G.rating/100)*Math.exp(gauss()*f.sig)*(b||1),r=f.eff/w;return r<.85?0:r<1?1:r<1.15?2:3};
  const st={sold:0,wal:0,vis:0,chats:0,rep:0,hag:0,hagAmt:0,hagLoss:0,gifts:0,bombIn:0,caught:0,combo:0,best:0,vou:0};let feed,run=true,t0=0,spawned=0,live=0,raf=0;
  const TY='bchbxbcbhcbxbcbhbcbxcbhb'.split(''),N=TY.length,DUR=N*1.75+3,at=TY.map((_,k)=>.8+k*1.75+Math.random()*.5),F=buyerFaces();
  $('mgGo').onclick=()=>{sfx('click');begin()};
  function begin(){o.querySelector('.mgc').innerHTML=`<div class="rtop"><b class="rtt">${R.title}</b><span id="rvis">👀 0</span><span id="rwal">🛒 0</span><button class="mini" id="rx">✕</button></div><div class="rbar"><i id="rtm"></i></div><div id="rfeed"></div><div id="rcmb"></div>`;
    feed=$('rfeed');$('rx').onclick=()=>{sfx('click');finish()};t0=performance.now();raf=requestAnimationFrame(tick)}
  function tick(now){if(!run)return;const t=(now-t0)/1000;$('rtm').style.width=Math.max(0,100-t/DUR*100)+'%';
    while(spawned<N&&t>=at[spawned])spawn(TY[spawned++]);if(t>=DUR&&live===0)return finish();if(t>=DUR+6)return finish();raf=requestAnimationFrame(tick)}
  function top(){$('rvis').textContent='👀 '+st.vis;$('rwal').textContent='🛒 '+st.sold}
  function card(type,f,msg,emo){const c=document.createElement('div');c.className='rcard t-'+type;const nm=R.names[Math.floor(Math.random()*R.names.length)];
    c.innerHTML=`<img class="rav" alt="" src="${F[Math.floor(Math.random()*F.length)]}"><div class="rbody"><div class="rname">${nm} <small>· ${pn(f.key)} · ${money(f.eff)}</small></div><div class="rmsg"><span class="remo">${emo}</span> <span class="rtx">${msg}</span></div><div class="rbtns"></div></div>`;
    feed.prepend(c);while(feed.children.length>6)feed.lastChild.remove();sfx('ting');live++;st.vis++;top();c.done=false;return c}
  function life(c,sec,onTime){const b=document.createElement('i');b.className='rlife';b.style.animationDuration=sec+'s';c.appendChild(b);c.tm=setTimeout(()=>{if(!c.done)onTime()},sec*1000)}
  function btns(c,arr){const w=c.querySelector('.rbtns');w.innerHTML='';arr.forEach(([lab,fn,cls])=>{const b=document.createElement('button');b.className='mini '+(cls||'');b.innerHTML=lab;b.onclick=e=>{e.stopPropagation();if(c.done)return;clearTimeout(c.tm);sfx('click');fn()};w.appendChild(b)})}
  function say(c,emo,txt){c.querySelector('.remo').textContent=emo;c.querySelector('.rtx').textContent=txt}
  function close(c,cls){if(c.done)return;c.done=true;live--;clearTimeout(c.tm);c.querySelector('.rbtns').innerHTML='';const l=c.querySelector('.rlife');if(l)l.remove();c.classList.add(cls);setTimeout(()=>{c.classList.add('gone')},1800)}
  function buy(c,f,emo,txt,act){say(c,emo,txt);close(c,'ok');st.sold++;st.wal+=f.eff;top();coinBurst(c.querySelector('.rav'),4,$('rwal'));sfx('coin');
    if(act){st.combo++;st.best=Math.max(st.best,st.combo);if(st.combo>=3){const k=$('rcmb');k.textContent=R.combo(st.combo);k.classList.remove('cpop');void k.offsetWidth;k.classList.add('cpop')}}}
  function lose(c,emo,txt,cls){say(c,emo,txt);close(c,cls||'no');if(cls!=='saved')st.combo=0}
  function spawn(type){const f=info[Math.floor(Math.random()*info.length)];
    if(type==='b'){const r=react(f);f.d[r]++;const c=card('b',f,[R.love,R.ok,R.meh,R.mad][r],['😍','🙂','😐','😠'][r]);
      if(r<2)setTimeout(()=>buy(c,f,r?'🙂':'😍',r?R.ok:R.love),r?900:500);
      else if(r===2){btns(c,[[R.vou,()=>{st.vou++;buy(c,f,'🙂',R.vouUsed,1)},'go']]);life(c,3.5,()=>lose(c,'😐',R.meh2))}
      else setTimeout(()=>lose(c,'😠',R.mad),1200)}
    else if(type==='c'){st.chats++;const c=card('c',f,R.chats[Math.floor(Math.random()*R.chats.length)],'💬'),t1=performance.now();
      btns(c,[[R.reply,()=>{st.rep++;const fast=performance.now()-t1<1600,r=react(f,1.05);f.d[r]++;if(r<3)buy(c,f,'🙂',R.replied,fast||1);else lose(c,'🤔',R.lookMore)},'go']]);life(c,4.2,()=>lose(c,'😤',R.slow))}
    else if(type==='h'){const amt=Math.max(2000,Math.round(f.eff*.07/1000)*1000),c=card('h',f,R.hag(money(amt)),'🙏');
      btns(c,[[R.yes,()=>{st.hag++;st.hagAmt+=amt;st.hagLoss+=f.contrib>0?amt/f.contrib:1;buy(c,f,'🥰',R.agreed,1)}],[R.gift,()=>{st.gifts++;buy(c,f,'🥰',R.gifted,1)}],[R.no,()=>{if(Math.random()<.45)buy(c,f,'🙂',R.heldYes);else lose(c,'😕',R.heldNo)}]]);
      life(c,5,()=>lose(c,'😕',R.heldNo))}
    else{const q=3+Math.floor(Math.random()*4),legit=Math.random()<.25,c=card('x',f,R.bomb(q),'📦');
      const ok=()=>{if(legit)buy(c,f,'🙂',R.bLegit);else{st.bombIn++;say(c,'📦',R.bIn);close(c,'warn');st.sold++;top()}};
      btns(c,[[R.bOk,ok],[R.bCall,()=>{if(legit)buy(c,f,'🙂',R.bLegit,1);else{st.caught++;lose(c,'🛡',R.bCaught,'saved');sfx('chime')}},'go']]);life(c,5,ok)}}
  function finish(){if(!run)return;run=false;cancelAnimationFrame(raf);feed&&feed.querySelectorAll('.rcard').forEach(c=>clearTimeout(c.tm));
    const a=st.chats?st.rep/st.chats:1,conv=Math.round((.01+.04*a)*100),rb=Math.min(2,(a>=.7?1:0)+(st.gifts>=2?1:0)),bc=Math.max(30000,(G.retship||15000)*2);
    G.rushC=conv/100;S.d.rBonus+=rb;S.d.bombN=(S.d.bombN||0)+st.bombIn;S.d.bombC=bc;S.d.rush=1;S.flags.bombCaught=(S.flags.bombCaught||0)+st.caught;S.rlog=S.rlog||{};
    if(st.best>=8)ach('rush');if(S.flags.bombCaught>=3)ach('nobomb');
    const rows=info.filter(f=>f.d.some(v=>v)).map(f=>{const n=f.d.reduce((x,y)=>x+y,0),pc=f.d.map(v=>Math.round(v/n*100));S.rlog[f.key]={p:f.eff,d:f.d.slice()};
      const tip=(f.d[2]+f.d[3])/n>.5?R.tHigh(money(refPrice(G,f.p))):f.d[0]/n>.45?R.tLow:R.tOk;
      return`<p class="small">${R.rHead(pn(f.key),money(f.eff))}</p><div class="rreact">${['#2f8a4a','#7fd6c9','#f2c94c','#e86a5a'].map((col,k)=>pc[k]?`<span style="width:${pc[k]}%;background:${col}">${['😍','🙂','😐','😠'][k]} ${f.d[k]}</span>`:'').join('')}</div><p class="small">${tip}</p>`}).join('');
    const avgLoss=st.hag?Math.round(st.hagLoss/st.hag*100):0;
    o.querySelector('.mgc').innerHTML=`<b class="mgt">${R.sumT}</b><div class="rsum"><p>${R.sOrd(st.sold,st.vis)}</p><p>${R.sChat(st.rep,st.chats)}</p>${st.hag?`<p>${R.sHag(st.hag,money(st.hagAmt),avgLoss)}</p>`:''}${st.gifts?`<p>${R.sGift(st.gifts)}</p>`:''}${st.caught?`<p>${R.sCaught(st.caught)}</p>`:''}${st.bombIn?`<p class="neg">${R.sIn(st.bombIn,money(bc))}</p>`:''}${st.best>=3?`<p class="small">${R.best(st.best)}</p>`:''}
      ${rows}<p class="news">${R.eff(conv,rb)}</p></div><button class="go" id="mgOk">${R.done}</button>`;
    sfx(a>=.7?'win':'good');$('mgOk').onclick=()=>{sfx('click');o.remove();UI=false;hud();save();done&&done()}}}

function rushList(){return G.prods.map((p,i)=>({p,i})).filter(o=>(o.p.stock+Math.max(0,(D.prods[o.i]||{}).delta||0))>0&&o.p.live<=G.month)}
