// ===== v2.1 UI: Seller Hub, marketplace search, forum, phone =====
const phStat=()=>`<div class="phs"><span>${T.tod[Math.min(6,Math.round(dayUsed()))]||''}</span><span>${money(G.cash-estBuy())}</span><span>📶 🔋</span></div>`;
function phWrap(title,body,cls){sheet(`<div class="ph ${cls||''}">${phStat()}<div class="phh"><button class="mini" id="phb">${lx().back}</button><b>${title}</b></div><div class="phbody">${body}</div><div class="phhome"><i></i></div></div>`,'phonesh');const b=$('phb');if(b)b.onclick=()=>phone()}
const DE=s=>LANG==='en'?deTone(s):s;
// ---------- Seller Hub ----------
let SAT='o',SAMSG='';
function sellerApp(tab){if(!S||!G)return;if(tab)SAT=tab;if(S.am&&!S.am.intro){S.am.intro=1;SAT='a';SAMSG='👩‍💼 '+W().am.intro(S.name).join('<br>')}const w=W(),L=LIVEON()?LOs():null;if(L)loTick(false);
  const tabs=['o','x','p','f','w','a'],nx=L?L.ex.length:0,bar=`<div class="satabs">${tabs.map(k=>`<button class="sat${SAT===k?' on':''}" data-sat="${k}">${w.sTabs[k]}${k==='x'&&nx?` <em>${nx}</em>`:''}</button>`).join('')}</div>`;
  let body='';if(!L)body=`<p class="small">${w.oNote}</p>`;else if(SAT==='o')body=saOrders(L);else if(SAT==='x')body=saEx(L);else if(SAT==='p')body=saPerf(L);else if(SAT==='w')body=saWallet(L);else if(SAT==='f')body=saFlash(L);else body=saAM(L);
  phWrap(w.app.seller,bar+(SAMSG?`<div class="samsg">${SAMSG}</div>`:'')+body,'sa');SAMSG='';
  document.querySelectorAll('[data-sat]').forEach(b=>b.onclick=()=>{sfx('tick');sellerApp(b.dataset.sat)});
  document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const [id,i]=b.dataset.ex.split(':').map(Number),e=L.ex.find(x=>x.id===id);if(!e)return sellerApp();const m=exResolve(e,i);if(m===undefined)return;if(UI&&document.querySelector('.ph.sa')){SAMSG=m||'';sellerApp()}});
  const gp=$('sagp');if(gp)gp.onclick=()=>{closeSheet();const it=ITEMS.find(x=>x.id===(tierOf()>=1&&MAPS.store?'packS':'box'));if(it)setTimeout(()=>goTo(it),80)};
  const er=$('saer');if(er)er.onclick=()=>{D.early=!D.early;sfx('tick');sellerApp('w')};
  const as=$('saslot');if(as)as.onclick=()=>{if(!D.join)return toast(w.am.slotNeed);S.am.slot=G.month;sfx('good');sellerApp('a')};
  const ac=$('sacall');if(ac)ac.onclick=()=>{S.am.call=G.month;sfx('ring');say(null,['👩‍💼 '+W().am.n+': '+amAdvice()],[{t:lx().back,fn:()=>sellerApp('a')}])};
  const at=$('satrain');if(at)at.onclick=()=>{if(!use(1))return;S.am.trQ=Math.ceil(G.month/3);G.sp=(G.sp||0)+1;sfx('win');SAMSG=w.am.trainR;sellerApp('a')}}
