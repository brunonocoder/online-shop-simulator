// ---------- mailbox (letters from friends, family, the marketplace) + shop upgrades ----------
const MX={
vi:{box:'Hộp thư',empty:'Hộp thư đang trống. Đầu tháng sau ghé coi lại nha.',claim:'Nhận quà 🎁',back:'◂ Hộp thư',got:'Đã nhận',new:'MỚI',
 from:{mom:'Mẹ',plat:'Ban quản lý sàn',ward:'Tổ dân phố',buyer:'Một khách quen'},
 gift:{cash:v=>`${money(v)} tiền mặt`,sp:v=>`${v} điểm kỹ năng`,pack:v=>`+${v} đơn đóng gói tháng này`,rating:v=>`+${v} điểm shop`},
 L:{
  mom1:'Con thương,\nMẹ nghe con mở shop online, mẹ mừng lắm mà cũng lo. Nhớ ăn uống đầy đủ, đừng thức khuya quá. Mẹ gửi ít tiền đi chợ, con cầm lấy mà xoay xở.\nMẹ',
  chat2:n=>`Chào chủ shop ${n},\nMẹo tuần này: khách nhắn hỏi mà shop trả lời chậm thì khách đi mất. Buổi tối là giờ đông khách nhất. Thử mở <b>Giờ cao điểm</b> trên laptop để trực chat.\nBan quản lý sàn`,
  plat3:n=>`Chào chủ shop ${n},\nKhách tin <b>đánh giá có hình</b> hơn lời quảng cáo. Gói hàng kỹ, kèm một lời cảm ơn nhỏ, khách sẽ dễ để lại đánh giá đẹp.\nBan quản lý sàn`,
  tu1:n=>`${n} ơi,\nCô nhắn hỏi thăm con thôi. Nhớ chừa tiền cho thằng Duy trước, rồi tới 40 triệu của cô dịp Tết nghen. Làm ăn cứ chắc tay, đừng làm liều. Cô tin con.\nCô Tư`,
  s99:'Thông báo: tháng này có Sale 9.9!\nĐơn thường tăng mạnh trong ngày sale. Nhớ chuẩn bị đủ hàng, đủ sức đóng gói, và tính kỹ giá sau giảm còn lời không trước khi đăng ký.\nBan quản lý sàn',
  moon:'Thân mời bà con khu phố,\nĐêm rằm tháng Tám, khu phố có tổ chức rước đèn Trung thu cho mấy nhỏ ngoài sân chung. Nhà mình ai có lồng đèn ông sao nhớ treo trước cửa cho xôm tụ nghen!\nTổ dân phố',
  s1111:'11.11 là ngày sale lớn nhất năm.\nĐơn có thể gấp mấy lần ngày thường. Kiểm tra tồn kho, người đóng gói, và giá sau giảm. Chúc shop bội thu!\nBan quản lý sàn',
  xmas:n=>`Giáng sinh vui vẻ nha ${n}!\nNăm nay chị em mình cày mùa sale đuối thiệt sự. Gửi em tấm thiệp nhỏ, chúc sang năm đơn nổ ầm ầm. Nhớ giữ sức đó!\nVy`,
  tu2:n=>`${n} à,\nTháng sau Tết tới rồi, sáng mùng Một cô ghé thăm nghen. Con thu xếp tiền bạc trước đi, có kẹt gì thì cứ nói thiệt với cô.\nCô Tư`,
  tet:'Con ơi,\nTết này con có sắp xếp về nhà được không? Mẹ nấu nồi bánh tét rồi nè. Mẹ gửi con chút lộc đầu năm, chúc shop con buôn may bán đắt.\nMẹ',
  khai3:n=>`${n} ơi,\nAnh thấy em tiến bộ nhanh lắm. Anh có một suất học thử khoá online, tặng em luôn. Học xong nhớ áp dụng nha.\nKhải`,
  sau2:n=>`${n} nè con,\nBà còn dư mấy xấp thùng carton với mấy cuộn băng keo, gửi qua cho con xài đỡ tốn. Bán đắt hàng nhớ ghé sạp bà lấy mối nghen.\nBà Sáu`,
  tung2:n=>`Gửi shop ${n},\nCảm ơn em lúc nào cũng gói hàng gọn gàng, anh giao đỡ cực. Anh xin được voucher ship của công ty, tặng em.\nTùng`,
  vy2:n=>`Nè ${n},\nBữa trước ngồi nói chuyện vui lắm. Tuy bán chung ngành cạnh tranh thiệt, nhưng nỗi khổ chủ shop thì y chang nhau. Cần gì cứ hú chị nha.\nVy`,
  fan:'Gửi shop,\nMình nhận hàng rồi, gói kỹ lắm, còn có lời cảm ơn viết tay nữa. Mình đã đánh giá 5 sao và giới thiệu cho bạn bè. Cảm ơn shop nhiều!\nMột khách quen',
  late:'Nhắc nhở từ sàn,\nShop có đơn giao trễ gần đây. Giao trễ nhiều sẽ làm tụt điểm shop và ít được đề xuất. Hãy tăng sức đóng gói hoặc thuê người phụ.\nBan quản lý sàn'},
 up:'🛋 Sắm đồ cho shop',upT:'Sắm đồ cho shop',upNote:'Giao trong ngày, không tốn ô thời gian. Hiệu quả là giả định của game, không phải số liệu thật.',own:'Đã có ✓',buy:p=>`Mua · ${p}`,bought:n=>`Đã lắp ${n}!`,
 U:{ring:['Đèn ring light','Ảnh và video sáng đẹp hơn: tỉ lệ chốt đơn +3%'],table:['Bàn đóng gói','Có chỗ gói hàng gọn: +80 đơn đóng gói mỗi tháng'],shelf:['Kệ để hàng','Hàng xếp theo mã, ít lấy nhầm: tỉ lệ hoàn trả −5%'],printer:['Máy in nhãn','In vận đơn một chạm: sức đóng gói +10%']}},
en:{box:'Mailbox',empty:'No letters. Check again early next month.',claim:'Take the gift 🎁',back:'◂ Mailbox',got:'Received',new:'NEW',
 from:{mom:'Mom',plat:'Marketplace team',ward:'Neighbourhood committee',buyer:'A regular customer'},
 gift:{cash:v=>`${money(v)} in cash`,sp:v=>`${v} skill point`,pack:v=>`+${v} packing capacity this month`,rating:v=>`+${v} shop score`},
 L:{
  mom1:'My dear,\nI heard you opened an online shop. I\'m proud, and a little worried. Eat properly and don\'t stay up too late. Here is a little money for groceries.\nMom',
  chat2:n=>`Hello ${n},\nTip of the week: when buyers ask a question and the shop replies slowly, they leave. Evenings are the busiest time. Try <b>Rush Hour</b> on your laptop to answer chats live.\nMarketplace team`,
  plat3:n=>`Hello ${n},\nBuyers trust <b>reviews with photos</b> more than ads. Pack carefully and add a small thank-you note, and buyers are more likely to leave a good review.\nMarketplace team`,
  tu1:n=>`Dear ${n},\nJust checking in. Put Duy's money aside first, then my 40 million by Tết. Take it step by step and don't gamble. I believe in you.\nAunt Tư`,
  s99:'Notice: 9.9 Sale is this month!\nOrders jump on sale day. Prepare enough stock and packing capacity, and check that the discounted price still makes a profit before you join.\nMarketplace team',
  moon:'Dear neighbours,\nOn the full-moon night of the eighth lunar month we will hold a lantern parade for the kids in the square. Hang a star lantern by your door if you have one!\nNeighbourhood committee',
  s1111:'11.11 is the biggest sale of the year.\nOrders can be several times a normal day. Check your stock, your packers and your discounted prices. Good luck!\nMarketplace team',
  xmas:n=>`Merry Christmas, ${n}!\nWe both worked ourselves silly through sale season this year. Here's a card: may next year bring orders by the truckload. Get some rest!\nVy`,
  tu2:n=>`Dear ${n},\nTết is next month. I'll drop by on the first morning. Plan your money ahead, and if things are hard, just tell me honestly.\nAunt Tư`,
  tet:'My dear,\nWill you come home for Tết? I\'ve wrapped the bánh chưng. Here is your lucky money for the new year: may your shop prosper.\nMom',
  khai3:n=>`${n},\nYou're learning fast. I have a free seat in an online course: it's yours. Put it to use!\nKhải`,
  sau2:n=>`${n} dear,\nI have spare cartons and tape. Take them and save a bit. Come buy from me when sales are good!\nMrs Sáu`,
  tung2:n=>`To ${n}'s shop,\nThanks for always packing so neatly, it makes my job easier. I got a shipping voucher from the company, it's for you.\nTùng`,
  vy2:n=>`Hey ${n},\nThat chat the other day was fun. We're rivals in the same category, but the grind is the same. Shout if you need anything.\nVy`,
  fan:'Dear shop,\nMy order arrived, packed so carefully, with a handwritten thank-you too. I left 5 stars and told my friends. Thank you!\nA regular customer',
  late:'A reminder from the marketplace,\nYour shop had late deliveries recently. Many late orders lower your shop score and your visibility. Add packing capacity or hire help.\nMarketplace team'},
 up:'🛋 Upgrade your shop',upT:'Upgrade your shop',upNote:'Same-day delivery, no time slot used. Effects are game assumptions, not real data.',own:'Owned ✓',buy:p=>`Buy · ${p}`,bought:n=>`${n} installed!`,
 U:{ring:['Ring light','Brighter photos and videos: conversion +3%'],table:['Packing table','A proper place to pack: +80 packing capacity a month'],shelf:['Stock shelf','Items sorted by code, fewer wrong picks: returns −5%'],printer:['Label printer','One-tap shipping labels: packing capacity +10%']}}};
