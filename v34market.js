// ===== v3.4 marketplace programs inspired by Shopee/TikTok Shop (owner: marketplace mechanics) =====
// Seller Hub "Promos" tab: Freeship+ and Coins+ programs, shop vouchers, bundle / add-on deals, shop followers and an open
// affiliate plan. Everything is a monthly decision in D.mk, settled inside play() (wrapped), so previews, the live order
// projection, replays and the month report all see the same numbers.
// D.mk = {on:{fs,xu,vf,vm,bun,add,aff: share of the month 0..1}, end:{k:1 = stops at month end}, q:{vf,vm}, vmT:0|1, aff:rate, jw:{k:week joined}}
const MKP={fs:{rate:.03,cap:6000,conv:.12,camp:.2},xu:{rate:.025,cap:5000,conv:.06,fol:.04},vf:{amt:10000,use:.15,conv:.05},
  vm:[{amt:15000,min:199000},{amt:25000,min:399000}],vmK:{1:{use:.45,conv:.05,lift:0},2:{use:.12,conv:0,lift:.10},3:{use:.03,conv:0,lift:.02}},
  bun:{disc:.05,lift:.08,share:.2},add:{disc:.15,lift:.06,cann:.3},aff:{k:.15,s:.08,attr:1.5,ramp:.6,linh:.02},
  fol:{per:40000,max:.06},qty:[0,100,300,1000],rates:[0,.05,.08,.1,.15,.2]};
