// ===== v2.1 "Real operations": live orders, competition, wallet, forum, account manager =====
const rnd=a=>a[Math.floor(Math.random()*a.length)],clamp21=(v,a,b)=>Math.max(a,Math.min(b,v)),pct21=v=>Math.round(v*100)+'%';
const LIVEON=()=>!!(S&&G&&G.mode==='story');
// ---------- live orders ----------
const LCURVE=[0,.08,.22,.42,.55,.72,1];
const lcum=u=>{u=clamp21(u,0,6);const i=Math.floor(u);return i>=6?1:LCURVE[i]+(LCURVE[i+1]-LCURVE[i])*(u-i)};
function LOs(){if(!S||!G)return null;if(!S.lo||S.lo.m!==G.month){S.lo={m:G.month,u:0,arr:0,lost:0,picked:0,ship:0,late1:0,late:0,ex:[],done:[],feed:[],chT:0,chA:0,can:0,bcan:0,boom:0,fx:{conv:0,rr:0,rt:0},off:0,offP:0,n:0,spawned:0,c0:G.cash,oosT:0,lostShown:0};PROJ=null}return S.lo}
let PROJ=null,PROJK='';
function loProj(){const k=G.month+'|'+JSON.stringify(D)+'|'+G.prods.map(p=>p.stock+':'+(p.seo||0)+':'+(p.photo||0)).join(',')+'|'+G.mods.length+'|'+G.rating;if(PROJ&&PROJK===k)return PROJ;
  try{const g=JSON.parse(JSON.stringify(G)),d=JSON.parse(JSON.stringify(D));g.dlog=[];g.hist=g.hist.slice(-3);const r=play(g,d);PROJ={sold:r.sold,lost:r.lost,net:r.netSales-r.fees-r.tax-r.retShip,rows:r.rows.map(x=>({key:x.key,sold:x.sold,lost:x.lost}))}}
  catch(e){PROJ={sold:Math.round(lastSold()*1.1+10),lost:0,net:0,rows:[]}}PROJK=k;return PROJ}
function capSplit(){const d=S.d,k=[d.pack,d.packBonus,d.runBonus];d.pack=0;d.packBonus=0;d.runBonus=0;let a=0;try{a=packCap()}finally{d.pack=k[0];d.packBonus=k[1];d.runBonus=k[2]}const all=packCap();return{auto:a,man:Math.max(0,all-a),all}}
const packedAt=(L,u)=>{const c=capSplit();return Math.min(L.arr,Math.round(c.auto*Math.min(1,u/6)+c.man))};
const queueNow=()=>{const L=LOs();return L?Math.max(0,L.arr-packedAt(L,L.u)):0};
function mkOrder(P,L){const w=W(),rows=P.rows.filter(r=>r.sold>0),tot=rows.reduce((a,r)=>a+r.sold,0)||1;let x=Math.random()*tot,key=(rows[0]||{key:P0().key}).key;for(const r of rows){x-=r.sold;if(x<=0){key=r.key;break}}
  const q=Math.random()<.72?1:Math.random()<.8?2:3,pr=Math.random(),pay=pr<.55?'cod':pr<.85?'vi':'card',sr=Math.random(),ship=sr<.7?'f':sr<.93?'s':'x';L.n++;
  return{id:'#'+(24000+G.month*317+L.n),u:rnd(USERS),c:rnd(CITIES[LANG]),q,key,pay,ship,st:'q',t:L.u}}
