// ===== v2.1 world life: boats, gulls, kites, a bánh mì cart, park life, fireflies, weddings, fireworks, dolphins =====
const WL={boats:[{x:120,v:7,y:30.6,c:'#2f6fb5'},{x:520,v:-5,y:32.2,c:'#2f8f6a'}],gulls:[0,1,2].map(k=>({x:80+k*170,y:0,v:12+k*3,ph:k*2})),cart:{x:-999,on:0,next:20},said:{},fire:[],dol:{t:6,x:0,on:0}};
function wlPx(R2){return(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(R2(x-camX),R2(y-camY),Math.max(1,R2(w)),Math.max(1,R2(h)))}}
function wlSay(k){if(WL.said[k]===G.month)return;WL.said[k]=G.month;toast(W().world[k])}
function tinyPerson(P,x,y,top,arm,hair,kid){const k=kid?.8:1,h=v=>v*k,sk='#f0c8a0',pa='#3a3048';P(x-4*k,y-1,8*k,2,'rgba(0,0,0,.2)');P(x-3*k,y-h(8),2.5*k,h(7),pa);P(x+.5*k,y-h(8),2.5*k,h(7),pa);P(x-3*k,y-1.5,2.5*k,1.5,'#2a2522');P(x+.5*k,y-1.5,2.5*k,1.5,'#2a2522');P(x-4*k,y-h(16),8*k,h(8.5),top);P(x-4*k,y-h(16),8*k,1,shade(top,1.15));
  if(arm){P(x-6*k,y-h(22),2*k,h(7),top);P(x+4*k,y-h(22),2*k,h(7),top);P(x-6*k,y-h(23),2*k,1.5,sk);P(x+4*k,y-h(23),2*k,1.5,sk)}else{P(x-5.5*k,y-h(15.5),1.8*k,h(7),top);P(x+3.7*k,y-h(15.5),1.8*k,h(7),top);P(x-5.5*k,y-h(8.8),1.8*k,1.5,sk);P(x+3.7*k,y-h(8.8),1.8*k,1.5,sk)}
  P(x-3.5*k,y-h(23),7*k,h(7),sk);P(x-4*k,y-h(24.5),8*k,h(3),hair||'#2a1c14');P(x-4*k,y-h(22),1.5*k,h(3),hair||'#2a1c14');P(x+2.5*k,y-h(22),1.5*k,h(3),hair||'#2a1c14');P(x-2*k,y-h(19.5),1,1,'#1a1418');P(x+1*k,y-h(19.5),1,1,'#1a1418')}
