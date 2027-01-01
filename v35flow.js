// ===== v3.5 first-week flow, tutorial wording, HUD and summary fixes (owner: flow engineer) =====
// Everything here wraps older functions or overrides text entries; no other file is edited.
const F35={vi:{
  feeM1:'Sàn thông báo: từ tháng 5 này phí hoa hồng cao hơn năm ngoái 2% (đã tính sẵn trong số liệu).',
  khaiWk:(u,n)=>`Mỗi ngày trong game là <b>${u}</b>, có <b>6 ô thời gian</b> (thanh bên phải):<ul><li>Đi lại, trò chuyện: <b>không tốn ô</b></li><li>Làm việc: tốn 1–2 ô</li><li>Hết ô thì về giường ngủ để sang tuần mới. Hết tuần ${n} là chốt tháng.</li></ul>`,
  bedOld:'🛏️ <b>Giường</b>: đi ngủ, xem kết quả tháng',bedNew:'🛏️ <b>Giường</b>: đi ngủ sang tuần mới; hết tuần cuối thì xem kết quả tháng',
  khaiM1:'Tháng đầu shop mới mở nên anh để giá bằng giá thị trường, chưa chạy quảng cáo hay khuyến mãi. Từ tháng sau, sáng đầu mỗi tháng em tự lên kế hoạch: giá, khuyến mãi, quảng cáo.',
  wk1:'1 tuần',wk2:'nửa tháng',
  qSleep:'Về giường ngủ để sang tuần mới',opsSleep:'Ngủ sang tuần mới',apBed:'Tự chạy: xong việc, đi ngủ sang tuần mới',
  helpT:'<b>Thời gian</b>: mỗi tháng có 6 ô.',helpW:(u,n)=>`<b>Thời gian</b>: mỗi ngày trong game là ${u}, có 6 ô; hết tuần ${n} thì chốt tháng.`,
  helpP:'Đầu ngày chỉnh giá và quảng cáo.',helpPW:'Đầu tháng chỉnh giá và quảng cáo (tháng đầu để theo giá thị trường).',
  islOld:'⏳ Hết giờ rồi! Ra bến phà về nhà ngủ chốt tháng.',islNew:'⏳ Hết giờ rồi! Ra bến phà về nhà ngủ, sang tuần mới.',
  mon:m=>'tháng '+m,
  onlNote:(mo,n)=>`Thanh toán ngay hôm nay. Hàng về đầu ${mo} (sau tuần ${n}), nên tháng này chưa bán được.`,
  onlDone:(q,nm,mo,n,w)=>`Đã đặt ${q} hộp ${nm}. Hàng về đầu ${mo}, sau tuần ${n} (giờ đang tuần ${w}).`,
  onlSubOld:'về tháng sau',onlSub:mo=>`về đầu ${mo}`,
  arrived:(q0,d,g)=>`📦 Hàng online đã về: đặt ${q0}, ${d} hộp lỗi/móp khi vận chuyển · +${g} hộp để bán`,
  pickDone:(n,q,r,fl)=>`🚚 Xe đã lấy ${n} đơn`+(r?` · 🌧 mưa nên xe tới trễ: ${r} đơn đã gói phải chờ chuyến tuần sau`:'')+(q?` · ${q} đơn chưa kịp gói, tuần sau mới đi (trễ)`:'')+(!r&&!q?(fl?'':' · đúng hạn hết!'):''),
  pickCourier:(who,n,q,r)=>`🚚 ${who} đã lấy ${n} đơn`+(r?` · 🌧 ${r} đơn đã gói bị kẹt mưa`:'')+(q?` · ${q} đơn chưa gói`:''),
  gate:'🛈 Shop chưa có sản phẩm đăng bán nên chưa có đơn. Về nhà mở laptop đăng sản phẩm là đơn bắt đầu về.',
  sauWait:'Bà Sáu vui lắm, nhưng bà quý mối quen lâu. Tuần sau ghé hỏi thăm tiếp nha.',
  carry:'Đơn tồn từ tuần trước',after:'Về sau giờ xe lấy (đi chuyến tuần sau)',
  cashT:'Tiền mặt thay đổi',stock:'· Nhập hàng',rest:'· Thu chi khác',stockNote:'Tiền nhập hàng chưa phải lỗ: hàng vẫn nằm trong kho để bán.'},
 en:{
  feeM1:'Platform notice: since this May, commission is 2% higher than last year (already in your numbers).',
  khaiWk:(u,n)=>`Each in-game day is <b>${u}</b>, with <b>6 time slots</b> (bar on the right):<ul><li>Walking and talking: <b>free</b></li><li>Work actions: 1–2 slots</li><li>Out of slots? Go to bed to end the week. After week ${n} the month closes.</li></ul>`,
  bedOld:'🛏️ <b>Bed</b>: sleep and see the month\'s results',bedNew:'🛏️ <b>Bed</b>: sleep to end the week; after the last week you see the month\'s results',
  khaiM1:'This first month the shop is brand new, so I\'ve set your price at the market price, with no ads or promos. From next month, each month starts with a plan: price, promos and ads.',
  wk1:'one week',wk2:'half a month',
  qSleep:'Go to bed to end the week',opsSleep:'Sleep to end the week',apBed:'Autopilot: done, going to bed to end the week',
  helpT:'<b>Time</b>: 6 slots per month.',helpW:(u,n)=>`<b>Time</b>: each in-game day is ${u} with 6 slots; after week ${n} the month closes.`,
  helpP:'Each morning set price and ads.',helpPW:'Set price and ads at the start of each month (the first month runs at market price).',
  islOld:'⏳ Out of time! Take the ferry home and sleep to close the month.',islNew:'⏳ Out of time! Take the ferry home and sleep to end the week.',
  mon:m=>['','January','February','March','April','May','June','July','August','September','October','November','December'][m],
  onlNote:(mo,n)=>`You pay today. It arrives at the start of ${mo} (after week ${n}), so it can't sell this month.`,
  onlDone:(q,nm,mo,n,w)=>`Ordered ${q} ${nm}. Arrives at the start of ${mo}, after week ${n} (this is week ${w}).`,
  onlSubOld:'arrives next month',onlSub:mo=>`arrives early ${mo}`,
  arrived:(q0,d,g)=>`📦 Online stock arrived: ${q0} ordered, ${d} faulty or damaged in transit · +${g} to sell`,
  pickDone:(n,q,r,fl)=>`🚚 Courier picked up ${n} orders`+(r?` · 🌧 rain slowed him: ${r} packed orders wait for next week's pickup`:'')+(q?` · ${q} not packed in time, they go next week (late)`:'')+(!r&&!q?(fl?'':' · all on time!'):''),
  pickCourier:(who,n,q,r)=>`🚚 ${who} picked up ${n} orders`+(r?` · 🌧 ${r} packed orders stuck in the rain`:'')+(q?` · ${q} still unpacked`:''),
  gate:'🛈 Your shop has no product listed yet, so no orders. Go home and list it on the laptop to start getting orders.',
  sauWait:'Mrs Sáu enjoyed that, but she warms up to regulars. Drop by for another chat next week.',
  carry:'Left over from last week',after:'Came in after the pickup (go next week)',
  cashT:'Cash change',stock:'· Stock bought',rest:'· Everything else',stockNote:'Money spent on stock isn\'t a loss: the boxes are still on your shelf to sell.'}};