const mx=()=>MX[LANG];
// letters: when (checked at the start of each month), sender, optional gift
const MAILS=[
 {id:'mom1',f:'mom',w:()=>G.month===1,g:{cash:3e5}},{id:'chat2',f:'plat',w:()=>G.month===2},{id:'plat3',f:'plat',w:()=>G.month===3},{id:'tu1',f:'tu',w:()=>G.month===3&&!S.y2},
 {id:'s99',f:'plat',w:()=>G.month===5},{id:'moon',f:'ward',w:()=>cal()===9},{id:'s1111',f:'plat',w:()=>G.month===7},{id:'xmas',f:'vy',w:()=>cal()===12},
 {id:'tu2',f:'tu',w:()=>G.month===9&&!S.y2},{id:'tet',f:'mom',w:()=>cal()===2,g:{cash:5e5}},
 {id:'khai3',f:'khai',w:()=>S.hearts.khai>=3,g:{sp:1}},{id:'sau2',f:'sau',w:()=>S.hearts.sau>=2,g:{pack:80}},{id:'tung2',f:'tung',w:()=>S.hearts.tung>=2,g:{cash:3e5}},{id:'vy2',f:'vy',w:()=>S.hearts.vy>=2},
 {id:'fan',f:'buyer',w:()=>G.rating>=85,g:{rating:1}},{id:'late',f:'plat',w:()=>(S.lateMonths||0)>=1}];