function drawWorld21(ts){if(!S||!G)return;const R2=v=>Math.round(v*SC),P=wlPx(R2),t=ts/1000,u=dayUsed(),m=MP(),dt=Math.min(.05,Math.max(0,(ts-(WL.lt||ts))/1000));WL.lt=ts;
  if(CUR==='town'&&m.H>=30){const w=m.W*TS;
    // fishing boats out at sea
    for(const b of WL.boats){b.x+=b.v*dt;if(b.x>w+40)b.x=-40;if(b.x<-40)b.x=w+40;const y=b.y*TS+Math.sin(t*1.3+b.x*.01)*1.2,x=b.x,f=b.v<0;
      P(x-11,y,22,4,b.c);P(x-9,y+4,18,2,shade(b.c,.7));P(x-11,y+1,22,1,'#d84a3a');P(f?x+7:x-9,y-1,3,2,'#fff');P(f?x+8:x-8,y,1,1,'#1a1418');P(x-3,y-6,7,6,'#f4efe2');P(x-2,y-5,2,2,'#7fc8f0');P(x+1,y-14,1,8,'#6b4428');P(x+2,y-13,5,4,'#e8c860');P(x-13,y+6,26,1,'rgba(255,255,255,.35)')}
    // gulls over the beach
    for(const g of WL.gulls){g.x+=g.v*dt;if(g.x>w+20)g.x=-20;const y=24.5*TS+Math.sin(t*.6+g.ph)*14,fl=Math.sin(t*9+g.ph)>0;P(g.x-4,y+(fl?-1:1),3,1,'#f4f4f4');P(g.x+1,y+(fl?-1:1),3,1,'#f4f4f4');P(g.x-1,y,2,1,'#d8d8d8')}
    // kids flying a kite on good-weather afternoons
    if((WL.forceKite||!isRainy())&&u>=2&&u<5){const kx=20*TS+4,ky=27*TS+10,ax=kx+34+Math.sin(t*.9)*8,ay=ky-62+Math.sin(t*1.4)*6;tinyPerson(P,kx,ky,'#e8443a',1,0,1);
      cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=Math.max(1,SC*.5);cx.beginPath();cx.moveTo(R2(kx+5-camX),R2(ky-18-camY));cx.quadraticCurveTo(R2(kx+24-camX),R2(ky-20-camY),R2(ax-camX),R2(ay+5-camY));cx.stroke();
      P(ax-3,ay,6,6,'#e8443a');P(ax-2,ay+1,4,4,'#ffd35c');P(ax,ay-2,1,10,'#fff');for(let k=0;k<4;k++)P(ax+Math.sin(t*3+k)*2,ay+8+k*3,2,2,k%2?'#4b7fd6':'#e8443a');if(Math.hypot(PL.x-kx,PL.y-ky)<90)wlSay('kite')}
    // bánh mì cart along the lower pavement
    const C=WL.cart;if(!C.on){C.next-=dt;if(C.next<=0&&u<5.5){C.on=1;C.x=-20;C.next=70+Math.random()*40}}else{C.x+=13*dt;const y=12*TS+13,x=C.x;if(x>w+30)C.on=0;
      P(x-10,y-12,16,8,'#f4efe2');P(x-9,y-11,14,5,'#cfe8f0');P(x-8,y-10,4,3,'#d8a24a');P(x-3,y-10,4,3,'#d8a24a');P(x-11,y-4,18,3,'#c0392b');P(x-11,y-14,18,2,'#e8a54b');P(x-8,y-1,3,3,'#2a2a2a');P(x+3,y-1,3,3,'#2a2a2a');tinyPerson(P,x+13,y,'#3f8fd0',0,'#555');
      if(Math.hypot(PL.x-x,PL.y-y)<60&&WL.said.cartT!==Math.floor(x/400)){WL.said.cartT=Math.floor(x/400);sfx('ting');if(WL.said.vendor!==G.month)wlSay('vendor')}}
    // park: morning exercise, afternoon jump rope
    if(u<1.6)for(let k=0;k<4;k++){const x=34*TS+8+k*18,y=15*TS+12,arm=Math.sin(t*3+k*.3)>0;tinyPerson(P,x,y,['#e8708f','#7fb069','#e8a54b','#4b7fd6'][k],arm,k===1?'#ddd':'#2a1c14')}
    if(u>=2.5&&u<4.5&&typeof ropeDraw==='function'&&!wkWx().rain)ropeDraw(P,R2,t);else if(u>=2.5&&u<4.5&&typeof ropeDraw!=='function'){const x=41*TS,y=19*TS+12,j=Math.abs(Math.sin(t*5))*4;tinyPerson(P,x-16,y,'#e8443a',1,0,1);tinyPerson(P,x+16,y,'#7fb069',1,0,1);tinyPerson(P,x,y-j,'#ffd35c',0,'#5a3a22',1);cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,SC*.6);cx.beginPath();cx.moveTo(R2(x-11-camX),R2(y-16-camY));cx.quadraticCurveTo(R2(x-camX),R2(y+(Math.sin(t*5)>0?3:-30)-camY),R2(x+11-camX),R2(y-16-camY));cx.stroke()}
    // a wedding in the park some months
    if(hsh('wed'+G.seed,G.month)<.3&&u>=1&&u<5.5){const x=40*TS,y=13*TS+4;for(let k=0;k<5;k++)P(x+k*8,y,8,5,k%2?'#ffd35c':'#e8443a');P(x,y+5,40,2,'#c0392b');P(x+1,y+7,2,14,'#c9a06a');P(x+37,y+7,2,14,'#c9a06a');for(let r=0;r<2;r++)for(let k=0;k<4;k++)P(x+6+k*8,y+12+r*6,4,3,'#f4efe2');P(x+16,y+8,8,3,'#ffd35c');
      if(Math.floor(t*2)%2)P(x+44,y+2-Math.floor(t*6)%10,3,3,'#e8708f');if(Math.hypot(PL.x-x-20,PL.y-y)<120)wlSay('wed')}
    // fireflies by the garden at night
    if(u>=5)for(let k=0;k<10;k++){const fx=(12+((k*37)%5))*TS+Math.sin(t*.7+k)*10,fy=(19+((k*13)%6))*TS+Math.cos(t*.9+k*1.7)*8,a=(Math.sin(t*3+k*2)+1)/2;if(a>.4)P(fx,fy,1.5,1.5,`rgba(255,240,140,${a})`)}}
  // New Year fireworks (screen space, top of the sky)
  if(m.outdoor&&u>=4.5&&((G.ev[G.month]||{}).id==='tet'||cal()===2)){if(Math.random()<.025)WL.fire.push({x:Math.random()*cv.width,y:cv.height*(.08+Math.random()*.22),t:0,c:['#ffd35c','#e8443a','#7fe08a','#7fc8f0','#e8708f'][Math.floor(Math.random()*5)]});wlSay('fire')}
  WL.fire=WL.fire.filter(f=>(f.t+=dt)<1.4);for(const f of WL.fire){const r=f.t*60*SC/2,a=Math.max(0,1-f.t/1.4);cx.fillStyle=f.c;cx.globalAlpha=a;for(let k=0;k<14;k++){const an=k/14*6.283;cx.fillRect(f.x+Math.cos(an)*r,f.y+Math.sin(an)*r+f.t*f.t*10*SC,Math.max(2,SC),Math.max(2,SC))}cx.globalAlpha=1}
  // dolphins off Coconut Isle
  if(CUR==='island'){const d=WL.dol;d.t-=dt;if(!d.on&&d.t<=0){d.on=1;d.p=0;d.x=(3+Math.random()*7)*TS;d.t=9+Math.random()*8}
    if(d.on){d.p+=dt*.9;const x=d.x+d.p*40,y=21.8*TS-Math.sin(Math.min(1,d.p)*Math.PI)*16;P(x-6,y-2,12,4,'#6a8fb0');P(x-5,y-3,9,1,'#8fb0cc');P(x+4,y-4,2,2,'#6a8fb0');P(x-8,y-3,3,2,'#6a8fb0');P(x+3,y-1,1,1,'#1a1418');if(d.p>1){d.on=0;P(x-6,21.8*TS,12,2,'rgba(255,255,255,.6)')}if(Math.hypot(PL.x-x,PL.y-y)<160)wlSay('dolph')}}}
{const _d=drawFX18;drawFX18=function(ts){_d(ts);try{drawWorld21(ts)}catch(e){}}}
// friendlier pets: after you greet a dog it trots along with you for a bit
{const _pu=petsUpdate;petsUpdate=function(dt){_pu(dt);if(CUR!=='town'||!S||UI)return;for(const p of PETS){if(p.kind!=='dog'||!p.init)continue;if(p.followM!==G.month){p.followM=G.month;p.follow=0}if(p.greet===G.month&&!p.follow&&p.mode==='sit'){p.follow=6+Math.random()*4}
  if(p.follow>0){p.follow-=dt;const d=Math.hypot(PL.x-p.x,PL.y-p.y);if(d>26&&!p.path.length){const tx=Math.floor(PL.x/TS),ty=Math.floor(PL.y/TS);try{p.path=smoothPath(p,townRoute(Math.floor(p.x/TS),Math.floor(p.y/TS),tx,ty).slice(0,8).slice(0,-1))}catch(e){}}if(p.follow<=0)p.follow=-1}}}}