const F5=()=>F35[LANG]||F35.vi;
const wkly35=()=>!!(S&&G&&typeof WPM==='function'&&WPM()>1);
const notLastWk35=()=>wkly35()&&WK()<WPM();
const wkUnit35=l=>WPM()===4?F35[l].wk1:F35[l].wk2;

// ---------- 1. title screen: a language click rebuilds the town signs right away ----------
{const _ss=startScreen;startScreen=function(){const r=_ss.apply(this,arguments);try{if(typeof sgSync==='function'&&MAPS.town&&MAPS.town._sl!==LANG)sgSync()}catch(e){}try{steps35()}catch(e){}return r}}
// ---------- 2. New Game: the sticky step bar covers the gap above it while stuck ----------
function steps35(){const st=$('start'),s=document.querySelector('#startCard .tv-steps');if(!st||!s)return;
  const f=()=>{const bar=document.querySelector('#startCard .tv-steps');if(!bar)return;const pt=parseFloat(getComputedStyle(st).paddingTop)||0,top=bar.getBoundingClientRect().top-st.getBoundingClientRect().top;
    const stuck=st.scrollTop>0&&top<=pt+1;bar.style.boxShadow=stuck?`0 -${Math.ceil(pt)+2}px 0 0 ${getComputedStyle(bar).backgroundColor}`:''};
  if(!st._s35){st._s35=1;st.addEventListener('scroll',f,{passive:true})}f()}

