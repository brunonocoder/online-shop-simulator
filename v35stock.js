// ===== v3.5 live stock per product, realistic stock-outs, fuel (owner: stock engineer) =====
// 1. Live stock. p.stock only changes at the month settlement (play()). During the month the live number is
//    S0 − orders that arrived for that product, where S0 = the stock play() will sell from (p.stock + Bà Sáu's goods
//    this month, defects removed; from the projection row: end stock + sold − returns put back on the shelf).
//    Returns go back on the shelf at the close, so after the final tick live = the settlement's end stock.
// 2. Stock-outs. loTick (v21.js) asks stkFlow35 for this tick's orders per product: orders follow each product's
//    demand curve until its stock is used up, then lost orders start. Month totals equal loProj() (sold and lost).
// 3. Fuel: see the end of this file (xăng lẻ stalls, pushing the bike at 0%).
// New save fields (optional): S.lo.ak / S.lo.lk (orders / lost per product key this month), S.lo.oosK, S.lo.fin35.
function S35(){return STK35T[LANG]||STK35T.vi}
const STK35T={
 vi:{title:'📦 Kho hàng từng món',sub:(w,n)=>n>1?`Tuần ${w}/${n} · số tồn trừ dần theo từng đơn`:'Số tồn trừ dần theo từng đơn trong tháng',
  now:'Còn trong kho',sold:'Đơn tháng này',inc:'Đang về',incW:n=>`+${n} · về đầu tháng sau`,got:(n,d)=>`Mới nhập ở Bà Sáu: +${n}`+(d?` (loại ${d} lỗi)`:''),
  cover:n=>n>=8?'Đủ bán hơn 2 tháng':n>=1.5?`Đủ bán khoảng ${Math.round(n)} tuần`:'Đủ bán chưa tới 2 tuần',
  outW:w=>`⚠ Theo đà này sẽ hết hàng khoảng tuần ${w}`,outM:'⚠ Theo đà này sẽ hết hàng trước cuối tháng',
  out:(n,w)=>n>0?`📭 Hết hàng · ${n} khách hụt mua`+(w>0?`, khoảng ${w} người chờ có hàng lại`:''):'📭 Hết hàng',gone:(b,g)=>(b?`🔔 ${b} khách đã quay lại mua`:'')+(b&&g?' · ':'')+(g?`${g} khách hụt mua đã mua chỗ khác`:''),notLive:'Chưa lên sàn',noDem:'Tháng này chưa có ai hỏi mua',
  note:'Hàng Bà Sáu giao liền, có là bán được ngay. Hàng đặt online về đầu tháng sau. Hàng khách trả lại được nhập lại kho lúc chốt tháng. Lúc hết hàng, cứ 10 khách hụt mua thì chừng 3 người chờ bạn nhập hàng rồi quay lại mua; mấy người kia mua chỗ khác luôn trong tháng này.',
  ret:n=>`↩ Hàng hoàn chờ nhập lại kho: +${n}`,goSau:'🛒 Nhập thêm ở Bà Sáu',hub:'Tồn kho từng món',hubMore:'Xem chi tiết',
  line:(n,inc)=>`📦 Trong kho còn <b>${n}</b>`+(inc?` · đang về ${inc}`:''),opt:(p,n)=>`${p} · còn ${n}`,
  back:(n,p,g)=>`🔔 Có hàng lại rồi: ${n} khách chờ quay lại mua ${p}`+(g?` · ${g} khách kia đã mua chỗ khác`:''),
  bulkNo:n=>`Không đủ hàng để bán sỉ: trong kho chỉ còn ${n}.`},
 en:{title:'📦 Stock by product',sub:(w,n)=>n>1?`Week ${w}/${n} · counts go down with every order`:'Counts go down with every order this month',
  now:'In stock now',sold:'Orders this month',inc:'Arriving',incW:n=>`+${n} · early next month`,got:(n,d)=>`Restocked at Bà Sáu: +${n}`+(d?` (${d} faulty removed)`:''),
  cover:n=>n>=8?'Over 2 months of cover':n>=1.5?`About ${Math.round(n)} weeks of cover`:'Less than 2 weeks of cover',
  outW:w=>`⚠ At this pace it runs out around week ${w}`,outM:'⚠ At this pace it runs out before the month ends',
  out:(n,w)=>n>0?`📭 Out of stock · ${n} ${n==1?'buyer':'buyers'} missed out`+(w>0?`, about ${w} waiting for a restock`:''):'📭 Out of stock',gone:(b,g)=>(b?`🔔 ${b} ${b==1?'buyer':'buyers'} came back`:'')+(b&&g?' · ':'')+(g?`${g} who missed out bought elsewhere`:''),notLive:'Not listed yet',noDem:'No buyers asking this month yet',
  note:"Bà Sáu's goods are yours right away, so you can sell them today. Online orders arrive at the start of next month. Returned items go back on the shelf when the month closes. When you run out, about 3 in 10 buyers who miss out wait for your restock and come back; the rest buy elsewhere this month.",
  ret:n=>`↩ Returns waiting to go back on the shelf: +${n}`,goSau:'🛒 Restock at Bà Sáu',hub:'Stock by product',hubMore:'Details',
  line:(n,inc)=>`📦 In stock now: <b>${n}</b>`+(inc?` · arriving ${inc}`:''),opt:(p,n)=>`${p} · ${n} in stock`,
  back:(n,p,g)=>`🔔 Back in stock: ${n} waiting ${n==1?'buyer':'buyers'} came back for ${p}`+(g?` · ${g} others bought elsewhere`:''),
  bulkNo:n=>`Not enough stock for a wholesale order: only ${n} left.`}};
