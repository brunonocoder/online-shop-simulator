// ===== v2.2 town life: people doing real jobs with props; pixel icons replace emoji in the UI =====
const JLOOK={j1:{skin:'#e0aa80',hair:'#cfcfcf',style:'bun',top:'#3f6fae',bot:'#2a2522',shoe:'#2a2522',pst:'bunO',outfit:'aoba',old:1,nonla:1},
 j2:{skin:'#c98c62',hair:'#1c1410',style:'short',top:'#e8443a',bot:'#3a4a6a',shoe:'#2a2522',pst:'short',outfit:'tee'},
 j3:{skin:'#e8b68c',hair:'#1c1410',style:'bun',top:'#f2e6d0',bot:'#5a3a32',shoe:'#2a2522',pst:'bunO',outfit:'aoba'},
 j4:{skin:'#d6a07a',hair:'#d9d9d9',style:'short',top:'#c9b38a',bot:'#4a4a4a',shoe:'#2a2522',pst:'short',outfit:'tee',old:1},
 j5:{skin:'#efc19a',hair:'#2a1810',style:'long',top:'#ee7fac',bot:'#2f5fa8',shoe:'#f4f4f4',pst:'long',outfit:'tee'}};
for(const k in JLOOK){LOOKS[k]=JLOOK[k];try{FR[k]=frames19(JLOOK[k])}catch(e){}}
const JT={vi:{j1:['Bà Tám quét lá trước quán.','"Sáng nào cũng một xe lá, cây này rụng hoài."'],j2:['Anh Lực chất hàng lên xe.','"Ba thùng nữa là đủ chuyến đi Bình Dương!"'],j3:['Cô Hoa đứng bếp bánh xèo.','"Ăn một cái lấy sức đóng hàng nè con!"'],j4:['Ông Bảy đọc báo bên ly trà đá.','"Báo nói tháng này mưa nhiều, giao hàng nhớ bọc kỹ."'],j5:['Bé Na tưới cây trước nhà.','"Chị bán gì trên mạng vậy? Cho em xem với!"']},
 en:{j1:['Bà Tám sweeps leaves outside the café.','"A cartload every morning, this tree never stops."'],j2:['Lực loads boxes onto his bike.','"Three more and this run to Bình Dương is full!"'],j3:['Cô Hoa cooks bánh xèo at her stall.','"Eat one, it gives you strength for packing!"'],j4:['Ông Bảy reads the paper over iced tea.','"Paper says lots of rain this month. Wrap your parcels well."'],j5:['Na waters the plants by the house.','"What do you sell online? Show me!"']}};