// ---------- 3. the first morning: no plan before the shop exists ----------
// Month 1 starts with Aunt Tư's call, naming the shop and Khải's tutorial. The first plan is skipped (market price,
// no ads, no promo: the defaults), and from month 2 the plan opens every month as before.
const firstPlan35=()=>!!(S&&G&&G.month===1&&!G.hist.length&&!S.y2&&!S.flags.intro);
{const _sm=showMorning;showMorning=function(){const first=firstPlan35();const r=_sm.apply(this,arguments);
  try{if(first&&S.stage==='morning'&&$('sd')&&typeof $('sd').onclick==='function')$('sd').onclick()}catch(e){console.error(e)}return r}}
for(const l of ['vi','en'])if(TX[l].ev&&TX[l].ev.fee)TX[l].ev.fee=F35[l].feeM1;

// ---------- 4. toasts: stay clear of open sheets; ambient world toasts only outdoors; Mom's letter ----------
let AMB35=0,MUTE35=0;
function toastPos35(){const e=$('toast');if(!e)return;const sh=UI&&document.querySelector('#ui .sheet');
  if(!sh||e.style.display==='none'){e.style.top='';e.style.bottom='';return}
  const r=sh.getBoundingClientRect();let hb=0;for(const id of ['hud','quest']){const x=$(id);if(x&&x.offsetHeight&&getComputedStyle(x).display!=='none')hb=Math.max(hb,x.getBoundingClientRect().bottom)}
  const st=document.querySelector('#hud .stats');if(st)hb=Math.max(hb,st.getBoundingClientRect().bottom);
  const h=e.offsetHeight||44;let top=r.top-h-8;if(top<hb+6)top=top>=8?top:hb+6;if(top+h>innerHeight-8)top=Math.max(8,innerHeight-h-8);e.style.top=Math.round(top)+'px';e.style.bottom='auto'}
{const _t=toast;toast=function(s){if(MUTE35)return;if(typeof s==='string'&&notLastWk35()){const a=F35.vi,b=F35.en;if(s===a.islOld)s=a.islNew;else if(s===b.islOld)s=b.islNew}
  const r=_t.call(this,s);try{const e=$('toast');e.dataset.amb=AMB35?'1':'';toastPos35();setTimeout(toastPos35,320)}catch(e){}return r}}
function ambHide35(){const e=$('toast');if(e&&e.dataset.amb==='1'){e.style.display='none';e.dataset.amb=''}}
{const _w=wlSay;wlSay=function(k){try{if(UI||!MAPS[CUR]||!MAPS[CUR].outdoor)return}catch(e){}AMB35=1;try{return _w.apply(this,arguments)}finally{AMB35=0}}}
{const _sm=setMap;setMap=function(){const r=_sm.apply(this,arguments);try{if(!MAPS[CUR]||!MAPS[CUR].outdoor)ambHide35()}catch(e){}return r}}
try{new MutationObserver(()=>{try{if(UI&&document.querySelector('#ui .sheet'))ambHide35();toastPos35();setTimeout(toastPos35,320)}catch(e){}}).observe($('ui'),{childList:true})}catch(e){}
// mailbox rows: the name, the NEW tag and 🎁 sit on one line (the column flexbox stretched NEW into a full-width red bar)
function mrow35(){for(const t of document.querySelectorAll('#ui .mrow .mtx')){if(t.querySelector('.mhd35'))continue;const h=document.createElement('span');h.className='mhd35';
  for(const n of [...t.childNodes]){if(n.nodeType===1&&n.tagName==='SMALL')break;h.appendChild(n)}t.insertBefore(h,t.firstChild)}}