function loTick(final,wkEnd){if(!LIVEON()||S.stage!=='day'&&!final)return;if(!final&&(UI||$('mg')))return;const L=LOs(),u=wkEnd?WK()*6/WPM():final?6:moU(),du=final?6:dayUsed();if(!final&&u<=L.u+1e-6)return;
  const P=loProj(),u0=L.u;
  // v3.5b: orders arrive per product along its demand curve until that product's stock is used up; only then do lost orders start (stkFlow35 in v35stock.js)
  let F=null;try{if(typeof stkFlow35==='function')F=stkFlow35(P,L,u)}catch(e){console.error(e);F=null}
  if(!F){const tgt=Math.round(P.sold*lcumM(u)),lostT=Math.round(P.lost*lcumM(u));F={add:Math.max(0,tgt-(L.arr-(L.fs||0))),lostAdd:Math.max(0,lostT-L.lost),addK:null,lostK:null,back:null}}
  const add=F.add,lostAdd=F.lostAdd;L.u=Math.max(L.u,u);L.arr+=add;L.lost=Math.max(0,L.lost+lostAdd-(F.backN||0));const w=W();
  if(add>0&&!final){const Q=F.addK?{rows:Object.keys(F.addK).map(k=>({key:k,sold:F.addK[k]}))}:P,n=Math.min(add,3+Math.floor(Math.random()*2));for(let i=0;i<n;i++){const o=mkOrder(Q,L);L.feed.unshift(o);tick(w.tkO(o.id,o.u,o.c,o.q,pn(o.key),w.pay[o.pay]),'o')}if(add>n)tick(w.tkMore(add-n),'o');L.feed=L.feed.slice(0,24);sfx('coin');
    if(!S.flags.firstO){S.flags.firstO=1;if(!G.hist.length)setTimeout(()=>{toast(w.first);sfx('great')},500)}}
  if(F.lostK&&!final){const hid=L.hide||{},oo=L.oosK||(L.oosK={});for(const k of Object.keys(F.lostK)){if(hid[k])continue;tick(w.tkLost(F.lostK[k],pn(k)),'w');if(!oo[k]&&!L.ex.some(e=>e.k==='oos')){oo[k]=1;L.oosT=1;addEx(L,'oos',{key:k})}}}
  else if(lostAdd>0&&!final){const r=P.rows.find(r=>r.lost>0&&!(L.hide||{})[r.key]);if(r){tick(w.tkLost(lostAdd,pn(r.key)),'w');if(!L.oosT){L.oosT=1;addEx(L,'oos',{key:r.key})}}}
  if(F.back&&!final&&typeof stkBackTick35==='function')stkBackTick35(F.back,F.goneK);
  // order statuses in the feed follow the packing progress
  const pk=packedAt(L,L.u);let left=pk;for(const o of [...L.feed].reverse()){if(o.st==='can')continue;if(left>0&&o.st==='q'){o.st='pk';left--}}
  if(!L.picked&&du>=4){L.picked=1;const cu=Math.min(L.u,cutU()),a4=(final||wkEnd)&&u>cu?(F.addK&&typeof stkArrAt35==='function'?Math.min(L.arr,stkArrAt35(P,cu)):Math.round(P.sold*lcumM(cu))):L.arr,p4=Math.min(a4,packedAt(L,cu)),B=Math.max(0,a4-p4),sh0=L.ship||0;
    L.ship=Math.max(sh0,p4);L.sw=L.ship-sh0;L.lw=B+(L.lwX||0);L.lwX=0;L.late1=(L.late1||0)+Math.max(0,B-Math.max(0,(L.bPrev||0)-L.sw));L.bPrev=B;const p4w=L.sw;L.feed.forEach(o=>{if(o.st==='pk')o.st='sh'});
    if(!final&&!wkEnd&&L.arr>0){const who=(S.hearts.tung||0)>0?w.tungN:w.xeN;tick(w.pickCourier(who,p4w,L.lw),'p');toast(w.pickDone(p4w,L.lw));sfx('honk')}}
  if(!final)spawnEx(L,u0,u,add);expireEx(L,final&&!wkEnd)}
