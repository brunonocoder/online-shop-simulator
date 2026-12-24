// ---------- v1.7 life: swimming, street traffic, your motorbike, food cart, for-rent lot, energy boosts, phone ----------
const LX={
vi:{src:{coffee:'cà phê',food:'bánh mì',nap:'ngủ trưa',swim:'bơi',fun:'giải trí'},boostOK:(s,n,m)=>`⚡ Nạp năng lượng nhờ ${s}: +1 ô thời gian (${n}/${m} hôm nay)`,boostCap:'Hôm nay bạn đã nạp năng lượng rồi (tối đa +1 ô/ngày).',
 swimIn:'🏊 Nước mát rượi! Bơi một chút cho khoẻ người.',ride:'🛵 Lên xe',off:'🛵 Xuống xe',rideHint:'Đã đội nón bảo hiểm! Chạy xe lẹ hơn đi bộ nhiều. Bấm 🛵 Xuống xe để dựng xe.',noRide:'Xe máy chỉ chạy ngoài phố thôi.',
 coffee:p=>`☕ Gọi ly cà phê sữa đá · ${p} (+1 ô)`,coffeeL:['Cà phê sữa đá của em nè. Uống cho tỉnh táo rồi về làm thêm việc.'],
 cartT:'🥖 Xe bánh mì chú Tám. Thơm phức!',bmi:p=>`Mua ổ bánh mì · ${p} (+1 ô)`,cartAte:'Ăn no rồi, làm tiếp thôi!',full:'Hôm nay bạn ăn rồi.',
 nap:'😴 Ngủ trưa 20 phút (+1 ô)',napDone:'Ngủ trưa dậy khoẻ re!',napNo:'Chưa mệt đâu, làm thêm chút đã.',
 rentL:o=>['🪧 CHO THUÊ: kho 60 m², có cửa cuốn, xe tải vào được.','Thuê chỗ này là bước lên <b>hộ kinh doanh</b>: có kho chứa hàng, thuê người phụ đóng gói, bán được nhiều món hơn và sàn đẩy shop nhiều hơn.',`Chi phí cố định khoảng ${o}/tháng (tiền thuê, lương người phụ, điện nước). Bấm xem điều kiện để biết bạn còn thiếu gì.`],rentSee:'📋 Xem điều kiện thuê',rentLab:'🪧 Chỗ cho thuê',
 phone:'Điện thoại',apps:{call:'Gọi điện',mail:'Email',game:'Trò chơi',shop:'Shop của bạn',rep:'Báo cáo',bank:'Ngân hàng',mkt:'Giá thị trường',wx:'Thời tiết',music:'Nhạc'},back:'◂',
 calling:n=>`📞 Đang gọi ${n}…`,mom:'Mẹ',callDone:'Hết lượt gọi tháng này rồi.',callNote:'Gọi điện để hỏi thăm và nghe mẹo, không tốn ô thời gian. Muốn thân hơn (♥) thì gặp trực tiếp nha.',notReady:'Để dành thêm ⏳',missing:n=>`Chưa đủ điều kiện: còn thiếu ${n} mục bên trên.`,
 calls:{mom:['Alo con hả? Ăn cơm chưa? Nhớ ngủ sớm nha con.','Mẹ nghe dì Hai khen shop con gói hàng kỹ lắm. Mẹ vui ghê!','Làm ăn có lúc lên lúc xuống, con đừng nản. Có gì cứ gọi mẹ.'],
  khai:['Nhớ xem báo cáo cuối tháng nha: tiền đi đâu, lời ở đâu.','Quảng cáo mà lỗ thì giảm ngân sách, đừng cố.','Rảnh thì ghé quán làm ly cà phê với anh, tỉnh người làm được thêm việc đó.'],
  sau:['Tháng này hàng về đủ, cần thì ghé bà lấy sớm nghen.','Lấy nhiều bà bớt thêm cho, con cứ tính.','Mùa mưa giao hàng chậm, con lấy dư ra chút cho chắc ăn.'],
  tung:['Mùa mưa đơn dễ trễ, em đóng gói sớm giùm anh nha.','Gói kỹ thì đỡ hư móp, khách ít hoàn mà anh giao cũng yên tâm.','Tối nay anh chạy tuyến mới, đơn em đi nhanh hơn rồi đó.'],
  vy:['Ê, bên chị tháng này cũng căng lắm. Cố lên nha!','Nghe nói sắp có đợt sale lớn, nhớ tính giá kỹ.','Hôm nào rảnh đi cà phê nha.'],
  tu:['Cô gọi hỏi thăm thôi. Nhớ ráng gom tiền trước Tết nghen con.','Cứ làm ăn đàng hoàng nghen, cô tin con.','Cô nhắc nhẹ: hạn mới là cuối tháng Tư nghen con.']},
 bankT:'🏦 Ngân hàng',bCash:'Tiền mặt',bDebt:'Nợ cô Tư',bDue:'hạn trước Tết',bDueApr:'hạn cuối tháng Tư',bPaid:'Đã trả ✓',bOpex:'Chi phí cố định/tháng',bInc:'Hàng đang về',bNote:'Nhớ chừa sẵn tiền mặt để tháng sau nhập hàng.',
 mktT:'🔍 Giá thị trường',mYou:'Giá của shop',mMkt:'Thị trường',mCheap:p=>`Rẻ hơn thị trường ${p}%`,mDear:p=>`Cao hơn thị trường ${p}%`,mEven:'Ngang thị trường',mNote:'Giá thị trường lấy từ các shop cùng loại (số liệu trong game). Rẻ quá thì mất lời, đắt quá thì mất khách.',
 wxT:'🌦 Thời tiết',wxRain:'Mùa mưa: đơn dễ giao trễ, nhớ chừa ô đóng gói.',wxHot:'Trời nắng nóng: buổi tối khách hay lướt app mua sắm nhiều hơn.',wxCool:'Trời mát: mùa sale cuối năm sắp tới.',wxOk:'Trời đẹp: giao hàng thuận lợi.',
 gameT:'🎮 Trò chơi',gNote:'Chơi giải trí giúp nạp năng lượng: +1 ô nếu hôm nay bạn chưa nạp (tối đa +1 ô/ngày từ ăn uống, cà phê, ngủ trưa, bơi hoặc chơi game).',gFlap:'🪙 Bay hái xu',gStack:'📦 Xếp thùng',musicOn:'Bật nhạc',musicOff:'Tắt nhạc'},
en:{src:{coffee:'coffee',food:'a bánh mì',nap:'a nap',swim:'a swim',fun:'some fun'},boostOK:(s,n,m)=>`⚡ Energy from ${s}: +1 time slot (${n}/${m} today)`,boostCap:'You already recharged today (max +1 slot a day).',
 swimIn:'🏊 So refreshing! Swim a little to recharge.',ride:'🛵 Ride',off:'🛵 Get off',rideHint:'Helmet on! The bike is faster than running. Tap 🛵 Get off to park it.',noRide:'The bike only runs on the street.',
 coffee:p=>`☕ Order an iced milk coffee · ${p} (+1 slot)`,coffeeL:['Here, iced milk coffee. You\'ll be wide awake for one more task.'],
 cartT:'🥖 Uncle Tám\'s bánh mì cart. Smells amazing!',bmi:p=>`Buy a bánh mì · ${p} (+1 slot)`,cartAte:'Full and ready to work!',full:'You already ate today.',
 nap:'😴 Take a 20-minute nap (+1 slot)',napDone:'Fresh after a nap!',napNo:'Not tired yet, do a bit more first.',
 rentL:o=>['🪧 FOR RENT: 60 m² storeroom with a roller door, truck access.','Renting this is how you become a <b>small business</b>: a storeroom, a hired packer, more products and more marketplace traffic.',`Fixed costs are about ${o} a month (rent, packer\'s pay, utilities). Check the requirements to see what you still need.`],rentSee:'📋 See the requirements',rentLab:'🪧 For rent',
 phone:'Phone',apps:{call:'Calls',mail:'Email',game:'Games',shop:'My shop',rep:'Report',bank:'Bank',mkt:'Market prices',wx:'Weather',music:'Music'},back:'◂',
 calling:n=>`📞 Calling ${n}…`,mom:'Mom',callDone:'No more calls this month.',callNote:'Call to say hi and get a tip, no time slot used. To get closer (♥), meet in person.',notReady:'Not ready yet ⏳',missing:n=>`Not ready: ${n} requirement(s) above still missing.`,
 calls:{mom:['Hello dear, have you eaten? Go to bed early, okay?','Auntie Hai said your shop packs so carefully. I\'m so proud!','Business has ups and downs. Don\'t give up, and call me anytime.'],
  khai:['Read your month-end report: where the money went, where the profit is.','If ads lose money, cut the budget. Don\'t push it.','Drop by for a coffee. It\'ll wake you up for one more task.'],
  sau:['Stock is in this month. Come early if you need it.','Buy more and I\'ll give you a better price.','Rainy season means slow shipping. Stock a little extra.'],
  tung:['Rainy season delays orders. Pack early for me, please.','Careful packing means fewer returns, easier for me too.','I\'m on a new route tonight, your orders will go faster.'],
  vy:['Hey, it\'s tough on my side too this month. Hang in there!','I heard a big sale is coming. Check your prices.','Let\'s grab a coffee when you\'re free.'],
  tu:['Just checking in. Remember to save up before Tết.','Keep doing honest business. I believe in you.','A gentle reminder: the new deadline is the end of April.']},
 bankT:'🏦 Bank',bCash:'Cash',bDebt:'Owed to Aunt Tư',bDue:'due before Tết',bDueApr:'due end of April',bPaid:'Paid ✓',bOpex:'Fixed costs/month',bInc:'Stock on the way',bNote:'Keep cash for next month\'s stock.',
 mktT:'🔍 Market prices',mYou:'Your price',mMkt:'Market',mCheap:p=>`${p}% below market`,mDear:p=>`${p}% above market`,mEven:'Same as market',mNote:'Market price comes from similar shops (game data). Too cheap loses profit, too pricey loses buyers.',
 wxT:'🌦 Weather',wxRain:'Rainy season: deliveries run late, keep slots for packing.',wxHot:'Hot season: buyers scroll the app in the evening.',wxCool:'Cooler days: the year-end sales are coming.',wxOk:'Nice weather: smooth deliveries.',
 gameT:'🎮 Games',gNote:'Play for fun. Entertainment recharges you: +1 slot if you haven\'t recharged today (max +1 slot a day from food, coffee, a nap, a swim or games).',gFlap:'🪙 Coin Flap',gStack:'📦 Box Stack',musicOn:'Music on',musicOff:'Music off'}};
