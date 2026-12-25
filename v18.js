// ---------- v1.8: three lenders, intro cutscene, law & tax, auto play, feedback, polish ----------
// Numbers policy: A = source-backed, B = starting value (see claude/oss-v1.8-design.md), C = measured.
const X18={
vi:{
 lend:{tu:'Cô Tư',duy:'Duy',app:'App Vay Nhanh'},
 get lendSub(){return{tu:'gia đình · không lấy lãi',duy:'bạn hùn quán cũ · không lấy lãi',app:`app vay · lãi ${Math.round(diffOf().rate*100)}%/tháng`}},
 bookT:'📒 Sổ nợ',owe:'Còn nợ',due:'Hạn',int:'Lãi đã cộng',done:'Đã trả xong ✓',late:'trễ hẹn',
 dueL:m=>m===10?'Tết (tháng 2)':m===13?'cuối năm':'tháng '+moy(m),
 pay:a=>`Trả ${a}`,payAll:'Trả hết',spare:c=>`Tiền có thể dùng (sau tiền hàng đã đặt): ${c}`,
 bookNote:'Trả sớm khoản vay có lãi sẽ đỡ tốn lãi, nhưng nhớ chừa vốn nhập hàng. Tùy cách bạn xoay dòng tiền.',
 payd:(a,k)=>`Đã trả ${a} cho ${k}.`,cleared:k=>`Xong nợ với ${k}! ✓`,noSpare:'Chưa đủ tiền mặt khả dụng để trả mức này.',
 intNote:(i,o)=>`App Vay Nhanh cộng thêm ${i} tiền lãi. Còn nợ app: ${o}.`,intL:'Lãi vay app (cộng vào nợ)',taxL:'Thuế: hoàn lại / phạt',earlyEnd:m=>`Kết thúc sớm · ${m}`,earlyR:o=>`Bạn dừng lại khi vẫn còn nợ ${o}. Tiền mặt chưa đủ trả hết. Lần sau thử lại nha.`,
 bankDebt:'Tổng nợ còn lại',openBook:'Mở Sổ nợ ›',
 // Duy
 duyRem:'Duy nhắn: "Tháng sau tui cưới rồi nha. Thiệp gửi qua tin nhắn rồi đó. À, 30 triệu hồi hùn quán, nhớ giùm tui."',
 duyDue:(n,o)=>[`${n} ơi, Duy nè.`,'Cuối tháng này tui cưới. Đặt cọc nhà hàng rồi mà vẫn còn thiếu.',`Còn ${o} hồi hùn quán, ${n} xoay giúp tui được không?`],
 duyPay:'Trả Duy đủ',duyPart:a=>`Đưa trước ${a}, phần còn lại hẹn Tết`,duyDelay:'Xin Duy dời tới Tết',
 duyPaid:['Trời, cứu tui rồi!','Đám cưới nhớ tới sớm nha. Ngồi bàn bạn thân.'],duyPartA:['Ừ, vậy cũng đỡ.',`Tết nhớ phần còn lại nha.`],duyDelayA:['…Ừ.','Để tui hỏi mượn thêm bên nhà vợ vậy.'],
 duyLate:(n,o)=>[`${n}, Tết rồi đó.`,`Còn ${o}. Tui không hối, nhưng tui cũng kẹt lắm.`],
 // Tư
 tuRem:(o,c)=>`Cô Tư nhắn: "Sáng mùng 1 Tết (đầu tháng sau) cô ghé chơi nghen. Còn ${o} của cô đó con." Giờ bạn đang có ${c}.`,
 tuVisit:n=>[`${n} ơi, Tết rồi. Cô ghé chơi nè.`,'Cô nghe con trả đủ rồi. Giỏi lắm con.','Lì xì nè. Đầu năm buôn may bán đắt nghen.'],
 tuLate:(n,o)=>[`${n}, cuối tháng 4 rồi đó con.`,`Còn ${o} của cô.`],
 partTu:a=>`Trả trước ${a}, xin thêm thời gian`,
 // app
 appRem:o=>`📱 Vay Nhanh: "Còn 1 tháng tới hạn. Dư nợ hiện tại ${o}. Trả sớm giúp bạn bớt tiền lãi."`,
 appDue:o=>[`📱 Vay Nhanh: "Khoản vay đến hạn trong tháng này. Dư nợ ${o} (gốc + lãi)."`,'"Quá hạn sẽ tính phí phạt 5% trên dư nợ, kèm tin nhắn nhắc mỗi ngày."'],
 appPay:'Trả hết khoản vay',appPart:a=>`Trả trước ${a}, chịu phí quá hạn phần còn lại`,appLate:'Để quá hạn (phí 5%)',
 appPaid:'📱 Vay Nhanh: "Bạn đã tất toán khoản vay. Cảm ơn bạn."',appLateA:f=>`📱 Vay Nhanh: "Khoản vay đã quá hạn. Phí phạt ${f} đã được cộng vào dư nợ."`,
 finalPart:a=>`Trả trước ${a}`,finalNone:'Chưa trả được',
 calls:{duy:['Alo, tui đang đi thử đồ cưới. Bận chút, tối gọi lại nha!','Ê, khi nào rảnh ra quán cũ ngồi không? Giờ người ta bán trà sữa rồi.','Làm ăn ổn không? Có gì cần thì nói tui.']},
 callTu:['Alo con hả? Ăn uống đầy đủ nghen. Cô bận chút.','Cô nghe nói con trả đủ rồi. Giỏi lắm con.','Nhớ giữ lời nghen con. Cô đợi.'],
},
en:{
 lend:{tu:'Aunt Tư',duy:'Duy',app:'Vay Nhanh app'},
 get lendSub(){return{tu:'family · no interest',duy:'old café partner · no interest',app:`loan app · ${Math.round(diffOf().rate*100)}% interest/month`}},
 bookT:'📒 Debt book',owe:'Owed',due:'Due',int:'Interest added',done:'Paid off ✓',late:'late',
 dueL:m=>m===10?'Tết (February)':m===13?'end of year':['','January','February','March','April','May','June','July','August','September','October','November','December'][moy(m)],
 pay:a=>`Pay ${a}`,payAll:'Pay it all',spare:c=>`Cash you can use (after stock already ordered): ${c}`,
 bookNote:'Paying the interest loan early saves interest, but keep cash for stock. There is no single right answer.',
 payd:(a,k)=>`Paid ${a} to ${k}.`,cleared:k=>`Debt to ${k} cleared! ✓`,noSpare:'Not enough spare cash for this.',
 intNote:(i,o)=>`The Vay Nhanh app added ${i} of interest. You owe the app ${o}.`,intL:'Loan app interest (added to debt)',taxL:'Tax: refund / fine',earlyEnd:m=>`Ended early · ${m}`,earlyR:o=>`You stopped while still owing ${o}. Your cash wasn't enough to pay it all. Try again next time.`,
 bankDebt:'Total still owed',openBook:'Open Debt book ›',
 duyRem:'Duy texts: "I get married next month! The invite is in your messages. Oh, and the 30 million from the café, please don\'t forget."',
 duyDue:(n,o)=>[`${n}, it\'s Duy.`,'The wedding is at the end of this month. I paid the restaurant deposit and I\'m still short.',`There\'s ${o} left from the café. Can you help me out?`],
 duyPay:'Pay Duy in full',duyPart:a=>`Give ${a} now, the rest at Tết`,duyDelay:'Ask Duy to wait until Tết',
 duyPaid:['You just saved me!','Come early to the wedding. You\'re at the best-friends table.'],duyPartA:['Okay, that helps.','Don\'t forget the rest at Tết.'],duyDelayA:['…Okay.','I\'ll ask my in-laws for a loan, I guess.'],
 duyLate:(n,o)=>[`${n}, it\'s Tết.`,`There\'s still ${o}. I won\'t push, but I\'m stuck too.`],
 tuRem:(o,c)=>`Aunt Tư texts: "I\'ll visit on Tết morning (start of next month). You still owe me ${o}." You have ${c} now.`,
 tuVisit:n=>[`${n}, it\'s Tết! I came to visit.`,'I heard you paid everything back. I\'m proud of you.','Here\'s a red envelope. May the new year bring good sales.'],
 tuLate:(n,o)=>[`${n}, it\'s the end of April.`,`You still owe me ${o}.`],
 partTu:a=>`Pay ${a} now, ask for more time`,
 appRem:o=>`📱 Vay Nhanh: "1 month until your loan is due. Balance: ${o}. Paying early saves interest."`,
 appDue:o=>[`📱 Vay Nhanh: "Your loan is due this month. Balance ${o} (principal + interest)."`,'"Overdue loans get a 5% late fee on the balance, plus daily reminders."'],
 appPay:'Repay the loan in full',appPart:a=>`Pay ${a} now, take the late fee on the rest`,appLate:'Let it go overdue (5% fee)',
 appPaid:'📱 Vay Nhanh: "Your loan is fully repaid. Thank you."',appLateA:f=>`📱 Vay Nhanh: "Your loan is overdue. A late fee of ${f} was added."`,
 finalPart:a=>`Pay ${a} now`,finalNone:'I can\'t pay yet',
 calls:{duy:['Hey, I\'m trying on the wedding suit. Call you tonight!','Want to sit at the old café sometime? It sells milk tea now.','How\'s business? Tell me if you need anything.']},
 callTu:['Hello dear? Eat properly, okay? I\'m a bit busy.','I heard you paid everything. Well done.','Keep your word, okay? I\'m waiting.'],
}};
const X=()=>X18[LANG];
// lenders: amounts B (keep the old ₫100M total so v1.7 balance holds), app rate B (2%/month), late fee B (5%)
const DEBT0={duy:{amt:30e6,due:8},tu:{amt:40e6,due:10},app:{amt:30e6,due:12,rate:.02}},LATEFEE=.05;
function debtNew(){const o={};for(const k in DEBT0)o[k]={amt:DEBT0[k].amt,paid:0,int:0,due:DEBT0[k].due,late:0};return o}
function debtMigrate(){if(!S)return;if(!S.debts){const F=S.flags;S.debts={tu:{amt:100e6,paid:F.paid?100e6:0,int:0,due:F.delay?12:10,late:F.delay?1:0}};S.legacy=1}}
const owed=k=>{const d=S&&S.debts&&S.debts[k];return d?Math.max(0,d.amt+d.int-d.paid):0};
const owedAll=()=>S&&S.debts?Object.keys(S.debts).reduce((a,k)=>a+owed(k),0):0;
const lname=k=>catText(X().lend[k]);
function debtStatus(){if(!S.debts)return;if(owedAll()<=0){const late=Object.values(S.debts).some(d=>d.late);if(!S.flags.paid)S.flags.paid=late?2:1;else if(late)S.flags.paid=2}}
function payDebt(k,v){v=Math.min(v,owed(k),G.cash);if(v<=0)return 0;G.cash-=v;S.debts[k].paid+=v;sfx('cash');
  if(owed(k)<=0){S.debts[k].doneM=G.month;sfx('great');toast(X().cleared(lname(k)))}else toast(X().payd(money(v),lname(k)));
  debtStatus();hud();save();return v}