setInterval(()=>{try{if(S&&G&&S.stage==='day')loTick(false)}catch(e){}},600);
{const _u=use;use=function(n){const ok=_u(n);if(ok)setTimeout(()=>{try{loTick(false)}catch(e){}},30);return ok}}
// ---------- exceptions: things a real seller handles all day ----------
const EXW={chat:5,cod:2,express:1.5,review:1.2,ret:1,addr:.8,gift:.7,cancel:.8,bulk:.6,fake:.4};
function exPool(){const m=G.month,t=['chat','review','addr','gift'];if(m>=2)t.push('cod','express','ret','cancel');if(m>=3)t.push('bulk');if(m>=4)t.push('fake');return t}
function addEx(L,k,o){const e=Object.assign({id:++L.spawned,k,at:L.u,due:L.u+2/WPM(),u:rnd(USERS),c:rnd(CITIES[LANG])},o||{});
  const live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=G.month&&p.stock>0),pi=live.length?rnd(live)[1]:0;e.pi=e.pi??pi;
  if(k==='chat'){const bank=W().chatQ[catOf()];e.qi=Math.floor(Math.random()*bank.length);e.n=Math.max(1,Math.round((o&&o.add||10)*.12));e.ord=[0,1,2].sort(()=>Math.random()-.5);L.chT+=e.n}
  if(k==='cod'){e.amt=priceOf(e.pi).pr*(1+Math.floor(Math.random()*3));e.b=2+Math.floor(Math.random()*3)}
  if(k==='express')e.n=Math.min(6,1+Math.floor((o&&o.add||10)/40));
  if(k==='fake')e.n=5+Math.floor(Math.random()*6);
  if(k==='bulk')e.q=[30,40,50][Math.floor(Math.random()*3)];
  L.ex.push(e);tick(W().tkEx(W().ex[k].t),'w');return e}
function spawnEx(L,u0,u,add){if(L.ex.length>=5||L.spawned>=11)return;const lam=(u-u0)*(.45+Math.min(1.5,add*WPM()/80));let n=Math.floor(lam)+(Math.random()<lam%1?1:0);
  if(G.month===1&&!G.hist.length)n=Math.min(n,1);const pool=exPool();
  while(n-->0&&L.ex.length<5){let k;const tot=pool.reduce((a,x)=>a+EXW[x],0);let r=Math.random()*tot;for(const x of pool){r-=EXW[x];if(r<=0){k=x;break}}k=k||'chat';
    if(k==='bulk'){const p=G.prods.find((p,i)=>p.stock>=90&&!ISLP_KEYS.includes(p.key));if(!p)k='chat';else{addEx(L,k,{pi:G.prods.indexOf(p)});continue}}
    if(L.arr<3&&k!=='chat')k='chat';if(k==='ret'&&L.arr<5)k='chat';addEx(L,k,{add})}}