const MKHANDLE=['@meoreview','@sandealcungtram','@nhacuabin','@tuanunbox','@ngocmakeup','@khadaphop','@bepnhaMy','@hieu.review'];
const MKX={vi:{tab:'Khuyến mãi',title:'Kênh khuyến mãi của shop',
  lead:'Gói nào cũng có phí, coi ước tính lãi thêm rồi hẵng tham gia. Tự gia hạn mỗi tháng tới khi bạn huỷ; vô giữa tháng thì chỉ tính phần còn lại.',
  fol:'Người theo dõi',folD:p=>`Tăng theo đơn bán, video, livestream, voucher theo dõi và Xu. Khách theo dõi quay lại mua: +${p}% đơn.`,folLast:n=>`tháng trước ${n>=0?'+':''}${fmtN(n)}`,
  fs:'Gói Freeship+',fsD:'Khách thấy nhãn "Miễn phí vận chuyển" nên dễ chốt hơn: chuyển đổi +12% (+20% tháng sale lớn, khách lọc Freeship nhiều). Sàn thu thêm 3% mỗi đơn, tối đa ₫6k/đơn.',
  xu:'Hoàn Xu+',xuD:'Khách được hoàn Xu nên hay quay lại: chuyển đổi +6%, người theo dõi tăng nhanh hơn. Phí 2,5% mỗi đơn, tối đa ₫5k/đơn.',
  vch:'Voucher của shop',vf:'Voucher theo dõi shop: giảm ₫10k',vfD:'Khách bấm theo dõi để nhận mã, khoảng 15% đơn dùng. Chuyển đổi +5% và thêm người theo dõi. Tiền giảm trừ vào lãi.',
  vm:'Voucher đơn tối thiểu',vmD:'Đặt ngưỡng cao hơn giá 1 món thì khách mua thêm món thứ hai (+10% số món). Nếu 1 món đã đủ ngưỡng, mã chỉ là giảm giá.',
  vmO:(a,m)=>`Giảm ${a} đơn từ ${m}`,qty:'Số mã mỗi tháng',off:'Tắt',
  combo:'Combo',bun:'Mua 2 giảm 5%',bunD:'Khoảng 1/5 khách lấy 2 món: +8% số món bán, món trong combo giảm 5%. Bán nhiều món hơn, lãi mỗi món mỏng hơn.',
  add:'Mua kèm deal sốc',addD:'Mua món này được mua kèm món khác giảm 15%: +6% số món. Cần ít nhất 2 sản phẩm đang bán.',addNeed:'Cần ít nhất 2 sản phẩm đang bán.',
  aff:'Tiếp thị liên kết (hợp tác mở)',affD:'Creator tự chọn sản phẩm để gắn giỏ hàng. Hoa hồng càng cao càng nhiều creator nhận, nhưng bạn trả hoa hồng cả cho đơn qua link mà khách lẽ ra vẫn mua.',
  affR:'Hoa hồng',affC:'Creator đang gắn sản phẩm',affRamp:'Tháng đầu creator mới bắt đầu nhận hàng, hiệu quả khoảng 60%.',linh:'Linh (KOL) cũng gắn giỏ vì quen shop: thêm đơn.',
  join:'Tham gia',joined:'Đang tham gia ✓ · Huỷ',ending:'Ngừng cuối tháng · Giữ lại',
  est:'Ước tính tháng này',eOrd:'Đơn thêm',eCost:'Phí / chi phí',eNet:'Lãi thêm',eNote:'Ước tính theo hàng tồn và kế hoạch hiện tại, chưa tính người theo dõi và đánh giá tăng thêm về sau.',
  noStock:'Thiếu hàng: đơn tăng thêm sẽ thành đơn hụt. Nhập thêm hàng trước.',ok:'✅ Đã cập nhật chương trình.',
  last:'Tháng trước',rep:'🏷️ Chương trình sàn và khuyến mãi',rFs:n=>`Gói Freeship+ · ${fmtN(n)} đơn`,rXu:n=>`Hoàn Xu+ · ${fmtN(n)} đơn`,rVf:n=>`Voucher theo dõi · ${fmtN(n)} lượt`,rVm:n=>`Voucher đơn tối thiểu · ${fmtN(n)} lượt`,
  rBun:n=>`Mua 2 giảm 5% · ${fmtN(n)} món`,rAdd:n=>`Mua kèm deal sốc · ${fmtN(n)} món`,rAff:(r,n)=>`Hoa hồng affiliate ${r}% · ${fmtN(n)} đơn`,
  rVs:(n,p)=>`So với không tham gia: ${n>=0?'+':''}${fmtN(n)} đơn, <span style="white-space:nowrap">lãi ${p>=0?'+':'−'}${money(Math.abs(p))}</span>`,rFol:(g,t)=>`👥 Người theo dõi ${g>=0?'+':''}${fmtN(g)} (tổng ${fmtN(t)})`,
  tg:{fs:'🚚 Freeship+',xu:'🪙 Xu',vf:'🎟 ₫10k',vm:'🎟 Voucher',bun:'🎁 Mua 2',add:'➕ Deal sốc'},
  chip:{fs:'🚚 Freeship+ · Miễn phí vận chuyển',xu:'🪙 Hoàn Xu khi mua',vf:'🎟 Theo dõi shop nhận ₫10k',bun:'🎁 Mua 2 giảm 5%',add:'➕ Mua kèm deal sốc'}},
 en:{tab:'Promos',title:'Shop promotions',
  lead:'Every program costs something, so check the estimated extra profit first. Programs renew monthly until you cancel; joining mid-month counts only the rest of it.',
  fol:'Followers',folD:p=>`Grow with sales, videos, livestreams, follower vouchers and coins. Followers come back to buy: +${p}% orders.`,folLast:n=>`last month ${n>=0?'+':''}${fmtN(n)}`,
  fs:'Freeship+',fsD:'Buyers see a "Free shipping" tag and check out more: conversion +12% (+20% in big sale months, when buyers filter by free shipping). The platform charges an extra 3% per order, up to ₫6k.',
  xu:'Coins+',xuD:'Buyers get coins back and return more often: conversion +6%, followers grow faster. Fee 2.5% per order, up to ₫5k.',
  vch:'Shop vouchers',vf:'Follower voucher: ₫10k off',vfD:'Buyers follow the shop to get the code; about 15% of orders use it. Conversion +5% and more followers. The discount comes out of your margin.',
  vm:'Minimum-spend voucher',vmD:'Set the threshold above the price of one item and buyers add a second one (+10% units). If one item already qualifies, the code is just a discount.',
  vmO:(a,m)=>`${a} off ${m}+`,qty:'Codes per month',off:'Off',
  combo:'Deals',bun:'Buy 2, save 5%',bunD:'About 1 buyer in 5 takes two: +8% units sold, bundled units 5% off. More units, thinner margin per unit.',
  add:'Add-on deal',addD:'Buyers of this item can add another product at 15% off: +6% units. Needs at least 2 products on sale.',addNeed:'Needs at least 2 products on sale.',
  aff:'Affiliate plan (open collaboration)',affD:'Creators pick your products and tag them in their videos. A higher commission attracts more creators, but you also pay it on link orders that would have happened anyway.',
  affR:'Commission',affC:'Creators tagging your products',affRamp:'In the first month creators are only starting to pick it up, about 60% of the effect.',linh:'Linh (KOL) tags you too because she knows the shop: a few more orders.',
  join:'Join',joined:'Joined ✓ · Cancel',ending:'Stops at month end · Keep',
  est:'Estimate for this month',eOrd:'Extra orders',eCost:'Fees / cost',eNet:'Extra profit',eNote:'Based on your current stock and plan. Extra followers and reviews later are not counted.',
  noStock:'Low stock: the extra orders will be missed. Restock first.',ok:'✅ Programs updated.',
  last:'Last month',rep:'🏷️ Platform programs and promos',rFs:n=>`Freeship+ · ${fmtN(n)} orders`,rXu:n=>`Coins+ · ${fmtN(n)} orders`,rVf:n=>`Follower voucher · ${fmtN(n)} used`,rVm:n=>`Min-spend voucher · ${fmtN(n)} used`,
  rBun:n=>`Buy 2, save 5% · ${fmtN(n)} units`,rAdd:n=>`Add-on deal · ${fmtN(n)} units`,rAff:(r,n)=>`Affiliate commission ${r}% · ${fmtN(n)} orders`,
  rVs:(n,p)=>`Versus not joining: ${n>=0?'+':''}${fmtN(n)} orders, <span style="white-space:nowrap">profit ${p>=0?'+':'−'}${money(Math.abs(p))}</span>`,rFol:(g,t)=>`👥 Followers ${g>=0?'+':''}${fmtN(g)} (total ${fmtN(t)})`,
  tg:{fs:'🚚 Freeship+',xu:'🪙 Coins',vf:'🎟 ₫10k',vm:'🎟 Voucher',bun:'🎁 Buy 2',add:'➕ Add-on'},
  chip:{fs:'🚚 Freeship+ · Free shipping',xu:'🪙 Coins back on every order',vf:'🎟 Follow the shop for ₫10k off',bun:'🎁 Buy 2, save 5%',add:'➕ Add-on deal'}}};
