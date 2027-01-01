// ===== v3.4 / v3.5 marketplace programs (owner: Promos engineer) =====
// Seller Hub "Promos" tab. Platform programs: Voucher Xtra (engine path D.vx, fee K.VX) and the co-funded voucher
// (platform 70% / shop 30%). Shop vouchers (follower, min-spend), bundle / add-on deals, followers and the open affiliate plan.
// Everything is a monthly decision in D.mk, settled inside play() (wrapped), so previews, the live order projection,
// replays and the month report all see the same numbers.
// D.mk = {on:{vx,cf,vf,vm,bun,add,aff: share of the month 0..1}, end:{k:1 = stops at month end}, q:{vf,vm}, vmT:0|1, cfT:0|1,
//         aff:rate, jw:{k:day joined}}.  D.vx stays the engine switch; D.mk.on.vx is its share of the month (missing = whole month).
// v3.5: Freeship+ and Coins+ removed (discontinued in the real market); stacked lifts use a smooth diminishing-returns curve.
const MKP={cf:{opt:[{pct:.1,cap:25000,use:.4,conv:.06},{pct:.15,cap:40000,use:.5,conv:.1}],seller:.3,camp:1.2},
  vf:{amt:10000,use:.22,conv:.05,fol:.9},
  vm:[{amt:15000,min:199000},{amt:25000,min:399000}],vmK:{1:{use:.45,conv:.05,lift:0},2:{use:.2,conv:0,lift:.10},3:{use:.03,conv:0,lift:.02}},
  bun:{disc:.05,lift:.06,share:.25},add:{disc:.15,lift:.06,cann:.3},aff:{k:.12,s:.08,attr:2.5,ramp:.6,linh:.02},
  fol:{per:40000,max:.1},
  // diminishing returns on the sum of lifts x: full effect up to k (a single program gets its card number), then A·(1−e^(−(x−k)/A)).
  // vx: share of Voucher Xtra's pull that overlaps with other conversion programs (one platform voucher per order) [assumption]
  dr:{c:.35,u:.25,k:.08,vx:.1},
  qty:[0,100,300,1000],rates:[0,.05,.08,.1,.15,.2]};