function exResolve(e,i){const L=LOs(),w=W(),R=w.ex[e.k].r||{},fx=L.fx,p=G.prods[e.pi]||P0();let msg='';
  const done=()=>{e.done=1;e.res=msg;L.ex=L.ex.filter(x=>x!==e);L.done.unshift(e);L.done=L.done.slice(0,6)};
  switch(e.k){
   case 'chat':{const g=e.ord[i];L.chA+=e.n;if(g===0){fx.conv+=.004;msg=w.chatR.best;sfx('good')}else if(g===1){fx.conv+=.0015;msg=w.chatR.ok;sfx('tick')}else{fx.rt-=.5;fx.rr+=.01;msg=w.chatR.bad;sfx('miss')}break}
   case 'cod':if(i===0){if(Math.random()<.6)msg=R.ok;else{L.bcan++;msg=R.can}}else if(i===1){if(Math.random()<.5)msg=R.pay;else{L.bcan++;msg=R.can}}else{if(Math.random()<.45){G.cash-=32000;L.boom++;msg=R.boom;sfx('miss')}else msg=R.safe}break;
   case 'express':if(i===0){const fee=15000*e.n;if(G.cash-estBuy()<fee)return toast(T.noCash);G.cash-=fee;fx.rt+=.5;fx.conv+=.002*e.n;msg=R.ok;sfx('tape')}else{L.bcan+=Math.ceil(e.n/2);fx.rt-=.3;msg=R.slow}break;
   case 'oos':if(i===0){msg=R.go;done();closeSheet();const isl=ISLP_KEYS.includes(e.key),it=ITEMS.find(x=>x.id===(isl?(CUR==='island'?'bien':'ferry'):'sau'));if(CUR==='island'&&!isl)ferryBack();if(it)setTimeout(()=>goTo(it),300);return}L.hide=L.hide||{};L.hide[e.key]=1;msg=R.hide;break;
   case 'review':if(i===0){if(G.cash-estBuy()<2e4)return toast(T.noCash);G.cash-=2e4;fx.rt+=1;msg=R.a}else if(i===1){fx.rt+=.5;msg=R.b}else{fx.rt-=.5;msg=R.c}break;
   case 'ret':{const a=priceOf(e.pi).pr;if(i===0){G.cash-=3e4;msg=R.a}else if(i===1){if(Math.random()<.6){G.cash-=Math.round(a*.3/1e3)*1e3;msg=R.b}else{G.cash-=3e4;fx.rt-=.5;msg=R.bx}}else{if(S.d.qc||S.d.photo||S.flags.packVid){msg=R.c;sfx('good')}else{G.cash-=3e4;fx.rt-=.5;msg=R.cx;sfx('miss')}}break}
   case 'fake':if(i===0){msg=R.a;sfx('good')}else{const k=Math.round(e.n*(Math.random()<.85?1:.6));G.cash-=k*32000;L.boom+=k;msg=k<e.n?R.bs:R.b;sfx('miss')}break;
   case 'addr':L.chA+=1;L.chT+=1;if(i===0){fx.rt+=.3;msg=R.a}else msg=R.b;break;
   case 'gift':if(i===0&&G.cash-estBuy()<5e3)return toast(T.noCash);L.chA+=1;L.chT+=1;if(i===0){G.cash-=5e3;fx.rt+=.5;fx.conv+=.001;msg=R.a}else msg=R.b;break;
   case 'bulk':{const pr=priceOf(e.pi).pr,stock=p.stock;if(i===2||stock<e.q){msg=R.c;break}const sell=f=>{const rev=Math.round(e.q*pr*f/1e3)*1e3;p.stock-=e.q;G.cash+=rev;L.off+=rev;L.offP+=rev-e.q*p.cost;return rev};
     if(i===0){msg=R.a(money(sell(.85)));sfx('cash')}else if(Math.random()<.5){msg=R.b(money(sell(.92)));sfx('cash')}else msg=R.bx;break}
   case 'cancel':if(i===0){L.bcan++;msg=R.a}else if(Math.random()<.4){fx.conv+=.001;msg=R.b}else{L.bcan++;fx.rt-=.3;msg=R.bx}break}
  done();hud();save();return msg}
function expireEx(L,final){const w=W();for(const e of [...L.ex]){if(!final&&L.u<e.due)continue;const R=w.ex[e.k].r||{},fx=L.fx;let msg='';
  switch(e.k){case 'chat':msg='';break;case 'cod':if(Math.random()<.45){G.cash-=32000;L.boom++}break;case 'express':L.can+=e.n;fx.rt-=.5;msg=R.late;break;
   case 'oos':L.can+=Math.min(8,Math.ceil(L.lost*.05));msg=R.late;break;case 'review':fx.rt-=.5;break;case 'ret':G.cash-=3e4;fx.rt-=.5;msg=R.late;break;
   case 'fake':if(Math.random()<.5){G.cash-=Math.ceil(e.n/2)*32000;L.boom+=Math.ceil(e.n/2)}msg=R.late;break;case 'cancel':G.cash-=3e4;msg=R.late;break}
  e.done=2;e.res=msg;L.ex=L.ex.filter(x=>x!==e);L.done.unshift(e);L.done=L.done.slice(0,6)}}
