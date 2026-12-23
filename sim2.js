// Tier ladder simulator: stay small vs upgrade to shop (and brand) at given months.
const fs=require('fs');eval(fs.readFileSync('engine1.js','utf8')+';MO0=4;STORYD=1.5;globalThis.E={newGame,play,unit,refPrice,moy,CAMP,PROD,SETUP,addProduct,canMall};');
const A=JSON.parse(process.argv[2]||'{}');
const CAP={home:+(A.capH||450),shop:+(A.capS||1800),brand:+(A.capB||6000)};const SHOPX=A.shopX||20e6,SHOPC=A.shopC||30e6,BRANDX=A.brandX||100e6,BRANDC=A.brandC||150e6;
function run(seed,c){const G=E.newGame({seed,name:'x',setup:'home',start:100e6,months:c.months||12,first:'sunscreen',mode:'story'});G.opex=3e6;G.prods[0].reviews=20;
  let paid=false,minCash=1e18,hist=[];const L=[0,1e6,2e6,4e6,8e6,16e6];
  for(let m=1;m<=(c.months||12)&&!G.over;m++){
    if(m===4){G.opexAdd+=1.5e6;E.addProduct(G,'micellar')}if(m===7)E.addProduct(G,'liptint');
    if(c.shop===m&&G.setup==='home'){G.setup='shop';G.opex=SHOPX;G.slots=6;G.cash-=SHOPC;E.addProduct(G,'serum')}
    if(c.brand===m&&G.setup==='shop'){G.setup='brand';G.opex=BRANDX;G.slots=10;G.cash-=BRANDC}
    const lvl=G.setup==='home'?c.ads:G.setup==='shop'?(c.adsS??c.ads+1):(c.adsB??c.ads+2);
    const D={prods:G.prods.map(p=>{const ref=E.refPrice(G,p),be=E.unit(G,p,ref,0,false,{}).be,last=G.hist[G.hist.length-1],sold=last?(last.rows?.find?.(r=>r.key===p.key)?.sold??last.sold/G.prods.length):40;
      return{key:p.key,price:ref,delta:Math.max(0,Math.round(Math.min(sold*1.3+20,CAP[G.setup]*1.05/G.prods.length)-p.stock)),ch:'local',ads:2,seo:true,photo:null,video:1}}),
      budget:L[lvl],roi:3,join:!!E.CAMP[E.moy(G.month)],disc:.15,acts:{live:true,care:true,mall:G.setup==='brand'&&E.canMall(G)},focus:{list:1,media:1}};
    const cap=CAP[G.setup],tot0=D.prods.reduce((a,p)=>a+p.delta,0);
    const r=E.play(G,D);const sold=G.hist[G.hist.length-1].sold,late=Math.max(0,sold-cap);if(late>0)G.rating=Math.max(0,G.rating-Math.min(8,Math.ceil(late/25)));hist.push({sold:r.sold??G.hist[G.hist.length-1].sold,profit:G.hist[G.hist.length-1].profit,cash:G.cash,setup:G.setup,mall:G.mall});
    if(E.moy(G.month-1)===2&&G.cash>=100e6&&!paid&&G.month<=13){G.cash-=100e6;paid=true}minCash=Math.min(minCash,G.cash)}
  if(!paid&&G.cash>=100e6){G.cash-=100e6;paid='late'}
  return{paid,cash:G.cash,minCash,hist,mall:G.mall,rating:G.rating,pen:G.pen,np:G.prods.length}}
const cfgs=A.cfgs||[{ads:1},{ads:1,shop:6},{ads:1,shop:8},{ads:1,shop:11},{ads:1,months:24},{ads:1,shop:8,months:24},{ads:1,shop:8,brand:16,months:24},{ads:1,shop:11,brand:18,months:24}];
for(const c of cfgs){const R=[];for(let s=1;s<=30;s++)R.push(run(s*7919,c));const N=R.length,av=f=>R.reduce((a,x)=>a+f(x),0)/N;
  const mo=k=>av(x=>x.hist[k]?x.hist[k].sold:0).toFixed(0);
  console.log(JSON.stringify(c).padEnd(48),'paid',R.filter(x=>x.paid===true).length+'/'+R.filter(x=>x.paid).length,'endCash',(av(x=>x.cash)/1e6).toFixed(0)+'M','minCash',(av(x=>x.minCash)/1e6).toFixed(0)+'M','broke',R.filter(x=>x.minCash<0).length,
   'mall',R.filter(x=>x.mall).length,'rating',av(x=>x.rating).toFixed(0),'pen',av(x=>x.pen).toFixed(1),'np',av(x=>x.np).toFixed(1),'orders m3/6/9/12/18/24',[2,5,8,11,17,23].map(mo).join('/'))}