const MKKEYS=['vx','cf','vf','vm','bun','add','aff'];
const MKHANDLE=['@meoreview','@sandealcungtram','@nhacuabin','@tuanunbox','@ngocmakeup','@khadaphop','@bepnhaMy','@hieu.review'];
function mkPc(v){const s=String(Math.round(v*1000)/10);return LANG==='vi'?s.replace('.',','):s}
const mkVXP=()=>({fee:K.VX,cap:K.VXCAP,lift:K.VXB-1});
const MKX={vi:{tab:'Khuyến mãi',title:'Khuyến mãi của shop',
  lead:'Gói nào cũng tốn tiền, coi dòng "Lãi thêm" rồi hẵng bật. Gói tự gia hạn mỗi tháng tới khi bạn huỷ; bật giữa tháng thì chỉ tính phần tháng còn lại.',
  sat:p=>`⚠️ Đang chồng nhiều gói: bật thêm gói nữa giờ chỉ còn khoảng ${p}% hiệu quả, mà phí vẫn trừ đủ.`,
  fol:'Người theo dõi',folD:p=>`Tăng nhờ đơn bán, video, livestream và voucher theo dõi. Khách theo dõi quay lại mua: +${p}% đơn (càng đông thì tăng càng chậm).`,folLast:n=>`tháng trước ${n>=0?'+':''}${fmtN(n)}`,
  plat:'Chương trình của sàn',
  vx:'Voucher Xtra',vxD:(f,c,l)=>`Sàn phát thêm mã giảm cho khách ở trang sản phẩm và livestream: đơn tự nhiên +${l}%, quảng cáo ra đơn tốt hơn. Phí ${f}% giá mỗi món giao thành công, tối đa ${c}/món.`,
  vxLock:'🔒 Chưa mở. Thân với anh Khải (3 ♥) ảnh sẽ chỉ cách đăng ký.',
  vxLine:on=>`🎟 Voucher Xtra: ${on?'đang bật':'đang tắt'} · bật/tắt ở Kênh Bán → Khuyến mãi`,
  cf:'Voucher đồng tài trợ',cfD:(p,s)=>`Mã giảm của sàn: sàn chịu ${p}% tiền giảm, shop chịu ${s}%. Mức càng sâu thì càng nhiều khách săn mã.`,
  cfO:(p,c)=>`Giảm ${p}%, tối đa ${c}`,cfI:(u,c,cc)=>`Khoảng ${u}% đơn dùng mã · chuyển đổi +${c}% (+${cc}% tháng sale có đăng ký; ít hơn chút khi bật Voucher Xtra)`,
  vch:'Voucher của shop',vf:a=>`Voucher theo dõi shop: giảm ${a}`,
  vfD:(a,u,c)=>`Khách mới bấm theo dõi là nhận mã ${a}, mỗi người xài 1 lần (khoảng ${u}% đơn của khách mới). Chuyển đổi +${c}% và shop có thêm người theo dõi. Tiền giảm shop tự chịu.`,
  vm:'Voucher đơn tối thiểu',vmD:l=>`Đặt mức tối thiểu cao hơn giá 1 món thì khách phải bỏ thêm món thứ hai vô giỏ (+${l}% số món). Nếu 1 món đã đủ mức, mã chỉ là giảm thẳng, dễ lẹm lời.`,
  vmO:(a,m)=>`Giảm ${a} đơn từ ${m}`,vmFit:(n2,n1,t)=>`Shop bạn: ${n2}/${t} sản phẩm phải mua 2 món mới đủ${n1?` · ⚠️ ${n1}/${t} sản phẩm 1 món đã đủ (giảm thẳng)`:''}`,
  qty:'Số mã mỗi tháng',off:'Tắt',
  combo:'Combo & mua kèm',bun:d=>`Mua 2 giảm ${d}%`,bunD:(s,d,l)=>`Khoảng ${s}% số món bán ra đi theo combo 2 món, giảm ${d}%. Tổng số món +${l}%, nhưng lời mỗi món mỏng hơn.`,
  add:'Mua kèm deal sốc',addD:(d,l)=>`Mua món này được mua kèm món khác giảm ${d}%: +${l}% số món. Cần ít nhất 2 sản phẩm đang bán.`,addNeed:'Cần ít nhất 2 sản phẩm đang bán.',
  aff:'Tiếp thị liên kết (KOC gắn giỏ)',affD:a=>`KOC tự chọn sản phẩm để gắn giỏ vô video. Hoa hồng càng cao càng nhiều kênh nhận gắn. Có điều hoa hồng tính trên mọi đơn bấm qua link, kể cả khách đằng nào cũng mua: cứ khoảng ${a} đơn trả hoa hồng mới có 1 đơn mới thật. Đơn hoàn không tính hoa hồng.`,
  affR:'Hoa hồng',affC:'KOC đang gắn giỏ',affRamp:p=>`Tháng đầu KOC mới bắt đầu nhận hàng, hiệu quả khoảng ${p}%.`,linh:'Linh (KOL) cũng gắn giỏ vì quen shop: thêm chút đơn.',
  join:'Tham gia',joined:'Đang chạy ✓ · Huỷ',ending:'Ngừng cuối tháng · Giữ lại',
  est:'Ước tính tháng này',eOrd:'Đơn thêm',eCost:'Chi phí',eNet:'Lãi thêm',eNote:'Ước tính theo hàng tồn và kế hoạch hiện tại, chưa tính người theo dõi và đánh giá tăng thêm về sau.',
  noStock:'Thiếu hàng: đơn tăng thêm sẽ thành đơn hụt. Nhập thêm hàng trước.',ok:'✅ Đã cập nhật khuyến mãi.',
  last:'Tháng trước',rep:'🏷️ Chương trình sàn và khuyến mãi',inFee:'đã tính trong phí sàn',
  rVx:n=>`Voucher Xtra · ${fmtN(n)} món`,rCf:n=>`Voucher đồng tài trợ (phần shop) · ${fmtN(n)} lượt`,rFs:n=>`Gói cũ đã ngừng · ${fmtN(n)} đơn`,rXu:n=>`Gói cũ đã ngừng · ${fmtN(n)} đơn`,rVxR:'Voucher Xtra: hoàn phí những ngày chưa tham gia',
  rVf:n=>`Voucher theo dõi · ${fmtN(n)} lượt`,rVm:n=>`Voucher đơn tối thiểu · ${fmtN(n)} lượt`,
  rBun:n=>`Mua 2 giảm ${mkPc(MKP.bun.disc)}% · ${fmtN(n)} món`,rAdd:n=>`Mua kèm deal sốc · ${fmtN(n)} món`,rAff:(r,n)=>`Hoa hồng KOC ${r}% · ${fmtN(n)} đơn`,
  rVs:(n,p)=>`So với không tham gia: ${n>=0?'+':''}${fmtN(n)} đơn, <span style="white-space:nowrap">lãi ${p>=0?'+':'−'}${money(Math.abs(p))}</span>`,rFol:(g,t)=>`👥 Người theo dõi ${g>=0?'+':''}${fmtN(g)} (tổng ${fmtN(t)})`,
  tg:{vx:'🎟 Xtra',cf:'🎟 Mã sàn',vf:'🎟 Theo dõi',vm:'🎟 Voucher',bun:'🎁 Mua 2',add:'➕ Deal sốc'},
  chip:{cf:(p,c)=>`🎟 Mã sàn giảm ${p}% tối đa ${c}`,vf:a=>`🎟 Theo dõi shop nhận ${a}`,bun:d=>`🎁 Mua 2 giảm ${d}%`,add:'➕ Mua kèm deal sốc'},
  unlock:'Anh bật sẵn cho em rồi đó, muốn tắt thì vô Kênh Bán → Khuyến mãi nha.'},
 en:{tab:'Promos',title:'Shop promotions',
  lead:'Every program costs money, so check "Extra profit" before you join. Programs renew monthly until you cancel; joining mid-month only counts the rest of the month.',
  sat:p=>`⚠️ You're stacking a lot: one more program now works at only about ${p}%, and you still pay its full cost.`,
  fol:'Followers',folD:p=>`Grow with sales, videos, livestreams and the follower voucher. Followers come back to buy: +${p}% orders (growth slows as the number rises).`,folLast:n=>`last month ${n>=0?'+':''}${fmtN(n)}`,
  plat:'Platform programs',
  vx:'Voucher Xtra',vxD:(f,c,l)=>`The platform shows extra vouchers to buyers on your product page and in livestreams: organic orders +${l}%, ads convert better. Fee ${f}% of each delivered item, up to ${c} per item.`,
  vxLock:'🔒 Locked. Get close to Khải (3 ♥) and he\'ll show you how to sign up.',
  vxLine:on=>`🎟 Voucher Xtra: ${on?'on':'off'} · change it in Seller Hub → Promos`,
  cf:'Co-funded voucher',cfD:(p,s)=>`A platform voucher: the platform pays ${p}% of the discount, you pay ${s}%. A deeper voucher draws more deal hunters.`,
  cfO:(p,c)=>`${p}% off, up to ${c}`,cfI:(u,c,cc)=>`About ${u}% of orders use it · conversion +${c}% (+${cc}% in sale months you join; a bit less with Voucher Xtra on)`,
  vch:'Shop vouchers',vf:a=>`Follower voucher: ${a} off`,
  vfD:(a,u,c)=>`New buyers who follow the shop get ${a} off, once each (about ${u}% of new buyers' orders). Conversion +${c}% and more followers. You pay the discount.`,
  vm:'Minimum-spend voucher',vmD:l=>`Set the minimum above the price of one item and buyers add a second one to qualify (+${l}% units). If one item already qualifies, the code is just a discount and eats your margin.`,
  vmO:(a,m)=>`${a} off ${m}+`,vmFit:(n2,n1,t)=>`Your shop: ${n2}/${t} products need 2 items to qualify${n1?` · ⚠️ ${n1}/${t} qualify with 1 item (plain discount)`:''}`,
  qty:'Codes per month',off:'Off',
  combo:'Bundles and add-ons',bun:d=>`Buy 2, save ${d}%`,bunD:(s,d,l)=>`About ${s}% of units sell as 2-packs at ${d}% off. Total units +${l}%, but a thinner margin per unit.`,
  add:'Add-on deal',addD:(d,l)=>`Buyers of this item can add another product at ${d}% off: +${l}% units. Needs at least 2 products on sale.`,addNeed:'Needs at least 2 products on sale.',
  aff:'Affiliate plan (creators tag your products)',affD:a=>`Creators (KOCs) pick your products and tag them in their videos. A higher commission gets more of them on board. But you pay on every order through their links, including buyers who would have bought anyway: about ${a} paid orders for each truly new one. Returned orders pay no commission.`,
  affR:'Commission',affC:'Creators tagging you',affRamp:p=>`In the first month creators are only starting to pick it up: about ${p}% of the effect.`,linh:'Linh (KOL) tags you too because she knows the shop: a few more orders.',
  join:'Join',joined:'Running ✓ · Cancel',ending:'Stops at month end · Keep',
  est:'Estimate for this month',eOrd:'Extra orders',eCost:'Cost',eNet:'Extra profit',eNote:'Based on your current stock and plan. Extra followers and reviews later are not counted.',
  noStock:'Low stock: the extra orders will be missed. Restock first.',ok:'✅ Promos updated.',
  last:'Last month',rep:'🏷️ Platform programs and promos',inFee:'already in platform fees',
  rVx:n=>`Voucher Xtra · ${fmtN(n)} items`,rCf:n=>`Co-funded voucher (your share) · ${fmtN(n)} used`,rFs:n=>`Retired program · ${fmtN(n)} orders`,rXu:n=>`Retired program · ${fmtN(n)} orders`,rVxR:'Voucher Xtra: fee back for the days before you joined',
  rVf:n=>`Follower voucher · ${fmtN(n)} used`,rVm:n=>`Min-spend voucher · ${fmtN(n)} used`,
  rBun:n=>`Buy 2, save ${mkPc(MKP.bun.disc)}% · ${fmtN(n)} units`,rAdd:n=>`Add-on deal · ${fmtN(n)} units`,rAff:(r,n)=>`Creator commission ${r}% · ${fmtN(n)} orders`,
  rVs:(n,p)=>`Versus not joining: ${n>=0?'+':''}${fmtN(n)} orders, <span style="white-space:nowrap">profit ${p>=0?'+':'−'}${money(Math.abs(p))}</span>`,rFol:(g,t)=>`👥 Followers ${g>=0?'+':''}${fmtN(g)} (total ${fmtN(t)})`,
  tg:{vx:'🎟 Xtra',cf:'🎟 Platform voucher',vf:'🎟 Follow',vm:'🎟 Voucher',bun:'🎁 Buy 2',add:'➕ Add-on'},
  chip:{cf:(p,c)=>`🎟 Platform voucher ${p}% off, up to ${c}`,vf:a=>`🎟 Follow the shop for ${a} off`,bun:d=>`🎁 Buy 2, save ${d}%`,add:'➕ Add-on deal'},
  unlock:'I\'ve switched it on for you. To turn it off, go to Seller Hub → Promos.'}};
