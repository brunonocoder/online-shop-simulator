// ===== v3.0 flash sale slots: register ahead, get reviewed honestly, then a live countdown on the day =====
// Seller-reported realities: your own earlier sale price can block you ("price anchor"), prime slots go to brands,
// new products get buried inside the flash tab, and stacked costs can make every unit a loss.
const FST={vi:{tab:'Flash',title:'Đăng ký Flash Sale',lead:'Đăng ký trước ít nhất 1 tuần. Sàn duyệt theo: giá phải thấp hơn giá thấp nhất 4 tuần qua ít nhất 10%, điểm shop, điểm phạt, số hàng cam kết, và suất của ngành hàng.',
   prod:'Sản phẩm',disc:'Giảm',qty:'Số lượng cam kết',slot:'Khung giờ',when:'Tuần diễn ra',reg:'Gửi đăng ký',per:'Lãi/lỗ mỗi món (sau phí sàn, phí cố định ₫3k/đơn)',low:'Giá thấp nhất 4 tuần qua',need:'Giá flash phải ≤',
   wk:(m,w)=>WPM()>1?`Tháng ${m}, tuần ${w}`:`Tháng ${m}`,pending:'Đang chờ duyệt',ok:'Đã duyệt',moved:'Được duyệt nhưng bị dời sang khung giờ vắng',rej:'Bị từ chối',done:'Đã chạy',none:'Chưa đăng ký đợt nào.',
   why:{price:'Giá flash chưa thấp hơn giá thấp nhất 4 tuần qua đủ 10%. (Đợt giảm giá trước của chính shop đã kéo giá sàn xuống.)',pp:'Shop đang bị phạt cấp 1 trở lên.',vac:'Shop đang tạm nghỉ.',rate:'Điểm shop dưới 75.',stock:'Không đủ hàng cam kết.',quota:'Ngành hàng hết suất tuần đó, ưu tiên shop bán chạy hơn.'},
   rev:(r)=>`📋 Kết quả duyệt flash sale: ${r}`,live:(h)=>`⚡ FLASH SALE ${h} đang chạy!`,sold:(n,q)=>`Đã bán ${n}/${q}`,res:(n,q,p)=>`⚡ Flash sale xong: bán ${n}/${q} món, ${p>=0?'lãi':'lỗ'} ${money(Math.abs(p))}.`,
   buried:'Sản phẩm mới ít đánh giá nên bị đẩy xuống dưới trong trang flash sale.',dead:'Khung giờ vắng, ít người lướt.',loss:'⚠️ Mỗi món đang lỗ. Bán càng nhiều càng lỗ.',lockS:'Hàng cam kết đã bị khoá cho đợt flash sale.',close:'Đóng',
   slotN:{0:'0h (giờ vàng)',12:'12h (giờ vàng)',20:'20h (giờ vàng)',2:'2h sáng',15:'15h chiều'}},
 en:{tab:'Flash',title:'Flash sale registration',lead:'Register at least a week ahead. The platform checks: the price must be at least 10% below the lowest price of the last 4 weeks, your score, penalty points, committed stock and the category quota.',
   prod:'Product',disc:'Discount',qty:'Committed units',slot:'Time slot',when:'Sale week',reg:'Submit',per:'Profit per unit (after platform fees and the ₫3k per-order fee)',low:'Lowest price, last 4 weeks',need:'Flash price must be ≤',
   wk:(m,w)=>WPM()>1?`Month ${m}, week ${w}`:`Month ${m}`,pending:'Under review',ok:'Accepted',moved:'Accepted, but moved to a quiet slot',rej:'Rejected',done:'Finished',none:'No registrations yet.',
   why:{price:'The flash price isn\'t 10% below the lowest price of the last 4 weeks. (Your own earlier discount set a new floor.)',pp:'Your shop is at penalty tier 1 or higher.',vac:'Your shop is on vacation.',rate:'Shop score below 75.',stock:'Not enough committed stock.',quota:'The category is full that week; bigger sellers come first.'},
   rev:(r)=>`📋 Flash sale review: ${r}`,live:(h)=>`⚡ FLASH SALE ${h} is live!`,sold:(n,q)=>`Sold ${n}/${q}`,res:(n,q,p)=>`⚡ Flash sale over: sold ${n}/${q}, ${p>=0?'profit':'loss'} ${money(Math.abs(p))}.`,
   buried:'A new product with few reviews gets pushed down the flash sale page.',dead:'A quiet slot, few people scrolling.',loss:'⚠️ Every unit loses money. The more you sell, the more you lose.',lockS:'Committed stock is locked for the flash sale.',close:'Close',
   slotN:{0:'0:00 (prime)',12:'12:00 (prime)',20:'20:00 (prime)',2:'2:00 am',15:'3:00 pm'}}};
