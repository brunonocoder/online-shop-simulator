// ===== v3.4 visual audit fixes + English storefronts (owner: art lead) =====
// Every painted sign in the baked town/island follows LANG. Signs are baked, so a language change rebuilds both maps.
// Only function declarations are used for the sign data (bake can run from earlier files before this one has executed).
// ---------- sign dictionary: Vietnamese text -> English variants, longest first (the first one that fits is used) ----------
function sgDict(){return{'SHOP ONLINE':['SHOP ONLINE'],'CHỢ SỈ BÀ SÁU':['BA SAU WHOLESALE','WHOLESALE'],'CÀ PHÊ KHẢI':["KHAI'S CAFÉ",'CAFÉ'],
 'KHO HÀNG':['WAREHOUSE','STORE'],'STUDIO ẢNH':['PHOTO STUDIO','STUDIO'],'HTX DỪA BIỂN':['COCONUT CO-OP','CO-OP'],
 'BƯU CỤC':['POST OFFICE','POST'],'NGÂN HÀNG':['BANK'],'ĐIỆN THOẠI':['PHONE SHOP','PHONES'],'TIỆN LỢI 24H':['24H MART','MART'],
 'GIỮ XE':['PARKING','P'],'HỦ TIẾU':['NOODLES'],'NƯỚC MÍA':['SUGARCANE','CANE'],'BÁNH MÌ':['BANH MI'],'PHÒNG TRỌ':['ROOMS'],'TRÀ ĐÁ':['ICED TEA','TEA'],
 'GIẢI KHÁT':['DRINKS'],'GIÁ XĂNG':['FUEL PRICES','FUEL'],'BẢO VỆ':['SECURITY','GUARD'],'XĂNG DẦU PHỐ MỚI':['NEW TOWN FUEL','FUEL'],
 'NHỚT':['OIL'],'CHUNG CƯ PHỐ MỚI':['NEW TOWN APARTMENTS','APARTMENTS'],'PHỐ MỚI':['NEW TOWN'],'CÂY XĂNG':['FUEL'],'ATM':['ATM']}}
// Vietnamese fallbacks when a board is too small (rare; Vietnamese boards were sized for their text)
function sgDictVi(){return{'XĂNG DẦU PHỐ MỚI':['XĂNG DẦU'],'CHUNG CƯ PHỐ MỚI':['CHUNG CƯ'],'CHỢ SỈ BÀ SÁU':['CHỢ SỈ']}}
function sgEN(){return typeof LANG!=='undefined'&&LANG==='en'}
function sgVariants(vi){const d=sgEN()?sgDict()[vi]:null;return d?d.slice():[vi].concat(sgDictVi()[vi]||[])}
// the text to paint for a sign in the current language
function sgL(vi){return sgVariants(vi)[0]}
// the longest variant whose width (wf: signW or sign7W) fits max px; the shortest one if none fits
function sgFit(vi,max,wf){const v=sgVariants(vi);for(const t of v)if(wf(t)<=max)return t;return v[v.length-1]}
// ---------- glyphs the English signs need ----------
function sgGlyphs(){try{if(typeof BF7==='object'){const add={J:'00111000100001000010000101001001100',Z:'11111000010001000100010001000011111',
  '0':'01110100011001110101110011000101110','1':'00100011000010000100001000010001110','2':'01110100010000100010001000100011111','3':'11110000010000101110000010000111110',
  '4':'00010001100101010010111110001000010','5':'11111100001111000001000011000101110','6':'00110010001000011110100011000101110','7':'11111000010001000100010000100001000',
  '8':'01110100011000101110100011000101110','9':'01110100011000101111000010001001100','\'':'1100000','.':'0000001','-':'000000000111000000000'};
  // '-' is 3 wide (21 cells), the apostrophe and the dot are 1 wide (7 cells)
  for(const k in add)if(!BF7[k])BF7[k]=add[k]}}catch(e){}
 try{if(typeof BF==='object'){const add={J:'00010001000110010110',Z:'11110001011010001111','-':'00000000111100000000'};for(const k in add)if(!BF[k])BF[k]=add[k];BF.W='1000110001101011010101010'}}catch(e){}}