function markLate(k){const d=S.debts[k];if(!d||owed(k)<=0)return;d.late=1;if(k==='app'&&!d.fee){d.fee=1;const f=Math.round(owed(k)*diffOf().fee/1e4)*1e4;d.int+=f;return f}return 0}
function debtSettle(){if(!S.debts)return;if(G.pending>0&&!S.early){S.relY=G.pending;G.cash+=G.pending;G.pending=0}const fee=(S.debts.app&&!S.debts.app.fee&&owed('app')>0)?Math.round(owed('app')*diffOf().fee/1e4)*1e4:0,left=owedAll()+fee;if(owedAll()>0&&G.cash>=left)for(const k in S.debts)if(owed(k)>0){markLate(k);G.cash-=owed(k);S.debts[k].paid=S.debts[k].amt+S.debts[k].int}
  S.flags.paid=0;if(owedAll()<=0)S.flags.paid=Object.values(S.debts).some(d=>d.late)?2:1}
// month end: interest on the app loan, charged to the balance (not to cash)
function debtMonthEnd(m,notes){S.intM=0;S.taxM=0;if(S.y2||!S.debts||!S.debts.app)return;const o=owed('app');if(o<=0)return;const i=Math.round(o*diffOf().rate/1e3)*1e3;S.debts.app.int+=i;S.intPaid=(S.intPaid||0)+i;S.intM=i;notes.push(X().intNote(money(i),money(owed('app'))))}
const spare=()=>Math.max(0,G.cash-estBuy());
const partAmt=k=>{const a=Math.floor(Math.min(owed(k)*.5,spare()*.6)/1e6)*1e6;return a>=1e6?a:0};
// due-day scenes. Delays: Duy → Tết, Tư → end of April, app → late fee, settled at year end
function dueScene(k,done){const n=S.name,o=money(owed(k)),full=spare()>=owed(k),pa=partAmt(k),x=X(),d=S.debts[k];
  if(!d||owed(k)<=0){if(k==='tu')return say('tu',x.tuVisit(n),null,()=>{G.cash+=5e5;hud();done()});return done()}
  const final=k!=='app'&&!!d.late,lines=k==='tu'?(d.late?x.tuLate(n,o):T.debt(n,o)):k==='duy'?(d.late?x.duyLate(n,o):x.duyDue(n,o)):x.appDue(o),who=k==='app'?null:k;
  const after=(t,fn)=>()=>{fn&&fn();hud();save();if(t)say(who,Array.isArray(t)?t:[t],null,done);else done()};
  const ch=[{t:(k==='tu'?T.pay:k==='duy'?x.duyPay:x.appPay)+` (${o})`,dis:!full,fn:after(k==='tu'?[T.paid]:k==='duy'?x.duyPaid:x.appPaid,()=>{payDebt(k,owed(k));if(k==='tu')G.cash+=5e5;if(k==='duy')heart('duy',1)})}];
  if(final){if(pa)ch.push({t:x.finalPart(money(pa)),fn:after(null,()=>{payDebt(k,pa);markLate(k)})});ch.push({t:x.finalNone,fn:after(null,()=>markLate(k))})}
  else if(k==='tu'){if(pa)ch.push({t:x.partTu(money(pa)),fn:after([T.delayed],()=>{payDebt('tu',pa);d.late=1;d.due=12;S.flags.delay=1})});ch.push({t:T.delay,fn:after([T.delayed],()=>{d.late=1;d.due=12;S.flags.delay=1})})}
  else if(k==='duy'){if(pa)ch.push({t:x.duyPart(money(pa)),fn:after(x.duyPartA,()=>{payDebt('duy',pa);d.late=1;d.due=10})});ch.push({t:x.duyDelay,fn:after(x.duyDelayA,()=>{d.late=1;d.due=10;heart('duy',-1)})})}
  else{if(pa)ch.push({t:x.appPart(money(pa)),fn:()=>{payDebt('app',pa);const f=markLate('app');say(null,[x.appLateA(money(f))],null,done)}});ch.push({t:x.appLate,fn:()=>{const f=markLate('app');say(null,[x.appLateA(money(f))],null,done)}})}
  say(who,lines,ch)}
// called from beat(); returns true when it opened a scene
function debtBeat(m,once){if(S.y2||!S.debts)return false;const D0=S.debts;
  if(D0.duy){if(m===7&&owed('duy')>0&&once('duyRem')){say(null,[X().duyRem],null,beat);return true}
    if(m===D0.duy.due&&owed('duy')>0&&once('duyDue'+m)){dueScene('duy',beat);return true}}
  if(m===9&&owed('tu')>0&&once('tuJan')){say('tu',[X().tuRem(money(owed('tu')),money(G.cash))],null,beat);return true}
  if(D0.tu&&D0.tu.due===12&&m===12&&owed('tu')>0&&once('tuDue12')){dueScene('tu',beat);return true}
  if(D0.app){if(m===11&&owed('app')>0&&once('appRem')){say(null,[X().appRem(money(owed('app')))],null,beat);return true}
    if(m===12&&owed('app')>0&&once('appDue')){dueScene('app',beat);return true}}
  return false}
// phone: debt book inside the Bank app
function debtBook(back){const x=X(),ks=Object.keys(S.debts||{});
  const rows=ks.map(k=>{const d=S.debts[k],o=owed(k);return`<div class="pcard dcard"><b class="dname">${lname(k)}</b><small class="dsub">${catText(x.lendSub[k]||'')}</small>
    <div class="ln"><span>${x.owe}</span><b class="${o?'neg':'pos'}">${o?money(o):x.done}</b></div>${o?`<div class="ln"><span>${x.due}</span><b>${x.dueL(d.due)}${d.late?' · '+x.late:''}</b></div>`:''}${d.int?`<div class="ln"><span>${x.int}</span><b>${money(d.int)}</b></div>`:''}
    ${o&&!S.y2?`<div class="dbtns">${[5e6,10e6].filter(v=>v<o).map(v=>`<button class="mini" data-pk="${k}" data-pv="${v}">${x.pay(money(v))}</button>`).join('')}<button class="mini" data-pk="${k}" data-pv="all">${x.payAll}</button></div>`:''}</div>`}).join('');
  sheet(`<div class="ph"><div class="phh"><button class="mini" id="phb">${lx().back}</button><b>${x.bookT}</b></div><div class="phbody"><p class="small">${x.spare(money(spare()))}</p>${rows}<p class="small">${x.bookNote}</p></div><div class="phhome"><i></i></div></div>`,'phonesh');
  $('phb').onclick=()=>back?back():phone('bank');
  document.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const k=b.dataset.pk,v=b.dataset.pv==='all'?owed(k):+b.dataset.pv;if(spare()<Math.min(v,owed(k)))return toast(x.noSpare);payDebt(k,Math.min(v,owed(k)));debtBook(back)})}
function bankApp(){const R=lx(),x=X(),o=owedAll();
  sheet(`<div class="ph"><div class="phh"><button class="mini" id="phb">${R.back}</button><b>${R.bankT}</b></div><div class="phbody"><div class="ln"><span>${R.bCash}</span><b>${money(G.cash-estBuy())}</b></div>
   <div class="ln"><span>${x.bankDebt}</span><b class="${o?'neg':'pos'}">${o?money(o):R.bPaid}</b></div>${S.debts&&!S.y2?`<button class="go" id="dbk" style="width:100%;margin:6px 0">${x.openBook}</button>`:''}
   <div class="ln"><span>${R.bOpex}</span><b>${money(G.opex+(G.opexAdd||0))}</b></div><div class="ln"><span>${R.bInc}</span><b>${incomingN()}</b></div><p class="small">${R.bNote}</p></div><div class="phhome"><i></i></div></div>`,'phonesh');
  $('phb').onclick=()=>phone();if($('dbk'))$('dbk').onclick=()=>{sfx('click');debtBook()}}