const STK35={cap:0,rows:null,est:null,ek:''};

// ---------- projection rows carry the end stock and the returns ----------
{const _pl=play;play=function(s,d){const r=_pl.apply(this,arguments);try{if(STK35.cap&&s!==G&&r&&r.rows)STK35.rows=r.rows.map(x=>({key:x.key,stock:x.stock,returns:x.returns||0}))}catch(e){}return r}}
// the month-end ops multiplier that loFinish will add (v21.js), estimated from the month so far, so the live orders
// (and the live stock) follow the number the settlement will actually use
function stkEst35(){if(!LIVEON()||!S||S.stage==='closed'||!G.mods)return null;if(G.mods.some(x=>x&&x.v21&&x.until===G.month))return null;
  const L=LOs();if(!L||!L.fx)return null;const c=capSplit(),arrF=Math.max(L.arr,PROJ&&PROJ.m35===G.month?PROJ.sold+(L.fs||0):0),a0=L.arr,l0=L.late;let pf;
  try{L.arr=arrF;L.late=Math.max(0,arrF-c.all);pf=perfOf(L)}finally{L.arr=a0;L.late=l0}
  const rk=rankNow(),slot=S.am&&S.am.slot===G.month&&D.join?1.08:1,om=opsM(pf,rk);return{org:om*(1+Math.min(.06,L.fx.conv))*slot,rr:1+Math.min(.08,L.fx.rr)}}
{const _lp=loProj;loProj=function(){let md=null,care=null;
  try{const e=stkEst35();if(e){const o=STK35.est;if(o&&Math.abs(o.org-e.org)<.015&&Math.abs(o.rr-e.rr)<.01)md=o.md;else{md={until:G.month,org:Math.round(e.org*1000)/1000,rr:Math.round(e.rr*1000)/1000,v21:1,est35:1};STK35.est={org:e.org,rr:e.rr,md}}}else STK35.est=null}catch(e){md=null}
  const ek=md?md.org+'/'+md.rr:'';if(ek!==STK35.ek){STK35.ek=ek;PROJ=null}
  // the close sets D.acts.care when Minh works for you (game.js closeMonthR): project with it
  try{if(LIVEON()&&S.stage!=='closed'&&typeof minhOn==='function'&&minhOn()&&D.acts&&!D.acts.care){care=D.acts;care.care=1}}catch(e){}
  // loFinish also adds this month's review effect to the rating before the close
  let rt0=null;try{if(md){const L=LOs();if(L&&L.fx&&L.fx.rt){rt0=G.rating;G.rating=clamp21(Math.round(G.rating+L.fx.rt),0,100)}}}catch(e){}
  if(md)G.mods.push(md);STK35.cap=1;STK35.rows=null;let r;
  try{r=_lp.apply(this,arguments)}finally{STK35.cap=0;if(md){const i=G.mods.indexOf(md);if(i>=0)G.mods.splice(i,1)}if(care)delete care.care;if(rt0!=null)G.rating=rt0}
  try{if(STK35.rows&&r&&r.rows){for(const x of r.rows){const y=STK35.rows.find(z=>z.key===x.key);if(y){x.stock=y.stock;x.rst=Math.round(y.returns*(1-K.WO))}}r.m35=G.month}STK35.rows=null}catch(e){}
  return r}}