document.head.insertAdjacentHTML('beforeend',`<style>
#otk{position:fixed;left:8px;bottom:104px;z-index:4;display:flex;flex-direction:column-reverse;gap:4px;pointer-events:none;max-width:min(70vw,420px)}
.otk-i{background:#fffaf0ee;border:2px solid #3a2a1e;border-radius:8px;padding:4px 8px;font:14px "Body",system-ui;color:#2a1c14;box-shadow:2px 2px 0 #0004;animation:otkIn .35s ease-out;transition:opacity .5s,transform .5s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.otk-i.out{opacity:0;transform:translateX(-20px)}.otk-w{background:#fff1d6ee;border-color:#c0392b}.otk-p{background:#e2f3d8ee;border-color:#3f9a5a}
@keyframes otkIn{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:none}}
#ordw{position:fixed;left:8px;bottom:64px;z-index:4;display:none;margin:0;padding:5px 10px;font:15px "Pixel","Body",system-ui;background:#fbe8c0;border:3px solid #3a2a1e;border-radius:8px;box-shadow:2px 2px 0 #0004;color:#3a2a1e}
#ordw.hot{background:#ffd35c;animation:ordP 1.6s infinite}@keyframes ordP{50%{transform:scale(1.05)}}
@media(max-width:700px){#otk{bottom:150px;max-width:78vw}.sat{padding:5px 6px;font-size:13px}.otk-i{font-size:12px;padding:3px 6px}#ordw{bottom:58px;font-size:13px;padding:4px 8px}}
.satabs{display:flex;gap:3px;overflow-x:auto;margin:0 -4px 6px;padding:0 4px}.sat{flex:1 0 auto;margin:0;padding:6px 8px;font-size:14px;background:#efe3c8;box-shadow:none;border-radius:8px 8px 0 0}.sat.on{background:#e8663a;color:#fff}.sat em{background:#c0392b;color:#fff;border-radius:9px;padding:0 5px;font-style:normal;font-size:12px}
.samsg{background:#e2f3d8;border:2px solid #3f9a5a;border-radius:8px;padding:6px 8px;margin-bottom:6px;font-size:15px}
.sapipe{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.sab{background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:5px 3px;text-align:center}.sab b{display:block;font-size:20px;color:#3a2a1e}.sab small{font-size:11px;line-height:1.1;display:block}.sab.warn{border-color:#c0392b;background:#fff1d6}
.satl{display:grid;grid-template-columns:repeat(6,1fr);gap:2px;margin:8px 0 2px}.satl i{height:8px;background:#e6d8b8;border-radius:3px}.satl i.f{background:#7fb069}.satl i.pk{box-shadow:inset -3px 0 0 #c0392b}
.saol{display:flex;flex-direction:column;gap:3px;margin-top:6px}.sao{display:grid;grid-template-columns:1fr auto;background:#fffaf0;border:1px solid #d8c4a0;border-radius:6px;padding:4px 6px;font-size:12px}.sao span{grid-column:1}.sao em{grid-row:1/3;grid-column:2;align-self:center;font-style:normal;font-size:11px;padding:2px 6px;border-radius:6px;background:#eee}
.st-q{background:#ffe2b8!important}.st-pk{background:#dcebfa!important}.st-sh{background:#d8f0d0!important}.st-can{background:#f3d0d0!important}
.sax{background:#fffaf0;border:2px solid #c9a06a;border-radius:10px;padding:7px 8px;margin-bottom:7px}.saxh{display:flex;justify-content:space-between;align-items:baseline;gap:6px}.saxh small{color:#c0392b;white-space:nowrap}.sax p{font-size:15px;margin:4px 0}
.saxo{display:flex;flex-direction:column;gap:4px}.saxo button{margin:0;text-align:left;font-size:14px;padding:6px 8px}.sax-chat{border-color:#3a6fd8}.sax-cod,.sax-fake{border-color:#c0392b}.sax-express{border-color:#e8a54b}
.saok{font-size:17px;color:#3f9a5a;text-align:center;margin:14px 0}.sadn{opacity:.8}.lbl{font-size:14px;color:#7a5230;margin:8px 0 3px}
.sap{display:grid;grid-template-columns:1fr auto;align-items:baseline;background:#fffaf0;border:1px solid #d8c4a0;border-radius:6px;padding:5px 8px;margin-bottom:4px}.sap b{font-size:18px}.sap small{grid-column:1/3;font-size:12px;opacity:.75}.sap.bad{border-color:#c0392b;background:#fff1d6}
.wflow{display:flex;align-items:stretch;gap:3px}.wflow>span{align-self:center;font-size:14px}.wb{flex:1;background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:5px 4px;text-align:center;display:flex;flex-direction:column;gap:2px}.wb b{font-size:16px}.wb small{font-size:11px}.wb i{font-size:10px;font-style:normal;opacity:.75;line-height:1.15}.wb.hi{border-color:#3f9a5a;background:#eef8e8}
.am-card{display:flex;gap:10px;align-items:center;background:#fffaf0;border:2px solid #c9a06a;border-radius:10px;padding:8px;margin-bottom:6px}.am-av{font-size:38px}.am-card small{display:block;font-size:13px;opacity:.8}.amprog{height:10px;background:#e6d8b8;border-radius:5px;overflow:hidden}.amprog u{display:block;height:100%;background:#e8663a}
.btns.col{flex-direction:column}.btns.col button{width:100%}
.srbar{background:#fff;border:2px solid #e8663a;border-radius:20px;padding:6px 12px;font:15px system-ui;color:#555;margin-bottom:6px}.srp{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px}.srp button,.srt button{margin:0;padding:4px 8px;font-size:13px;box-shadow:none;background:#efe3c8}.srp button.on,.srt button.on{background:#e8663a;color:#fff}
.srt{display:flex;gap:4px;margin:8px 0 4px}.srsum{background:#fffaf0;border:2px solid #e8663a;border-radius:8px;padding:6px 8px;margin-bottom:6px}.srsum b{font-size:17px;display:block}.srsum small{font-size:12px}
.srl{display:flex;flex-direction:column;gap:4px}.srr{display:flex;gap:6px;background:#fff;border:1px solid #ddd;border-radius:8px;padding:4px;font:13px system-ui;color:#222}.srr.you{border:2px solid #e8663a;background:#fff6ef}.srr.spon{background:#fffbe8}
.srim{position:relative;width:46px;height:46px;flex:none;background:#f4efe6;border-radius:6px;display:flex;align-items:center;justify-content:center}.srim img{width:38px;height:38px;image-rendering:pixelated}.srm{position:absolute;left:0;top:0;background:#d0011b;color:#fff;font-size:9px;padding:0 3px;border-radius:4px 0 4px 0}
.srin{flex:1;min-width:0}.srin p{margin:0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.srin b{color:#e85b3a;font-size:14px}.srin small{color:#777;font-size:11px}
.srad,.srxb,.srtr,.sryou{font-style:normal;font-size:10px;padding:0 3px;border-radius:3px;color:#fff}.srad{background:#999}.srxb{background:#2f6fb5}.srtr{background:#3f9a5a}.sryou{background:#e8663a}
.srwhy{background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:6px 8px;margin-bottom:6px}.srwhy summary{cursor:pointer;font-size:14px}.srf{display:grid;grid-template-columns:42% 1fr;gap:6px;align-items:center;font-size:12px;margin:3px 0}.srf i{position:relative;height:12px;background:#eee;border-radius:4px;overflow:hidden}
.srf u{position:absolute;left:0;top:0;height:6px;background:#e8663a}.srf s{position:absolute;left:0;bottom:0;height:6px;background:#8a8a8a;text-decoration:none}
.fop{background:#fffaf0;border:2px solid #c9a06a;border-radius:10px;padding:7px 8px;margin-bottom:6px}.fop p{margin:3px 0;font-size:15px}.fop.mine{border-color:#3a6fd8}.fop.pin{border-color:#e8a54b}.fop summary{cursor:pointer}
.foc{background:#fff;border-left:3px solid #3a6fd8;padding:4px 6px;margin:4px 0;font-size:14px}.foc.scam{border-left-color:#c0392b;background:#fff4f2}.foc .mini{margin:2px 0 0;padding:2px 8px;font-size:12px}
.rp21{background:#fffaf0;border:2px solid #c9a06a;border-radius:8px;padding:4px 8px;margin:6px 0}.rp21 summary{cursor:pointer;font-size:16px}
.phgrid{grid-template-columns:repeat(3,1fr)}.ph .pcard{padding:7px 9px;border-radius:9px}.srgap{text-align:center;margin:2px 0;opacity:.7}
</style>`);