// ---------- seller performance ----------
function perfOf(L){const arr=Math.max(1,L.arr),crr=L.chT?Math.min(1,.5+.5*L.chA/L.chT):(S.perfL?Math.max(.85,S.perfL.crr):.9),lsr=Math.min(1,(.4*late1W()*L.late1+L.late)/arr),cr=Math.min(1,L.can/arr),badge=S.badge===G.month;
  const mult=clamp21(1+.1*(crr-.7)-.3*Math.max(0,lsr-.05)-.6*Math.max(0,cr-.02)+(badge?.03:0),.9,1.06);return{crr,lsr,cr,mult,badge}}
function opsM(pf,rk){let om=pf.mult*clamp21(1+.012*(expRank()-rk),.93,1.07);if(om<1)om=1-(1-om)*({easy:.4,hard:1.2}[S.diff]||1);return om}
// ---------- competition: marketplace search ----------
const RIV={beauty:[['vy','Vy Beauty House',0],['local','Mây Cosmetics',5],['local','Nhà Thỏ Beauty',3],['local','Tiệm Cô Ba',6],['xb','GlowMax Global'],['xb','K-Deal Overseas'],['brand','Lumié Official'],['brand','Hana Skin Mall'],['dist','Kho Mỹ Phẩm Sỉ Miền Nam',10],['deal','Deal Rẻ 9K',4],['local','Bông Gòn Store',8]],
 fashion:[['vy','Vy Closet',0],['local','Gu Basic Store',3],['local','Áo Nhà Mây',5],['local','Tiệm Đồ Bến Nghé',1],['xb','TrendHub Global'],['xb','StyleBox Overseas'],['brand','Nomad Official'],['brand','Saigon Denim Mall'],['dist','Xưởng May Bình Tân',2],['deal','Đồng Giá 49K',4],['local','Mộc Wear',8]],
 pet:[['vy','Vy Pet Corner',0],['local','Meow Mart',5],['local','Boss Shop',8],['local','Nhà Gâu Gâu',3],['xb','PetWorld Global'],['xb','Paw Deals Overseas'],['brand','Purrfect Official'],['brand','Happy Paws Mall'],['dist','Kho Thú Cưng Sỉ',10],['deal','Pet Rẻ Vô Địch',4],['local','Mèo Mập Store',6]],
 life:[['vy','Vy Home Deco',0],['local','Nhà Gọn Store',3],['local','Tiệm Đồ Xinh',5],['local','Góc Nhà Mây',6],['xb','HomeDeal Global'],['xb','GadgetGo Overseas'],['brand','Kova Home Official'],['brand','Lumo Living Mall'],['dist','Tổng Kho Gia Dụng',10],['deal','Đồng Giá 29K',4],['local','Bếp Nhà Mình',8]]};
const RTY={local:{pr:[.94,1.06],rt:[4.6,4.85],sold:[400,3500],kw:[.7,.88],ph:[.62,.82],ad:.2,ship:2},vy:{pr:[.95,1],rt:[4.7,4.8],sold:[700,1600],kw:[.78,.88],ph:[.72,.82],ad:.35,ship:1},
 xb:{pr:[.72,.82],rt:[4.5,4.75],sold:[3000,18000],kw:[.88,.96],ph:[.75,.9],ad:.6,ship:7},brand:{pr:[1.15,1.3],rt:[4.85,4.95],sold:[9000,45000],kw:[.92,.98],ph:[.92,1],ad:1,ship:2,mall:1},
 resell:{pr:[.93,.98],rt:[4.75,4.85],sold:[1500,4000],kw:[.85,.92],ph:[.85,.95],ad:.4,ship:2},grey:{pr:[.8,.86],rt:[4.3,4.5],sold:[1000,3000],kw:[.75,.85],ph:[.65,.8],ad:.3,ship:3},dist:{pr:[.86,.94],rt:[4.6,4.8],sold:[8000,30000],kw:[.72,.82],ph:[.48,.62],ad:.3,ship:3},deal:{pr:[.6,.7],rt:[4.2,4.45],sold:[3000,9000],kw:[.55,.7],ph:[.42,.58],ad:.4,ship:4},copy:{pr:[.88,.9],rt:[4.5,4.6],sold:[50,200],kw:[.8,.85],ph:[.85,.9],ad:.2,ship:3}};