// ---------- per-product order flow (called by loTick) ----------
const stkOK35=P=>!!(P&&P.rows&&P.rows.length&&P.rows.reduce((a,r)=>a+(r.sold||0),0)===P.sold&&P.rows.reduce((a,r)=>a+(r.lost||0),0)===P.lost);
// v3.5c (PM): missed buyers are partly final. About 28% of the buyers who miss out wait and come back when the product
// is restocked; the rest are gone for this month. L.mk = missed so far (never goes down), L.lk = missed and not served yet
// (gone + waiting), D.prods[i].gone = the gone ones, which play() (engine1.js) no longer sells to. Feed totals = play() totals.
const STK35_BACK=.28;
const stkGoneOf35=k=>{try{const i=G.prods.findIndex(p=>p.key===k),dp=i>=0&&D&&D.prods?D.prods[i]:null;return dp&&dp.key===k?(dp.gone||0):0}catch(e){return 0}};
function stkInit35(L,P){if(L.ak&&L.lk){if(!L.mk)L.mk=Object.assign({},L.lk);return}L.mk={};L.ak={};L.lk={};const rows=(P&&P.rows)||[],n=Math.max(0,L.arr-(L.fs||0)),tot=rows.reduce((a,r)=>a+r.sold,0),totL=rows.reduce((a,r)=>a+r.lost,0);
  // a save from before v3.5b, mid-month: share the orders and lost orders so far by the forecast
  for(const r of rows){if(n&&tot)L.ak[r.key]=Math.min(r.sold,Math.round(n*r.sold/tot));if(L.lost&&totL)L.lk[r.key]=L.mk[r.key]=Math.round(L.lost*r.lost/totL)}}
function stkFlow35(P,L,u){if(!stkOK35(P))return null;stkInit35(L,P);const c=lcumM(u),F={add:0,lostAdd:0,backN:0,addK:{},lostK:{},back:null,goneK:{}};let chg=0;
  for(const r of P.rows){const d=r.sold+r.lost,k=r.key,g=Math.min(stkGoneOf35(k),d),dem=Math.round(d*c),ta=Math.min(Math.max(0,dem-g),r.sold),tl=g+Math.max(0,dem-g-r.sold),a0=L.ak[k]||0,l0=L.lk[k]||0;
    const a=Math.max(0,ta-a0);if(a){L.ak[k]=a0+a;F.addK[k]=a;F.add+=a}
    if(tl>l0){L.lk[k]=tl;L.mk[k]=(L.mk[k]||0)+tl-l0;F.lostK[k]=tl-l0;F.lostAdd+=tl-l0}
    // restocked after a stock-out: only the buyers who waited come back (the gone ones stay lost in the forecast)
    else if(tl<l0&&a>0){const b=Math.min(l0-tl,a);L.lk[k]=l0-b;F.backN+=b;(F.back||(F.back={}))[k]=b;F.goneK[k]=g}
    // the buyers who won't wait: ~72% of everyone who missed out so far, never more than are still unserved
    const i=G.prods.findIndex(p=>p.key===k),dp=i>=0&&D.prods?D.prods[i]:null;if(dp&&dp.key===k){const gn=Math.max(dp.gone||0,Math.min(Math.round((L.mk[k]||0)*(1-STK35_BACK)),L.lk[k]||0));if(gn>(dp.gone||0)){dp.gone=gn;chg=1}}}
  if(chg)PROJ=null;return F}
function stkArrAt35(P,u){const c=lcumM(u);return P.rows.reduce((a,r)=>a+Math.min(Math.max(0,Math.round((r.sold+r.lost)*c)-Math.min(stkGoneOf35(r.key),r.sold+r.lost)),r.sold),0)}
function stkBackTick35(b,g){try{for(const k in b)if(b[k]>0)tick(S35().back(b[k],pn(k),(g&&g[k])||0),'p')}catch(e){}}

// ---------- the live number ----------
function stkGood35(i){const p=G.prods[i],dp=(D&&D.prods&&D.prods[i])||{},q0=Math.round(dp.delta||0);if(!p||q0<=0)return{q:0,good:0,now:0};
  const ch=SUP[dp.ch]?dp.ch:'local',q=Math.max(q0,moqOf(p,ch)),good=Math.round(q*(1-SUP[ch].defect));return{q,good,now:SUP[ch].lead===0?good:0,later:SUP[ch].lead===0?0:good}}