function saOrders(L){const w=W(),P=w.pipe,pk=packedAt(L,L.u),sh=L.ship||0,q=Math.max(0,L.arr-pk),can=L.can+L.bcan,box=(k,v,c)=>`<div class="sab ${c||''}"><b>${fmtN(v)}</b><small>${P[k]}</small></div>`;
  const seg=[0,1,2,3,4,5].map(i=>`<i class="${i<Math.floor(dayUsed())?'f':''}${i===3?' pk':''}"></i>`).join('');
  return`<div class="sapipe">${box('arr',L.arr)}${box('q',q,q>0?'warn':'')}${box('pk',Math.max(0,pk-sh))}${box('sh',sh)}</div>${L.lost?`<p class="small neg">📭 ${fmtN(L.lost)} · ${P.lost}</p>`:''}${can?`<p class="small">✖ ${P.can}: ${can}</p>`:''}
   <div class="satl">${seg}</div><p class="small">${L.picked?w.pickDone(L.sw||0,L.lw||0):w.pickT}</p><div class="btns"><button class="go" id="sagp">${w.goPack}</button></div>
   <div class="saol">${L.feed.slice(0,10).map(o=>`<div class="sao"><span><img class="sav" src="${avUrl(o.u)}" alt=""><b>${o.id}</b> · ${o.u} · ${o.c}</span><span>${o.q}× ${pn(o.key)} · ${w.pay[o.pay]} · ${w.ship[o.ship]}</span><em class="st-${o.st}">${w.stIco[o.st]}</em></div>`).join('')||`<p class="small">…</p>`}</div><p class="small">${w.oNote}</p>`}
function saEx(L){const w=W();if(!L.ex.length)return`<p class="saok">✓ ${w.noEx}</p>${saDone(L)}`;
  return L.ex.map(e=>{const X=w.ex[e.k],left=Math.ceil((e.due-L.u)*WPM()-1e-6),p=G.prods[e.pi]||P0();let d='',o=[];
    if(e.k==='chat'){const b=w.chatQ[catOf()][e.qi];d=`${e.u}: "${b[0].replace('{p}',pn(p.key))}"<br><small>${w.chatN(e.n)}</small>`;o=e.ord.map(g=>b[1][g])}
    else{const f=X.d;d=e.k==='cod'?f(e.u,e.c,money(e.amt),e.b):e.k==='express'||e.k==='fake'?f(e.n):e.k==='oos'?f(pn(e.key||p.key),fmtN(L.lost)):e.k==='ret'?f(e.u,pn(p.key)):e.k==='bulk'?f(e.c,e.q,pn(p.key)):f(e.u);o=X.o}
    return`<div class="sax sax-${e.k}"><div class="saxh"><b>${X.ic} ${X.t}</b><small>${w.exLeft(left)}</small></div><p>${d}</p><div class="saxo">${o.map((t,i)=>`<button data-ex="${e.id}:${i}">${t}</button>`).join('')}</div></div>`}).join('')+saDone(L)}
function saDone(L){const w=W(),d=L.done.filter(e=>e.res).slice(0,3);return d.length?`<p class="lbl">${w.exDoneT}</p>`+d.map(e=>`<p class="small sadn">${w.ex[e.k].ic} ${e.res}</p>`).join(''):''}
function saPerf(L){const w=W(),P=w.perf,f=perfOf(L),l=S.perfL,rk=rankNow(),row=(k,v,lv,bad)=>`<div class="sap ${bad?'bad':''}"><span>${P[k]}</span><b>${v}</b><small>${lv!=null?P.last+': '+lv:''}</small></div>`;
  const weak=[f.crr<.7?'crr':null,f.lsr>.1?'lsr':null,f.cr>.03?'cr':null].filter(Boolean);
  return`<p class="small">${P.now}</p>${row('crr',pct21(f.crr),l&&pct21(l.crr),f.crr<.7)}${row('lsr',pct21(f.lsr),l&&pct21(l.lsr),f.lsr>.1)}${row('cr',pct21(f.cr),l&&pct21(l.cr),f.cr>.03)}${row('rt',starAvg().toFixed(1)+'★',null,starAvg()<4.5)}${row('rank','#'+rk,l&&('#'+l.rank),rk>expRank())}
   <p class="small">${P.mult(Math.round((opsM(f,rk)-1)*100))}</p>${weak.map(k=>`<p class="small warnc">→ ${P.tip[k]}</p>`).join('')}
   <div class="pcard"><b>${P.badge}</b><p class="small">${S.badge===G.month?P.badgeOn:P.badgeNeed}</p></div><p class="small">${P.why}</p>`}
