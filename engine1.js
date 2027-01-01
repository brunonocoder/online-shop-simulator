/*ENGINE*/
// ===== Online Shop Simulator engine v0.5 (numbers: see claude/oss-research-calibration.md) =====
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let MO0=0,STORYD=1;const moy=m=>((m-1+MO0)%12)+1;
// ---------- catalog: cost = local wholesale at ~100 units; ref = typical retail; rr = return rate; season = Jan..Dec ----------
const CATS=['beauty','fashion','pet','life'];
const CATINFO={beauty:{com:.14,el:1.8},fashion:{com:.15,el:2.1},pet:{com:.12,el:1.5},life:{com:.13,el:1.9}};
const PROD={
 sunscreen:{cat:'beauty',cost:100000,ref:235000,rr:.035,base:240,season:[.9,.7,1.2,1.4,1.4,1.2,1.1,.9,.8,.7,.9,.8],tags:['heat'],moq:1000},
 serum:{cat:'beauty',cost:100000,ref:255000,rr:.045,base:220,season:[1.1,.7,1,.9,.9,.9,.9,.9,.9,1.1,1.3,1.4],tags:['gift'],moq:1000},
 micellar:{cat:'beauty',cost:85000,ref:172000,rr:.035,base:380,season:[1,.8,1,1,1,1,1,1,.9,1,1.2,1.1],tags:[],moq:1000},
 liptint:{cat:'beauty',cost:72000,ref:185000,rr:.06,base:260,season:[1.4,.8,1.2,.9,.8,.8,.8,.9,.9,1.2,1.1,1.2],tags:['gift','tet'],moq:1000},
 uvhoodie:{cat:'fashion',cost:115000,ref:250000,rr:.11,base:260,season:[.8,.9,1.4,1.6,1.5,1.2,1.1,.9,.7,.6,.7,.6],tags:['heat']},
 trousers:{cat:'fashion',cost:100000,ref:255000,rr:.16,base:240,season:[1.4,.6,.9,1,.9,.9,.9,1,1,1,1.1,1.3],tags:['school','tet']},
 tee:{cat:'fashion',cost:85000,ref:210000,rr:.11,base:270,season:[1.1,.7,1,1.1,1,1,1,1.1,1,.9,1,1.1],tags:['school']},
 windbreaker:{cat:'fashion',cost:125000,ref:290000,rr:.13,base:200,season:[1.1,.6,.6,.6,1,1.1,1.1,1.2,1.2,1.2,1.2,1.1],tags:['rain']},
 litter:{cat:'pet',cost:88000,ref:175000,rr:.035,base:380,season:[1.1,.8,.9,.9,1,1,1,1,1,1,1.2,1.1],tags:['tet'],kg:5.2},
 kibble:{cat:'pet',cost:110000,ref:210000,rr:.03,base:360,season:[1.1,.8,.9,1,1,1,1,1,1,1,1.1,1.1],tags:[]},
 shampoo:{cat:'pet',cost:72000,ref:175000,rr:.045,base:270,season:[1.2,.7,1,1,1.1,1.1,1.1,1,1,1,.9,.9],tags:['rain']},
 fountain:{cat:'pet',cost:130000,ref:300000,rr:.07,base:190,season:[1.3,.7,1.1,1.3,1.1,.9,.9,.8,.8,.9,1.1,1.1],tags:['tet','heat']},
 fan:{cat:'life',cost:140000,ref:300000,rr:.07,base:230,season:[.6,.8,1.5,1.8,1.7,1.3,1,.8,.7,.6,.6,.6],tags:['heat']},
 tumbler:{cat:'life',cost:95000,ref:250000,rr:.045,base:220,season:[.9,.7,1.1,1.2,1.1,.9,.9,1.2,1.1,1,1,.9],tags:['heat','school','gift']},
 candle:{cat:'life',cost:82000,ref:225000,rr:.06,base:200,season:[1.2,.9,1.1,.7,.7,.7,.7,.8,.9,1.3,1.4,1.6],tags:['gift','tet'],fragile:1},
 storagebox:{cat:'life',cost:110000,ref:240000,rr:.07,base:250,season:[1.6,.6,.8,.8,.8,.8,.9,1.2,1.2,.9,1.1,1.3],tags:['school','tet'],bulky:3000}};
const PKEYS=Object.keys(PROD);
const PAIR={sunscreen:'micellar',micellar:'sunscreen',serum:'liptint',liptint:'serum',uvhoodie:'tee',tee:'uvhoodie',trousers:'windbreaker',windbreaker:'trousers',litter:'kibble',kibble:'litter',shampoo:'fountain',fountain:'shampoo',fan:'tumbler',tumbler:'fan',candle:'storagebox',storagebox:'candle'};
// ---------- business models ----------
const SETUP={
 home:{caps:[50e6,100e6,200e6,500e6],def:100e6,max:500e6,opex:4e6,slots:3,staffDays:0,own:12,reach:.36,v0:.06,pack:3000},
 shop:{caps:[200e6,500e6,1e9,2e9],def:500e6,max:2e9,opex:25e6,slots:6,staffDays:22,own:9,reach:.8,v0:.08,pack:3000},
 brand:{caps:[1e9,2e9,3e9,5e9],def:2e9,max:5e9,opex:150e6,slots:10,staffDays:70,own:11,reach:1.7,v0:.12,pack:3500}};
const K={PAY:.06,FIX:3000,TAX:.015,CAMPFEE:.04,WO:.3,HOLD:.02,LIQ:.6,NEWPROD:5e6,R:650,VX:.04,VXCAP:50000,VXB:1.15,RI:2700,
  EARLY:.02,LIFE0:18,LIFEDROP:.018,LIFEMIN:.5,DRIFT0:6,DRIFT:.004,DRIFTMIN:.85,OWNER:16,DAYRATE:450000,TAXFREE:1e9,COURSE:1e6,STUDIO:2e6};