const FX3=()=>FST[LANG]||FST.vi;
const FSLOTS=[20,12,0,15,2],FSPRIME=[0,12,20],FDISC=[.1,.2,.3,.4,.5],FQTY=[50,100,200,400];
// weekly price history per product (effective listed price), plus any flash price after the event
function prLog(key,p){const h=S.prH||(S.prH={}),a=h[key]||(h[key]=[]);a.push({w:wkIdx(),p:Math.round(p)});h[key]=a.filter(x=>x.w>wkIdx()-12)}
function prLow(key){const a=((S.prH||{})[key]||[]).filter(x=>x.w>=wkIdx()-WPM());const i=G.prods.findIndex(p=>p.key===key),cur=D.prods[i]?D.prods[i].price*(1-(D.prods[i].promo||0)):0;return Math.min(cur||Infinity,...a.map(x=>x.p))}
weekHooks.push(()=>{G.prods.forEach((p,i)=>{if(D.prods[i])prLog(p.key,D.prods[i].price*(1-(D.prods[i].promo||0)))});fsReview()});
{const _n=nextMonth;nextMonth=function(){const r=_n.apply(this,arguments);try{S.fsP=0;G.prods.forEach((p,i)=>{if(D.prods[i])prLog(p.key,D.prods[i].price*(1-(D.prods[i].promo||0)))});fsReview()}catch(e){console.error(e)}return r}}
const FS=()=>S.fs||(S.fs=[]);
let FSF={pi:0,d:2,q:1,s:0,w:1};
function fsUnit(pi,price){const p=G.prods[pi];const u=unit(G,p,price,0,false,{});return Math.round(u.contrib-3000)}
function saFlash(){const t=FX3(),f=FSF,pi=Math.min(f.pi,G.prods.length-1),p=G.prods[pi],base=(D.prods[pi]||{}).price||0,price=Math.round(base*(1-FDISC[f.d])/1000)*1000,low=prLow(p.key),need=Math.round(low*.9),per=fsUnit(pi,price);
  const wkOpts=[1,2].map(o=>{const n=WPM(),a=(WK()-1+o),m=G.month+Math.floor(a/n),w=a%n+1;return{m,w,lab:t.wk(moy(m),w)}});
  const sel=(k,arr,lab)=>`<div class="fsopt">${arr.map((v,i)=>`<button class="mini${f[k]===i?' on':''}" data-fs="${k}:${i}">${lab(v,i)}</button>`).join('')}</div>`;
  const list=FS().slice(-6).reverse().map(r=>`<div class="pprow ${r.st}"><div><b>${pn(r.key)}</b> −${Math.round(r.disc*100)}% · ${r.q} · ${t.slotN[r.slot]}<br><small>${t.wk(moy(r.m),r.w)} · ${t[r.st]}${r.why?` · ${t.why[r.why]}`:''}${r.st==='done'?` · ${t.sold(r.sold,r.q)}`:''}</small></div></div>`).join('')||`<p class="small">${t.none}</p>`;
  return`<div class="ppbox"><p><b>${t.title}</b></p><p class="small">${t.lead}</p>
   <p class="small">${t.prod}</p>${sel('pi',G.prods,(x)=>pn(x.key).split(' (')[0])}
   <p class="small">${t.disc}</p>${sel('d',FDISC,v=>'−'+Math.round(v*100)+'%')}
   <p class="small">${t.qty}</p>${sel('q',FQTY,v=>v)}
   <p class="small">${t.slot}</p>${sel('s',FSLOTS,v=>t.slotN[v])}
   <p class="small">${t.when}</p>${sel('w',wkOpts,v=>v.lab)}
   <div class="ln"><span>${t.low}</span><b>${money(low)}</b></div><div class="ln"><span>${t.need}</span><b>${money(need)}</b></div><div class="ln ${price<=need?'pos':'neg'}"><span>Flash</span><b>${money(price)}</b></div>
   <div class="ln ${per>=0?'pos':'neg'}"><span>${t.per}</span><b>${per>=0?'+':'−'}${money(Math.abs(per))}</b></div>${per<0?`<p class="news">${t.loss}</p>`:''}
   <div class="btns"><button class="go" id="fsreg">${t.reg}</button></div></div>${list}`}
