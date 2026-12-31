// ---------- state ----------
const NPCS={
 khai:{map:'cafe',tx:8,ty:4,dir:0},vy:{map:'cafe',tx:2,ty:5,dir:2},sau:{map:'market',tx:6,ty:2,dir:0},tung:{map:'town',tx:17,ty:14,dir:0},
 minh:{map:'room',tx:6,ty:5,dir:0,when:()=>!!(S&&G&&((S.flags.minhHired&&!S.flags.minhLeft)||(G.month===4&&!S.flags.minhLeft)))},
 linh:{map:'cafe',tx:6,ty:3,dir:0,when:()=>!!(G&&G.month>=7&&G.month<=11&&!S.flags.linhCut)},
 hang:{map:'town',tx:12,ty:15,dir:2,when:()=>!!(G&&(G.month===4||(S.flags.hangFan&&G.month===10)))},
 ut:{map:'store',tx:4,ty:4,dir:0,when:()=>!!(G&&tierOf()>=1)}};
for(const k in NPCS){const n=NPCS[k];n.x=n.tx*TS+8;n.y=n.ty*TS+14}
const here=k=>{const n=NPCS[k];return!n.when||n.when()};
const npcAt=(tx,ty)=>Object.keys(NPCS).some(k=>NPCS[k].map===CUR&&NPCS[k].tx===tx&&NPCS[k].ty===ty&&here(k));
const walk=(tx,ty)=>{const m=MP();return tx>=0&&ty>=0&&tx<m.W&&ty<m.H&&!m.solid[ty][tx]&&!npcAt(tx,ty)&&!(PL.ride&&m.g[ty][tx]==='w')};
let S=null,G=null,D=null,UI=false,path=null,pending=null,mark=null,FX=null;
const PL={x:2*TS+8,y:4*TS+14,dir:0,t:0,walking:false};
function newState(g,name){return{g,name,slots:6,hearts:{khai:0,sau:0,vy:0,tung:0,minh:0,linh:0,hang:0,duy:2},rival:0,shortcut:0,flags:{},q:'meetKhai',d:dayReset(),stage:'day',debts:debtNew()}}
function dayReset(){return{list:0,video:0,live:0,pack:0,ship:0,packBonus:0,runBonus:0,rBonus:0}}
const P0=()=>G.prods[0],cal=()=>moy(G.month),yr=()=>Math.ceil(G.month/12),pn=k=>STx.pn[k]||k;
const adsLv=()=>{const b=Math.max(5e5,Math.round(G.opex*.25/5e5)*5e5);return[0,b,b*2,b*4]};
const beOf=(p,price)=>unit(G,p,price,0,false,{vx:!!(D&&D.vx)}).be;
function freshD(prev){const p=P0(),be=unit(G,p,refPrice(G,p),0,false,{}).be;
  return{prods:G.prods.map((q,i)=>({key:q.key,price:prev&&prev.prods[i]&&prev.prods[i].key===q.key?prev.prods[i].price:refPrice(G,q),delta:0,ch:'local',mo:null,ads:2,seo:false,photo:null,video:0})),
   budget:prev?prev.budget:0,roi:isFinite(be)?Math.min(20,Math.ceil(be*1.3*2)/2):5,join:false,disc:.15,vx:prev?!!prev.vx:false,ri:false,early:false,acts:{},focus:{}}}
function syncD(){G.prods.forEach((q,i)=>{if(!D.prods[i]||D.prods[i].key!==q.key)D.prods[i]={key:q.key,price:refPrice(G,q),delta:0,ch:'local',mo:null,ads:2,seo:false,photo:null,video:0}})}
function estBuy(){return G.prods.reduce((a,p,i)=>{const q=(D.prods[i]||{}).delta||0;return a+(q>0?q*unitCost(G,p,'local',q):0)},0)}
const stockNow=()=>G.prods.reduce((a,p,i)=>a+p.stock+Math.max(0,(D.prods[i]||{}).delta||0),0);
const minhOn=()=>!!(S.flags.minhHired&&!S.flags.minhLeft);
const packCap=()=>Math.round(([0,1500,5000][tierOf()]+40+(S.hearts.tung>=2?60:0)+120*S.d.pack+(S.d.ship?150:0)+(minhOn()?250:0)+S.d.packBonus+S.d.runBonus+(G.up&&G.up.table?80:0))*(1+.15*skl(G,'ops'))*(G.up&&G.up.printer?1.1:1));
function save(){try{localStorage.setItem('oss1-save',JSON.stringify({S,G,D}))}catch(e){}}
function loadSave(){try{const o=JSON.parse(localStorage.getItem('oss1-save'));return o&&o.G&&o.S&&!o.G.over?o:null}catch(e){return null}}

// ---------- interactables ----------
const ITEMS=[
 {id:'desk',map:'room',tiles:[[4,2],[5,2]],r:24,fn:laptop},{id:'bed',map:'room',tiles:[[1,2],[2,2],[1,3],[2,3]],r:26,fn:bed},{id:'box',map:'room',tiles:[[7,5],[8,5]],r:24,fn:packBox},
 {id:'sau',npc:'sau',r:34,fn:talkSau},{id:'khai',npc:'khai',r:26,fn:talkKhai},{id:'vy',npc:'vy',r:26,fn:talkVy},{id:'tung',npc:'tung',r:26,fn:talkTung},
 {id:'minh',npc:'minh',r:26,fn:talkMinh},{id:'linh',npc:'linh',r:26,fn:talkLinh},{id:'hang',npc:'hang',r:26,fn:talkHang},
 {id:'ut',npc:'ut',r:26,fn:talkUt},{id:'arcade',map:'cafe',tiles:[[9,2]],r:24,fn:arcadeMenu},{id:'packS',map:'store',tiles:[[6,3],[7,3],[8,3],[9,3]],r:24,fn:packBox},{id:'stockS',map:'store',tiles:[[1,1],[2,1],[3,1]],r:26,fn:stockBoard},{id:'mail',map:'town',tiles:[[2,8]],r:20,fn:mailbox,get lab(){return '✉ '+mx().box}},
 {id:'rent',map:'town',tiles:[[25,18],[26,18],[27,18]],r:26,when:()=>tierOf()===0,fn:rentLot,get lab(){return lx().rentLab}},{id:'food',map:'town',tiles:[[26,12],[27,12]],r:26,fn:foodCart,get lab(){return '🥖 '+(LANG==='vi'?'Xe bánh mì':'Bánh mì cart')}}];
for(const it of ITEMS){if(it.npc){const n=NPCS[it.npc];it.map=n.map;it.cx=n.x;it.cy=n.y-12}else{it.cx=it.tiles.reduce((a,t)=>a+t[0]*TS+8,0)/it.tiles.length;it.cy=it.tiles.reduce((a,t)=>a+t[1]*TS+8,0)/it.tiles.length}}
const allItems=()=>ITEMS;
const liveItems=()=>ITEMS.filter(it=>it.map===CUR&&(!it.npc||here(it.npc))&&(!it.when||it.when()));
const QTARGET={store:'ut',mall:'desk',meetKhai:'khai',buy:'sau',list:'desk',pack:'box',sleep:'bed',vy66:'vy',ship77:'tung',hang:'hang',fake:'desk',minh:'minh',minhMeet:'minh',linh:'linh',vy1111:'vy',merge:'vy'};
function near(){let best=null,bd=1e9;for(const it of liveItems()){const d=Math.hypot(it.cx-PL.x,it.cy-(PL.y-8));if(d<=it.r&&d<bd){bd=d;best=it}}
  if(!best&&CUR==='town')for(const w of [...WALKERS.filter(w=>w.init),...(CAT.init?[Object.assign(CAT,{k:'cat'})]:[])]){const d=Math.hypot(w.x-PL.x,w.y-PL.y);if(d<=22&&d<bd){bd=d;best=lifeItem(w)}}
  if(!best&&!PL.ride){const b=bikeItem();if(b)best=b}
  if(!best)for(const dr of MP().doors){const cx=dr.x*TS+8,cy=dr.y*TS+(CUR==='town'?14:10),d=Math.hypot(cx-PL.x,cy-PL.y);if(d<=26&&d<bd){bd=d;best={id:'door',lab:T.doorL[dr.to]||dr.to,cx,cy:cy-8,r:26,fn:()=>enterDoor(dr)}}}if(!best&&PL.ride)best=bikeItem();return best}

// ---------- ui helpers ----------
function sheet(h,cls){const fresh=!UI||!$('ui').firstChild;UI=true;path=null;PEND=null;$('ui').innerHTML=`<div class="sheet ${cls||'panel'}${fresh?' pop':''}">${h}</div>`;$('act').style.display='none';const sh=$('ui').firstChild;if(sh)sh.scrollTop=0}
function closeSheet(){UI=false;$('ui').innerHTML='';hud();save()}
function portrait(c,who,ex){if(!c||!PORT[who])return;const x=c.getContext('2d'),im=(PORTX[who]&&PORTX[who][ex||'n'])||PORT[who];x.imageSmoothingEnabled=false;x.clearRect(0,0,64,64);x.drawImage(im,0,0)}
function hearts(who){const h=S.hearts[who];return h!=null?`<small class="hearts">${'♥'.repeat(h)}${'♡'.repeat(Math.max(0,5-h))}</small>`:''}
function whoLine(who){if(!who)return'';return`<div class="who"><canvas id="pt" width="64" height="64"></canvas><b>${catText(T.names[who])}</b>${hearts(who)}</div>`}
function say(who,lines,choices,done){let i=0;if(choices&&choices.length&&choices.every(c=>c.dis))choices=[...choices,{t:T.close,fn:()=>{}}];const show=()=>{const last=i===lines.length-1;
  const ln=catText(lines[i]),body=`<div class="dtext">${/<ul>/.test(ln)?`<div class="p">${ln}</div>`:`<p>${ln}</p>`}<div class="btns">${last&&choices?choices.map((c,k)=>`<button class="ch" data-k="${k}" ${c.dis?'disabled':''}>${catText(c.t)}</button>`).join(''):`<button class="go" id="nx">${last?T.ok:T.next} ▸</button>`}</div></div>`;
  sheet(who?`${body}<div class="dport"><canvas id="pt" width="64" height="64"></canvas><div class="nameplate">${catText(T.names[who])}</div>${hearts(who)}</div>`:body,'dlg'+(who?' hasP':''));
  if(who)portrait($('pt'),who,exprOf(lines[i]));autoHook(ln,!!(last&&choices));
  if(last&&choices)document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{sfx('click');closeSheet();choices[+b.dataset.k].fn()});
  else $('nx').onclick=()=>{sfx('click');if(last){closeSheet();done&&done()}else{i++;show()}}};show()}