const MKT=()=>MKX[LANG]||MKX.vi;
// Khải's unlock line now points to the Promos tab (the morning plan no longer has the checkbox)
try{for(const l of ['vi','en'])if(ST[l]&&ST[l].vxUnlock){const a=ST[l].vxUnlock.slice(0,2);a.push(MKX[l].unlock);ST[l].vxUnlock=a}}catch(e){}
let MKCTX=null,MKNP=false;
function mkOf(d){return d&&d.mk&&!MKNP?d.mk:null}
function mkS(mk,k){return mk&&mk.on?Math.max(0,Math.min(1,+mk.on[k]||0)):0}
// soft knee: full effect up to MKP.dr.k, then A·(1−e^(−(x−k)/A)) (same slope at the knee, so no jump)
function mkDR(x,A){const k=MKP.dr.k;return x<=0?0:x<=k?x:k+A*(1-Math.exp(-(x-k)/A))}
function mkDRm(x,A){const k=MKP.dr.k;return x<=k?1:Math.exp(-(x-k)/A)}
// Voucher Xtra share of the month (engine switch d.vx; a missing share = the whole month, as in old saves)
function mkVxS(d){if(!d||!d.vx)return 0;const m=d.mk;return m&&m.on&&m.on.vx!=null&&+m.on.vx>0?Math.min(1,+m.on.vx):1}
function mkFolInit(s){if(s.fol==null){const tot=(s.hist||[]).reduce((a,h)=>a+(h.sold||0),0);s.fol=80+Math.round(tot*.3)}return s.fol}
// smooth follower lift: slope 1/per at the start, approaches max (no hard stop)
function mkFolLift(s){const x=(s.fol||0)/MKP.fol.per,M=MKP.fol.max;return x>0?M*(1-Math.exp(-x/M)):0}
// share of orders from buyers who don't follow yet (the follower voucher is claimed once per new follower)
function mkNewShare(s){const f=mkFolLift(s);return 1/(1+f)}
function mkAffLift(s,mk){const r=mk&&mk.aff||0;if(!r)return 0;return(MKP.aff.k*(1-Math.exp(-r/MKP.aff.s))+(mk.linh&&r>=.1?MKP.aff.linh:0))*((s.affRun||0)>=1?1:MKP.aff.ramp)*(.6+.4*(s.rating||70)/100)}
function mkVm(mk){return MKP.vm[mk&&mk.vmT?1:0]}
function mkCfO(mk){return MKP.cf.opt[mk&&mk.cfT?1:0]}
function mkKind(pe,min){return pe>=min?1:pe*2>=min?2:3}
function mkPrice(s,d,i){const p=s.prods[i],dp=d.prods[i]||{},mo=moy(s.month),join=!!(CAMP[mo]&&d.join&&s.pen<6);return(dp.price||PROD[p.key].ref)*(1-(dp.promo||0))*(join?1-(d.disc||0):1)}
// expected sales this month, from last month scaled by season and sale months
function mkEst(s,key){const h=s.hist[s.hist.length-1],n=Math.max(1,s.prods.length),r=h&&h.rows?h.rows.find(x=>x.key===key):null,mo=moy(s.month),pm=moy(s.month-1),cf=m=>CAMP[m]?CAMP[m][1]:1;
  return Math.max(20,(r?r.sold:(h?h.sold/n:60))*SEASON[mo-1]/SEASON[pm-1]*cf(mo)/cf(pm))}