// Duy: a new character (phone + due scenes)
LOOKS.duy={skin:'#e3a97e',hair:'#2b1b14',style:'short',top:'#4f7fa8',bot:'#3a3a44',shoe:'#2a2522',pst:'swept',outfit:'shirt',sst:'swept',glasses:1,gframe:'#2a2a2a'};
FR.duy=frames(LOOKS.duy);PORT.duy=drawPortrait(LOOKS.duy);PORTX.duy={n:PORT.duy,h:drawPortrait(LOOKS.duy,'h'),s:drawPortrait(LOOKS.duy,'s'),a:drawPortrait(LOOKS.duy,'a')};
TX.vi.names.duy='Duy';TX.en.names.duy='Duy';TX.vi.lab.duy='Duy';TX.en.lab.duy='Duy';
for(const L of['vi','en']){Object.assign(LX[L].calls,X18[L].calls);LX[L].calls.tu=X18[L].callTu}
document.head.insertAdjacentHTML('beforeend',`<style>
.dcard{padding:8px 10px}.dcard .dname{display:block;font-size:19px;font-weight:400;color:#7a2e1a}.dcard .dsub{display:block;opacity:.75;margin-bottom:2px;font-size:13px}
.dbtns{display:flex;gap:4px;margin-top:4px}.dbtns button{flex:1;padding:6px 2px;font-size:15px;margin:0}
</style>`);
// ---------- intro cutscene (≈40 s, auto-advance, tap = next line, skip) ----------
const CUTX={vi:[
 ['Tháng 4. Quán cà phê nhỏ của bạn đóng cửa sau 11 tháng.','Cuối tuần thì đông, trong tuần thì vắng. Tiền mặt bằng 18 triệu một tháng vẫn phải trả đều.','Sang lại quán được 100 triệu. 150 triệu tiền dành dụm thì mất trắng.'],
 ['Còn lại cuốn sổ này.','Tiền mở quán đâu phải của riêng mình: Cô Tư, Duy, và một cái app vay trên điện thoại.','Một trăm triệu tiền mặt. Một trăm triệu tiền nợ.'],
 ['Đêm đó, anh Khải nhắn tin.','"Cô Tư kể chuyện quán rồi. Hồi trước anh quản lý shop cho sàn mấy năm. Quán đóng chưa phải là hết đường."','"Có 100 triệu thì đừng thuê mặt bằng nữa. Bán online đi. Mai ghé quán anh đầu phố."'],
 ['Tháng 5.','Một căn phòng thuê, một cái laptop cũ, và 12 tháng để trả hết nợ.']],
en:[
 ['April. Your little café closes after 11 months.','Busy on weekends, empty on weekdays. The ₫18 million rent was due every month anyway.','You sold the lease and the machines for ₫100 million. Your ₫150 million of savings is gone.'],
 ['What\'s left is this notebook.','The café wasn\'t only your money: Aunt Tư, your friend Duy, and a loan app on your phone.','₫100 million in cash. ₫100 million in debt.'],
 ['That night, Khải sends a message.','"Aunt Tư told me about the café. I managed seller accounts for the marketplace for years. A closed café isn\'t the end."','"With ₫100 million, don\'t rent a shopfront again. Sell online. Come to my café tomorrow."'],
 ['May.','A rented room, an old laptop, and 12 months to pay everyone back.']]};
