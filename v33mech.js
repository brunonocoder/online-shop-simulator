// ===== v3.3 Phố Mới gameplay: post office, ATM, mart, petrol, bike fuel, express deliveries (owner: mechanics agent) =====
// Spots (layout contract): post (50,8) · ATM (57,8) · phone shop (66,8) · mart (74,8) · pump (51,16) · apartments (71,19).
// New save fields (all optional, old saves default safely): S.fuel 0..100, S.lens 0/1, S.pmExD (day of the last express ask), S.pmSnack (day of the last snack).
const PMT={
vi:{post:'📮 Bưu cục: tự gửi hàng',atm:'🏧 ATM ngân hàng',phone:'📱 Tiệm điện thoại',mart:'🏪 Tiện lợi 24h',pump:'⛽ Cây xăng',apt:'🏢 Chung cư Phố Mới',aptEx:'📦 Giao đơn gấp ở đây',
 chat:{clerk:['Bưu cục đây em. Hàng gói sẵn thì đem ra đây gửi luôn, khỏi chờ shipper.'],atm:['Cây ATM kêu bíp bíp. Màn hình hiện số dư tài khoản shop.'],phone:['Tiệm điện thoại nè em. Ống kính gắn điện thoại chụp hàng nét căng, bán chạy lắm.'],
  cashier:['Tiện lợi 24h xin chào! Cà phê đá pha sẵn, bánh trái đủ hết nha.'],pump:['Đổ bao nhiêu em? Bên chị bơm đủ, không thiếu giọt nào.'],security:['Chú bảo vệ: "Giao hàng thì để ở sảnh nha con, chú ký nhận giùm."'],
  express_ask:['📱 Tin nhắn mới: "Shop ơi, chị ở Chung cư Phố Mới. Em giao gấp giùm chị một {p} trong {t} giây được hông?"'],express_ok:['Chị khách chạy xuống sảnh: "Trời, nhanh dữ vậy! Cảm ơn em nha, chị gửi thêm tiền cà phê."'],express_fail:['📱 "Thôi em ơi, chị phải đi rồi. Để bữa khác nha." Tiếc ghê.']},
 poHave:(n,pk)=>`Bạn có <b>${n}</b> đơn đã gói mà chưa gửi.${pk?'':' Shipper tuần này chưa tới lấy, gửi ở đây thì tính là đợt lấy hàng tuần này luôn.'} Mất 1 ô thời gian.`,
 poNone:'Không có đơn nào đã gói mà chưa gửi. Gói hàng trước rồi quay lại nha.',poGo:n=>`📮 Gửi ${n} đơn (1 ô)`,poEx:(n,c)=>`🚀 Gửi hỏa tốc ${n} đơn (1 ô, ${c})`,
 poDone:n=>`📮 Đã gửi ${n} đơn ở bưu cục. Có biên nhận làm bằng chứng nếu bị phạt giao trễ.`,poExDone:'🚀 Đơn hỏa tốc đi rồi, khách sẽ vui lắm.',
 atmBal:(c,p)=>`Số dư dùng được: <b>${c}</b><br>Sàn đang giữ (trả cuối tháng sau): <b>${p}</b>`,atmEarly:'Rút sớm 40% tiền tháng này, phí 2%.',atmOff:'Đã tắt rút sớm.',atmApp:'📊 Mở ví Kênh Bán',
 lensPitch:c=>`Ống kính kẹp điện thoại: ảnh sản phẩm nét hơn, sáng hơn. Giá ${c}, mua một lần xài hoài.`,lensBuy:c=>`📷 Mua ống kính · ${c}`,lensHave:'Bạn đã có ống kính rồi. Mỗi lần chụp hàng ảnh đẹp hơn chút xíu.',lensDone:'📷 Đã gắn ống kính! Các buổi chụp sau ảnh sẽ đẹp hơn.',lensTip:'📷 Ống kính giúp ảnh đẹp hơn một chút.',
 coffee:c=>`☕ Cà phê đá · ${c} (+1 ô)`,snack:c=>`🍪 Mua bánh cho Minh · ${c}`,snackNo:'🍪 Bánh cho Minh (chưa quen Minh)',snackDone:'Minh: "Ủa mua cho em hả? Cảm ơn anh chị nha!" (♥)',snackWk:'Tuần này bạn mua bánh cho Minh rồi.',
 fuelL:f=>`Xăng còn <b>${f}%</b>.`,fuel25:c=>`⛽ Đổ thêm 25% · ${c}`,fuelFull:c=>`⛽ Đổ đầy bình · ${c}`,fuelOk:'Bình còn đầy mà.',fuelDone:f=>`⛽ Đổ xăng xong, bình còn ${f}%.`,fuelBike:'Dắt xe máy tới cây xăng mới đổ được nha.',
 fuelLow:'⛽ Xe sắp cạn xăng! Ghé sạp xăng lẻ ven đường hoặc cây xăng Phố Mới đổ thêm nha.',fuelOut:'⛽ Hết xăng rồi! Giờ phải dắt bộ. Sạp xăng lẻ ven đường lớn hoặc cây xăng Phố Mới có bán nha.',fuelPushH:'dắt bộ',fuelPush:'⛽ Xe hết xăng, phải dắt bộ. Dắt tới sạp xăng lẻ hoặc cây xăng đổ nha.',
 exAsk:(p,pr,tip)=>`<small>🧾 1 × ${p} · ${pr} + bo ${tip} · giao tới sảnh Chung cư Phố Mới</small>`,exYes:'🛵 Nhận đơn, đi liền!',exNo:'Thôi, hôm nay bận rồi',exNoT:'Bạn từ chối đơn giao gấp.',
 exHud:'Giao gấp → Chung cư',exOut:'ra phố đi!',exOk:(m)=>`Nhận ${m} (giá bán + tiền bo), ⭐ +1.`,exFail:'Không kịp giao. Không mất gì, nhưng tiếc ghê.',exNoStock:'Hết hàng để giao rồi, đành báo khách.'},
en:{post:'📮 Post office: drop off parcels',atm:'🏧 Bank ATM',phone:'📱 Phone shop',mart:'🏪 24h mart',pump:'⛽ Petrol station',apt:'🏢 New Town Apartments',aptEx:'📦 Deliver the rush order here',
 chat:{clerk:['Post office. Bring your packed parcels here and send them right away, no waiting for the courier.'],atm:['The ATM beeps. The screen shows your shop account balance.'],phone:['Phone shop! A clip-on lens makes product photos crisp. They sell fast.'],
  cashier:['Welcome to the 24h mart! Ready-made iced coffee and snacks.'],pump:['How much? We fill it right, not a drop short.'],security:['The guard: "Leave deliveries in the lobby, I\'ll sign for them."'],
  express_ask:['📱 New message: "Hi shop, I\'m in New Town Apartments. Can you rush me a {p} in {t} seconds?"'],express_ok:['The buyer runs down to the lobby: "Wow, that was fast! Thanks, here\'s a little extra for coffee."'],express_fail:['📱 "Sorry, I have to go now. Maybe next time." What a pity.']},
 poHave:(n,pk)=>`You have <b>${n}</b> packed orders not sent yet.${pk?'':' The courier hasn\'t come this week, so this counts as this week\'s pickup.'} Takes 1 time slot.`,
 poNone:'No packed orders waiting to be sent. Pack first, then come back.',poGo:n=>`📮 Send ${n} orders (1 slot)`,poEx:(n,c)=>`🚀 Send ${n} orders express (1 slot, ${c})`,
 poDone:n=>`📮 Sent ${n} orders at the post office. The receipt is proof if you get a late-shipping penalty.`,poExDone:'🚀 Express parcels are off. Buyers will be happy.',
 atmBal:(c,p)=>`Available balance: <b>${c}</b><br>Held by the platform (paid end of next month): <b>${p}</b>`,atmEarly:'Get 40% of this month early, 2% fee.',atmOff:'Early payout turned off.',atmApp:'📊 Open the Seller Hub wallet',
 lensPitch:c=>`Clip-on phone lens: sharper, brighter product photos. ${c}, buy once and keep it.`,lensBuy:c=>`📷 Buy the lens · ${c}`,lensHave:'You already have the lens. Every photo shoot comes out a bit better.',lensDone:'📷 Lens fitted! Your next photo shoots will look better.',lensTip:'📷 The lens made the photos a bit better.',
 coffee:c=>`☕ Iced coffee · ${c} (+1 slot)`,snack:c=>`🍪 Buy a snack for Minh · ${c}`,snackNo:'🍪 Snack for Minh (you haven\'t met Minh)',snackDone:'Minh: "For me? Thank you!" (♥)',snackWk:'You already bought Minh a snack this week.',
 fuelL:f=>`Fuel: <b>${f}%</b>.`,fuel25:c=>`⛽ Add 25% · ${c}`,fuelFull:c=>`⛽ Fill the tank · ${c}`,fuelOk:'The tank is already full.',fuelDone:f=>`⛽ Refuelled, tank at ${f}%.`,fuelBike:'Bring your motorbike to the pump first.',
 fuelLow:'⛽ Low on fuel! Top up at a roadside fuel stall or the New Town petrol station.',fuelOut:"⛽ Out of fuel! You'll have to push the bike. Roadside stalls on the main road and the New Town petrol station sell fuel.",fuelPushH:'pushing',fuelPush:'⛽ The tank is empty, so you push the bike. Wheel it to a roadside stall or the petrol station.',
 exAsk:(p,pr,tip)=>`<small>🧾 1 × ${p} · ${pr} + ${tip} tip · deliver to the New Town Apartments lobby</small>`,exYes:'🛵 Take it, go now!',exNo:'Not today, too busy',exNoT:'You turned down the rush order.',
 exHud:'Rush → Apartments',exOut:'get outside!',exOk:(m)=>`You got ${m} (price + tip), ⭐ +1.`,exFail:'Too late. Nothing lost, but what a pity.',exNoStock:'Out of stock, so you had to tell the buyer.'}};