const JN={j1:'Bà Tám',j2:'Anh Lực',j3:'Cô Hoa',j4:'Ông Bảy',j5:'Bé Na'};
// x,y in tiles; when = slot range of the day they work
const JOBS=[{id:'j1',job:'sweep',tx:23,ty:9,when:[0,3.5]},{id:'j2',job:'load',tx:17,ty:9,when:[0,5]},{id:'j3',job:'cook',tx:30,ty:12,when:[1,6]},{id:'j4',job:'read',tx:12,ty:9,when:[0,6]},{id:'j5',job:'water',tx:33,ty:9,when:[0,2.5]}];
JOBS.forEach(j=>{j.x=j.tx*TS+8;j.y=j.ty*TS+14;j.k=j.id;j.dir=0;j.f=0});
const jobOn=j=>{if(!S||!G||CUR!=='town')return false;const u=dayUsed();return u>=j.when[0]&&u<j.when[1]&&!(j.job==='water'&&typeof isRainy==='function'&&isRainy())};
{const _bt=buildTown;buildTown=function(t){const m=_bt.apply(this,arguments);try{for(const j of JOBS)m.solid[j.ty][j.tx]=true;m.solid[9][18]=m.solid[9][19]=true;m.paint.push(x=>{for(const j of JOBS)if(j.job==='read'){R(x,'#c0392b',j.x-5,j.y-6,10,2);R(x,'#962622',j.x-5,j.y-4,1,5);R(x,'#962622',j.x+4,j.y-4,1,5);R(x,'#2f5fa8',j.x+8,j.y-9,6,2);R(x,'#2a4f8a',j.x+8,j.y-7,1,4);R(x,'#2a4f8a',j.x+13,j.y-7,1,4);R(x,'#cfe8f0',j.x+9,j.y-13,4,4)}})}catch(e){}return m};try{MAPS.town=buildTown(MAPS.town.tier||0);bake(MAPS.town)}catch(e){}}
JOBS.forEach(j=>ITEMS.push({id:'job_'+j.id,map:'town',tiles:[[j.tx,j.ty]],r:22,cx:j.x,cy:j.y-6,get lab(){return JN[j.id]},fn:()=>{if(!jobOn(j)){toast(LANG==='vi'?JN[j.id]+' chưa ra/đã nghỉ.':JN[j.id]+' is not out right now.');return}sfx('tick');say(null,JT[LANG][j.id])}}));
{const _xe=extraEnts;extraEnts=function(){const o=_xe();if(CUR==='town'&&S)for(const j of JOBS)o.push({k:'veh',v:{job:j,x:j.x,y:j.y,stop:1},x:j.x,y:j.y});return o}}
{const _dv=drawVeh;drawVeh=function(v,R2){if(v.job){try{drawJob(v.job,R2,performance.now())}catch(e){}return}return _dv(v,R2)}}
function drawJob(j,R2,ts){const t=ts/1000,P=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(R2(x-camX),R2(y-camY),Math.max(1,R2(w)),Math.max(1,R2(h)))},fr=FR[j.id];if(!fr)return;
  let dir=0,f=0,ox=0,oy=0;const ph=(t+j.tx*.37)%1;
  if(j.job==='sweep'){const s=Math.sin(t*3.2+j.tx);dir=s>0?2:3;ox=s*2;oy=Math.abs(s)>.8?-1:0}
  if(j.job==='load'){const c=(t*.45+j.tx)%2,go=c<1;const p=go?c:2-c;ox=p*14;dir=go?2:3;f=[1,0,2,0][Math.floor(t*8)%4];j.carry=go}
  if(j.job==='cook'){dir=2;oy=Math.sin(t*6)>.7?-1:0}
  if(j.job==='read'){dir=0;oy=Math.sin(t*.8)>.95?-1:0}
  if(j.job==='water'){dir=3;oy=Math.sin(t*2)>.9?-1:0}
  const on=jobOn(j);if(!on){ox=0;oy=0;j.carry=false}const x=j.x+ox,y=j.y+(j.job==='read'?-4:0);if(on){cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(R2(x-camX),R2(j.y-camY),R2(6),R2(2.5),0,0,7);cx.fill();
  const b=(Math.sin(t*1.6+j.tx)+1)/2,sy=j.job==='load'?1:1-.025*b,w=16,h=33*sy;cx.drawImage(fr[dir][f],R2(x-w/2-camX),R2(y+1-h-camY+oy),R2(w),R2(h))}
  // props
  if(j.job==='sweep'&&on){const a=Math.sin(t*3.2+j.tx),hx=x+(dir===2?4:-4),bx=hx+a*6;cx.strokeStyle='#8a5a3a';cx.lineWidth=Math.max(1,SC*.9);cx.beginPath();cx.moveTo(R2(hx-camX),R2(y-15-camY));cx.lineTo(R2(bx-camX),R2(y-1-camY));cx.stroke();
    P(bx-4,y-2,8,2,'#d8b25a');P(bx-3,y,6,1,'#b8923a');for(let k=0;k<5;k++){const lx=j.x-14+((k*7+Math.floor(t))%22),ly=j.y+1+(k%2);P(lx,ly,2,1,['#c8a040','#a8783a','#7a9a3a'][k%3])}
    if(Math.abs(a)>.9)P(bx+(a>0?5:-7),y-3,2,2,'rgba(220,210,190,.7)')}
  if(j.job==='load'){const bkx=j.x+22,bky=j.y;P(bkx-9,bky-5,20,3,'#ce3a30');P(bkx-5,bky-8,9,3,'#ce3a30');for(const wx of [bkx-8,bkx+6]){P(wx,bky-3,5,5,'#2b1d16');P(wx+1,bky-2,3,3,'#767068')}
    const n=1+Math.floor(t*.45/2+j.tx)%3;for(let k=0;k<n;k++){P(bkx-9,bky-14-k*6,11,6,'#be905a');P(bkx-9,bky-14-k*6,11,1,'#966c40');P(bkx-4,bky-14-k*6,1,6,'#966c40')}P(bkx-11,bky-15-(n-1)*6,15,1,'#ce3a30');
    for(let k=0;k<3;k++){P(j.x-20,j.y-6-k*6,11,6,'#be905a');P(j.x-20,j.y-6-k*6,11,1,'#966c40')}
    if(on&&j.carry){P(x-5,y-30,10,7,'#be905a');P(x-5,y-30,10,1,'#966c40');P(x,y-30,1,7,'#966c40')}}
  if(j.job==='cook'){const sx=x+10,sy2=y-12;P(sx-2,sy2+6,12,6,'#5a5a5a');P(sx-1,sy2+12,2,6,'#3a3a3a');P(sx+8,sy2+12,2,6,'#3a3a3a');P(sx,sy2+4,9,2,'#2b1d16');P(sx+1,sy2+3,7,1,'#e3ac45');
    if(Math.sin(t*9)>0)P(sx+2,sy2+6,5,1,'#f08a2a');P(sx+3,sy2+7,3,1,'#f6ce4a');for(let k=0;k<3;k++){const st=(t*.8+k*.33)%1;cx.fillStyle=`rgba(255,255,255,${.6-st*.6})`;cx.fillRect(R2(sx+3+Math.sin(st*6+k)*2-camX),R2(sy2+1-st*14-camY),R2(2),R2(2))}
    if(on)P(x+5,y-17+(Math.sin(t*6)>0?-1:0),5,1,'#767068')}
  if(j.job==='read'&&on){P(x-6,y-18,12,9,'#f4eee0');P(x-6,y-18,12,1,'#2b1d16');P(x-5,y-16,4,1,'#2b1d16');P(x-5,y-14,10,1,'#767068');P(x-5,y-12,10,1,'#767068');P(x,y-16,5,1,'#ce3a30');P(x+0,y-18,1,9,'#cebc98');P(j.x+11,j.y-17,2,4,'#e3ac45')}
  if(j.job==='water'){if(on){const cx0=x-11,cy0=y-15;P(cx0,cy0,6,5,'#3f8f8a');P(cx0-4,cy0+1,4,1,'#3f8f8a');P(cx0+5,cy0-2,1,3,'#3f8f8a');for(let k=0;k<3;k++){const st=(t*1.5+k*.33)%1;P(cx0-5-st*2,cy0+2+st*12,1,2,'#7fc8f0')}}P(j.x-20,j.y-6,6,6,'#c46242');P(j.x-21,j.y-11,8,5,'#4f8a4a');P(j.x-19,j.y-13,2,2,'#e8708f')}}
