// ===== v3.5 ads centre: custom budget, ad types, product focus, mid-month changes (owner: ads engineer) =====
// The engine side is in engine1.js (ADK, adSoft, adTypeK). Every estimate here comes from play() on a copy of the game, like loProj.
// D.adT: undefined = Auto (target ROAS), 'search', 'disc'. D.adFoc: null = all products, else a list of product keys (sets D.prods[i].ads).
// D.roiSet: the player chose the Auto target ROAS. D.adMid: mid-month budget change {from,to,acc,f,lsA,lOn,lrn,n}.
const AD35T={vi:{cust:'Tự chọn ngân sách',per:'/tháng',typeL:'Loại quảng cáo',ty:{auto:'Tự động',search:'Tìm kiếm',disc:'Khám phá'},
  tyFull:{auto:'Quảng cáo tự động',search:'Quảng cáo tìm kiếm',disc:'Quảng cáo khám phá'},
  help:{auto:'Tự động: sàn chỉ chi khi còn đạt ROAS mục tiêu. Đặt mục tiêu cao thì chi ít hơn, nhưng đồng nào ra đồng nấy.',
   search:'Tìm kiếm: hiện khi khách gõ từ khóa, khách đang muốn mua nên dễ chốt. Tháng có hãng lớn giành top, đua giảm giá hay sale lớn thì giá thầu đắt hơn. Chi hết ngân sách.',
   disc:'Khám phá: hiện ở trang chủ và mục gợi ý, tiếp cận nhiều người với giá rẻ. Ảnh đẹp và nhiều đánh giá thì mới chốt được đơn. Chi hết ngân sách.'},
  tgt:'ROAS mục tiêu',safe:x=>`an toàn ${x}`,foc:'Chạy cho',all:'Tất cả',more:'Tùy chỉnh',sum:(t,f)=>`${t} · ${f}`,focN:n=>`${n} sản phẩm`,
  est:'Ước tính tháng này',eOrd:'Đơn thêm',eCost:'Chi',eRoas:'ROAS',eNet:'Lãi thêm',off:'Quảng cáo đang tắt.',
  best:x=>`📈 Lãi thêm cao nhất khi chi khoảng ${x}. Chi hơn mức đó thì đồng bỏ thêm mang về không đủ bù.`,bestNo:'📉 Với giá bán hiện tại, quảng cáo tháng này chưa có lời.',
  stock:'Hàng không đủ bán hết đơn từ quảng cáo: nhập thêm hoặc giảm ngân sách.',
  learn:'⚠ Đổi hơn 20% so với tháng trước (hoặc đổi loại/mục tiêu): quảng cáo phải học lại, ROAS giảm 15% tháng này.',
  hub:'📣 Quảng cáo',run:(t,b)=>`Đang chạy: ${t} · ${b}/tháng`,paused:'Đang tạm dừng',sofar:(a,n)=>`Đã chi khoảng ${a} · ~${n} đơn từ quảng cáo`,
  newB:'Ngân sách mới',pause:'Tạm dừng',apply:'Áp dụng',rest:p=>`Phần còn lại của tháng (~${p}%)`,
  hubHelp:'Ngân sách mới chỉ tính cho phần còn lại của tháng, phần đã chạy giữ nguyên.',
  hubLearn:'⚠ Đổi hơn 20%: quảng cáo vào giai đoạn học lại, ROAS giảm 15% cho phần còn lại của tháng.',
  done:'✓ Đã đổi ngân sách quảng cáo.',doneL:'✓ Đã đổi ngân sách. Quảng cáo đang học lại nên ROAS thấp hơn cho tới cuối tháng.',same:'Ngân sách chưa đổi.',late:'Tháng sắp hết rồi, để tháng sau đổi nha.',
  rep:'Quảng cáo theo sản phẩm',rP:'Sản phẩm',rS:'Chi',rO:'Đơn QC',rR:'ROAS',rMid:n=>`Đổi ngân sách giữa tháng: ${n} lần.`,rLearn:'Có giai đoạn học lại nên ROAS thấp hơn.'},
 en:{cust:'Custom budget',per:'/month',typeL:'Ad type',ty:{auto:'Auto',search:'Search',disc:'Discovery'},
  tyFull:{auto:'Auto ads',search:'Search ads',disc:'Discovery ads'},
  help:{auto:'Auto: the platform only spends while it can hit your target ROAS. A higher target spends less, but every ₫ works harder.',
   search:'Search: shows when buyers type your keyword, so they are ready to buy. Bids cost more when big brands fight for the top slots, in a price war or a big sale month. Spends the whole budget.',
   disc:'Discovery: shows on the home feed and in "you may also like". Cheap reach to lots of people, but it needs good photos and reviews to turn views into orders. Spends the whole budget.'},
  tgt:'Target ROAS',safe:x=>`safe ${x}`,foc:'Advertise',all:'All products',more:'Settings',sum:(t,f)=>`${t} · ${f}`,focN:n=>`${n} product${n>1?'s':''}`,
  est:'This month\'s estimate',eOrd:'Extra orders',eCost:'Cost',eRoas:'ROAS',eNet:'Extra profit',off:'Ads are off.',
  best:x=>`📈 Extra profit peaks at about ${x}. Past that, each extra ₫ brings back less than it costs.`,bestNo:'📉 At your current prices, ads don\'t pay off this month.',
  stock:'Not enough stock for all the ad orders: restock or lower the budget.',
  learn:'⚠ More than 20% away from last month (or a new type or target): the ads start learning again, ROAS −15% this month.',
  hub:'📣 Ads',run:(t,b)=>`Running: ${t} · ${b}/month`,paused:'Paused',sofar:(a,n)=>`Spent about ${a} · ~${n} ad orders so far`,
  newB:'New budget',pause:'Pause',apply:'Apply',rest:p=>`Rest of the month (~${p}%)`,
  hubHelp:'The new budget only covers the rest of the month; what already ran stays as it was.',
  hubLearn:'⚠ A change of more than 20% restarts the learning phase: ROAS −15% for the rest of the month.',
  done:'✓ Ad budget updated.',doneL:'✓ Budget updated. The ads are learning again, so ROAS is lower for the rest of the month.',same:'The budget is unchanged.',late:'The month is almost over. Change it in next month\'s plan.',
  rep:'Ads by product',rP:'Product',rS:'Spend',rO:'Ad orders',rR:'ROAS',rMid:n=>`Budget changed mid-month: ${n}×.`,rLearn:'A learning phase lowered the ROAS.'}};