const pmt=()=>PMT[LANG]||PMT.vi;
const PM_SPOT={post:[50,8],atm:[57,8],phone:[66,8],mart:[74,8],pump:[51,16],apt:[71,19]};
const PM_LENS=1500000,PM_COFFEE=25000,PM_SNACK=40000,PM_FUEL=20000,PM_EXP=15000,PM_EXT=75;
const pmOn=()=>!!(MAPS.town&&MAPS.town.W>=80);
// lines from the content writer (phoMoiChat, one random exchange) or our fallback; {p} product and {t} seconds are filled in
function pmChat(id,v){let l=null;try{if(typeof phoMoiChat==='function'){const r=phoMoiChat(id);if(Array.isArray(r)&&r.length)l=r.filter(x=>typeof x==='string'&&x)}}catch(e){}if(!l||!l.length)l=(pmt().chat[id]||[]).slice();
  v=v||{};return l.map(x=>x.replace(/\{(\w)\}/g,(m,k)=>v[k]!=null?v[k]:k==='t'?PM_EXT:k==='p'?(LANG==='vi'?'món hàng':'item'):m))}
// one page per visit: the chat exchange, then the action line, so repeat visits are one tap
const pmSay=(id,last,choices,v)=>{const l=pmChat(id,v);if(last)l.push(last);say(null,[l.join('<br>')||'…'],choices)};
const pmCash=()=>G.cash-estBuy();
const PM_PUSH=52;// px/s when pushing the bike on an empty tank (walking 64, riding up to 330)
function pmFuel(){if(!S)return 100;if(typeof S.fuel!=='number'||!isFinite(S.fuel))S.fuel=100;return S.fuel}
// ---------- 1. post office: self drop-off ----------
// v3.5: only home parcels count. Platform Warehouse orders are packed and shipped by the platform, so they are never dropped off here.
// L.hs = home parcels shipped so far this month (by the courier or by you), tracked apart from L.ship (which also counts warehouse orders).
const pmFba=L=>{try{return typeof glbFbaOrd==='function'?glbFbaOrd(L):0}catch(e){return 0}};
const pmHome=p=>p?(typeof homeStock==='function'?homeStock(p):Math.max(0,p.stock)):0;
function pmHs(L){if(typeof L.hs!=='number'||!isFinite(L.hs))L.hs=Math.max(0,(L.ship||0)-pmFba(L));return L.hs}
function pmPostN(){const L=LIVEON()?LOs():null;if(!L)return 0;const fb=pmFba(L),home=Math.min(Math.max(0,L.arr-fb),Math.max(0,packedAt(L,L.u)-fb));return Math.max(0,home-pmHs(L))}
// the courier's weekly pickup takes the home parcels packed by the cut-off: record them in L.hs
{const _lt=loTick;loTick=function(){const L0=(typeof S!=='undefined'&&S&&G&&LIVEON())?LOs():null,was=L0?!!L0.picked:true;if(L0)pmHs(L0);const r=_lt.apply(this,arguments);
  try{const L=LOs();if(L&&L===L0&&!was&&L.picked)L.hs=Math.max(pmHs(L),(L.ship||0)-pmFba(L))}catch(e){}return r}}
