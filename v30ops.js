// ===== v3.0 penalty points ("Điểm phạt vận hành"), appeals with evidence, quiet traffic drops =====
// Fictional marketplace. Modelled on what sellers report about real systems (claude/oss-seller-research.md):
// points post at the start of each week, the penalty only starts a week later (grace week to appeal),
// tiers at 3/6/9/12/15, quarterly reset, two rejected appeals lock a violation.
const PPT={vi:{name:'Điểm phạt vận hành',pts:n=>`${n} điểm`,tierN:['Không bị phạt','Cấp 1: không được đăng ký sale, flash sale','Cấp 2: mất trợ giá ship, ẩn khỏi danh mục','Cấp 3: ẩn khỏi tìm kiếm, quảng cáo bị giới hạn','Cấp 4: không được thêm/sửa sản phẩm','Cấp 5: shop bị khoá tạm'],
   until:n=>`còn ${n} tuần`,grace:'Đang chờ (khiếu nại trước khi phạt)',active:'Đang tính',won:'Khiếu nại thành công',lost:'Khiếu nại thất bại',locked:'Đã khoá, hết khiếu nại',expired:'Đã hết hạn',
   k:{late:'Giao trễ ≥10% đơn tuần',lateC:'Giao trễ (shipper không tới)',lateW:'Giao trễ do mưa bão',can:'Shop tự huỷ đơn nhiều',chatCan:'Nhắn khách "huỷ đơn giùm shop"',chatOff:'Đưa số điện thoại/Zalo ra ngoài sàn',claim:'Nói quá công dụng trên live',empty:'Khách báo nhận thùng rỗng',qual:'Hàng kém chất lượng / cận date'},
   post:(n,k)=>`⚠️ Sàn ghi ${n} điểm phạt: ${k}. Bạn có 1 tuần để khiếu nại trước khi bị phạt.`,posted:'Điểm phạt mới',appeal:'Khiếu nại',evid:'Chọn bằng chứng',how:'Cách viết',log:'Ngắn gọn: mã đơn + giờ + bằng chứng + yêu cầu',story:'Kể rõ hoàn cảnh, mong sàn thông cảm',send:'Gửi',
   ev:{hand:'Ảnh bàn giao hàng cho shipper (có giờ)',vid:'Video đóng gói (có mã đơn)',call:'Nhật ký cuộc gọi / tin nhắn shipper',notice:'Thông báo ngập/bão của phường',inv:'Hoá đơn, giấy tờ nguồn hàng',none:'Không có bằng chứng'},noEv:'Chưa có bằng chứng nào phù hợp. Lần sau nhớ chụp ảnh bàn giao, quay video đóng gói.',
   win:'✅ Sàn chấp nhận khiếu nại, gỡ điểm phạt.',lose:n=>`❌ Sàn từ chối khiếu nại${n?' lần 2, vi phạm bị khoá.':'. Bạn còn 1 lần khiếu nại.'}`,why:{none:'Không có bằng chứng.',wrong:'Bằng chứng không khớp lỗi.',story:'Đơn khiếu nại dài dòng, thiếu mã đơn và giờ.',shop:'Lỗi thuộc về shop.'},
   tierStart:(t,w)=>`🔻 Shop vào ${t} (${w} tuần).`,reset:'🔄 Hết quý: điểm phạt về 0.',quiet:'📉 Lượt xem tự nhiên giảm mà không có thông báo nào. (Tỉ lệ huỷ đơn đang cao.)',quietWhy:'💬 Hội Seller: "Huỷ đơn trên 2–3% là sàn bóp traffic trước cả khi có điểm phạt đó, tui bị hoài."',
   ppBox:'Điểm phạt vận hành',ppNone:'Chưa có điểm phạt nào trong quý này. Giữ vậy nha!',evHave:'Bằng chứng đang có',noCamp:'Shop đang bị phạt cấp 1+: không đăng ký sale được.'},
 en:{name:'Operations penalty points',pts:n=>`${n} pts`,tierN:['No penalty','Tier 1: no campaigns or flash sales','Tier 2: no shipping subsidy, hidden from categories','Tier 3: hidden from search, ads limited','Tier 4: can\'t add or edit products','Tier 5: shop frozen'],
   until:n=>`${n} wk left`,grace:'Pending (appeal before it applies)',active:'Counting',won:'Appeal accepted',lost:'Appeal rejected',locked:'Locked, no more appeals',expired:'Expired',
   k:{late:'Late shipments ≥10% of the week',lateC:'Late shipments (courier never came)',lateW:'Late shipments in a storm',can:'Too many seller cancellations',chatCan:'Asked a buyer to "please cancel"',chatOff:'Shared a phone/Zalo number off the platform',claim:'Exaggerated claims on a livestream',empty:'Buyer reported an empty parcel',qual:'Poor quality / near-expiry goods'},
   post:(n,k)=>`⚠️ The platform posted ${n} penalty pts: ${k}. You have 1 week to appeal before the penalty applies.`,posted:'New penalty points',appeal:'Appeal',evid:'Pick your evidence',how:'How to write it',log:'Short: order ID + time + proof + request',story:'Explain the whole situation and ask for understanding',send:'Send',
   ev:{hand:'Timestamped handover photo with the courier',vid:'Packing video showing the order ID',call:'Courier call log / messages',notice:'Ward notice about the flood or storm',inv:'Invoices and source papers',none:'No evidence'},noEv:'You have no matching evidence. Next time take a handover photo and film your packing.',
   win:'✅ Appeal accepted, points removed.',lose:n=>`❌ Appeal rejected${n?' twice, the violation is locked.':'. You have one appeal left.'}`,why:{none:'No evidence.',wrong:'The evidence doesn\'t match the violation.',story:'The appeal was long and had no order ID or time.',shop:'The fault was the shop\'s.'},
   tierStart:(t,w)=>`🔻 Shop enters ${t} (${w} wk).`,reset:'🔄 New quarter: penalty points reset to 0.',quiet:'📉 Organic views dropped with no notice at all. (Your cancellation rate is high.)',quietWhy:'💬 Seller forum: "Cancel more than 2–3% and the platform squeezes your traffic before any points show up. Happens to me all the time."',
   ppBox:'Operations penalty points',ppNone:'No penalty points this quarter. Keep it that way!',evHave:'Evidence you have',noCamp:'Your shop is at penalty tier 1+: you can\'t join sales.'}};