sgGlyphs();
// ---------- v3.5: the home shows SHOP ONLINE only once the shop exists ----------
// The shop is named on Day 1 (storyBeat19 -> shopNameAsk sets S.shopName). Saves from before the naming step, or past Month 1, count as open.
function sgShopOpen(){try{return !!(typeof S!=='undefined'&&S&&(S.shopName||S.y2||(typeof G!=='undefined'&&G&&G.month>1)))}catch(e){return true}}
try{if(typeof SICON==='object'&&!SICON.home)SICON.home=['...1...','..111..','.11111.','1111111','.1...1.','.1.1.1.','.1.1.1.']}catch(e){}
// ---------- v31 sign boards (SG2) and v22 boards (SGSIGN): swap in the English text while the facade is painted ----------
{const _b=building;building=function(x,o){let s=null,g=null,s0,g0,sk=null,gk=null;try{const key=o.x+','+o.y;sgGlyphs();
   s=typeof SG2==='object'?SG2[key]:null;g=typeof SGSIGN==='object'?SGSIGN[key]:null;const Wp=o.w*TS;
   // v3.5 (only the town has a facade at 1,2; read at bake time): until the player has named/opened the shop, the home is just a boarding house (PHÒNG TRỌ), not SHOP ONLINE
   if(key==='1,2'&&!sgShopOpen()){if(s){sk={bg:s.bg,fg:s.fg,sh:s.sh,ic:s.ic,t:s.t};Object.assign(s,{t:'PHÒNG TRỌ',bg:'white',fg:'cob',sh:'ink',ic:'home'})}if(g){gk=g.slice();g[0]='PHÒNG TRỌ';g[1]='cob';g[2]='white'}}
   if(s){s0=s.t;const room=Wp-8,v=sgVariants(s0);let t=v.find(t=>sign7W(t)<=room);if(!t)t=v.find(t=>signW(t)<=Wp-6)||v[v.length-1];s.t=t}
   if(g){g0=g[0];g[0]=sgFit(g0,Wp-6,signW)}}catch(e){}
  try{if(s&&sgZones.cur)sgZones.cur.push([o.x*TS+1,o.y*TS+51,o.x*TS+o.w*TS-1,o.y*TS+69])}catch(e){}
  try{return _b.apply(this,arguments)}finally{if(s&&s0!=null)s.t=s0;if(g&&g0!=null)g[0]=g0;if(s&&sk)Object.assign(s,sk);if(g&&gk)gk.forEach((v,i)=>g[i]=v)}}}
// power wires (front layer, 2×1 px dabs) must not run across the painted letters of a sign board
function sgZones(){return sgZones.cur||[]}
function sgWireSafe(fn){return f=>{const Z=sgZones(),W={'#2a2a30':1,'#3a3a40':1,'#33333a':1};if(!Z.length)return fn(f);
  const P=new Proxy(f,{get(t,k){if(k==='fillRect')return(a,b,w,h)=>{if(w<=2&&h<=1&&W[String(t.fillStyle).toLowerCase()]&&Z.some(z=>a+w>z[0]&&a<z[2]&&b>=z[1]&&b<z[3]))return;t.fillRect(a,b,w,h)};const v=t[k];return typeof v==='function'?v.bind(t):v},
   set(t,k,v){t[k]=v;return true}});return fn(P)}}
// ---------- neat parking: bikes seen from behind, standing in painted bays ----------
function sgBikeRear(x,cx,by,c,extra){R(x,'#00000030',cx-4,by-1,9,2);
  R(x,'#3a3a40',cx-6,by-15,13,1);R(x,'#3a3a40',cx-6,by-18,1,3);R(x,'#3a3a40',cx+6,by-18,1,3);R(x,'#c0c0c8',cx-7,by-19,2,2);R(x,'#c0c0c8',cx+6,by-19,2,2); // bars, mirrors
  R(x,'#1e1e22',cx-1,by-6,3,6);R(x,'#4a4a52',cx,by-6,1,5);                                  // rear tyre
  R(x,shade(c,.7),cx-3,by-11,7,6);R(x,c,cx-3,by-12,7,5);R(x,shade(c,1.2),cx-3,by-12,7,1);  // body
  R(x,'#2a2a2a',cx-2,by-14,5,3);R(x,'#444',cx-2,by-14,5,1);                                  // seat
  R(x,'#e8443a',cx-1,by-9,3,1);R(x,'#f4efe4',cx-2,by-7,5,2);R(x,'#6a6e78',cx-1,by-7,3,1);  // tail light, plate
  if(extra==='helm'){disc(x,cx+6,by-16,2,'#f6ce4a');R(x,'#ffffff88',cx+5,by-17,1,1)}else if(extra==='box'){R(x,'#2b1d16',cx-3,by-19,7,6);R(x,'#c9935a',cx-2,by-18,5,4);R(x,'#efc98f',cx,by-18,1,4)}}
function sgBays(x,X,Y,n,bw,cols,extras){R(x,'#00000018',X,Y,n*bw+1,16);
  for(let k=0;k<=n;k++)R(x,'#faf6ec',X+k*bw,Y+2,1,13);R(x,'#faf6ec',X,Y+15,n*bw+1,1);
  for(let k=0;k<n;k++){if(!cols[k])continue;sgBikeRear(x,X+k*bw+Math.floor(bw/2),Y+14,cols[k],extras&&extras[k])}}