function pmPost(){const t=pmt();if(LIVEON())try{loTick(false)}catch(e){}const n=pmPostN(),L=LIVEON()?LOs():null,fee=PM_EXP*n;
  if(!n)return pmSay('clerk',t.poNone);
  pmSay('clerk',t.poHave(n,!!L.picked),[{t:t.poGo(n),dis:S.slots<1,fn:()=>pmDrop(false)},{t:t.poEx(n,money(fee)),dis:S.slots<1||pmCash()<fee,fn:()=>pmDrop(true)},{t:T.close,fn:()=>{}}])}
function pmDrop(ex){const t=pmt(),L=LIVEON()?LOs():null;if(!L)return;let n=pmPostN();if(!n)return toast(t.poNone);if(ex&&pmCash()<PM_EXP*n)return toast(T.noCash);if(!use(1))return;
  n=pmPostN();L.hs=pmHs(L)+n;const pk=Math.max(L.ship||0,L.hs+pmFba(L));
  if(!L.picked){// counts as this week's pickup; only orders that were due by the courier's cut-off and still unpacked count as missed
    L.picked=1;L.sw=n;const B=Math.max(0,L.arr-pk);if(L.u>=cutU()-1e-6){L.lw=B;L.late1=(L.late1||0)+Math.max(0,B-(L.bPrev||0));L.bPrev=B}else L.lw=0}
  else{// after the courier: what you carry yourself is no longer missed
    const m=Math.min(n,L.lw||0);L.lw=(L.lw||0)-m;L.late1=Math.max(0,(L.late1||0)-m);L.sw=(L.sw||0)+n}
  L.ship=pk;L.fba35=pmFba(L);(L.feed||[]).forEach(o=>{if(o.st==='pk')o.st='sh'});
  S.noPickW=0;try{if(typeof wkFlood==='function'&&wkFlood()&&S.floodC==='open')S.floodC='carry'}catch(e){}
  try{evGet('hand')}catch(e){}
  let msg=t.poDone(n);
  if(ex){G.cash-=PM_EXP*n;L.fx.rt+=.5;L.fx.conv+=.001;const xs=L.ex.filter(e=>e.k==='express');for(const e of xs){e.done=1;try{e.res=W().ex.express.r.ok}catch(_){}L.ex=L.ex.filter(x=>x!==e);L.done.unshift(e)}L.done=L.done.slice(0,6);msg+=' '+t.poExDone}
  tick(msg,'p');toast(msg);sfx(ex?'tape':'good');hud();save()}