// put the workers into the depth-sorted entity list (drawn by world.js through e.k==='job')
// ---------- pixel icon set ----------
const PXC={k:'#2b1d16',w:'#faf6ec',r:'#d8342c',R:'#962622',y:'#f6ce4a',Y:'#c99a28',o:'#e8913a',b:'#2f6fb5',B:'#1f4a85',t:'#3f8f8a',g:'#4f9a4a',G:'#2f6a32',p:'#ee7fac',n:'#a06a3a',N:'#6a4224',s:'#a9a39a',S:'#6a655e',c:'#efe2c6',l:'#9fd3e8'};
const PXI={
star:['....k.....','...kyk....','...kyk....','kkkkyykkk.','kyyyyyyyk.','.kyyyyyk..','..kyyyyk..','.kyykkyyk.','.kykk.kyk.','.kk....kk.'],
people:['..kk..kk..','.kcck.kcck','.kcck.kcck','..kk..kk..','.kbbkkppk.','kbbbbkpppk','kbbbbkpppk','kbbbbkpppk','kkkkkkkkkk','..........'],
cup:['..w.w.....','.w.w......','..........','kkkkkkkk..','kccccccckk','kcNNNNNckk','kcNNNNNck.','.kcccccck.','..kkkkkk..','kkkkkkkkkk'],
laptop:['..........','.kkkkkkkk.','.kllllllk.','.kllllllk.','.kllllllk.','.kkkkkkkk.','kSSSSSSSSk','kSkSkSkSSk','kkkkkkkkkk','..........'],
tag:['.....kkkkk','....kyyyyk','...kyyyywk','..kyyyyyyk','.kyyyyyyk.','kyyyyyyk..','kyyyyyk...','.kyyyk....','..kyk.....','...k......'],
paw:['..kk..kk..','.kNNkkNNk.','.kNNkkNNk.','kk.kk.kk.k','kNk....kNk','kk.kkkk.kk','..kNNNNk..','.kNNNNNNk.','.kNNNNNNk.','..kkkkkk..'],
bread:['..........','..kkkkkk..','.koooooook','kooyoyoyok','koooooooko','.kooooook.','..kkkkkk..','..........','..........','..........'],
globe:['..kkkkkk..','.kbbggbbk.','kbggggbbbk','kbbggbbggk','kbbbbbgggk','kbggbbbggk','kbgggbbbbk','kbbggbbbbk','.kbbbbbbk.','..kkkkkk..'],
plus:['..........','...kkkk...','...kggk...','.kkkggkkk.','.kggggggk.','.kggggggk.','.kkkggkkk.','...kggk...','...kkkk...','..........'],
sign:['kkkkkkkkkk','kwwwwwwwwk','kwkkkkkkwk','kwwwwwwwwk','kwkkkkwwwk','kwwwwwwwwk','kkkkkkkkkk','....kk....','....kk....','...kkkk...'],
star0:['....k.....','...kwk....','...kwk....','kkkkwwkkk.','kwwwwwwwk.','.kwwwwwk..','..kwwwwk..','.kwwkkwwk.','.kwkk.kwk.','.kk....kk.'],
check:['..........','........kk','.......kgk','......kggk','kk...kggk.','kgk.kggk..','kggkggk...','.kgggk....','..kgk.....','...k......'],
cross:['..........','.kk....kk.','.krk..krk.','..krkkrk..','...krrk...','...krrk...','..krkkrk..','.krk..krk.','.kk....kk.','..........'],
box:['..........','..kkkkkk..','.knnnnnnk.','kkkkkkkkkk','knnnoonnnk','knnnoonnnk','knnnnnnnnk','knnnnnnnnk','kNNNNNNNNk','kkkkkkkkkk'],
chat:['.kkkkkkkk.','kwwwwwwwwk','kwkkwwkkwk','kwwwwwwwwk','kwkkkkkwwk','kwwwwwwwwk','.kkwkkkkk.','..kwk.....','..kk......','..........'],
gift:['..k...k...','.kpk.kpk..','..kpkpk...','kkkkkkkkkk','krrrkyrrrk','kkkkkkkkkk','.krrkyrrk.','.krrkyrrk.','.krrkyrrk.','.kkkkkkkk.'],
warn:['....kk....','...kyyk...','...kyyk...','..kyykyk..','..kyykyk..','.kyyykyyk.','.kyyyyyyk.','kyyyykyyyk','kyyyyyyyyk','kkkkkkkkkk'],
phone:['..kkkkkk..','.kSSSSSSk.','.kllllllk.','.kllllllk.','.kllllllk.','.kllllllk.','.kllllllk.','.kSSSSSSk.','.kSSkkSSk.','..kkkkkk..'],
call:['..........','.kk.......','kggk......','kggk......','.kggk.....','..kggk....','...kggkkk.','....kggggk','.....kkkk.','..........'],
receipt:['.kkkkkkkk.','.kwwwwwwk.','.kwkkkkwk.','.kwwwwwwk.','.kwkkkwwk.','.kwwwwwwk.','.kwkkkkwk.','.kwwwwwwk.','.kwkwkwkk.','..k.k.k...'],
bolt:['.....kkk..','....kyyk..','...kyyk...','..kyyk....','.kyyyykk..','.kkkyyyk..','...kyyk...','..kyyk....','..kyk.....','..kk......'],
camera:['..........','...kkk....','.kkkkkkkk.','kSSSSSSySk','kSSkkkSSSk','kSkllwkSSk','kSklllkSSk','kSSkkkSSSk','kkkkkkkkkk','..........'],
pen:['.......kk.','......kyyk','.....kbbk.','....kbbk..','...kbbk...','..kbbk....','.kcbk.....','.kck......','kkk.......','..........'],
mail:['..........','kkkkkkkkkk','kwkwwwwkwk','kwwkwwkwwk','kwwwkkwwwk','kwwwwwwwwk','kwwwwwwwwk','kwwwwwwrrk','kkkkkkkkkk','..........'],
search:['..kkkk....','.kllllk...','kllwlllk..','klwllllk..','kllllllk..','kllllllk..','.kllllk...','..kkkkkk..','......kNk.','.......kk.'],
truck:['..........','kkkkkkk...','kooooork..','kooooorkkk','kooooorkwk','kooooorkkk','kkkkkkkkkk','.kSk..kSk.','..k....k..','..........'],
hourglass:['kkkkkkkk..','kNNNNNNk..','.kyyyyk...','..kyyk....','...kk.....','..kwyk....','.kwwyyk...','kyyyyyyk..','kNNNNNNk..','kkkkkkkk..'],
trophy:['kkkkkkkk..','kyyyyyyk..','kyyyyyyk.k','.kyyyyk.k.','.kyyyykk..','..kyyk....','...kk.....','...kk.....','.kNNNNk...','.kkkkkk...'],
mega:['.......kk.','.....kkyk.','...kkyyyk.','kkkyyyyyk.','krkyyyyyk.','krkyyyyyk.','kkkyyyyyk.','.kkkkyyyk.','.k...kkyk.','.k.....kk.'],
cart:['k.........','kk........','.kkkkkkkkk','.krrrrrrk.','.krrrrrrk.','..krrrrk..','..kkkkkkk.','..........','..kk..kk..','..kk..kk..'],
heart:['..........','.kk...kk..','krrk.krrk.','krwrkrrrk.','krrrrrrrk.','.krrrrrk..','..krrrk...','...krk....','....k.....','..........'],
scooter:['..........','......kk..','.....kSk..','..kkkkrk..','.krrrrrrk.','krrrrrrrrk','kkkkkkkkkk','kSk....kSk','.k......k.','..........'],
clip:['...kkkk...','.kkSyySkk.','.kwkkkkwk.','.kwwwwwwk.','.kwkkkkwk.','.kwwwwwwk.','.kwkkkwwk.','.kwwwwwwk.','.kwwwwwwk.','.kkkkkkkk.'],
sun:['....k.....','.k..y..k..','..kyyyk...','.kyyyyyk..','kyyyyyyyk.','.kyyyyyk..','..kyyyk...','.k..y..k..','....k.....','..........'],
cloud:['..........','...kkkk...','..kwwwwk..','.kwwwwwwkk','kwwwwwwwwk','kwwwwwwwwk','.kkkkkkkk.','..b..b..b.','.b..b..b..','..........'],
chart:['k.........','k.....kkk.','k.....kgk.','k..kk.kgk.','k..kbkkgk.','k..kbkkgk.','kkkkbkkgk.','k.kkbkkgk.','k.krbkkgk.','kkkkkkkkkk'],
bag:['...kkkk...','..k....k..','..k....k..','kkkkkkkkkk','kppppppppk','kppppppppk','kppkkkpppk','kppppppppk','kppppppppk','kkkkkkkkkk'],
house:['....kk....','...krrk...','..krrrrk..','.krrrrrrk.','kkkkkkkkkk','.kccccckk.','.kcckkcck.','.kcckyckk.','.kcckkcck.','.kkkkkkkk.'],
bank:['....kk....','..kkyykk..','kkyyyyyykk','kkkkkkkkkk','.kSkSkSkS.','.kSkSkSkS.','.kSkSkSkS.','.kSkSkSkS.','kkkkkkkkkk','kkkkkkkkkk'],
run:['.....kk...','.....kk...','...kkkk.k.','..k.kkkk..','....kk....','...kk.k...','..kk...k..','.kk....k..','........k.','..........'],
game:['..........','..........','.kkkkkkkk.','kSSSSSSSSk','kSkSSSSrSk','kkkkSSrSrk','kSkSSSSrSk','kSSSSSSSSk','.kkk..kkk.','..........'],
paper:['kkkkkkkk..','kwwwwwwkk.','kwkkkkwkwk','kwwwwwwkwk','kwkkwwwkwk','kwkkwkkkwk','kwwwwwwkwk','kwkkkkwkwk','kwwwwwwkkk','kkkkkkkk..'],
flag:['k.........','kkkkkk....','krrrrrk...','krrrrrrkk.','krrrrrrrk.','kkkkkrrrk.','k....kkkk.','k.........','k.........','k.........'],
pin:['..kkkk....','.krrrrk...','krrwrrrk..','krrrrrrk..','.krrrrk...','..kkkk....','...kk.....','...kk.....','...k......','...k......'],
no:['..kkkkkk..','.krrrrrrk.','krrwwwkrrk','krwwwkrwrk','krwwkrwwrk','krwkrwwwrk','krkrwwwrrk','krrrrrrrrk','.krrrrrrk.','..kkkkkk..'],
person:['...kkkk...','..kNNNNk..','..kcccck..','..kckckk..','..kcccck..','...kkkk...','.kkbbbbkk.','kbbbbbbbbk','kbbbbbbbbk','kkkkkkkkkk'],
shop:['kkkkkkkkkk','krwrwrwrwk','kkkkkkkkkk','.kccccccck','.kckkkkcck','.kclllkcck','.kclllkcck','.kckkkkcck','.kcccccnck','kkkkkkkkkk'],
gear:['...k..k...','..kkkkkk..','.kkSSSSkk.','.kSSkkSSk.','kkSk..kSkk','kkSk..kSkk','.kSSkkSSk.','.kkSSSSkk.','..kkkkkk..','...k..k...'],
spark:['....k.....','....y.....','...kyk....','kkyywyykk.','...kyk....','....y...k.','....k..kyk','........k.','.k........','kyk.......'],
hand:['..k.k.k...','.kckckck..','.kckckckk.','.kckckckck','.kcccccckc','kkccccccck','kccccccck.','.kccccck..','..kccck...','..kkkkk...'],
thumb:['....kk....','...kck....','...kck....','..kcck....','kkkcccckk.','kbkcccccck','kbkccccck.','kbkcccccck','kbkcccck..','kkkkkkk...'],
lock:['...kkkk...','..k....k..','..k....k..','.kkkkkkkk.','.kyyyyyyk.','.kyykkyyk.','.kyykkyyk.','.kyyyyyyk.','.kYYYYYYk.','.kkkkkkkk.'],
note:['....kkkkk.','....kkkkk.','....k...k.','....k...k.','....k...k.','.kkkk.kkk.','kkkkkkkkk.','kkkk.kkkk.','.kk...kk..','..........'],
bulb:['...kkkk...','..kyyyyk..','.kyywyyyk.','.kyyyyyyk.','.kyyyyyyk.','..kyyyyk..','...kSSk...','...kSSk...','...kkkk...','....kk....'],
shell:['..........','...kkkk...','..kpwppk..','.kpkpkpkk.','kppkpkppk.','kppkpkppk.','.kpkpkpk..','..kkkkk...','...kpk....','....k.....'],
coco:['..........','...kkkk...','..kNNNNk..','.kNNkNNNk.','.kNNNNkNk.','.kNNNNNNk.','.kNNNNNNk.','..kNNNNk..','...kkkk...','..........'],
boat:['....k.....','....kw....','....kww...','....kwww..','....k.....','kkkkkkkkkk','kbbbbbbbbk','.kbbwbbbk.','..kkkkkk..','.l..l..l..'],
wifi:['..........','..kkkkkk..','.k......k.','k..kkkk..k','..k....k..','....kk....','...kkkk...','....kk....','..........','..........'],
batt:['..........','..........','.kkkkkkkk.','.kggggggkk','.kggggggkk','.kggggggkk','.kkkkkkkk.','..........','..........','..........'],
};
const EMAP={'★':'star','⭐':'star','☆':'star0','✓':'check','✔':'check','✗':'cross','✖':'cross','❌':'cross','📦':'box','💬':'chat','🎁':'gift','⚠':'warn','📱':'phone','📞':'call','🧾':'receipt','⚡':'bolt','📸':'camera','🎥':'camera','✍':'pen','✉':'mail','🔍':'search','🔎':'search','🚚':'truck',
 '⏳':'hourglass','⌛':'hourglass','🏆':'trophy','🏅':'trophy','📢':'mega','📣':'mega','🛒':'cart','♥':'heart','❤':'heart','🛵':'scooter','📋':'clip','📒':'clip','☀':'sun','🌦':'cloud','🌧':'cloud','🌤':'sun','📈':'chart','📊':'chart','🛍':'bag','🏠':'house','🏦':'bank','🏃':'run',
 '🎮':'game','📰':'paper','🏁':'flag','🚩':'flag','📌':'pin','🚫':'no','👩‍💼':'person','👩':'person','🙂':'person','🏪':'shop','⚙':'gear','🛠':'gear','✨':'spark','🎉':'spark','🙋':'hand','👍':'thumb','🔒':'lock','🎵':'note','♪':'note','💡':'bulb','🐚':'shell','🥥':'coco','⛴':'boat','📶':'wifi','🔋':'batt','📭':'mail','📺':'game','🤝':'hand','🎟':'receipt','📍':'pin','👥':'people','☕':'cup','💻':'laptop','🏷':'tag','🐾':'paw','🥖':'bread','🌏':'globe','🌍':'globe','➕':'plus','🪧':'sign'};