const lx=()=>LX[LANG];
// ---------- energy boosts: max +2 extra time slots a day ----------
const BOOST_MAX=1;
function boostOf(){S.d.boost=S.d.boost||{n:0};return S.d.boost}
function boost(src){const b=boostOf(),R=lx();if(b[src])return false;b[src]=1;if(b.n>=BOOST_MAX){toast(R.boostCap);return false}b.n++;S.slots++;S.maxS=(S.maxS||6)+1;toast(R.boostOK(R.src[src],b.n,BOOST_MAX));sfx('chime');floatNum('+1 ⏳',$('energy'),'pos');hud();save();return true}
const dayUsed=()=>{const m=S.maxS||6;return(m-S.slots)*6/m};
function napOK(){const b=boostOf();return!b.nap&&b.n<BOOST_MAX&&(S.maxS||6)-S.slots>=3&&S.slots>0}
function nap(){if(!napOK())return toast(lx().napNo);FADE=1;sfx('mail');setTimeout(()=>{boost('nap');toast(lx().napDone)},300)}
function foodCart(){const R=lx(),b=boostOf(),c=20000;say(null,[b.n>=BOOST_MAX&&!b.food?R.boostCap:R.cartT],[{t:R.bmi(money(c)),dis:!!b.food||b.n>=BOOST_MAX||G.cash-estBuy()<c,fn:()=>{G.cash-=c;sfx('cash');if(boost('food'))toast(R.cartAte)}}])}
function rentLot(){const R=lx();say(null,R.rentL(money(TIER[1].opex)),[{t:R.rentSee,fn:()=>tierSheet(1)}])}
// ---------- swimming ----------
function wetAt(x,y){const m=MP();if(!m.outdoor)return false;const tx=Math.floor(x/TS),ty=Math.floor(y/TS);return ty>=0&&ty<m.H&&tx>=0&&tx<m.W&&m.g[ty][tx]==='w'}
let RIP=[];
function swimUpdate(dt){if(!S)return;const w=CUR==='town'&&wetAt(PL.x,PL.y-2);
  if(w&&!PL.swim){PL.swim=true;sfx('splash');for(let i=0;i<6;i++)RIP.push({x:PL.x,y:PL.y-8,t:.6+i*.05,r:2});if(!S.flags.swam){S.flags.swam=1;toast(lx().swimIn)}}
  if(!w&&PL.swim){PL.swim=false;sfx('splash')}
  if(PL.swim&&!UI){S.d.swimT=(S.d.swimT||0)+dt;if(PL.walking&&Math.random()<dt*6)RIP.push({x:PL.x,y:PL.y-8,t:.8,r:3});if(S.d.swimT>6&&!boostOf().swim)boost('swim')}
  RIP.forEach(r=>{r.t-=dt;r.r+=dt*10});RIP=RIP.filter(r=>r.t>0)}
