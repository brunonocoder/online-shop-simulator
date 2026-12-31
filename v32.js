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
// Balance (Gemini review, 1 Jan 2027): hiring buys back your TIME (the slot is refunded; a host saves 1 of the 2 live slots),
// once per task per week; quick finish is 80% of your last 3, capped at 75, and never earns the manual-play bonuses. Prices scale with shop tier.
const MGK={pack:{fn:'rhythmGame',hire:180000,hs:.78,slot:1,who:{vi:'Gọi bạn sinh viên gói phụ 1 ca',en:'Call in a student packer for a shift'}},run:{fn:'runGame',hire:120000,hs:.76,slot:1,who:{vi:'Thuê xe chạy gom hàng',en:'Book a batch delivery runner'}},
 stack:{fn:'stackGame',hire:100000,hs:.76,slot:1,who:{vi:'Thuê người xếp kho',en:'Hire someone to stack the stock'}},flap:{fn:'flapGame',hire:80000,hs:.55,slot:1,who:{vi:'Nhờ người chạy giúp',en:'Pay someone to run it'}},
 photo:{fn:'photoGame',hire:600000,hs:.84,slot:1,who:{vi:'Gửi mẫu cho thợ ở Studio Ảnh (mai lấy ảnh)',en:'Send a sample to the studio photographer (photos tomorrow)'}},seo:{fn:'seoGame',hire:300000,hs:.8,slot:1,who:{vi:'Thuê người viết tiêu đề chuẩn, không dính từ cấm',en:'Pay a copywriter for a safe, clean title'}},
 live:{fn:'liveGame',hire:750000,hs:.78,slot:1,who:{vi:'Thuê host lên sóng (bạn vẫn lo hàng, mã giảm)',en:'Hire a host (you still prep stock and vouchers)'}},qc:{fn:'qcGame',hire:160000,hs:.82,slot:1,who:{vi:'Nhờ chị Út kiểm hàng',en:'Ask Út to check the stock'}}};
const MGT={vi:{skip:(s)=>`⏩ Tự làm nhanh (khoảng ${s} điểm)`,skipN:'80% kết quả trung bình 3 lần gần nhất, tối đa 75. Không có thưởng như khi tự chơi.',lock:n=>`⏩ Tự làm nhanh: chơi thêm ${n} lần để mở`,hire:(w,c,s)=>`👤 ${w}: ${c} (khoảng ${s} điểm)`,hireN:'Không tốn thời gian của bạn (hoàn lại ô thời gian). Mỗi việc thuê 1 lần/tuần.',hireUsed:'👤 Tuần này đã thuê người cho việc này rồi.',done:(s)=>`Xong! Kết quả: ${s} điểm.`,doneH:(s)=>`Đã thuê xong, bạn được trả lại thời gian. Kết quả: ${s} điểm.`,noCash:'Không đủ tiền để thuê.'},
 en:{skip:(s)=>`⏩ Quick finish (about ${s} pts)`,skipN:'80% of your last-3 average, max 75. No manual-play bonuses.',lock:n=>`⏩ Quick finish: play ${n} more time${n>1?'s':''} to unlock`,hire:(w,c,s)=>`👤 ${w}: ${c} (about ${s} pts)`,hireN:'Saves your time (the slot is refunded). One hire per task per week.',hireUsed:'👤 You already hired help for this task this week.',done:(s)=>`Done! Result: ${s} pts.`,doneH:(s)=>`Hired help finished it and you got your time back. Result: ${s} pts.`,noCash:'Not enough cash to hire.'}};