const MKT=()=>MKX[LANG]||MKX.vi;
let MKCTX=null,MKNP=false;
function mkOf(d){return d&&d.mk&&!MKNP?d.mk:null}
function mkS(mk,k){return mk&&mk.on?Math.max(0,Math.min(1,+mk.on[k]||0)):0}
function mkFolInit(s){if(s.fol==null){const tot=(s.hist||[]).reduce((a,h)=>a+(h.sold||0),0);s.fol=80+Math.round(tot*.3)}return s.fol}
function mkFolLift(s){return Math.min(MKP.fol.max,(s.fol||0)/MKP.fol.per)}
function mkAffLift(s,mk){const r=mk&&mk.aff||0;if(!r)return 0;return(MKP.aff.k*(1-Math.exp(-r/MKP.aff.s))+(mk.linh&&r>=.1?MKP.aff.linh:0))*((s.affRun||0)>=1?1:MKP.aff.ramp)*(.6+.4*(s.rating||70)/100)}
function mkVm(mk){return MKP.vm[mk&&mk.vmT?1:0]}
function mkKind(pe,min){return pe>=min?1:pe*2>=min?2:3}
function mkPrice(s,d,i){const p=s.prods[i],dp=d.prods[i]||{},mo=moy(s.month),join=!!(CAMP[mo]&&d.join&&s.pen<6);return(dp.price||PROD[p.key].ref)*(1-(dp.promo||0))*(join?1-(d.disc||0):1)}
function mkEst(s,key){const h=s.hist[s.hist.length-1],n=Math.max(1,s.prods.length),r=h&&h.rows?h.rows.find(x=>x.key===key):null;return Math.max(20,r?r.sold:(h?h.sold/n:60))}
// lifts applied before the settlement: shop-wide conversion (through rushC, so ads convert better too) and per-product units (through mix)
function mkPlan(s,d){const mk=mkOf(d),mo=moy(s.month),camp=!!CAMP[mo],L={},info={};let conv=1;
  const fol=mkFolLift(s);
  if(mk){const fs=mkS(mk,'fs'),xu=mkS(mk,'xu'),vf=mkS(mk,'vf'),vm=mkS(mk,'vm'),q=mk.q||{};
    conv*=1+fs*(camp?MKP.fs.camp:MKP.fs.conv);conv*=1+xu*MKP.xu.conv;
    if(vf&&q.vf>0){const E=s.prods.reduce((a,p)=>a+mkEst(s,p.key),0)*MKP.vf.use*vf,cov=Math.min(1,q.vf/Math.max(1,E));conv*=1+MKP.vf.conv*vf*cov}
    let vmE=0;const V=mkVm(mk);if(vm&&q.vm>0){s.prods.forEach((p,i)=>{const k=mkKind(mkPrice(s,d,i),V.min);info[p.key]={k};vmE+=mkEst(s,p.key)*MKP.vmK[k].use*vm})}
    const vmCov=vmE?Math.min(1,q.vm/vmE):0,live=s.prods.filter(p=>p.live<=s.month&&p.stock>0).length,aff=mkAffLift(s,mk)*mkS(mk,'aff');
    s.prods.forEach(p=>{let x=1+fol;const I=info[p.key];if(I&&vmCov){const K=MKP.vmK[I.k];x*=1+(K.lift+K.conv)*vm*vmCov}
      x*=1+MKP.bun.lift*mkS(mk,'bun');if(live>=2)x*=1+MKP.add.lift*mkS(mk,'add');x*=1+aff;L[p.key]=x});
    return{conv,L,live,aff,vmCov}}
  s.prods.forEach(p=>{L[p.key]=1+fol});return{conv,L,live:0,aff:0,vmCov:0}}