const LEDR={vi:['QUÁN CŨ','Mặt bằng 18tr×11','Máy, bàn 95tr','Sang quán +100tr','Tiết kiệm: 0'],en:['THE CAFÉ','Rent 18M × 11','Machines 95M','Lease sold +100M','Savings: 0']};
const LEDG={vi:['SỔ NỢ','Cô Tư ..... 40tr','Duy ....... 30tr','Vay Nhanh . 30tr','  lãi 2%/tháng','TỔNG ..... 100tr'],en:['DEBT BOOK','Aunt Tư ... 40M','Duy ....... 30M','Vay Nhanh . 30M','  2% a month','TOTAL .... 100M']};
function cutscene(done){const W=320,H=180,box=document.createElement('div');box.id='cut';
  box.innerHTML=`<canvas id="cutc" width="${W*2}" height="${H*2}"></canvas><div id="cutcap"></div><div class="cutbar"><button class="mini" id="cutauto">⏩ Auto</button><button class="mini" id="cutskip">${LANG==='vi'?'Bỏ qua ⏭':'Skip ⏭'}</button></div>`;
  document.body.appendChild(box);UI=true;const c=$('cutc'),x=c.getContext('2d'),cap=$('cutcap'),S_=CUTX[LANG];let sc=0,li=0,t0=performance.now(),lt=t0,auto=true,end=false;
  const show=()=>{cap.style.opacity=0;setTimeout(()=>{cap.textContent=S_[sc][li];cap.style.opacity=1},120);lt=performance.now()};
  const next=()=>{li++;if(li>=S_[sc].length){li=0;sc++;t0=performance.now();if(sc>=S_.length)return finish()}show()};
  const finish=()=>{if(end)return;end=true;box.style.opacity=0;setTimeout(()=>{box.remove();UI=false;done()},400)};
  $('cutskip').onclick=e=>{e.stopPropagation();sfx('click');track('cutskip',{sc});finish()};
  $('cutauto').onclick=e=>{e.stopPropagation();auto=!auto;$('cutauto').style.opacity=auto?1:.5};
  box.onclick=()=>{if(!end)next()};show();try{sfx('rain')}catch(e){}
  const P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a|0,b|0,w|0,h|0)};
  function rain(t,n,a){x.fillStyle=`rgba(180,205,255,${a})`;for(let i=0;i<n;i++){const X=(i*53.3+t*.03)%W,Y=(i*97+t*.32)%H;x.fillRect(X-Y*.15,Y,1,5)}}
  function s0(t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141a2e');g.addColorStop(1,'#252a3e');x.fillStyle=g;x.fillRect(0,0,W,H);
    for(let i=0;i<8;i++)P(i*42-6,40+((i*37)%30),36,120,'#1b2033');for(let i=0;i<14;i++)if((i*7)%3)P(8+i*23,60+((i*13)%40),3,4,'#e8c86a55');
    P(66,36,188,116,'#5a3d2e');P(66,36,188,4,'#6e4b38');P(84,42,152,14,'#2e211a');x.font='9px Pixel';x.fillStyle='#7a6248';x.textAlign='center';x.fillText(LANG==='vi'?'CÀ PHÊ GÓC NHỎ':'LITTLE CORNER CAFÉ',160,52);
    for(let i=0;i<19;i++)P(70+i*10,58,10,10,i%2?'#e8d8b8':'#b84a3a');for(let i=0;i<19;i++){x.fillStyle=i%2?'#e8d8b8':'#b84a3a';x.beginPath();x.arc(75+i*10,68,5,0,Math.PI);x.fill()}
    P(100,72,120,80,'#120e0c');P(112,118,10,20,'#2a201a');P(108,116,18,3,'#2a201a');P(190,112,12,26,'#2a201a');
    const sh=Math.min(56,t/40);for(let y=0;y<sh;y+=3){P(100,72+y,120,2,'#7d838d');P(100,74+y,120,1,'#5d626b')}P(100,72+sh,120,3,'#4a4f57');
    if(sh>=56){P(146,104,30,18,'#f2efe6');x.font='6px Pixel';x.fillStyle='#c0392b';x.fillText(LANG==='vi'?'SANG QUÁN':'FOR LEASE',161,112);P(150,116,22,1,'#888');P(150,119,16,1,'#888')}
    P(0,152,W,28,'#2c3040');for(let i=0;i<10;i++)P(i*36+((t/60)%36),165+(i%3)*4,18,1,'#3e4560');
    const fl=Math.sin(t/90)>.93?.35:1;P(30,60,3,92,'#3b3f4a');P(26,56,14,5,'#3b3f4a');const lg=x.createRadialGradient(33,64,0,33,64,60*fl);lg.addColorStop(0,'rgba(255,214,120,.55)');lg.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=lg;x.fillRect(0,0,120,180);P(29,61,8,3,`rgba(255,230,150,${fl})`);P(26,158,14,2,`rgba(255,214,120,${.35*fl})`);
    const fr=FR.me||FR.m;if(fr)x.drawImage(fr[1][0],154,124,16,33);P(150,157,24,2,'rgba(0,0,0,.35)');rain(t,130,.55);for(let i=0;i<12;i++){const k=(t/100+i*7)%10;if(k<2)P((i*61)%W,154+(i%4)*6,3,1,'rgba(200,220,255,.6)')}}
  function s1(t){P(0,0,W,H,'#3b2518');for(let i=0;i<12;i++)P(0,i*16+((i*5)%7),W,1,'#4a3020');P(58,16,206,150,'#1e140e');P(60,14,100,150,'#f3ead2');P(160,14,100,150,'#efe4c8');P(159,14,2,150,'#c9b890');
    for(let y=34;y<160;y+=12){P(64,y,92,1,'#c5d3e6');P(164,y,92,1,'#c5d3e6')}P(76,14,1,150,'#e3a0a0');
    const L=LEDG[LANG].map(t=>t.replace('2%',Math.round(diffOf().rate*100)+'%')),cps=36,total=Math.floor(t/1000*cps);let used=0,px=0,py=0;x.textAlign='left';
    L.forEach((s,i)=>{const n=Math.max(0,Math.min(s.length,total-used));used+=s.length+6;if(!n)return;const yy=i===0?30:i<5?46+i*14:126;x.font=i===0?'9px Pixel':'8px Pixel';x.fillStyle=i===5?'#8a1f1f':'#2b2f5a';const str=s.slice(0,n);
      if(i===0){x.textAlign='center';x.fillText(str,110,yy);x.textAlign='left'}else x.fillText(str,82,yy);px=82+x.measureText(str).width;py=yy;if(i===4)P(82,112,70,1,'#2b2f5a')});
    if(used<=total+6&&total>0){x.strokeStyle='#c0392b';x.lineWidth=1.5;x.beginPath();x.ellipse(116,123,44,9,0,0,Math.min(1,(total-used+6)/30)*7);x.stroke()}
    const R_=LEDR[LANG];let u2=used;R_.forEach((s,i)=>{const n=Math.max(0,Math.min(s.length,total-u2));u2+=s.length+4;if(!n)return;x.font='8px Pixel';x.fillStyle=i===4?'#8a1f1f':'#5d5d6a';x.textAlign=i?'left':'center';const str=s.slice(0,n);x.fillText(str,i?168:210,i?54+i*14:30);if(i){px=168+x.measureText(str).width;py=54+i*14}});x.textAlign='left';
    x.save();x.translate(px+4,py-6);x.rotate(.6);P(0,-2,26,4,'#e8b84a');P(26,-2,4,4,'#f0d2b0');P(-3,-2,3,4,'#d77');x.restore();x.textAlign='center'}
  function s2(t){P(0,0,W,H,'#0f1220');P(240,20,50,40,'#26304e');P(264,20,2,40,'#0f1220');P(240,39,50,2,'#0f1220');x.fillStyle='rgba(170,190,255,.12)';x.beginPath();x.moveTo(240,60);x.lineTo(290,60);x.lineTo(250,180);x.lineTo(170,180);x.fill();
    const gl=x.createRadialGradient(160,90,0,160,90,110);gl.addColorStop(0,'rgba(120,170,255,.28)');gl.addColorStop(1,'rgba(120,170,255,0)');x.fillStyle=gl;x.fillRect(0,0,W,H);
    P(118,22,84,148,'#111');P(122,28,76,134,'#eef2f7');P(122,28,76,16,'#2f6fb5');if(PORT.khai)x.drawImage(PORT.khai,125,30,12,12);x.font='7px Pixel';x.fillStyle='#fff';x.textAlign='left';x.fillText(LANG==='vi'?'Anh Khải':'Khải',140,39);
    const nb=Math.min(3,Math.floor(t/2600)+1);for(let i=0;i<nb;i++){const y=50+i*34,h=26;P(126,y,60,h,'#dfe6ef');for(let k=0;k<3;k++)P(130,y+5+k*7,(k===2?30:50),3,'#9aa7b8')}
    if(nb<3&&Math.floor(t/400)%2)for(let k=0;k<3;k++)P(130+k*6,52+nb*34,3,3,'#9aa7b8');
    P(104,120,22,50,'#d9a37c');P(194,120,22,50,'#d9a37c');P(104,120,22,6,'#c48c66');P(194,120,22,6,'#c48c66');x.textAlign='center'}
  function s3(t){const k=Math.min(1,t/5000),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgb(${120+90*k},${140+70*k},${190+40*k})`);g.addColorStop(1,`rgb(${240},${180+40*k},${150+50*k})`);x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#ffe9a8';x.beginPath();x.arc(240,150-60*k,16,0,7);x.fill();
    for(let i=0;i<9;i++){const h=50+((i*29)%40),X=i*38-10;P(X,H-h,34,h,'#6d4c5a');P(X-2,H-h-4,38,5,'#8a3a3a');for(let j=0;j<3;j++)P(X+6+j*9,H-h+10,4,5,(i+j)%2?'#ffd98a':'#4a3440')}
    for(let i=0;i<4;i++){const bx=(t/30+i*70)%(W+40)-20,by=40+i*9+Math.sin(t/200+i)*3,f=Math.sin(t/90+i)>0?-1:1;P(bx,by,2,2,'#2a2a33');P(bx-3,by+f,3,1,'#2a2a33');P(bx+2,by+f,3,1,'#2a2a33')}}
  const SC=[s0,s1,s2,s3];
  function loop(ts){if(end||!document.body.contains(box))return;const t=ts-t0;x.setTransform(2,0,0,2,0,0);x.imageSmoothingEnabled=false;SC[Math.min(sc,3)](t);
    if(auto){const ln=S_[sc]&&S_[sc][li];if(ln&&ts-lt>2400+ln.length*45)next()}requestAnimationFrame(loop)}requestAnimationFrame(loop)}
document.head.insertAdjacentHTML('beforeend',`<style>
#cut{position:fixed;inset:0;z-index:80;background:#0a0810;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .4s;cursor:pointer}
#cutc{width:min(96vw,150vh,960px);image-rendering:pixelated;border:3px solid #3a2a1e;border-radius:6px}
#cutcap{max-width:min(92vw,760px);min-height:4.2em;margin-top:14px;color:#f4ead5;font:16px/1.5 "Body",system-ui,sans-serif;text-align:center;transition:opacity .25s;padding:0 10px}
.cutbar{position:absolute;top:10px;right:10px;display:flex;gap:6px}
</style>`);
// ---------- story beats from real seller stories (anonymized) + law & tax ----------
const Y18={vi:{
 idv:['📢 Sàn thông báo: Luật Thương mại điện tử có hiệu lực từ 1/7/2026. Sàn phải xác minh danh tính người bán.','Xác minh CCCD và quét khuôn mặt trong tháng này. Shop chưa xác minh sẽ bị giảm hiển thị.'],
 idvCh:['Xác minh ngay (chụp CCCD, quét mặt)','Để sau'],idvOk:'Đã xác minh danh tính. Shop hiển thị bình thường.',idvLater:'Shop đang bị giảm hiển thị. Vào laptop để xác minh.',idvLap:'🪪 Xác minh danh tính người bán',
 fee3k:['Em nghe chưa? Sàn thu thêm phí hạ tầng 3 ngàn mỗi đơn từ tháng này.','Anh bán bút bi, sổ tay, toàn đồ dưới 50 ngàn. Đơn 20 ngàn lời có 2 ngàn, trừ 3 ngàn là lỗ.','Tăng giá thì khách qua shop khác. Ba ngàn nghe nhỏ, chứ nhân lên mấy ngàn đơn là bay cả chục triệu.'],
 fee3kN:(p,a,b)=>`Lãi mỗi đơn ${p} của bạn: ${a} → ${b}. Phí cố định mỗi đơn đè nặng nhất lên hàng giá rẻ.`,
 instr:['⭐⭐ Khách đánh giá: "Dùng không được, phí tiền."','Bạn đọc lại tin nhắn: khách chưa đọc hướng dẫn in trên hộp.','Bạn báo sàn. Sàn trả lời: "Shop vui lòng tự trao đổi với khách để được cập nhật đánh giá."'],
 instrCh:['Nhắn khách, gửi video hướng dẫn · 1 ô','In thẻ hướng dẫn bỏ vào mỗi đơn (+₫300/đơn)','Kệ, khách sai mà'],
 instrA:['Khách xem video, xin lỗi và sửa thành 4★.','Khách đã xem nhưng không trả lời. Đánh giá vẫn để đó.'],instrB:'Từ giờ mỗi đơn có thẻ hướng dẫn. Ít khách dùng sai, ít đơn hoàn hơn.',instrC:'Đánh giá 2★ nằm ngay đầu trang. Điểm shop −2.',
 vidTip:'Anh Tùng ghé lấy hàng, nghe chuyện thì nói: "Quay video lúc đóng gói đi em. Lỡ khách tráo hàng hoàn thì còn có bằng chứng."',vidCh:['Mua giá đỡ, quay video mỗi đơn (₫300k)','Để sau'],vidOk:'Từ giờ mỗi đơn đều có video đóng gói.',
 origin:['📢 Sàn kiểm tra nguồn gốc hàng: shop cần nộp hóa đơn nhập hàng.'],originBad:'Lô hàng "giống y hãng" của bạn không có hóa đơn. Sản phẩm bị hạn chế hiển thị tháng này, thêm 1 điểm phạt.',originOk:'Bạn gửi hóa đơn nhập hàng. Sàn duyệt ngay, shop được gắn nhãn "Nguồn gốc rõ ràng".',
 hang:['Em thấy chưa, hết sale là đơn rớt cái rụp.','Khách quen giờ toàn đợi mã. Để giá gốc là không ai mua.','Năm ngoái chị bán lời có 2–3%, cứ tưởng đông khách là ổn. Tới lúc sàn tăng phí là lỗ liền.','Giảm sâu hai tháng liền là tự dạy khách chờ giảm giá đó em.'],hangN:'Tháng này khách mua giá gốc ít hơn khoảng 15%.',
 hangOk:['Hết sale là đơn chị rớt cái rụp. Khách quen giờ toàn đợi mã.','Em không xả giá sâu là khôn đó. Giảm sâu hai tháng liền là tự dạy khách chờ giảm giá.'],
 swap:['📦 Một đơn hoàn về. Mở ra thì không phải hàng của bạn: một hộp cũ, đã dùng gần hết.'],swapWin:'Bạn gửi video đóng gói cho sàn. Sàn xử bạn đúng, tiền hàng được trả lại.',swapLose:c=>`Không có video đóng gói nên sàn không đủ căn cứ. Bạn mất ${c} (hàng + phí hoàn).`,
 vat:(a,b)=>[`📢 Từ 1/1/2027, thuế GTGT trở lại 10%. Mức giảm còn 8% chỉ áp dụng tới hết 31/12/2026 (Nghị quyết 204/2025/QH15).`,`Phí sàn đã gồm VAT nên phí sàn + thanh toán của bạn tăng nhẹ: ${a} → ${b} doanh thu.`],
 taxN:(r)=>[`🧾 Đầu năm rồi. Doanh thu năm ngoái của shop: ${r}.`,'Hộ kinh doanh doanh thu ≤ ₫1 tỷ/năm không phải nộp thuế GTGT, TNCN. Nhưng sàn vẫn giữ 1,5% mỗi đơn.','Nộp thông báo doanh thu trên laptop trong tháng 1 (hạn thật: 1/2/2027) để được hoàn lại số đã bị giữ.'],
 taxBrand:'🧾 Shop của bạn giờ là công ty, nên khai và nộp thuế theo kiểu doanh nghiệp. Không có khoản hoàn 1,5% như hộ kinh doanh.',
 taxLap:'🧾 Nộp thông báo doanh thu năm',taxDone:(a)=>`Đã nộp. Khoản hoàn ${a} sẽ về tài khoản khi chốt tháng.`,taxOver:'Đã nộp. Doanh thu trên ₫1 tỷ nên không được hoàn.',
 taxRef:a=>`Hoàn thuế ${a} đã về tài khoản.`,taxLate:f=>`Bạn chưa nộp thông báo doanh thu đúng hạn. Phạt chậm nộp ${f} (số đơn giản hóa trong game). Vẫn nộp được để lấy lại tiền hoàn.`,
 newsT:'📰 Tin luật & sàn',newsReal:'Ngoài đời thật',newsMean:'Với shop của bạn',newsNote:'Thông tin cập nhật tới 24/12/2026 và đã được đơn giản hóa trong game. Không phải tư vấn pháp lý hay thuế: hãy đọc văn bản gốc hoặc hỏi cơ quan thuế.',
 news:[['01/07/2025','Sàn khấu trừ thuế thay người bán','Sàn giữ 1% thuế GTGT + 0,5% thuế TNCN trên mỗi đơn của hộ, cá nhân kinh doanh.','Trong game: 1,5% doanh thu bị giữ mỗi tháng.','Nghị định 117/2025/NĐ-CP'],
  ['2025','Phí sàn tăng, thêm phí hạ tầng ₫3.000/đơn','Người bán hàng giá rẻ bị ảnh hưởng nặng nhất: phí cố định mỗi đơn ăn hết phần lời.','Trong game: từ tháng 8, mỗi đơn tốn thêm ₫3.000.','Đại biểu Nhân dân, 6/2025'],
  ['01/07/2026','Luật Thương mại điện tử có hiệu lực','Sàn phải định danh người bán và chịu trách nhiệm nếu để lọt hàng giả.','Trong game: xác minh danh tính (tháng 6), kiểm tra nguồn gốc hàng (tháng 11).','Luật 122/2025/QH15'],
  ['2026','Hộ doanh thu ≤ ₫1 tỷ/năm không nộp GTGT, TNCN','Nộp thông báo doanh thu năm trước 1/2/2027 để được hoàn số thuế sàn đã giữ.','Trong game: nộp ở laptop trong tháng 1.','Nghị định 68/2026, sửa đổi bởi 141/2026'],
  ['31/12/2026','Hết giảm thuế GTGT 8%','Từ 1/1/2027 thuế GTGT về lại 10% nếu không gia hạn. Phí sàn (đã gồm VAT) tăng nhẹ.','Trong game: từ tháng 1, phí sàn ×1,10/1,08.','Nghị quyết 204/2025/QH15; VOV 21/12/2026']]},
en:{
 idv:['📢 Platform notice: the E-commerce Law took effect on 1 July 2026. Platforms must verify every seller\'s identity.','Verify your ID card and face this month. Unverified shops get less visibility.'],
 idvCh:['Verify now (ID photo, face scan)','Later'],idvOk:'Identity verified. Your shop shows normally.',idvLater:'Your shop has reduced visibility. Verify on the laptop.',idvLap:'🪪 Verify seller identity',
 fee3k:['Did you hear? The platform adds a ₫3,000 "infrastructure fee" to every order from this month.','I sell pens and notebooks, all under ₫50k. A ₫20k order makes me ₫2k. Minus ₫3k, I lose money.','If I raise prices, buyers go elsewhere. A few thousand sounds small. Times a few thousand orders, it\'s millions.'],
 fee3kN:(p,a,b)=>`Your profit per ${p} order: ${a} → ${b}. A fixed fee per order hurts cheap products the most.`,
 instr:['⭐⭐ A buyer writes: "Doesn\'t work. Waste of money."','You check the chat: the buyer never read the instructions on the box.','You report it. The platform replies: "Please talk to the buyer about updating their review."'],
 instrCh:['Message the buyer with a how-to video · 1 slot','Add an instruction card to every order (+₫300/order)','Ignore it, the buyer was wrong'],
 instrA:['The buyer watches, apologises and changes it to 4★.','The buyer saw it but didn\'t reply. The review stays.'],instrB:'Every order now has an instruction card. Fewer buyers use it wrong, fewer returns.',instrC:'The 2★ review sits at the top of your page. Rating −2.',
 vidTip:'Tùng drops by for pickups and hears the story: "Film yourself packing each order. If a buyer swaps a return, you have proof."',vidCh:['Buy a phone stand, film every order (₫300k)','Later'],vidOk:'Every order now has a packing video.',
 origin:['📢 The platform checks product origin: send your purchase invoices.'],originBad:'Your "looks just like the brand" batch has no invoice. The product is limited this month, plus 1 penalty point.',originOk:'You send your purchase invoices. Approved at once, and your shop gets a "Verified source" label.',
 hang:['See? The sale ends and orders drop off a cliff.','Regulars wait for vouchers now. At full price nobody buys.','Last year I sold at a 2–3% margin and thought busy meant fine. When fees went up, I lost money.','Two months of deep discounts teaches buyers to wait for discounts.'],hangN:'This month about 15% fewer buyers pay full price.',
 hangOk:['The sale ends and my orders drop off a cliff. Regulars wait for vouchers now.','Smart of you not to slash prices. Two months of deep discounts teaches buyers to wait.'],
 swap:['📦 A return comes back. Inside is not your product: an old box, almost used up.'],swapWin:'You send your packing video. The platform rules for you and refunds the item.',swapLose:c=>`No packing video, so the platform can\'t decide for you. You lose ${c} (item + return shipping).`,
 vat:(a,b)=>['📢 From 1 January 2027, VAT goes back to 10%. The cut to 8% only ran until 31 December 2026 (Resolution 204/2025/QH15).',`Platform fees include VAT, so your fees go up a little: ${a} → ${b} of sales.`],
 taxN:(r)=>[`🧾 New year. Your shop\'s revenue last year: ${r}.`,'Household businesses with revenue ≤ ₫1B a year pay no VAT or personal income tax. But the platform still kept 1.5% of every order.','File your revenue notice on the laptop in January (real deadline: 1 Feb 2027) to get that money back.'],
 taxBrand:'🧾 Your shop is a company now, so it files taxes as a business. There is no 1.5% refund like for household businesses.',
 taxLap:'🧾 File the yearly revenue notice',taxDone:a=>`Filed. Your ${a} refund arrives when the month closes.`,taxOver:'Filed. Revenue was over ₫1B, so there is no refund.',
 taxRef:a=>`Tax refund of ${a} received.`,taxLate:f=>`You missed the revenue notice deadline. Late fine ${f} (a simplified number in the game). You can still file to get the refund.`,
 newsT:'📰 Law & platform news',newsReal:'In real life',newsMean:'For your shop',newsNote:'Information current as of 24 Dec 2026 and simplified for the game. Not legal or tax advice: read the official text or ask the tax office.',
 news:[['1 Jul 2025','Platforms withhold tax for sellers','The platform keeps 1% VAT + 0.5% personal income tax from every order of household and individual sellers.','In the game: 1.5% of revenue is withheld every month.','Decree 117/2025/ND-CP'],
  ['2025','Higher fees and a ₫3,000 per-order fee','Sellers of cheap products are hit hardest: a fixed fee per order eats the whole margin.','In the game: from August, each order costs ₫3,000 more.','Đại biểu Nhân dân, Jun 2025'],
  ['1 Jul 2026','The E-commerce Law takes effect','Platforms must identify sellers and are liable if they let fake goods through.','In the game: ID verification (June), product origin check (November).','Law 122/2025/QH15'],
  ['2026','Households ≤ ₫1B a year pay no VAT or PIT','File last year\'s revenue notice before 1 Feb 2027 to reclaim the tax the platform withheld.','In the game: file on the laptop in January.','Decree 68/2026, amended by 141/2026'],
  ['31 Dec 2026','The 8% VAT cut ends','From 1 Jan 2027 VAT returns to 10% unless extended. Platform fees (VAT included) rise a little.','In the game: from January, fees ×1.10/1.08.','Resolution 204/2025/QH15; VOV, 21 Dec 2026']]}};
