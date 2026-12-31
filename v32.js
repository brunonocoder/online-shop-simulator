// ===== v3.2: readable inputs, phone notifications, skip or hire for mini-games =====
// ---------- 1. text boxes: dark ink on paper (the risograph theme left typed text white) ----------
document.head.insertAdjacentHTML('beforeend',`<style>input[type=text],input:not([type]),input[type=search],input[type=number],textarea,select{color:#2b1d16!important;background:#fffaf0!important;caret-color:#d8342c;-webkit-text-fill-color:#2b1d16}
input::placeholder,textarea::placeholder{color:#8a7d6c!important;-webkit-text-fill-color:#8a7d6c}input::selection,textarea::selection{background:#f6ce4a;color:#2b1d16}
#mgcv{width:min(400px,88vw,46vh)!important}
#phoneb{position:relative}#phoneb em.phbadge{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#d8342c;color:#fff;font-style:normal;font-size:11px;line-height:18px;border:2px solid #2b1d16;box-sizing:border-box}
#phoneb.ring{animation:phring .6s ease 3}@keyframes phring{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(6deg)}}
.mgalt{display:flex;flex-direction:column;gap:6px;margin-top:6px}.mgalt button{font-size:13px}.mgalt small{display:block;opacity:.8;font-size:11px}</style>`);
// ---------- 2. phone notifications: a badge on the phone button, a ring and a toast when something new arrives ----------
const PNT={vi:{mail:n=>`📱 Có ${n} email mới trong điện thoại.`,forum:'📱 Hội Seller: có người trả lời câu hỏi của bạn.',ex:n=>`📱 Kênh Bán: ${n} việc cần xử lý.`,am:'📱 Account Manager của sàn vừa nhắn cho bạn.',open:'Mở điện thoại'},
 en:{mail:n=>`📱 ${n} new email${n>1?'s':''} on your phone.`,forum:'📱 Seller forum: someone answered your question.',ex:n=>`📱 Seller Hub: ${n} thing${n>1?'s':''} to handle.`,am:'📱 Your marketplace account manager sent you a message.',open:'Open phone'}};
function phCounts(){if(!S||!G)return{mail:0,ex:0,forum:0,am:0};let mail=0,ex=0,forum=0,am=0;try{mail=mailUnread()||0}catch(e){}try{const L=LIVEON()?LOs():null;ex=L?L.ex.length:0}catch(e){}
  try{const F=S.fo;forum=F&&F.q&&(F.q.m<G.month||dayUsed()>=F.q.u+.99)&&F.q.seen!==1?1:0}catch(e){}am=S.am&&!S.am.intro?1:0;return{mail,ex,forum,am}}
let PHC0=null,PHEXT=0;
function phNotify(){const b=$('phoneb');if(!b||!S||!G)return;const c=phCounts(),n=c.mail+c.ex+c.forum+c.am;let em=b.querySelector('em.phbadge');
  if(n>0){if(!em){em=document.createElement('em');em.className='phbadge';b.appendChild(em)}em.textContent=n>9?'9+':String(n)}else if(em)em.remove();
  if(PHC0&&S.stage==='day'){const t=PNT[LANG]||PNT.vi,news=[];if(c.mail>PHC0.mail)news.push(t.mail(c.mail));if(c.forum>PHC0.forum)news.push(t.forum);if(c.am>PHC0.am)news.push(t.am);
   // order exceptions come often: ring for them, but toast at most once a game day
   const exNew=c.ex>PHC0.ex;if(exNew&&PHEXT!==wkIdx()&&c.ex>=1){PHEXT=wkIdx();news.push(t.ex(c.ex))}
   if(news.length||exNew){b.classList.remove('ring');void b.offsetWidth;b.classList.add('ring');try{sfx('chime')}catch(e){}try{if(navigator.vibrate&&TOUCH)navigator.vibrate(40)}catch(e){}}
   if(news.length&&!UI)toast(news.join(' '))}
  PHC0=c}
setInterval(()=>{try{phNotify()}catch(e){}},1200);
// ---------- 3. mini-games: skip once you know it, or hire someone ----------
// "Làm nhanh" unlocks after 3 plays of a game and gives 90% of your recent average; "Thuê người" costs money and gives a fixed, decent result.
const MGK={pack:{fn:'rhythmGame',hire:120000,hs:.74,who:{vi:'Thuê bạn sinh viên gói phụ',en:'Hire a student to pack'}},run:{fn:'runGame',hire:60000,hs:.7,who:{vi:'Thuê xe ôm giao giúp',en:'Pay a bike taxi to deliver'}},
 stack:{fn:'stackGame',hire:80000,hs:.74,who:{vi:'Thuê người xếp kho',en:'Hire someone to stack the stock'}},flap:{fn:'flapGame',hire:50000,hs:.6,who:{vi:'Nhờ người chạy giúp',en:'Pay someone to run it'}},
 photo:{fn:'photoGame',hire:350000,hs:.82,who:{vi:'Thuê thợ chụp ở Studio Ảnh',en:'Hire the photographer at the studio'}},seo:{fn:'seoGame',hire:200000,hs:.74,who:{vi:'Thuê dịch vụ viết tiêu đề',en:'Pay a listing copywriter'}},
 live:{fn:'liveGame',hire:800000,hs:.7,who:{vi:'Thuê host livestream',en:'Hire a livestream host'}},qc:{fn:'qcGame',hire:150000,hs:.8,who:{vi:'Nhờ chị Út kiểm hàng',en:'Ask Út to check the stock'}}};