function drawMeSwim(e,fr,R2,ts){const wl=e.y-8;cx.save();cx.beginPath();cx.rect(R2(e.x-12-camX),R2(e.y-40-camY),R2(24),R2(32));cx.clip();cx.drawImage(fr[e.dir][e.f],R2(e.x-8-camX),R2(e.y-25-camY+Math.sin(ts/300)*.6),R2(16),R2(33));cx.restore();
  cx.fillStyle='rgba(80,150,210,.35)';cx.fillRect(R2(e.x-7-camX),R2(wl-camY),R2(14),R2(2));cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=Math.max(1,SC*.6);cx.beginPath();cx.ellipse(R2(e.x-camX),R2(wl-camY),R2(7+Math.sin(ts/350)*.8),R2(2.2),0,0,7);cx.stroke()}
function drawRipples(){if(CUR!=='town')return;const R2=v=>Math.round(v*SC);cx.lineWidth=Math.max(1,SC*.5);for(const r of RIP){cx.strokeStyle=`rgba(255,255,255,${Math.min(.7,r.t)})`;cx.beginPath();cx.ellipse(R2(r.x-camX),R2(r.y-camY),R2(r.r+3),R2((r.r+3)*.35),0,0,7);cx.stroke()}}
// ---------- vehicles (procedural, original) ----------
const VSPR={};
function vehSprite(kind,col,top,helm,flip,rider){const key=[kind,col,top,helm,flip,rider].join();if(VSPR[key])return VSPR[key];
  const w=kind==='van'?38:26,h=24,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),P=(cl,a,b,ww,hh)=>{x.fillStyle=cl;x.fillRect(a,b,ww||1,hh||1)};
  if(kind==='van'){P(col,2,5,33,13);P(shade(col,1.2),2,5,33,2);P(shade(col,.75),2,16,33,2);P('#cfe8f5',26,7,8,6);P('#9fc4d8',27,8,6,4);P('#f4efe4',4,9,18,4);P('#e8581f',5,10,5,2);P(shade(col,.55),12,10,9,1);P(shade(col,.55),12,12,7,1);P('#ffe7a0',35,13,2,2);P('#e8443a',1,13,1,3);P(shade(col,.6),24,7,1,10);for(const wx of[9,29]){disc(x,wx,19,3,'#222');disc(x,wx,19,1,'#aaa')}}
  else{for(const wx of[5,20]){disc(x,wx,19,3,'#222');disc(x,wx,19,1,'#aaa')}P('#8a8e98',2,17,7,1);P(col,7,12,12,5);P(shade(col,1.25),7,12,12,1);P(shade(col,.7),7,16,12,1);P('#2a2a2a',8,11,7,1);P('#9aa0aa',19,8,1,9);P('#3a3a44',17,7,4,1);P('#ffe7a0',21,11,2,2);
    if(kind==='cargo'){P('#c9935a',0,5,7,7);P('#a8743f',0,5,7,1);P('#e8581f',2,7,3,2)}
    if(rider){const bt=shade(top,.55);P(bt,10,10,5,3);P(bt,13,12,2,4);P('#2a2522',13,16,3,1);P(top,10,3,5,8);P(shade(top,.78),14,3,1,8);P(top,14,5,4,2);P('#e8b48a',18,6,1,2);P(helm,9,0,6,1);P(helm,8,1,8,3);P(shade(helm,1.3),9,1,3,1);P('#2a2a34',14,2,2,2);P('#e8b48a',11,4,4,1)}}
  outlineC(x,w,h,.35);let out=c;if(flip){out=document.createElement('canvas');out.width=w;out.height=h;const y=out.getContext('2d');y.translate(w,0);y.scale(-1,1);y.drawImage(c,0,0)}VSPR[key]=out;return out}