try{new MutationObserver(()=>{try{mrow35()}catch(e){}}).observe($('ui'),{childList:true})}catch(e){}
// the letter already shows "🎁 … · received" after claiming, so the gift toast is not needed on top of it
{const _l=letter;letter=function(){const r=_l.apply(this,arguments);try{const b=$('lg');if(b&&b.onclick){const f=b.onclick;b.onclick=function(){MUTE35=1;try{return f.apply(this,arguments)}finally{MUTE35=0}}}}catch(e){}return r}}

// ---------- 5. "close the month" wording when one day is a week; the quest after a new week ----------
for(const l of ['vi','en']){const L=F35[l];
  if(TX[l].q){const q0=TX[l].q.sleep;Object.defineProperty(TX[l].q,'sleep',{get:()=>notLastWk35()?L.qSleep:q0,configurable:true,enumerable:true})}
  {const b0=TX[l].bedT;Object.defineProperty(TX[l],'bedT',{get:()=>notLastWk35()?WKT[l].bed(WK()+1):b0,configurable:true,enumerable:true})}
  if(V20T[l]&&V20T[l].ops){const o0=V20T[l].ops.sleep;Object.defineProperty(V20T[l].ops,'sleep',{get:()=>notLastWk35()?L.opsSleep:o0,configurable:true,enumerable:true})}
  if(typeof Z18==='object'&&Z18[l]){const z0=Z18[l].apBed;Object.defineProperty(Z18[l],'apBed',{get:()=>notLastWk35()?L.apBed:z0,configurable:true,enumerable:true})}
  {const h0=TX[l].helpBody;if(typeof h0==='string')Object.defineProperty(TX[l],'helpBody',{get:()=>wkly35()?h0.replace(L.helpT,L.helpW(wkUnit35(l),WPM())).replace(L.helpP,L.helpPW):h0,configurable:true,enumerable:true})}
  {const k0=TX[l].khai1;if(typeof k0==='function')TX[l].khai1=function(n){const a=k0.apply(this,arguments).slice();try{
    if(wkly35()){a[1]=L.khaiWk(wkUnit35(l),WPM());if(typeof a[2]==='string')a[2]=a[2].replace(L.bedOld,L.bedNew)}
    if(G&&G.month===1&&!G.hist.length)a.splice(Math.max(1,a.length-1),0,L.khaiM1)}catch(e){}return a}}}
weekHooks.push(()=>{try{if(S.q==='sleep')S.q=S.flags.khai1?'free':S.q}catch(e){}});

// ---------- 6. the Today checklist: nothing is "packed before pickup" before there are orders ----------
{const _o=opsTasks;opsTasks=function(){const t=_o.apply(this,arguments);try{const L=LIVEON()?LOs():null;
  for(const e of t){if(e[0]==='packCut'&&L&&!L.picked&&L.arr===0)e[2]=false;if(e[0]==='pack'&&stockNow()<=0)e[2]=false}}catch(e){}return t}}

// ---------- 7. Bà Sáu: the first visit and a free chat can't both count in the same week ----------
{const _h=heart;heart=function(k,n){try{if(k==='sau'&&(n===undefined||n>0)&&S&&G){const b=S.hearts.sau||0;
    if(b===0)S.sau1W=wkIdx();
    else if(b===1&&S.sau1W===wkIdx()){delete S.flags['hag'+G.month];setTimeout(()=>toast(F5().sauWait),500);return}}}catch(e){}
  return _h.apply(this,arguments)}}

// ---------- 8. + 10. live orders: none before the first listing; rain hits at the pickup itself ----------
const gate35=()=>!!(S&&G&&G.month===1&&!G.hist.length&&!S.y2&&WK()===1&&!(S.d&&S.d.list>=1)&&!(D&&D.focus&&D.focus.list));
let RAIN35=null;
function rainPick35(){if(!wkly35())return 0;const x=wkWx();if(!x.rain||wkFlood()||(S.hearts.tung||0)>=3||S.flags.tungLoyal)return 0;
  try{const P=loProj(),ws=wkWeights();return Math.round(P.sold*(ws[WK()-1]||1/WPM())*.08)}catch(e){return 0}}