function saWallet(L){const w=W().wal,P=loProj(),share=L.arr&&P.sold?L.arr/P.sold:0,transit=Math.max(0,Math.round(P.net*share/1e4)*1e4),due=dueSoon(),safe=G.cash-estBuy()-G.opex-(G.opexAdd||0)-due;
  const h=G.hist[G.hist.length-1],h2=G.hist[G.hist.length-2],c0=h2?h2.cash:G.start;
  const last=h?`<p class="lbl">${w.last}</p><div class="ln"><span>${w.lIn}</span><b class="pos">+${money(h.cashIn)}</b></div><div class="ln"><span>${w.lBuy}</span><b>−${money(h.buyCost)}</b></div>${h.spend?`<div class="ln"><span>${w.lAds}</span><b>−${money(h.spend)}</b></div>`:''}<div class="ln"><span>${w.lFix}</span><b>−${money(h.opex+h.hold)}</b></div>${(S.payH||{})[h.m]?`<div class="ln"><span>${w.lDebt}</span><b>−${money(S.payH[h.m])}</b></div>`:''}<div class="ln tot"><span>${w.lNet}</span><b class="${h.cash-c0>=0?'pos':'neg'}">${h.cash-c0>=0?'+':''}${money(h.cash-c0)}</b></div>`:'';
  return`<p class="lbl">${w.flow}</p><div class="wflow"><div class="wb"><small>🚚 ${w.b1}</small><b>${money(transit)}</b><i>${w.b1d}</i></div><span>→</span><div class="wb"><small>🔒 ${w.b2}</small><b>${money(G.pending)}</b><i>${w.b2d}</i></div><span>→</span><div class="wb hi"><small>🏦 ${w.b3}</small><b>${money(G.cash-estBuy())}</b><i>${w.b3d}</i></div></div>
   <p class="small">${w.payEnd(money(G.pending),money(Math.round(P.net*.6/1e4)*1e4))}</p><div class="ln tot"><span>${w.safe}</span><b class="${safe>=0?'pos':'neg'}">${money(safe)}</b></div><p class="small">${w.safeD}</p>
   <div class="btns"><button id="saer" class="${D.early?'go':''}">${D.early?w.earlyOn:w.early}</button></div><p class="small">${w.cod} ~55%. ${w.codD}</p>${last}`}
function dueSoon(){if(!S.debts)return 0;let t=0;for(const k in S.debts){const d=S.debts[k],due=d.due||({duy:diffOf().duy||8,tu:10,app:12})[k]||12;if(owed(k)>0&&due-G.month<=2&&due>=G.month)t+=owed(k)}return t}
function saAM(L){const w=W().am;if(!S.am)return`<div class="pcard"><b>👩‍💼 ${w.n}</b><p class="small">${w.locked}</p></div>`;const a=S.am;amMonth();const camp=CAMP[cal()];
  return`<div class="am-card"><div class="am-av">👩‍💼</div><div><b>${w.n}</b><small>${w.role}</small></div></div>
   <div class="pcard"><p>${w.tgt(fmtN(a.tgt),money(amCredit()))}</p><div class="amprog"><u style="width:${Math.min(100,Math.round(L.arr/a.tgt*100))}%"></u></div><p class="small">${w.prog(fmtN(L.arr),fmtN(a.tgt))}</p>${a.useC?`<p class="small pos">${w.credit(money(a.useC))}</p>`:''}</div>
   <div class="btns col">${camp?`<button id="saslot" ${a.slot===G.month?'disabled':''}>${a.slot===G.month?w.slotOn:w.slot}</button>`:''}<button id="sacall" ${a.call===G.month?'disabled':''}>${a.call===G.month?w.called:w.call}</button><button id="satrain" ${a.trQ===Math.ceil(G.month/3)?'disabled':''}>${a.trQ===Math.ceil(G.month/3)?w.trained:w.train}</button></div>`}