function menu(who,text,opts){say(who,[text],[...opts,{t:T.close,fn:()=>{}}])}
let toastT=0;function toast(s){const e=$('toast');e.textContent=s;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',3200)}
function use(n){if(S.slots<n){toast(T.noTime);return false}S.slots-=n;hud();return true}
function heart(k,n=1){const b=S.hearts[k]||0;S.hearts[k]=Math.max(0,Math.min(5,b+n));if(n>0){sfx('chime');if(NPCS[k])emote('heart',NPCS[k],2)}
  if(k==='tung'&&b<2&&S.hearts[k]>=2)setTimeout(()=>toast(STx.tungPerk),400);if(k==='sau'&&b<2&&S.hearts[k]>=2)setTimeout(()=>toast(STx.sauPerk),400)}
const incomingN=()=>G.prods.reduce((a,p)=>a+(p.incoming||[]).reduce((b,o)=>b+o.q,0),0);
function hud(){if(!S||!G)return;if(G.month>1&&typeof hideHint==='function')hideHint();const used=Math.round(dayUsed()),tod=T.tod[Math.min(6,used)],wx=isRainy()?'🌧️':[5,6,7].includes(cal())?'☀️':[11,12,1].includes(cal())?'🍂':'🌤️',inc=incomingN();
  $('hud').innerHTML=`<div class="clock"><div class="cdate">${T.month(cal(),yr())}</div><div class="ctime"><span>${wx}</span> ${tod}</div><div class="cgold">${money(G.cash-estBuy())}</div></div><div class="stats">${mailUnread()?`<span class="mailn">✉ ${mailUnread()}</span>`:''}<span>📦 ${stockNow()}${inc?` <small>(${T.incoming(inc)})</small>`:''}</span><span>⭐ ${G.rating}</span><span class="tier">${['🏠','🏬','🏢'][tierOf()]} ${T.tierS[tierOf()]}${G.mall?' · Mall':''}</span></div>`;
  $('energy').innerHTML=`<b>⏳</b><div class="ebar">${Array.from({length:S.maxS||6},(_,i)=>`<i class="${(S.maxS||6)-1-i>=S.slots?'u':''} e${Math.min(2,Math.floor((S.slots-1)/2))}"></i>`).join('')}</div>`;$('energy').style.display='block';cashTick(G.cash-estBuy());
  const q=S.slots===0&&S.q!=='sleep'?T.q.sleep:T.q[S.q]||STx.q[S.q]||T.q2[S.q]||'';$('qt').textContent=q||'';$('quest').style.display=q?'flex':'none'}

// ---------- day actions → engine decisions ----------
function laptop(){const o=[{t:rx().lap+(S.flags.rushSeen?'':` <b class="newtag">${rx().lapNew}</b>`)+(S.d.rush?' ✓':''),dis:!!S.d.rush,fn:()=>{if(S.d.rush)return toast(rx().used);if(!rushList().length)return toast(T.needStock);if(!use(1))return;S.flags.rushSeen=1;rushGame(()=>hud())}},{t:STx.repBtn,fn:()=>reportPanel()},{t:STx.shopBtn,fn:shopView},{t:STx.skBtn+(G.sp>0?` <b class="pos">(${G.sp})</b>`:''),fn:skillsPanel},{t:STx.newBtn,fn:newProdMenu},{t:mx().up,fn:upgradePanel},...(tierOf()===2?[{t:G.mall?STx.mallOn:STx.mallBtn,fn:mallApply}]:[]),
   {t:T.lst+(S.d.list?' ✓':''),dis:S.d.list>=1,fn:()=>{if(use(1)){if(!D.focus.list)D.focus.list=1;else D.prods.forEach(p=>p.seo=true);S.d.list++;sfx('coin');toast(T.listed);if(S.q==='list')S.q='pack';hud()}}},
   {t:T.vid+(S.d.video?` ✓${S.d.video>1?'×'+S.d.video:''}`:''),dis:S.d.video>=3,fn:()=>{if(stockNow()<=0)return toast(T.needStock);if(use(1)){if(!D.focus.media)D.focus.media=1;else D.prods[0].video=Math.min(2,(D.prods[0].video||0)+1);S.d.video++;if(S.d.video>=3)ach('video3');sfx('coin');toast(T.filmed)}}},
   {t:T.live+(S.d.live?' ✓':''),dis:S.d.live>=1,fn:()=>{if(stockNow()<=0)return toast(T.needStock);if(use(2)){D.acts.live=1;S.d.live++;if(S.q==='b99')S.q='free';sfx('win');toast(T.lived)}}}];
  o.unshift({t:T.onl,fn:onlinePick});
  if(S.flags.fakeHit&&!S.flags.fakeDone)o.unshift({t:'⚠ '+STx.fakeLap,fn:fakeReviews});
  v18Lap(o);menu(null,T.laptop,o)}
function onlinePick(){const L=G.prods.map((p,i)=>[p,i]).filter(([p])=>!ISLP_KEYS.includes(p.key));if(L.length===1)return onlineSup(L[0][1]);menu(null,T.onlWho,L.map(([p,i])=>({t:pn(p.key),fn:()=>onlineSup(i)})))}
function onlineSup(i){const p=G.prods[i];menu(null,T.onlT+' · '+pn(p.key),['factory','china'].map(ch=>{const mq=moqOf(p,ch),uc=unitCost(G,p,ch,500);return{t:`${T.onlSup[ch]}<br><small>${T.onlSub[ch](money(uc),mq)}</small>`,fn:()=>onlineQty(i,ch)}}))}
function onlineQty(i,ch){const p=G.prods[i],mq=moqOf(p,ch),qs=[...new Set([mq,100,200,500].filter(q=>q>=mq))].slice(0,4);
  say(null,[`${T.onlSup[ch]} · ${pn(p.key)}<br><small>${T.onlNote}</small>`],[...qs.map(q=>{const c=q*unitCost(G,p,ch,q);return{t:T.onlQ(q,money(c))+` · ${money(Math.round(c/q))}/${LANG==='vi'?'hộp':'unit'}`,dis:G.cash-estBuy()<c||S.slots<1,fn:()=>{if(G.cash-estBuy()<c)return toast(T.noCash);if(!use(1))return;G.cash-=c;S.d.onl=1;const good=Math.round(q*(1-SUP[ch].defect));p.incoming.push({q:good,uc:Math.round(c/good),at:G.month+SUP[ch].lead});sfx('cash');toast(T.onlDone(q,pn(p.key)));if(S.q==='buy')S.q='list';hud();save()}}}),{t:T.close,fn:()=>{}}])}
function fakeReviews(){say(null,[STx.fakeMenu],[
  {t:STx.fakeCh[0],dis:S.slots<2,fn:()=>{if(!use(2))return;S.flags.fakeDone=1;G.rating=Math.min(100,G.rating+6);sfx('chime');after(STx.fakeA)}},
  {t:STx.fakeCh[1],dis:G.cash-estBuy()<2e6,fn:()=>{S.flags.fakeDone=1;S.flags.fakeRev=1;S.shortcut+=2;G.cash-=2e6;G.rating=Math.min(100,G.rating+8);after(STx.fakeB)}},
  {t:STx.fakeCh[2],fn:()=>{S.flags.fakeDone=1;G.rating=Math.max(0,G.rating-1);after(STx.fakeC)}}]);
  function after(t){if(S.q==='fake')S.q=G.month===5&&!S.d.live?'b99':'free';say(null,[t]);hud()}}
function packBox(){const est=Math.round(lastSold()*1.1+10),cap=packCap(),enough=cap>=est;menu(null,T.packT+`<br><small>${STx.packInfo(fmtN(est),fmtN(cap))}</small><br><small>${enough?STx.packEnough:STx.packShort(fmtN(est-cap))}</small>`,[{t:T.packA,fn:()=>{if(use(1)){S.d.pack++;if(packCap()>=est&&!S.d.packQ){S.d.packQ=1;G.rating=Math.min(100,G.rating+1);toast(STx.packQ)}else toast(T.packed);sfx('tape');if(S.q==='pack')S.q='sleep';hud()}}},
  {t:STx.mgStack,fn:()=>{if(!use(1))return;stackGame(sc=>{if(sc>=1)ach('stack');S.d.pack++;const n=Math.round(sc*130);S.d.packBonus+=n;if(sc>=.7)S.d.rBonus+=1;if(S.q==='pack')S.q='sleep';toast(STx.packRes(120+n));hud();save()})}},
  {t:STx.mgPack,fn:()=>{if(!use(1))return;rhythmGame(sc=>{S.d.pack++;const n=Math.round(sc*120);S.d.packBonus+=n;if(sc>=.7)S.d.rBonus+=1;if(S.q==='pack')S.q='sleep';toast(STx.packRes(120+n));hud();save()})}}])}
function bed(){say(null,[T.bedT],[{t:T.sleepY,fn:closeMonthR},...(napOK()?[{t:lx().nap,fn:nap}]:[]),{t:T.sleepN,fn:()=>{}}])}
function talkKhai(){if(!S.flags.khai1){S.flags.khai1=1;heart('khai');say('khai',T.khai1(S.name),null,()=>{if(S.q==='meetKhai')S.q='buy';hud()});return}
  if(G.month>=10&&S.flags.debt&&!S.flags.truth&&!S.y2){S.flags.truth=1;if(S.rival<5)S.rival++;if(S.q==='truth')S.q='free';say('khai',STx.truth,null,()=>hud());return}
  if(S.hearts.khai>=3&&!S.flags.vx){S.flags.vx=1;D.vx=true;say('khai',STx.vxUnlock);return}
  const nt=tierOf()+1;if(nt<=2&&tierOK(nt)&&!S.flags['tierOff'+nt]){S.flags['tierOff'+nt]=1;say('khai',STx.tierPitch[nt],null,()=>tierSheet(nt));return}
  menu('khai',T.khaiMenu,[...(nt<=2&&G.month>=5?[{t:STx.growBtn,fn:()=>tierSheet(nt)}]:[]),{t:lx().coffee(money(25000)),dis:!!boostOf().coffee||boostOf().n>=BOOST_MAX||G.cash-estBuy()<25000,fn:()=>{G.cash-=25000;sfx('cash');if(boost('coffee'))say('khai',lx().coffeeL)}},{t:T.sit,fn:()=>{if(use(1)){heart('khai');say('khai',[T.sat,T.tips[(S.hearts.khai+G.month)%T.tips.length]])}}},{t:T.tip,fn:()=>say('khai',[T.tips[Math.floor(Math.random()*T.tips.length)]])}])}
function sauOffer(){const L=CATP[catOf()],has=k=>G.prods.some(p=>p.key===k);const k=tierOf()>=1&&!has(L[3])?L[3]:G.month>=7&&!has(L[2])?L[2]:G.month>=4&&!has(L[1])?L[1]:null;return k}
function sauOfferOld(){const k=tierOf()>=1&&!G.prods.some(p=>p.key==='serum')?'serum':G.month>=7&&!G.prods.some(p=>p.key==='liptint')?'liptint':G.month>=4&&!G.prods.some(p=>p.key==='micellar')?'micellar':null;return k&&G.prods.length<G.slots?k:null}
function talkSau(){if(!S.flags.sau1){S.flags.sau1=1;heart('sau');say('sau',T.sau1(),null,talkSau);return}
  if(G.month===6&&!S.flags.copyAsked){S.flags.copyAsked=1;say('sau',STx.copyOffer,[{t:STx.copyCh[0],fn:()=>{S.flags.copyTake=G.month;say('sau',[STx.copyA],null,talkSau)}},{t:STx.copyCh[1],fn:()=>{heart('sau');say('sau',[STx.copyB],null,talkSau)}}]);return}
  const nk=sauOffer(),opts=[];
  if(G.prods.filter(p=>!ISLP_KEYS.includes(p.key)).length>1)G.prods.forEach((p,i)=>!ISLP_KEYS.includes(p.key)&&opts.push({t:`${pn(p.key)} · ${T.stock} ${p.stock+Math.max(0,D.prods[i].delta)}`,fn:()=>sauBuy(i)}));else return sauBuy(0,nk);
  if(nk)opts.push({t:STx.newP(pn(nk),money(newProdFee(G))),fn:()=>pitchNew(nk)});
  opts.push({t:T.haggle,dis:S.flags['hag'+G.month],fn:()=>{S.flags['hag'+G.month]=1;heart('sau');say('sau',[T.haggled[S.hearts.sau%2]])}});
  menu('sau',STx.whichP,opts)}
function pitchNew(nk){say('sau',sauPitch(nk),[{t:STx.newP(pn(nk),money(newProdFee(G))),fn:()=>addNew(nk)},{t:T.close,fn:()=>{}}])}
function addNew(k){const f=newProdFee(G);if(G.cash-estBuy()<f)return toast(T.noCash);if(addProduct(G,k)){syncD();sfx('cash');say('sau',[STx.newPDone(pn(k))]);hud()}else toast(STx.full)}
function sauBuy(i,nk){const p=G.prods[i],cur=Math.max(0,D.prods[i].delta),opts=[50,100,200].map(q=>{const tot=cur+q,uc=unitCost(G,p,'local',tot),add=tot*uc-(cur>0?cur*unitCost(G,p,'local',cur):0);
    return{t:T.buy(q,money(add))+` · ${money(uc)}/${LANG==='vi'?'hộp':'unit'}`,fn:()=>{if(G.cash-estBuy()<add)return toast(T.noCash);if(use(1)){D.prods[i].delta=tot;D.prods[i].ch='local';sfx('cash');toast(T.bought(q,pn(p.key)));if(S.q==='buy')S.q='list';hud()}}}});
  if(nk)opts.push({t:STx.newP(pn(nk),money(newProdFee(G))),fn:()=>pitchNew(nk)});
  if(G.prods.length===1)opts.push({t:T.haggle,dis:S.flags['hag'+G.month],fn:()=>{S.flags['hag'+G.month]=1;heart('sau');say('sau',[T.haggled[S.hearts.sau%2]])}});
  menu('sau',T.sauMenu+(G.prods.length>1?` (${pn(p.key)})`:''),opts)}
function talkTung(){if(!S.flags.tung1){S.flags.tung1=1;heart('tung');say('tung',T.tung1(),null,()=>{if(S.q==='ship77')S.q='free';hud();talkTung()});return}
  menu('tung',T.tungMenu,[{t:T.ship,dis:S.d.ship,fn:()=>{if(use(1)){S.d.ship=1;sfx('tape');toast(T.shipped)}}},
   {t:STx.mgRun,dis:S.d.runBonus>0,fn:()=>{if(!use(1))return;runGame((sc,dl,cr)=>{const n=Math.max(20,Math.round(sc*160));S.d.runBonus=n;if(sc>=.6)S.d.rBonus+=1;toast(STx.runRes(dl,cr,n));hud();save()})}},
   {t:T.chatT,dis:S.flags['tc'+G.month],fn:()=>{S.flags['tc'+G.month]=1;heart('tung');say('tung',[T.chatTd[S.hearts.tung%2]])}}])}
function talkMinh(){NPCS.minh.dir=face(NPCS.minh);
  if(!S.flags.minh1){S.flags.minh1=1;heart('minh');say('minh',STx.minh1(S.name),[{t:STx.minhCh[0],fn:hireMinh},{t:STx.minhCh[1],fn:()=>{say('minh',[STx.minhNo])}}]);if(S.q==='minhMeet')S.q='free';return}
  if(S.q==='minh'&&minhOn()){say('minh',STx.minhPoach,[
    {t:STx.minhPoachCh[0],fn:()=>{G.opexAdd+=1e6;S.minhPay+=1e6;heart('minh');S.q='free';say('minh',[STx.minhStay]);hud()}},
    {t:STx.minhPoachCh[1],fn:()=>{S.flags.minhLeft=1;G.opexAdd=Math.max(0,G.opexAdd-S.minhPay);S.q='free';say(null,[STx.minhGo]);hud()}},
    {t:STx.minhPoachCh[2],dis:S.hearts.minh<2||S.slots<1,fn:()=>{if(!use(1))return;heart('minh');S.q='free';say('minh',[STx.minhStay]);hud()}}]);return}
  const o=[];if(!minhOn()&&!S.flags.minhLeft)o.push({t:STx.minhHire,fn:hireMinh});
  o.push({t:STx.minhChat,dis:S.flags['mc'+G.month],fn:()=>{if(!use(1))return;S.flags['mc'+G.month]=1;heart('minh');say('minh',[STx.minhChatD[S.hearts.minh%2]])}});
  menu('minh',STx.minhMenu,o)}
function hireMinh(){S.flags.minhHired=1;S.minhPay=1.5e6;G.opexAdd+=1.5e6;sfx('win');say('minh',[STx.minhYes]);if(S.q==='minhMeet')S.q='free';hud()}
function talkHang(){NPCS.hang.dir=face(NPCS.hang);
  if(G.month===10&&S.flags.hangFan&&!S.flags.hangBack){S.flags.hangBack=1;heart('hang');G.mods.push({until:G.month+1,org:1.15});say('hang',STx.hangBack);return}
  if(!S.flags.hang1&&G.month===4){say('hang',STx.hang1,[
   {t:STx.hangCh[0],dis:S.slots<1,fn:()=>{if(!use(1))return;S.flags.hang1=1;S.flags.hangFan=1;G.cash-=300000+P0().cost;if(P0().stock>0)P0().stock--;G.rating=Math.min(100,G.rating+2);heart('hang',2);heart('tung');doneH(STx.hangA,'hang')}},
   {t:STx.hangCh[1],fn:()=>{S.flags.hang1=1;S.flags.blameTung=1;heart('tung',-2);G.rating=Math.max(0,G.rating-1);doneH(STx.hangB,null)}},
   {t:STx.hangCh[2],dis:S.slots<1,fn:()=>{if(!use(1))return;S.flags.hang1=1;heart('tung');heart('hang');G.rating=Math.min(100,G.rating+1);doneH(STx.hangC,'hang')}}]);return}
  say('hang',[STx.hangIdle]);
  function doneH(t,w){S.q=S.flags.minh1?'free':'minhMeet';say(w,[t]);hud()}}
function talkLinh(){NPCS.linh.dir=face(NPCS.linh);
  if(G.month===7&&!S.flags.linh1){S.flags.linh1=1;say('linh',STx.linh1,[{t:STx.linhCh[0],dis:G.cash-estBuy()<5e6,fn:()=>{S.flags.linh=G.month;G.cash-=5e6;G.mods.push({until:G.month,org:1.6});heart('linh');next(STx.linhA)}},{t:STx.linhCh[1],fn:()=>next(STx.linhB)}]);return}
  say('linh',[STx.linhIdle]);
  function next(t){if(S.q==='linh')S.q='vy1111';say('linh',[t]);hud()}}
function talkVy(){NPCS.vy.dir=face(NPCS.vy);const m=G.month;
  if(m===1&&!S.flags.vy1){S.flags.vy1=1;say('vy',T.vy1(),[{t:T.vy1Ch[0],fn:()=>{S.rival++;say('vy',[T.vy1A])}},{t:T.vy1Ch[1],fn:()=>{S.rival--;say('vy',[T.vy1B])}}]);return}
  if(m===2&&!S.flags.vy66){say('vy',T.vy66(),[{t:T.vy66Ch[0],fn:()=>{S.flags.vy66=1;D.join=true;D.disc=.15;S.rival--;S.q='free';say('vy',[T.vy66A]);hud()}},
    {t:T.vy66Ch[1],fn:()=>{S.flags.vy66=1;D.join=false;D.focus.media=1;S.q='free';say('vy',[T.vy66B]);hud()}},{t:T.vy66Ch[2],dis:S.slots<1,fn:()=>{if(!use(1))return;S.flags.vy66=1;S.rival+=2;heart('vy');S.q='free';say('vy',T.vy66C);hud()}}]);return}
  if(m===3&&!S.flags.vy77){S.flags.vy77=1;if(S.rival>=1){heart('vy');say('vy',T.vy77a)}else say('vy',T.vy77b);return}
  if(m===5&&S.flags.fakeHit&&!S.flags.vyFake){say('vy',[STx.vyFakeQ],[{t:STx.vyFakeAsk,fn:()=>{S.flags.vyFake=1;if(S.rival>=1){S.flags.clue=1;heart('vy');say('vy',STx.vyFakeA)}else{S.rival--;say('vy',STx.vyFakeB)}}},{t:T.close,fn:()=>{}}]);return}
  if(m===7&&!S.flags.vy1111){S.flags.vy1111=1;say('vy',STx.vy1111,[{t:STx.vy1111Ch[0],fn:()=>{S.flags.duel=1;S.q='free';say('vy',[STx.vy1111A]);hud()}},{t:STx.vy1111Ch[1],fn:()=>{S.q='free';say('vy',[STx.vy1111B]);hud()}}]);return}
  if(m===11&&S.q==='merge'&&!S.flags.mergeAsked){S.flags.mergeAsked=1;say('vy',STx.merge,[{t:STx.mergeCh[0],fn:()=>{S.flags.merge=1;G.coop=true;heart('vy',2);S.q='free';sfx('great');say('vy',[STx.mergeA]);hud()}},{t:STx.mergeCh[1],fn:()=>{heart('vy');S.q='free';say('vy',[STx.mergeB]);hud()}}]);return}
  say('vy',[T.vyIdle])}
function face(n){const dx=PL.x-n.x,dy=PL.y-n.y;return Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):(dy>0?0:1)}