const hireCost=k=>Math.round(MGK[k].hire*[1,2.2,4.5][Math.min(2,typeof tierOf==='function'?tierOf():0)]/10000)*10000;
let CURG=null;
{const _u=use;use=function(n){const r=_u.apply(this,arguments);if(r)window.LASTUSE={t:performance.now(),n:n||1};return r}}
function mgHist(k){const h=S.mgH||(S.mgH={});return h[k]||(h[k]=[])}
function mgSkipScore(k){const h=mgHist(k).slice(-3);if(h.length<3)return null;return Math.max(0,Math.min(.75,h.reduce((a,b)=>a+b,0)/h.length*.8))}
// apply a game's own effects for a given score (the games that change state inside before calling done)
const MGFX={photo:(sc,a)=>{const p=G.prods[a[0]]||P0();p.photo=Math.max(p.photo||0,Math.round(sc*2*100)/100);S.d.photo=(S.d.photo||0)+1},
 seo:(sc,a)=>{const p=G.prods[a[0]]||P0();p.seo=Math.max(p.seo||0,.6+.6*sc);S.d.list=(S.d.list||0)+1;if(!D.focus.list)D.focus.list=1;if(S.q==='list')S.q='pack'},
 live:(sc)=>{D.acts.live=1;S.d.live=(S.d.live||0)+1;G.mods.push({until:G.month,org:.9+.18*sc});if(S.q==='b99')S.q='free'},
 qc:(sc)=>{S.d.qc=1;G.mods.push({until:G.month,rr:1-.45*sc})}};
const MGDONE={run:(sc,done)=>done(sc,Math.round(sc*18),0),flap:(sc,done,paid)=>done(sc,paid?0:Math.round(sc*22))};
for(const k in MGK){const name=MGK[k].fn,orig=window[name];if(typeof orig!=='function')continue;
  window[name]=function(){const a=[...arguments],di=a.length-1,done=a[di];a[di]=function(sc){try{if(typeof sc==='number')mgHist(k).push(Math.round(sc*100)/100)}catch(e){}return done&&done.apply(this,arguments)};CURG={k,args:a.slice(0,di),done};return orig.apply(this,a)}}
{const _ms=mgShell;mgShell=function(){const o=_ms.apply(this,arguments),g=CURG;CURG=null;if(!g||!S||!G)return o;try{const t=MGT[LANG]||MGT.vi,m=MGK[g.k],sk=mgSkipScore(g.k),left=3-mgHist(g.k).length,hs=Math.round(m.hs*100);
   const box=document.createElement('div');box.className='mgalt';
   const hk=(S.mgHireW||(S.mgHireW={})),hired=hk[g.k]===wkIdx(),cost=hireCost(g.k);
   box.innerHTML=(sk!==null?`<button id="mgSkip">${t.skip(Math.round(sk*100))}<small>${t.skipN}</small></button>`:`<button disabled>${t.lock(Math.max(1,left))}</button>`)+(hired?`<button disabled>${t.hireUsed}</button>`:`<button id="mgHire" ${G.cash-estBuy()<cost?'disabled':''}>${t.hire(m.who[LANG]||m.who.vi,money(cost),hs)}<small>${t.hireN}</small></button>`);
   const go=o.querySelector('#mgGo');go.after(box);
   const finish=(sc,paid)=>{o.remove();UI=false;if(paid){G.cash-=paid;hk[g.k]=wkIdx();const lu=window.LASTUSE;if(lu&&performance.now()-lu.t<4000)S.slots=Math.min((S.maxS||6),S.slots+Math.min(m.slot||1,lu.n))}if(MGFX[g.k])MGFX[g.k](sc,g.args);sfx(sc>=.7?'win':'good');toast(paid?t.doneH(Math.round(sc*100)):t.done(Math.round(sc*100)));const d=g.done||(()=>{});if(MGDONE[g.k])MGDONE[g.k](sc,d,paid);else d(sc);hud();save()};
   const s=box.querySelector('#mgSkip');if(s)s.onclick=()=>finish(sk,0);
   const hb=box.querySelector('#mgHire');if(hb)hb.onclick=()=>{if(G.cash-estBuy()<cost){toast(t.noCash);return}finish(m.hs,cost)};
   go.addEventListener('click',()=>box.remove())}catch(e){console.error(e)}return o}}