const mailUnread=()=>S&&S.mail?S.mail.filter(m=>!m.r).length:0;
function mailCheck(){S.mail=S.mail||[];S.mailSent=S.mailSent||{};let n=0;for(const L of MAILS){if(n>=2)break;if(S.mailSent[L.id])continue;let ok=false;try{ok=L.w()}catch(e){}if(ok){S.mailSent[L.id]=1;S.mail.unshift({id:L.id,r:0,got:0});n++}}
  if(n){setTimeout(()=>{toast(LANG==='vi'?'✉ Có thư mới ở hộp thư trước nhà':'✉ New mail in the box outside your home');sfx('mail')},1400)}}
function mailFrom(L){return mx().from[L.f]||catText(T.names[L.f])||L.f}
function mailBody(id){const b=mx().L[id];return typeof b==='function'?b(S.name):b}
function mailbox(){const M=mx(),list=(S.mail||[]);sfx('mail');if(!list.length)return say(null,[M.empty]);
  sheet(`<p><b>✉ ${M.box}</b></p><div class="mlist">${list.map((m,k)=>{const L=MAILS.find(x=>x.id===m.id);if(!L)return'';const first=mailBody(m.id).split('\n')[1]||'';return`<button class="mrow ${m.r?'':'unread'}" data-m="${k}"><span class="menv">${m.r?'📭':'✉'}</span><span class="mtx"><b>${mailFrom(L)}</b>${m.r?'':` <i class="mnew">${M.new}</i>`}${L.g?(m.got?' 🎁✓':' 🎁'):''}<small>${first.replace(/<[^>]+>/g,'').slice(0,64)}…</small></span></button>`}).join('')}</div><div class="btns"><button class="go" id="mx0">${T.close}</button></div>`);
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{sfx('click');letter(+b.dataset.m)});$('mx0').onclick=()=>{sfx('click');closeSheet()}}
function letter(k){const M=mx(),m=S.mail[k],L=MAILS.find(x=>x.id===m.id),ls=mailBody(m.id).split('\n');m.r=1;sfx('mail');
  const g=L.g?Object.keys(L.g)[0]:null,gt=g?M.gift[g](L.g[g]):'';
  sheet(`<div class="letter"><div class="lstamp">✉</div><p class="lfrom">${LANG==='vi'?'Từ':'From'}: ${mailFrom(L)}</p>${ls.slice(0,-1).map((t,i)=>`<p class="${i?'':'lhi'}">${t}</p>`).join('')}<p class="lsig">${ls[ls.length-1]}</p>${g?`<p class="lgift">🎁 ${gt}${m.got?` · ${M.got}`:''}</p>`:''}</div>
   <div class="btns">${g&&!m.got?`<button class="go" id="lg">${M.claim}</button>`:''}<button id="lb">${M.back}</button></div>`,'panel lettersh');
  if($('lg'))$('lg').onclick=()=>{m.got=1;const v=L.g[g];if(g==='cash'){G.cash+=v;coinBurst($('lg'),8)}else if(g==='sp')G.sp=(G.sp||0)+v;else if(g==='pack')S.d.packBonus+=v;else if(g==='rating')G.rating=Math.min(100,G.rating+v);sfx('cash');hud();save();toast('🎁 '+gt);letter(k)};
  $('lb').onclick=()=>{sfx('click');mailbox()};hud();save()}