// ---------- 2. bank ATM: balance and early payout ----------
function pmAtm(){const t=pmt();let w=null;try{w=W().wal}catch(e){}
  const ch=[];if(w&&LIVEON())ch.push({t:D.early?w.earlyOff:w.early,fn:()=>{D.early=!D.early;sfx('tick');toast(D.early?w.earlyOn:t.atmOff);hud();save()}});
  if(typeof sellerApp==='function'&&LIVEON())ch.push({t:t.atmApp,fn:()=>sellerApp('w')});ch.push({t:T.close,fn:()=>{}});
  sfx('click');pmSay('atm',t.atmBal(money(pmCash()),money(G.pending||0))+(w&&LIVEON()?`<br><small>${t.atmEarly}</small>`:''),ch)}
// ---------- 3. phone shop: clip-on lens ----------
function pmPhone(){const t=pmt();if(S.lens)return pmSay('phone',t.lensHave);
  pmSay('phone',t.lensPitch(money(PM_LENS)),[{t:t.lensBuy(money(PM_LENS)),dis:pmCash()<PM_LENS,fn:()=>{if(pmCash()<PM_LENS)return toast(T.noCash);G.cash-=PM_LENS;S.lens=1;sfx('cash');toast(t.lensDone);hud();save()}},{t:T.close,fn:()=>{}}])}
{const _pg=photoGame;photoGame=function(i){const a=[...arguments],di=a.length-1,d=a[di];
  if(typeof d==='function')a[di]=function(sc){try{if(S&&S.lens&&typeof sc==='number'){const p=G.prods[i];if(p){const v=Math.min(2,Math.round((Math.min(1,sc)*2+.08)*100)/100);if(v>(p.photo||0)){p.photo=v;setTimeout(()=>toast(pmt().lensTip),600)}}}}catch(e){}return d.apply(this,arguments)};
  return _pg.apply(this,a)}}