const PX=()=>PPT[LANG]||PPT.vi;
const PPTH=[3,6,9,12,15],PPDUR=[1,2,4,4,4];
// which evidence can win which violation (shop-fault ones can't be appealed with proof of innocence)
const PPEV={late:['hand','call'],lateC:['hand','call'],lateW:['notice','hand','call'],can:[],chatCan:[],chatOff:[],claim:[],empty:['vid'],qual:['inv']};
function PP(){const q=Math.floor((G.month-1)/3);if(!S.pp||S.pp.q!==q){const had=S.pp&&S.pp.log&&S.pp.log.some(e=>e.st==='active'||e.st==='grace');S.pp={q,log:[],tier:0,tierW:0,maxT:0,id:0};if(had&&G.month>1)setTimeout(()=>toast(PX().reset),1500)}return S.pp}
const ppPts=(st)=>PP().log.filter(e=>(st||['active','grace','lost','locked']).includes(e.st)).reduce((a,e)=>a+e.n,0);
const ppActive=()=>ppPts(['active','lost','locked']);
const tierOfPts=p=>PPTH.filter(t=>p>=t).length;
const wkIdx=()=>S.wkN!=null?S.wkN:(G.month-1)*WPM()+WK(); // game-day counter
function ppAdd(k,n,o){const P=PP(),e=Object.assign({id:++P.id,k,n,w:wkIdx(),st:'grace',ap:0,m:G.month},o||{});P.log.push(e);tick&&tick(PX().post(n,PX().k[k]),'w');try{sfx('lose')}catch(x){}return e}
// evidence the player has this week/month
function evHave(){const e=S.evd||(S.evd={});const out=[];if(S.flags.packVid||(e.vid&&e.vid>=wkIdx()-8))out.push('vid');if(e.hand&&e.hand>=wkIdx()-2||S.d.ship)out.push('hand');if(e.call&&e.call>=wkIdx()-2)out.push('call');if(e.notice&&e.notice>=wkIdx()-3)out.push('notice');if(e.inv)out.push('inv');return out}
function evGet(k){const e=S.evd||(S.evd={});e[k]=k==='inv'?1:wkIdx()}
// weekly posting: runs at the start of each week for the week that just ended
function ppWeek(prev){const P=PP(),t=PX(),w=wkIdx();
  // grace → active for entries posted last week
  for(const e of P.log)if((e.st==='grace')&&e.w<w)e.st='active';
  if(prev&&prev.arr>=8){const r=prev.miss/Math.max(1,prev.arr);if(r>=.1){const n=prev.arr>=30?2:1,k=prev.storm?'lateW':prev.noPick?'lateC':'late';if(!prev.waived)ppAdd(k,n)}}
  for(const q of (S.ppQ||[]))ppAdd(q.k,q.n);S.ppQ=[];
  // tiers: crossing a threshold starts that tier for its duration
  const tr=tierOfPts(ppActive());if(P.tier&&w>=P.tierW){P.tier=0;P.tierW=0}
  if(tr>(P.maxT||0)){P.maxT=tr;P.tier=tr;P.tierW=w+Math.max(1,Math.ceil(PPDUR[tr-1]*WPM()/4));setTimeout(()=>toast(t.tierStart(t.tierN[tr],PPDUR[tr-1])),2400)}
  ppApplyWeek()}