function mktOf(m){if(m<2)return null;if(hsh('mkt'+G.seed,m)<.2)return null;const K=['xb','brand','copy','war','out','dist','viral'];return K[Math.floor(hsh('mk2'+G.seed,m)*K.length)]}
function rscore(a){const f={kw:Math.pow(a.kw,1.4),ph:.55+.45*a.ph,pr:clamp21(Math.pow(a.pr,-1.5),.5,1.8),rt:clamp21((a.rt-3.6)/1.3,.15,1),sales:.3+.7*Math.min(1,Math.log10(1+a.sold)/4.3),ship:1-.025*Math.max(0,a.ship-2),perf:a.perf||1};
  return{s:f.kw*f.ph*f.pr*f.rt*f.sales*f.ship*f.perf*(a.mall?1.12:1)*(a.trust?1.05:1)*(a.boost||1),f}}
function youAttr(i){const p=G.prods[i],{pr}=priceOf(i),ref=refPrice(G,p),L=LOs(),pf=L?perfOf(L):{mult:1};
  return{you:1,n:ST[LANG].catW[catOf()].shop(S.name),kw:.55+.4*Math.min(1,(p.seo||0)/1.2),ph:Math.min(1,.2+.25*Math.min(2,p.photo||0)+.3*Math.min(1,p.vid||0)),pr:pr/ref,price:pr,rt:starAvg(),sold:soldOf(p.key)+(L&&L.m===G.month?Math.round(L.arr/Math.max(1,G.prods.length)):0),ship:L&&L.arr&&L.late1*late1W()/L.arr>.2?3:2,perf:pf.mult,mall:G.mall,trust:S.badge===G.month,boost:S.watchM===G.month?1.08:1}}
function searchList(i){const p=G.prods[i],c=catOf(),m=G.month,ev=mktOf(m),ref=refPrice(G,p),out=[];
  const riv=RIV[c].concat(tierOf()===2?[['resell',(LANG==='vi'?'Đại lý ':'Reseller · ')+ST[LANG].catW[c].shop(S.name),3],['grey',LANG==='vi'?'Hàng Xách Tay Giá Tốt':'Hand-carried Bargains',5]]:[]);
  for(const [t,n,ci] of riv){const T0=RTY[t],h=k=>hsh(G.seed+n+k,Math.floor(m/2)),hm=k=>hsh(G.seed+n+k,m),lerp=(r,v)=>r[0]+(r[1]-r[0])*v;
    let a={t,n,city:ci!=null?CITIES[LANG][ci]:'',kw:lerp(T0.kw,h('k')),ph:lerp(T0.ph,h('p')),pr:lerp(T0.pr,hm('r')),rt:Math.round(lerp(T0.rt,h('t'))*10)/10,sold:Math.round(lerp(T0.sold,h('s'))*(1+.06*m)),ship:T0.ship+(t==='xb'?Math.floor(h('d')*3):0),ad:T0.ad*(.6+.8*hm('a')),mall:!!T0.mall,trust:t==='brand'||hm('u')<.25};
    if(t==='vy')a.sold=Math.round(a.sold*Math.max(.4,1-.12*(S.rival||0)));
    if(ev==='xb'&&t==='xb')a.pr*=.8;if(ev==='brand'&&t==='brand'){a.pr*=.8;a.ad=1.4}if(ev==='war'&&(t==='local'||t==='vy'))a.pr*=.9;if(ev==='dist'&&t==='dist')a.pr*=.85;
    a.price=Math.round(ref*a.pr/1e3)*1e3;out.push(a)}
  if(ev==='xb')out.push({t:'xb',n:'ShipFast Global',city:'',kw:.9,ph:.8,pr:.7,price:Math.round(ref*.7/1e3)*1e3,rt:4.5,sold:2500,ship:8,ad:.8,mall:false,trust:false});
  if(ev==='copy'&&S.repM!==m){const y=youAttr(i);out.push({t:'copy',n:'Shop'+(1000+Math.floor(hsh(G.seed,m)*8999)),city:CITIES[LANG][3],kw:y.kw,ph:Math.max(.6,y.ph),pr:y.pr*.9,price:Math.round(y.price*.9/1e3)*1e3,rt:4.5,sold:120,ship:3,ad:.2,mall:false,trust:false})}
  if(ev==='out'){const sc=out.map(a=>[a,rscore(a).s]).sort((x,y)=>y[1]-x[1]);if(sc[0])sc[0][0].oos=1}
  const you=youAttr(i);out.push(you);const org=out.filter(a=>!a.oos).map(a=>Object.assign(a,{sc:rscore(a)})).sort((x,y)=>y.sc.s-x.sc.s);
  const youBid=D.budget>0&&(D.prods[i]||{}).ads!==0?D.budget/(D.budget+4e6):0,bids=org.map(a=>[a,a.you?youBid*(.7+.6*hsh('b'+G.seed,m)):a.ad*hsh('b'+a.n,m)*.8]).sort((x,y)=>y[1]-x[1]);
  return{org,ads:bids.slice(0,2).map(b=>b[0]),rank:org.indexOf(you)+1,n:org.length,ev,you}}