function fsRegister(){const t=FX3(),f=FSF,pi=Math.min(f.pi,G.prods.length-1),p=G.prods[pi],base=(D.prods[pi]||{}).price||0,price=Math.round(base*(1-FDISC[f.d])/1000)*1000;const o=[1,2][f.w]||1,n=WPM(),a=(WK()-1+o),m=G.month+Math.floor(a/n),w=a%n+1;
  FS().push({id:Date.now()%1e7,at:wkIdx()+o,key:p.key,pi,price,disc:FDISC[f.d],q:FQTY[f.q],slot:FSLOTS[f.s],m,w,st:'pending',regW:wkIdx(),low:prLow(p.key)});sfx('click');save()}
// review happens at the start of the week before the sale week (or right away if registered for next week)
function fsReview(){const t=FX3();for(const r of FS()){if(r.st!=='pending')continue;const target=r.at??(r.m-1)*WPM()+r.w;if(wkIdx()<target-1&&wkIdx()<=r.regW)continue;
  const p=G.prods.find(x=>x.key===r.key);let why='';if(ppNoCamp())why='pp';else if(S.vacW===wkIdx())why='vac';else if(r.price>Math.round(prLow(r.key)*.9))why='price';else if(G.rating<75)why='rate';else if(!p||p.stock<r.q)why='stock';
  else if(hsh('fq'+r.id,1)<(CAMP[moy(r.m)]?.35:.15)*(tierOf()?.5:1))why='quota';
  if(why){r.st='rej';r.why=why}else{const prime=FSPRIME.includes(r.slot),big=tierOf()>=1||G.mall||G.rating>=95&&!ppPts();if(prime&&!big&&hsh('fm'+r.id,2)<.7){r.slot=hsh('fs'+r.id,3)<.5?2:15;r.st='moved'}else r.st='ok'}
  setTimeout(()=>tick(t.rev(pn(r.key)+' · '+t[r.st]+(r.why?' · '+t.why[r.why]:'')),r.st==='rej'?'w':'p'),2000)}}