const SUP={local:{mult:1,lead:0,moq:5,defect:.03},factory:{mult:.88,lead:1,moq:50,defect:.015},china:{mult:.8,lead:1,moq:20,defect:.05}};
const tierMult=q=>q<50?1.12:q<100?1.04:q<300?1:q<1000?.88:.8;
const SEASON=[1.25,.7,.9,.9,1,1,.95,1,1.05,1.1,1.2,1.3];// market-wide traffic
const CAMP={3:['3.3',1.3],6:['6.6',1.4],7:['7.7',1.3],8:['8.8',1.25],9:['9.9',1.6],10:['10.10',1.6],11:['11.11',2.2],12:['12.12',2.2]};
const ADSHARE=[0,.5,1,2];
const MODE={story:{ev:0,cost:.8,from:99,mini:99,drift:.8,rr:.95,roas:1.02},easy:{ev:.5,cost:.6,from:2,mini:3,drift:.7,rr:.9,roas:1.05},normal:{ev:.85,cost:1,from:2,mini:2,drift:1,rr:1,roas:1},hard:{ev:1,cost:2,from:2,mini:2,drift:2,rr:1.15,roas:.9}};
const HARSH=['audit','inspect','claims','mallkpi','adaudit','counterfeit','backlash','agency','bomb','fraud','wrongprice'];
const FOCUS={list:2,media:3,care:1,learn:2};
const FOCUSL={list:[2,1,1,.5],media:[3,2,1.5,1],care:[1,.5,.5,0],learn:[2,2,2,2]};
const SKILLS=['ads','content','list','care','ops','fin'];
const skl=(s,k)=>(s.sk&&s.sk[k])||0;
const focusDays=(s,k)=>FOCUSL[k][k==='list'?skl(s,'list'):k==='media'?skl(s,'content'):k==='care'?skl(s,'care'):0];
function buySkill(s,k){if(!s.sk)s.sk={};if((s.sp||0)<1||skl(s,k)>=3||!SKILLS.includes(k))return false;s.sk[k]=skl(s,k)+1;s.sp--;s.ops.push({m:s.month,t:'skill',k});return true}
const HIRE={home:[11,4e6],shop:[22,8e6],brand:[22,9e6]};
function grantGoal(s,m){s.sp=(s.sp||0)+1;s.ops.push({m,t:'goal'})}
function hire(s,on){const h=HIRE[s.setup];if(on){if((s.hires||0)>=5)return false;s.hires=(s.hires||0)+1;s.opexAdd+=h[1]}else{if(!s.hires)return false;s.hires--;s.opexAdd-=h[1]}s.ops.push({m:s.month,t:on?'hire':'fire'});return true}
const helperDays=s=>(s.hires||0)*HIRE[s.setup][0];
const ownNow=s=>SETUP[s.setup].own-(s.tiredM===s.month?2:0);
function overDaysFor(s,need,routine){const st=SETUP[s.setup],h=helperDays(s),own=ownNow(s);return st.staffDays?Math.max(0,need-own)+Math.max(0,routine-st.staffDays-h):Math.max(0,need+Math.max(0,routine-h)-own)}
const DAYS={seo:.5,photo:1,studio:.25,video:1,live:1.5,care:1,course:2,nego:1,check:.25,mall:3,launch:1.5,clear:.5,adsChange:.25,localBig:.5,import:1};
const vis=(p,s)=>{const v0=SETUP[s.setup].v0;return v0+(1-v0)*(1-Math.exp(-p.reviews/K.R))};
function ncats(s){return new Set(s.prods.map(q=>PROD[q.key].cat)).size}
function hasPair(s,p){return s.prods.some(q=>q.key===PAIR[p.key])}
function mix(s,p){return(hasPair(s,p)?1.1:1)*(1-.05*(ncats(s)-1))}
const rmult=s=>(.65+s.rating/200)*SETUP[s.setup].reach*(s.mall?1.5:1)*(s.pen>=9?.6:s.pen>=6?.75:s.pen>=3?.85:1);
const life=p=>(p.age||0)<=K.LIFE0?1:Math.max(K.LIFEMIN,1-((p.age||0)-K.LIFE0)*K.LIFEDROP);
function drift(s){const f=MODE[s.mode||'normal'].drift;return s.month<=K.DRIFT0?1:Math.max(K.DRIFTMIN,Math.pow(1-K.DRIFT*f,s.month-K.DRIFT0))}
const refPrice=(s,p)=>Math.round(PROD[p.key].ref*drift(s)/1000)*1000;
const comOf=(s,p)=>(PROD[p.key].com??CATINFO[PROD[p.key].cat].com)+s.comAdd+(s.mall?.02:0);
const convMult=(s,p)=>(1+(s.rushC||0))*(s.up&&s.up.ring?1.03:1)*(1+.04*skl(s,'list'))*(1+.12*(p.photo||0))*(1+.2*Math.min(1,p.vid||0)*(skl(s,'content')>=2?1.5:1));
const imprMult=p=>1+.2*(p.seo||0);
function unitCost(s,p,ch,q){const P=PROD[p.key];return Math.round(P.cost*(1-.03*skl(s,'fin'))*SUP[ch].mult*tierMult(s.coop?Math.max(q*2,300):q)*(s.negoUntil>=s.month?(skl(s,'fin')>=2?.92:.95):1))}
function moqOf(p,ch){return ch==='factory'&&PROD[p.key].moq&&STORYD===1?PROD[p.key].moq:SUP[ch].moq}

// ---------- events (m: models it can hit; ch: choice handlers on month context c) ----------
const ALL='hsb';
const HOLPAY=700000;// extra holiday pay per staff-day (holiday work is paid at least 300%)
const staffN=s=>s.setup==='home'?0:(s.setup==='brand'?6:1)+(s.hires||0);
const evDays=s=>(s.ev[s.month]&&s.ev[s.month].days)||3;
function holClose(c,s){const f=evDays(s)/30;c.org*=1-f*.9;c.rating+=1}
function holHalf(c,s){const f=evDays(s)/30;c.org*=1-f*.4;c.rating-=2}
function holWork(c,s,boost){const d=evDays(s),f=d/30;c.org*=1+f*(boost-1)*3;c.extra+=d*HOLPAY*staffN(s);s.tiredM=s.month+1}

