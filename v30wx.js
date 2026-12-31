// ===== v3.0 weather and logistics: rainy-season pickups, storms in buyers' provinces, street floods =====
const WXT3={vi:{flood:'🌊 Đường trước nhà ngập tới bánh xe. Shipper khó vô hẻm.',floodQ:'Đường ngập rồi. Tuần này tính sao?',
   fOpen:'Vẫn mở shop bình thường (shipper có thể bỏ qua hẻm)',fPre:'Chuyển sang hàng đặt trước (giao chậm hơn, đơn ít hơn, không bị trễ)',fVac:'Bật chế độ tạm nghỉ (không nhận đơn mới, mất đà xếp hạng)',fCarry:'Thuê xe ba gác chở hàng ra đầu đường (₫80k)',
   notice:'📸 Phường dán thông báo ngập. Bạn chụp lại làm bằng chứng.',noNotice:'Phường chưa ra thông báo nào cho khu mình.',
   bulletin:'📢 Sàn ra bản tin vận hành: tỉnh bị bão được gia hạn giao hàng, không tính trễ.',noBull:'📢 Sàn chưa ra bản tin cho đợt bão này: giao trễ vẫn bị tính.',
   stormHit:n=>`🌀 Bão làm chậm ${n} đơn đi miền Trung/Bắc: vài khách huỷ, vài kiện hoàn về ẩm.`,rainSlow:n=>`🌧 Mưa chiều, shipper chạy chậm: ${n} đơn lỡ chuyến.`,floodMiss:n=>`🌊 Hẻm ngập, shipper bỏ qua: ${n} đơn kẹt lại.`,
   vacOn:'🏖 Shop đang tạm nghỉ tuần này.',vacAfter:'📉 Sau tuần tạm nghỉ, shop tụt hạng tìm kiếm. Mất 1–2 tuần mới lấy lại đà.',backlog:'📦 Kho trung chuyển còn ùn sau bão: tuần này đơn đi xa vẫn chậm, dù sàn đã hết gia hạn.'},
 en:{flood:'🌊 The street outside is flooded to the wheel rims. Couriers struggle to get into the alley.',floodQ:'The street is flooded. What do you do this week?',
   fOpen:'Stay open as normal (couriers may skip the alley)',fPre:'Switch to pre-order (slower, fewer orders, nothing counts as late)',fVac:'Turn on vacation mode (no new orders, lose ranking momentum)',fCarry:'Hire a cargo trike to take parcels to the main road (₫80k)',
   notice:'📸 The ward posted a flood notice. You take a photo as evidence.',noNotice:'The ward hasn\'t posted a notice for your area.',
   bulletin:'📢 The platform posted an operations bulletin: storm provinces get extra delivery time, nothing counts as late.',noBull:'📢 No platform bulletin for this storm yet: late shipments still count.',
   stormHit:n=>`🌀 The storm delays ${n} orders to central/northern provinces: a few buyers cancel, a few parcels come back damp.`,rainSlow:n=>`🌧 Afternoon rain slows the courier: ${n} orders miss the pickup.`,floodMiss:n=>`🌊 Flooded alley, the courier skipped it: ${n} orders stuck.`,
   vacOn:'🏖 Your shop is on vacation this week.',vacAfter:'📉 After the vacation week your shop slid down search. It takes 1–2 weeks to recover.',backlog:'📦 Hubs are still backed up after the storm: distant orders stay slow this week, even though the waiver has ended.'}};