// ---------- street traffic (lower lane → east, upper lane → west, like Vietnam's right-hand traffic) ----------
let VEH=[],vehT=1.2;const LANE={'1':11*TS+12,'-1':10*TS+11},VCOL=['#d9443a','#2f6fb5','#e8b04a','#3f9a5a','#ee7fac','#f4efe4','#3a3a44','#8a46c2'];
const evening=()=>S&&dayUsed()>=4;
function trafficUpdate(dt){if(CUR!=='town'||!S){VEH.length=0;return}const mw=MP().W*TS;vehT-=dt;
  if(vehT<=0){vehT=2+Math.random()*3.5;const dir=Math.random()<.5?1:-1,r=Math.random(),kind=r<.12?'van':r<.34?'cargo':'moto',x0=dir>0?-24:mw+24,L=LOOKS[['p1','p2','p3','p4','minh','tung','hang'][Math.floor(Math.random()*7)]];
    if(!VEH.some(v=>v.dir===dir&&Math.abs(v.x-x0)<46))VEH.push({kind,dir,x:x0,y:LANE[dir],v:0,max:kind==='van'?46+Math.random()*12:58+Math.random()*30,col:VCOL[Math.floor(Math.random()*VCOL.length)],top:L.top,helm:VCOL[Math.floor(Math.random()*VCOL.length)],stop:0,honk:0})}
  for(const v of VEH){const ahead=(px,py,gap,back)=>Math.abs(py-v.y)<10&&(px-v.x)*v.dir>(back||0)&&(px-v.x)*v.dir<gap;const byMe=ahead(PL.x,PL.y,PL.ride?36:30,-4);
    const block=byMe||WALKERS.some(w=>w.init&&ahead(w.x,w.y,28,-4))||(CAT.init&&ahead(CAT.x,CAT.y,24,-4))||VEH.some(o=>o!==v&&o.dir===v.dir&&ahead(o.x,o.y,o.kind==='van'||v.kind==='van'?40:32));
    v.v+=((block?0:v.max)-v.v)*Math.min(1,dt*(block?7:1.4));v.x+=v.v*v.dir*dt;if(byMe){v.stop+=dt;if(v.stop>.6&&!v.honk){v.honk=1;sfx('honk')}}else v.stop=0}
  VEH=VEH.filter(v=>v.x>-70&&v.x<mw+70)}