// lifts applied before the settlement: shop-wide conversion (through rushC, so ads convert better too) and per-product units (through mix).
// Both groups go through mkDR, so stacking always adds something, with less each time. Voucher Xtra already fills part of the conversion curve.
function mkPlan(s,d){const mk=mkOf(d),mo=moy(s.month),camp=!!CAMP[mo]&&!!(d&&d.join)&&(s.pen||0)<6,L={},info={};const fol=mkFolLift(s),vxS=mkVxS(d);
  // partial Voucher Xtra month: the engine applies K.VXB to the whole month, so scale the organic pull back to the joined share
  const vxC=vxS>0&&vxS<1?(1+(K.VXB-1)*vxS)/K.VXB:1;
  if(mk){const cf=mkS(mk,'cf'),vf=mkS(mk,'vf'),vm=mkS(mk,'vm'),q=mk.q||{},O=mkCfO(mk);let cs=cf*O.conv*(camp?MKP.cf.camp:1);
    if(vf&&q.vf>0){const E=s.prods.reduce((a,p)=>a+mkEst(s,p.key),0)*mkNewShare(s)*MKP.vf.use*vf,cov=Math.min(1,q.vf/Math.max(1,E));cs+=MKP.vf.conv*vf*cov}
    const o=MKP.dr.vx*vxS,A=MKP.dr.c,conv=1+mkDR(o+cs,A)-mkDR(o,A),satC=cs>0?mkDRm(o+cs,A):1;
    let vmE=0;const V=mkVm(mk);if(vm&&q.vm>0){s.prods.forEach((p,i)=>{const k=mkKind(mkPrice(s,d,i),V.min);info[p.key]={k};vmE+=mkEst(s,p.key)*MKP.vmK[k].use*vm})}
    const vmCov=vmE?Math.min(1,q.vm/vmE):0,live=s.prods.filter(p=>p.live<=s.month&&p.stock>0).length,aff=mkAffLift(s,mk)*mkS(mk,'aff');let uMax=0;
    s.prods.forEach(p=>{let u=0;const I=info[p.key];if(I&&vmCov){const K2=MKP.vmK[I.k];u+=(K2.lift+K2.conv)*vm*vmCov}u+=MKP.bun.lift*mkS(mk,'bun');if(live>=2)u+=MKP.add.lift*mkS(mk,'add');u+=aff;uMax=Math.max(uMax,u);
      L[p.key]=(1+fol)*(1+mkDR(u,MKP.dr.u))*vxC});
    return{conv,L,live,aff,vmCov,satC,satU:uMax>0?mkDRm(uMax,MKP.dr.u):1,cs,o}}
  s.prods.forEach(p=>{L[p.key]=(1+fol)*vxC});return{conv:1,L,live:0,aff:0,vmCov:0,satC:1,satU:1,cs:0,o:0}}
// costs charged after the settlement, from the real rows (delivered = sold − returns)
function mkCost(s,d,rec,P){const mk=mkOf(d),o={vx:0,vxN:0,vxF:0,cf:0,cfN:0,vf:0,vfN:0,vm:0,vmN:0,bun:0,bunN:0,add:0,addN:0,aff:0,affN:0,tot:0,rate:mk?mk.aff||0:0};
  const vxS=mkVxS(d);
  if(d&&d.vx&&!MKNP)for(const r of rec.rows){const del=Math.max(0,(r.sold||0)-(r.returns||0)),f=Math.min((r.price||0)*K.VX,K.VXCAP)*del;o.vxN+=del*vxS;o.vxF+=f*vxS;o.vx-=f*(1-vxS)}// o.vx<0: refund for the days before joining
  if(mk){const q=mk.q||{},V=mkVm(mk),O=mkCfO(mk),cf=mkS(mk,'cf'),vf=mkS(mk,'vf'),vm=mkS(mk,'vm'),bun=mkS(mk,'bun'),add=P.live>=2?mkS(mk,'add'):0,aff=mkS(mk,'aff'),ns=mkNewShare(s);let vfU=0,vmU=0;
    for(const r of rec.rows){const pr=r.price||0,sold=r.sold||0,del=Math.max(0,sold-(r.returns||0));if(!sold)continue;
      if(cf){const n=del*O.use*cf;o.cfN+=n;o.cf+=n*Math.min(pr*O.pct,O.cap)*MKP.cf.seller}
      if(vf&&q.vf>0)vfU+=sold*ns*MKP.vf.use*vf;
      if(vm&&q.vm>0){const k=mkKind(pr,V.min);vmU+=sold*MKP.vmK[k].use*vm}
      if(bun){const n=del*MKP.bun.share*bun;o.bunN+=n;o.bun+=n*pr*MKP.bun.disc}
      if(add){const l=MKP.add.lift*add,n=del*l/(1+l)*(1+MKP.add.cann);o.addN+=n;o.add+=n*pr*MKP.add.disc}
      if(aff&&P.aff>0){const l=P.aff,n=del*(l/(1+l))*MKP.aff.attr;o.affN+=n;o.aff+=n*pr*mk.aff}}
    o.vfN=Math.min(q.vf||0,vfU);o.vf=o.vfN*MKP.vf.amt;o.vmN=Math.min(q.vm||0,vmU);o.vm=o.vmN*V.amt}
  for(const k of ['vx','vxF','cf','vf','vm','bun','add','aff']){o[k]=Math.round(o[k])}for(const k of ['vx','cf','vf','vm','bun','add','aff'])o[k+'N']=Math.round(o[k+'N']);
  o.tot=o.vx+o.cf+o.vf+o.vm+o.bun+o.add+o.aff;return o}
function mkAny(d){const mk=d&&d.mk;return!!(d&&d.vx)||!!(mk&&mk.on&&Object.keys(mk.on).some(k=>k!=='vx'&&MKKEYS.includes(k)&&mk.on[k]>0&&(k!=='aff'||mk.aff>0)&&(k!=='vf'||(mk.q||{}).vf>0)&&(k!=='vm'||(mk.q||{}).vm>0)))}
function mkRun(_pl,s,d,args){mkFolInit(s);const P=mkPlan(s,d),r0=s.rushC||0,fol0=s.fol;s.rushC=(1+r0)*P.conv-1;MKCTX={s,L:P.L};let rec;
  try{rec=_pl.apply(null,args)}finally{s.rushC=r0;MKCTX=null}
  const o=mkCost(s,d,rec,P),mk=mkOf(d);
  if(o.tot){s.cash-=o.tot;rec.profit-=o.tot;rec.cashIn-=o.tot;rec.cash=s.cash;if(s.cash<0&&s.over!=='bankrupt')s.over='bankrupt'}
  s.affRun=mk&&mk.aff&&mkS(mk,'aff')?(s.affRun||0)+1:0;
  // followers from this month's sales and follower vouchers (videos / lives are added by the story layer), 2% unfollow
  const del=Math.max(0,rec.sold-rec.returns),g=Math.round(del*.15+o.vfN*MKP.vf.fol-fol0*.02);s.fol=Math.max(0,fol0+g);
  o.folG=g;o.conv=P.conv;rec.mk=o;return rec}