const expRank=()=>Math.max(3,10-.6*(G.month-1));
function rankNow(){const live=G.prods.map((p,i)=>[p,i]).filter(([p])=>p.live<=G.month);if(!live.length)return 10;const rs=live.map(([p,i])=>searchList(i).rank);return Math.round(rs.reduce((a,b)=>a+b,0)/rs.length*10)/10}
// ---------- account manager ----------
const amCredit=()=>[1e6,2e6,5e6][tierOf()];
function amCheck(){if(!LIVEON()||S.am)return;if(tierOf()>=1||lastSold()>=250||(G.month>=6&&G.rating>=75)){S.am={since:G.month,credit:0};toast(W().am.unlock);sfx('ring')}}
function amMonth(){const a=S.am;if(!a||a.tgtM===G.month)return;a.tgtM=G.month;const pc=!!CAMP[moy(G.month-1)],nc=!!CAMP[cal()];a.tgt=Math.max(100,Math.round(lastSold()*(pc&&!nc?.8:nc&&!pc?1.25:1.1)/10)*10);a.call=0;a.slot=0;if(a.creditM!==G.month){a.useC=a.credit||0;a.credit=0;a.creditM=G.month}}
// ---------- finishing the day: metrics feed the month ----------
function loFinish(){S.offP=0;S.amV=0;if(!LIVEON())return;const L=LOs();loTick(true);const c=capSplit();L.late=Math.max(0,L.arr-c.all);
  const pf=perfOf(L),rk=rankNow(),slot=S.am&&S.am.slot===G.month&&D.join?1.08:1;
  G.rating=clamp21(Math.round(G.rating+L.fx.rt),0,100);const om=opsM(pf,rk);G.mods.push({until:G.month,org:om*(1+Math.min(.06,L.fx.conv))*slot,rr:1+Math.min(.08,L.fx.rr),v21:1});
  S.perfL={crr:pf.crr,lsr:pf.lsr,cr:pf.cr,rank:rk,mult:Math.round((om*slot-1)*100)};S.perfH=S.perfH||{};S.perfH[G.month]=S.perfL;
  if(pf.crr>=.85&&pf.lsr<=.05&&pf.cr<=.03&&starAvg()>=4.7){S.badge=G.month+1;S.badgeNew=1;ach('ops')}else S.badgeNew=0;if(rk<=3)ach('top3');
  S.offP=L.offP;if(S.am&&S.am.useC&&D.budget>0){S.amV=Math.min(S.am.useC,D.budget);G.cash+=S.amV;S.am.useC=0}}