const ADX=()=>AD35T[LANG]||AD35T.vi;
const ad35Step=()=>adsLv()[1]/2,ad35Max=()=>adsLv()[1]*10;
const ad35Ty=d=>(d&&d.adT)||'auto';
const ad35Safe=()=>{const be=beOf(P0(),D.prods[0].price);return isFinite(be)?Math.min(20,Math.ceil(be*1.3*2)/2):5};
// product focus -> the engine's per-product ad share (D.prods[i].ads: 0 = no ads, 2 = normal)
function ad35Foc(d){d=d||D;if(!d||!d.prods||!G)return;if(d.adFoc&&!d.adFoc.length)d.adFoc=null;
  d.prods.forEach((o,i)=>{if(!o)return;const p=G.prods[i];o.ads=!d.adFoc||(p&&d.adFoc.includes(p.key))?2:0})}
{const _f=freshD;freshD=function(prev){const r=_f.apply(this,arguments);try{if(prev){r.budget=Math.max(0,Math.round(adRateOf(prev)||0));if(prev.adT&&prev.adT!=='auto')r.adT=prev.adT;
    if(prev.adFoc){const k=prev.adFoc.filter(x=>G.prods.some(p=>p.key===x));if(k.length)r.adFoc=k}if(prev.roiSet&&!adMan(prev)){r.roiSet=1;r.roi=prev.roi}ad35Foc(r)}}catch(e){console.error(e)}return r}}
{const _s=syncD;syncD=function(){const r=_s.apply(this,arguments);try{if(D&&D.adFoc)ad35Foc(D)}catch(e){}return r}}
// ---------- estimates: play() on a copy (same engine formula as the month settlement) ----------
let AD35C={k:'',g:'',res:{}};
function ad35Key(){const d=Object.assign({},D);delete d.budget;delete d.adMid;return G.month+'|'+WK()+'|'+JSON.stringify(d)+'|'+G.prods.map(p=>p.stock+':'+(p.seo||0)+':'+(p.photo||0)+':'+p.reviews).join(',')+'|'+G.mods.length+'|'+G.rating+'|'+Math.round(G.cash)}
function ad35Run(over){const k=ad35Key();if(AD35C.k!==k)AD35C={k,g:JSON.stringify(G),res:{}};const kk=JSON.stringify(over||{});if(kk in AD35C.res)return AD35C.res[kk];let r=null;
  try{const g=JSON.parse(AD35C.g),d=JSON.parse(JSON.stringify(D));Object.assign(d,over||{});if(S.stage==='morning'&&!d.roiSet&&!adMan(d))d.roi=ad35Safe();if(d.adMid===null)delete d.adMid;g.dlog=[];g.hist=g.hist.slice(-3);const x=play(g,d);
    r={sold:x.sold,ad:x.adOrders,spend:x.spend,roas:x.roasAct,profit:x.profit,lost:x.lost,demand:x.demand}}catch(e){console.error(e)}AD35C.res[kk]=r;return r}