const Y=()=>Y18[LANG];
const VATF=1.10/1.08,ORDFEE=3000,CARDFEE=300,TAXFINE=1e6; // VATF: A (fees quoted VAT-inclusive); ORDFEE: A (real fee size); CARDFEE, TAXFINE: B
const pct=v=>(Math.round(v*1000)/10).toLocaleString(LANG==='vi'?'vi-VN':'en-US')+'%';
const perOrder=()=>{const p=P0(),d=D.prods[0]||{};return unit(G,p,(d.price||refPrice(G,p))*(1-(d.promo||0)),0,false,{}).contrib};
function storyBeat18(m,once){if(S.y2||G.mode!=='story')return false;const y=Y();
  if(m===2&&once('idvN')){say(null,y.idv,[{t:y.idvCh[0],fn:()=>{S.flags.idv=1;toast(y.idvOk);beat()}},{t:y.idvCh[1],fn:()=>{S.flags.idvLate=1;G.mods.push({until:99,org:.8,idv:1});toast(y.idvLater);beat()}}]);return true}
  if(m===4&&once('fee3k')){const a=perOrder();G.ordFee=(G.ordFee||0)+ORDFEE;const b=perOrder();say('p2',y.fee3k,null,()=>say(null,[y.fee3kN(pn(P0().key),money(a),money(b))],null,beat));return true}
  if(m===6&&once('instr')){say(null,y.instr,[{t:y.instrCh[0],dis:S.slots<1,fn:()=>{if(!use(1))return beat();const win=Math.random()<.6;if(win)G.rating=Math.min(100,G.rating+1);say(null,[y.instrA[win?0:1]],null,vidTip)}},
    {t:y.instrCh[1],fn:()=>{G.ordFee=(G.ordFee||0)+CARDFEE;G.card=1;say(null,[y.instrB],null,vidTip)}},{t:y.instrCh[2],fn:()=>{G.rating=Math.max(0,G.rating-2);say(null,[y.instrC],null,vidTip)}}]);return true}
  if(m===7&&once('origin')){const bad=!!S.flags.copy;if(bad){G.mods.push({until:m,org:.75});G.pen+=1}else G.rating=Math.min(100,G.rating+1);say(null,[...y.origin,bad?y.originBad:y.originOk],null,beat);return true}
  if(m===8&&once('hangover')){const bad=(S.deepN||0)>=2;if(bad)G.mods.push({until:m,org:.85});say('vy',bad?y.hang:y.hangOk,null,()=>bad?say(null,[y.hangN],null,beat):beat());return true}
  if(m===9&&once('vat10')){const p=P0(),f=()=>unit(G,p,refPrice(G,p),0,false,{}).feeRate,a=f();G.vatF=VATF;say(null,y.vat(pct(a),pct(f())),null,beat);return true}
  if(m===9&&S.taxY&&once('taxN')){say(null,G.setup==='brand'?[y.taxBrand]:y.taxN(money(S.taxY.rev)),null,beat);return true}
  if(m===11&&once('swap')){const c=P0().cost+30000;if(S.flags.packVid){G.rating=Math.min(100,G.rating+1);say(null,[...y.swap,y.swapWin],null,beat)}else{G.cash-=c;hud();say(null,[...y.swap,y.swapLose(money(c))],null,vidTip)}return true}
  return false}