function stkInfo35(i){const p=G.prods[i];if(!p)return null;const inc=(p.incoming||[]).reduce((a,o)=>a+(o.q0||o.q),0),g=stkGood35(i),o={i,key:p.key,live:p.live<=G.month,now:0,sold:0,lost:0,inc:inc+(g.later||0),got:g.q,bad:g.q-g.good,dem:0,left:0,outW:0,ret:0};
  const L=LIVEON()&&S.stage!=='closed'?LOs():null;
  if(!L){o.now=Math.max(0,p.stock+(S&&S.stage==='closed'?0:(LIVEON()?g.now:Math.max(0,(D.prods[i]||{}).delta||0))));return o}
  const P=loProj(),r=P&&P.rows?P.rows.find(x=>x.key===p.key):null;if(!L.ak||!L.lk)stkInit35(L,P);const ak=L.ak[p.key]||0;o.sold=ak;o.lost=L.lk[p.key]||0;o.gone=Math.min(o.lost,stkGoneOf35(p.key));o.wait=Math.max(0,o.lost-o.gone);o.back=Math.max(0,((L.mk||{})[p.key]||0)-o.lost);
  if(r&&typeof r.stock==='number'){const s0=r.stock+r.sold-(r.rst||0);o.now=Math.max(0,s0-ak+(L.fin35?(r.rst||0):0));if(!L.fin35&&r.rst&&r.sold)o.ret=Math.round(r.rst*Math.min(1,ak/r.sold));o.dem=r.sold+r.lost;o.left=Math.max(0,r.sold-ak);
    if(r.lost-o.gone>0&&o.now>0){let w=0;for(let k=1;k<=24;k++){const u=k/4;if(o.dem*lcumM(u)-o.gone>=r.sold-1e-9){w=Math.min(4,Math.max(1,Math.ceil(u/1.5-1e-9)));break}}o.outW=w||4}}
  else{o.now=Math.max(0,p.stock+g.now-ak);if(r){o.dem=r.sold+r.lost;o.left=Math.max(0,r.sold-ak)}}
  return o}
function stkLive35(i){const o=stkInfo35(i);return o?o.now:0}
function stkAll35(){return G.prods.map((p,i)=>stkInfo35(i)).filter(Boolean)}
const stkOut35=o=>o.live&&o.now<=0&&(o.lost>0||o.dem>0);
function stkStatus35(o){const t=S35();if(!o.live)return['',t.notLive];if(o.now<=0)return['neg',t.out(o.lost,o.wait||0)];if(o.outW)return['warn',WPM()>1||LIVEON()?t.outW(o.outW):t.outM];
  if(!o.dem)return['',t.noDem];return['pos',t.cover(o.now/(o.dem/4))]}

// ---------- the stock sheet (HUD 📦 chip, warehouse board) ----------
document.head.insertAdjacentHTML('beforeend',`<style>.stk35 .sk{border:3px solid #3a2a1e;border-radius:8px;background:#fbf0d8;padding:6px 10px;margin:6px 0;box-shadow:2px 2px 0 #0002}
.stk35 .skh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.stk35 .skh b{font-size:21px}.stk35 .skn{font-size:26px;color:#3a2a1e}.stk35 .skn small{font-size:15px;color:#7a5a3a}
.stk35 .skbar{height:8px;background:#e2cfa6;border:2px solid #3a2a1e;border-radius:4px;overflow:hidden;margin:4px 0}.stk35 .skbar i{display:block;height:100%;background:#5fae5a}.stk35 .skbar i.w{background:#e3ac45}.stk35 .skbar i.n{background:#ce3a30}
.stk35 .sks{font-size:16px;color:#5a4030;display:flex;flex-wrap:wrap;gap:2px 12px}.stk35 .skst{font-size:16px;margin-top:2px}.stk35 .skst.neg{color:#b8322a}.stk35 .skst.warn{color:#a06a10}.stk35 .skst.pos{color:#3f7a3a}
#hud .stats span.stk35c{pointer-events:auto;cursor:pointer}#hud .stats span.stk35c.out{background:rgba(160,40,30,.9)}
.sahub35{margin:6px 0}.sahub35 .ln{font-size:17px}.sahub35 .ln b.neg{color:#b8322a}.sahub35 .ln b.warn{color:#a06a10}
@media(max-width:600px){.stk35 .skh b{font-size:18px}.stk35 .skn{font-size:22px}.stk35 .sks,.stk35 .skst{font-size:14px}}</style>`);
function stkCard35(o){const t=S35(),[cl,st]=stkStatus35(o),base=Math.max(1,o.now+o.sold),pc=Math.round(Math.min(1,o.now/base)*100);
  return`<div class="sk"><div class="skh"><b>${pn(o.key)}</b><span class="skn">${fmtN(o.now)} <small>${t.now.toLowerCase()}</small></span></div>
   <div class="skbar"><i class="${cl==='neg'?'n':cl==='warn'?'w':''}" style="width:${pc}%"></i></div>
   <div class="sks"><span>${t.sold}: <b>${fmtN(o.sold)}</b></span>${o.inc?`<span>${t.inc}: <b>${t.incW(fmtN(o.inc))}</b></span>`:''}${o.got?`<span>${t.got(fmtN(o.got),o.bad)}</span>`:''}${o.ret?`<span>${t.ret(fmtN(o.ret))}</span>`:''}${o.now>0&&(o.back||o.gone)?`<span>${t.gone(o.back||0,o.gone||0)}</span>`:''}</div>
   <div class="skst ${cl}">${st}</div></div>`}