// the penalty's effect on this week's share of the month
function ppApplyWeek(){const P=PP(),n=WPM(),f=x=>1-(1-x)/n;if(!P.tier)return;const org=[1,.97,.88,.62,.5,.08][P.tier];G.mods.push({until:G.month,org:f(org),pp:1});if(P.tier>=3)G.mods.push({until:G.month,roas:f(.7),pp:1})}
const ppNoCamp=()=>S&&G&&S.pp&&S.pp.q===Math.floor((G.month-1)/3)&&S.pp.tier>=1;
// appeal: evidence must match, a short factual log beats an emotional story
function ppAppeal(id,ev,how){const P=PP(),e=P.log.find(x=>x.id===id),t=PX();if(!e||!['grace','active','lost'].includes(e.st)||e.ap>=2)return'';
  const ok=PPEV[e.k]||[];let why='';if(!ok.length)why='shop';else if(!ev||ev==='none')why='none';else if(!ok.includes(ev))why='wrong';else if(how==='story'&&hsh('ap'+P.q+'.'+e.id,e.ap)<.6)why='story';
  if(!why&&hsh('ap2'+P.q+'.'+e.id,e.ap)<.12)why='story';
  if(!why){e.st='won';sfx('great');return t.win}e.ap++;e.st=e.ap>=2?'locked':'lost';sfx('lose');return t.lose(e.ap>=2)+' '+t.why[why]}
// quiet traffic drop: high cancellations squeeze organic views before any points
function quietCheck(){const L=LOs();if(!L||WK()<2||!L.arr)return;const cr=(L.can+L.bcan)/Math.max(1,L.arr);if(cr>.03&&S.quietM!==G.month){S.quietM=G.month;G.mods.push({until:G.month,org:1-.4/WPM(),quiet:1});setTimeout(()=>{tick(PX().quiet,'w')},1800);
  if(!S.flags.quietWhy){S.flags.quietWhy=1;setTimeout(()=>toast(PX().quietWhy),5200)}}}