function mkSafe(d){return!!(d&&d.prods)}
{const _mix=mix;mix=function(s,p){const v=_mix(s,p),c=MKCTX;return c&&c.s===s&&c.L[p.key]?v*c.L[p.key]:v}}
{const _pl=play;play=function(s,d){if(!s||!mkSafe(d))return _pl.apply(this,arguments);
  const args=arguments;let base=null;
  if(s===G&&!MKNP&&mkAny(d)){try{const g=JSON.parse(JSON.stringify(s)),dd=JSON.parse(JSON.stringify(d));delete dd.mk;dd.vx=false;g.dlog=[];g.hist=g.hist.slice(-3);const b=mkRun(_pl,g,dd,[g,dd]);base={sold:b.sold,profit:b.profit,b:['netSales','fees','tax','cogs','retShip','spend','hold','freelance','extra','lost','adOrders'].map(k=>Math.round(b[k]||0))}}catch(e){console.error(e)}}
  const rec=mkRun(_pl,s,d,args);if(base&&rec.mk){rec.mk.vsN=Math.round(rec.sold-base.sold);rec.mk.vsP=Math.round(rec.profit-base.profit);rec.mk.b=base.b}return rec}}
{const _r=replay;replay=function(s0,v){MKNP=v==='noProg';try{return _r.apply(this,arguments)}finally{MKNP=false}}}
// the month plan carries the programs over (vouchers keep their quantity); Voucher Xtra follows its own "stops at month end"
{const _f=freshD;freshD=function(prev){const r=_f.apply(this,arguments);try{const m=prev&&prev.mk;if(m){const on={},end=m.end||{};for(const k in (m.on||{}))if(MKKEYS.includes(k)&&k!=='vx'&&m.on[k]>0&&!end[k])on[k]=1;
    if(prev.vx&&end.vx)r.vx=false;if(r.vx)on.vx=1;
    r.mk={on,end:{},q:Object.assign({},m.q||{}),vmT:m.vmT,cfT:m.cfT||0,aff:on.aff?m.aff||0:0,linh:m.linh||0,jw:{}}}}catch(e){console.error(e)}return r}}
// ---------- player actions ----------
function mkD(){if(!D.mk)D.mk={on:{},end:{},q:{},aff:0,jw:{}};const m=D.mk;m.on=m.on||{};m.end=m.end||{};m.q=m.q||{};m.jw=m.jw||{};
  delete m.on.fs;delete m.on.xu;// discontinued programs from v3.4 saves
  if(D.vx&&!(m.on.vx>0))m.on.vx=1;if(!D.vx&&m.on.vx){m.on.vx=0;m.end.vx=0}return m}
function mkShareNow(){try{if(LIVEON()){const L=LOs();return Math.max(.05,Math.round((1-lcumM(L.u))*100)/100)}}catch(e){}return 1}
function mkOn(m,k){return k==='vx'?!!D.vx:m.on[k]>0}
// pick the min-spend tier that makes most products a 2-item basket
function mkVmAuto(){let best=0,bs=-1;MKP.vm.forEach((V,t)=>{const sc=G.prods.reduce((a,p,i)=>a+(mkKind(mkPrice(G,D,i),V.min)===2?1:0),0);if(sc>bs){bs=sc;best=t}});return best}
function mkJoin(k){const m=mkD();if(k==='vx'&&!(S&&S.flags&&S.flags.vx))return;if(m.on[k]>0){m.end[k]=0;return}
  if(k==='vm'&&m.vmT==null)m.vmT=mkVmAuto();m.on[k]=mkShareNow();m.end[k]=0;m.jw[k]=typeof wkIdx==='function'?wkIdx():0;if(k==='vx')D.vx=true}
function mkLeave(k){const m=mkD();if(!(m.on[k]>0))return;const same=m.jw[k]!=null&&typeof wkIdx==='function'&&m.jw[k]===wkIdx()&&m.on[k]>=mkShareNow()-.01;
  if(same){m.on[k]=0;m.end[k]=0;if(k==='vx')D.vx=false}else m.end[k]=1}
function mkToggle(k){const m=mkD();if(m.on[k]>0){if(m.end[k])m.end[k]=0;else mkLeave(k)}else mkJoin(k)}
// quantity row: a number joins (or keeps); Off cancels once (same week: gone now; later: stops at month end, quantity kept until then)
function mkSetQ(k,q){const m=mkD();if(q>0){m.q[k]=q;if(!(m.on[k]>0))mkJoin(k);else m.end[k]=0}else if(m.on[k]>0&&!m.end[k]){mkLeave(k);if(!(m.on[k]>0))m.q[k]=0}}
function mkSetRate(r){const m=mkD();m.linh=S&&S.flags&&S.flags.linh&&(S.hearts.linh||0)>=1?1:0;if(r>0){m.aff=r;if(!(m.on.aff>0))mkJoin('aff');else m.end.aff=0}else if(m.on.aff>0&&!m.end.aff){mkLeave('aff');if(!(m.on.aff>0))m.aff=0}}
// bot helper: join a list of programs from the start of a month
function mkBotJoin(list){const m=mkD();for(const k of list){if(k==='vf'){m.q.vf=300;m.on.vf=1}else if(k==='vm'){m.q.vm=300;m.vmT=mkVmAuto();m.on.vm=1}else if(k==='aff'){m.aff=.08;m.on.aff=1}else if(k==='vx'){if(S.flags.vx){D.vx=true;m.on.vx=1}}else m.on[k]=1;m.end[k]=0}}
// the Khải unlock joins Voucher Xtra for the rest of this month
{const _tk=talkKhai;talkKhai=function(){const had=!!(S&&S.flags&&S.flags.vx);const r=_tk.apply(this,arguments);try{if(!had&&S.flags.vx&&D.vx){const m=mkD();m.on.vx=mkShareNow();m.end.vx=0;m.jw.vx=typeof wkIdx==='function'?wkIdx():0;PROJ=null}}catch(e){console.error(e)}return r}}
// morning card: a status line instead of the old checkbox (Voucher Xtra is controlled in the Promos tab only)
function mkVxLine(){return`<p class="small mk-vxl">${MKT().vxLine(!!D.vx)}</p>`}
// ---------- previews (same engine, copies of the state) ----------
function mkSim(v){const g=JSON.parse(JSON.stringify(G)),d=JSON.parse(JSON.stringify(D));if(v){d.mk=v.mk;d.vx=!!v.vx}else{delete d.mk;d.vx=false}g.dlog=[];g.hist=g.hist.slice(-3);const r=play(g,d);return{sold:r.sold,lost:r.lost,profit:r.profit,mk:r.mk||{}}}
function mkVariant(fn){const v={mk:JSON.parse(JSON.stringify(mkD())),vx:!!D.vx};fn(v.mk,v);return v}
// cost shown on a card: program costs + the Voucher Xtra fee the shop really bears (the engine books it inside platform fees)
function mkCostShown(o){return(o.tot||0)-(o.vx||0)+(o.vxF||0)}
let MKPV=null,MKPVK='';
function mkPvKey(){let gl='';try{gl=JSON.stringify(S.glb||0).length+':'+JSON.stringify((S.glb||{}).fba||0)}catch(e){}
  return G.month+'|'+JSON.stringify(D)+'|'+JSON.stringify(G.prods)+'|'+JSON.stringify(G.mods)+'|'+G.rating+'|'+G.fol+'|'+(G.affRun||0)+'|'+gl+'|'+(S.lo?Math.round(S.lo.u*10):0)}