// ---------- morning card ----------
function showMorning(){S.stage='morning';syncD();save();if(S.mailM!==G.month){S.mailM=G.month;mailCheck()}const c=CAMP[cal()],ev=G.ev[G.month],join=!!(c&&D.join),L=adsLv(),last=G.hist[G.hist.length-1];
  const rows=G.prods.map((p,i)=>{const d=D.prods[i],pm=d.promo||0,u=unit(G,p,d.price*(1-pm),join?D.disc:0,join,{vx:!!D.vx}),soon=p.live>G.month,ref=refPrice(G,p),gap=Math.round((d.price/ref-1)*100);
    return`<div class="prow"><div class="ln"><span><b>${pn(p.key)}</b>${soon?` <small>(${LANG==='vi'?'lên kệ tháng sau':'on sale next month'})</small>`:''}<br><small>${T.stock}: ${p.stock}${last?` · ${LANG==='vi'?'bán':'sold'} ${(last.rows.find(r=>r.key===p.key)||{sold:0}).sold}`:''} · ${T.mkt} ${money(refPrice(G,p))}</small></span>
     <b class="pr"><button class="mini" data-pm="${i}">−</button> ${money(d.price)} <button class="mini" data-pp="${i}">+</button></b></div>
     <div class="chips">${[-.1,-.05,0,.05,.1].map(f=>`<button class="mini" data-pq="${i}" data-f="${f}" aria-pressed="${Math.abs(d.price-Math.round(ref*(1+f)/1000)*1000)<600}">${f?(f>0?'+':'−')+Math.abs(f*100)+'%':STx.mktP}</button>`).join('')}<small class="${gap<0?'pos':gap>0?'neg':''}">${gap?STx.vsMkt(gap):STx.atMkt}</small></div>
     <div class="chips"><small>${STx.promoL}</small>${[0,.05,.1,.15].map(f=>`<button class="mini" data-pr="${i}" data-f="${f}" aria-pressed="${pm===f}">${f?'−'+f*100+'%':STx.promoNo}</button>`).join('')}</div>
     <div class="ln"><span>${T.perOrder}</span><b class="${u.contrib>0?'pos':'neg'}">${money(u.contrib)}</b></div>${S.rlog&&S.rlog[p.key]?`<small class="rlog">${rx().rlog(money(S.rlog[p.key].p),S.rlog[p.key].d)}</small>`:''}</div>`}).join('');
  const be=beOf(P0(),D.prods[0].price);
  sheet(`${S.flags.khai1?whoLine('khai'):''}<p><b>${T.plan(cal())}</b>${S.y2?' · '+STx.y2Goal(money(y2Rev())):''}</p>${ev&&ev.policy&&T.ev[ev.id]?`<p class="news">📣 ${T.ev[ev.id]}</p>`:''}${rows}
   <div class="lbl2">${T.ads}</div><div class="seg4">${T.adsLv.map((l,k)=>`<button data-a="${k}" aria-pressed="${D.budget===L[k]}">${l}<small>${k?money(L[k]):'—'}</small></button>`).join('')}</div>
   ${isFinite(be)?`<p class="small">${T.be(be.toFixed(1).replace('.0',''))}</p>`:''}
   ${c?`<label class="chk"><input type="checkbox" id="jn" ${D.join?'checked':''}> ${T.join(c[0],Math.round(D.disc*100))}</label>`:''}
   ${S.flags.vx?`<label class="chk"><input type="checkbox" id="vx" ${D.vx?'checked':''}> ${STx.vxLine}</label>`:''}
   <div class="btns"><button id="ap" ${planLeft()>0?'':'disabled'}>${T.autoPlan} <small>(${STx.planLeft(planLeft())})</small></button><button class="go" id="sd">${T.startDay}</button></div>${S.y2||G.month>1?`<button id="sdA" style="width:100%;margin-top:6px">${Z().autoDay}</button>`:''}`);
  portrait($('pt'),'khai');
  document.querySelectorAll('[data-pm],[data-pp]').forEach(b=>b.onclick=()=>{const i=+(b.dataset.pm??b.dataset.pp),p=G.prods[i],d=D.prods[i],lo=Math.round(p.cost*1.05/1000)*1000,hi=Math.round(PROD[p.key].ref*1.6/1000)*1000;
    d.price=b.dataset.pm!=null?Math.max(lo,d.price-5000):Math.min(hi,d.price+5000);sfx('tick');showMorning()});
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{D.budget=L[+b.dataset.a];sfx('tick');showMorning()});
  document.querySelectorAll('[data-pq]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pq,p=G.prods[i];D.prods[i].price=Math.max(Math.round(p.cost*1.05/1000)*1000,Math.round(refPrice(G,p)*(1+ +b.dataset.f)/1000)*1000);sfx('tick');showMorning()});
  document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{D.prods[+b.dataset.pr].promo=+b.dataset.f;sfx('tick');showMorning()});
  if($('jn'))$('jn').onchange=e=>{D.join=e.target.checked;showMorning()};if($('vx'))$('vx').onchange=e=>{D.vx=e.target.checked;showMorning()};
  $('ap').onclick=()=>{if(planLeft()<=0)return;S.flags.plans=(S.flags.plans||0)+1;G.prods.forEach((p,i)=>D.prods[i].price=refPrice(G,p));const be=beOf(P0(),D.prods[0].price),lr=last,weak=lr&&lr.spend>0&&lr.roasAct<be;
    D.budget=!isFinite(be)||weak?0:be<6?L[1]:0;D.roi=isFinite(be)?Math.min(20,Math.ceil(be*1.3*2)/2):5;
    D.join=!!c&&unit(G,P0(),D.prods[0].price,.15,true,{}).contrib>=.5*unit(G,P0(),D.prods[0].price,0,false,{}).contrib;D.disc=.15;sfx('click');toast(STx.planSafe);showMorning()};
  $('sd').onclick=()=>{sfx('click');const be2=beOf(P0(),D.prods[0].price);if(isFinite(be2))D.roi=Math.min(20,Math.ceil(be2*1.3*2)/2);S.stage='day';closeSheet();beat()};
  if($('sdA'))$('sdA').onclick=()=>{$('sd').onclick();const w=()=>{if(UI||$('ui').firstChild)return setTimeout(w,300);autoDay()};setTimeout(w,300)}}