function amAdvice(){const w=W().am.adv,L=LOs(),f=perfOf(L),h=G.hist[G.hist.length-1],be=h&&h.rows[0]?h.rows[0].be:Infinity;
  if(f.crr<.7)return w.crr;if(f.lsr>.1)return w.lsr;if(f.cr>.03)return w.cr;if(h&&h.spend>0&&h.roasAct<be)return w.ads;if(rankNow()>expRank()+1)return w.rank;return w.ok}
{const _pd=payDebt;payDebt=function(k,v){const r=_pd(k,v);try{const paid=typeof r==='number'?r:0;if(paid>0){S.payH=S.payH||{};S.payH[G.month]=(S.payH[G.month]||0)+paid}}catch(e){}return r}}
// ---------- marketplace search ----------
let SRI=0,SRT=0;
function searchApp(i,t){if(!S||!G)return;const live=G.prods.map((p,j)=>[p,j]).filter(([p])=>p.live<=G.month);if(!live.length)return phWrap(W().srch.t,`<p class="small">…</p>`);
  if(i!=null)SRI=i;if(!live.some(([p,j])=>j===SRI))SRI=live[0][1];if(t!=null)SRT=t;const w=W().srch,p=G.prods[SRI],R=searchList(SRI),kw=pn(p.key).replace(/ \(.*\)$/,'')+' '+(V().kw[catOf()][0]||'');
  let list=R.org.slice();if(SRT===1)list.sort((a,b)=>b.sold-a.sold);if(SRT===2)list.sort((a,b)=>a.price-b.price);const yi=list.indexOf(R.you);list=list.slice(0,10);if(yi>=10)list.push(Object.assign({},R.you,{gap:yi+1}));if(SRT===0){list.splice(0,0,Object.assign({},R.ads[0],{spon:1}));list.splice(4,0,Object.assign({},R.ads[1],{spon:1}))}
  const img=prodIcon(p.key),row=a=>(a.gap?`<p class="small srgap">⋯ #${a.gap}</p>`:'')+`<div class="srr${a.you?' you':''}${a.spon?' spon':''}"><div class="srim"><img src="${img}" alt="" style="${a.you?'':`filter:hue-rotate(${Math.round(hsh(a.n,1)*300)}deg) saturate(.8)`}">${a.mall?`<b class="srm">${w.mall}</b>`:''}</div><div class="srin"><p>${a.spon?`<em class="srad">${w.ad}</em> `:''}${a.t==='xb'?`<em class="srxb">${w.xb}</em> `:''}${a.trust&&!a.mall?`<em class="srtr">${w.trust}</em> `:''}${a.you?`<em class="sryou">${w.you}</em> `:''}${a.n}</p><div><b>${money(a.price)}</b> <small>★${(a.rt||0).toFixed(1)} · ${w.sold(fmtK(a.sold))}</small></div><small>${w.ship(a.ship)}${a.city?' · '+a.city:''}</small></div></div>`;
  const top=R.org[0].you?R.org[1]:R.org[0],y=R.you.sc.f,tf=top.sc.f,keys=['kw','ph','pr','rt','sales','ship','perf'],rel=keys.map(k=>[k,y[k]/Math.max(.01,tf[k])]),weak=rel.slice().sort((a,b)=>a[1]-b[1])[0][0];
  const why=`<details class="srwhy"><summary>${w.why}${R.org[0].you?' #2':''}</summary>${keys.map(k=>{const mx=Math.max(y[k],tf[k],.01);return`<div class="srf"><span>${w.f[k]}</span><i><u style="width:${Math.round(y[k]/mx*100)}%"></u><s style="width:${Math.round(tf[k]/mx*100)}%"></s></i></div>`}).join('')}<p class="small warnc">→ ${w.tip[weak]}</p></details>`;
  const ev=R.ev,evh=`<div class="pcard"><b>📈 ${w.mkt}</b><p class="small">${ev?`<b>${W().mkt[ev][0]}</b>: ${W().mkt[ev][1]}`:w.none}</p></div>`;
  phWrap(w.t,`<div class="srbar">🔍 ${kw}</div>${live.length>1?`<div class="srp">${live.map(([q,j])=>`<button class="${j===SRI?'on':''}" data-sri="${j}">${pn(q.key)}</button>`).join('')}</div>`:''}
   <div class="srsum"><b>${w.rankT(R.rank,R.n)}</b>${R.ads.some(a=>a.you)?`<small>${w.adT}</small>`:''}</div>${why}
   <div class="btns col"><button id="srw" ${S.watchM===G.month?'disabled':''}>${S.watchM===G.month?w.watched:w.watch}</button>${ev==='copy'&&S.repM!==G.month?`<button id="srrep">${w.report}</button>`:''}</div>${evh}
   <div class="srt">${w.tabs.map((x,k)=>`<button class="${k===SRT?'on':''}" data-srt="${k}">${x}</button>`).join('')}</div><div class="srl">${list.map(row).join('')}</div><p class="small">${w.note}</p>`,'sr');
  document.querySelectorAll('[data-sri]').forEach(b=>b.onclick=()=>{sfx('tick');searchApp(+b.dataset.sri)});document.querySelectorAll('[data-srt]').forEach(b=>b.onclick=()=>{sfx('tick');searchApp(null,+b.dataset.srt)});
  const bw=$('srw');if(bw)bw.onclick=()=>{if(S.watchM===G.month)return;S.watchM=G.month;S.d.watch=1;sfx('good');toast(w.watchR);searchApp()};const br=$('srrep');if(br)br.onclick=()=>{if(!use(1))return;S.repM=G.month;sfx('good');toast(w.reported);searchApp()}}
