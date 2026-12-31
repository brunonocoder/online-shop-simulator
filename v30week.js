// ===== v3.0 weekly days: 1 in-game day = 1 week (pace 4), or half a month (2), or a month (1, classic) =====
// The money engine still settles once a month (play() at the end of the last week). Weeks spread the month's
// orders, pickups, exceptions and weather; growth actions stay once a month, chores (packing, restock, people) are weekly.
const PACE_KEY='oss1-pace';
function paceDefault(){try{const v=+localStorage.getItem(PACE_KEY);if([1,2,4].includes(v))return v}catch(e){}return 4}
function WPM(){if(!S)return 1;if(![1,2,4].includes(S.wpm)){const old=G&&G.hist&&G.hist.length&&S.wk==null;S.wpm=old?1:paceDefault();if(old&&S.wpm!==paceDefault())S.wpmNext=paceDefault()}return S.wpm}
const WK=()=>Math.min(WPM(),Math.max(1,S&&S.wk||1));
const WKT={vi:{wk:n=>'Tuần '+n,wkOf:(n,m)=>`Tuần ${n}/${m}`,bed:(n)=>`Đi ngủ, sang tuần ${n}?`,bedLast:'Đi ngủ và chốt tháng?',noTimeW:'Hết giờ tuần này rồi. Về giường ngủ để sang tuần mới.',
   mornT:(w,m)=>`Tuần ${w} · ${m}`,last:'Tuần trước',arr:'Đơn mới',ship:'Đã giao shipper',miss:'Lỡ chuyến lấy hàng',cash:'Tiền mặt',thisW:'Tuần này',go:'Bắt đầu tuần',
   sale:d=>`📣 Sale ${d} rơi vào tuần này: đơn dồn về nhiều hơn.`,pay:'💰 Cuối tháng nhận lương: khách mua mạnh hơn chút.',settle:'🧾 Cuối tuần này chốt tháng: phí, tiền về ví, nợ, thuế.',
   due:(w,a)=>`⏰ Hạn trả ${w} cuối tháng này: còn ${a}.`,
   wx:{sun:'☀️ Nắng ráo, giao hàng bình thường.',rain:'🌧 Mùa mưa: chiều nào cũng mưa, shipper chạy chậm hơn.',storm:'🌀 Có bão ngoài miền Trung/Bắc: đơn đi các tỉnh đó sẽ chậm.',hot:'🔥 Nắng gắt, đồ chống nắng bán chạy.'},
   pace:'Nhịp chơi',paceO:{4:'1 ngày = 1 tuần (đầy đủ, ~3–4 giờ/năm)',2:'1 ngày = nửa tháng (vừa)',1:'1 ngày = 1 tháng (nhanh, kiểu cũ)'},paceNote:'Đổi nhịp có hiệu lực từ tháng sau.',
   ex:'việc cần xử lý',tired:'Tuần này hơi đuối, chỉ còn 5 ô thời gian.'},
 en:{wk:n=>'Week '+n,wkOf:(n,m)=>`Week ${n}/${m}`,bed:(n)=>`Sleep and move on to week ${n}?`,bedLast:'Sleep and close the month?',noTimeW:'No time left this week. Go to bed to start the next week.',
   mornT:(w,m)=>`Week ${w} · ${m}`,last:'Last week',arr:'New orders',ship:'Handed to courier',miss:'Missed the pickup',cash:'Cash',thisW:'This week',go:'Start the week',
   sale:d=>`📣 The ${d} sale lands this week: expect a rush of orders.`,pay:'💰 Payday at month end: buyers spend a bit more.',settle:'🧾 The month closes at the end of this week: fees, payouts, debts, tax.',
   due:(w,a)=>`⏰ ${w} is due at the end of this month: ${a} left.`,
   wx:{sun:'☀️ Dry and sunny, deliveries as normal.',rain:'🌧 Rainy season: afternoon downpours, couriers run slower.',storm:'🌀 A storm up north/central: orders to those provinces will be slow.',hot:'🔥 Scorching sun, sun care sells fast.'},
   pace:'Pace',paceO:{4:'1 day = 1 week (full, ~3–4 h a year)',2:'1 day = half a month (medium)',1:'1 day = 1 month (fast, classic)'},paceNote:'A new pace starts next month.',
   ex:'things to handle',tired:'A tiring week: only 5 time slots.'}};