// ---------- story beats (one at a time; each calls beat() again when done) ----------
function beat(){const c=cal(),m=G.month,ev=G.ev[m],F=S.flags,once=k=>F[k]?false:(F[k]=1,true);
  if(ev&&!ev.policy&&!ev.seen&&EVENTS[ev.id]&&T.ev[ev.id]){ev.seen=1;say(null,[T.ev[ev.id]],T.holCh.map((t,i)=>({t,fn:()=>{choose(G,i);toast(T.holDone);beat()}})));return}
  if(m===1&&once('intro')){say('tu',T.intro(S.name),T.introCh.map(t=>({t,fn:()=>say(null,[T.introEnd],null,beat)})));return}
  if(m===2&&once('m6')){S.q='vy66';hud();say(null,[T.m6],null,beat);return}
  if(m===3&&once('m7')){S.q=F.tung1?'free':'ship77';hud();say(null,[T.m7],null,beat);return}
  if(m===4&&once('hangN')){S.q='hang';hud();phoneReview('hang',()=>say(null,[STx.hangNote],null,beat));return}
  if(m===5&&once('fakeN')){F.fakeHit=1;G.rating=Math.max(0,G.rating-8);S.q='fake';hud();sfx('lose');phoneReview('fake',()=>say(null,[STx.fakeNote,STx.b99Note],null,beat));return}
  if(m===7&&once('linhN')){S.q='linh';hud();beat();return}
  if(m===8&&minhOn()&&once('poachN')){S.q='minh';hud();say(null,[STx.minhPoachNote],null,beat);return}
  if(debtBeat(m,once))return;
  if(storyBeat18(m,once))return;
  if(storyBeat19(m,once))return;
  if(m===9&&once('warnN')){if(F.copy||(F.fakeRev&&!F.fakeCaught)){G.pen+=4;G.rating=Math.max(0,G.rating-6);sfx('lose');
      say(null,STx.warnNote,[{t:F.copy?STx.warnCh[0]:STx.warnCh2,fn:()=>{G.pen=Math.max(0,G.pen-3);if(F.copy)G.prods.forEach(p=>p.stock=Math.floor(p.stock*.7));S.shortcut=Math.max(0,S.shortcut-1);say(null,[STx.warnA],null,beat);hud()}},{t:STx.warnCh[1],fn:()=>say(null,[STx.warnB],null,beat)}])}
    else{G.mods.push({until:m+1,org:1.2});sfx('great');say(null,[STx.trustNote],null,beat)}return}
  if(c===2&&!S.y2&&once('debt')){dueScene('tu',beat);return}
  if(m===10&&F.debt&&!F.truth&&once('truthN')){S.q='truth';hud()}
  if(m===11&&F.linh&&once('linhS')){say(null,STx.linhScandal,[{t:STx.linhSCh[0],fn:()=>{F.linhCut=1;G.rating=Math.min(100,G.rating+1);say(null,[STx.linhSA],null,beat);hud()}},{t:STx.linhSCh[1],fn:()=>{G.rating=Math.max(0,G.rating-5);say(null,[STx.linhSB],null,beat);hud()}}]);return}
  if(m===11&&S.rival>=2&&once('mergeN')){S.q='merge';hud()}
  if(S.y2&&!['sleep'].includes(S.q))S.q='y2';
  hud()}



const planLeft=()=>Math.max(0,diffOf().plans-(S.flags.plans||0)+(S.y2?4*Math.floor((G.month-1)/12):0));
const PURL={};function purl(k){if(!PURL[k]&&PORT[k])PURL[k]=PORT[k].toDataURL();return PURL[k]||''}
function heartGrid(){const prev=S.hPrev||{},ks=Object.keys(S.hearts).filter(k=>S.hearts[k]>0||prev[k]>0);if(!ks.length)return'';
  return `<div class="hlbl">${T.hearts2}</div><div class="hgrid">${ks.map(k=>{const v=S.hearts[k]||0,d=v-(prev[k]||0);
    return `<div class="hcard"><img src="${purl(k)}" alt=""><div><b>${T.lab[k]}</b>${d>0?` <span class="hup">+${d}</span>`:''}<div class="hrow">${[0,1,2,3,4].map(i=>`<i class="${i<v?'on':''}"></i>`).join('')}</div></div></div>`}).join('')}</div>`}

// ---------- categories: wording follows what you sell ----------
function catText(t){if(typeof t!=='string'||!S)return t;const c=catOf(),L=CATP[c],W=STx.catW[c],n1=pn(L[0]);
  let r=t.split(STx.bigBeauty).join(W.big).split(STx.vyBeauty).join(W.vy);if(c==='beauty')return r;
  for(const [a,b] of STx.catSwap(n1,W))r=r.split(a).join(b);return r}
function sauPitch(k){return STx.sauNewP[k]&&catOf()==='beauty'?STx.sauNewP[k]:STx.sauNewPG(pn(k).toLowerCase(),pn(CATP[catOf()][0]).toLowerCase())}
// ---------- skills: practice + study ----------
const SKO=['ads','content','list','care','ops','fin'];
function skillsPanel(){const x=G.xp||{},sp=G.sp||0,courseOK=!S.d.course&&S.slots>=1&&G.cash>=1e6;
  sheet(`<div class="dtext"><p><b>${STx.skT}</b> · ${STx.skPts(sp)}</p><p class="small">${STx.skHow}</p>
   <div class="sklist">${SKO.map(k=>{const lv=skl(G,k),pr=(x[k]||0)%4;return `<div class="sk"><div class="skh"><b>${STx.skN[k]}</b><span class="pips">${[1,2,3].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span></div>
     <small>${STx.skE[k](lv)}${lv<3?` → <b>${STx.skE[k](lv+1)}</b>`:''}</small><div class="skf"><small>${STx.skPrac(STx.skHowK[k],pr)}</small>${lv<3?`<button class="mini" data-up="${k}" ${sp>0?'':'disabled'}>${STx.skUp}</button>`:'<small>MAX</small>'}</div></div>`}).join('')}</div>
   <div class="btns"><button class="go" id="crs" ${courseOK?'':'disabled'}>${STx.course}</button><button id="skx">${T.close}</button></div></div>`,'dlg panel');
  document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{if(buySkill(G,b.dataset.up)){sfx('great');track('skill',{k:b.dataset.up});skillsPanel();hud()}});
  $('crs').onclick=()=>{if(!courseOK)return;if(use(1)){S.d.course=1;G.cash-=1e6;G.sp=(G.sp||0)+1;sfx('cash');toast(STx.courseDone);skillsPanel();hud()}};$('skx').onclick=()=>{sfx('click');closeSheet()}}
// ---------- open a new product line ----------
function newProdMenu(){const L=CATP[catOf()].filter(k=>!G.prods.some(p=>p.key===k)),cap=TIER[tierOf()].slots,full=G.prods.length>=cap,f=newProdFee(G);
  if(!L.length)return say(null,[STx.newNone]);
  say(null,[STx.newT(G.prods.length,cap,money(f))+(full?'<br><small class="neg">'+STx.newFull+'</small>':'')],[...L.map(k=>{const P=PROD[k];return{t:`${pn(k)}<br><small>${STx.newSub(money(unitCost(G,{key:k},'local',100)),money(P.ref),STx.seasonW(P))}</small>`,dis:full,fn:()=>addNew(k)}}),{t:T.close,fn:()=>{}}])}
// ---------- phone / laptop view of a review ----------
function phoneReview(kind,done){const R=STx.phone[kind],shop=STx.catW[catOf()].shop(S.name);
  sheet(`<div class="phone"><div class="pbar"><span>9:41</span><span>📶 🔋</span></div><div class="papp"><b>${STx.appName}</b><small>${shop}</small></div>
   <div class="ptab">${STx.ptabs.map((t,i)=>`<span class="${i===1?'on':''}">${t}</span>`).join('')}</div>
   ${R.items.map(it=>`<div class="rv"><div class="rvh"><span class="av">${it.n[0]}</span><div><b>${it.n}</b><div class="st">${'★'.repeat(it.s)}<span>${'★'.repeat(5-it.s)}</span></div></div><small>${it.t}</small></div><p>${catText(it.x)}</p>${it.img?'<div class="rvimg"><i></i><i></i></div>':''}</div>`).join('')}
   ${R.more?`<p class="pmore">${R.more}</p>`:''}<div class="btns"><button class="go" id="pok">${R.btn}</button></div></div>`,'panel phonewrap');
  sfx('tick');$('pok').onclick=()=>{sfx('click');closeSheet();done()}}

function arcadeMenu(){const done=S.d.flap;menu(null,STx.arcT+`<br><small>${done?STx.arcDone:STx.arcSub}</small>`,[{t:STx.arcPlay,dis:!!done,fn:()=>{S.d.flap=1;flapGame((sc,c)=>{if(c>=15)ach('flap');const cash=Math.min(5e5,c*25000);if(cash>0){G.cash+=cash;toast(STx.arcWin(money(cash)))}if(sc>=.6)heart('khai');boost('fun');hud();save()})}}])}