function vidTip(){if(S.flags.packVid)return beat();const y=Y();say('tung',[y.vidTip],[{t:y.vidCh[0],dis:G.cash<3e5,fn:()=>{G.cash-=3e5;S.flags.packVid=1;hud();toast(y.vidOk);beat()}},{t:y.vidCh[1],fn:beat}])}
// laptop extras: ID verification, tax filing
function v18Lap(o){const y=Y();if(S.flags.idvLate&&!S.flags.idv)o.unshift({t:'⚠ '+y.idvLap,fn:()=>{S.flags.idv=1;G.mods.forEach(md=>{if(md.idv)md.until=G.month-1});sfx('coin');toast(y.idvOk)}});
  if(S.taxY&&!S.taxY.filed&&G.setup!=='brand'&&moy(G.month)>=1&&moy(G.month)<=4)o.unshift({t:'🧾 '+y.taxLap.slice(2)+' · 1 ô'.replace('ô',LANG==='vi'?'ô':'slot'),fn:()=>{if(!use(1))return;S.taxY.filed=G.month;sfx('coin');toast(S.taxY.rev<=K.TAXFREE?y.taxDone(money(S.taxY.tax)):y.taxOver);save()}})}
// month end: calendar-year revenue for the tax notice, refunds, fines, deep-discount streak
function v18MonthEnd(m,notes,r){const y=Y();if(G.mode!=='story')return;
  const deep=(D.join&&D.disc>=.15)||(D.prods||[]).some(p=>p&&(p.promo||0)>=.15);S.deepN=deep?(S.deepN||0)+1:0;
  S.calRev=(S.calRev||0)+(r.netSales||0);S.calTax=(S.calTax||0)+(r.tax||0);
  if(S.taxY&&S.taxY.filed===m&&!S.taxY.paid&&S.taxY.rev<=K.TAXFREE&&!S.taxY.brand){S.taxY.paid=1;G.cash+=S.taxY.tax;S.taxM=(S.taxM||0)+S.taxY.tax;notes.push(y.taxRef(money(S.taxY.tax)))}
  if(S.taxY&&!S.taxY.filed&&!S.taxY.fine&&!S.y2&&moy(m)===1&&!S.taxY.brand){S.taxY.fine=1;G.cash-=TAXFINE;S.taxM=(S.taxM||0)-TAXFINE;notes.push(y.taxLate(money(TAXFINE)))}
  if(moy(m)===12){S.taxY={rev:S.calRev,tax:S.calTax,filed:0,y:Math.ceil(m/12),brand:G.setup==='brand'};S.calRev=0;S.calTax=0}}
function newsApp(){const y=Y(),R=lx();sheet(`<div class="ph"><div class="phh"><button class="mini" id="phb">${R.back}</button><b>${y.newsT}</b></div><div class="phbody">${y.news.map(n=>`<div class="pcard nws"><small class="ndate">${n[0]} · ${y.newsReal}</small><b class="nt">${n[1]}</b><p class="small">${n[2]}</p><p class="small"><b>${y.newsMean}:</b> ${n[3]}</p><small class="nsrc">${n[4]}</small></div>`).join('')}<p class="small">${y.newsNote}</p></div><div class="phhome"><i></i></div></div>`,'phonesh');$('phb').onclick=()=>phone()}
LX.vi.apps.news='Tin luật';LX.en.apps.news='News';
document.head.insertAdjacentHTML('beforeend',`<style>.nws{padding:8px 10px}.nws .ndate{display:block;opacity:.7;font-size:13px}.nws .nt{display:block;font-size:19px;margin:2px 0;font-weight:400;color:#7a2e1a}.nws .small{font-size:15px}.nws .nsrc{display:block;opacity:.6;font-size:12px;font-style:italic}</style>`);
// ---------- auto play: auto-advance dialogue, autopilot day, title-screen demo ----------
const Z18={vi:{autoDay:'⏭ Để ngày tự chạy',apStop:'⏹ Dừng tự chạy',apBuy:(q,n)=>`Tự chạy: nhập ${q} ${n} ở chợ sỉ`,apList:'Tự chạy: tối ưu trang sản phẩm',apVid:'Tự chạy: quay video sản phẩm',apPack:'Tự chạy: đóng gói đơn',apBed:'Tự chạy: xong việc, đi ngủ chốt tháng',apOff:'Đã dừng tự chạy. Bạn điều khiển tiếp nha.',apNote:'Tự chạy làm việc cơ bản, không chơi mini-game nên ít điểm thưởng hơn tự làm. Giá và quảng cáo vẫn theo kế hoạch của bạn.'},
 en:{autoDay:'⏭ Let the day play itself',apStop:'⏹ Stop autopilot',apBuy:(q,n)=>`Autopilot: buying ${q} ${n} at the wholesale market`,apList:'Autopilot: improving the product page',apVid:'Autopilot: filming a product video',apPack:'Autopilot: packing orders',apBed:'Autopilot: done, going to bed to close the month',apOff:'Autopilot stopped. You\'re in control.',apNote:'Autopilot does the basic tasks and skips mini-games, so it earns fewer bonuses than playing yourself. Prices and ads follow your plan.'}};