// Platform Warehouse orders (v34global: glbFbaOrd(L), cumulative this month) are packed and shipped by the platform,
// so the courier toast only counts the parcels picked up at home: this pickup's share = glbFbaOrd now − at the last pickup.
function fbaNew35(L){try{if(typeof glbFbaOrd!=='function'||!L)return 0;return Math.max(0,glbFbaOrd(L)-(L.fba35||0))}catch(e){return 0}}
{const _lt=loTick;loTick=function(final,wkEnd){
  if(!final&&gate35()){try{if(!LIVEON()||S.stage!=='day')return;const L=LOs();
      if(!L.picked&&dayUsed()>=4){L.picked=1;L.sw=0;L.lw=0;L.bPrev=0}
      if(stockNow()>0&&!S.flags.gate35&&!UI){S.flags.gate35=1;tick(F5().gate,'w')}}catch(e){}return}
  const L=LIVEON()?LOs():null,was=L?L.picked:1;RAIN35=L&&!was?{m:rainPick35(),used:null,fw:null}:null;
  try{return _lt.apply(this,arguments)}finally{try{if(L&&!was&&L.picked&&RAIN35){const fw=RAIN35.fw!=null?RAIN35.fw:Math.min(L.sw||0,fbaNew35(L));
      if(RAIN35.m>0&&S.rain35!==wkIdx()){
        const m=RAIN35.used!=null?RAIN35.used:Math.min(Math.max(0,(L.sw||0)-fw),RAIN35.m);S.rain35=wkIdx();
        if(m>0){L.ship=Math.max(0,L.ship-m);if(typeof L.hs==='number')L.hs=Math.max(0,L.hs-m);L.sw=Math.max(0,(L.sw||0)-m);L.lw=(L.lw||0)+m;L.late1=(L.late1||0)+m;let k=m;for(const o of L.feed){if(k<=0)break;if(o.st==='sh'){o.st='pk';k--}}
          if(RAIN35.used==null)tick(WX3().rainSlow(m),'w')}}
      else if(wkly35()&&wkWx().rain&&!(typeof wkFlood==='function'&&wkFlood()))S.rain35=wkIdx() // QA v3.5: flood weeks keep their own week-end penalty
      try{if(typeof glbFbaOrd==='function')L.fba35=glbFbaOrd(L)}catch(e){}}}catch(e){console.error(e)}RAIN35=null}}}
const pick35=n=>{let fw=0,r=0;if(RAIN35){fw=RAIN35.fw!=null?RAIN35.fw:Math.min(n,fbaNew35(LOs()));RAIN35.fw=fw;if(wkly35()&&RAIN35.m>0){r=Math.min(n-fw,RAIN35.m);RAIN35.used=r}}return{h:n-fw,r}};
for(const l of ['vi','en']){const w=W21[l],L=F35[l],pd=w.pickDone,pc=w.pickCourier;
  w.pickDone=function(n,q){const k=pick35(n);if(!wkly35())return pd.call(this,k.h,q);
    const fl=wkFlood()&&S.floodC==='open';return L.pickDone(k.h-k.r,q,k.r,fl)};
  w.pickCourier=function(who,n,q){const k=pick35(n);if(!wkly35())return pc.call(this,who,k.h,q);return L.pickCourier(who,k.h-k.r,q,k.r)}}
// the week-end rain miss is skipped when the rain already hit at this week's pickup
if(typeof wxWeekEnd==='function'){const _we=wxWeekEnd,nw=function(){if(S&&S.rain35===wkIdx()){const _x=wkWx;wkWx=function(){const r=_x.apply(this,arguments);return Object.assign({},r,{rain:false})};try{return _we.apply(this,arguments)}finally{wkWx=_x}}return _we.apply(this,arguments)};
  const i=weekEndHooks.indexOf(_we);if(i>=0)weekEndHooks[i]=nw;wxWeekEnd=nw}