// the plan: extra orders / cost / ROAS / extra profit vs. no ads, and the budget where extra profit peaks
function ad35Est(B){const b0=ad35Run({budget:0,adMid:null}),x=ad35Run({budget:B,adMid:null});if(!b0||!x)return null;
  return{n:x.sold-b0.sold,cost:x.spend,roas:x.roas,net:x.profit-b0.profit,lostUp:x.lost-b0.lost}}
function ad35Best(){const st=ad35Step(),mx=ad35Max();let best=0,bv=-Infinity;const b0=ad35Run({budget:0,adMid:null});if(!b0)return null;
  for(let B=0;B<=mx+1;B+=st){const x=ad35Run({budget:B,adMid:null});if(x&&x.profit>bv+1){bv=x.profit;best=B}}return{B:best,net:bv-b0.profit}}
function ad35EstHtml(B){const t=ADX();if(!(B>0)){const bs=ad35Best();return`<p class="small">${t.off}</p>${bs?`<p class="small">${bs.B>0?t.best(money(bs.B)):t.bestNo}</p>`:''}`}
  const e=ad35Est(B),bs=ad35Best();if(!e)return'';const c=e.net>=0?'pos':'neg';
  return`<div class="mk-est ad35-est"><span>${t.eOrd} <b>${e.n>=0?'+':''}${fmtN(e.n)}</b></span><span>${t.eCost} <b>−${money(e.cost)}</b></span><span>${t.eRoas} <b>${(e.roas||0).toFixed(1)}</b></span><span>${t.eNet} <b class="${c}">${e.net>=0?'+':'−'}${money(Math.abs(e.net))}</b></span></div>
   ${e.lostUp>3?`<p class="small warnc">${t.stock}</p>`:''}${bs?`<p class="small">${bs.B>0?t.best(money(bs.B)):t.bestNo}</p>`:''}`}
// will the plan restart the ads' learning? (same test as play(): budget vs. last month, type, target)
function ad35Learn(){if(!(G.lastBudget>0)||!(D.budget>0))return false;const roi=D.roiSet?D.roi:ad35Safe();return Math.abs(D.budget-G.lastBudget)>G.lastBudget*.2||(G.lastAdT||'auto')!==ad35Ty(D)||(!adMan(D)&&roi!==G.lastRoi)}
// ---------- the month plan block (under the Off / Small / Medium / Big chips) ----------
let AD35OPEN=false;
function ad35Html(){try{const t=ADX(),st=ad35Step(),mx=ad35Max(),k=Math.round(D.budget/st),ty=ad35Ty(D),many=G.prods.length>1;
  const foc=D.adFoc,focS=!foc?t.all:t.focN(foc.length),safe=ad35Safe(),roi=D.roiSet?D.roi:safe;
  const tyB=['auto','search','disc'].map(x=>`<button class="mini${ty===x?' on':''}" data-adt="${x}">${t.ty[x]}</button>`).join('');
  const tg=ty==='auto'?`<div class="chips ad35-row"><small>${t.tgt}</small><button class="mini" data-adr="-1">−</button><b>${(+roi).toFixed(1)}</b><button class="mini" data-adr="1">+</button><small>(${t.safe(safe.toFixed(1))})</small></div>`:'';
  const fc=many?`<div class="chips ad35-row"><small>${t.foc}</small><button class="mini${!foc?' on':''}" data-adf="*">${t.all}</button>${G.prods.map(p=>`<button class="mini${foc&&foc.includes(p.key)?' on':''}" data-adf="${p.key}">${pn(p.key)}</button>`).join('')}</div>`:'';
  return`<div class="ad35" id="ad35"><div class="ad35-bud"><small>${t.cust}</small><button class="mini" data-ab="-1">−</button><input type="range" id="ad35r" min="0" max="${Math.max(20,k)}" step="1" value="${Math.min(Math.max(20,k),k)}" aria-label="${t.cust}"><button class="mini" data-ab="1">+</button><b id="ad35v">${D.budget>0?money(D.budget):'—'}</b></div>
   <details class="ad35-more"${AD35OPEN?' open':''}><summary>⚙ ${t.more}: ${t.sum(t.ty[ty],focS)}</summary><div class="fsopt ad35-ty">${tyB}</div><p class="small ad35-help">${t.help[ty]}</p>${tg}${fc}</details>
   <div id="ad35e">${ad35EstHtml(D.budget)}</div>${ad35Learn()?`<p class="small warnc" id="ad35l">${t.learn}</p>`:''}</div>`}catch(e){console.error(e);return''}}