function stkSheet35(back){if(!S||!G)return;if(typeof back!=='function')back=null;try{if(LIVEON())loTick(false)}catch(e){}const t=S35(),A=stkAll35();sfx('click');
  sheet(`<div class="stk35"><h2>${t.title}</h2><p class="small">${t.sub(WK(),WPM())}</p>${A.map(stkCard35).join('')}<p class="small">${t.note}</p>
   <div class="btns"><button id="stkSau">${t.goSau}</button><button class="go" id="stkX">${T.close}</button></div></div>`,'panel');
  $('stkX').onclick=()=>{sfx('click');if(back)back();else closeSheet()};/* v3.5c: opened from the Seller Hub → back to the Hub */$('stkSau').onclick=()=>{sfx('click');closeSheet();const it=ITEMS.find(x=>x.id==='sau');if(CUR==='island'&&typeof ferryBack==='function')ferryBack();if(it)setTimeout(()=>goTo(it),120)}}
{const it=ITEMS.find(x=>x.id==='stockS');if(it)it.fn=stkSheet35}
// HUD chip: the live total, tap to open the list
{const _hd=hud;hud=function(){const r=_hd.apply(this,arguments);try{if(!S||!G)return r;const sp=[...document.querySelectorAll('#hud .stats span')].find(s=>s.textContent.trim().startsWith('📦'));if(!sp)return r;
    const A=stkAll35(),n=A.reduce((a,o)=>a+o.now,0),out=A.some(stkOut35),tn=sp.firstChild;
    if(tn&&tn.nodeType===3)tn.textContent=`📦 ${n}${out?' ⚠':''}${sp.childNodes.length>1?' ':''}`;sp.classList.add('stk35c');sp.classList.toggle('out',out);sp.title=S35().title;
    if(!sp.onclick)sp.onclick=ev=>{ev.stopPropagation();if(UI||(typeof $==='function'&&$('mg')))return;stkSheet35()}}catch(e){}return r}}
setInterval(()=>{try{if(S&&G&&S.stage==='day'&&!UI&&LIVEON()){const sp=document.querySelector('#hud .stk35c');if(sp){const n=stkAll35().reduce((a,o)=>a+o.now,0);if(!sp.textContent.startsWith(`📦 ${n}`))hud()}}}catch(e){}},1500);

// ---------- Bà Sáu's menus and the online wholesale picker show what is in stock now ----------
{const _m=menu;menu=function(who,text,opts){try{if(S&&G&&Array.isArray(opts)){const t=S35(),line=i=>{const o=stkInfo35(i);return o?`<br><small>${t.line(fmtN(o.now),o.inc?fmtN(o.inc):0)}</small>`:''};
      if(who==='sau'&&typeof text==='string'&&text.startsWith(T.sauMenu)){const k=G.prods.findIndex(p=>text.includes(`(${pn(p.key)})`)),i=k>=0?k:G.prods.findIndex(p=>!ISLP_KEYS.includes(p.key));if(i>=0)text+=line(i)}
      else if(who==='sau'&&text===STx.whichP){opts=opts.map(o=>{const i=G.prods.findIndex(p=>o&&typeof o.t==='string'&&o.t.startsWith(`${pn(p.key)} · ${T.stock} `));return i>=0?Object.assign({},o,{t:t.opt(pn(G.prods[i].key),fmtN(stkLive35(i)))}):o})}
      else if(who==null&&text===T.onlWho){opts=opts.map(o=>{const i=G.prods.findIndex(p=>o&&o.t===pn(p.key));return i>=0?Object.assign({},o,{t:t.opt(pn(G.prods[i].key),fmtN(stkLive35(i)))}):o})}
      else if(who==null&&typeof text==='string'&&text.startsWith(T.onlT+' · ')){const i=G.prods.findIndex(p=>text===T.onlT+' · '+pn(p.key));if(i>=0)text+=line(i)}}}catch(e){}
  return _m.call(this,who,text,opts)}}