// the lot between the petrol station and the avenue (row 18, x 56..59): a concrete pad, five bays, a post with a P board
function sgLot(x){const X=56*TS,Y=18*TS;pwSlabs(x,X,Y,4*TS,TS,'#c9c4b8','#b6b0a3',16);R(x,'#a8a39a',X,Y,4*TS,1);R(x,'#00000020',X,Y+TS-1,4*TS,1);
  sgBays(x,X+1,Y,4,12,['#d9443a','#2f6fb5','','#2b2b30'],['helm','','','box']);
  // the board: blue P square + the name, on a short post at the left end of the lot (clear of the tree crowns above)
  const t=sgFit('GIỮ XE',44,signW),tw=signW(t),bw=tw+17,bx=X,by=Y-18;
  R(x,'#5e3a22',bx+4,by+10,2,9);R(x,'#00000030',bx+3,Y+1,5,1);R(x,SG.ink,bx,by,bw,11);R(x,'#f6ce4a',bx+1,by+1,bw-2,9);R(x,'#ffffff55',bx+1,by+1,bw-2,1);
  R(x,'#2f5fa8',bx+2,by+2,9,7);signText(x,bx+4,by+3,'P',SG.white,null);signText(x,bx+13,by+3,t,SG.ink,null)}
// the apartment forecourt bikes (x 75..77, row 20)
function sgAptBikes(x){sgBays(x,75*TS,20*TS,4,12,['#2b2b30','#e8443a','#7fb069','#c9b4dc'],['','helm','','']);}
// ---------- the player's bike: never left at the water line or on a basket boat ----------
function sgNearWater(px,py){const m=MAPS.town;if(!m)return false;const tx=Math.floor(px/TS),ty=Math.floor((py-2)/TS);
  for(let dy=0;dy<=2;dy++)for(let dx=-1;dx<=1;dx++){const r=m.g[ty+dy];if(r&&r[tx+dx]==='w')return true}
  return (m.boats||[]).some(([a,b])=>Math.abs(a*TS+16-px)<28&&Math.abs(b*TS+8-py)<20)}
function sgSafeBike(b){const m=MAPS.town;if(!b||!m||!sgNearWater(b.x,b.y))return b;const tx=Math.floor(b.x/TS);
  for(let ty=Math.floor((b.y-2)/TS);ty>2;ty--){const nb={x:b.x,y:ty*TS+14};if(!m.solid[ty][tx]&&m.g[ty][tx]!=='w'&&!sgNearWater(nb.x,nb.y))return nb}return b}
{const _d=dismount;dismount=function(){const r=_d.apply(this,arguments);try{if(S&&S.bikeP){const nb=sgSafeBike(S.bikeP);if(nb!==S.bikeP){S.bikeP=nb;toast(LANG==='vi'?'🛵 Dựng xe lên chỗ cát khô, khỏi dính nước.':'🛵 You stand the bike up on dry sand, away from the water.')}}}catch(e){}return r}}
{const _bp=bikeP;bikeP=function(){const b=_bp.apply(this,arguments);try{if(b&&!PL.ride&&S){const nb=sgSafeBike(b);if(nb!==b)S.bikeP=nb;return S.bikeP}}catch(e){}return b}}
// ---------- language changes rebuild the baked maps (town + island) ----------
{const _bt=buildTown;buildTown=function(){const m=_bt.apply(this,arguments);try{m._sl=typeof LANG!=='undefined'?LANG:'vi';m._sn=sgShopOpen();const Z=[];m.paint.unshift(()=>{Z.length=0;sgZones.cur=Z});m.paint.push(()=>{sgZones.cur=null});m.front=(m.front||[]).map(fn=>{const w=sgWireSafe(fn);return f=>{sgZones.cur=Z;try{w(f)}finally{sgZones.cur=null}}})}catch(e){}return m}}
if(typeof buildIsland==='function'){const _bi=buildIsland;buildIsland=function(){const m=_bi.apply(this,arguments);try{m._sl=typeof LANG!=='undefined'?LANG:'vi'}catch(e){}return m}}
function sgSync(){try{if(typeof MAPS!=='object')return false;let ch=false;
  if(MAPS.town&&(MAPS.town._sl!==LANG||MAPS.town._sn!==sgShopOpen())){MAPS.town=buildTown(MAPS.town.tier||0);bake(MAPS.town);ch=true}
  if(MAPS.island&&MAPS.island._sl!==LANG&&typeof buildIsland==='function'){MAPS.island=buildIsland();bake(MAPS.island);ch=true}
  return ch}catch(e){console.error(e);return false}}
{const _sm=setMap;setMap=function(){try{sgSync()}catch(e){}return _sm.apply(this,arguments)}}
setInterval(()=>{try{if(MAPS.town&&(MAPS.town._sl!==LANG||MAPS.town._sn!==sgShopOpen()))sgSync()}catch(e){}},600);
// the island is built before this file: rebuild it here once so it carries the stamp (the town is rebuilt by v34z.js)
try{MAPS.island=buildIsland();bake(MAPS.island)}catch(e){}