// costs charged after the settlement, from the real rows
function mkCost(s,d,rec,P){const mk=mkOf(d),o={fs:0,fsN:0,xu:0,xuN:0,vf:0,vfN:0,vm:0,vmN:0,bun:0,bunN:0,add:0,addN:0,aff:0,affN:0,tot:0,rate:mk?mk.aff||0:0};if(!mk)return o;
  const q=mk.q||{},V=mkVm(mk),fs=mkS(mk,'fs'),xu=mkS(mk,'xu'),vf=mkS(mk,'vf'),vm=mkS(mk,'vm'),bun=mkS(mk,'bun'),add=P.live>=2?mkS(mk,'add'):0,aff=mkS(mk,'aff');let vfU=0,vmU=0,vmC=0;
  for(const r of rec.rows){const pr=r.price||0,sold=r.sold||0,del=Math.max(0,sold-(r.returns||0));if(!sold)continue;
    if(fs){const n=del*fs;o.fsN+=n;o.fs+=n*Math.min(pr*MKP.fs.rate,MKP.fs.cap)}
    if(xu){const n=del*xu;o.xuN+=n;o.xu+=n*Math.min(pr*MKP.xu.rate,MKP.xu.cap)}
    if(vf&&q.vf>0)vfU+=sold*MKP.vf.use*vf;
    if(vm&&q.vm>0){const k=mkKind(pr,V.min),u=sold*MKP.vmK[k].use*vm;vmU+=u}
    if(bun){const n=sold*MKP.bun.share*bun;o.bunN+=n;o.bun+=n*pr*MKP.bun.disc}
    if(add){const l=MKP.add.lift*add,n=sold*l/(1+l)*(1+MKP.add.cann);o.addN+=n;o.add+=n*pr*MKP.add.disc}
    if(aff&&P.aff>0){const l=P.aff,n=sold*(l/(1+l))*MKP.aff.attr;o.affN+=n;o.aff+=n*pr*mk.aff}}
  o.vfN=Math.min(q.vf||0,vfU);o.vf=o.vfN*MKP.vf.amt;o.vmN=Math.min(q.vm||0,vmU);o.vm=o.vmN*V.amt;
  for(const k of ['fs','xu','vf','vm','bun','add','aff']){o[k]=Math.round(o[k]);o[k+'N']=Math.round(o[k+'N'])}
  o.tot=o.fs+o.xu+o.vf+o.vm+o.bun+o.add+o.aff;return o}
function mkAny(mk){return!!(mk&&mk.on&&Object.keys(mk.on).some(k=>mk.on[k]>0&&(k!=='aff'||mk.aff>0)&&(k!=='vf'||(mk.q||{}).vf>0)&&(k!=='vm'||(mk.q||{}).vm>0)))}
function mkRun(_pl,s,d,args){mkFolInit(s);const P=mkPlan(s,d),r0=s.rushC||0,fol0=s.fol;s.rushC=(1+r0)*P.conv-1;MKCTX={s,L:P.L};let rec;
  try{rec=_pl.apply(null,args)}finally{s.rushC=r0;MKCTX=null}
  const o=mkCost(s,d,rec,P),mk=mkOf(d);
  if(o.tot){s.cash-=o.tot;rec.profit-=o.tot;rec.cashIn-=o.tot;rec.cash=s.cash;if(s.cash<0&&s.over!=='bankrupt')s.over='bankrupt'}
  s.affRun=mk&&mk.aff&&mkS(mk,'aff')?(s.affRun||0)+1:0;
  // followers from this month's sales, follower vouchers and coins (videos / lives are added by the story layer)
  const del=Math.max(0,rec.sold-rec.returns),g=Math.round(del*.15+o.vfN*.9+(mk?mkS(mk,'xu'):0)*rec.sold*MKP.xu.fol-fol0*.02);s.fol=Math.max(0,fol0+g);
  o.folG=g;o.conv=P.conv;rec.mk=o;return rec}
