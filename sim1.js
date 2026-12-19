const DEBT=+process.env.DEBT||100e6;
const fs=require('fs');eval(fs.readFileSync('engine1.js','utf8')+';MO0=4;STORYD=+process.env.SD||1;globalThis.E={newGame,play,unit,refPrice,unitCost,moy,CAMP,PROD,MODE,SETUP};');
function run(seed,{ads=1,roiK=1.3,video=1,live=0,rev0=0,reach=null}){const G=E.newGame({seed,name:'x',setup:'home',start:100e6,months:12,first:'sunscreen',mode:'story'});if(rev0)G.prods[0].reviews=rev0;if(+process.env.OPEX)G.opex=+process.env.OPEX;if(reach)E.SETUP.home.reach=reach;
  let paid=false,minCash=1e18;const L=[0,1e6,2e6,4e6];
  for(let m=1;m<=12&&!G.over;m++){if(m===4&&process.env.MINH)G.opexAdd+=+process.env.MINH;const p=G.prods[0],ref=E.refPrice(G,p),be=E.unit(G,p,ref,0,false,{}).be,last=G.hist[G.hist.length-1],sold=last?last.sold:40;
    const want=Math.max(0,Math.round(sold*1.3+20-p.stock));
    const D={prods:[{key:p.key,price:ref,delta:want,ch:'local',ads:2,seo:true,photo:null,video:video>1?1:0}],budget:L[ads],roi:Math.min(20,Math.ceil(be*roiK*2)/2),join:!!E.CAMP[E.moy(G.month)],disc:.15,acts:{live:!!live,care:!!(process.env.MINH&&m>=4)},focus:{list:1,media:video?1:0}};
    E.play(G,D);if(E.moy(G.month-1)===2&&G.cash>=DEBT&&!paid){G.cash-=DEBT;paid=true}minCash=Math.min(minCash,G.cash)}
  const tot=G.hist.reduce((a,h)=>a+h.profit,0),ord=G.hist.reduce((a,h)=>a+h.sold,0);return{tot,ord,paid,cash:G.cash,last:G.hist[G.hist.length-1].sold,m1:G.hist[0].sold,m6:G.hist[5].sold,m7:G.hist[6].sold}}
const cfgs=process.argv[2]?JSON.parse(process.argv[2]):[{ads:0},{ads:1},{ads:2},{ads:3},{ads:2,live:1},{ads:2,video:2},{ads:2,rev0:60}];
for(const c of cfgs){let r=[];for(let s=1;s<=30;s++)r.push(run(s*7919,c));const avg=k=>r.reduce((a,x)=>a+x[k],0)/r.length;
  console.log(JSON.stringify(c),'profit',(avg('tot')/1e6).toFixed(1),'orders',avg('ord').toFixed(0),'last',avg('last').toFixed(0),'m1/m6/m7',avg('m1').toFixed(0)+'/'+avg('m6').toFixed(0)+'/'+avg('m7').toFixed(0),'paid',r.filter(x=>x.paid).length+'/30','cash',(avg('cash')/1e6).toFixed(1))}