// ---------- seller forum ----------
function FO(){S.fo=S.fo||{rep:0,good:0};return S.fo}
function foData(){const h=G.hist[G.hist.length-1],p=P0(),u=unit(G,p,priceOf(0).pr,0,false,{}),i=G.prods.indexOf(p),R=searchList(i),y=R.you.sc.f,top=(R.org[0].you?R.org[1]:R.org[0]).sc.f,ks=['kw','ph','pr','rt','sales','ship','perf'],weak=ks.map(k=>[k,y[k]/Math.max(.01,top[k])]).sort((a,b)=>a[1]-b[1])[0][0];
  return{rank:R.rank,weak:W().srch.f[weak],roas:h&&h.spend?h.roasAct.toFixed(1):0,be:h&&h.rows[0]&&isFinite(h.rows[0].be)?h.rows[0].be.toFixed(1):'—',sold:fmtN(lastSold()),rec:fmtN(Math.round((lastSold()*1.2+20)/10)*10),mg:money(Math.round((u.contrib||0)/1e3)*1e3)}}
function foPosts(){const P=W().fo.posts,m=G.month,c=cal(),out=[];if(m>=4&&m<=6)out.push(['fee','Hà Shop Bé','😤',82]);if(CAMP[c]||CAMP[moy(m+1)])out.push(['sale','Thảo Bán Sỉ','🛍',140]);if(mktOf(m)==='xb')out.push(['xb','Minh Đồ Gia Dụng','🌏',96]);
  if(m>=8)out.push(['vat','Kế toán Hương','🧾',210]);if(typeof isRainy==='function'&&isRainy())out.push(['rain','Kho Nhỏ Q7','🌧',64]);if((S.lo&&S.lo.boom)||m%3===2)out.push(['boom','Anh Tý','📦',51]);if(m>=3)out.push(['win','Long Chạy Ads','🎉',330]);out.push(['scam','tăng_đơn_24h','📢',3]);
  return out.slice(0,5).map(([k,u,ic,lk])=>({k,u,ic,lk:lk+(m*7)%40,t:P[k][0],b:P[k][1]}))}