const EVENTS={
 rival:{icon:'shop',w:3,m:ALL,ch:[c=>{c.priceMult=.85},c=>{c.org*=.7},c=>{c.org*=.9;c.perOrder+=5000}]},
 viral:{icon:'phone',w:2,m:ALL,ch:[(c,r)=>{c.extra+=3e6*c.scl;if(r()<.6){c.org*=1.6;c.res='good'}else c.res='bad'},c=>{}]},
 carrier:{icon:'truck',w:2,m:'hs',ch:[(c,r,s)=>{c.days+=2},c=>{c.rating-=8;c.org*=.9},c=>{c.extra+=2e6*c.scl}]},
 bomb:{icon:'cart',w:2,m:ALL,cond:s=>s.prods.some(p=>p.stock>0),ch:[(c,r)=>{if(r()<.5){c.rr*=2.2;c.res='bad'}else{c.org*=1.15;c.res='good'}},c=>{c.org*=.97;c.days+=1},c=>{c.rating-=5;c.pen+=1}]},
 supplier:{icon:'doc',w:2,m:ALL,ch:[(c,r,s)=>{s.prods.forEach(p=>p.cost=Math.round(p.cost*1.08));s.costUp=(s.costUp||1)*1.08},(c,r,s)=>{s.costUp=(s.costUp||1)*.97;s.noInv+=50e6}]},
 audit:{icon:'doc',w:4,m:'sb',cond:s=>s.noInv>60e6&&!s.flags.audited,ch:[(c,r,s)=>{c.extra+=Math.round(s.noInv*.08);s.flags.audited=1}]},
 algo:{icon:'chart',w:2,m:ALL,cond:s=>s.lastBudget>0,ch:[c=>{c.roas*=.75},c=>{c.adMult=0},c=>{c.days+=1}]},
 payout:{icon:'lock',w:2,m:'hs',cond:s=>s.pending>3e6,ch:[(c,r)=>{c.days+=1;if(r()<.6){c.res='good'}else{c.freeze=.5;c.res='bad'}},c=>{c.freeze=.5}]},
 weight:{icon:'scale',w:2,m:'hs',ch:[(c,r,s)=>{c.days+=.5;if(s.flags.video||r()<.3)c.res='good';else{c.extra+=1.5e6*c.scl;c.res='bad'}},(c,r,s)=>{c.extra+=1.5e6*c.scl;s.flags.video=1;s.opexAdd+=5e5*c.scl}]},
 flag:{icon:'flag',w:2,m:ALL,ch:[(c,r)=>{c.days+=.5;if(r()<.5){c.org*=.6;c.res='bad'}else c.res='good'},(c,r,s)=>{c.org*=.85;s.prods.forEach(p=>p.reviews=Math.round(p.reviews*.8))}]},
 lull:{icon:'cart',w:2,m:ALL,cond:s=>!!CAMP[moy(s.month+1)]&&!CAMP[moy(s.month)],ch:[c=>{c.org*=.8},c=>{c.org*=.8;c.adMult=.5}]},
 returns:{icon:'ret',w:2,m:ALL,ch:[c=>{c.days+=1;c.rr*=1.3},c=>{c.rr*=1.8;c.rating-=3}]},
 agency:{icon:'mega',w:2,m:'hs',ch:[(c,r)=>{c.extra+=10e6*c.scl;if(r()<.3){c.org*=1.1;c.res='good'}else c.res='bad'},c=>{}]},
 affiliate:{icon:'mega',w:2,m:ALL,ch:[c=>{c.org*=1.3;c.feeAdd+=.05},c=>{}]},
 flash:{icon:'cal',w:2,m:ALL,cond:s=>s.pen<6,ch:[c=>{c.org*=1.25;c.priceMult*=.9;c.feeAdd+=.02},c=>{}]},
 review:{icon:'star',w:2,m:ALL,ch:[c=>{c.extra+=1e6*c.scl;c.rating-=3},c=>{c.rating-=10}]},
 staff:{icon:'person',w:2,m:'sb',ch:[c=>{c.extra+=3e6*c.scl},c=>{c.rating-=6;c.org*=.92;c.days+=2}]},
 bulk:{icon:'hand',w:2,m:'sb',cond:s=>s.prods.some(p=>p.stock>=150),ch:[c=>{c.bulk=150},c=>{}]},
 weather:{icon:'cloud',w:1,m:ALL,ch:[c=>{c.org*=.85;c.rating-=2}]},
 live:{icon:'camera',w:2,m:'sb',ch:[c=>{c.extra+=2e6*c.scl;c.org*=1.35;c.feeAdd+=.03},c=>{}]},
 fake:{icon:'flag',w:2,m:ALL,cond:s=>s.month>3,ch:[(c,r,s)=>{c.days+=.5;if(s.noInv>20e6&&r()<.6){c.org*=.6;c.res='bad'}else c.res='good'},c=>{c.extra+=1e6*c.scl;c.rating-=2}]},
 leak:{icon:'cloud',w:2,m:'hs',cond:s=>s.prods.some(p=>p.stock>=40),ch:[(c,r,s)=>{s.prods.forEach(p=>{p.stock=Math.round(p.stock*.9)});c.rating-=1},c=>{c.stockSale=.1;c.rating-=4}]},
 outage:{icon:'chart',w:1,m:ALL,cond:s=>s.month>6,ch:[c=>{c.org*=.9}]},
 chargeback:{icon:'lock',w:2,m:'sb',cond:s=>s.month>4,ch:[(c,r)=>{c.days+=1;if(r()<.7)c.res='good';else{c.feeAdd+=.015;c.res='bad'}},c=>{c.feeAdd+=.015}]},
 packaging:{icon:'ret',w:2,m:ALL,cond:s=>!s.flags.pack&&s.month>6,ch:[(c,r,s)=>{s.flags.pack=2000},(c,r,s)=>{s.flags.pack=1;c.rating-=3}]},
 exit:{icon:'shop',w:1,m:ALL,cond:s=>s.month>8,ch:[c=>{c.org*=1.25}]},
 kol:{icon:'star',w:2,m:'sb',cond:s=>s.month>3,ch:[(c,r,s)=>{c.extra+=6e6*c.scl;if(r()<.5){c.org*=1.5;s.prods.forEach(p=>p.reviews+=150);c.res='good'}else c.res='bad'},c=>{}]},
 // home-only
 forged:{icon:'lock',w:3,m:'h',ch:[(c,r)=>{c.days+=.25;c.res='good'},(c,r)=>{if(r()<.5){c.extra+=600000;c.res='bad'}else c.res='good'}]},
 fbreach:{icon:'phone',w:2,m:'h',ch:[c=>{c.days+=2;c.org*=1.05},c=>{c.extra+=1.5e6;c.org*=1},c=>{c.org*=.85}]},
 border:{icon:'truck',w:2,m:'hs',cond:s=>s.prods.some(p=>(p.incoming||[]).length),ch:[(c,r,s)=>{s.prods.forEach(p=>(p.incoming||[]).forEach(o=>o.at++))},(c,r,s)=>{c.extra+=3e6*c.scl;c.days+=1}]},
 lost:{icon:'truck',w:2,m:'h',ch:[c=>{c.days+=1;c.extra+=300000},c=>{c.extra+=800000;c.rating+=1},c=>{c.rating-=6}]},
 scam:{icon:'phone',w:2,m:'h',ch:[c=>{c.days+=.5;c.rating+=1},c=>{c.rating-=5}]},
 // shop-only
 phantom:{icon:'doc',w:2,m:'s',ch:[(c,r,s)=>{s.opexAdd+=1e6;s.flags.erp=1},c=>{c.days+=1},c=>{c.pen+=2;c.rating-=3}]},
 inspect:{icon:'doc',w:2,m:'s',cond:s=>s.noInv>10e6,ch:[(c,r,s)=>{c.extra+=Math.round(Math.min(50e6,s.noInv*.15));s.noInv=0},(c,r,s)=>{c.days+=2;c.extra+=Math.round(Math.min(30e6,s.noInv*.08));s.noInv=0}]},
 fraud:{icon:'person',w:2,m:'s',cond:s=>s.month>4,ch:[(c,r,s)=>{s.opexAdd+=1.5e6;c.res='good'},(c,r,s)=>{c.extra+=8e6;c.res='bad'}]},
 wallet:{icon:'lock',w:2,m:'s',cond:s=>s.pending>5e6,ch:[c=>{c.days+=1;c.freeze=.3},c=>{c.freeze=.7}]},
 swap:{icon:'ret',w:2,m:'s',ch:[(c,r,s)=>{c.days+=.5;c.res=s.flags.video?'good':'bad';if(!s.flags.video)c.extra+=2e6},(c,r,s)=>{s.flags.video=1;s.opexAdd+=8e5}]},
 sabotage:{icon:'star',w:2,m:'s',ch:[c=>{c.days+=1;c.rating-=2},c=>{c.extra+=2e6;c.rating-=1},c=>{c.rating-=8}]},
 // brand-only
 counterfeit:{icon:'flag',w:3,m:'b',cond:s=>s.month>3,ch:[c=>{c.days+=1;c.extra+=15e6;c.org*=.95},c=>{c.org*=.8;c.rating-=4}]},
 copied:{icon:'shop',w:2,m:'b',ch:[c=>{c.days+=2;c.org*=.95},c=>{c.extra+=20e6},c=>{c.org*=.85}]},
 mallkpi:{icon:'flag',w:3,m:'b',cond:s=>s.mall,ch:[c=>{c.extra+=25e6},(c,r,s)=>{if(r()<.5){s.mall=false;c.res='bad'}else c.res='good'}]},
 samples:{icon:'hand',w:2,m:'b',ch:[c=>{c.days+=1;c.org*=1.1},c=>{c.extra+=30e6;c.org*=1.05},c=>{}]},
 claims:{icon:'mega',w:2,m:'b',cond:s=>s.month>4,ch:[c=>{c.days+=1;c.org*=.95},(c,r)=>{if(r()<.4){c.extra+=80e6;c.rating-=10;c.res='bad'}else c.res='good'}]},
 backlash:{icon:'star',w:2,m:'b',ch:[c=>{c.days+=1;c.rating-=3},c=>{c.extra+=40e6;c.rating-=1},c=>{c.rating-=12;c.org*=.85}]},
 dealer:{icon:'hand',w:2,m:'b',ch:[c=>{c.priceMult*=1.05;c.org*=.95},c=>{c.extra+=30e6},c=>{c.res='bad';c.org*=.9}]},
 adaudit:{icon:'doc',w:2,m:'b',cond:s=>s.month>6&&s.hist.slice(-6).some(h=>h.spend>0),ch:[c=>{c.days+=2},(c,r,s)=>{c.extra+=Math.round(s.hist.slice(-6).reduce((a,h)=>a+h.spend,0)*.2)}]},
 // seasonal shocks (tags)
 heatwave:{icon:'cloud',w:5,m:ALL,season:[3,4,5],tag:'heat',ch:[c=>{c.tag.heat=2.2;c.buyFee=.08},c=>{c.tag.heat=1.4}]},
 rainy:{icon:'cloud',w:5,m:ALL,season:[5,9,10],tag:'rain',ch:[c=>{c.tag.rain=2;c.days+=.5},c=>{c.tag.rain=1.3}]},
 school:{icon:'cal',w:5,m:ALL,season:[8],tag:'school',ch:[c=>{c.tag.school=1.8;c.extra+=1e6*c.scl},c=>{c.tag.school=1.3}]},
 gifting:{icon:'star',w:5,m:ALL,season:[3,10,11],tag:'gift',ch:[c=>{c.tag.gift=1.9;c.perOrder+=4000},c=>{c.tag.gift=1.3}]},
 // wrong listing price (all models; size depends on model)

 // holidays & personal trip (choices: close / half-open / work through). ev.days set in begin()
 tet:{icon:'cal',w:0,m:ALL,ch:[(c,r,s)=>holClose(c,s),(c,r,s)=>holHalf(c,s),(c,r,s)=>holWork(c,s,1)]},
 hol304:{icon:'cal',w:0,m:ALL,ch:[(c,r,s)=>holClose(c,s),(c,r,s)=>holHalf(c,s),(c,r,s)=>holWork(c,s,1.3)]},
 hol29:{icon:'cal',w:0,m:ALL,ch:[(c,r,s)=>holClose(c,s),(c,r,s)=>holHalf(c,s),(c,r,s)=>holWork(c,s,1.2)]},
 travel:{icon:'person',w:2,m:ALL,cond:s=>s.month>3,ch:[(c,r,s)=>{const d=evDays(s),f=d/30;if(s.setup==='home'){c.org*=1-f*.9}else{c.org*=1-f*.15;c.days+=Math.min(d,3)}c.rating+=1},
   (c,r,s)=>{const d=evDays(s),f=d/30;c.org*=1-f*(s.setup==='home'?.3:.05);c.days+=d*.5},(c,r,s)=>{s.tiredM=s.month+1}]},
 wrongprice:{icon:'flag',w:3,m:ALL,cond:s=>s.month>2&&s.prods.some(p=>p.stock>0),ch:[
   (c,r,s)=>{c.wp='honor'},(c,r,s)=>{c.wp='cancel'},(c,r,s)=>{c.wp='ask';c.days+=1}]}};