// ---------- business dashboard (laptop) ----------
const VZ={blue:'#257de0',orange:'#f47230',aqua:'#00b894',yellow:'#f2a600',magenta:'#ee7fac',green:'#008a17',violet:'#6a4ce2',ink:'#2a1c14',ink2:'#7a5a40',grid:'#e7d3ad',surf:'#fffaf0',neg:'#c0392b'};
const mon=m=>T.monS[((m-1+MO0)%12)];
function shortM(v){const a=Math.abs(v);return (v<0?'−':'')+(a>=1e9?(a/1e9).toFixed(1)+(LANG==='vi'?' tỷ':'B'):a>=1e6?(a/1e6).toFixed(a>=1e8?0:1)+(LANG==='vi'?'tr':'M'):Math.round(a/1e3)+'k')}
function reportPanel(tab){tab=tab||'money';const H=G.hist.slice(-12),R=STx.rep;
  if(!H.length)return say(null,[R.empty]);
  const sum=k=>H.reduce((a,h)=>a+(h[k]||0),0),rev=sum('netSales'),prof=sum('profit'),ord=sum('sold'),spend=sum('spend'),adRev=H.reduce((a,h)=>a+(h.spend>0?(h.roasAct||0)*h.spend:0),0);
  const tiles=[[R.rev,shortM(rev)],[R.prof,shortM(prof),prof<0],[R.margin,rev?Math.round(prof/rev*100)+'%':'—'],[R.orders,fmtN(ord)],[R.roas,spend?(adRev/spend).toFixed(1):'—']];
  sheet(`<div class="dtext rep"><p><b>${R.t}</b> <small>${R.sub(H.length)}</small></p>
   <div class="tiles">${tiles.map(t=>`<div class="tile"><small>${t[0]}</small><b class="${t[2]?'neg':''}">${t[1]}</b></div>`).join('')}</div>
   <div class="rtabs">${['money','cost','ads','table'].map(k=>`<button class="mini" data-rt="${k}" aria-pressed="${tab===k}">${R.tabs[k]}</button>`).join('')}</div>
   <div class="chartbox">${tab==='table'?repTable(H):`<canvas id="repc" width="640" height="300"></canvas><div id="reptip" class="reptip"></div>`}</div>
   <div class="replegend" id="repleg"></div><p class="small">${R.note[tab]}</p>
   <div class="btns"><button id="rx">${T.close}</button></div></div>`,'dlg panel wide');
  document.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>{sfx('tick');reportPanel(b.dataset.rt)});$('rx').onclick=()=>{sfx('click');closeSheet()};
  if(tab!=='table')drawRep(tab,H)}
function repTable(H){const R=STx.rep;return `<table class="cmp rt"><tr><th>${R.month}</th><th>${R.orders}</th><th>${R.rev}</th><th>${R.prof}</th><th>${R.ads}</th></tr>${H.map(h=>`<tr><td>${mon(h.m)}</td><td>${fmtN(h.sold)}</td><td>${shortM(h.netSales)}</td><td class="${h.profit<0?'neg':''}">${shortM(h.profit)}</td><td>${h.spend?shortM(h.spend)+' · '+(h.roasAct||0).toFixed(1):'—'}</td></tr>`).join('')}</table>`}
function drawRep(tab,H){const c=$('repc'),cw=Math.max(300,c.clientWidth||640),W=cw,Hh=Math.max(220,Math.round(cw*.46));c.width=W*2;c.height=Hh*2;const x=c.getContext('2d');x.scale(2,2);const L=58,Rr=12,Tp=16,B=34,pw=W-L-Rr,ph=Hh-Tp-B,R=STx.rep,tip=$('reptip'),leg=$('repleg');
  x.fillStyle=VZ.surf;x.fillRect(0,0,W,Hh);x.font='13px system-ui';const n=H.length,bw=pw/n;let hits=[];
  const axis=(lo,hi,fmt)=>{const span=hi-lo||1,step=Math.pow(10,Math.floor(Math.log10(span/4))),st=[1,2,5,10].map(k=>k*step).find(k=>span/k<=5)||step*10,ys=v=>Tp+ph-(v-lo)/(hi-lo)*ph;
    x.strokeStyle=VZ.grid;x.lineWidth=1;x.fillStyle=VZ.ink2;x.textAlign='right';x.textBaseline='middle';for(let v=Math.ceil(lo/st)*st;v<=hi+1e-9;v+=st){const y=Math.round(ys(v))+.5;x.beginPath();x.moveTo(L,y);x.lineTo(W-Rr,y);x.stroke();x.fillText(fmt(v),L-6,y)}
    x.textAlign='center';x.textBaseline='top';H.forEach((h,i)=>x.fillText(mon(h.m),L+bw*i+bw/2,Tp+ph+8));return ys};
  const rbar=(bx,y0,y1,w,col)=>{const top=Math.min(y0,y1),hgt=Math.max(1,Math.abs(y1-y0)),r=Math.min(4,w/2,hgt);x.fillStyle=col;x.beginPath();if(y1<y0){x.moveTo(bx,y0);x.lineTo(bx,top+r);x.quadraticCurveTo(bx,top,bx+r,top);x.lineTo(bx+w-r,top);x.quadraticCurveTo(bx+w,top,bx+w,top+r);x.lineTo(bx+w,y0)}else{x.moveTo(bx,y0);x.lineTo(bx,top+hgt-r);x.quadraticCurveTo(bx,top+hgt,bx+r,top+hgt);x.lineTo(bx+w-r,top+hgt);x.quadraticCurveTo(bx+w,top+hgt,bx+w,top+hgt-r);x.lineTo(bx+w,y0)}x.closePath();x.fill()};
  if(tab==='money'){const hi=Math.max(1,...H.map(h=>h.netSales)),lo=Math.min(0,...H.map(h=>h.profit)),ys=axis(lo,hi*1.1,shortM),y0=ys(0);
    H.forEach((h,i)=>{const bx=L+bw*i+bw*.2,w=bw*.6;rbar(bx,y0,ys(h.netSales),w,VZ.blue);hits.push({x0:L+bw*i,x1:L+bw*(i+1),h})});
    x.strokeStyle=VZ.green;x.lineWidth=2;x.beginPath();H.forEach((h,i)=>{const px=L+bw*i+bw/2,py=ys(h.profit);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke();
    H.forEach((h,i)=>{const px=L+bw*i+bw/2,py=ys(h.profit);x.fillStyle=VZ.surf;x.beginPath();x.arc(px,py,6,0,7);x.fill();x.fillStyle=h.profit<0?VZ.neg:VZ.green;x.beginPath();x.arc(px,py,4.5,0,7);x.fill()});
    const li=n-1,lh=H[li];x.fillStyle=VZ.ink;x.font='bold 12px system-ui';x.textAlign='center';x.textBaseline='bottom';x.fillText(shortM(lh.netSales),L+bw*li+bw/2,ys(lh.netSales)-4);
    leg.innerHTML=`<span><i style="background:${VZ.blue}"></i>${R.rev}</span><span><i class="dot" style="background:${VZ.green}"></i>${R.prof}</span>`}
  if(tab==='cost'){const parts=[['cogs',R.c.cogs,VZ.blue],['fee',R.c.fee,VZ.orange],['spend',R.c.ads,VZ.aqua],['retShip',R.c.ret,VZ.yellow],['opex',R.c.fixed,VZ.magenta],['other',R.c.other,VZ.violet]];
    const val=(h,k)=>k==='fee'?(h.fees||0)+(h.tax||0):k==='other'?(h.extra||0)+(h.hold||0)+(h.freelance||0)+(h.addCost||0):(h[k]||0);
    const hi=Math.max(1,...H.map(h=>Math.max(h.netSales,parts.reduce((a,p)=>a+val(h,p[0]),0)))),ys=axis(0,hi*1.08,shortM);
    H.forEach((h,i)=>{const bx=L+bw*i+bw*.2,w=bw*.6;let acc=0;parts.forEach(([k,,col])=>{const v=val(h,k);if(v<=0)return;const a=ys(acc),b=ys(acc+v);x.fillStyle=col;x.fillRect(bx,b,w,Math.max(1,a-b-2));acc+=v});
      x.strokeStyle=VZ.ink;x.lineWidth=2;const ry=ys(h.netSales);x.beginPath();x.moveTo(bx-3,ry);x.lineTo(bx+w+3,ry);x.stroke();hits.push({x0:L+bw*i,x1:L+bw*(i+1),h})});
    const tot=parts.map(p=>[p,H.reduce((a,h)=>a+val(h,p[0]),0)]),all=tot.reduce((a,t)=>a+t[1],0)||1;
    leg.innerHTML=tot.map(([p,v])=>`<span><i style="background:${p[2]}"></i>${p[1]} <b>${Math.round(v/all*100)}%</b></span>`).join('')+`<span><i class="lnk"></i>${R.rev}</span>`}
  if(tab==='ads'){const be=beOf(P0(),D.prods[0]?D.prods[0].price:refPrice(G,P0())),vals=H.map(h=>h.spend>0?(h.roasAct||0):null),hi=Math.max(isFinite(be)?be:0,...vals.filter(v=>v!=null),1)*1.2,ys=axis(0,hi,v=>v.toFixed(1));
    H.forEach((h,i)=>{const v=vals[i],bx=L+bw*i+bw*.2,w=bw*.6;if(v!=null){rbar(bx,ys(0),ys(v),w,isFinite(be)&&v<be?VZ.orange:VZ.blue);x.fillStyle=VZ.ink;x.font='bold 12px system-ui';x.textAlign='center';x.textBaseline='bottom';x.fillText(v.toFixed(1),bx+w/2,ys(v)-3)}else{x.fillStyle=VZ.ink2;x.textAlign='center';x.textBaseline='bottom';x.font='12px system-ui';x.fillText('—',bx+w/2,ys(0)-3)}hits.push({x0:L+bw*i,x1:L+bw*(i+1),h})});
    if(isFinite(be)){const y=ys(be);x.setLineDash([6,4]);x.strokeStyle=VZ.ink;x.lineWidth=1.5;x.beginPath();x.moveTo(L,y);x.lineTo(W-Rr,y);x.stroke();x.setLineDash([]);x.fillStyle=VZ.ink;x.textAlign='left';x.textBaseline='bottom';x.font='12px system-ui';x.fillText(R.beLine(be.toFixed(1)),L+4,y-3)}
    leg.innerHTML=`<span><i style="background:${VZ.blue}"></i>${R.adOk}</span><span><i style="background:${VZ.orange}"></i>${R.adBad}</span><span><i class="lnk dash"></i>${R.beL}</span>`}
  const show=e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width,hit=hits.find(q=>px>=q.x0&&px<q.x1);if(!hit){tip.style.display='none';return}const h=hit.h;
    tip.innerHTML=`<b>${mon(h.m)}</b><br>${R.orders}: ${fmtN(h.sold)}<br>${R.rev}: ${shortM(h.netSales)}<br>${R.prof}: ${shortM(h.profit)}${h.spend?`<br>${R.ads}: ${shortM(h.spend)} · ROAS ${(h.roasAct||0).toFixed(1)}`:''}`;
    tip.style.display='block';const lx=(hit.x0+hit.x1)/2*r.width/W;tip.style.left=Math.min(r.width-150,Math.max(0,lx-70))+'px';tip.style.top='8px'};
  c.onpointermove=show;c.onpointerdown=show;c.onpointerleave=()=>tip.style.display='none'}
function shopView(){const R=STx.shopV,sold=k=>G.hist.reduce((a,h)=>a+((h.rows||[]).find(r=>r.key===k)||{sold:0}).sold,0),stars=Math.max(1,Math.min(5,G.rating/20)).toFixed(1);
  sheet(`<div class="phone"><div class="pbar"><span>9:41</span><span>📶 🔋</span></div><div class="papp"><b>${STx.catW[catOf()].shop(S.name)}${G.mall?' <span class="mallb">Mall</span>':''}</b><small>★ ${stars} · ${R.followers(fmtN(80+Math.round(G.hist.reduce((a,h)=>a+h.sold,0)*.3)))}</small></div>
   <div class="pgrid">${G.prods.map((p,i)=>{if(p.live>G.month)return'';const d=D.prods[i]||{},pm=d.promo||0,pr=(d.price||refPrice(G,p))*(1-pm);return `<div class="pcard"><div class="pimg" style="background:${['#f6c9a8','#c9e0f6','#d8f0c8','#f0d8f0'][i%4]}"><span>${CATI[catOf()]}</span>${pm?`<em>−${pm*100}%</em>`:''}</div><div class="pinf"><p>${pn(p.key)}</p><b>${money(Math.round(pr/1000)*1000)}</b>${pm?` <s>${money(d.price)}</s>`:''}<small>★ ${stars} · ${R.sold(fmtN(sold(p.key)))} · ${R.rev(fmtN(p.reviews||0))}</small>${p.stock<=0?`<small class="neg">${R.out}</small>`:''}</div></div>`}).join('')}</div>
   <p class="pmore" style="color:#555">${R.tip}</p><div class="btns"><button class="go" id="pok">${T.close}</button></div></div>`,'panel phonewrap');$('pok').onclick=()=>{sfx('click');closeSheet()}}

// ---------- year recap + share card ----------
function recapData(){const H=G.hist.slice(-12),sum=k=>H.reduce((a,h)=>a+(h[k]||0),0),rev=sum('netSales'),prof=sum('profit'),ord=sum('sold'),fees=sum('fees')+sum('tax'),spend=sum('spend'),ret=sum('retShip');
  const best=H.reduce((a,h)=>h.profit>a.profit?h:a,H[0]),worst=H.reduce((a,h)=>h.profit<a.profit?h:a,H[0]);
  const be=beOf(P0(),refPrice(G,P0())),adBad=H.filter(h=>h.spend>0&&isFinite(be)&&(h.roasAct||0)<be).length,adM=H.filter(h=>h.spend>0).length;
  return{H,rev,prof,ord,fees,spend,ret,best,worst,adBad,adM,margin:rev?prof/rev:0,late:S.lateMonths||0,peak:S.peakR||G.rating,friends:Object.values(S.hearts).filter(v=>v>=3).length,best5:best&&CAMP[((best.m-1+MO0)%12)+1]}}
function recapLessons(d){const L=STx.rc.L,out=[];
  if(d.adM&&d.adBad)out.push([d.adBad/d.adM,L.ads(d.adBad,d.adM)]);
  if(d.rev&&d.fees/d.rev>.2)out.push([d.fees/d.rev,L.fees(Math.round(d.fees/d.rev*100))]);
  if(d.late)out.push([.3+d.late/12,L.late(d.late)]);
  if(d.margin<.06)out.push([.6,L.margin(Math.round(d.margin*100))]);
  if(d.best&&d.best5)out.push([.35,L.sale(mon(d.best.m))]);
  if(d.rev&&d.ret/d.rev>.02)out.push([.3,L.ret(Math.round(d.ret/d.rev*1000)/10)]);
  if(!out.length||d.margin>.12)out.push([.2,L.good(Math.round(d.margin*100))]);
  return out.sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1])}