function forumApp(view){if(!S||!G)return;const w=W().fo,F=FO(),q=F.q,ready=q&&(q.m<G.month||dayUsed()>=q.u+.99);
  if(view==='ask')return phWrap(w.t,`<p>${w.pickQ}</p><div class="btns col">${Object.entries(w.qs).map(([k,t])=>`<button data-foq="${k}">${t}</button>`).join('')}</div>`,'fo'),document.querySelectorAll('[data-foq]').forEach(b=>b.onclick=()=>{F.q={k:b.dataset.foq,m:G.month,u:dayUsed()};F.askM=G.month;sfx('mail');toast(w.asked);forumApp()});
  if(view==='help'){const H=w.helpQ[(G.month+F.good*2)%w.helpQ.length],ord=[0,1,2].sort(()=>Math.random()-.5);return phWrap(w.t,`<div class="fop"><b>🙋 ${USERS[G.month%USERS.length]}</b><p>${H[0]}</p></div><div class="btns col">${ord.map(k=>`<button data-foh="${k}">${H[1][k]}</button>`).join('')}</div>`,'fo'),document.querySelectorAll('[data-foh]').forEach(b=>b.onclick=()=>{F.helpM=G.month;const ok=+b.dataset.foh===H[2];if(ok){F.rep++;F.good++;sfx('good');toast(w.good);if(F.good===3){G.sp=(G.sp||0)+1;ach('mentor');setTimeout(()=>toast(w.sp),1800)}}else{sfx('miss');toast(w.bad)}forumApp()})}
  let mine='';if(q){const d=foData(),A=w.ans[q.k];mine=`<div class="fop mine"><b>🙂 ${S.name}</b><p>${w.qs[q.k]}</p>${ready?A.map(([u,t],k)=>`<div class="foc${k===2?' scam':''}"><b>${u}</b> ${typeof t==='function'?t(d):t}${k===2&&(q.k==='few'||q.k==='bad')&&!S.flags.fakeRev?` <button class="mini" id="fodm">${w.dm}</button>`:''}</div>`).join(''):`<p class="small">${w.wait}</p>`}</div>`}
  const posts=foPosts().map(p=>`<div class="fop"><b>${p.ic} ${p.u}</b><p><b>${p.t}</b></p><p class="small">${p.b}</p><small>👍 ${p.lk}</small></div>`).join('');
  phWrap(w.t,`<p class="small">${w.sub} · ${w.rep(F.rep)}</p><div class="btns"><button id="foa" ${F.askM===G.month?'disabled':''}>${w.ask}</button><button id="foh" ${F.helpM===G.month?'disabled':''}>${F.helpM===G.month?w.helped:w.help}</button></div>
   ${mine}<details class="fop pin"><summary><b>${w.pinT}</b></summary>${w.pin.map(s=>`<p class="small">${s}</p>`).join('')}</details>${posts}`,'fo');
  const a=$('foa');if(a)a.onclick=()=>forumApp('ask');const h=$('foh');if(h)h.onclick=()=>forumApp('help');
  const dm=$('fodm');if(dm)dm.onclick=()=>{const s=w.scam;closeSheet();say(null,[s.q],[{t:s.y,dis:G.cash-estBuy()<1.5e6,fn:()=>{G.cash-=1.5e6;G.rating=Math.min(100,G.rating+5);S.flags.fakeRev=1;F.scamM=G.month;S.shortcut=(S.shortcut||0)+1;sfx('cash');say(null,[s.done]);hud()}},{t:s.n,fn:()=>forumApp()}])}}