function ad35Re(){const sh=$('ui')&&$('ui').firstChild,y=sh?sh.scrollTop:0;showMorning();const n=$('ui')&&$('ui').firstChild;if(n)n.scrollTop=y}
function ad35Wire(){const box=$('ad35');if(!box)return;const t=ADX(),st=ad35Step(),mx=ad35Max();
  const setB=B=>{D.budget=Math.max(0,Math.min(Math.max(mx,D.budget),Math.round(B)))};
  box.querySelectorAll('[data-ab]').forEach(b=>b.onclick=()=>{const k=Math.round(D.budget/st)+ +b.dataset.ab;setB(Math.max(0,Math.min(20,k))*st);sfx('tick');ad35Re()});
  const r=$('ad35r');if(r){r.oninput=()=>{setB(+r.value*st);$('ad35v').textContent=D.budget>0?money(D.budget):'—';const e=$('ad35e');if(e)e.innerHTML=ad35EstHtml(D.budget)};r.onchange=()=>{setB(+r.value*st);sfx('tick');ad35Re()}}
  const dt=box.querySelector('details');if(dt)dt.ontoggle=()=>{AD35OPEN=dt.open};
  box.querySelectorAll('[data-adt]').forEach(b=>b.onclick=()=>{const v=b.dataset.adt;if(v==='auto')delete D.adT;else D.adT=v;sfx('tick');ad35Re()});
  box.querySelectorAll('[data-adr]').forEach(b=>b.onclick=()=>{const safe=ad35Safe(),lo=Math.min(4,safe),r0=D.roiSet?+D.roi:safe;D.roi=Math.max(lo,Math.min(20,Math.round((r0+.5*(+b.dataset.adr))*2)/2));D.roiSet=D.roi!==safe?1:0;sfx('tick');ad35Re()});
  box.querySelectorAll('[data-adf]').forEach(b=>b.onclick=()=>{const k=b.dataset.adf;if(k==='*')D.adFoc=null;else{const f=(D.adFoc||[]).slice(),i=f.indexOf(k);if(i>=0)f.splice(i,1);else f.push(k);D.adFoc=f.length&&f.length<G.prods.length?f:null}ad35Foc(D);sfx('tick');ad35Re()})}
{const _sm=showMorning;showMorning=function(){const r=_sm.apply(this,arguments);try{if(S.stage!=='morning')return r;ad35Wire();
    const sd=$('sd');if(sd&&typeof sd.onclick==='function'){const f=sd.onclick;sd.onclick=function(){const keep=D.roiSet&&!adMan(D)?D.roi:null;const x=f.apply(this,arguments);if(keep!=null){D.roi=keep;PROJ=null}return x}}
    const ap=$('ap');if(ap&&typeof ap.onclick==='function'){const f=ap.onclick;ap.onclick=function(){if(planLeft()>0){D.roiSet=0;delete D.adT;D.adFoc=null;ad35Foc(D)}return f.apply(this,arguments)}}}catch(e){console.error(e)}return r}}