function mkSafe(d){return!!(d&&d.prods)}
{const _mix=mix;mix=function(s,p){const v=_mix(s,p),c=MKCTX;return c&&c.s===s&&c.L[p.key]?v*c.L[p.key]:v}}
{const _pl=play;play=function(s,d){if(!s||!mkSafe(d))return _pl.apply(this,arguments);
  const args=arguments,mk=mkOf(d);let base=null;
  if(s===G&&mkAny(mk)){try{const g=JSON.parse(JSON.stringify(s)),dd=JSON.parse(JSON.stringify(d));delete dd.mk;g.dlog=[];g.hist=g.hist.slice(-3);const b=mkRun(_pl,g,dd,[g,dd]);base={sold:b.sold,profit:b.profit,b:['netSales','fees','tax','cogs','retShip','spend','hold','freelance','extra','lost','adOrders'].map(k=>Math.round(b[k]||0))}}catch(e){console.error(e)}}
  const rec=mkRun(_pl,s,d,args);if(base&&rec.mk){rec.mk.vsN=Math.round(rec.sold-base.sold);rec.mk.vsP=Math.round(rec.profit-base.profit);rec.mk.b=base.b}return rec}}
{const _r=replay;replay=function(s0,v){MKNP=v==='noProg';try{return _r.apply(this,arguments)}finally{MKNP=false}}}
// the month plan carries the programs over (vouchers keep their quantity)
{const _f=freshD;freshD=function(prev){const r=_f.apply(this,arguments);try{const m=prev&&prev.mk;if(m){const on={},end=m.end||{};for(const k in (m.on||{}))if(m.on[k]>0&&!end[k])on[k]=1;r.mk={on,end:{},q:Object.assign({},m.q||{}),vmT:m.vmT||0,aff:on.aff?m.aff||0:0,linh:m.linh||0,jw:{}}}}catch(e){console.error(e)}return r}}
// ---------- player actions ----------
function mkD(){if(!D.mk)D.mk={on:{},end:{},q:{},vmT:0,aff:0,jw:{}};const m=D.mk;m.on=m.on||{};m.end=m.end||{};m.q=m.q||{};m.jw=m.jw||{};return m}
function mkShareNow(){try{if(LIVEON()){const L=LOs();return Math.max(.05,Math.round((1-lcumM(L.u))*100)/100)}}catch(e){}return 1}
function mkJoin(k){const m=mkD();if(m.on[k]>0){m.end[k]=0;return}m.on[k]=mkShareNow();m.end[k]=0;m.jw[k]=typeof wkIdx==='function'?wkIdx():0}
function mkLeave(k){const m=mkD();if(!(m.on[k]>0))return;const same=m.jw[k]!=null&&typeof wkIdx==='function'&&m.jw[k]===wkIdx()&&m.on[k]>=mkShareNow()-.01;if(same){m.on[k]=0;m.end[k]=0}else m.end[k]=m.end[k]?0:1}
function mkToggle(k){const m=mkD();if(m.on[k]>0&&!m.end[k])mkLeave(k);else mkJoin(k)}
function mkSetQ(k,q){const m=mkD();const q0=m.q[k];m.q[k]=q;if(q>0){if(!(m.on[k]>0))mkJoin(k);m.end[k]=0}else if(m.on[k]>0){mkLeave(k);if(!(m.on[k]>0))m.q[k]=0;else m.q[k]=q0}}
function mkSetRate(r){const m=mkD();m.aff=r;m.linh=S&&S.flags&&S.flags.linh&&(S.hearts.linh||0)>=1?1:0;if(r>0){if(!(m.on.aff>0))mkJoin('aff');m.end.aff=0}else if(m.on.aff>0){mkLeave('aff')}}
// bot helper: join a list of programs from the start of a month
function mkBotJoin(list){const m=mkD();for(const k of list){if(k==='vf'){m.q.vf=300;m.on.vf=1}else if(k==='vm'){m.q.vm=300;m.vmT=1;m.on.vm=1}else if(k==='aff'){m.aff=.08;m.on.aff=1}else m.on[k]=1;m.end[k]=0}}
// ---------- previews (same engine, copies of the state) ----------
function mkSim(mk){const g=JSON.parse(JSON.stringify(G)),d=JSON.parse(JSON.stringify(D));if(mk)d.mk=mk;else delete d.mk;g.dlog=[];g.hist=g.hist.slice(-3);const r=play(g,d);return{sold:r.sold,lost:r.lost,profit:r.profit,mk:r.mk||{}}}
function mkVariant(fn){const m=JSON.parse(JSON.stringify(mkD()));fn(m);return m}
let MKPV=null,MKPVK='';
function mkPreview(){const k=G.month+'|'+JSON.stringify(D)+'|'+G.prods.map(p=>p.stock).join(',')+'|'+G.mods.length+'|'+G.rating+'|'+(S.lo?Math.round(S.lo.u*10):0);if(MKPV&&MKPVK===k)return MKPV;
  const sh=mkShareNow(),cur=mkD(),base=mkSim(cur),out={base};
  const one=(key,set,off)=>{try{const on=mkVariant(set),of=mkVariant(off),a=mkSim(on),b=mkSim(of);out[key]={n:a.sold-b.sold,lost:a.lost-b.lost,cost:(a.mk.tot||0)-(b.mk.tot||0),net:a.profit-b.profit}}catch(e){console.error(e);out[key]={n:0,lost:0,cost:0,net:0}}};
  const onK=k=>m=>{if(!(m.on[k]>0))m.on[k]=sh;m.end[k]=0},offK=k=>m=>{m.on[k]=0};
  for(const k of ['fs','xu','bun','add'])one(k,onK(k),offK(k));
  one('vf',m=>{m.q.vf=m.q.vf||300;if(!(m.on.vf>0))m.on.vf=sh},offK('vf'));
  one('vm',m=>{m.q.vm=m.q.vm||300;if(!(m.on.vm>0))m.on.vm=sh},offK('vm'));
  one('aff',m=>{m.aff=m.aff||.08;if(!(m.on.aff>0))m.on.aff=sh},offK('aff'));
  MKPV=out;MKPVK=k;return out}
// ---------- Seller Hub tab ----------
function mkEstBox(e){const t=MKT();if(!e)return'';const c=e.net>=0?'pos':'neg';
  return`<div class="mk-est"><span>${t.eOrd} <b>${e.n>=0?'+':''}${fmtN(e.n)}</b></span><span>${t.eCost} <b>−${money(Math.max(0,e.cost))}</b></span><span>${t.eNet} <b class="${c}">${e.net>=0?'+':'−'}${money(Math.abs(e.net))}</b></span></div>${e.lost>3?`<p class="small warnc">${t.noStock}</p>`:''}`}