function forumMonthEnd(){}
// caught a month later
setInterval(()=>{try{if(!S||!G||UI||S.stage!=='day')return;const F=S.fo;if(F&&F.scamM&&G.month>F.scamM&&!F.caught&&!path&&!PEND&&!(typeof AP!=='undefined'&&AP)){F.caught=1;S.flags.fakeCaught=1;G.pen+=3;G.rating=Math.max(0,G.rating-8);sfx('lose');say(null,[W().fo.scam.caught]);hud()}}catch(e){}},1500);
// ---------- phone: 12 apps, back to home, home bar works everywhere ----------
['vi','en'].forEach(l=>{Object.assign(LX[l].apps,W21[l].app)});
let PHCTX=0;
{const _p=phone;phone=function(a){if(!S||!G)return _p(a);if(a==='seller')return sellerApp();if(a==='rank'||a==='mkt')return searchApp();if(a==='forum')return forumApp();
  if(['shop','mail','rep'].includes(a)){PHCTX=1;return _p(a)}
  if(a)return _p(a);PHCTX=0;try{ptLog('phone')}catch(e){}sfx('click');const R=lx(),L=LIVEON()?LOs():null,F=S.fo,fr=F&&F.q&&(F.q.m<G.month||dayUsed()>=F.q.u+.99)&&F.q.seen!==1?1:0;
  const A=[['call','📞','#3f9a5a'],['mail','✉️','#2f6fb5',mailUnread()],['shop','🛍','#f47230'],['seller','🏪','#e8663a',(L?L.ex.length:0)+(S.am&&!S.am.intro?1:0)],['rank','🔍','#c0392b'],['rep','📊','#257de0'],['bank','🏦','#00897b'],['forum','👥','#3a6fd8',fr],['news','📰','#8a6a3a'],['vid','🎬','#e8443a'],['gal','🖼','#3f8f8a'],['wx','🌦','#5aa0e8'],['game','🎮','#8a46c2'],['music','🎵','#ee7fac']];
  sheet(`<div class="ph">${phStat()}<div class="phgrid">${A.map(([k,i,c,n])=>`<button class="phapp" data-a="${k}"><span class="phic" style="background:${c}">${i}${n?`<em>${n}</em>`:''}</span><small>${R.apps[k]}</small></button>`).join('')}</div><div class="phhome"><i id="phx"></i></div></div>`,'phonesh');
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a==='forum'&&F&&F.q)F.q.seen=1;phone(b.dataset.a)});$('phx').onclick=()=>{sfx('click');closeSheet()};$('ui').firstChild.onclick=e=>{if(e.target===$('ui').firstChild)closeSheet()}}}
{const _cs=closeSheet;closeSheet=function(){PHCTX=0;return _cs.apply(this,arguments)}}
for(const [fn,id] of [['mailbox','mx0'],['shopView','pok'],['reportPanel','rx']]){const _f=window[fn];if(typeof _f!=='function')continue;window[fn]=function(){const ctx=PHCTX;const r=_f.apply(this,arguments);if(ctx){PHCTX=1;const b=$(id);if(b)b.onclick=()=>{sfx('click');phone()}}return r}}
document.addEventListener('click',e=>{const h=e.target&&e.target.closest&&e.target.closest('.phhome');if(!h||!S||h.querySelector('#phx'))return;e.stopPropagation();sfx('click');phone()},true);
// ---------- ops board: orders and the pickup deadline; hidden until day 1 is set up ----------
['vi','en'].forEach(l=>{V20T[l].ops.orders=W21[l].opsX.orders;V20T[l].ops.packCut=W21[l].opsX.packCut});
opsTasks=function(){if(!S||!G||S.stage!=='day'||!S.flags.khai1)return[];const est=Math.round(lastSold()*1.1+10),need=G.prods.some((p,i)=>p.live<=G.month&&!ISLP_KEYS.includes(p.key)&&p.stock+Math.max(0,(D.prods[i]||{}).delta||0)<Math.max(30,est/G.prods.length)),L=LIVEON()?LOs():null,pbox=tierOf()>=1&&MAPS.store?'packS':'box';
  const t=[['buy','sau',!need]];if(L&&(L.arr>0||L.ex.length))t.push(['orders','seller',L.ex.length===0]);t.push(['seo','desk',S.d.list>=1],['media','desk',(S.d.video||0)+(S.d.photo||0)>=1]);if(G.month>=2)t.push(['qc',pbox,!!S.d.qc]);
  if(L){const a4=Math.round(loProj().sold*lcumM(cutU()));t.push(['packCut',pbox,L.picked?!L.lw:packedAt(L,cutU())>=a4])}else t.push(['pack',pbox,packCap()>=est]);
  if((S.hearts.tung||0)>0)t.push(['ship','tung',!!S.d.ship]);t.push(['sleep','bed',false]);return t};
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-op="seller"]');if(b&&!UI){e.stopPropagation();sfx('tick');sellerApp('x')}},true);
setInterval(()=>{const q=$('quest'),o=$('ops');if(!o)return;if(q&&q.style.display!=='none'&&q.offsetHeight){const r=q.getBoundingClientRect();o.style.top=Math.round(r.bottom+6)+'px'}else o.style.top=''},400);
// laptop labels: quick optimise vs SEO game
TX.vi.lst=W21.vi.lapG.quick+' · 1 ô';TX.en.lst=W21.en.lapG.quick+' · 1 slot';V20T.vi.seoLap=W21.vi.lapG.seo+' · 1 ô';V20T.en.seoLap=W21.en.lapG.seo+' · 1 slot';T=TX[LANG];
// packing box shows the live queue
{const _m=menu;menu=function(who,text,opts){if(typeof text==='string'&&text.startsWith(T.packT)&&LIVEON()){const L=LOs(),w=W();text+=`<br><small>🧾 ${w.pipe.q}: <b>${fmtN(queueNow())}</b> · ${L.picked?w.pickDone(L.sw||0,L.lw||0):w.pickT}</small>`}return _m(who,text,opts)}}
// debt book: what the loan app really is; tax news: simplified
{const _b=debtBook;debtBook=function(){const r=_b.apply(this,arguments);try{const b=document.querySelector('#ui .phbody');if(b)b.insertAdjacentHTML('beforeend',`<p class="small">${W().vayNote}</p>`)}catch(e){}return r}}
{const _n=newsApp;newsApp=function(){const r=_n.apply(this,arguments);try{const b=document.querySelector('#ui .phbody');if(b)b.insertAdjacentHTML('beforeend',`<p class="small">${W().taxNote}</p>`)}catch(e){}return r}}
// achievements
ACH.push('ops','top3','mentor');['vi','en'].forEach(l=>Object.assign(ST[l].achT,W21[l].achT));
// continue a save made on the island: back on the island, not in the bedroom
{const _r=nextMonth;nextMonth=function(){S.onIsl=0;S.bikePier=0;return _r.apply(this,arguments)}}
let ISLB=0;setInterval(()=>{try{if(!ISLB&&S&&G&&S.onIsl===G.month&&CUR==='room'&&S.stage==='day'&&!UI){ISLB=1;setMap('island',16,20,1);hud()}else if(S&&CUR!=='room')ISLB=1}catch(e){}},700);