function loReport(){const r=G.hist[G.hist.length-1],L=S.lo,w=W(),R=w.rep,sh=document.querySelector('#ui .sheet'),bt=sh&&sh.querySelector('.btns');if(!sh||!bt||!LIVEON()||!L)return;
  let am='';if(S.am&&S.am.tgtM===r.m){if(r.sold>=S.am.tgt){S.am.credit=amCredit();am=`<p class="news">${R.amHit} ${money(S.am.credit)}</p>`}else am=`<p class="small">${R.amMiss} (${r.sold}/${S.am.tgt})</p>`}
  const p=S.perfL||{},ln=(a,b,cl)=>`<div class="ln ${cl||''}"><span>${a}</span><b>${b}</b></div>`,on=L.arr?1-Math.min(1,(L.late1*late1W()+L.late)/L.arr):1;
  bt.insertAdjacentHTML('beforebegin',`<details class="rp21"><summary>⚙ ${R.ops} · ${R.perf} ${p.mult>=0?'+':''}${p.mult||0}%</summary>${ln(R.on,pct21(Math.max(0,on)),on<.9?'neg':'')}${ln(R.chat,pct21(p.crr||0),p.crr<.7?'neg':'')}${ln(R.can,pct21(p.cr||0),p.cr>.03?'neg':'')}${ln(R.rank,'#'+(p.rank||'-'))}</details>
   ${G.pending>0?ln(R.held,money(G.pending)):''}${S.offP?ln(R.off,'+'+money(S.offP)+` (${money(L.off)})`,'pos'):''}${S.amV?ln(R.am,'+'+money(S.amV),'pos'):''}${S.badgeNew?`<p class="news">${R.badge}</p>`:''}${am}`)}
{const _c=closeMonthR;closeMonthR=function(){try{loFinish()}catch(e){console.error(e)}_c.apply(this,arguments);try{loReport()}catch(e){console.error(e)}try{forumMonthEnd()}catch(e){}}}
// at the start of each day: account manager, market news, viral demand
function dayStart(){if(!LIVEON()||S.dsM===G.month)return;S.dsM=G.month;amCheck();amMonth();const ev=mktOf(G.month);if(ev){if(ev==='viral')G.mods.push({until:G.month,org:1.05});setTimeout(()=>tick('📈 '+W().mkt[ev][0],'w'),2500)}
}
setInterval(()=>{try{if(S&&G&&S.stage==='day'&&!UI)dayStart()}catch(e){}},900);
// ---------- ticker: orders arriving in real time ----------
const TICKQ=[];let tickT=0;
function tick(s,k){TICKQ.push([s,k]);if(TICKQ.length>14)TICKQ.splice(0,TICKQ.length-14)}
setInterval(()=>{const now=performance.now();if(!S||UI||S.stage!=='day'||!TICKQ.length||now<tickT)return;const [s,k]=TICKQ.shift();tickT=now+(k==='o'?1400:2200);let el=$('otk');if(!el){document.body.insertAdjacentHTML('beforeend','<div id="otk"></div>');el=$('otk')}
  const d=document.createElement('div');d.className='otk-i otk-'+k;d.textContent=LANG==='en'?deTone(s):s;el.prepend(d);while(el.children.length>3)el.lastChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),600)},5200)},300);
// order widget near the tools
setInterval(()=>{let el=$('ordw');const L=S&&G&&LIVEON()?LOs():null,show=L&&S.stage==='day'&&!UI&&CUR!=='island';if(!show){if(el)el.style.display='none';const t=$('otk');if(t)t.style.display=UI?'none':'';return}
  if(!el){document.body.insertAdjacentHTML('beforeend','<button id="ordw"></button>');el=$('ordw');el.onclick=()=>{if(!UI&&S)sellerApp()}}
  const q=queueNow(),x=L.ex.length,h=W().ordW(fmtN(q),x);if(el.dataset.h!==h){el.dataset.h=h;el.textContent=LANG==='en'?deTone(h):h;el.classList.toggle('hot',x>0)}el.style.display='block';const t=$('otk');if(t)t.style.display=''},500);