function mkBtn(k){const t=MKT(),m=mkD(),on=m.on[k]>0,end=!!m.end[k];return`<button class="mini mk-tg${on&&!end?' on':''}" data-mk="t:${k}">${!on?t.join:end?t.ending:t.joined}</button>`}
function saPromo(){const t=MKT(),m=mkD(),pv=mkPreview(),fl=mkFolInit(G),h=(G.folH||{})[G.month-1],live=G.prods.filter(p=>p.live<=G.month&&p.stock>0).length;
  const opt=(key,arr,cur,lab)=>`<div class="fsopt">${arr.map((v,i)=>`<button class="mini${cur===v?' on':''}" data-mk="${key}:${i}">${lab(v,i)}</button>`).join('')}</div>`;
  const card=(k,name,desc,body)=>`<div class="pcard mk-card"><div class="mk-h"><b>${name}</b>${body===undefined?mkBtn(k):''}</div><p class="small">${desc}</p>${body||''}${mkEstBox(pv[k])}</div>`;
  const last=G.hist[G.hist.length-1],lm=last&&last.mk&&last.mk.tot?`<p class="lbl">${t.last}</p>${mkRepLines(last).join('')}`:'';
  const cr=(()=>{const r=m.aff||0;if(!r||!(m.on.aff>0))return'';const n=Math.max(1,Math.round(MKP.aff.k*(1-Math.exp(-r/MKP.aff.s))*40*((G.affRun||0)>=1?1:MKP.aff.ramp))),hs=MKHANDLE.slice().sort((a,b)=>hsh(a+G.month,1)-hsh(b+G.month,1)).slice(0,Math.min(6,n));
    if(m.linh&&r>=.1)hs.unshift('@linh.live');return`<p class="small"><b>${t.affC}:</b> ${hs.join(', ')}${n>hs.length?` +${n-hs.length}`:''}</p>${(G.affRun||0)<1?`<p class="small">${t.affRamp}</p>`:''}${m.linh&&r>=.1?`<p class="small pos">${t.linh}</p>`:''}`})();
  return`<p><b>${t.title}</b></p><p class="small">${t.lead}</p>
   <div class="pcard mk-fol"><div class="mk-h"><b>👥 ${t.fol}: ${fmtN(fl)}</b><small>${h!=null?t.folLast(h):''}</small></div><p class="small">${t.folD((mkFolLift(G)*100).toFixed(1))}</p></div>
   ${card('fs',t.fs,t.fsD)}${card('xu',t.xu,t.xuD)}
   <p class="lbl">${t.vch}</p>
   ${card('vf',t.vf,t.vfD,`<p class="small">${t.qty}</p>${opt('vf',MKP.qty,(m.on.vf>0?m.q.vf:0)||0,v=>v?fmtN(v):t.off)}`)}
   ${card('vm',t.vm,t.vmD,`${opt('vt',[0,1],m.vmT||0,i=>t.vmO(money(MKP.vm[i].amt),money(MKP.vm[i].min)))}<p class="small">${t.qty}</p>${opt('vm',MKP.qty,(m.on.vm>0?m.q.vm:0)||0,v=>v?fmtN(v):t.off)}`)}
   <p class="lbl">${t.combo}</p>${card('bun',t.bun,t.bunD)}${live>=2?card('add',t.add,t.addD):`<div class="pcard mk-card"><div class="mk-h"><b>${t.add}</b></div><p class="small">${t.addD}</p><p class="small warnc">${t.addNeed}</p></div>`}
   ${card('aff',t.aff,t.affD,`<p class="small">${t.affR}</p>${opt('aff',MKP.rates,m.on.aff>0?m.aff||0:0,v=>v?Math.round(v*100)+'%':t.off)}${cr}`)}
   <p class="small">${t.eNote}</p>${lm}`}
for(const l of ['vi','en'])if(W21&&W21[l]&&W21[l].sTabs)W21[l].sTabs.mk=MKX[l].tab;
{const _sa=sellerApp;sellerApp=function(tab){const mine=(tab||SAT)==='mk';const r=_sa.apply(this,mine?['o']:arguments);try{mkTab(mine)}catch(e){console.error(e)}return r}}
function mkTab(mine){const ph=document.querySelector('.ph.sa'),bar=ph&&ph.querySelector('.satabs');if(!bar)return;
  if(!bar.querySelector('[data-sat="mk"]')){const b=document.createElement('button');b.className='sat';b.dataset.sat='mk';b.textContent=MKT().tab;const w=bar.querySelector('[data-sat="w"]');bar.insertBefore(b,w||null);b.onclick=()=>{sfx('tick');sellerApp('mk')}}
  if(!mine){if(SAT==='o')mkFeedTags(ph);return}
  SAT='mk';bar.querySelectorAll('.sat').forEach(b=>b.classList.toggle('on',b.dataset.sat==='mk'));
  const body=ph.querySelector('.phbody');[...body.children].forEach(c=>{if(c!==bar&&!c.classList.contains('samsg'))c.remove()});
  body.insertAdjacentHTML('beforeend',`<div class="mk-body">${saPromo()}</div>`);
  body.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const [k,i]=b.dataset.mk.split(':');
    if(k==='t')mkToggle(i);else if(k==='vf'||k==='vm')mkSetQ(k,MKP.qty[+i]);else if(k==='vt')mkD().vmT=+i;else if(k==='aff')mkSetRate(MKP.rates[+i]);
    PROJ=null;sfx('tick');save();toast(MKT().ok);const sc0=document.querySelector('#ui .sheet'),sc=sc0?sc0.scrollTop:0;sellerApp('mk');const nb=document.querySelector('#ui .sheet');if(nb)nb.scrollTop=sc})}