const WKX=()=>WKT[LANG]||WKT.vi;
function wkTag(){return S&&G&&WPM()>1?' · '+WKX().wk(WK()):''}
// calendar: which week a sale day or payday falls in
const saleDay=m=>CAMP[m]?m:0; // 6.6, 9.9, 11.11 …: the day number equals the month number
const weekOfDay=d=>Math.min(WPM(),1+Math.floor((d-1)/(28/WPM())));
function wkWeights(){const n=WPM();if(n===1)return[1];const w=Array(n).fill(1/n),c=cal(),sd=saleDay(c);w[n-1]+=.04;if(sd){const i=weekOfDay(sd)-1;w[i]+=n===4?.16:.1}const t=w.reduce((a,b)=>a+b,0);return w.map(x=>x/t)}
// month progress on the old 0..6 scale, so the live-order engine keeps its units
function moU(){const n=WPM(),u=dayUsed();return n===1?u:((WK()-1)*6+u)/n}
function lcumM(u){const n=WPM();if(n===1)return lcum(u);u=Math.max(0,Math.min(6,u));const ws=wkWeights(),per=6/n;let i=Math.min(n-1,Math.floor(u/per)),acc=0;for(let k=0;k<i;k++)acc+=ws[k];return Math.min(1,acc+ws[i]*lcum((u-i*per)/per*6))}
const cutU=()=>WPM()===1?4:((WK()-1)*6+4)/WPM();
const late1W=()=>WPM()>1?.55:1;
// weekly weather (South Vietnam rainy season May–Nov; storms elsewhere Jul–Dec)
const WXP={rain:[.05,.05,.08,.2,.45,.6,.65,.7,.75,.7,.45,.15],storm:[0,0,0,0,0,.03,.1,.15,.25,.3,.25,.1],hot:[.2,.35,.5,.55,.2,0,0,0,0,0,0,.05]};
function wkWx(wk){if(!G)return{k:'sun'};const c=cal(),k=c-1,w=wk||WK();if(WPM()===1){const r=[8,9,10].includes(c);return{k:r?'rain':'sun',rain:r}}
  const h=hsh('wk'+G.month,w),h2=hsh('st'+G.month,w),storm=h2<WXP.storm[k],rain=h<WXP.rain[k],hot=!rain&&hsh('ht'+G.month,w)<WXP.hot[k];return{k:storm?'storm':rain?'rain':hot?'hot':'sun',rain:rain||storm,storm,hot}}
// ---------- the bed: end the week, or close the month on the last week ----------
function bed30(){const n=WPM(),last=WK()>=n;say(null,[last?WKX().bedLast:WKX().bed(WK()+1)],[{t:T.sleepY,fn:closeMonthR},...(napOK()?[{t:lx().nap,fn:nap}]:[]),{t:T.sleepN,fn:()=>{}}])}
{const it=ITEMS.find(i=>i.id==='bed');if(it)it.fn=()=>bed30()}
bed=bed30;
for(const l of ['vi','en'])Object.defineProperty(TX[l],'noTime',{get:()=>S&&WPM()>1&&WK()<WPM()?WKT[l].noTimeW:(l==='vi'?'Hết giờ làm hôm nay rồi. Về giường ngủ để chốt tháng nha.':'No time left today. Go to bed to close the month.'),configurable:true});
{TX.vi.month0=TX.vi.month;TX.en.month0=TX.en.month;const f=o=>(m,y)=>{const b=o(m,y),t=typeof wkTag==='function'?wkTag():'';return t&&innerWidth<560?b.split(' · ')[0]+t:b+t};TX.vi.month=f(TX.vi.month);TX.en.month=f(TX.en.month)}
// weekly coconut / bánh mì / nap boosts
{const _b=boostOf;boostOf=function(){if(S.d.boost&&S.d.boost.w!==undefined&&S.d.boost.w!==WK())S.d.boost={n:0,w:WK()};const b=_b();if(b.w===undefined)b.w=WK();return b}}
// ---------- week end / week start ----------
{const _c=closeMonthR;closeMonthR=function(){if(WPM()>1&&WK()<WPM()&&S.stage!=='closed')return endWeek();return _c.apply(this,arguments)}}
const weekEndHooks=[];
function endWeek(){const L=LOs();try{loTick(true,true)}catch(e){console.error(e)}for(const f of weekEndHooks){try{f()}catch(e){console.error(e)}}
  const w=S.wkLog||(S.wkLog={}),k=G.month+'.'+WK(),a0=S.wA0||{arr:0,ship:0,cash:L?L.c0:G.cash};
  w[k]={arr:L?L.arr-(a0.arr||0):0,ship:L?L.ship-(a0.ship||0):0,miss:L?L.lw||0:0,cash:G.cash-(a0.cash||G.cash),ex:L?L.ex.length:0,storm:wkWx().storm,noPick:!!S.noPickW,waived:!!S.waivedW};S.noPickW=0;S.waivedW=0;
  S.wkN=wkIdx()+1;S.wk=WK()+1;startWeek(w[k])}
function startWeek(prev){const L=LOs();S.slots=6;S.maxS=6;S.d.boost={n:0,w:WK()};if(L){L.picked=0;L.sw=0;L.lw=0}S.wA0={arr:L?L.arr:0,ship:L?L.ship:0,cash:G.cash};
  for(const f of weekHooks){try{f()}catch(e){console.error(e)}}
  setMap('room',2,4,0);S.stage='wkm';hud();save();weekMorning(prev)}