function drawVeh(v,R2){const sp=vehSprite(v.kind,v.col,v.top,v.helm,v.dir<0,true),w=sp.width;cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(v.x-camX),R2(v.y-camY),R2(w/2-2),R2(2.5),0,0,7);cx.fill();
  cx.drawImage(sp,R2(v.x-w/2-camX),R2(v.y-22-camY),R2(w),R2(24));if(evening()){cx.fillStyle='rgba(255,232,150,.22)';const hx=v.x+v.dir*(w/2);cx.beginPath();cx.moveTo(R2(hx-camX),R2(v.y-10-camY));cx.lineTo(R2(hx+v.dir*34-camX),R2(v.y-16-camY));cx.lineTo(R2(hx+v.dir*34-camX),R2(v.y-camY));cx.closePath();cx.fill()}}
// ---------- your motorbike ----------
const bikeHome=()=>({x:5*TS+8,y:8*TS+13});
function bikeP(){if(!S)return null;if(!S.bikeP&&!PL.ride)S.bikeP=bikeHome();const b=S.bikeP;if(b&&MAPS.town){const m=MAPS.town,tx=Math.floor(b.x/TS),ty=Math.floor((b.y-2)/TS);if(tx<0||ty<0||tx>=m.W||ty>=m.H||m.solid[ty][tx]||m.g[ty][tx]==='w')S.bikeP=bikeHome()}return S.bikeP}
function mount(){if(CUR!=='town')return toast(lx().noRide);PL.ride=true;S.bikeP=null;PL.rv=60;sfx('engine');if(!S.flags.rode){S.flags.rode=1;toast(lx().rideHint)}hud()}
function dismount(){if(!PL.ride)return;PL.ride=false;S.bikeP={x:PL.x,y:PL.y};sfx('thud');hud();save()}
function bikeItem(){if(CUR!=='town'||!S||PL.swim)return null;if(PL.ride)return{id:'bike',lab:lx().off,cx:PL.x,cy:PL.y-8,r:99,fn:dismount};const b=bikeP();if(!b)return null;const d=Math.hypot(b.x-PL.x,b.y-PL.y);return d<=20?{id:'bike',lab:lx().ride,cx:b.x,cy:b.y-8,r:20,fn:mount}:null}
function drawMeRide(e,R2){const L=LOOKS[S.g]||LOOKS.m,sp=vehSprite('moto','#2f9a8a',L.top,'#e8443a',PL.face===3,true);cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(R2(e.x-camX),R2(e.y-camY),R2(11),R2(2.5),0,0,7);cx.fill();cx.drawImage(sp,R2(e.x-13-camX),R2(e.y-22-camY),R2(26),R2(24))}
function drawParked(b,R2){const sp=vehSprite('moto','#2f9a8a','',' ',false,false);cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(b.x-camX),R2(b.y-camY),R2(10),R2(2.5),0,0,7);cx.fill();cx.drawImage(sp,R2(b.x-13-camX),R2(b.y-22-camY),R2(26),R2(24))}
function extraEnts(){if(CUR!=='town'||!S)return[];const o=VEH.map(v=>({k:'veh',v,x:v.x,y:v.y}));const b=!PL.ride&&bikeP();if(b)o.push({k:'pbike',b,x:b.x,y:b.y});return o}
// ---------- phone ----------
function phone(app){if(!S||!G)return;const R=lx();sfx('click');
  const st=`<div class="phs"><span>${T.tod[Math.min(6,Math.round(dayUsed()))]||''}</span><span>${money(G.cash-estBuy())}</span><span>📶 🔋</span></div>`;
  const wrap=(title,body)=>sheet(`<div class="ph">${st}<div class="phh"><button class="mini" id="phb">${R.back}</button><b>${title}</b></div><div class="phbody">${body}</div><div class="phhome"><i></i></div></div>`,'phonesh');
  const hook=()=>{const b=$('phb');if(b)b.onclick=()=>phone()};
  if(!app){const A=[['call','📞','#3f9a5a'],['mail','✉️','#2f6fb5',mailUnread()],['game','🎮','#8a46c2'],['shop','🛍','#f47230'],['rep','📊','#257de0'],['bank','🏦','#00897b'],['mkt','🔍','#c0392b'],['wx','🌦','#5aa0e8'],['music','🎵','#ee7fac']];
    sheet(`<div class="ph">${st}<div class="phgrid">${A.map(([k,i,c,n])=>`<button class="phapp" data-a="${k}"><span class="phic" style="background:${c}">${i}${n?`<em>${n}</em>`:''}</span><small>${R.apps[k]}</small></button>`).join('')}</div><div class="phhome"><i id="phx"></i></div></div>`,'phonesh');
    document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>phone(b.dataset.a));$('phx').onclick=()=>{sfx('click');closeSheet()};$('ui').firstChild.onclick=e=>{if(e.target===$('ui').firstChild)closeSheet()};return}
  if(app==='mail')return mailbox();if(app==='shop')return shopView();if(app==='rep')return reportPanel();
  if(app==='music'){$('snd').click();toast(SND.on.music?'🎵 '+R.musicOn:'🔇 '+R.musicOff);return phone()}
  if(app==='call'){const ks=['mom','khai','sau','tung','vy','tu'].filter(k=>k==='mom'||(k==='tu'?!S.y2:(S.hearts[k]||0)>0||(k==='khai'&&S.flags.khai1)));S.d.calls=S.d.calls||{};
    wrap(R.apps.call,`<p class="small">${R.callNote}</p><div class="phlist">${ks.map(k=>`<button class="phrow" data-c="${k}" ${S.d.calls[k]?'disabled':''}><img src="${purl(k)}" alt=""><span><b>${catText(T.names[k])}</b>${S.hearts[k]!=null?`<small>${'♥'.repeat(S.hearts[k])}</small>`:''}</span><i>${S.d.calls[k]?'✓':'📞'}</i></button>`).join('')}</div>`);hook();
    document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c;if(S.d.calls[k])return toast(R.callDone);S.d.calls[k]=1;document.querySelectorAll('[data-c]').forEach(x=>x.disabled=true);sfx('ring');toast(R.calling(catText(T.names[k])));
      setTimeout(()=>{if(!document.querySelector('#ui .ph')){S.d.calls[k]=0;return}const F=S.flags,L=R.calls[k],line=k==='tu'?L[F.paid?1:F.delay?2:0]:L[(G.month+Object.keys(S.d.calls).length)%L.length];say(k,[line],null,()=>phone('call'))},700)});return}
  if(app==='bank'){const owe=!S.flags.paid&&!S.y2;wrap(R.bankT,`<div class="ln"><span>${R.bCash}</span><b>${money(G.cash-estBuy())}</b></div><div class="ln"><span>${R.bDebt}</span><b class="${owe?'neg':'pos'}">${owe?money(DEBT)+' · '+(S.flags.delay?R.bDueApr:R.bDue):R.bPaid}</b></div><div class="ln"><span>${R.bOpex}</span><b>${money(G.opex+(G.opexAdd||0))}</b></div><div class="ln"><span>${R.bInc}</span><b>${incomingN()}</b></div><p class="small">${R.bNote}</p>`);return hook()}
  if(app==='mkt'){wrap(R.mktT,G.prods.filter(p=>p.live<=G.month).map(p=>{const i=G.prods.indexOf(p),d=D.prods[i]||{},you=Math.round((d.price||refPrice(G,p))*(1-(d.promo||0))),mk=refPrice(G,p),df=Math.round((you/mk-1)*100);
      return`<div class="pcard"><b>${pn(p.key)}</b><div class="ln"><span>${R.mYou}</span><b>${money(you)}</b></div><div class="ln"><span>${R.mMkt}</span><b>${money(mk)}</b></div><small class="${df>2?'neg':df<-2?'warnc':'pos'}">${df>2?R.mDear(df):df<-2?R.mCheap(-df):R.mEven}</small></div>`}).join('')+`<p class="small">${R.mNote}</p>`);return hook()}
  if(app==='wx'){const c=cal();wrap(R.wxT,`<p style="font-size:44px;margin:6px 0;text-align:center">${isRainy()?'🌧️':[5,6,7].includes(c)?'☀️':[11,12,1].includes(c)?'🍂':'🌤️'}</p><p>${isRainy()?R.wxRain:[5,6,7].includes(c)?R.wxHot:[10,11,12].includes(c)?R.wxCool:R.wxOk}</p>`);return hook()}
  if(app==='game'){wrap(R.gameT,`<p class="small">${R.gNote}</p><div class="btns"><button class="go" id="g1">${R.gFlap}</button><button class="go" id="g2">${R.gStack}</button></div>`);hook();
    const fin=()=>{UI=false;boost('fun');hud();save()};$('g1').onclick=()=>{closeSheet();flapGame((sc,c)=>{if(c>=15)ach('flap');fin()})};$('g2').onclick=()=>{closeSheet();stackGame(sc=>{if(sc>=1)ach('stack');fin()})};return}}

$('phoneb').onclick=()=>{if(UI||!S)return;phone()};