// ---------- Seller Hub › Orders: stock by product ----------
{const _so=saOrders;saOrders=function(L){const h=_so.apply(this,arguments);try{const t=S35(),A=stkAll35().filter(o=>o.live||o.now>0);if(!A.length)return h;
    const rows=A.map(o=>{const[cl,st]=stkStatus35(o);return`<div class="ln"><span>${pn(o.key)}<br><small>${st}</small></span><b class="${cl}">${fmtN(o.now)}</b></div>`}).join('');
    return h+`<div class="sahub35"><p class="lbl">📦 ${t.hub}</p>${rows}<div class="btns"><button id="sastk">${t.hubMore}</button></div></div>`}catch(e){return h}}}
{const _sa=sellerApp;sellerApp=function(){const r=_sa.apply(this,arguments);try{const b=$('sastk');if(b)b.onclick=()=>{sfx('tick');const tab=SAT;stkSheet35(()=>sellerApp(tab))}}catch(e){}return r}}
// ---------- wholesale enquiries use the live stock (what is left after this month's orders) ----------
{const _er=exResolve;exResolve=function(e,i){try{if(e&&e.k==='bulk'&&i<2&&LIVEON()){const n=stkLive35(e.pi);if(n<e.q){toast(S35().bulkNo(fmtN(n)));return}}}catch(_){}return _er.apply(this,arguments)}}
// v3.5c: read every live number first (one projection), then cap; restore the projection afterwards so the cut stocks never re-key loProj
{const _sp=spawnEx;spawnEx=function(){const keep=[];let P0=PROJ,K0=PROJK;try{if(LIVEON()){const lv=G.prods.map((p,i)=>stkLive35(i));P0=PROJ;K0=PROJK;G.prods.forEach((p,i)=>{keep.push([p,p.stock]);p.stock=Math.min(p.stock,lv[i])})}}catch(e){}
  try{return _sp.apply(this,arguments)}finally{for(const[p,s]of keep)p.stock=s;if(keep.length){PROJ=P0;PROJK=K0}}}}
// after the close (loFinish pushes the real ops multiplier): the ledger matches the settlement exactly, returns back on the shelf
// v3.5c: the real ops multiplier can move the forecast by an order or two after the feed has shown them, so pin each product's
// settlement orders to what the feed showed (D.prods[i].pin, read by play(); freshD drops it next month). Feed = settlement, exactly.
{const _lf=loFinish;loFinish=function(){const r=_lf.apply(this,arguments);try{if(LIVEON()){const L=LOs();PROJ=null;let P=loProj();if(stkOK35(P)){stkInit35(L,P);
      let pin=0;for(const x of P.rows){const i=G.prods.findIndex(p=>p.key===x.key),dp=i>=0?D.prods[i]:null,a=L.ak[x.key];if(dp&&dp.key===x.key&&typeof a==='number'&&a!==x.sold){dp.pin=a;pin=1}}
      if(pin){PROJ=null;P=loProj()}if(stkOK35(P)){for(const x of P.rows){L.ak[x.key]=x.sold;L.lk[x.key]=x.lost}L.lost=P.lost}}L.fin35=1}}catch(e){console.error(e)}return r}}

// ===================== 3. fuel: push the bike on an empty tank; xăng lẻ stalls on the main road =====================
// Riding speed at 0% is capped in v33mech.js (PM_PUSH). Here: the pushing pose, the footstep sound, a hint when you get on
// an empty bike, and two roadside bottle-fuel stalls in the old town (₫30k per 20%; the Phố Mới station is ₫20k per 25%).
const XL35_PRICE=30000,XL35_STEP=20;
function xl35Spots(){return[{k:'bay',x:5,y:12,stool:'#3f8fd0'},{k:'nam',x:24,y:12,stool:'#d9443a'}]}
function xl35T(){return LANG==='en'?{lab:'⛽ Roadside fuel',sign:'FUEL',chat:{bay:'Uncle Bảy: "Fuel by the bottle, a litre each. A bit dearer than the station, but you don\'t have to ride far."',nam:'Auntie Năm: "How many bottles, dear? I fill them at the station myself, nice and clean."'},
   one:c=>`⛽ Pour 1 bottle (+20%) · ${c}`,two:c=>`⛽ Pour 2 bottles (+40%) · ${c}`,bike:'Bring your motorbike over here first.'}
  :{lab:'⛽ Xăng lẻ',sign:'XĂNG',chat:{bay:'Chú Bảy: "Xăng chai nè con. Một chai một lít, mắc hơn cây xăng chút đỉnh mà khỏi chạy xa."',nam:'Cô Năm: "Đổ mấy chai con? Xăng cô mua ở cây xăng về, sạch sẽ đàng hoàng."'},
   one:c=>`⛽ Đổ 1 chai (+20%) · ${c}`,two:c=>`⛽ Đổ 2 chai (+40%) · ${c}`,bike:'Dắt xe lại gần đây mới đổ được nha con.'}}