// ---------- 4. mart: iced coffee (+1 slot) and a snack for Minh (♥, once a week) ----------
LX.vi.src.mart='ly cà phê tiện lợi';LX.en.src.mart='a mart coffee';
const pmMinh=()=>!!(S&&((typeof minhOn==='function'&&minhOn())||(S.hearts&&(S.hearts.minh||0)>0)));
function pmMart(){const t=pmt(),b=boostOf(),capped=!!b.mart||b.n>=BOOST_MAX,wk=S.pmSnack===wkIdx();
  pmSay('cashier',capped?lx().boostCap:'',[{t:t.coffee(money(PM_COFFEE)),dis:capped||pmCash()<PM_COFFEE,fn:()=>{G.cash-=PM_COFFEE;sfx('cash');boost('mart');hud();save()}},
    {t:pmMinh()?t.snack(money(PM_SNACK)):t.snackNo,dis:!pmMinh()||wk||pmCash()<PM_SNACK,fn:()=>{if(S.pmSnack===wkIdx())return toast(t.snackWk);G.cash-=PM_SNACK;S.pmSnack=wkIdx();heart('minh',1);sfx('cash');toast(t.snackDone);hud();save()}},{t:T.close,fn:()=>{}}])}
// ---------- 5. petrol station and bike fuel ----------
let PMD=0,PMWARN=0;
const pmBikeNear=()=>{if(PL.ride)return true;const b=S.bikeP;if(!b)return false;const[x,y]=PM_SPOT.pump;return Math.hypot(b.x-(x*TS+8),b.y-(y*TS+8))<5*TS};
function pmPump(){const t=pmt(),f=Math.round(pmFuel()),need=100-f,steps=Math.ceil(need/25),full=steps*PM_FUEL;
  if(!pmBikeNear())return pmSay('pump',t.fuelL(f)+' '+t.fuelBike);if(need<=0)return pmSay('pump',t.fuelL(f)+' '+t.fuelOk);
  const add=k=>{const c=k*PM_FUEL;if(pmCash()<c)return toast(T.noCash);G.cash-=c;S.fuel=Math.min(100,pmFuel()+25*k);if(S.fuel>=15)PMWARN=0;sfx('cash');toast(t.fuelDone(Math.round(S.fuel)));hud();save()};
  pmSay('pump',t.fuelL(f),[{t:t.fuel25(money(PM_FUEL)),dis:pmCash()<PM_FUEL,fn:()=>add(1)},...(steps>1?[{t:t.fuelFull(money(full)),dis:pmCash()<full,fn:()=>add(steps)}]:[]),{t:T.close,fn:()=>{}}])}
function pmFuelUse(px){if(px<=0||px>40)return;PMD+=px;if(PMD<48)return;const k=Math.floor(PMD/48);PMD-=k*48;const f0=pmFuel();S.fuel=Math.max(0,f0-k);const t=pmt();
  if(f0>=15&&S.fuel<15&&S.fuel>0&&!PMWARN){PMWARN=1;toast(t.fuelLow);sfx('tick')}if(f0>0&&S.fuel<=0){toast(t.fuelOut);sfx('miss')}}