// live order feed: tag the orders that came through a program
{const _mo=mkOrder;mkOrder=function(P,L){const o=_mo.apply(this,arguments);try{const m=D&&D.mk;if(m&&m.on){const r=Math.random(),on=k=>m.on[k]>0;
  const a=on('aff')&&m.aff?mkAffLift(G,m):0;let acc=0;const tg=MKT().tg;
  if(a&&r<(acc+=a/(1+a)*MKP.aff.attr)){o.tg='🤝 '+(m.linh&&m.aff>=.1&&Math.random()<.3?'@linh.live':MKHANDLE[Math.floor(Math.random()*MKHANDLE.length)])}
  else if(on('bun')&&o.q===1&&r<(acc+=.15)){o.q=2;o.tg=tg.bun}
  else if(on('add')&&G.prods.length>=2&&r<(acc+=.06)){o.q=Math.max(2,o.q);o.tg=tg.add}
  else if(on('vm')&&(m.q||{}).vm>0&&r<(acc+=.12)){o.tg=tg.vm}
  else if(on('vf')&&(m.q||{}).vf>0&&r<(acc+=.15)){o.tg=tg.vf}
  else if(on('fs')&&r<(acc+=.35)){o.tg=tg.fs}
  else if(on('xu')&&r<(acc+=.2)){o.tg=tg.xu}}}catch(e){}return o}}
function mkFeedTags(ph){const L=LOs();if(!L)return;const rows=ph.querySelectorAll('.saol .sao');rows.forEach((el,i)=>{const o=L.feed[i];if(o&&o.tg&&!el.querySelector('.mktg')){const sp=el.children[1];if(sp)sp.insertAdjacentHTML('beforeend',` <small class="mktg">${o.tg}</small>`)}})}
// ---------- month end: followers from videos / livestreams, report lines ----------
function mkRepLines(r){const t=MKT(),o=r.mk||{},ln=(a,b)=>`<div class="ln neg mk-ln"><span>${a}</span><b>−${money(b)}</b></div>`,out=[];
  if(o.fs)out.push(ln(t.rFs(o.fsN),o.fs));if(o.xu)out.push(ln(t.rXu(o.xuN),o.xu));if(o.vf)out.push(ln(t.rVf(o.vfN),o.vf));if(o.vm)out.push(ln(t.rVm(o.vmN),o.vm));
  if(o.bun)out.push(ln(t.rBun(o.bunN),o.bun));if(o.add)out.push(ln(t.rAdd(o.addN),o.add));if(o.aff)out.push(ln(t.rAff(Math.round((o.rate||0)*100),o.affN),o.aff));return out}