// a low wooden table of glass bottles, a funnel, a cardboard sign and a plastic stool with a nón lá on it
function xl35Draw(x,s){const X=s.x*TS,Y=s.y*TS,ink=SG.ink;
  R(x,'#00000030',X-6,Y+12,22,3);
  if(typeof pwStool==='function')pwStool(x,X-7,Y+6,s.stool);else{R(x,s.stool,X-7,Y+6,7,2);R(x,shade(s.stool,.75),X-6,Y+8,1,5);R(x,shade(s.stool,.75),X-2,Y+8,1,5)}
  R(x,'#c9b070',X-7,Y+5,7,1);R(x,'#e8d49a',X-6,Y+4,5,1);R(x,'#f0dfaa',X-5,Y+3,3,1);R(x,'#f7ecc4',X-4,Y+2,1,1);// nón lá
  R(x,SG.woodd,X+2,Y+8,1,6);R(x,SG.woodd,X+13,Y+8,1,6);R(x,shade(SG.wood,.8),X+1,Y+6,15,2);R(x,SG.wood,X+1,Y+4,15,2);R(x,shade(SG.wood,1.25),X+1,Y+4,15,1);
  const liq=['#e9a13b','#e9a13b','#d9863a','#e9a13b'];
  for(let i=0;i<4;i++){const bx=X+2+i*3,by=Y-1;R(x,ink,bx-1,by-1,4,7);R(x,'#cfe6ea',bx,by,2,2);R(x,liq[i],bx,by+2,2,4);R(x,'#f7d27a',bx,by+2,1,3);R(x,ink,bx,by-4,2,3);R(x,'#cfe6ea',bx,by-3,1,2);R(x,SG.red,bx,by-5,2,1)}
  R(x,'#8a8e98',X+14,Y+1,3,1);R(x,'#b8bcc4',X+14,Y,3,1);R(x,'#8a8e98',X+15,Y+2,1,2);// funnel
  const t=xl35T().sign,tw=typeof signW==='function'?signW(t):18,bw=tw+4,bx=X+8-Math.floor(bw/2);
  R(x,ink,bx-1,Y+7,bw+2,10);R(x,SG.box,bx,Y+8,bw,8);R(x,shade(SG.box,1.15),bx,Y+8,bw,1);R(x,shade(SG.box,.85),bx,Y+15,bw,1);if(typeof signText==='function')signText(x,bx+2,Y+10,t,ink,null)}
{const _bt=buildTown;buildTown=function(){const m=_bt.apply(this,arguments);try{m._xl35=1;for(const s of xl35Spots())if(m.solid[s.y]&&m.W>s.x)m.solid[s.y][s.x]=true;m.paint.push(x=>{for(const s of xl35Spots())xl35Draw(x,s)})}catch(e){console.error(e)}return m}}
const xl35Bike=s=>{if(PL.ride)return true;const b=S.bikeP;return!!b&&Math.hypot(b.x-(s.x*TS+8),b.y-(s.y*TS+8))<4*TS};
function xl35Buy(s){const t=xl35T(),f=Math.round(pmFuel()),m=pmt(),chat=t.chat[s.k];sfx('click');
  if(!xl35Bike(s))return say(null,[chat+'<br>'+m.fuelL(f)+' '+t.bike]);if(f>=100)return say(null,[chat+'<br>'+m.fuelL(f)+' '+m.fuelOk]);
  const add=k=>{const c=k*XL35_PRICE;if(pmCash()<c)return toast(T.noCash);G.cash-=c;S.fuel=Math.min(100,pmFuel()+XL35_STEP*k);if(S.fuel>=15)PMWARN=0;sfx('cash');toast(m.fuelDone(Math.round(S.fuel)));hud();save()};
  say(null,[chat+'<br>'+m.fuelL(f)],[{t:t.one(money(XL35_PRICE)),dis:pmCash()<XL35_PRICE,fn:()=>add(1)},...(f<=100-XL35_STEP?[{t:t.two(money(2*XL35_PRICE)),dis:pmCash()<2*XL35_PRICE,fn:()=>add(2)}]:[]),{t:T.close,fn:()=>{}}])}