// ---------- Seller Hub: an Ads card at the top of the Promos tab (no new tab: the strip is already full) ----------
let AD35HB=null;// the budget the player is dialling in the hub (null = current)
function ad35F(){try{if(LIVEON()){const L=LOs();return Math.max(0,Math.min(1,lcumM(L.u)))}}catch(e){}return 0}
function ad35MidOf(to){const f=ad35F(),m=D.adMid?Object.assign({},D.adMid):{from:D.budget,to:D.budget,acc:0,f:0,lsA:0,lOn:0,lrn:0,n:0};
  const rate=m.to,ref=m.base!=null?m.base:m.from,big=ref>0?Math.abs(to-ref)>ref*.2:to>0;// compare with the rate the ads last learned (not the current one), so small steps can't add up past 20% for free
  m.acc+=rate*(f-m.f);if(m.lOn)m.lsA+=rate*(f-m.f);m.f=f;if(big&&to>0){m.lOn=1;m.base=to;m.lf=f}if(to<=0){m.lOn=0;m.base=0}m.to=to;m.n=(m.n||0)+1;
  const B=Math.max(0,Math.round(m.acc+to*(1-f)));m.lrn=B>0?Math.min(1,(m.lsA+(m.lOn?to*(1-f):0))/B):0;return{mid:m,B,big:big&&to>0,f}}
function ad35HubHtml(){const t=ADX(),st=ad35Step(),rate=adRateOf(D),ty=ad35Ty(D),f=ad35F(),cur=ad35Run({});if(!cur)return'';
  const want=AD35HB==null?rate:AD35HB,left=Math.round((1-f)*100);let pv='';
  if(want!==rate){const x=ad35MidOf(want),nw=ad35Run({budget:x.B,adMid:x.mid});if(nw){const n=nw.sold-cur.sold,cost=nw.spend-cur.spend,net=nw.profit-cur.profit,c=net>=0?'pos':'neg';
    pv=`<p class="small"><b>${t.rest(left)}</b></p><div class="mk-est"><span>${t.eOrd} <b>${n>=0?'+':''}${fmtN(n)}</b></span><span>${t.eCost} <b>${cost>=0?'+':'−'}${money(Math.abs(cost))}</b></span><span>${t.eNet} <b class="${c}">${net>=0?'+':'−'}${money(Math.abs(net))}</b></span></div>${x.big?`<p class="small warnc">${t.hubLearn}</p>`:''}`}}
  const soB=D.adMid?D.adMid.acc+rate*(f-D.adMid.f):D.budget*f,spent=Math.round(soB*(cur.spend/Math.max(1,D.budget))/1e4)*1e4;
  // v3.5c: ad orders so far come from what already ran (the average rate so far), not from the month's new total × f
  let adN=Math.round(cur.ad*f);if(D.adMid&&f>0){const so=soB>0?ad35Run({budget:Math.round(soB/f),adMid:null}):null;adN=so?Math.round(so.ad*f):0}
  return`<div class="pcard mk-card ad35-hub" data-card="ads"><div class="mk-h"><b>${t.hub}</b><small>${rate>0?t.tyFull[ty]:t.paused}</small></div>
   <p class="small">${rate>0?t.run(t.ty[ty],money(rate)):t.paused}${(rate>0||D.budget>0)&&f>=.02?' · '+t.sofar(money(spent),fmtN(adN)):''}</p>
   <div class="chips ad35-row"><small>${t.newB}</small><button class="mini" data-ahb="-1">−</button><b>${want>0?money(want):'—'}</b><button class="mini" data-ahb="1">+</button><button class="mini${want===0?' on':''}" data-ahb="0">${t.pause}</button></div>
   ${pv}<div class="btns"><button class="go" id="ad35ap" ${want===rate?'disabled':''}>${t.apply}</button></div><p class="small">${t.hubHelp}</p></div>`}
function ad35Apply(){const t=ADX(),rate=adRateOf(D),to=AD35HB;if(to==null||to===rate){toast(t.same);return}if(ad35F()>=.97){toast(t.late);return}
  const x=ad35MidOf(to);D.adMid=x.mid;D.budget=x.B;AD35HB=null;PROJ=null;save();sfx(x.big?'tick':'good');toast(x.big?t.doneL:t.done)}
{const _mk=mkTab;mkTab=function(mine){const r=_mk.apply(this,arguments);try{if(mine&&LIVEON()&&S.stage==='day'){const b=document.querySelector('.ph.sa .mk-body');if(b&&!b.querySelector('.ad35-hub')){
    b.insertAdjacentHTML('afterbegin',ad35HubHtml());const st=ad35Step(),mx=ad35Max();
    b.querySelectorAll('[data-ahb]').forEach(x=>x.onclick=()=>{const v=+x.dataset.ahb,cur=AD35HB==null?adRateOf(D):AD35HB;AD35HB=v===0?0:Math.max(0,Math.min(Math.max(mx,cur),Math.round(cur/st+v)*st));sfx('tick');ad35HubRe()});
    const ap=$('ad35ap');if(ap)ap.onclick=()=>{ad35Apply();ad35HubRe()}}}}catch(e){console.error(e)}return r}}