const POLICY={fee:{icon:'cal'},fee2:{icon:'cal'},retpolicy:{icon:'ret'},tet:{icon:'truck'},taxrefund:{icon:'coin'},einv:{icon:'doc'}};

// ---------- mini-games: results stored in s.mini[m] = {id, score 0..1, choice} ----------
// dialogue choice effects: [rating, returnsMult, penalty, cost, organicMult]
const DIALOG={
 haggle:[[+2,1,0,0,1],[-1,1,2,0,1],[-3,1,0,0,.97]],
 cod:[[+1,.85,0,0,1],[0,1,0,0,1],[-2,1,0,0,.97]],
 late:[[+3,1,0,150000,1],[-2,1,0,0,1],[-5,1.1,0,0,1]],
 template:[[+2,.95,0,0,1],[-3,1,0,0,1],[0,1,0,0,1]],
 size:[[+3,.85,0,0,1],[-4,1.1,0,0,1],[0,1.2,0,0,1]],
 onestar:[[+4,1,0,300000,1],[-6,1,0,0,.95],[-2,1,2,0,1]],
 brief:[[+1,1,0,0,1.06],[0,1,0,25e6,1.03],[-4,1,0,0,.92]],
 pr:[[+5,1,0,10e6,1],[-8,1,0,0,.9],[-2,1,0,0,.97]],
 dealerchat:[[+2,1,0,8e6,1],[-3,1,0,0,.95],[0,1,0,0,1]]};
const MINIS={home:['haggle','cod','late','pack','route','route'],shop:['template','size','onestar','pack','spot_listing','live','route'],brand:['brief','pr','dealerchat','live','pack','pack']};
const MKIND=id=>DIALOG[id]?'chat':id==='pack'?'rhythm':id==='route'?'snake':id==='live'?'live':'spot';

// ---------- game ----------
function opexFor(setup,start){const st=SETUP[setup];return Math.round(st.opex*Math.pow(start/st.def,.25)/1e5)*1e5}
function newGame(o){
  const st=SETUP[o.setup],start=clamp(o.start||st.def,10e6,st.max);
  const s={v:5,mode:MODE[o.mode]?o.mode:'normal',seed:o.seed,name:o.name||'',setup:o.setup,start,opex:opexFor(o.setup,start),opexAdd:0,slots:st.slots,months:o.months===24?24:12,month:1,cash:start,pending:0,rating:70,pen:0,
    comAdd:0,retship:15000,flags:{},mods:[],prods:[],hist:[],ev:{},mini:{},lastBudget:0,lastRoi:0,pendLoss:0,ops:[],dlog:[],first:o.first,noInv:0,skill:{},sk:{},sp:0,xp:{},hires:0,learning:{},yearRev:0,yearTax:0,mall:false,negoUntil:0,lastSold:0,over:null};
  if(o.my){s.my=o.my;if(o.opex){s.opex=o.opex;s.opex0=o.opex}}
  addProduct(s,o.first,true);if(o.setup==='brand')PKEYS.filter(k=>k!==o.first&&PROD[k].cat===PROD[o.first].cat).forEach(k=>addProduct(s,k,true));begin(s);return s;}
function addProduct(s,key,free){
  if(s.prods.length>=s.slots||s.prods.some(p=>p.key===key))return false;
  const P=PROD[key],sib=s.prods.filter(p=>PROD[p.key].cat===P.cat).reduce((a,p)=>a+p.reviews,0);
  s.prods.push({key,stock:0,cost:Math.round(P.cost*(s.costUp||1)),reviews:Math.round(sib*.3),age:0,photo:0,vid:0,seo:0,incoming:[],live:free?0:s.month+1});
  if(!free){const fee=newProdFee(s);s.cash-=fee;s.addCost=(s.addCost||0)+fee;s.ops.push({m:s.month,t:'add',key})}
  return true;}
function retireProduct(s,i){
  if(s.prods.length<2||!s.prods[i])return false;const p=s.prods[i];
  s.cash+=p.stock*p.cost*K.LIQ;s.pendLoss+=p.stock*p.cost*(1-K.LIQ);s.prods.splice(i,1);s.ops.push({m:s.month,t:'retire',i});return true;}