// ---------- 6. express deliveries ("giao gấp") ----------
let PMEX=null,PMWAIT=0,PMNEXT=30+Math.random()*30;
const pmTgt=()=>{const[x,y]=PM_SPOT.apt;return{x:x*TS+8,y:y*TS+12}};
function pmExOK(){if(!S||!G||!pmOn()||!LIVEON()||S.stage!=='day'||CUR!=='town'||UI||$('mg')||PL.sleeping||FADE>0)return false;
  if(G.month<2||!(G.hist&&G.hist.length))return false;if(S.pmExD===wkIdx())return false;if(!G.prods.some(p=>p.live<=G.month&&pmHome(p)>0))return false;
  const T0=pmTgt();return Math.hypot(PL.x-T0.x,PL.y-T0.y)>12*TS}
function pmExAsk(){const t=pmt(),live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=G.month&&pmHome(p)>0);if(!live.length)return;
  const i=live[Math.floor(Math.random()*live.length)][1],price=priceOf(i).pr,tip=[10000,15000,20000][Math.floor(Math.random()*3)];S.pmExD=wkIdx();sfx('ring');
  pmSay('express_ask',t.exAsk(pn(G.prods[i].key),money(price),money(tip)),[{t:t.exYes,fn:()=>{PMEX={s:S,i,price,tip,t:PM_EXT};sfx('engine');pmHud()}},{t:t.exNo,fn:()=>toast(t.exNoT)}],{p:pn(G.prods[i].key),t:PM_EXT});save()}
function pmExDone(){const t=pmt(),e=PMEX;PMEX=null;pmHud();let p=G.prods[e.i];if(!p||pmHome(p)<=0){const j=G.prods.findIndex(q=>q.live<=G.month&&pmHome(q)>0);p=j>=0?G.prods[j]:null}
  if(!p){sfx('miss');return pmSay('express_fail',t.exNoStock)}
  p.stock-=1;const rev=e.price+e.tip;G.cash+=rev;G.rating=Math.min(100,(G.rating||0)+1);const L=LIVEON()?LOs():null;if(L){L.off=(L.off||0)+rev;L.offP=(L.offP||0)+rev-(p.cost||0)}
  sfx('great');try{floatNum('+'+money(rev),$('hud'),'pos')}catch(_){}hud();save();pmSay('express_ok',t.exOk(money(rev)))}
function pmExFail(){PMEX=null;pmHud();sfx('miss');pmSay('express_fail',pmt().exFail)}
function pmExTick(dt){if(PMEX&&PMEX.s!==S)PMEX=null;
  if(PMEX){if(S.stage!=='day'){PMEX=null;pmHud();return}if(UI||$('mg'))return;
    if(CUR==='town'){const T0=pmTgt();if(Math.hypot(PL.x-T0.x,PL.y-T0.y)<22)return pmExDone()}
    PMEX.t-=dt;if(PMEX.t<=0)return pmExFail();return}
  if(pmExOK()){PMWAIT+=dt;if(PMWAIT>=PMNEXT){PMWAIT=0;PMNEXT=30+Math.random()*30;pmExAsk()}}}
// HUD: timer chip under the quest box, plus a fuel readout while riding
function pmHud(){let el=$('pmhud');if(!el){document.body.insertAdjacentHTML('beforeend','<div id="pmhud"></div>');el=$('pmhud')}
  const t=pmt(),show=S&&G&&S.stage==='day'&&!UI;let h='';
  if(show&&PMEX){const s=Math.max(0,Math.ceil(PMEX.t));h+=`<span class="pmx${s<=15?' hot':''}">🛵 ${t.exHud} <b>${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b>${CUR!=='town'?' · '+t.exOut:''}</span>`}
  if(show&&CUR==='town'&&(PL.ride||pmFuel()<15)){const f=Math.round(pmFuel());h+=`<span class="pmf${f<15?' low':''}${f<=0&&PL.ride?' push':''}">⛽ ${f}%${f<=0&&PL.ride?' · '+t.fuelPushH:''}</span>`}
  if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}el.style.display=h?'flex':'none';
  if(h){let y=2;for(const id of['quest','ops','hud']){const q=$(id);if(q&&getComputedStyle(q).display!=='none'){const r=q.getBoundingClientRect();if(r.height&&r.left<Math.min(innerWidth/2,250))y=Math.max(y,r.bottom)}}el.style.top=Math.round(y+6)+'px'}}