function ad35HubRe(){const sc0=document.querySelector('#ui .sheet'),sc=sc0?sc0.scrollTop:0;sellerApp('mk');const nb=document.querySelector('#ui .sheet');if(nb)nb.scrollTop=sc}
{const _n=nextMonth;nextMonth=function(){AD35HB=null;return _n.apply(this,arguments)}}
// ---------- month report: spend, ad orders and real ROAS per product ----------
function ad35Rep(r){if(!r||!(r.spend>0))return'';const t=ADX(),rows=r.rows.filter(x=>x.spend>0||x.adOrders>0.5);if(!rows.length)return'';
  const tr=rows.map(x=>`<tr><td>${pn(x.key)}</td><td>${money(x.spend)}</td><td>${fmtN(x.adOrders)}</td><td class="${x.spend&&x.be&&x.adOrders*x.price/x.spend<x.be?'neg':''}">${x.spend?(x.adOrders*x.price/x.spend).toFixed(1):'—'}</td></tr>`).join('');
  const d=(G.dlog.find(l=>l.m===r.m)||{}).d||{},mid=d.adMid;
  return`<details class="rp21 ad35-rep"><summary>📣 ${t.rep} · ${t.tyFull[r.adT||'auto']}</summary><table class="cmp ad35-t"><tr><th>${t.rP}</th><th>${t.rS}</th><th>${t.rO}</th><th>${t.rR}</th></tr>${tr}</table>
   ${mid&&mid.n?`<p class="small">${t.rMid(mid.n)}${mid.lrn>0?' '+t.rLearn:''}</p>`:r.adsChanged?`<p class="small">${t.rLearn}</p>`:''}</details>`}
{const _c=closeMonthR;closeMonthR=function(){const n=G&&G.hist?G.hist.length:0;const r=_c.apply(this,arguments);try{if(G&&G.hist.length>n){const h=G.hist[G.hist.length-1];let tries=0;
    const inj=()=>{const sh=document.querySelector('#ui .sheet'),tot=sh&&sh.querySelector('.ln.tot');if(!sh||!tot){if(++tries<8)setTimeout(inj,150);return}if(sh.querySelector('.ad35-rep'))return;const x=ad35Rep(h);if(x)tot.insertAdjacentHTML('beforebegin',x)};inj()}}catch(e){console.error(e)}return r}}
document.head.insertAdjacentHTML('beforeend',`<style>
.ad35{margin:4px 0 2px}.ad35-bud{display:flex;align-items:center;gap:5px;margin:6px 0 2px}.ad35-bud small{font-size:13px;white-space:nowrap}.ad35-bud input{flex:1;min-width:60px;accent-color:#e8663a}
.ad35-bud b{min-width:58px;text-align:right;font-size:15px;white-space:nowrap}.ad35-bud .mini{margin:0;min-width:30px}
.ad35-more{background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:3px 8px;margin:5px 0}.ad35-more summary{cursor:pointer;font-size:14px}
.ad35-ty button{flex:1}.ad35-help{font-size:13px!important;line-height:1.35;margin:2px 0 4px}.ad35-row{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:4px 0}.ad35-row small{font-size:13px}
.ad35-row .mini{margin:0!important;font-size:13px!important;padding:3px 8px!important}.ad35-row .mini.on{background:#e8663a!important;color:#fff!important}.ad35-ty .mini.on{background:#e8663a!important;color:#fff!important}
.ad35-est{margin:4px 0}.ad35 p.small{margin:3px 0;font-size:13px;line-height:1.35}.ad35-hub .btns{margin:4px 0}.ad35-hub .btns button{width:100%}
.ad35-rep p.small{font-size:13px!important;line-height:1.35;margin:3px 0}.ad35-t{width:100%;font-size:13px;margin:4px 0}.ad35-t td,.ad35-t th{padding:2px 4px;text-align:right}.ad35-t td:first-child,.ad35-t th:first-child{text-align:left}
</style>`);