// on the day: a live countdown once the player has used ~2 slots
let FSRUN=null;
setInterval(()=>{try{if(!S||!G||S.stage!=='day'||UI||$('mg')||FSRUN)return;const now=wkIdx();const r=FS().find(r=>(r.st==='ok'||r.st==='moved'||r.st==='live')&&(r.at??(r.m-1)*WPM()+r.w)===now);if(!r||dayUsed()<2)return;fsRun(r)}catch(e){console.error(e)}},1000);
function fsRun(r){const t=FX3(),p=G.prods.find(x=>x.key===r.key);if(!p){r.st='rej';r.why='stock';return}FSRUN=r;r.st='live';
  const rank=typeof rankNow==='function'?rankNow():8,prime=FSPRIME.includes(r.slot),newP=(G.hist.length<2)||G.rating<85,discF=.5+r.disc*2.2,base=Math.max(40,lastSold()*.5),
   traffic=Math.round(base*(prime?1:.35)*Math.max(.3,Math.min(1.6,6/Math.max(1,rank)))*discF*(newP?.5:1)*(CAMP[cal()]?1.3:1)),sold=Math.max(0,Math.min(r.q,(typeof stkLive35==='function'&&LIVEON())?stkLive35(G.prods.indexOf(p)):p.stock,traffic));// v3.5c: live stock (what this month's orders left)
  const el=document.createElement('div');el.id='fsbar';el.innerHTML=`<b>${t.live(t.slotN[r.slot].split(' ')[0])}</b><span id="fsc">00:59</span><div class="fsb"><i id="fsi"></i></div><small id="fss">${t.sold(0,r.q)}</small>`;document.body.appendChild(el);sfx('great');
  let k=0;const N=24,iv=setInterval(()=>{k++;const n=Math.round(sold*Math.min(1,(k/N)**.7));$('fsc').textContent='00:'+String(Math.max(0,59-Math.round(k*59/N))).padStart(2,'0');$('fsi').style.width=Math.round(n/r.q*100)+'%';$('fss').textContent=t.sold(n,r.q);if(k%4===0)sfx('coin');
   if(k>=N){clearInterval(iv);el.remove();FSRUN=null;const per=fsUnit(G.prods.indexOf(p),r.price),prof=per*sold;p.stock-=sold;G.cash+=sold*(per+p.cost);S.fsP=(S.fsP||0)+prof;r.sold=sold;r.st='done';prLog(r.key,r.price);
    const L=LOs();if(L){L.arr+=sold;L.fs=(L.fs||0)+sold}if(sold>=r.q*.6)G.mods.push({until:G.month,org:1+.1/WPM(),fs:1});
    const notes=[t.res(sold,r.q,prof)];if(newP&&sold<r.q*.5)notes.push(t.buried);if(!prime&&sold<r.q*.5)notes.push(t.dead);if(per<0)notes.push(t.loss);const show=()=>{if(!S||UI||$('mg')||S.stage!=='day')return setTimeout(show,1000);say(null,[notes.join('<br>')])};show();hud();save()}},250)}
// Seller Hub gets a Flash sale tab
for(const l of ['vi','en'])if(W21&&W21[l]&&W21[l].sTabs)W21[l].sTabs.f=FST[l].tab;
{const _sa=sellerApp;sellerApp=function(tab){const r=_sa.apply(this,arguments);
  document.querySelectorAll('[data-fs]').forEach(b=>b.onclick=()=>{const [k,i]=b.dataset.fs.split(':');FSF[k]=+i;sfx('tick');sellerApp('f')});const g=$('fsreg');if(g)g.onclick=()=>{fsRegister();SAMSG='✅ '+FX3().pending;sellerApp('f')};return r}}
document.head.insertAdjacentHTML('beforeend',`<style>.satabs{flex-wrap:wrap!important;row-gap:4px}.fsopt{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}.fsopt button.mini{font-size:12px!important;padding:3px 7px!important;margin:0!important;min-height:0!important}.fsopt button.on{background:var(--riso-red,#d8342c)!important;color:#fff!important}
#fsbar{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:60;background:#d8342c;color:#fff;border:3px solid #2b1d16;box-shadow:4px 4px 0 #2b1d16;padding:8px 14px;min-width:260px;text-align:center;font-family:inherit}
#fsbar b{display:block;font-size:16px}#fsbar #fsc{font-size:26px;font-weight:700;letter-spacing:2px}.fsb{height:10px;border:2px solid #2b1d16;background:#fff;margin:4px 0}.fsb i{display:block;height:100%;width:0;background:#f6ce4a;transition:width .2s}</style>`);