const PXURL={};
function pxIcon(n){if(PXURL[n])return PXURL[n];const g=PXI[n];if(!g)return null;const c=document.createElement('canvas');c.width=c.height=10;const x=c.getContext('2d');g.forEach((row,j)=>[...row].forEach((ch,i)=>{if(PXC[ch]){x.fillStyle=PXC[ch];x.fillRect(i,j,1,1)}}));return PXURL[n]=c.toDataURL()}
const EKEYS=Object.keys(EMAP).sort((a,b)=>b.length-a.length),ERE=new RegExp('('+EKEYS.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','g');
const PXSKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','CANVAS','TITLE','OPTION','SELECT']);
// emoji stays in the DOM text (so code and tests that read text keep working); only its look is replaced
function pxSwap(root){if(!root)return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;if(!p||PXSKIP.has(p.nodeName)||(p.classList&&p.classList.contains('pxi'))||(p.closest&&p.closest('[data-raw],.nopx')))return NodeFilter.FILTER_REJECT;ERE.lastIndex=0;return ERE.test(n.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),list=[];
  while(tw.nextNode())list.push(tw.currentNode);
  for(const n of list){const frag=document.createDocumentFragment();let last=0;n.data.replace(ERE,(m,e,i)=>{if(i>last)frag.appendChild(document.createTextNode(n.data.slice(last,i)));const sp=document.createElement('span');sp.className='pxi';sp.textContent=m;sp.style.backgroundImage='url('+pxIcon(EMAP[e])+')';frag.appendChild(sp);last=i+m.length;return m});
    if(last<n.data.length)frag.appendChild(document.createTextNode(n.data.slice(last)));n.parentNode.replaceChild(frag,n)}}
let PXQ=false;const PXOPT={childList:true,subtree:true,characterData:true};const pxObs=new MutationObserver(()=>{if(PXQ)return;PXQ=true;requestAnimationFrame(()=>{PXQ=false;try{pxObs.disconnect();pxSwap(document.body)}catch(e){}pxObs.observe(document.body,PXOPT)})});
const PXON=()=>{try{return localStorage.getItem('oss1-pxi')!=='0'}catch(e){return true}};
if(PXON()){pxSwap(document.body);pxObs.observe(document.body,PXOPT)}
document.head.insertAdjacentHTML('beforeend',`<style>span.pxi{display:inline-block;width:1.1em;height:1.1em;line-height:1.1em;overflow:hidden;color:transparent!important;text-shadow:none!important;background:no-repeat center/100% 100%;image-rendering:pixelated;vertical-align:-.18em;margin:0 .05em;font-size:inherit}#ui .phapp small{color:var(--riso-ink,#2b1d16)!important;opacity:1;font-weight:600}.phic span.pxi{width:30px;height:30px;font-size:30px;line-height:30px;vertical-align:middle;filter:drop-shadow(1px 1px 0 rgba(0,0,0,.25))}</style>`);

// Esc on the web: leave a dialog the same way the Android back button does (never skips the month flow)
addEventListener('keydown',e=>{if(e.key!=='Escape'||$('adfake')||$('mg'))return;for(const id of ['helpov','recov']){const o=$(id);if(o&&o.offsetParent){o.remove?o.remove():o.style.display='none';return}}
  if(UI&&$('ui').innerHTML){const b=['phb','pok','mx0','rx','phx','gsok'].map($).find(Boolean)||[...document.querySelectorAll('#ui button.ch:not([disabled])')].find(x=>x.textContent.trim()===T.close);if(b){e.preventDefault();b.click()}}});