for(const s of xl35Spots())ITEMS.push({id:'xl35_'+s.k,map:'town',tiles:[[s.x,s.y]],r:24,cx:s.x*TS+8,cy:s.y*TS+8,get lab(){return xl35T().lab},fn:()=>{if(S&&G)xl35Buy(s)}});
// pushing pose: the bike's engine is off and you walk beside it, holding the handlebar
const xl35Push=()=>!!(S&&PL.ride&&CUR==='town'&&pmFuel()<=0);
{const _dm=drawMeRide;drawMeRide=function(e,R2){try{if(xl35Push()&&typeof FR==='object'&&FR.me){const fl=PL.face===3,s=fl?-1:1,bx=e.x-s*3,by=e.y-2;
    const sp=vehSprite('moto','#2f9a8a','',' ',fl,false);cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(bx-camX),R2(by-camY),R2(14),R2(3),0,0,7);cx.fill();cx.drawImage(sp,R2(bx-19-camX),R2(by-32-camY),R2(38),R2(34));
    const me={k:'me',x:e.x+s*5,y:e.y+2,dir:e.dir,f:e.f};cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.ellipse(R2(me.x-camX),R2(me.y-camY),R2(6),R2(2.5),0,0,7);cx.fill();
    if(typeof drawBody==='function')drawBody(me,FR.me,R2,performance.now(),0);else cx.drawImage(FR.me[me.dir][me.f],R2(me.x-8-camX),R2(me.y-32-camY),R2(16),R2(33));return}}catch(err){}
  return _dm.apply(this,arguments)}}
// v3.5c: world.js keeps the riding step timer while pushing, so play a footstep every ~15 px walked (walking is ~16 px a step): ~3.5 steps/s
let XL35_NSTEP=0;// footsteps played while pushing (read by tests)
{const _sf=sfx;let q35=null;sfx=function(k){if(k==='putt'&&xl35Push()){if(q35&&Math.hypot(PL.x-q35.x,PL.y-q35.y)<15)return;q35={x:PL.x,y:PL.y};k='step';XL35_NSTEP++}return _sf.apply(this,[k].concat([].slice.call(arguments,1)))}}
{const _mt=mount;mount=function(){const r=_mt.apply(this,arguments);try{if(xl35Push())setTimeout(()=>toast(pmt().fuelPush),400)}catch(e){}return r}}
// rebuild the town once so the stalls are in the baked map. A rebuild costs ~0.25 s and v34z.js (loaded after this file)
// already rebuilds the town through this wrapper, so this only runs if the map still lacks the stalls once every file has loaded.
setTimeout(()=>{try{if(MAPS.town&&!MAPS.town._xl35){MAPS.town=buildTown(MAPS.town.tier||0);bake(MAPS.town)}}catch(e){console.error(e)}},0);
// PM (v3.5b): best offers, bulk enquiries and express rush use homeStock (v34global.js); cap it by the live stock so they can't sell units this month's orders already took
// v3.5c: the live number includes Platform Warehouse units, so take off what is still in the warehouse (its units minus the
// warehouse's share of this month's orders). Memoized: pmExOK() (v33mech.js) asks every frame in town.
const HS35={};
if(typeof homeStock==='function'){const _hs=homeStock;homeStock=function(p){const a=_hs.apply(this,arguments);try{const i=G.prods.indexOf(p);if(i<0||!LIVEON())return a;
    const L=S.lo,dp=(D&&D.prods&&D.prods[i])||{},w=S.glb?fbaN(p.key):0,k=G.month+'|'+i+'|'+p.stock+'|'+a+'|'+w+'|'+(dp.delta||0)+'|'+(dp.gone||0)+'|'+(L?L.arr+'|'+L.u+'|'+L.lost+'|'+(L.fs||0):'')+'|'+S.stage,n=performance.now();
    const h=HS35[i];if(h&&h.k===k&&h.P===PROJ&&n-h.t<500)return h.v;
    const o=stkInfo35(i);let v=a;if(o&&o.live){const fo=Math.round((o.sold||0)*((S.glb&&S.glb.fsh)||0));v=Math.max(0,Math.min(a,o.now-Math.max(0,w-fo)))}
    HS35[i]={k,t:n,v,P:PROJ};return v}catch(e){return a}}}
// PM (QA v3.5b): the HUD chip "(+100 đang về)" wrapped on a 390 px phone; a truck icon says it in less space
try{for(const l of ['vi','en']){const t=(typeof TX!=='undefined'&&TX[l])||null;if(t&&t.incoming)t.incoming=n=>`+${n} 🚚`}if(typeof T!=='undefined'&&T.incoming)T.incoming=n=>`+${n} 🚚`}catch(e){}