// ---------- 9. online stock: the full quantity is in transit; faulty units show up on arrival ----------
function tagInc35(p,old,ch,q){for(const o of (p.incoming||[]))if(!old.has(o)&&o.q0==null&&SUP[ch]){o.ch=ch;o.q0=q&&Math.round(q*(1-SUP[ch].defect))===o.q?q:Math.round(o.q/(1-SUP[ch].defect))}}
function wb35(){const k=G.month+'.'+WK();if(!S.wb35||S.wb35.k!==k)S.wb35={k,e0:WK()===1?0:estBuy(),on:0};return S.wb35}
{const _oq=onlineQty;onlineQty=function(i,ch){const _s=say,p=G.prods[i];
  say=function(w,l,cs){if(Array.isArray(cs))cs=cs.map(c=>c&&typeof c.fn==='function'?Object.assign({},c,{fn:function(){const old=new Set(p.incoming||[]),c0=G.cash;const r=c.fn.apply(this,arguments);
    try{const spent=c0-G.cash;let q=0;if(spent>0){const mq=moqOf(p,ch);for(const x of [mq,100,200,500])if(x>=mq&&Math.abs(x*unitCost(G,p,ch,x)-spent)<2){q=x;break}wb35().on+=spent}tagInc35(p,old,ch,q);hud()}catch(e){}return r}}):c);
    return _s.apply(this,[w,l,cs,...[].slice.call(arguments,3)])};
  try{return _oq.apply(this,arguments)}finally{say=_s}}}
{const _pl=play;play=function(s,d){let old=null;try{old=s.prods.map(p=>new Set(p.incoming||[]))}catch(e){}const r=_pl.apply(this,arguments);
  try{if(old)s.prods.forEach((p,i)=>{const o=(d.prods||[])[i]||{},ch=SUP[o.ch]?o.ch:'local';if(ch==='local'||!old[i])return;const q=Math.max(Math.round(o.delta||0),moqOf(p,ch));tagInc35(p,old[i],ch,q)})}catch(e){}return r}}
{const _a=arrive;arrive=function(){let d=0,g=0,q0=0;try{G.prods.forEach(p=>(p.incoming||[]).forEach(o=>{if(o.at<=G.month){g+=o.q;q0+=o.q0||o.q;if(o.q0>o.q)d+=o.q0-o.q}}))}catch(e){}
  const r=_a.apply(this,arguments);if(d>0)setTimeout(()=>toast(F5().arrived(q0,d,g)),650);return r}}
for(const l of ['vi','en']){const L=F35[l],T0=TX[l],n0=T0.onlNote,d0=T0.onlDone,s0=T0.onlSub;
  const mo=()=>L.mon(moy(G.month+1));
  Object.defineProperty(T0,'onlNote',{get:()=>wkly35()?L.onlNote(mo(),WPM()):n0,configurable:true,enumerable:true});
  T0.onlDone=function(q,nm){return wkly35()?L.onlDone(q,nm,mo(),WPM(),WK()):d0.apply(this,arguments)};
  if(s0)for(const ch of Object.keys(s0)){const f=s0[ch];s0[ch]=function(){const t=f.apply(this,arguments);return wkly35()?t.replace(L.onlSubOld,L.onlSub(mo())):t}}}

// ---------- 12. boosts never turn the clock back; the energy bar keeps its real size ----------
// dayUsed() is (maxS−slots)·6/maxS, so +1 slot at night used to move the clock back. After a boost, maxS is rescaled so the
// time of day stays where it was and the remaining slots share the rest of the day. (A mini-game refund, which leaves maxS alone, still undoes its time.)
function todFix35(){if(!S||!G||S.slots==null)return;const k=G.month+'.'+WK()+(S.y2?'y':''),m=S.maxS||6;let h=S.hw35;
  if(!h||h.k!==k){S.hw35={k,u:dayUsed(),m,d:m};return}
  if(m!==h.m){if(m>h.m){h.d+=Math.round(m-h.m);const u=dayUsed();if(u<h.u-1e-9&&S.slots>0){const t=Math.min(h.u,5.6),M=6*S.slots/(6-t);if(M>m)S.maxS=M}}else h.d=Math.round(m);h.m=S.maxS||6}
  h.u=dayUsed()}
{const _hd=hud;hud=function(){try{todFix35()}catch(e){}const r=_hd.apply(this,arguments);try{const h=S&&S.hw35;
  if(h&&Math.abs((S.maxS||6)-h.d)>1e-6&&$('energy')){const d=Math.max(h.d,S.slots);$('energy').innerHTML=`<b>⏳</b><div class="ebar">${Array.from({length:d},(_,i)=>`<i class="${d-1-i>=S.slots?'u':''} e${Math.min(2,Math.floor((S.slots-1)/2))}"></i>`).join('')}</div>`}
  const inc=G.prods.reduce((a,p)=>a+(p.incoming||[]).reduce((b,o)=>b+(o.q0||o.q),0),0),n=incomingN();
  if(inc!==n){for(const s of document.querySelectorAll('#hud small'))if(s.textContent===`(${T.incoming(n)})`)s.textContent=`(${T.incoming(inc)})`}}catch(e){}return r}}