function mkPreview(){const k=mkPvKey();if(MKPV&&MKPVK===k)return MKPV;
  const sh=mkShareNow(),cur=mkVariant(()=>{}),base=mkSim(cur),out={base};
  const one=(key,set,off)=>{try{const a=mkSim(mkVariant(set)),b=mkSim(mkVariant(off));out[key]={n:a.sold-b.sold,lost:a.lost-b.lost,cost:mkCostShown(a.mk)-mkCostShown(b.mk),net:a.profit-b.profit}}catch(e){console.error(e);out[key]={n:0,lost:0,cost:0,net:0}}};
  const onK=k=>m=>{if(!(m.on[k]>0))m.on[k]=sh;m.end[k]=0},offK=k=>m=>{m.on[k]=0};
  if(S.flags&&S.flags.vx)one('vx',(m,v)=>{v.vx=true;if(!(m.on.vx>0))m.on.vx=sh;m.end.vx=0},(m,v)=>{v.vx=false;m.on.vx=0});
  for(const k of ['cf','bun','add'])one(k,onK(k),offK(k));
  one('vf',m=>{m.q.vf=m.q.vf||300;if(!(m.on.vf>0))m.on.vf=sh},offK('vf'));
  one('vm',m=>{m.q.vm=m.q.vm||300;if(m.vmT==null)m.vmT=mkVmAuto();if(!(m.on.vm>0))m.on.vm=sh},offK('vm'));
  one('aff',m=>{m.aff=m.aff||.08;if(!(m.on.aff>0))m.on.aff=sh},offK('aff'));
  try{out.P=mkPlan(JSON.parse(JSON.stringify(G)),JSON.parse(JSON.stringify(D)))}catch(e){out.P=null}
  MKPV=out;MKPVK=k;return out}
// ---------- Seller Hub tab ----------
function mkEstBox(e){const t=MKT();if(!e)return'';const c=e.net>=0?'pos':'neg';
  return`<div class="mk-est"><span>${t.eOrd} <b>${e.n>=0?'+':''}${fmtN(e.n)}</b></span><span>${t.eCost} <b>−${money(Math.max(0,e.cost))}</b></span><span>${t.eNet} <b class="${c}">${e.net>=0?'+':'−'}${money(Math.abs(e.net))}</b></span></div>${e.lost>3?`<p class="small warnc">${t.noStock}</p>`:''}`}