const Z=()=>Z18[LANG];
let AUTO_D=false,autoT=0;try{AUTO_D=localStorage.getItem('oss1-auto')==='1'}catch(e){}
function autoHook(ln,hasCh){clearTimeout(autoT);const d=document.querySelector('#ui .dtext');if(!d)return;
  const nx=$('nx'),arm=()=>{clearTimeout(autoT);if(!nx||hasCh)return;const n=String(ln).replace(/<[^>]+>/g,'').length;autoT=setTimeout(()=>{if(AUTO_D&&document.body.contains(nx))nx.click()},1300+n*42)};
  d.insertAdjacentHTML('afterbegin',`<button class="autob${AUTO_D?' on':''}" title="Auto" aria-label="Auto">⏩</button>`);
  d.querySelector('.autob').onclick=e=>{e.stopPropagation();AUTO_D=!AUTO_D;try{localStorage.setItem('oss1-auto',AUTO_D?'1':'0')}catch(x){}e.currentTarget.classList.toggle('on',AUTO_D);sfx('tick');track('autodlg',{on:AUTO_D?1:0});if(AUTO_D)arm();else clearTimeout(autoT)};
  if(AUTO_D)arm()}
let AP=0;
function apWalk(id,cb){const it=allItems().find(i=>i.id===id&&(!i.npc||here(i.npc)));if(!it)return cb(false);let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(tm);cb(true)};const tm=setTimeout(()=>{if(AP)fin()},15000);goTo(Object.assign({},it,{fn:fin}))}
function apStopBtn(on){let b=$('apStop');if(on&&!b){document.body.insertAdjacentHTML('beforeend',`<button id="apStop">${Z().apStop}</button>`);b=$('apStop');b.onclick=()=>apEnd(true)}if(!on&&b)b.remove()}
function apEnd(user){AP=0;apStopBtn(false);try{path=null;pending=null;PEND=null}catch(e){}if(user)toast(Z().apOff)}
function autoDay(){if(AP)return;AP=1;apStopBtn(true);track('autoday',{m:G.month});const z=Z(),rec=G.hist[G.hist.length-1],sold=k=>{if(!rec)return 0;const r=(rec.rows||[]).find(q=>q.key===k);return r?r.sold:(rec.sold||0)/Math.max(1,G.prods.length)};
  const st=[];
  if(here('sau'))G.prods.forEach((p,i)=>{if(p.live>G.month||!D.prods[i]||ISLP_KEYS.includes(p.key))return;const est=Math.max(40,Math.round(sold(p.key)*1.15)),cur=Math.max(0,D.prods[i].delta),have=p.stock+cur;if(have>=est)return;
    st.push(['sau',()=>{let q=Math.ceil((est-have)/50)*50;while(q>0){const tot=cur+q,add=tot*unitCost(G,p,'local',tot)-(cur>0?cur*unitCost(G,p,'local',cur):0);if(G.cash-estBuy()>=add)break;q-=50}
      if(q>0&&use(1)){D.prods[i].delta=cur+q;D.prods[i].ch='local';sfx('cash');toast(z.apBuy(q,pn(p.key)));if(S.q==='buy')S.q='list'}}])});
  st.push(['desk',()=>{if(!S.d.list&&S.slots>2&&use(1)){if(!D.focus.list)D.focus.list=1;else D.prods.forEach(p=>p.seo=true);S.d.list++;if(S.q==='list')S.q='pack';toast(z.apList)}
    if(S.slots>2&&stockNow()>0&&S.d.video<3&&use(1)){if(!D.focus.media)D.focus.media=1;else D.prods[0].video=Math.min(2,(D.prods[0].video||0)+1);S.d.video++;toast(z.apVid)}hud()}]);
  st.push(['box',()=>{const est=Math.round(lastSold()*1.1+10);let n=0;while(S.slots>0&&(packCap()<est||n===0)&&use(1)){S.d.pack++;n++}if(n){sfx('tape');toast(z.apPack);if(S.q==='pack')S.q='sleep'}hud()}]);
  st.push(['desk',()=>{let n=0;while(S.slots>0&&stockNow()>0&&S.d.video<3&&use(1)){if(!D.focus.media)D.focus.media=1;else D.prods[0].video=Math.min(2,(D.prods[0].video||0)+1);S.d.video++;n++}if(n)toast(z.apVid);hud()},()=>S.slots>0&&S.d.video<3&&stockNow()>0]);
  let i=0;const next=()=>{if(!AP)return;if(i>=st.length||S.slots<=0){toast(z.apBed);return apWalk('bed',()=>{if(!AP)return;apEnd();closeMonthR()})}const [id,fn,cond]=st[i++];if(cond&&!cond())return next();apWalk(id,ok=>{if(!AP)return;if(ok)fn();setTimeout(next,650)})};
  toast(z.apNote);setTimeout(next,400)}
let DEMO=null;
function demoStart(){if(S||DEMO)return;try{setMap('town',3,11,2);DEMO={d:1}}catch(e){DEMO=null}$('start').classList.add('demo')}
function demoTick(dt){if(!DEMO)return;if(S){DEMO=null;$('start').classList.remove('demo');return}const m=MP(),W=m.W*TS;PL.x+=DEMO.d*dt*16;if(PL.x>W-VW/2-8)DEMO.d=-1;if(PL.x<VW/2+8)DEMO.d=1}
// ---------- feedback: anonymous survey + playtest log ----------
const FEEDBACK_URL='';// paste a Tally form link here (hidden fields: fun, learn, hard, rec, note, m, end, ord, lang, dev, v)
const GH_ISSUES='https://github.com/brunonocoder/online-shop-simulator/issues/new';
const F18={vi:{btn:'💬 Góp ý cho game (1 phút)',t:'Góp ý ẩn danh',q1:'Chơi có vui không?',q2:'Bạn có học được gì mới về bán hàng online không?',q2o:['Có','Một chút','Không'],q3:'Chỗ nào khó hiểu nhất?',q3o:['Tiền & nợ','Giá, phí, lãi mỗi đơn','Đi lại, tìm chỗ','Không biết làm gì tiếp','Chữ nhiều quá','Không có'],q4:'Bạn có giới thiệu game cho bạn bè không?',q4o:['Chắc chắn','Có thể','Không'],q5:'Một điều bạn muốn đổi (không bắt buộc)',send:'Gửi góp ý',copy:'Đã chép câu trả lời. Dán vào tin nhắn gửi người làm game nha. Cảm ơn bạn!',gh:'Hoặc gửi qua GitHub',thx:'Cảm ơn bạn! Mở trang góp ý để bấm gửi.',note:'Không thu thập tên hay thông tin cá nhân. Chỉ gửi câu trả lời và vài số liệu ván chơi (tháng, kết thúc, số đơn).',pt:'📋 Số liệu playtest',ptT:'Số liệu playtest (máy này)',ptCopy:'Chép số liệu',ptClear:'Xóa',ptNote:'Dùng khi bạn ngồi xem người khác chơi: ghi lại hành vi, không phải ý kiến.'},
 en:{btn:'💬 Give feedback (1 min)',t:'Anonymous feedback',q1:'Was it fun?',q2:'Did you learn something new about selling online?',q2o:['Yes','A little','No'],q3:'What was most confusing?',q3o:['Money & debts','Prices, fees, profit per order','Getting around','Not knowing what to do next','Too much text','Nothing'],q4:'Would you recommend it to a friend?',q4o:['Definitely','Maybe','No'],q5:'One thing you would change (optional)',send:'Send feedback',copy:'Answers copied. Paste them in a message to the developer. Thank you!',gh:'Or send it on GitHub',thx:'Thank you! The feedback page opens so you can press send.',note:'No names or personal data. Only your answers and a few game numbers (month, ending, orders).',pt:'📋 Playtest stats',ptT:'Playtest stats (this device)',ptCopy:'Copy stats',ptClear:'Clear',ptNote:'Use it when you watch someone play: it records behaviour, not opinions.'}};
const FB=()=>F18[LANG];
const PT=/playtest/.test(location.search+location.hash);
function ptLog(e,d){if(!PT)return;try{const a=JSON.parse(localStorage.getItem('oss1-pt')||'[]');a.push({t:Date.now(),e,m:G?G.month:0,...(d||{})});if(a.length>3000)a.splice(0,a.length-3000);localStorage.setItem('oss1-pt',JSON.stringify(a))}catch(x){}}
function ptStats(){let a=[];try{a=JSON.parse(localStorage.getItem('oss1-pt')||'[]')}catch(e){}const runs=[];let cur=null;for(const v of a){if(v.e==='start'){cur={t0:v.t,ev:[]};runs.push(cur)}if(cur)cur.ev.push(v)}
  return runs.map((r,i)=>{const ev=r.ev,last=ev[ev.length-1],mins=((last.t-r.t0)/6e4).toFixed(1),cnt=k=>ev.filter(v=>v.e===k).length,mo=Math.max(...ev.map(v=>v.m||0)),firstAct=ev.find(v=>v.e==='act');
   return{run:i+1,minutes:+mins,monthReached:mo,minPerMonth:mo?+(mins/mo).toFixed(1):0,help:cnt('help'),phone:cnt('phone'),idle45s:cnt('idle'),cutsceneSkipped:cnt('cutskip')?'scene '+((ev.find(v=>v.e==='cutskip')||{}).sc+1):'no',autoDialog:cnt('autodlg'),autoDay:cnt('autoday'),firstActionSec:firstAct?Math.round((firstAct.t-r.t0)/1000):null,ending:(ev.find(v=>v.e==='ending')||{}).k||'—',survey:cnt('survey')}})}