// ---------- 10. + 11. the week card: every order accounted for; stock bought apart from the rest ----------
// endWeek has already moved S.wk on when it calls startWeek, so the week that just ended is WK()−1
{const _sw=startWeek;startWeek=function(prev){try{if(prev&&S&&G){const L=LOs(),a0=S.wA0||{arr:0,ship:0},pk=G.month+'.'+(WK()-1),
      b=S.wb35&&S.wb35.k===pk?S.wb35:{e0:WK()-1===1?0:estBuy(),on:0},eb=estBuy()-(b.e0||0);
    prev.carry35=Math.max(0,(a0.arr||0)-(a0.ship||0));prev.pend35=L?Math.max(0,L.arr-L.ship):0;
    prev.stock35=Math.max(0,b.on+eb);prev.hud35=(prev.cash||0)-eb}
    S.wb35={k:G.month+'.'+WK(),e0:estBuy(),on:0}}catch(e){console.error(e)}
  return _sw.apply(this,arguments)}}
{const _n=nextMonth;nextMonth=function(){const r=_n.apply(this,arguments);try{S.wb35={k:G.month+'.'+WK(),e0:0,on:0}}catch(e){}return r}}
{const _wm=weekMorning;weekMorning=function(prev){const r=_wm.apply(this,arguments);try{if(prev&&prev.hud35!=null){const t=WKX(),X=F5(),box=document.querySelector('#ui .wkm');if(!box)return r;
    const rows=[...box.querySelectorAll('.ln')],find=s=>rows.find(e=>{const sp=e.querySelector('span');return sp&&sp.textContent===s}),ln=(a,b,c)=>{const d=document.createElement('div');d.className='ln '+(c||'');d.innerHTML=`<span>${a}</span><b>${b}</b>`;return d};
    const sg=v=>(v>=0?'+':'−')+money(Math.abs(v)),arrR=find(t.arr),shR=find(t.ship),miR=find(t.miss),caR=find(t.cash);
    if(prev.carry35>0&&arrR)arrR.before(ln(X.carry,fmtN(prev.carry35)));
    const after=Math.max(0,prev.pend35-(prev.miss||0));if(after>0)(miR||shR||arrR||caR).after(ln(X.after,fmtN(after)));
    if(caR){const tot=prev.hud35,stk=prev.stock35,rest=tot+stk;const main=ln(X.cashT,sg(tot),rest>=0?(tot>=0?'pos':''):'neg');caR.replaceWith(main);
      if(stk>0){const a=ln(X.stock,'−'+money(stk)),b=ln(X.rest,sg(rest),rest>=0?'pos':'neg');a.classList.add('sub35');b.classList.add('sub35');main.after(a);a.after(b);
        if(rest>=0||stk>=Math.abs(tot)*.5){const p=document.createElement('p');p.className='small sub35n';p.textContent=X.stockNote;b.after(p)}}}}}catch(e){console.error(e)}return r}}

// ---------- CSS ----------
document.head.insertAdjacentHTML('beforeend',`<style>
.letter .lstamp{display:inline-block;width:auto;max-width:2.4em;line-height:1.15;background:transparent}
.mrow .mhd35{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mrow .mnew{display:inline-block;vertical-align:middle}
#toast{transition:top .12s ease-out;pointer-events:none}
.wkm .ln.sub35{font-size:.92em;opacity:.9;padding-left:10px}.wkm .sub35n{margin:2px 0 6px;opacity:.85}
</style>`);
// PM (v3.5): Mom's first letter arrives on Day 1, before the shop is named
try{const a=MX.vi.L||MX.vi,b=MX.en.L||MX.en;
  if(a&&a.mom1)a.mom1=a.mom1.replace('Mẹ nghe con mở shop online','Mẹ nghe con tính mở shop online');
  if(b&&b.mom1)b.mom1=b.mom1.replace('I heard you opened an online shop','I heard you\'re opening an online shop')}catch(e){}