function mkMonthEnd(r){if(!r)return;const d=S.d||{},vids=(d.video||0)+(D.focus&&D.focus.media?2:0)+(D.prods||[]).reduce((a,o)=>a+((o&&o.video)||0),0),lives=Math.max(d.live||0,D.acts&&D.acts.live?1:0);
  const extra=Math.round(vids*12+lives*40);G.fol=(G.fol||0)+extra;const g=((r.mk&&r.mk.folG)||0)+extra;G.folH=G.folH||{};G.folH[r.m]=g;
  const t=MKT();let tries=0;const inj=()=>{const sh=document.querySelector('#ui .sheet'),tot=sh&&sh.querySelector('.ln.tot');if(!sh||!tot||sh.querySelector('.mk-rep')){if(!sh||!tot)if(++tries<8)setTimeout(inj,150);return}
    const lines=mkRepLines(r),o=r.mk||{};
    tot.insertAdjacentHTML('beforebegin',`<div class="mk-rep">${lines.length?`<p class="small"><b>${t.rep}</b></p>${lines.join('')}${o.vsN!=null?`<p class="small">${t.rVs(o.vsN,o.vsP)}</p>`:''}`:''}<p class="small">${t.rFol(g,G.fol)}</p></div>`)};inj()}
{const _c=closeMonthR;closeMonthR=function(){const n=G&&G.hist?G.hist.length:0;const r=_c.apply(this,arguments);try{if(G&&G.hist.length>n)mkMonthEnd(G.hist[G.hist.length-1])}catch(e){console.error(e)}return r}}
// ---------- shop page and product page ----------
function mkChips(){const t=MKT(),m=D&&D.mk;if(!m||!m.on)return[];const on=k=>m.on[k]>0,out=[];const q=m.q||{},V=mkVm(m);
  if(on('fs'))out.push(t.chip.fs);if(on('xu'))out.push(t.chip.xu);if(on('vf')&&q.vf>0)out.push(t.chip.vf);if(on('vm')&&q.vm>0)out.push('🎟 '+t.vmO(money(V.amt),money(V.min)));
  if(on('bun'))out.push(t.chip.bun);if(on('add')&&G.prods.length>=2)out.push(t.chip.add);return out}
{const _sv=shopView;shopView=function(){const r=_sv.apply(this,arguments);try{const ui=$('ui'),st=ui&&ui.querySelector('.sv-stats');if(st){const b=st.children[2]&&st.children[2].querySelector('b');if(b)b.textContent=fmtK(mkFolInit(G));
    const ch=mkChips();if(ch.length){let v=ui.querySelector('.sv-vou');if(!v){st.insertAdjacentHTML('afterend','<div class="sv-vou"></div>');v=ui.querySelector('.sv-vou')}v.insertAdjacentHTML('beforeend',ch.map(c=>`<span class="mkchip">${c}</span>`).join(''))}}}catch(e){console.error(e)}return r}}
{const _pp=productPage;productPage=function(){const r=_pp.apply(this,arguments);try{const s=document.querySelector('#ui .sv-ship'),ch=mkChips();if(s&&ch.length)s.insertAdjacentHTML('beforeend',ch.map(c=>`<p class="mkchip2">${c}</p>`).join(''));
    const sh=document.querySelector('#ui .sv-shop small');if(sh)sh.insertAdjacentHTML('beforeend',` · 👥 ${fmtK(mkFolInit(G))}`)}catch(e){console.error(e)}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>.mk-card{margin:0 0 7px}.mk-h{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap}.mk-h b{font-size:14px}
.mk-card .small,.mk-fol .small{margin:3px 0;font-size:13px!important;line-height:1.35}.mk-tg{font-size:12px!important;padding:3px 8px!important;margin:0!important;min-height:0!important;white-space:nowrap}.mk-tg.on{background:#3f9a5a!important;color:#fff!important}
.mk-est{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;background:#f6efdd;border-radius:6px;padding:4px 6px;margin-top:4px}.mk-est b{font-size:12px}
.mktg{display:inline-block;background:#fde7c8;color:#7a3b12;border-radius:5px;padding:0 4px;font-size:11px;margin-left:2px}.mkchip{background:#fff3d6;color:#8a3b12}.mkchip2{color:#2f7a4a}
.mk-rep{margin:4px 0}</style>`);

// PM: reviewer balance (1 Jan 2027). Program lifts add up and are capped (+20% conversion, +15% units); Freeship+'s sale-month bonus only when the shop joined the sale; vouchers priced from this month's expected sales
// reviewer's proposed balance (see review34.md): numbers + additive, capped program lifts + forward voucher estimate
MKP.fs.conv=.08;MKP.fs.camp=.15;MKP.xu.rate=.015;MKP.xu.cap=3500;MKP.vf.use=.22;MKP.vmK[2].use=.2;MKP.bun.lift=.06;MKP.bun.share=.25;MKP.aff.k=.12;MKP.aff.attr=2.5;
mkEst=function(s,key){const h=s.hist[s.hist.length-1],n=Math.max(1,s.prods.length),r=h&&h.rows?h.rows.find(x=>x.key===key):null,mo=moy(s.month),pm=moy(s.month-1),cf=m=>CAMP[m]?CAMP[m][1]:1;
  return Math.max(20,(r?r.sold:(h?h.sold/n:60))*SEASON[mo-1]/SEASON[pm-1]*cf(mo)/cf(pm))};
mkPlan=function(s,d){const mk=mkOf(d),mo=moy(s.month),camp=!!CAMP[mo]&&!!(d&&d.join),L={},info={};let conv=1;const fol=mkFolLift(s);
  if(mk){const fs=mkS(mk,'fs'),xu=mkS(mk,'xu'),vf=mkS(mk,'vf'),vm=mkS(mk,'vm'),q=mk.q||{};let cs=fs*(camp?MKP.fs.camp:MKP.fs.conv)+xu*MKP.xu.conv;
    if(vf&&q.vf>0){const E=s.prods.reduce((a,p)=>a+mkEst(s,p.key),0)*MKP.vf.use*vf,cov=Math.min(1,q.vf/Math.max(1,E));cs+=MKP.vf.conv*vf*cov}conv=1+Math.min(.2,cs);
    let vmE=0;const V=mkVm(mk);if(vm&&q.vm>0){s.prods.forEach((p,i)=>{const k=mkKind(mkPrice(s,d,i),V.min);info[p.key]={k};vmE+=mkEst(s,p.key)*MKP.vmK[k].use*vm})}
    const vmCov=vmE?Math.min(1,q.vm/vmE):0,live=s.prods.filter(p=>p.live<=s.month&&p.stock>0).length,aff=mkAffLift(s,mk)*mkS(mk,'aff');
    s.prods.forEach(p=>{let u=0;const I=info[p.key];if(I&&vmCov){const K=MKP.vmK[I.k];u+=(K.lift+K.conv)*vm*vmCov}u+=MKP.bun.lift*mkS(mk,'bun');if(live>=2)u+=MKP.add.lift*mkS(mk,'add');u+=aff;L[p.key]=(1+fol)*(1+Math.min(.15,u))});
    return{conv,L,live,aff,vmCov}}
  s.prods.forEach(p=>{L[p.key]=1+fol});return{conv,L,live:0,aff:0,vmCov:0}};