function ptPanel(){const f=FB(),s=ptStats(),keys=s.length?Object.keys(s[0]):[];sheet(`<div class="dtext"><p><b>${f.ptT}</b></p><p class="small">${f.ptNote}</p><div style="overflow:auto"><table class="cmp"><tr>${keys.map(k=>`<th>${k}</th>`).join('')}</tr>${s.map(r=>`<tr>${keys.map(k=>`<td>${r[k]}</td>`).join('')}</tr>`).join('')}</table></div>
  <div class="btns"><button class="go" id="ptc">${f.ptCopy}</button><button id="ptx">${f.ptClear}</button><button id="ptb">${T.close}</button></div></div>`,'dlg');
  $('ptc').onclick=()=>{const tx=[keys.join('\t'),...s.map(r=>keys.map(k=>r[k]).join('\t'))].join('\n');try{navigator.clipboard.writeText(tx).catch(()=>{})}catch(e){}toast('✓')};$('ptx').onclick=()=>{try{localStorage.removeItem('oss1-pt')}catch(e){}closeSheet()};$('ptb').onclick=closeSheet}
function survey(from){const f=FB(),A={fun:0,learn:'',hard:'',rec:''},ui=$('ui'),z0=ui.style.zIndex,done=()=>{closeSheet();ui.style.zIndex=z0};if(from==='ending')ui.style.zIndex='30';
  const grp=(id,opts)=>`<div class="sgrp" data-g="${id}">${opts.map((o,i)=>`<button class="sopt" data-v="${i}">${o}</button>`).join('')}</div>`;
  sheet(`<div class="dtext survey"><p><b>${f.t}</b></p><p class="sq">${f.q1}</p>${grp('fun',['1','2','3','4','5'])}<p class="sq">${f.q2}</p>${grp('learn',f.q2o)}<p class="sq">${f.q3}</p>${grp('hard',f.q3o)}<p class="sq">${f.q4}</p>${grp('rec',f.q4o)}
   <p class="sq">${f.q5}</p><textarea id="snote" maxlength="400" rows="2"></textarea><p class="small">${f.note}</p><div class="btns"><button class="go" id="ssend" disabled>${f.send}</button><button id="sx">${T.close}</button></div></div>`,'dlg');
  document.querySelectorAll('.sgrp').forEach(g=>g.querySelectorAll('.sopt').forEach(b=>b.onclick=()=>{g.querySelectorAll('.sopt').forEach(x=>x.classList.remove('on'));b.classList.add('on');const k=g.dataset.g,v=+b.dataset.v;A[k]=k==='fun'?v+1:k==='learn'?['yes','some','no'][v]:k==='rec'?['yes','maybe','no'][v]:f.q3o[v];sfx('tick');$('ssend').disabled=!(A.fun&&A.learn&&A.hard&&A.rec)}));
  $('sx').onclick=done;
  $('ssend').onclick=()=>{const ord=G?G.hist.reduce((a,h)=>a+h.sold,0):0,ctx={m:G?G.month:0,end:S&&S.ending||'',ord,lang:LANG,dev:matchMedia('(pointer:coarse)').matches?'phone':'desktop',v:'1.8',from},note=$('snote').value.trim().slice(0,400),all={...A,note,...ctx};
    track('survey',{fun:A.fun,rec:A.rec});ptLog('survey',{fun:A.fun});
    if(FEEDBACK_URL){window.open(FEEDBACK_URL+(FEEDBACK_URL.includes('?')?'&':'?')+new URLSearchParams(all).toString(),'_blank','noopener');done();toast(f.thx);return}
    const tx=Object.entries(all).map(([k,v])=>`${k}: ${v}`).join('\n');try{navigator.clipboard.writeText('Online Shop Simulator feedback\n'+tx).catch(()=>{})}catch(e){}
    sheet(`<div class="dtext"><p>${f.copy}</p><pre class="fbtx">${tx.replace(/</g,'&lt;')}</pre><div class="btns"><a class="go" id="sgh" href="${GH_ISSUES}?${new URLSearchParams({title:'Feedback v1.8: fun '+A.fun+'/5',body:tx}).toString()}" target="_blank" rel="noopener">${f.gh}</a><button id="sx2">${T.ok}</button></div></div>`,'dlg');$('sx2').onclick=done}}
// wrap analytics + a few entry points so the playtest log sees them
{const _t=track;track=function(n,d){ptLog(n,d);return _t(n,d)}}
{const _p=phone;phone=function(a){if(!a)ptLog('phone');return _p(a)}}
{const _h=showHelp;showHelp=function(){ptLog('help');return _h()}}
let lastIn=performance.now(),idleLogged=false,firstAct=false;
addEventListener('pointerdown',()=>{lastIn=performance.now();idleLogged=false},true);addEventListener('keydown',()=>{lastIn=performance.now();idleLogged=false},true);
// ---------- polish: blink, pond sparkle, seasonal leaves/petals, lamp flicker ----------
function blink18(e,R2,bob,ts){if(e.dir!==0||e.k==='veh')return;const sd=(e.k.charCodeAt(0)||0)*311+e.k.length*977,ph=(ts+sd)%3900;if(ph>140)return;const L=e.k==='me'?((S&&S.look)||LOOKS[(S&&S.g)||'m']):LOOKS[e.k];if(!L||!L.skin)return;
  const o=(e.f===1||e.f===2)?1:0,X=e.x-8-camX,Y=e.y-32-camY+bob;cx.fillStyle=L.skin;cx.fillRect(R2(X+5),R2(Y+8+o),R2(2),R2(2));cx.fillRect(R2(X+9),R2(Y+8+o),R2(2),R2(2));cx.fillStyle='#2b1d14';cx.fillRect(R2(X+5),R2(Y+9+o),R2(2),R2(.7));cx.fillRect(R2(X+9),R2(Y+9+o),R2(2),R2(.7))}
const lampF=(lx,ts)=>{const k=Math.sin(ts/61+lx)*Math.sin(ts/103+lx*.7);return k>.9?.5:1};
let WT=null,WTm=null;
function drawFX18(ts){if(!MP().outdoor)return;const m=MP(),R2=v=>Math.round(v*SC);
  if(WTm!==m){WTm=m;WT=[];for(let y=0;y<m.H;y++)for(let x=0;x<m.W;x++)if(m.g[y]&&m.g[y][x]==='w')WT.push([x,y])}
  for(const[x,y]of WT){for(let k=0;k<2;k++){const s=(x*73+y*151+k*37)%97,ph=Math.sin(ts/(420+s*3)+s);if(ph<.82)continue;const px=x*TS+3+(s*7)%10-camX,py=y*TS+3+(s*11)%10-camY;cx.fillStyle=`rgba(255,255,255,${((ph-.82)*4).toFixed(2)})`;cx.fillRect(R2(px),R2(py),R2(2),R2(.8));cx.fillRect(R2(px+.6),R2(py-.6),R2(.8),R2(2))}}
  if(!G)return;const c=calM(),leaf=c===11||c===12,pet=c===1||c===2;if(!leaf&&!pet)return;
  for(let i=0;i<16;i++){const sp=.018+(i%5)*.004,t=ts*sp/16,X=((i*97.3+t*9)%(VW+20))-10,Y=((i*53.1+t*22)%(VH+20))-10,sw=Math.sin(ts/600+i)*4;
    cx.fillStyle=pet?(i%3?'#f2c21c':'#ffe27a'):(i%3?'#c8823a':'#a8642a');cx.fillRect(R2(X+sw),R2(Y),R2(pet?2:2.5),R2(pet?2:1.5));if(!pet)cx.fillRect(R2(X+sw+.8),R2(Y-.8),R2(1),R2(1))}}
// main v1.8 ticker: title demo, idle log
let t18=performance.now();(function tick18(ts){const dt=Math.min(.05,(ts-t18)/1000||0);t18=ts;try{demoTick(dt);if(PT&&S&&!UI&&!idleLogged&&ts-lastIn>45000){idleLogged=true;ptLog('idle')}}catch(e){}requestAnimationFrame(tick18)})(performance.now());
document.head.insertAdjacentHTML('beforeend',`<style>
.autob{float:right;margin:-4px -4px 4px 8px;padding:2px 8px;font-size:15px;opacity:.55;background:#efe0bd;border-radius:6px}.autob.on{opacity:1;background:#ffd35c;box-shadow:0 0 0 2px #e8a54b}
#apStop{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:9;background:#c0392b;color:#fff;border:3px solid #3a2a1e;border-radius:10px;padding:8px 14px;font-size:15px}
#start.demo{background:rgba(14,10,22,.32)}#start.demo .card{box-shadow:0 10px 40px #0008}
.survey .sq{margin:10px 0 4px;font-size:16px}.sgrp{display:flex;flex-wrap:wrap;gap:4px}.sopt{flex:1 1 auto;padding:6px 8px;margin:0;font-size:14px}.sopt.on{background:#ffd35c;box-shadow:0 0 0 2px #e8a54b}
.survey textarea{width:100%;box-sizing:border-box;font:15px "Body",system-ui;border:2px solid #c9a06a;border-radius:6px;padding:6px;background:#fffaf0}
.fbtx{white-space:pre-wrap;background:#fffaf0;border:2px dashed #c9a06a;padding:8px;font-size:13px;max-height:160px;overflow:auto}
</style>`);
if(!S)demoStart();