function recap(k,title){const d=recapData(),R=STx.rc,ls=recapLessons(d),o=document.createElement('div');o.id='recov';
  o.innerHTML=`<div class="sheet dlg panel wide"><div class="dtext rep"><p class="sub">${R.sub(S.y2?2:1)}</p><h2 style="margin:2px 0 6px">${R.t(S.name)}</h2>
   <div class="tiles">${[[R.orders,fmtN(d.ord)],[R.rev,shortM(d.rev)],[R.prof,shortM(d.prof),d.prof<0],[R.margin,Math.round(d.margin*100)+'%'],[R.best,d.best?mon(d.best.m)+' · '+shortM(d.best.profit):'—']].map(t=>`<div class="tile"><small>${t[0]}</small><b class="${t[2]?'neg':''}">${t[1]}</b></div>`).join('')}</div>
   <p><b>${R.lessonsT}</b></p><ol class="lessons">${ls.map(l=>`<li>${l}</li>`).join('')}</ol>
   <p class="small">${R.extra(d.peak,d.friends,T.tierS[tierOf()],title)}</p>
   <canvas id="rcard" width="540" height="675" style="width:min(270px,70%);display:block;margin:6px auto;border:3px solid var(--woodD);border-radius:6px"></canvas>
   <div class="btns"><button class="go" id="rsave">${R.save}</button><button id="rshare">${R.share}</button><button id="rclose">${T.close}</button></div><p class="small" id="rmsg"></p></div></div>`;
  document.body.appendChild(o);drawCard($('rcard'),d,title,ls);
  $('rclose').onclick=()=>{sfx('click');o.remove()};
  $('rsave').onclick=()=>{const c=$('rcard');let framed=false;try{framed=window.self!==window.top}catch(e){framed=true}if(framed||/claude|claudeusercontent/.test(location.hostname)){$('rmsg').innerHTML=R.inViewer;return}try{const a=document.createElement('a');a.download='online-shop-simulator.png';a.href=c.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove();$('rmsg').textContent=R.saved}catch(e){$('rmsg').textContent=R.noSave}};
  $('rshare').onclick=async()=>{const url='https://online-shop-simulator.vercel.app',text=R.shareText(title,fmtN(d.ord),shortM(d.prof));track('share',{});
    try{const c=$('rcard'),blob=await new Promise(r=>c.toBlob(r,'image/png')),file=new File([blob],'online-shop-simulator.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:text+' '+url});return}
      if(navigator.share){await navigator.share({text,url});return}}catch(e){if(e&&e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(text+' '+url);$('rmsg').textContent=R.copied}catch(e){$('rmsg').textContent=url}}}
function drawCard(c,d,title,ls){const x=c.getContext('2d'),W=540,H=675;x.imageSmoothingEnabled=false;
  x.fillStyle='#2a1f17';x.fillRect(0,0,W,H);try{x.drawImage(MAPS.town.gc,8*TS,0,22*TS,26*TS*H/W*22/26,0,0,W,H*0.55)}catch(e){}
  const g=x.createLinearGradient(0,H*.25,0,H*.6);g.addColorStop(0,'rgba(42,31,23,0)');g.addColorStop(1,'#2a1f17');x.fillStyle=g;x.fillRect(0,0,W,H*.6);
  x.fillStyle='#fbe4b2';x.fillRect(24,250,W-48,H-274);x.strokeStyle='#7a4a24';x.lineWidth=6;x.strokeRect(24,250,W-48,H-274);
  try{x.drawImage(PORT.me,0,0,64,64,W/2-54,170,108,108)}catch(e){}x.strokeStyle='#7a4a24';x.lineWidth=5;x.strokeRect(W/2-54,170,108,108);
  x.fillStyle='#2a1c14';x.textAlign='center';x.font='bold 30px Pixel, monospace';x.fillText(title,W/2,318);x.font='20px Pixel, monospace';x.fillStyle='#7a5a40';x.fillText(STx.rc.cardSub(S.name,T.catN[catOf()]),W/2,346);
  const st=[[fmtN(d.ord),STx.rc.orders],[shortM(d.rev),STx.rc.rev],[shortM(d.prof),STx.rc.prof]];st.forEach((s,i)=>{const cx=W/6+i*W/3-8*(i-1);x.fillStyle=i===2&&d.prof<0?'#c0392b':'#2a1c14';x.font='bold 30px Pixel, monospace';x.fillText(s[0],cx,402);x.fillStyle='#7a5a40';x.font='17px Pixel, monospace';x.fillText(s[1],cx,426)});
  x.textAlign='left';x.fillStyle='#2a1c14';x.font='bold 19px Pixel, monospace';x.fillText(STx.rc.lessonsT,46,466);x.font='17px Pixel, monospace';let y=492;
  ls.forEach((l,i)=>{const words=(i+1+'. '+l.replace(/<[^>]+>/g,'')).split(' ');let line='';for(const w of words){if(x.measureText(line+w).width>W-100){x.fillText(line,46,y);y+=21;line='   '}line+=w+' '}x.fillText(line,46,y);y+=27});
  x.fillStyle='#7a4a24';x.fillRect(24,H-56,W-48,32);x.fillStyle='#fbe4b2';x.textAlign='center';x.font='bold 17px Pixel, monospace';x.fillText('online-shop-simulator.vercel.app',W/2,H-34)}

function lifeItem(w){const tx=Math.floor(w.x/TS),ty=Math.floor(w.y/TS);return{id:'life',lab:w.k==='cat'?STx.catL:T.names[w.k],map:'town',tiles:[[tx,ty]],cx:w.x,cy:w.y-8,r:24,fn:()=>{w.wait=Math.max(w.wait,4);w.path=[];
  if(w.k==='cat'){CAT.nap=0;sfx('tick');emote('heart',CAT,1.6);toast(STx.catMeow[Math.floor(Math.random()*STx.catMeow.length)]);S.flags.catPets=(S.flags.catPets||0)+1;if(S.flags.catPets===5)ach('cat');return}
  const L=STx.walkerL[w.k],i=((S.flags['w_'+w.k]||0)+G.month)%L.length;S.flags['w_'+w.k]=(S.flags['w_'+w.k]||0)+1;w.dir=face(w);say(w.k,[catText(L[i])])}}}

// ---------- achievements (kept across runs) ----------
const ACH=['first100','k1000','profit1','debt','r90','roas4','video3','stack','flap','friend5','friends','tier1','mall','skill3','cat','sale20','honest','endings','rush','nobomb','decor'];
function achGet(){try{return JSON.parse(localStorage.getItem('oss1-ach')||'[]')}catch(e){return[]}}
function ach(k){const a=achGet();if(a.includes(k))return;a.push(k);try{localStorage.setItem('oss1-ach',JSON.stringify(a))}catch(e){}track('ach',{k});sfx('ach');setTimeout(()=>toast(`🏆 ${STx.achT[k][0]}`),400)}
function checkAch(){if(!G||!S)return;const H=G.hist,ord=H.reduce((a,h)=>a+h.sold,0),last=H[H.length-1];
  if(ord>=100)ach('first100');if(ord>=1000)ach('k1000');if(last&&last.profit>0)ach('profit1');if(G.rating>=90)ach('r90');
  if(last&&last.spend>0&&(last.roasAct||0)>=4)ach('roas4');if(Object.values(S.hearts).some(v=>v>=5))ach('friend5');if(Object.values(S.hearts).filter(v=>v>=3).length>=5)ach('friends');
  if(tierOf()>=1)ach('tier1');if(G.mall)ach('mall');if(SKO.some(k=>skl(G,k)>=3))ach('skill3');if(last&&last.camp&&last.profit>=2e7)ach('sale20');if(S.flags.paid)ach('debt')}
function achPanel(){const a=achGet();sheet(`<div class="dtext"><p><b>${STx.achH}</b> · ${a.length}/${ACH.length}</p><div class="achs">${ACH.map(k=>{const on=a.includes(k);return `<div class="achc ${on?'on':''}"><span>${on?'🏆':'🔒'}</span><div><b>${STx.achT[k][0]}</b><small>${STx.achT[k][1]}</small></div></div>`}).join('')}</div><div class="btns"><button id="ax">${T.close}</button></div></div>`,'dlg panel wide');$('ax').onclick=()=>{sfx('click');closeSheet()}}
// ---------- seller tiers: small seller -> small business -> brand / Mall ----------
const TIER=[{setup:'home',opex:3e6,cost:0,slots:3,pack:0},{setup:'shop',opex:20e6,cost:30e6,slots:6,pack:1500},{setup:'brand',opex:50e6,cost:80e6,slots:10,pack:5000}];
const tierOf=()=>G?(G.setup==='brand'?2:G.setup==='shop'?1:0):0;
const fmtN=n=>Math.round(n).toLocaleString(LANG==='vi'?'vi-VN':'en-US');
const lastSold=()=>{const h=G.hist[G.hist.length-1];return h?h.sold:0};
function tierNeeds(t){const T1=TIER[t],F=S.flags,owe=S.y2?0:owedAll(),need=T1.cost+2*T1.opex+owe;
  return t===1?[[STx.req.month,G.month>=5],[STx.req.orders(250),lastSold()>=250],[STx.req.rating(75),G.rating>=75],[owe?STx.req.cashD(money(need)):STx.req.cash(money(need)),G.cash-estBuy()>=need]]
             :[[STx.req.shopM,F.tierM1&&G.month-F.tierM1>=3],[STx.req.rating(80),G.rating>=80],[owe?STx.req.cashD(money(need)):STx.req.cash(money(need)),G.cash-estBuy()>=need]]}
const tierOK=t=>tierOf()===t-1&&tierNeeds(t).every(r=>r[1]);
function tierSheet(t){const cur=TIER[t-1],nx=TIER[t],p=G.prods[0],u=unit(G,p,refPrice(G,p),0,false,{}),per=Math.max(1,u.contrib),be=Math.ceil((nx.opex-cur.opex)/per);
  const reach=t===1?'×2.2':'×2.1',rows=[[STx.cmp.fixed,money(G.opex),money(nx.opex)],[STx.cmp.setup,'—',money(nx.cost)],[STx.cmp.pack,'—',`+${fmtN(nx.pack)} ${STx.cmp.orders}`],
    [STx.cmp.reach,'×1',reach],[STx.cmp.slots,cur.slots,nx.slots],[STx.cmp.tax,STx.cmp.taxV[t-1],STx.cmp.taxV[t]]];if(t===2)rows.push([STx.cmp.mall,'—',STx.cmp.mallV]);
  const reqs=tierNeeds(t),ok=tierOK(t),debt=!S.y2&&owedAll()>0;
  sheet(`<div class="dtext"><p><b>${STx.tierT[t]}</b></p><p class="p">${STx.tierWhat[t]}</p>
   <table class="cmp"><tr><th></th><th>${STx.cmp.now}</th><th>${STx.tierS2[t]}</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join('')}</table>
   <p class="p">${STx.cmp.be(be,money(Math.round(per)))}</p>${debt?`<p class="p warn">${STx.cmp.debt}</p>`:''}
   <ul class="reqs">${reqs.map(r=>`<li class="${r[1]?'ok':'no'}">${r[1]?'✓':'✗'} ${r[0]}</li>`).join('')}</ul>
   ${ok?'':`<p class="p warn">${lx().missing(reqs.filter(r=>!r[1]).length)}</p>`}<div class="btns">${ok?`<button class="go" id="tgo">${STx.tierGo[t](money(nx.cost))}</button><button id="tno">${STx.later}</button>`:`<button class="go" id="tno">${lx().notReady}</button><button id="tgo" disabled hidden></button>`}</div></div>`,'dlg panel tier');
  $('tno').onclick=()=>{sfx('click');closeSheet()};$('tgo').onclick=()=>{if(!tierOK(t))return;sfx('cash');doTier(t)}}
function doTier(t){const nx=TIER[t];G.cash-=nx.cost;G.setup=nx.setup;G.opex=nx.opex;G.slots=nx.slots;S.flags['tierM'+t]=G.month;rebuildTown(t);track('tier',{t,m:G.month});
  S.q=t===2?'mall':'store';closeSheet();say('khai',STx.tierDone[t],null,()=>hud())}
function talkUt(){const t=tierOf();if(!S.flags['ut'+t]){S.flags['ut'+t]=1;heart('ut');say('ut',STx.ut1[t],null,()=>{if(S.q==='store')S.q='free';hud()});return}
  menu('ut',STx.utMenu,[{t:STx.utChat,fn:()=>{if(use(1)){heart('ut');S.d.packBonus+=150;say('ut',[STx.utTalk[(S.hearts.ut+G.month)%STx.utTalk.length]])}}},{t:STx.utTip,fn:()=>say('ut',[STx.utTips[t][G.month%STx.utTips[t].length]])}])}
function stockBoard(){const cap=packCap();say(null,[STx.board(G.prods.map((p,i)=>`${pn(p.key)}: ${p.stock+Math.max(0,(D.prods[i]||{}).delta||0)}`).join(' · '),fmtN(cap),fmtN(lastSold()))])}
function mallApply(){if(G.mall)return say(null,[STx.mallInfo]);const F=S.flags,copyRecent=F.copy&&G.month-F.copy<6;
  const reqs=[[STx.req.rating(75),G.rating>=75],[STx.req.pen,G.pen<=2],[STx.req.prods(4),G.prods.length>=4],[STx.req.clean,!copyRecent]];
  if(reqs.every(r=>r[1])){G.mall=true;S.flags.mallM=G.month;track('mall',{m:G.month});sfx('great');if(S.q==='mall')S.q='free';say(null,[STx.mallYes],null,()=>hud());return}
  sfx('click');say(null,[STx.mallNo(reqs.map(r=>`${r[1]?'✓':'✗'} ${r[0]}`).join('<br>'))])}

// ---------- month close ----------
function closeMonthR(){const m=G.month,c=cal(),d=S.d,last3=G.hist.slice(-3);if(minhOn())D.acts.care=1;const sp0=G.sp||0,ev0=G.ev[m],holPay=ev0&&!ev0.policy&&ev0.choice===2&&minhOn()?5e5:0;const r=play(G,D);
  if(S.flags.copyTake===m&&r.buyCost>0){S.flags.copy=m;S.shortcut+=2}if(holPay)G.cash-=holPay;
  const cap=packCap(),late=Math.max(0,r.sold-cap);if(late>0)S.lateMonths=(S.lateMonths||0)+1;S.peakR=Math.max(S.peakR||0,G.rating);if(late>0)G.rating=Math.max(0,G.rating-Math.min(8,Math.ceil(late/25)));G.rating=Math.min(100,G.rating+(d.ship?1:0)+d.rBonus);
  const sauPct=S.hearts.sau>=4?.1:S.hearts.sau>=2?.05:0,rebate=Math.round(r.buyCost*sauPct),copyR=S.flags.copy===m?Math.round(r.buyCost*.45):0,linhCut=S.flags.linh===m?Math.round(r.netSales*.1):0;
  const bombC=(S.d.bombN||0)*(S.d.bombC||30000);G.cash+=rebate+copyR-linhCut-bombC;G.rushC=0;
  setTimeout(checkAch,1200);const notes=[];debtMonthEnd(m,notes);v18MonthEnd(m,notes,r);{const x=G.xp||(G.xp={}),pr=k=>{x[k]=(x[k]||0)+1;if(x[k]%4===0)G.sp=(G.sp||0)+1};if(S.d.onl)pr('fin');if(S.d.pack>0&&!D.prods.some(o=>o&&o.delta>=100))pr('ops')}if((G.sp||0)>sp0)notes.push(STx.spGain((G.sp||0)-sp0));if(late>0&&tierOf()===0&&m>=5&&!S.flags.tierHint){S.flags.tierHint=1;notes.push(STx.tierHint)}
  if(G.mall&&late>100){S.flags.mallStrike=(S.flags.mallStrike||0)+1;if(S.flags.mallStrike>=2){G.mall=false;S.flags.mallStrike=0;notes.push(STx.mallLost)}else notes.push(STx.mallWarn)}
  const avg=a=>a.length?a.reduce((x,h)=>x+h.sold,0)/a.length:0;
  if(m===5){const tgt=Math.round(Math.max(120,avg(last3.slice(-2))*1.6));if(!D.acts.live)notes.push(STx.b99No);else if(r.sold>=tgt){S.rival++;notes.push(STx.b99Win)}else notes.push(STx.b99Lose)}
  if(m===7){const v=Math.round(Math.max(250,avg(last3)*2.1));if(r.sold>=v){S.rival++;sfx('great');notes.push(STx.s1111Win(r.sold,v))}else notes.push(STx.s1111Lose(r.sold,v))}
  const profit=r.profit+rebate+copyR-linhCut-bombC-(S.intM||0)+(S.taxM||0)+(S.offP||0)+(S.amV||0)+(S.fsP||0);r.profit=profit;FX={good:profit>=0,t:3.2};sfx(profit>=G.opex*.8?'great':profit>=0?'win':'lose');
  const be=r.rows[0]?r.rows[0].be:Infinity,tip=r.lost>0?T.kLost:late>0?(minhOn()?T.kLate:T.kPack):r.spend>0&&r.roasAct<be?T.kAds:m>=2&&!d.video?T.kVid:profit<0?(m<=3?T.kLoss:T.kLoss2):T.kGood;
  const other=r.extra+r.freelance+r.liqLoss+r.addCost+r.earlyFee+r.wpLoss-r.taxRefund,ln=(l,v,cl)=>`<div class="ln ${cl||''}"><span>${l}</span><b>${v}</b></div>`;
  const per=r.rows.length>1?`<p class="small">${r.rows.map(x=>`${pn(x.key)} ${x.sold}`).join(' · ')}</p>`:'';
  sheet(`<p><b>${T.res(c)}</b></p>${notes.map(n=>`<p class="news">${n}</p>`).join('')}${ln(T.rOrders2(Math.round(r.sold-r.adOrders),Math.round(r.adOrders)),r.sold)}${per}${r.lost?`<div class="ln neg"><span>${T.rLost(r.lost)}</span></div>`:''}${late?`<div class="ln neg"><span>${T.rLate(late)}</span></div>`:''}
   ${ln(T.rRev,money(r.netSales))}${ln(T.rFee,'−'+money(r.fees+r.tax))}${ln(T.rCogs,'−'+money(r.cogs))}${r.retShip?ln(T.rRet,'−'+money(r.retShip)):''}${r.spend?ln(T.rAds+` (ROAS ${r.roasAct.toFixed(1)})`,'−'+money(r.spend)):''}${ln(T.rFix,'−'+money(r.opex+r.hold))}${Math.abs(other)>=5e4?ln(T.rOther,(other>0?'−':'+')+money(Math.abs(other))):''}
   ${rebate?ln(T.rRebate,'+'+money(rebate),'pos'):''}${copyR?ln(STx.copyCh[0].split(' (')[0],'+'+money(copyR),'pos'):''}${linhCut?ln('Linh 10%','−'+money(linhCut),'neg'):''}${bombC?ln(rx().bombLine+` ×${S.d.bombN}`,'−'+money(bombC),'neg'):''}
   ${S.intM?ln(X().intL,'−'+money(S.intM),'neg'):''}${S.taxM?ln(X().taxL,(S.taxM>0?'+':'−')+money(Math.abs(S.taxM)),S.taxM>0?'pos':'neg'):''}<div class="ln tot"><span>${T.rProfit}</span><b class="${profit>=0?'pos':'neg'}">${money(profit)}</b></div>${ln(T.rCash,money(G.cash))}
   ${whoLine('khai')}<p>${tip}</p><div class="btns"><button class="go" id="nm">${T.nextMo}</button></div>`);portrait($('pt'),'khai');tallyFX(profit,r.sold);
  S.stage='closed';S.closedM=m;save();$('nm').onclick=()=>{sfx('click');closeSheet();afterClose(m)}}
function afterClose(m){if(G.over)return G.over==='done'&&S.y2?yearTwoEnd():ending();if([3,6,9].includes(m)&&!S.flags['che'+m]){S.flags['che'+m]=1;save();return chapterEnd(m/3)}nextMonth()}
function arrive(){let n=0;G.prods.forEach(p=>{p.incoming=(p.incoming||[]).filter(o=>{if(o.at<=G.month){const tot=p.stock*p.cost+o.q*o.uc;p.stock+=o.q;p.cost=Math.round(tot/Math.max(1,p.stock));n+=o.q;return false}return true})});if(n)setTimeout(()=>toast((LANG==='vi'?'📦 Hàng online đã về: +':'📦 Online stock arrived: +')+n),600)}
function nextMonth(){arrive();track('month',{m:G.month,cash:Math.round(G.cash/1e6)});S.slots=G.tiredM===G.month&&!S.y2?5:6;S.maxS=6;if(S.slots<6)setTimeout(()=>toast(STx.tired),900);S.d=dayReset();D=freshD(D);S.stage='morning';if(!['vy66','ship77','minhMeet','hang','fake','linh','vy1111','minh','merge','truth'].includes(S.q))S.q=S.flags.khai1?'free':S.q;
  setMap('room',2,4,0);hud();save();const ch={4:2,7:3,10:4,13:5}[G.month];if(ch&&!S.flags['chi'+ch]){S.flags['chi'+ch]=1;return chapterIntro(ch,showMorning)}showMorning()}
function card(h){UI=true;$('start').style.display='flex';$('startCard').innerHTML=h}
const LN=(l,v,c)=>`<div class="ln"><span>${l}</span><b class="${c||''}">${v}</b></div>`;
function chapterIntro(n,then){card(`<p class="sub">${n<5?(LANG==='vi'?'Chương '+n+'/4':'Chapter '+n+' of 4'):''}</p><h1>${STx.chT[n]}</h1><p>${STx.chSub[n]}</p><button class="go" id="ci" style="width:100%">${STx.chStart}</button>`);
  $('ci').onclick=()=>{sfx('click');$('start').style.display='none';UI=false;then()}}
function chapterEnd(n){const tot=G.hist.reduce((a,h)=>a+h.profit,0),ord=G.hist.reduce((a,h)=>a+h.sold,0);
  card(`<p class="sub">${STx.chT[n]}</p><h1>${LANG==='vi'?'Hết chương':'Chapter complete'}</h1><p>${STx.chEndP[n]}</p>${LN(T.ordersTot,ord)}${LN(LANG==='vi'?'Tổng lãi/lỗ':'Total profit',money(tot),tot>=0?'pos':'neg')}${LN(T.cash,money(G.cash))}${LN(T.rate,G.rating)}
   ${LN(T.rivalT,T.rivalV(S.rival))}${heartGrid()}<button class="go" id="cg" style="width:100%">${STx.goOn}</button>`);S.hPrev={...S.hearts};
  $('cg').onclick=()=>{$('start').style.display='none';UI=false;nextMonth()}}
function endKey(){if(G.over==='bankrupt')return'bankrupt';const F=S.flags;debtSettle();
  if(F.merge&&F.paid)return'merge';if(F.paid===1&&S.shortcut>=2)return'sale';if(F.paid===1)return S.rival>=1?'kind':'solo';if(F.paid===2)return'late';return'restart'}
function ending(){const k=endKey();if(!S.early){if(S.flags.paid)ach('debt');if(!S.flags.copy&&!S.flags.fakeRev)ach('honest')}try{if(JSON.parse(localStorage.getItem('oss1-ends')||'[]').length>=6)ach('endings')}catch(e){};track('ending',{k,y2:S.y2?1:0});const tot=G.hist.reduce((a,h)=>a+h.profit,0),ord=G.hist.reduce((a,h)=>a+h.sold,0),t=T.endT[k]||STx.endT2[k],dsc=S.early&&k==='restart'?X().earlyR(money(owedAll())):(T.endD[k]||STx.endD2[k]);S.ending=k;
  sfx(k==='bankrupt'||k==='restart'?'lose':'great');
  card(`<p class="sub">${S.early?X().earlyEnd(T.month(moy(S.early),Math.ceil(S.early/12))):T.yearEnd}${S.diff&&S.diff!=="normal"?" · "+Z19().dn[S.diff]:""}</p><h1>${t}</h1><p>${dsc}</p><p class="note">${STx.tierEnd[tierOf()]}${G.mall?' '+STx.tierEndMall:''}</p>${LN(T.ordersTot,ord)}${LN(T.yearP,money(tot),tot>=0?'pos':'neg')}${LN(T.cash,money(G.cash))}${LN(T.debtLeft2,S.flags.paid?T.paidY:T.paidN+' · '+money(owedAll()))}${LN(T.rivalT,T.rivalV(S.rival))}
   ${heartGrid()}<p class="note">${endList(k)}</p>
   <button class="go" id="efb" style="width:100%;margin-bottom:8px;background:#7fb069">${FB().btn}</button>${k!=='bankrupt'?`<button class="go" id="rcp" style="width:100%;margin-bottom:8px;background:#e8a54b">${STx.rc.btn}</button><button class="go" id="y2" style="width:100%;margin-bottom:8px">${STx.y2}</button>`:''}<button id="again" style="width:100%;text-align:center">${T.again}</button>`);
  try{const seen=JSON.parse(localStorage.getItem('oss1-ends')||'[]');if(!seen.includes(k)&&!S.early)seen.push(k);localStorage.setItem('oss1-ends',JSON.stringify(seen))}catch(e){}
  if($('y2'))$('y2').onclick=()=>{G.over=null;G.months=24;S.y2=1;begin(G);$('start').style.display='none';UI=false;nextMonth()};
  if($('rcp'))$('rcp').onclick=()=>{sfx('click');recap(k,t)};$('efb').onclick=()=>{sfx('click');survey('ending')};
  $('again').onclick=()=>{try{localStorage.removeItem('oss1-save')}catch(e){}location.reload()};save()}
function endList(k){let seen=[];try{seen=JSON.parse(localStorage.getItem('oss1-ends')||'[]')}catch(e){}if(!seen.includes(k))seen.push(k);
  const all=['merge','kind','sale','solo','late','restart','bankrupt'];return(LANG==='vi'?'Kết thúc đã mở: ':'Endings found: ')+seen.length+'/'+all.length}
const y2Rev=()=>G.hist.filter(h=>h.m>12).reduce((a,h)=>a+h.netSales,0);
function yearTwoEnd(){const rv=y2Rev(),ok=rv>=5e8;try{localStorage.removeItem('oss1-save')}catch(e){}sfx(ok?'great':'win');
  card(`<p class="sub">${STx.y2End}</p><h1>${ok?STx.y2Win:STx.y2Miss}</h1>${LN(LANG==='vi'?'Doanh thu năm 2':'Year 2 revenue',money(rv),ok?'pos':'')}${LN(T.cash,money(G.cash))}${LN(T.rate,G.rating)}<button class="go" id="again" style="width:100%">${T.again}</button>`);
  $('again').onclick=()=>location.reload()}

// ---------- start screen ----------
let pick='m',pickCat='beauty';
const CATP={beauty:['sunscreen','micellar','liptint','serum'],fashion:['uvhoodie','tee','trousers','windbreaker'],pet:['litter','kibble','shampoo','fountain'],life:['fan','tumbler','candle','storagebox']},CATI={beauty:'🧴',fashion:'👕',pet:'🐾',life:'🏠'};
const catOf=()=>(S&&S.cat)||'beauty';
function startScreen(){const c=$('startCard'),sv=loadSave();
  c.innerHTML=`<h1 class="title">Online Shop<br>Simulator</h1><p class="sub">${T.sub}</p><div class="row"><button data-l="vi" aria-pressed="${LANG==='vi'}">Tiếng Việt</button><button data-l="en" aria-pressed="${LANG==='en'}">English</button></div>
  ${sv?`<button class="go" id="ct" style="width:100%;margin-bottom:12px">${T.cont(sv.S.name,T.month(moy(sv.G.month),Math.ceil(sv.G.month/12)))}</button><p class="note" style="margin:0 0 8px">${T.newG}:</p>`:''}
  <div class="looks"><button data-g="m" aria-pressed="${pick==='m'}"><canvas width="16" height="33"></canvas><b>${T.male}</b></button><button data-g="f" aria-pressed="${pick==='f'}"><canvas width="16" height="33"></canvas><b>${T.female}</b></button></div>
  <p class="lblc">${T.catPick}</p><div class="cats">${Object.keys(CATP).map(c=>`<button data-c="${c}" aria-pressed="${pickCat===c}"><span>${CATI[c]}</span><b>${T.catN[c]}</b><small>${CATP[c].map(k=>STx.pn[k]).slice(0,2).join(', ')}…</small></button>`).join('')}</div>
  <label for="nm">${T.yourName}</label><input id="nm" maxlength="14" placeholder="${pick==='m'?T.defM:T.defF}"><button class="${sv?'':'go'}" id="go" style="width:100%;margin-top:12px;text-align:center">${T.start}</button><p class="note">${T.fic}</p>`;
  c.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;T=TX[LANG];STx=ST[LANG];try{localStorage.setItem('oss1-lang',LANG)}catch(e){}startScreen();setHint()});
  c.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{pick=b.dataset.g;const v=$('nm').value;startScreen();$('nm').value=v});
  c.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{pickCat=b.dataset.c;const v=$('nm').value;startScreen();$('nm').value=v});
  if(sv)$('ct').onclick=()=>{track('continue');S=sv.S;G=sv.G;D=sv.D;debtMigrate();rebuildTown(tierOf());roomSync();applyMe();setMap('room',2,4,0);$('start').style.display='none';UI=false;hud();if(S.stage==='closed')afterClose(S.closedM||G.month-1);else if(S.stage==='wkm')weekMorning();else if(S.stage==='morning')showMorning();else beat()};
  $('go').onclick=()=>{const name=$('nm').value.trim()||(pick==='m'?T.defM:T.defF);S=newState(pick,name);S.cat=pickCat;S.diff=DIFFP;S.look=customLook(pick);G=newGame({seed:Math.floor(Math.random()*1e9),name,setup:'home',start:DIFFS[DIFFP].cash,months:12,first:CATP[pickCat][0],first0:'sunscreen',mode:'story'});G.opex=3e6;G.prods[0].reviews=20;diffApply();D=freshD();
    applyMe();rebuildTown(0);roomSync();setMap('room',2,4,0);try{localStorage.removeItem('oss1-save')}catch(e){}track('start',{lang:LANG,g:pick,phone:matchMedia('(pointer:coarse)').matches?1:0});$('start').style.display='none';cutscene(()=>chapterIntro(1,()=>{hud();showMorning()}))}}