const WX3=()=>WXT3[LANG]||WXT3.vi;
function wkFlood(wk){if(!G||WPM()===1)return false;const c=cal(),w=wk||WK();return wkWx(w).rain&&[8,9,10,11].includes(c)&&hsh('fl'+G.month,w)<.35}
const wkDeclared=()=>hsh('bl'+G.month,WK())<.55;
// at the end of each week (and the last week before the month closes) the weather hits this week's orders
function wxWeekEnd(){const L=LOs();if(!L||WPM()===1)return;const a0=S.wA0||{arr:0},arrW=Math.max(0,L.arr-(a0.arr||0)),x=wkWx(),t=WX3(),n=WPM();if(!arrW)return;
  let miss=0;
  if(x.rain&&!wkFlood()&&(S.hearts.tung||0)<3&&!S.flags.tungLoyal){const m=Math.round(arrW*.08);if(m>0){miss+=m;tick(t.rainSlow(m),'w')}}
  if(wkFlood()&&S.floodC==='open'){const m=Math.round(arrW*.4);miss+=m;S.noPickW=1;tick(t.floodMiss(m),'w')}
  if(x.storm){const hit=Math.round(arrW*.25),can=Math.round(hit*.15);L.bcan+=can;G.mods.push({until:G.month,rr:1+.12/n,wx:1});if(!wkDeclared())G.rating=Math.max(0,G.rating-1);else S.waivedW=1;S.stormLast=wkIdx();tick(t.stormHit(hit),'w')}
  if(S.floodC==='pre'||S.floodC==='vac')S.waivedW=1;
  if(miss){L.lw=(L.lw||0)+miss;L.late1=(L.late1||0)+miss}}
weekEndHooks.push(wxWeekEnd);
{const _c=closeMonthR;closeMonthR=function(){if(S.stage==='closed')return afterClose(S.closedM||G.month-1);if(WPM()>1&&WK()>=WPM()&&S.stage!=='closed'&&S.wxEndM!==G.month){S.wxEndM=G.month;try{loTick(true);wxWeekEnd()}catch(e){console.error(e)}}return _c.apply(this,arguments)}}
// start of each week: storm bulletin, backlog after a storm, flood decision
function wxWeekStart(){const t=WX3(),x=wkWx();S.floodC='';S.floodAsk=0;
  if(x.storm)setTimeout(()=>tick(wkDeclared()?t.bulletin:t.noBull,'w'),3000);
  if(S.stormLast&&wkIdx()-S.stormLast===1&&!x.storm){G.mods.push({until:G.month,rr:1+.06/WPM(),wx:1});setTimeout(()=>tick(t.backlog,'w'),3600)}
  if(S.vacW&&wkIdx()-S.vacW>=1&&wkIdx()-S.vacW<=2){G.mods.push({until:G.month,org:1-.1/WPM(),wx:1});if(wkIdx()-S.vacW===1)setTimeout(()=>tick(t.vacAfter,'w'),4200)}}
weekHooks.push(()=>{try{wxWeekStart()}catch(e){console.error(e)}});
{const _n=nextMonth;nextMonth=function(){const r=_n.apply(this,arguments);try{wxWeekStart()}catch(e){}return r}}
function floodAsk(){const t=WX3(),f=c=>()=>{S.floodC=c;const n=WPM();if(c==='pre')G.mods.push({until:G.month,org:1-.2/n,wx:1});if(c==='vac'){G.mods.push({until:G.month,org:1-1/n*.9,wx:1});S.vacW=wkIdx();toast(t.vacOn)}if(c==='carry'){G.cash-=80000;S.floodC='carry';evGet('hand')}
   if(hsh('nt'+G.month,WK())<.6){evGet('notice');setTimeout(()=>tick(t.notice,'p'),600)}else setTimeout(()=>tick(t.noNotice,'w'),600);hud();save()};
  say(null,[t.flood,t.floodQ],[{t:t.fOpen,fn:f('open')},{t:t.fCarry,dis:G.cash-estBuy()<80000,fn:f('carry')},{t:t.fPre,fn:f('pre')},{t:t.fVac,fn:f('vac')}])}