function newProdFee(s){return Math.round(K.NEWPROD*clamp(s.opex/25e6,.4,4)/1e5)*1e5}
function begin(s){
  const m=s.month,y=Math.ceil(m/12),mo=moy(m),r=rng(s.seed^Math.imul(m,2654435761));
  if(s.ev[m])return;
  if(mo===5){s.ev[m]={id:y===1?'fee':'fee2',policy:1};s.comAdd+=y===1?.02:.01;return}
  if(m===12){s.ev[m]={id:'retpolicy',policy:1};s.retship=30000;return}
  if(mo===2){s.ev[m]={id:'tet',days:5};return}
  if(mo===4&&r()<.75){s.ev[m]={id:'hol304',days:4};return}
  if(mo===9&&r()<.6){s.ev[m]={id:'hol29',days:3};return}
  const MD=MODE[s.mode||'normal'];if(m<MD.from||r()>MD.ev)return;
  const L={home:'h',shop:'s',brand:'b'}[s.setup],tags=new Set(s.prods.flatMap(p=>PROD[p.key].tags));
  const recent=[1,2,3,4,5,6].map(k=>s.ev[m-k]&&s.ev[m-k].id);
  const pool=Object.entries(EVENTS).filter(([id,e])=>e.m.includes(L)&&!(s.mode==='easy'&&HARSH.includes(id))&&!recent.includes(id)&&(!e.cond||e.cond(s))&&(!e.season||e.season.includes(mo))&&(!e.tag||tags.has(e.tag)));
  // seasonal shocks first when they apply
  const seas=pool.filter(([,e])=>e.season);if(seas.length&&r()<.55){s.ev[m]={id:seas[Math.floor(r()*seas.length)][0]};return}
  const rest=pool.filter(([,e])=>!e.season&&e.w>0);let tot=rest.reduce((a,[,e])=>a+e.w,0),x=r()*tot;
  for(const [id,e] of rest){x-=e.w;if(x<=0){s.ev[m]=id==='travel'?{id,days:2+Math.floor(r()*4)}:{id};return}}}
function choose(s,i){const e=s.ev[s.month];if(e&&!e.policy)e.choice=i;}
function setMini(s,id,score,choice){s.mini[s.month]={id,score:clamp(score,0,1),choice:choice??null}}
// which mini-game fits this month (UI shows it; skipping = average result)
function miniFor(s){
  const m=s.month,mo=moy(m),r=rng(s.seed^Math.imul(m,977)^5);if(m<MODE[s.mode||'normal'].mini||s.mini[m])return null;
  const ev=s.ev[m];
  if(ev&&ev.id==='wrongprice')return{id:'spot_price',kind:'spot'};
  if(ev&&ev.id==='forged')return{id:'spot_transfer',kind:'spot'};
  if(ev&&ev.id==='swap')return{id:'spot_return',kind:'spot'};
  if(ev&&(ev.id==='claims'||ev.id==='samples'))return{id:'spot_brief',kind:'spot'};
  if(mo===11||mo===12)return{id:'pack',kind:'rhythm'};
  if(r()<.6){const b=MINIS[s.setup],id=b[Math.floor(r()*b.length)];return{id,kind:MKIND(id)}}
  return null;}
function unit(s,p,price,disc,join,pg){pg=pg||{};
  const P=PROD[p.key],eff=price*(1-(join?disc:0)),vxFee=pg.vx?Math.min(eff*K.VX,K.VXCAP):0,feeRate=(comOf(s,p)+K.PAY+(join?K.CAMPFEE:0))*(s.vatF||1),rr=P.rr*(join?1.3:1)*(1-.07*skl(s,'care'))*(s.up&&s.up.shelf?.95:1)*(s.card?.9:1);
  const fix=K.FIX+(s.ordFee||0)+SETUP[s.setup].pack+(P.bulky||0)+(s.flags.pack>1?s.flags.pack:0)+(pg.ri?K.RI:0);
  const keep=eff*(1-feeRate-K.TAX)-vxFee-p.cost,retCost=(pg.ri?0:s.retship*(s.mall?.5:1))+K.WO*p.cost+keep;
  const ret=rr*retCost,contrib=keep-ret-fix;
  return{eff,fee:eff*feeRate+vxFee+fix,tax:eff*K.TAX,cost:p.cost,ret,contrib,margin:contrib/eff,be:contrib>0?eff/contrib:Infinity,rr,feeRate};}
function forecast(s,p,price,disc,join,pg){
  if(p.live>s.month)return 0;
  const P=PROD[p.key],m=moy(s.month),camp=CAMP[m],j=camp&&join&&s.pen<6,eff=price*(1-(j?disc:0)),ref=P.ref*drift(s);
  return P.base*SEASON[m-1]*P.season[m-1]*(camp?(j?camp[1]:.85):1)*Math.pow(ref/eff,CATINFO[P.cat].el)*rmult(s)*vis(p,s)*mix(s,p)*life(p)*convMult(s,p)*imprMult(p)*(pg&&pg.vx?K.VXB:1)*(s.ev[s.month]&&s.ev[s.month].id==='tet'?.85:1);}
function adFrac(roi){return Math.min(1,Math.pow(4/roi,1.3))}
// v3.5b ads (owner: ads engineer). d.adT: missing/'auto' = target ROAS (spends only while it can hit d.roi), 'search', 'disc' = spend the whole budget.
// Orders per product follow a smooth curve instead of the old hard cap: almost linear at small budgets, flattening as the budget grows.
const ADK={man:4,capX:.4,k:2,learn:.15};
function adSoft(x,C){if(!(x>0)||!(C>0))return 0;const c=C*ADK.capX;return x/Math.pow(1+Math.pow(x/c,ADK.k),1/ADK.k)}
function adMkt(s,m){try{return typeof mktOf==='function'&&typeof G!=='undefined'&&G&&G.seed===s.seed?mktOf(m):null}catch(e){return null}}
function adTypeK(s,d,p,camp,ev,mk){const t=d.adT;
  if(t==='search'){let r=1.12;if(mk==='brand'||mk==='war'||(ev&&ev.id==='rival'))r*=.8;if(camp)r*=.9;if(mk==='viral'||mk==='out')r*=1.1;return{roas:r,cap:.8}}
  if(t==='disc')return{roas:.78+.08*Math.min(2,p.photo||0)+.1*Math.min(1,(p.reviews||0)/400),cap:1.4};
  return{roas:1,cap:1}}
const adMan=d=>d.adT==='search'||d.adT==='disc',adStartB=d=>d.adMid?d.adMid.from:d.budget,adRateOf=d=>d.adMid?d.adMid.to:d.budget;
// v3.5c knee: the Off..Big chips keep the pre-v3.5b linear orders (min(raw, cap)); only the part of the spend above the Big chip
// (4× adsLv()[1], game.js:17, same rounding) gets the diminishing-returns curve. adMult is ≤1 so a chip never crosses the knee.
// The extra spend saturates at +25% of the Big chip's orders (adSoft with C = 0.625× Big's orders): 10× spend brings ~1.25× Big's orders.
const adKnee=(s,d,c)=>{const B=d.budget*c.adMult,K=4*Math.max(5e5,Math.round(s.opex*.25/5e5)*5e5);return B>K?K/B:1};
// time: owner days left for actions this month (home owners also do the packing/chat themselves)
function routineDays(s,orders){return orders/100*(skl(s,'ops')>=3?.6:skl(s,'ops')>=2?.75:1)}
function ownerDays(s){return SETUP[s.setup].own-(SETUP[s.setup].staffDays?0:routineDays(s,s.lastSold))}
function actionParts(s,d){const a=d.acts||{},P={restock:0,grow:0,acts:0,ads:0},ops=skl(s,'ops')>=1,lf=skl(s,'list')>=1?.5:1,cf=skl(s,'content')>=1?.5:1;
  s.prods.forEach((p,i)=>{const o=d.prods[i]||{};const q=o.delta||0,ch=o.ch||'local';
    if(q>0&&!ops)P.restock+=ch==='local'?(q>=100?DAYS.localBig:0):DAYS.import;if(q<0&&!ops)P.restock+=DAYS.clear;
    if(o.seo)P.grow+=DAYS.seo*lf;if(o.photo==='diy')P.grow+=DAYS.photo*lf;if(o.photo==='studio')P.grow+=DAYS.studio;P.grow+=(o.video||0)*DAYS.video*cf});
  const fo=d.focus||{};for(const k in FOCUS)if(fo[k])P.grow+=focusDays(s,k);
  if(a.live)P.acts+=DAYS.live*cf;if(a.care)P.acts+=DAYS.care*(skl(s,'care')>=1?.5:1);if(a.course)P.acts+=DAYS.course;if(a.nego)P.acts+=DAYS.nego;if(a.check)P.acts+=DAYS.check;if(a.mall)P.acts+=DAYS.mall;
  const b0=adStartB(d),ch=s.lastBudget>0&&(Math.abs(b0-s.lastBudget)>s.lastBudget*.2||d.roi!==s.lastRoi);if((ch||(b0>0&&!s.lastBudget))&&skl(s,'ads')<1)P.ads+=DAYS.adsChange;
  P.ev=s.addDays||0;return P}