function mkBtn(k){const t=MKT(),m=mkD(),on=mkOn(m,k),end=!!m.end[k];return`<button class="mini mk-tg${on&&!end?' on':''}${on&&end?' end':''}" data-mk="t:${k}">${!on?t.join:end?t.ending:t.joined}</button>`}
function saPromo(){const t=MKT(),m=mkD(),pv=mkPreview(),fl=mkFolInit(G),h=(G.folH||{})[G.month-1],live=G.prods.filter(p=>p.live<=G.month&&p.stock>0).length,pc=mkPc,mn=money;
  const opt=(key,arr,cur,lab)=>`<div class="fsopt">${arr.map((v,i)=>`<button class="mini${cur===v?' on':''}" data-mk="${key}:${i}">${lab(v,i)}</button>`).join('')}</div>`;
  // body cards (vouchers, affiliate) show the state button only while running, so "stops at month end" is always visible
  const card=(k,name,desc,body,bodyBtn)=>`<div class="pcard mk-card" data-card="${k}"><div class="mk-h"><b>${name}</b>${body===undefined||bodyBtn||mkOn(m,k)?mkBtn(k):''}</div><p class="small">${desc}</p>${body||''}${mkEstBox(pv[k])}</div>`;
  const last=G.hist[G.hist.length-1],ll=last&&last.mk?mkRepLines(last):[],lm=ll.length?`<p class="lbl">${t.last}</p>${ll.join('')}`:'';
  const P=pv.P,qq=m.q||{},nC=(D.vx?1:0)+(m.on.cf>0?1:0)+(m.on.vf>0&&qq.vf>0?1:0),nU=(m.on.vm>0&&qq.vm>0?1:0)+(m.on.bun>0?1:0)+(m.on.add>0&&live>=2?1:0)+(m.on.aff>0&&m.aff>0?1:0),sat=P?Math.min(nC>=2?P.satC:1,nU>=2?P.satU:1):1,satN=sat<.6?`<p class="small warnc mk-sat">${t.sat(Math.round(sat*100))}</p>`:'';
  const cr=(()=>{const r=m.aff||0;if(!r||!(m.on.aff>0))return'';const n=Math.max(1,Math.round(MKP.aff.k*(1-Math.exp(-r/MKP.aff.s))*40*((G.affRun||0)>=1?1:MKP.aff.ramp))),hs=MKHANDLE.slice().sort((a,b)=>hsh(a+G.month,1)-hsh(b+G.month,1)).slice(0,Math.min(6,n));
    if(m.linh&&r>=.1)hs.unshift('@linh.live');return`<p class="small"><b>${t.affC}:</b> ${hs.join(', ')}${n>hs.length?` +${n-hs.length}`:''}</p>${(G.affRun||0)<1?`<p class="small">${t.affRamp(Math.round(MKP.aff.ramp*100))}</p>`:''}${m.linh&&r>=.1?`<p class="small pos">${t.linh}</p>`:''}`})();
  const X=mkVXP(),O=mkCfO(m),vt=m.vmT==null?mkVmAuto():m.vmT,V=MKP.vm[vt?1:0],nP=G.prods.length,kinds=G.prods.map((p,i)=>mkKind(mkPrice(G,D,i),V.min)),n1=kinds.filter(x=>x===1).length,n2=kinds.filter(x=>x===2).length;
  const vxCard=S.flags&&S.flags.vx?card('vx',t.vx,t.vxD(pc(X.fee),mn(X.cap),Math.round(X.lift*100))):`<div class="pcard mk-card" data-card="vx"><div class="mk-h"><b>${t.vx}</b></div><p class="small">${t.vxD(pc(X.fee),mn(X.cap),Math.round(X.lift*100))}</p><p class="small">${t.vxLock}</p></div>`;
  const cfBody=`${opt('ct',[0,1],m.cfT||0,i=>t.cfO(pc(MKP.cf.opt[i].pct),mn(MKP.cf.opt[i].cap)))}<p class="small">${t.cfI(pc(O.use),pc(O.conv),pc(O.conv*MKP.cf.camp))}</p>`;
  return`<p><b>${t.title}</b></p><p class="small">${t.lead}</p>${satN}
   <div class="pcard mk-fol"><div class="mk-h"><b>👥 ${t.fol}: ${fmtN(fl)}</b><small>${h!=null?t.folLast(h):''}</small></div><p class="small">${t.folD(pc(mkFolLift(G)))}</p></div>
   <p class="lbl">${t.plat}</p>${vxCard}
   ${card('cf',t.cf,t.cfD(Math.round((1-MKP.cf.seller)*100),Math.round(MKP.cf.seller*100)),cfBody,true)}
   <p class="lbl">${t.vch}</p>
   ${card('vf',t.vf(mn(MKP.vf.amt)),t.vfD(mn(MKP.vf.amt),pc(MKP.vf.use),pc(MKP.vf.conv)),`<p class="small">${t.qty}</p>${opt('vf',MKP.qty,(m.on.vf>0?m.q.vf:0)||0,v=>v?fmtN(v):t.off)}`)}
   ${card('vm',t.vm,t.vmD(pc(MKP.vmK[2].lift)),`${opt('vt',[0,1],vt,i=>t.vmO(mn(MKP.vm[i].amt),mn(MKP.vm[i].min)))}<p class="small${n1?' warnc':''}">${t.vmFit(n2,n1,nP)}</p><p class="small">${t.qty}</p>${opt('vm',MKP.qty,(m.on.vm>0?m.q.vm:0)||0,v=>v?fmtN(v):t.off)}`)}
   <p class="lbl">${t.combo}</p>${card('bun',t.bun(pc(MKP.bun.disc)),t.bunD(pc(MKP.bun.share),pc(MKP.bun.disc),pc(MKP.bun.lift)))}${live>=2?card('add',t.add,t.addD(pc(MKP.add.disc),pc(MKP.add.lift))):`<div class="pcard mk-card"><div class="mk-h"><b>${t.add}</b></div><p class="small">${t.addD(pc(MKP.add.disc),pc(MKP.add.lift))}</p><p class="small warnc">${t.addNeed}</p></div>`}
   ${card('aff',t.aff,t.affD(pc(MKP.aff.attr/100).replace(/%$/,'')),`<p class="small">${t.affR}</p>${opt('aff',MKP.rates,m.on.aff>0?m.aff||0:0,v=>v?Math.round(v*100)+'%':t.off)}${cr}`)}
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
    if(k==='t')mkToggle(i);else if(k==='vf'||k==='vm')mkSetQ(k,MKP.qty[+i]);else if(k==='vt')mkD().vmT=+i;else if(k==='ct')mkD().cfT=+i;else if(k==='aff')mkSetRate(MKP.rates[+i]);
    PROJ=null;sfx('tick');save();toast(MKT().ok);const sc0=document.querySelector('#ui .sheet'),sc=sc0?sc0.scrollTop:0;sellerApp('mk');const nb=document.querySelector('#ui .sheet');if(nb)nb.scrollTop=sc})}
// live order feed: tag the orders that came through a program
{const _mo=mkOrder;mkOrder=function(P,L){const o=_mo.apply(this,arguments);try{const m=D&&D.mk;if(m&&m.on||D.vx){const mm=m||{on:{}},r=Math.random(),on=k=>mm.on[k]>0;
  const a=on('aff')&&mm.aff?mkAffLift(G,mm):0;let acc=0;const tg=MKT().tg;
  if(a&&r<(acc+=a/(1+a)*MKP.aff.attr)){o.tg='🤝 '+(mm.linh&&mm.aff>=.1&&Math.random()<.3?'@linh.live':MKHANDLE[Math.floor(Math.random()*MKHANDLE.length)])}
  else if(on('bun')&&o.q===1&&r<(acc+=.15)){o.q=2;o.tg=tg.bun}
  else if(on('add')&&G.prods.length>=2&&r<(acc+=.06)){o.q=Math.max(2,o.q);o.tg=tg.add}
  else if(on('cf')&&r<(acc+=mkCfO(mm).use)){o.tg=tg.cf}
  else if(on('vm')&&(mm.q||{}).vm>0&&r<(acc+=.12)){o.tg=tg.vm}
  else if(on('vf')&&(mm.q||{}).vf>0&&r<(acc+=.15)){o.tg=tg.vf}
  else if(D.vx&&r<(acc+=.2)){o.tg=tg.vx}}}catch(e){}return o}}
function mkFeedTags(ph){const L=LOs();if(!L)return;const rows=ph.querySelectorAll('.saol .sao');rows.forEach((el,i)=>{const o=L.feed[i];if(o&&o.tg&&!el.querySelector('.mktg')){const sp=el.children[1];if(sp)sp.insertAdjacentHTML('beforeend',` <small class="mktg">${o.tg}</small>`)}})}
// ---------- month end: followers from videos / livestreams, report lines ----------
function mkRepLines(r){const t=MKT(),o=r.mk||{},ln=(a,b)=>`<div class="ln neg mk-ln"><span>${a}</span><b>−${money(b)}</b></div>`,out=[];
  if(o.vxF)out.push(`<div class="ln mk-ln"><span>${t.rVx(o.vxN)} <small>(${t.inFee})</small></span><b>−${money(o.vxF)}</b></div>`);if(o.vx<0)out.push(`<div class="ln pos mk-ln"><span>${t.rVxR}</span><b>+${money(-o.vx)}</b></div>`);
  if(o.cf)out.push(ln(t.rCf(o.cfN),o.cf));if(o.fs)out.push(ln(t.rFs(o.fsN),o.fs));if(o.xu)out.push(ln(t.rXu(o.xuN),o.xu));if(o.vf)out.push(ln(t.rVf(o.vfN),o.vf));if(o.vm)out.push(ln(t.rVm(o.vmN),o.vm));
  if(o.bun)out.push(ln(t.rBun(o.bunN),o.bun));if(o.add)out.push(ln(t.rAdd(o.addN),o.add));if(o.aff)out.push(ln(t.rAff(Math.round((o.rate||0)*100),o.affN),o.aff));return out}
// videos this month: the month plan counts them (focus.media = the first, prods[].video = extras); S.d.video is only today's count
function mkVids(){const d=S.d||{},plan=(D.focus&&D.focus.media?1:0)+(D.prods||[]).reduce((a,o)=>a+((o&&o.video)||0),0);return Math.max(d.video||0,plan)}
function mkMonthEnd(r){if(!r)return;const d=S.d||{},vids=mkVids(),lives=Math.max(d.live||0,D.acts&&D.acts.live?1:0);
  const extra=Math.round(vids*12+lives*40);G.fol=(G.fol||0)+extra;const g=((r.mk&&r.mk.folG)||0)+extra;G.folH=G.folH||{};G.folH[r.m]=g;
  const t=MKT();let tries=0;const inj=()=>{const sh=document.querySelector('#ui .sheet'),tot=sh&&sh.querySelector('.ln.tot');if(!sh||!tot||sh.querySelector('.mk-rep')){if(!sh||!tot)if(++tries<8)setTimeout(inj,150);return}
    const lines=mkRepLines(r),o=r.mk||{};
    tot.insertAdjacentHTML('beforebegin',`<div class="mk-rep">${lines.length?`<p class="small"><b>${t.rep}</b></p>${lines.join('')}${o.vsN!=null?`<p class="small">${t.rVs(o.vsN,o.vsP)}</p>`:''}`:''}<p class="small">${t.rFol(g,G.fol)}</p></div>`)};inj()}
{const _c=closeMonthR;closeMonthR=function(){const n=G&&G.hist?G.hist.length:0;const r=_c.apply(this,arguments);try{if(G&&G.hist.length>n)mkMonthEnd(G.hist[G.hist.length-1])}catch(e){console.error(e)}return r}}
// ---------- shop page and product page (Voucher Xtra's own chip comes from v19) ----------
function mkChips(){const t=MKT(),m=D&&D.mk;if(!m||!m.on)return[];const on=k=>m.on[k]>0,out=[];const q=m.q||{},V=mkVm(m),O=mkCfO(m);
  if(on('cf'))out.push(t.chip.cf(mkPc(O.pct),money(O.cap)));if(on('vf')&&q.vf>0)out.push(t.chip.vf(money(MKP.vf.amt)));if(on('vm')&&q.vm>0)out.push('🎟 '+t.vmO(money(V.amt),money(V.min)));
  if(on('bun'))out.push(t.chip.bun(mkPc(MKP.bun.disc)));if(on('add')&&G.prods.length>=2)out.push(t.chip.add);return out}
{const _sv=shopView;shopView=function(){const r=_sv.apply(this,arguments);try{const ui=$('ui'),st=ui&&ui.querySelector('.sv-stats');if(st){const b=st.children[2]&&st.children[2].querySelector('b');if(b)b.textContent=fmtK(mkFolInit(G));
    const ch=mkChips();if(ch.length){let v=ui.querySelector('.sv-vou');if(!v){st.insertAdjacentHTML('afterend','<div class="sv-vou"></div>');v=ui.querySelector('.sv-vou')}v.insertAdjacentHTML('beforeend',ch.map(c=>`<span class="mkchip">${c}</span>`).join(''))}}}catch(e){console.error(e)}return r}}
{const _pp=productPage;productPage=function(){const r=_pp.apply(this,arguments);try{const s=document.querySelector('#ui .sv-ship'),ch=mkChips();if(s&&ch.length)s.insertAdjacentHTML('beforeend',ch.map(c=>`<p class="mkchip2">${c}</p>`).join(''));
    const sh=document.querySelector('#ui .sv-shop small');if(sh)sh.insertAdjacentHTML('beforeend',` · 👥 ${fmtK(mkFolInit(G))}`)}catch(e){console.error(e)}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>.mk-card{margin:0 0 7px}.mk-h{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap}.mk-h b{font-size:14px}
.mk-card .small,.mk-fol .small{margin:3px 0;font-size:13px!important;line-height:1.35}.mk-tg{font-size:12px!important;padding:3px 8px!important;margin:0!important;min-height:0!important;white-space:nowrap}.mk-tg.on{background:#3f9a5a!important;color:#fff!important}.mk-tg.end{background:#f3d9a6!important;color:#6b3a0a!important}
.mk-est{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;background:#f6efdd;border-radius:6px;padding:4px 6px;margin-top:4px}.mk-est b{font-size:12px}
.mktg{display:inline-block;background:#fde7c8;color:#7a3b12;border-radius:5px;padding:0 4px;font-size:11px;margin-left:2px}.mkchip{background:#fff3d6;color:#8a3b12}.mkchip2{color:#2f7a4a}
.mk-rep{margin:4px 0}.mk-ln b{white-space:nowrap}.mk-ln span small{font-size:11px}.mk-sat{background:#fff1dc;border-radius:6px;padding:4px 6px}.mk-vxl{margin:4px 0}</style>`);