// ---------- shop upgrades: show in your room, small explained effects ----------
const UPG={ring:{c:12e5,i:'💡'},table:{c:15e5,i:'🧰'},shelf:{c:9e5,i:'🗄'},printer:{c:2e6,i:'🖨'}};
function roomSync(){ROOMUP=(G&&G.up)||{};MAPS.room=buildRoom();bake(MAPS.room)}
function upgradePanel(){const M=mx();G.up=G.up||{};const free=G.cash-estBuy();
  sheet(`<p><b>${M.upT}</b></p><p class="small">${M.upNote}</p><div class="upg">${Object.keys(UPG).map(k=>{const u=UPG[k],own=!!G.up[k];return`<div class="upc ${own?'own':''}"><span class="upi">${u.i}</span><b>${M.U[k][0]}</b><small>${M.U[k][1]}</small><button class="mini ${own?'':'go'}" data-u="${k}" ${own||free<u.c?'disabled':''}>${own?M.own:M.buy(money(u.c))}</button></div>`}).join('')}</div><div class="btns"><button class="go" id="ux">${T.close}</button></div>`,'panel wide');
  document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,u=UPG[k];if(G.up[k]||G.cash-estBuy()<u.c)return;G.cash-=u.c;G.up[k]=1;roomSync();sfx('cash');toast('🛋 '+M.bought(M.U[k][0]));if(Object.keys(UPG).every(x=>G.up[x]))ach('decor');hud();save();upgradePanel()});
  $('ux').onclick=()=>{sfx('click');closeSheet()}}