function actionDays(s,d){const P=actionParts(s,d);return P.restock+P.grow+P.acts+P.ads+P.ev}
function canMall(s){return s.setup==='brand'&&!s.mall&&s.rating>=75&&s.pen<=2&&s.prods.length>=(s.mode==='story'?4:5)}
function wrongOrders(s,r){const base={home:[5,40],shop:[60,800],brand:[400,6000]}[s.setup];return Math.round(base[0]+(base[1]-base[0])*r()*r())}
function play(s,d){
  const m=s.month,mo=moy(m),camp=CAMP[mo],join=!!(camp&&d.join&&s.pen<6),ev=s.ev[m],r=rng(s.seed^Math.imul(m,40503)^7),a=d.acts||{};
  const noise=.88+r()*.24,rn=.9+r()*.24,pg={vx:!!d.vx,ri:!!d.ri},dr=drift(s);
  s.dlog.push({m,d:JSON.parse(JSON.stringify(d)),choice:ev&&!ev.policy?(ev.choice??0):null});
  const MDc=MODE[s.mode||'normal'],c={scl:clamp(s.opex/25e6,.3,4)*MDc.cost,org:1,roas:MDc.roas,rr:MDc.rr,extra:0,rating:0,priceMult:1,feeAdd:0,adMult:1,freeze:0,perOrder:0,bulk:0,buyFee:0,stockSale:0,days:0,pen:0,tag:{},wp:null,res:null};
  if(ev&&!ev.policy){const E=EVENTS[ev.id],i=ev.choice??0;(E.ch[i]||E.ch[0])(c,r,s);ev.choice=i;ev.res=c.res}
  if(ev&&ev.id==='tet')c.org*=.85;
  for(const md of s.mods)if(md.until>=m){if(md.roas)c.roas*=md.roas;if(md.org)c.org*=md.org;if(md.rr)c.rr*=md.rr}
  if(s.flags.pack>1)c.perOrder+=s.flags.pack;
  // mini-game result
  const mg=s.mini[m];let miniNote=null;
  if(mg){const sc=mg.score;
    if(DIALOG[mg.id]){const e=DIALOG[mg.id][mg.choice??1]||DIALOG[mg.id][1];c.rating+=e[0];c.rr*=e[1];c.pen+=e[2];c.extra+=e[3]*(s.setup==='brand'?1:1);c.org*=e[4]}
    else if(mg.id==='pack'){c.rr*=1.25-.45*sc;c.rating+=Math.round(sc*4-2)}
    else if(mg.id==='live'){c.org*=1+.12*sc;if(sc<.4){s.mods.push({until:m+1,org:.85});miniNote='ban'}}
    else if(mg.id==='spot_price'&&sc>=.5&&ev&&ev.id==='wrongprice'){c.wp='caught'}
    else if(mg.id==='spot_transfer'&&sc>=.5){c.extra=Math.max(0,c.extra-600000);c.res='good'}
    else if(mg.id==='spot_return'&&sc>=.5){c.extra=Math.max(0,c.extra-2e6);c.res='good'}
    else if(mg.id==='spot_brief'&&sc>=.5){c.rating+=2;c.extra=Math.max(0,c.extra-10e6);c.res='good'}
    else if(mg.id==='route'){c.rating+=Math.round(sc*4-1);c.rr*=1.05-.1*sc}
    else if(mg.id==='spot_listing'){if(sc>=.5)c.rating+=2;else c.pen+=1}}
  // organic actions taken this month
  const fo=d.focus||{};if(fo.media)c.org*=1.15;c.org*=1+.05*skl(s,'content');if(fo.care){c.rating+=3;c.rr*=.9}
  if(a.live)c.org*=1.25;if(a.care){c.rating+=3;c.rr*=.9}
  // ad learning reset when settings change a lot
  const adsChanged=s.lastBudget>0&&(Math.abs(adStartB(d)-s.lastBudget)>s.lastBudget*.2||(!adMan(d)&&d.roi!==s.lastRoi)||(s.lastAdT||'auto')!==(d.adT||'auto'));if(adsChanged)c.roas*=1-ADK.learn;
  const adLrn=d.adMid&&d.adMid.lrn>0?Math.min(1,d.adMid.lrn):0;if(adLrn)c.roas*=1-ADK.learn*adLrn;// a big mid-month change restarts learning for the rest of the month
  // incoming stock arrives
  let arrived=0;s.prods.forEach(p=>{p.incoming=(p.incoming||[]).filter(o=>{if(o.at<=m){const tot=p.stock*p.cost+o.q*o.uc;p.stock+=o.q;p.cost=Math.round(tot/Math.max(1,p.stock));arrived+=o.q;return false}return true})});
  // orders to suppliers
  let buyCost=0,liqCash=0,liqLoss=s.pendLoss||0;s.pendLoss=0;
  s.prods.forEach((p,i)=>{const o=d.prods[i]||{},ch=SUP[o.ch]?o.ch:'local';let q=Math.round(o.delta||0);
    if(q>0){q=Math.max(q,moqOf(p,ch));const uc=unitCost(s,p,ch,q),good=Math.round(q*(1-SUP[ch].defect));buyCost+=q*uc;
      const invoice=ch!=='local'||q>=100;if(!invoice&&ch!=='china')s.noInv+=q*uc;if(ch==='china'&&q<300)s.noInv+=q*uc;
      if(SUP[ch].lead===0){const tot=p.stock*p.cost+good*uc*q/good;p.stock+=good;p.cost=Math.round(tot/Math.max(1,p.stock))}
      else p.incoming.push({q:good,uc:Math.round(uc*q/good),at:m+SUP[ch].lead+(mo===1&&ch==='china'?1:0)})}
    else if(q<0){const n=Math.min(-q,p.stock);p.stock-=n;liqCash+=n*p.cost*K.LIQ;liqLoss+=n*p.cost*(1-K.LIQ)}
    if(o.seo)p.seoNext=1;if(o.photo)p.photoNext=Math.max(p.photo,o.photo==='studio'?2:1);if(o.video)p.vidAdd=(p.vidAdd||0)+.35*o.video});
  const buyFee=buyCost*c.buyFee,studio=s.prods.reduce((n,p,i)=>n+((d.prods[i]||{}).photo==='studio'?K.STUDIO:0),0),course=(a.course?K.COURSE:0)+((d.focus||{}).learn?K.COURSE:0);
  s.cash+=liqCash-buyCost-buyFee-studio-course;
  // time & overtime (freelancers)
  const need=actionDays(s,d)+c.days,avail=Math.max(0,ownerDays(s));
  // ads
  const season=SEASON[mo-1],mult=camp?(join?camp[1]:.85):1,share=i=>ADSHARE[(d.prods[i]||{}).ads??2];
  const livep=p=>p.live<=m;
  const wsum=s.prods.reduce((x,p,i)=>x+(p.stock>0&&livep(p)?PROD[p.key].base*(.3+vis(p,s))*share(i):0),0);
  const spend=wsum>0?d.budget*c.adMult*(adMan(d)?1:adFrac(d.roi)):0,adR=adMan(d)?ADK.man:d.roi,mkE=d.adT==='search'?adMkt(s,m):null;
  let tot={gmv:0,netSales:0,fees:0,tax:0,cogs:0,retShip:0,spend:0,hold:0,sold:0,demand:0,lost:0,returns:0,organic:0,adOrders:0,adProfit:0,bulk:0,impr:0,clicks:0};const rows=[];
  // wrong price incident
  let wpLoss=0,wpOrders=0,wpCancel=0,wpCash=0;
  if(ev&&ev.id==='wrongprice'&&c.wp!=='caught'){const n0=wrongOrders(s,r);wpOrders=Math.round(n0*(a.check||s.flags.erp?.15:1));
    const p=s.prods.find(p=>p.stock>0)||s.prods[0],P=PROD[p.key],wrong=refPrice(s,p)*.1,lossPer=p.cost+K.FIX+SETUP[s.setup].pack-wrong*(1-CATINFO[P.cat].com-K.PAY);
    if(c.wp==='honor'||!c.wp){const n=Math.min(wpOrders,p.stock);p.stock-=n;wpLoss=n*lossPer;wpCash=n*(lossPer-p.cost);c.rating+=n<30?1:0}
    else if(c.wp==='cancel'){wpCancel=wpOrders;c.pen+=wpOrders>=30?4:2;c.rating-=wpOrders>=30?6:3}
    else{const keep=Math.round(wpOrders*.5),n=Math.min(keep,p.stock);p.stock-=n;wpLoss=n*lossPer;wpCash=n*(lossPer-p.cost);c.pen+=1}}
  else if(c.wp==='caught')c.res='good';
  s.prods.forEach((p,i)=>{
    const P=PROD[p.key],dp=d.prods[i]||{},pm=dp.promo||0,price=(dp.price||P.ref)*(1-pm),u=unit(s,p,price*c.priceMult,d.disc,join,pg),feeRate=u.feeRate+c.feeAdd,ref=P.ref*dr;
    const tagB=P.tags.reduce((x,t)=>x*(c.tag[t]||1),1);
    const v=vis(p,s),lf=life(p),on=livep(p)?1:0;
    const organic=(s.mode==='story'?STORYD:1)*on*P.base*season*P.season[mo-1]*mult*Math.pow(ref/u.eff,CATINFO[P.cat].el)*rmult(s)*v*noise*c.org*mix(s,p)*lf*convMult(s,p)*imprMult(p)*tagB*(pg.vx?K.VXB:1)*(1+pm*1.2);
    const sp=p.stock>0&&wsum&&on?spend*P.base*(.3+v)*share(i)/wsum:0;
    const conv=clamp(Math.pow(ref/u.eff,.5),.7,1.3),tk=adTypeK(s,d,p,camp,ev,mkE),roas=adR*tk.roas*rn*conv*(.55+.45*v)*c.roas*(pg.vx?1.1:1)*(.7+.3*lf)*(1+.05*skl(s,'ads'))*Math.sqrt(convMult(s,p));
    const adCap=(s.mode==='story'?STORYD:1)*P.base*season*mult*1.5*rmult(s)*tagB*tk.cap,adRaw=sp*roas/u.eff,adQ=adKnee(s,d,c),adLin=Math.min(adRaw*adQ,adCap),adOrders=sp>0?adLin+adSoft(adRaw*(1-adQ),Math.max(0,Math.min(adCap-adLin,adLin*.625))):0;
    // v3.5c: dp.gone = buyers who missed out earlier this month and bought elsewhere (set by the live feed, v35stock.js stkFlow35)
    // dp.pin = the orders the live feed already showed (set at the close, v35stock.js loFinish): the settlement sells exactly those
    const dem0=Math.round(organic+adOrders),gone=Math.min(dp.gone||0,dem0),sold=Math.min(dp.pin!=null?dp.pin:dem0-gone,p.stock),demand=Math.max(dem0,sold),lost=(dp.pin!=null&&sold<p.stock)?Math.min(gone,demand-sold):demand-sold,fill=demand?sold/demand:1;
    let bulk=0;if(c.bulk&&!tot.bulk&&p.stock-sold>=c.bulk){bulk=c.bulk;tot.bulk=bulk}
    const spent=sp*fill,rr=u.rr*c.rr,returns=Math.round(sold*rr),restock=Math.round(returns*(1-K.WO));
    const dmg=c.stockSale?Math.round(p.stock*c.stockSale):0;
    p.stock=p.stock-sold-bulk+restock-dmg;p.reviews+=sold-returns;p.age=(p.age||0)+on;
    const vxFee=pg.vx?Math.min(u.eff*K.VX,K.VXCAP):0;
    const bulkSales=bulk*u.eff*.9,dmgSales=dmg*u.eff*.5,netSales=(sold-returns)*u.eff+bulkSales+dmgSales;
    const fees=((sold-returns)*u.eff+dmgSales)*feeRate+(sold-returns)*vxFee+(sold+dmg)*(K.FIX+SETUP[s.setup].pack+(P.bulky||0)+c.perOrder+(pg.ri?K.RI:0));
    const tax=netSales*K.TAX,cogs=(sold-restock+bulk+dmg)*p.cost,retShip=returns*(pg.ri?0:s.retship*(s.mall?.5:1)),hold=p.stock*p.cost*K.HOLD*(skl(s,'fin')>=3?.5:1);
    const adOrd=demand?adOrders*sold/demand:0,contrib=u.contrib-c.perOrder-u.eff*c.feeAdd;
    const co=clamp(.04*Math.pow(ref/u.eff,.9)*rmult(s)/SETUP[s.setup].reach*(.6+.4*v)*convMult(s,p)*(pg.vx?1.12:1),.008,.2),ctr=clamp(.02*(.7+.3*v)*imprMult(p)*(pg.vx?1.15:1)*(.8+.2*lf),.004,.08);
    const clicks=sold>0?sold/co:0,impr=clicks/ctr;
    const row={key:p.key,price:u.eff,ref,sold,demand,lost,returns,organic,adOrders:adOrd,gmv:sold*u.eff+bulkSales+dmgSales,netSales,fees,tax,cogs,retShip,spend:spent,hold,fill,be:u.be,stock:p.stock,incoming:(p.incoming||[]).reduce((x,o)=>x+o.q,0),bulk,adProfit:adOrd*contrib-spent,impr,clicks,co,ctr,life:lf,season:P.season[mo-1]*tagB,on};
    rows.push(row);for(const k in tot)if(k!=='bulk')tot[k]+=row[k]||0;});
  // routine work (packing + chat) beyond staff/owner capacity -> freelancers
  const routine=routineDays(s,tot.sold);
  const overDays=overDaysFor(s,need,routine);
  const freelance=overDays*K.DAYRATE;
  const opex=s.opex+s.opexAdd,earlyFee0=0;
  const payout=tot.netSales-tot.fees-tot.tax-tot.retShip;
  let cashIn=s.pending+payout*.6,frozen=0,earlyFee=0;if(c.freeze){frozen=cashIn*c.freeze;cashIn-=frozen}
  let deferred=payout*.4;if(d.early&&deferred>0){earlyFee=deferred*K.EARLY*(skl(s,'fin')>=1?.5:1);cashIn+=deferred-earlyFee;deferred=0}
  // household tax refund at year end (revenue <= 1 billion VND/year is tax-free from 2026)
  s.yearRev+=tot.netSales;s.yearTax+=tot.tax;let taxRefund=0;
  if(mo===12){if(s.setup!=='brand'&&s.yearRev<=K.TAXFREE&&s.mode!=='story')taxRefund=s.yearTax;s.yearRev=0;s.yearTax=0}
  const gross=tot.netSales-tot.fees-tot.tax-tot.cogs-tot.retShip;
  const profit=gross-tot.spend-tot.hold-opex-c.extra-liqLoss-(s.addCost||0)-earlyFee-buyFee-freelance-studio-course-wpLoss+taxRefund;
  s.pending=deferred+frozen;s.cash+=cashIn-tot.spend-tot.hold-opex-c.extra-freelance+taxRefund-wpCash;
  // wrong-price honored orders: product sold at 10% of price (cash in through payout already excluded; cost recognised here)
  const fill=tot.demand?tot.sold/tot.demand:1;
  s.rating=clamp(Math.round(s.rating+(tot.demand===0?-2:fill<.5?-3:fill<.8?-1:2)+c.rating+(skl(s,'care')>=1?1:0)),0,100);
  s.pen=Math.max(0,s.pen+c.pen);
  // apply delayed effects of this month's actions (they show next month)
  s.prods.forEach(p=>{p.seo=Math.max(p.seoNext||0,(p.seo||0)*(skl(s,'list')>=3?.97:.9));p.seoNext=0;if(p.photoNext){p.photo=p.photoNext;p.photoNext=0}p.vid=Math.min(1.5,(p.vid||0)*.6+(p.vidAdd||0));p.vidAdd=0});
  if(fo.list)s.prods.forEach(p=>{p.seo=Math.max(p.seo,1);p.photo=Math.max(p.photo||0,skl(s,'list')>=2?2:1)});if(fo.media)s.prods.forEach(p=>{p.vid=Math.min(1.5,(p.vid||0)+.35)});
  const sp0=s.sp||0;if(fo.learn)s.sp=(s.sp||0)+2;if(a.course)s.sp=(s.sp||0)+2;
  {const x=s.xp||(s.xp={}),prac=k=>{x[k]=(x[k]||0)+1;if(x[k]%4===0)s.sp=(s.sp||0)+1};
   if(fo.list||d.prods.some(o=>o&&(o.seo||o.photo)))prac('list');if(fo.media||a.live||d.prods.some(o=>o&&o.video))prac('content');if(fo.care||a.care)prac('care');
   if(d.budget>0&&tot.spend>0)prac('ads');if(d.prods.some(o=>o&&(o.delta>=100||(o.delta>0&&o.ch&&o.ch!=='local'))))prac('ops');if(a.nego||d.early)prac('fin')}
  const spGain=(s.sp||0)-sp0;if(a.nego)s.negoUntil=m+6;if(a.check){}
  let mallRes=null;if(a.mall&&canMall(s)){s.mall=true;mallRes='ok'}
  if(moy(m)%3===0)s.pen=Math.max(0,s.pen-3);// quarterly partial reset
  s.lastBudget=(d.adMid&&d.adMid.lOn&&(d.adMid.lf||0)>.5?adStartB(d):adRateOf(d))*c.adMult;// a learning phase started in the second half isn't finished: next month still compares with the old rate
  s.lastAdT=d.adT||'auto';s.lastRoi=d.roi;s.lastSold=tot.sold;s.addDays=0;
  const rec={vx:pg.vx,ri:pg.ri,early:!!d.early,m,camp:camp?camp[0]:null,join,disc:join?d.disc:0,budget:d.budget,roi:d.roi,adT:d.adT||'auto',...tot,opex,extra:c.extra+buyFee+studio+course,liqLoss,liqCash,addCost:s.addCost||0,earlyFee,freelance,overDays,needDays:need,availDays:avail,routine,
    spGain,wpLoss,wpOrders,wpCancel,taxRefund,adsChanged,arrived,profit,cashIn,buyCost,frozen,cash:s.cash,pending:s.pending,rating:s.rating,pen:s.pen,mall:s.mall,mallRes,drift:dr,rows,miniNote,
    event:ev?{id:ev.id,choice:ev.choice,res:ev.res,policy:ev.policy}:null,mini:mg||null};
  rec.roasAct=tot.spend?tot.adOrders*(tot.gmv/Math.max(1,tot.sold))/tot.spend:0;
  s.addCost=0;s.hist.push(rec);s.month++;
  if(s.cash<0)s.over='bankrupt';else if(s.month>s.months)s.over='done';else begin(s);
  if(!s.over&&moy(s.month)===1&&taxRefund>0){}
  return rec;}