setInterval(()=>{try{if(!S||!G||S.stage!=='day'||UI||$('mg'))return;if(!wkFlood()||S.floodAsk===wkIdx())return;S.floodAsk=wkIdx();if(AP){S.floodC='pre';G.mods.push({until:G.month,org:1-.2/WPM(),wx:1});return}floodAsk()}catch(e){}},1200);
// ---------- flood visuals: water on the road, ripples, sandbags, someone pushing a stalled motorbike ----------
function drawFlood(ts){if(!S||!G||CUR!=='town'||!wkFlood())return;const m=MAPS.town,R2=v=>Math.round(v*SC),t=ts/1000;
  const x0=Math.max(0,Math.floor(camX/TS)),x1=Math.min(m.W-1,Math.ceil((camX+innerWidth/SC)/TS)),y0=Math.max(0,Math.floor(camY/TS)),y1=Math.min(m.H-1,Math.ceil((camY+innerHeight/SC)/TS));
  cx.save();for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(y<10||y>11)continue;const px=x*TS-camX,py=y*TS-camY;cx.fillStyle='rgba(104,124,112,.72)';cx.fillRect(R2(px),R2(py),R2(TS)+1,R2(TS)+1);
    const w=(Math.sin(t*1.6+x*.9+y*1.7)+1)/2;cx.fillStyle=`rgba(210,232,238,${.18+.25*w})`;cx.fillRect(R2(px+((x*7+Math.floor(t*6))%12)),R2(py+4+((y*5)%8)),R2(4),R2(1));cx.fillRect(R2(px+((x*3+5)%10)),R2(py+11),R2(3),R2(1))}
  // rain rings
  for(let i=0;i<18;i++){const sx=camX/1+((i*97+Math.floor(t*2.3)*37)%Math.max(1,(innerWidth/SC))),ry=Math.floor((camY+((i*53)%Math.max(1,innerHeight/SC)))/TS),rx=Math.floor(sx/TS);if(ry<10||ry>11)continue;const ph=(t*1.2+i*.37)%1;cx.strokeStyle=`rgba(230,245,250,${.6-ph*.6})`;cx.lineWidth=Math.max(1,SC*.5);cx.beginPath();cx.ellipse(R2(sx-camX),R2(ry*TS+8-camY),R2(1+ph*5),R2(.5+ph*2),0,0,7);cx.stroke()}
  // sandbags at shop doors on row 9
  for(const dx of [2,11,23,33]){const px=dx*TS-camX,py=9*TS+11-camY;for(let k=0;k<3;k++){cx.fillStyle=k%2?'#bfa26a':'#cdb27a';cx.fillRect(R2(px+k*5),R2(py),R2(6),R2(4));cx.fillStyle='#8a7444';cx.fillRect(R2(px+k*5),R2(py+3),R2(6),R2(1))}}
  // a man pushing a stalled motorbike through the water
  const W=m.W*TS,p=((t*9)%(W+80))-40,yy=10*TS+12-camY,xx=p-camX,b=Math.sin(t*4)>0?1:0;cx.fillStyle='#ce3a30';cx.fillRect(R2(xx+6),R2(yy-6+b),R2(16),R2(4));cx.fillStyle='#2b1d16';cx.fillRect(R2(xx+5),R2(yy-3),R2(5),R2(3));cx.fillRect(R2(xx+18),R2(yy-3),R2(5),R2(3));
  cx.fillStyle='#3f6fae';cx.fillRect(R2(xx-3),R2(yy-17+b),R2(6),R2(8));cx.fillStyle='#e0aa80';cx.fillRect(R2(xx-2),R2(yy-22+b),R2(5),R2(5));cx.fillStyle='#f6ce4a';cx.fillRect(R2(xx-4),R2(yy-24+b),R2(8),R2(2));cx.fillStyle='#e0aa80';cx.fillRect(R2(xx+3),R2(yy-14+b),R2(4),R2(2));
  cx.fillStyle='rgba(96,128,138,.7)';cx.fillRect(R2(xx-6),R2(yy-4),R2(32),R2(5));cx.restore()}
function drawUnder(ts){drawFlood(ts)}
// water around the player's feet when wading
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{if(CUR==='town'&&wkFlood()){const ty=Math.floor(PL.y/TS);if(ty>=10&&ty<=11){const R2=v=>Math.round(v*SC),t=ts/1000;cx.fillStyle='rgba(96,128,138,.7)';cx.fillRect(R2(PL.x-9-camX),R2(PL.y-4-camY),R2(18),R2(5));cx.strokeStyle='rgba(230,245,250,.55)';cx.lineWidth=Math.max(1,SC*.5);cx.beginPath();cx.ellipse(R2(PL.x-camX),R2(PL.y-2-camY),R2(10+Math.sin(t*3)*1.5),R2(3),0,0,7);cx.stroke()}}}catch(e){}}}
// weather line in the week card also mentions a flood
{const _wn=weekNotes;weekNotes=function(){const o=_wn.apply(this,arguments);if(wkFlood())o.splice(1,0,WX3().flood);return o}}