// weekly hooks (pace 1: once a month at month start, using last month)
weekHooks.push(()=>{try{const k=G.month+'.'+(WK()-1),prev=(S.wkLog||{})[k];ppWeek(prev);quietCheck()}catch(e){console.error(e)}});
{const _n=nextMonth;nextMonth=function(){const r=_n.apply(this,arguments);try{const L=S.lastLo;let prev=null;if(WPM()===1&&L)prev={arr:L.arr,miss:L.lw||0};else{const lg=S.wkLog||{},k=(G.month-1)+'.'+(S.wpmPrev||WPM());prev=lg[k]||null}ppWeek(prev)}catch(e){console.error(e)}S.wpmPrev=WPM();return r}}
{const _c=closeMonthR;closeMonthR=function(){if(WPM()>1&&WK()<WPM()&&S.stage!=='closed')return _c.apply(this,arguments);try{const L=LOs();loTick(true);const k=G.month+'.'+WK(),lg=S.wkLog||(S.wkLog={}),a0=S.wA0||{arr:0,ship:0,cash:L.c0};lg[k]={arr:L.arr-(a0.arr||0),ship:L.ship-(a0.ship||0),miss:L.lw||0,cash:0,storm:wkWx().storm,noPick:!!S.noPickW,waived:!!S.waivedW};S.lastLo={arr:L.arr,lw:L.lw}}catch(e){}return _c.apply(this,arguments)}}
// blocked campaign join at tier 1+
{const _sm=showMorning;showMorning=function(){if(ppNoCamp()&&D.join){D.join=false}const r=_sm.apply(this,arguments);if(ppNoCamp()){const b=$('jn');if(b){b.checked=false;b.disabled=true}const sd=$('sd');if(sd&&CAMP[cal()])sd.insertAdjacentHTML('beforebegin',`<p class="news">${PX().noCamp}</p>`)}return r}}
// Seller Hub → Metrics: penalty box + appeals
let PPAP=null;
{const _sp=saPerf;saPerf=function(L){const t=PX(),P=PP(),pts=ppPts(),act=ppActive(),tr=P.tier,ev=evHave();
  const rows=P.log.slice().reverse().map(e=>{const can=['grace','active','lost'].includes(e.st)&&e.ap<2&&wkIdx()-e.w<=2;
   return`<div class="pprow ${e.st}"><div><b>+${e.n}</b> ${t.k[e.k]}<br><small>${t[e.st]}${e.ap?` · ${e.ap}/2`:''}</small></div>${can?`<button class="mini" data-ppa="${e.id}">${t.appeal}</button>`:''}</div>`}).join('');
  const ap=PPAP?(()=>{const e=P.log.find(x=>x.id===PPAP);if(!e)return'';const evs=[...ev,'none'];return`<div class="ppap"><p><b>${t.appeal}: ${t.k[e.k]}</b></p><p class="small">${t.evid}</p>${evs.map((k,i)=>`<label><input type="radio" name="ppev" value="${k}" ${i===0?'checked':''}> ${t.ev[k]}</label>`).join('')}${ev.length?'':`<p class="small">${t.noEv}</p>`}<p class="small">${t.how}</p><label><input type="radio" name="pphow" value="log" checked> ${t.log}</label><label><input type="radio" name="pphow" value="story"> ${t.story}</label><div class="btns"><button class="go" id="ppsend">${t.send}</button></div></div>`})():'';
  const head=`<div class="ppbox t${tr}"><div class="ln"><span><b>${t.ppBox}</b></span><b>${pts}/15</b></div><div class="ppbar">${PPTH.map(x=>`<i class="${act>=x?'on':pts>=x?'gr':''}"></i>`).join('')}</div><p class="small">${t.tierN[tr]}${tr&&P.tierW?` · ${t.until(Math.max(1,Math.ceil(P.tierW-wkIdx())))}`:''}</p>${rows||`<p class="small">${t.ppNone}</p>`}${ap}<p class="small">${t.evHave}: ${ev.length?ev.map(k=>t.ev[k]).join(' · '):'—'}</p></div>`;
  return head+_sp.apply(this,arguments)}}
{const _sa=sellerApp;sellerApp=function(tab){const r=_sa.apply(this,arguments);document.querySelectorAll('[data-ppa]').forEach(b=>b.onclick=()=>{sfx('tick');PPAP=+b.dataset.ppa;sellerApp('p')});
  const s=$('ppsend');if(s)s.onclick=()=>{const ev=(document.querySelector('input[name=ppev]:checked')||{}).value,how=(document.querySelector('input[name=pphow]:checked')||{}).value;const m=ppAppeal(PPAP,ev,how);PPAP=null;SAMSG=m;sellerApp('p')};return r}}
// evidence habits: talking to Tùng at pickup (S.d.ship) counts as a handover photo; the packing-video upgrade covers empty-parcel claims
document.head.insertAdjacentHTML('beforeend',`<style>.ppbox{border:2px solid var(--riso-ink,#2b1d16);padding:6px 8px;margin:0 0 8px;background:rgba(255,255,255,.35)}.ppbox.t3,.ppbox.t4,.ppbox.t5{background:rgba(216,52,44,.12)}
.ppbar{display:flex;gap:3px;margin:4px 0}.ppbar i{flex:1;height:8px;border:1px solid var(--riso-ink,#2b1d16)}.ppbar i.gr{background:#f6ce4a}.ppbar i.on{background:#d8342c}
.pprow button.mini{font-size:12px!important;padding:3px 8px!important;margin:0!important;min-height:0!important;white-space:nowrap;box-shadow:2px 2px 0 var(--riso-teal,#3f8f8a)!important}.pprow{display:flex;justify-content:space-between;align-items:center;gap:6px;border-top:1px dashed rgba(0,0,0,.25);padding:4px 0;font-size:13px}.pprow.won,.pprow.expired{opacity:.55}.pprow.locked{opacity:.75}
.ppap{border:2px dashed var(--riso-teal,#3f8f8a);padding:6px;margin:6px 0}.ppap label{display:block;font-size:13px;margin:2px 0}</style>`);