function previewLoop(ts){const cs=document.querySelectorAll('.looks canvas');cs.forEach((c,i)=>{const x=c.getContext('2d');x.clearRect(0,0,16,33);x.drawImage(FR[i?'f':'m'][0][[1,0,2,0][Math.floor(ts/180)%4]],0,0)});requestAnimationFrame(previewLoop)}
function showHelp(){if(!S||$('helpov')||$('mg')||$('start').style.display==='flex')return;const o=document.createElement('div');o.id='helpov';o.innerHTML=`<div class="sheet dlg panel"><div class="dtext"><p><b>${T.help}</b></p><div class="p">${T.helpBody}</div><div class="btns"><button class="go" id="hx">${T.ok} ▸</button></div></div></div>`;document.body.appendChild(o);$('hx').onclick=()=>{sfx('click');o.remove()}}
function runBtn(){const b=$('runb');if(b){b.setAttribute('aria-pressed',RUN>0);b.title=RUN?T.run:T.walkL;const x=$('runx');if(x)x.textContent=RUN?'×'+(RUN+1):''}}
function showMenu(){if($('helpov')||$('mg'))return;const o=document.createElement('div');o.id='helpov';o.innerHTML=`<div class="sheet dlg panel"><div class="dtext"><p><b>${STx.menuT}</b></p><div class="btns col"><button class="go" id="m1">${STx.menuResume}</button><button id="m2">${T.help}</button><button id="m4">🏆 ${STx.achH} (${achGet().length}/${ACH.length})</button><button id="m5">${FB().btn}</button>${PT?`<button id="m6">${FB().pt}</button>`:''}<button id="m3">${STx.menuTitle}</button></div><p class="small">${STx.menuNote}</p></div></div>`;document.body.appendChild(o);
  $('m1').onclick=()=>{sfx('click');o.remove()};$('m2').onclick=()=>{o.remove();showHelp()};$('m4').onclick=()=>{o.remove();achPanel()};$('m5').onclick=()=>{o.remove();survey('menu')};if($('m6'))$('m6').onclick=()=>{o.remove();ptPanel()};$('m3').onclick=()=>{try{save()}catch(e){}sfx('click');location.reload()}}