const weekHooks=[];
function weekNotes(){const t=WKX(),out=[],c=cal(),sd=saleDay(c),n=WPM(),wk=WK();
  out.push(t.wx[wkWx().k]);if(sd&&weekOfDay(sd)===wk)out.push(t.sale(sd+'.'+sd));if(wk===n){out.push(t.pay);out.push(t.settle)}
  try{for(const k in S.debts){const d=S.debts[k],due=d.due||({duy:diffOf().duy||8,tu:10,app:12})[k]||12;if(owed(k)>0&&due===G.month&&wk>=n-1)out.push(t.due(({duy:'Duy',tu:LANG==='vi'?'Cô Tư':'Aunt Tư',app:LANG==='vi'?'app vay':'the loan app'})[k]||k,money(owed(k))))}}catch(e){}
  return out}
function weekMorning(prev){const t=WKX(),ln=(a,b,c)=>`<div class="ln ${c||''}"><span>${a}</span><b>${b}</b></div>`;
  const P=prev?`<p class="small"><b>${t.last}</b></p>${ln(t.arr,fmtN(prev.arr))}${ln(t.ship,fmtN(prev.ship))}${prev.miss?ln(t.miss,fmtN(prev.miss),'neg'):''}${ln(t.cash,(prev.cash>=0?'+':'−')+money(Math.abs(prev.cash)),prev.cash>=0?'pos':'neg')}`:'';
  sheet(`<div class="dtext wkm"><p><b>${t.mornT(WK(),TX[LANG==='vi'?'vi':'en'].month(cal(),yr()).split(' · ').slice(0,1)[0])}</b></p><div class="wkdots">${Array.from({length:WPM()},(_,i)=>`<i class="${i+1<WK()?'d':i+1===WK()?'c':''}"></i>`).join('')}</div>
   ${P}<p class="small" style="margin-top:8px"><b>${t.thisW}</b></p>${weekNotes().map(x=>`<p class="news">${x}</p>`).join('')}<div class="btns"><button class="go" id="wkgo">${t.go} ▸</button></div></div>`,'dlg');
  $('wkgo').onclick=()=>{sfx('click');closeSheet();S.stage='day';hud();save();try{if(typeof weekGoHooks!=='undefined')for(const f of weekGoHooks)f()}catch(e){console.error(e)}}}
const weekGoHooks=[];
// month start: week 1 (the month plan screen is the morning of week 1)
{const _n=nextMonth;nextMonth=function(){S.wkN=S.wkN!=null?S.wkN+1:(G.month-1)*WPM()+1;S.wk=1;S.wA0=null;S.noPickW=0;S.waivedW=0;if(S.wpmNext){S.wpm=S.wpmNext;S.wpmNext=0}const r=_n.apply(this,arguments);const L=LOs();S.wA0={arr:L?L.arr:0,ship:0,cash:G.cash};return r}}
// a save that was in the week-morning card resumes there
{const _r=typeof resumeGame==='function'?resumeGame:null}
// pace setting (title settings sheet)
function paceSet(v){try{localStorage.setItem(PACE_KEY,String(v))}catch(e){}if(S&&G&&G.hist&&G.hist.length+((S.wk||1)>1?1:0)>0&&v!==WPM()){S.wpmNext=v;toast(WKX().paceNote)}else if(S){S.wpm=v;S.wpmNext=0}}
document.head.insertAdjacentHTML('beforeend',`<style>.wkdots{display:flex;gap:6px;margin:2px 0 8px}.wkdots i{width:22px;height:8px;border:2px solid var(--riso-ink,#2b1d16);background:transparent}.wkdots i.d{background:var(--riso-teal,#3f8f8a)}.wkdots i.c{background:var(--riso-red,#d8342c)}</style>`);
{const _gs=gameSettings;gameSettings=function(){_gs.apply(this,arguments);const box=document.querySelector('#ui .tv-set');if(!box)return;const t=WKX(),cur=S&&S.wpmNext||(S?WPM():paceDefault());
  box.insertAdjacentHTML('beforeend',`<p>${t.pace}</p><div class="tv-tg tv-pace">${[4,2,1].map(v=>`<button data-pace="${v}" aria-pressed="${v===cur}">${t.paceO[v]}</button>`).join('')}</div>`);
  document.querySelectorAll('[data-pace]').forEach(b=>b.onclick=()=>{paceSet(+b.dataset.pace);sfx('tick');gameSettings()})}}
document.head.insertAdjacentHTML('beforeend','<style>.tv-pace{flex-direction:column}.tv-pace button{text-align:left;font-size:13px}</style>');
for(const l of ['vi','en']){const o=W21[l].oNote;Object.defineProperty(W21[l],'oNote',{get:()=>S&&WPM()>1?(l==='vi'?`1 ngày trong game là ${WPM()===4?'1 tuần':'nửa tháng'}, nên đơn về theo lô. Mỗi dòng dưới đây là một đơn mẫu trong lô.`:`One in-game day is ${WPM()===4?'one week':'half a month'}, so orders arrive in batches. Each line below is a sample order from a batch.`):o,configurable:true})}