// bank app: money the platform still holds
{const _b=bankApp;bankApp=function(){const r=_b.apply(this,arguments);try{const l=document.querySelector('#ui .phbody .ln');if(l&&G.pending>0)l.insertAdjacentHTML('afterend',`<div class="ln"><span>${W().bankHeld}</span><b>${money(G.pending)}</b></div>`)}catch(e){}return r}}
// SEO game: no empty canvas before you start
{const _s=seoGame;seoGame=function(i,done){const r=_s(i,done);const c=document.querySelector('#mg #mgcv');if(c)c.style.display='none';return r}}
// year-end: say that the held money was paid out at closing
{const _e=ending;ending=function(){const r=_e.apply(this,arguments);try{if(S.relY){const n=document.querySelector('#startCard .note');if(n)n.insertAdjacentHTML('afterend',`<p class="small">${W().rep.rel}: +${money(S.relY)}</p>`)}}catch(e){}return r}}
// autopilot handles the inbox the simple way: generic chat replies, safe choices, no extra slots
setInterval(()=>{try{if(typeof AP==='undefined'||!AP||!LIVEON())return;const L=LOs(),safe={cod:0,express:1,review:1,ret:(S.d.qc||S.d.photo||S.flags.packVid)?2:0,fake:0,addr:0,gift:1,bulk:2,cancel:0,oos:1};for(const e of [...L.ex]){exResolve(e,e.k==='chat'?e.ord.indexOf(1):safe[e.k])}}catch(e){}},1200);
// day 1: point new sellers to the forum once Khải has explained the basics
setInterval(()=>{try{if(S&&G&&S.flags.khai1&&!S.flags.foHint&&S.stage==='day'&&!UI&&G.month===1&&!G.hist.length){S.flags.foHint=1;setTimeout(()=>toast(LANG==='vi'?'💡 Bí gì thì mở 📱 Hội Seller: có cẩm nang cho người mới và mọi người trả lời câu hỏi.':'💡 Stuck? Open 📱 Seller Forum: a starter guide, and people answer your questions.'),2500)}}catch(e){}},1500);

// wardrobe mirror: a standing mirror on the floor by the bookcase (was drawn over the window)
function mirrorPaint(x,tx,ty){const X=tx*TS+3,Y=ty*TS-8;R(x,'#00000030',X-1,Y+22,12,3);R(x,'#6b4428',X,Y,10,22);R(x,'#9fd3e8',X+1,Y+1,8,18);R(x,'#d8f1fb',X+2,Y+2,3,6);R(x,'#7fbcd6',X+1,Y+12,8,7);R(x,'#8a5a3a',X+4,Y-2,2,2);R(x,'#5e3a22',X-1,Y+21,3,3);R(x,'#5e3a22',X+8,Y+21,3,3)}
{const _br=buildRoom;buildRoom=function(){const m=_br.apply(this,arguments);try{m.solid[3][8]=true;m.paint.push(x=>mirrorPaint(x,8,3))}catch(e){}return m};try{MAPS.room=buildRoom();bake(MAPS.room)}catch(e){}}
mirrorDraw=function(){};
{const it=ITEMS.find(i=>i.id==='mirror');if(it){it.tiles=[[8,3]];it.r=24;it.cx=8*TS+8;it.cy=3*TS+8}}
MT.vi.ver='v2.1';MT.en.ver='v2.1';