document.head.insertAdjacentHTML('beforeend',`<style>#pmhud{position:fixed;left:8px;top:56px;z-index:4;display:none;gap:6px;flex-wrap:wrap;pointer-events:none;max-width:min(60vw,360px)}
#pmhud span{background:#fbe8c0;border:3px solid #3a2a1e;border-radius:8px;box-shadow:2px 2px 0 #0004;color:#3a2a1e;padding:4px 9px;font:15px "Pixel","Body",system-ui;white-space:nowrap}
#pmhud .pmx{background:#ffd35c}#pmhud .pmf.push{background:#ff8a5c;animation:ordP 1.4s infinite}#pmhud .pmx.hot{background:#ff8a5c;animation:ordP 1s infinite}#pmhud .pmf.low{background:#ffb4a0}
@media(max-width:600px){#pmhud span{font-size:13px;padding:3px 7px}}</style>`);
// arrow from the player to the apartments, and a bouncing marker over the lobby
function pmArrow(ts){if(!PMEX||CUR!=='town'||!S)return;const R2=v=>Math.round(v*SC),T0=pmTgt(),px=PL.x,py=PL.y-12,dx=T0.x-px,dy=T0.y-py,d=Math.hypot(dx,dy);
  const by=T0.y-30+Math.sin(ts/180)*2;cx.fillStyle='#3a2a1e';cx.beginPath();cx.moveTo(R2(T0.x-6-camX),R2(by-8-camY));cx.lineTo(R2(T0.x+6-camX),R2(by-8-camY));cx.lineTo(R2(T0.x-camX),R2(by+1-camY));cx.closePath();cx.fill();
  cx.fillStyle='#ffd35c';cx.beginPath();cx.moveTo(R2(T0.x-4-camX),R2(by-7-camY));cx.lineTo(R2(T0.x+4-camX),R2(by-7-camY));cx.lineTo(R2(T0.x-camX),R2(by-1.5-camY));cx.closePath();cx.fill();
  if(d<36)return;const ux=dx/d,uy=dy/d,r=20+Math.sin(ts/150),ax=px+ux*r,ay=py+uy*r,tri=(s,c)=>{cx.fillStyle=c;cx.beginPath();cx.moveTo(R2(ax+ux*s*1.3-camX),R2(ay+uy*s*1.3-camY));cx.lineTo(R2(ax-uy*s-ux*s*.6-camX),R2(ay+ux*s-uy*s*.6-camY));cx.lineTo(R2(ax+uy*s-ux*s*.6-camX),R2(ay-ux*s-uy*s*.6-camY));cx.closePath();cx.fill()};
  tri(7.5,'#3a2a1e');tri(5.5,PMEX.t<=15?'#ff6a3c':'#ffd35c')}
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{pmArrow(ts)}catch(e){}}}
// ---------- the frame hook: fuel, half speed when empty, express timer ----------
{const _up=update;update=function(dt){const rid=!!(S&&PL.ride&&CUR==='town'),ox=PL.x,oy=PL.y;
  if(rid&&!UI&&pmFuel()<=0)PL.rv=PM_PUSH-dt*560;// v3.5b: an empty tank means pushing the bike: update() adds dt*560, so the speed stays at PM_PUSH (walking is 64)
  const r=_up.apply(this,arguments);
  try{if(rid&&PL.ride&&CUR==='town')pmFuelUse(Math.hypot(PL.x-ox,PL.y-oy));pmExTick(dt);pmHud()}catch(e){console.error(e)}return r}}
// ---------- interaction spots ----------
const pmLab=k=>{const t=pmt();return k==='apt'&&PMEX?t.aptEx:t[k]};
for(const[k,fn]of[['post',()=>pmPost()],['atm',()=>pmAtm()],['phone',()=>pmPhone()],['mart',()=>pmMart()],['pump',()=>pmPump()],['apt',()=>{if(PMEX)return pmExDone();pmSay('security','')}]]){const[x,y]=PM_SPOT[k];
  ITEMS.push({id:'pm_'+k,map:'town',tiles:[[x,y]],r:24,cx:x*TS+8,cy:y*TS+6,when:pmOn,get lab(){return pmLab(k)},fn:()=>{if(!S||!G)return;sfx('click');fn()}})}