const MGT={vi:{skip:(s)=>`⏩ Làm nhanh (khoảng ${s} điểm)`,skipN:'Theo kết quả trung bình 3 lần gần nhất của bạn, trừ 10%.',lock:n=>`⏩ Làm nhanh: chơi thêm ${n} lần để mở`,hire:(w,c,s)=>`👤 ${w}: ${c} (khoảng ${s} điểm)`,hireN:'Không cần chơi. Tốn tiền, kết quả ổn định.',done:(s)=>`Xong! Kết quả: ${s} điểm.`,noCash:'Không đủ tiền để thuê.'},
 en:{skip:(s)=>`⏩ Quick finish (about ${s} pts)`,skipN:'Based on your last 3 results, minus 10%.',lock:n=>`⏩ Quick finish: play ${n} more time${n>1?'s':''} to unlock`,hire:(w,c,s)=>`👤 ${w}: ${c} (about ${s} pts)`,hireN:'No playing needed. Costs money, steady result.',done:(s)=>`Done! Result: ${s} pts.`,noCash:'Not enough cash to hire.'}};
let CURG=null;
function mgHist(k){const h=S.mgH||(S.mgH={});return h[k]||(h[k]=[])}
function mgSkipScore(k){const h=mgHist(k).slice(-3);if(h.length<3)return null;return Math.max(0,Math.min(1,h.reduce((a,b)=>a+b,0)/h.length*.9))}
// apply a game's own effects for a given score (the games that change state inside before calling done)
const MGFX={photo:(sc,a)=>{const p=G.prods[a[0]]||P0();p.photo=Math.max(p.photo||0,Math.round(sc*2*100)/100);S.d.photo=(S.d.photo||0)+1},
 seo:(sc,a)=>{const p=G.prods[a[0]]||P0();p.seo=Math.max(p.seo||0,.6+.6*sc);S.d.list=(S.d.list||0)+1;if(!D.focus.list)D.focus.list=1;if(S.q==='list')S.q='pack'},
 live:(sc)=>{D.acts.live=1;S.d.live=(S.d.live||0)+1;G.mods.push({until:G.month,org:.9+.18*sc});if(S.q==='b99')S.q='free'},
 qc:(sc)=>{S.d.qc=1;G.mods.push({until:G.month,rr:1-.45*sc});if(sc>=.75)G.rating=Math.min(100,G.rating+1)}};
const MGDONE={run:(sc,done)=>done(sc,Math.round(sc*18),0),flap:(sc,done)=>done(sc,Math.round(sc*22))};
for(const k in MGK){const name=MGK[k].fn,orig=window[name];if(typeof orig!=='function')continue;
  window[name]=function(){const a=[...arguments],di=a.length-1,done=a[di];a[di]=function(sc){try{if(typeof sc==='number')mgHist(k).push(Math.round(sc*100)/100)}catch(e){}return done&&done.apply(this,arguments)};CURG={k,args:a.slice(0,di),done};return orig.apply(this,a)}}
{const _ms=mgShell;mgShell=function(){const o=_ms.apply(this,arguments),g=CURG;CURG=null;if(!g||!S||!G)return o;try{const t=MGT[LANG]||MGT.vi,m=MGK[g.k],sk=mgSkipScore(g.k),left=3-mgHist(g.k).length,hs=Math.round(m.hs*100);
   const box=document.createElement('div');box.className='mgalt';
   box.innerHTML=(sk!==null?`<button id="mgSkip">${t.skip(Math.round(sk*100))}<small>${t.skipN}</small></button>`:`<button disabled>${t.lock(Math.max(1,left))}</button>`)+`<button id="mgHire" ${G.cash-estBuy()<m.hire?'disabled':''}>${t.hire(m.who[LANG]||m.who.vi,money(m.hire),hs)}<small>${t.hireN}</small></button>`;
   const go=o.querySelector('#mgGo');go.after(box);
   const finish=(sc,paid)=>{o.remove();UI=false;if(paid)G.cash-=paid;if(MGFX[g.k])MGFX[g.k](sc,g.args);if(!paid)mgHist(g.k).push(Math.round(sc*100)/100);sfx(sc>=.7?'win':'good');toast(t.done(Math.round(sc*100)));const d=g.done||(()=>{});if(MGDONE[g.k])MGDONE[g.k](sc,d);else d(sc);hud();save()};
   const s=box.querySelector('#mgSkip');if(s)s.onclick=()=>finish(sk,0);
   box.querySelector('#mgHire').onclick=()=>{if(G.cash-estBuy()<m.hire){toast(t.noCash);return}finish(m.hs,m.hire)};
   go.addEventListener('click',()=>box.remove())}catch(e){console.error(e)}return o}}