function equity(s){return s.cash+s.pending+s.prods.reduce((a,p)=>a+p.stock*p.cost*K.LIQ+(p.incoming||[]).reduce((x,o)=>x+o.q*o.uc*K.LIQ,0),0)}
function score(s){return(equity(s)-s.start)/(s.hist.length||1)/s.opex}
const GRADE={12:[.7,.35,.08,-.2],24:[1.1,.6,.25,0]};
function grade(s){if(s.over==='bankrupt')return'F';const a=score(s),t=GRADE[s.months]||GRADE[12];return a>=t[0]?'A':a>=t[1]?'B':a>=t[2]?'C':a>=t[3]?'D':'F'}
// what-if: same seed + logged decisions with one change
function replay(s0,variant){
  const s=newGame({seed:s0.seed,name:s0.name,setup:s0.setup,start:s0.start,months:s0.months,first:s0.first,mode:s0.mode,my:s0.my,opex:s0.opex0});
  for(const L of s0.dlog){
    if(s.over)break;
    for(const o of s0.ops.filter(o=>o.m===L.m)){if(o.t==='add')addProduct(s,o.key);else if(o.t==='retire')retireProduct(s,o.i);else if(o.t==='skill')buySkill(s,o.k);else if(o.t==='hire'||o.t==='fire')hire(s,o.t==='hire');else if(o.t==='goal')s.sp=(s.sp||0)+1}
    const d=JSON.parse(JSON.stringify(L.d));while(d.prods.length<s.prods.length)d.prods.push({price:PROD[s.prods[d.prods.length].key].ref,delta:0,ads:2,ch:'local'});
    const e=s.ev[s.month],o=s0.ev[L.m];let ch=e&&o&&e.id===o.id?(L.choice??0):0;
    if(s0.mini[L.m])s.mini[s.month]=Object.assign({},s0.mini[L.m]);
    if(variant==='noAds')d.budget=0;
    if(variant==='noSales')d.join=false;
    if(variant==='roi')d.roi=Math.min(20,d.roi+2);
    if(variant==='noProg'){d.vx=false;d.ri=false}
    if(variant==='price')d.prods.forEach(p=>p.price=Math.round(p.price*1.05/1000)*1000);
    if(variant==='noGrow'){d.prods.forEach(p=>{p.seo=false;p.photo=null;p.video=0});d.acts={};d.focus={}}
    if(variant==='alt'&&e&&!e.policy)ch=EVENTS[e.id].ch.length>1?(ch===0?1:0):0;
    if(e&&!e.policy)choose(s,ch);
    play(s,d);}
  return s;}
/*END*/
