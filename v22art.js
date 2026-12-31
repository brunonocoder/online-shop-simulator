// ===== v2.2 art pass: Saigon signboard pixel world, risograph UI, livelier animation =====
const SG={ink:'#2b1d16',paper:'#f4eee0',mint:'#8ec5ae',mintd:'#66a08c',must:'#e3ac45',mustd:'#ba842e',pink:'#e7a0a6',pinkd:'#c27680',blue:'#8fc0d8',blued:'#6898b6',cream:'#efe2c6',creamd:'#cebc98',lilac:'#c9b4dc',lilacd:'#9d86b8',
 teal:'#3f8f8a',tealD:'#266260',cob:'#2f5fa8',red:'#ce3a30',redD:'#962622',yel:'#f6ce4a',white:'#faf6ec',conc:'#a9a39a',concd:'#767068',shadow:'#4a3f5c',leaf:'#4f8a4a',leafd:'#346034',terra:'#c46242',wood:'#8a5a3a',woodd:'#623e28',box:'#be905a',boxd:'#966c40',inside:'#34282a'};
// hand-painted block letters, 4×5 (5×5 for wide ones); tone marks drawn as separate strokes
const BF={A:'0110100111111001',B:'1110100111101001',C:'0111100010001000',D:'1110100110011001',E:'1111100011101000',G:'0111100010111001',H:'1001100111111001',I:'111010010010',K:'1001101011001010',L:'1000100010001000',
 M:'1000111011101011000110001',N:'1001110110111001',O:'0110100110011001',P:'1110100111101000',R:'1110100111101010',S:'0111100001100001',T:'1111100100001000010000100',U:'1001100110011001',X:'1001100101101001',Y:'1000101010001000010000100',V:'1001100110010110',Q:'0110100110011011',F:'1111100011101000',W:'1000110001101011101110001'};
const BFL={A:'1001',B:'1110',C:'0111',D:'1110',E:'1111',G:'0111',H:'1001',I:'111',K:'1001',L:'1111',N:'1001',O:'0110',P:'1000',R:'1001',S:'1110',U:'0110',X:'1001',V:'0110',Q:'0111',F:'1000'};
function glyph(ch){const g=BF[ch];if(!g)return null;const w=g.length===25?5:g.length===12?3:4,rows=[];for(let i=0;i<g.length;i+=w)rows.push(g.slice(i,i+w));if(rows.length<5)rows.push(BFL[ch]||rows[rows.length-1]);return rows}
const BMARK={'\u0301':[[1,-2],[2,-3]],'\u0300':[[1,-3],[2,-2]],'\u0309':[[1,-3],[2,-3],[2,-2]],'\u0303':[[0,-2],[1,-3],[2,-2],[3,-3]],'\u0323':[[1,7],[2,7]],'\u0302':[[0,-2],[1,-3],[2,-2]],'\u0306':[[0,-3],[1,-2],[2,-3]]};
function signText(x,X,Y,s,col,sh){let cx0=X;for(const ch of s){if(ch===' '){cx0+=3;continue}if(ch==='·'){R(x,col,cx0,Y+2,1,1);cx0+=3;continue}
  const d=ch.normalize('NFD'),base=d[0].toUpperCase(),mk=d.slice(1),dd=base==='Đ'||ch==='đ'||ch==='Đ';let g=glyph(dd?'D':base);if(!g){cx0+=3;continue}const w=g[0].length,horn=mk.includes('\u031b');
  for(let j=0;j<5;j++)for(let i=0;i<w;i++)if(g[j][i]==='1'){if(sh)R(x,sh,cx0+i+1,Y+j+1,1,1);R(x,col,cx0+i,Y+j,1,1)}
  if(dd)R(x,col,cx0-1,Y+2,1,1);if(horn){R(x,col,cx0+w,Y-1,1,2)}
  for(const m of mk)for(const [a,b] of (BMARK[m]||[]))R(x,col,cx0+a+(w===5?1:0),b<0?Y+b:Y+b-1,1,1);cx0+=w+1+(horn?1:0)}return cx0-X}
const signW=s=>{let w=0;for(const ch of s){if(ch===' '||ch==='·'){w+=3;continue}const g=glyph(ch.normalize('NFD')[0].toUpperCase().replace('Đ','D'));w+=(g?g[0].length:2)+1+(ch.normalize('NFD').includes('\u031b')?1:0)}return w-1};
// which sign each building gets (by its top-left tile)
const SGSIGN={'1,2':['SHOP ONLINE','red','yel'],'10,2':['CHỢ SỈ BÀ SÁU','cob','yel'],'22,2':['CÀ PHÊ KHẢI','teal','white'],'23,13':['KHO HÀNG','yel','red'],'33,2':['STUDIO ẢNH','pink','ink'],'6,2':['HTX DỪA BIỂN','mint','redD']};
const SGWALL=['mint','must','pink','blue','cream','lilac'],SGCOL={'1,2':'must','10,2':'blue','22,2':'mint','23,13':'pink','33,2':'lilac','6,2':'cream'};
building=function(x,o){const X=o.x*TS,Y=o.y*TS,Wp=o.w*TS,H6=6*TS,key=o.x+','+o.y,hv=hash(o.x,o.y,7),ck=SGCOL[o.x+','+o.y]||SGWALL[(o.x*3+o.y)%SGWALL.length],col=SG[ck],cd=SG[ck+'d'],sg=SGSIGN[key];
  // roof seen from the street: parapet, flat roof, stainless water tank, a pot or two
  R(x,'#00000022',X+2,Y+H6-2,Wp,4);R(x,cd,X,Y,Wp,14);R(x,SG.conc,X+2,Y+2,Wp-4,8);R(x,SG.concd,X+2,Y+9,Wp-4,1);R(x,col,X,Y+12,Wp,2);R(x,SG.ink,X,Y+14,Wp,1);
  if(hv>.35){const tx=X+Wp-22-Math.floor(hv*12);R(x,SG.concd,tx,Y-6,14,12);R(x,'#d9dcde',tx+1,Y-6,12,11);R(x,'#ffffff',tx+2,Y-5,3,9);R(x,SG.concd,tx+1,Y+1,12,1);R(x,SG.concd,tx+2,Y+6,2,3);R(x,SG.concd,tx+10,Y+6,2,3)}
  R(x,SG.terra,X+5,Y+3,5,4);R(x,SG.leaf,X+4,Y,7,4);R(x,SG.leafd,X+5,Y+2,5,1);
  // upper floor: wall, louvered shutters, balcony railing, plants, laundry
  R(x,col,X,Y+15,Wp,41);R(x,cd,X+Wp-3,Y+15,3,41);R(x,cd,X,Y+15,Wp,1);
  const wins=(o.win&&o.win.length?o.win:[1,o.w-3]).filter(w=>w<o.w-1);
  for(const w of wins){const wx=X+w*TS+1,wy=Y+19,ww=TS+12>Wp-w*TS-4?TS:TS+12;R(x,SG.ink,wx,wy,ww,17);R(x,SG.shadow,wx+1,wy+1,ww-2,15);const n=ww>20?3:2,sw=Math.floor((ww-2)/n);
    for(let k=0;k<n;k++){const sx=wx+1+k*sw,cc=o.x%2?SG.teal:SG.cob,dk=o.x%2?SG.tealD:SG.shadow;R(x,cc,sx,wy+1,sw-1,15);for(let yy=wy+2;yy<wy+16;yy+=2)R(x,dk,sx,yy,sw-1,1)}
    if(hash(w,o.x,3)>.45){R(x,SG.yel,wx+Math.floor(ww/2)-2,wy+3,4,11);R(x,'#ffecaa',wx+Math.floor(ww/2)-1,wy+4,2,9)}}
  const by=Y+40;R(x,SG.ink,X+2,by+10,Wp-4,2);R(x,SG.ink,X+2,by,Wp-4,1);for(let xx=X+3;xx<X+Wp-3;xx+=3)R(x,SG.ink,xx,by,1,10);
  for(let k=0;k<Math.max(2,Math.floor(o.w/2.5));k++){const px=X+6+k*Math.floor((Wp-12)/Math.max(2,Math.floor(o.w/2.5)));R(x,SG.terra,px,by+5,6,5);R(x,SG.leaf,px-1,by+1,8,5);R(x,SG.leafd,px,by+3,6,1);R(x,SG.leaf,px+2,by-1,2,2)}
  if(hv<.5){R(x,SG.concd,X+4,by-4,Wp-8,1);['red','white','cob','yel','pink'].slice(0,Math.min(5,o.w-1)).forEach((c,k)=>R(x,SG[c],X+8+k*10,by-3,6,k%2?7:5))}
  R(x,SG.conc,X+Wp-14,Y+38,9,6);R(x,SG.concd,X+Wp-13,Y+39,7,1);R(x,SG.concd,X+Wp-13,Y+41,7,1);
  // ground floor: hand-painted signboard, striped awning, rolling shutter, goods, doorway
  const sy=Y+56;R(x,SG.ink,X+1,sy,Wp-2,13);R(x,sg?SG[sg[1]]:SG.red,X+2,sy+1,Wp-4,11);R(x,'#ffffff55',X+2,sy+1,Wp-4,1);
  if(sg){const t=sg[0],tw=signW(t);signText(x,X+Math.max(3,Math.floor((Wp-tw)/2)),sy+4,t,SG[sg[2]],SG.ink)}
  const ay=sy+13;for(let xx=X+1;xx<X+Wp-1;xx+=6){R(x,o.awn&&o.awn.length?o.awn:SG.red,xx,ay,3,4);R(x,SG.white,xx+3,ay,3,4)}R(x,SG.ink,X+1,ay+4,Wp-2,1);
  const oy=ay+5,oh=Y+H6-oy;R(x,SG.ink,X+2,oy,Wp-4,oh);R(x,SG.inside,X+3,oy,Wp-6,oh);R(x,SG.conc,X+3,oy,Wp-6,5);for(let yy=oy+1;yy<oy+5;yy+=2)R(x,SG.concd,X+3,yy,Wp-6,1);
  for(let k=0;k<o.w;k++){const gx=X+4+k*TS;if(o.door!=null&&Math.abs(gx+6-(o.door*TS+8))<12)continue;R(x,SG.woodd,gx,oy+7,TS-2,2);R(x,[SG.red,SG.yel,SG.cob,SG.pink,SG.leaf][(k+o.x)%5],gx+2,oy+3+1,4,3);R(x,[SG.yel,SG.pink,SG.mint,SG.red][(k+o.x)%4],gx+8,oy+4,4,3);R(x,SG.box,gx+1,oy+9,TS-4,Math.max(3,oh-11));R(x,SG.boxd,gx+1,oy+9,TS-4,1);R(x,SG.boxd,gx+6,oy+9,1,Math.max(3,oh-11))}
  if(o.door!=null){const dx=o.door*TS;R(x,SG.ink,dx,oy,TS,oh);R(x,'#1e1618',dx+1,oy+1,TS-2,oh-1);R(x,SG.yel,dx+3,oy+3,TS-6,2);R(x,'#ffecaa66',dx+2,oy+5,TS-4,oh-6)}
  // patterned cement tiles on the pavement in front
  for(let tx=X;tx<X+Wp;tx+=8){const ty=Y+H6;R(x,SG.cream,tx,ty,8,8);R(x,SG.creamd,tx,ty,8,1);R(x,SG.creamd,tx,ty,1,8);[[3,1],[4,1],[1,3],[6,3],[1,4],[6,4],[3,6],[4,6]].forEach(([a,b])=>R(x,SG.terra,tx+a,ty+b,1,1));[[3,3],[4,3],[3,4],[4,4]].forEach(([a,b])=>R(x,SG.teal,tx+a,ty+b,1,1))}};
// the painted signboards replace the old hanging signs on those buildings
{const _bt=buildTown;buildTown=function(t){const m=_bt.apply(this,arguments);try{m.signs=m.signs.filter(([sx,sy,i])=>!([0,1,2,5,6,11].includes(i)))}catch(e){}return m};try{const t=MAPS.town.tier||0;MAPS.town=buildTown(t);bake(MAPS.town)}catch(e){}}
{const _bi=typeof buildIsland==='function'?buildIsland:null;if(_bi){try{MAPS.island=buildIsland();bake(MAPS.island)}catch(e){}}}
// ---------- animation: step bounce, breathing, start/stop squash ----------
const ANIM={};
function drawBody(e,fr,R2,ts,bob0){const a=ANIM[e.k]||(ANIM[e.k]={mv:false,t:0,lf:-1}),mv=e.k==='me'?!!PL.walking:(e.f!==0||!!e.mv);
  if(mv!==a.mv){a.mv=mv;a.t=ts}const since=(ts-a.t)/1000;let sx=1,sy=1,oy=0;
  if(mv){oy=e.f===0?-1:0;if(since<.12){sx=1.06;sy=.93}}else{const b=(Math.sin(ts/650+e.k.length*1.3)+1)/2;sy=1-.03*b;sx=1+.015*b;if(since<.14){sx=1.08;sy=.92}}
  const w=16*sx,h=33*sy;cx.drawImage(fr[e.dir][e.f],R2(e.x-w/2-camX),R2(e.y+1-h-camY+oy+bob0),R2(w),R2(h))}
// vehicles bounce on the road
{const _v=drawVeh;drawVeh=function(v,R2){const moving=Math.abs(v.spd||v.v||1)>0.1&&!v.stop;const b=moving&&Math.floor(performance.now()/110+v.x*.07)%2?1:0;cx.save();cx.translate(0,R2(-b));const r=_v(v,R2);cx.restore();return r}}
// ---------- risograph UI theme ----------
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--riso-paper:#f4eee0;--riso-ink:#2b1d16;--riso-red:#e8483e;--riso-teal:#007880;--riso-yel:#f4ba32}
#ui .sheet{background:var(--riso-paper);background-image:radial-gradient(rgba(0,120,128,.10) 1px,transparent 1.3px);background-size:6px 6px;border:3px solid var(--riso-ink);box-shadow:5px 5px 0 rgba(232,72,62,.85),5px 5px 0 2px var(--riso-ink)}
#ui .sheet h2,#ui .sheet h3,.card h1,.card h2{text-shadow:2px 1px 0 rgba(232,72,62,.55);letter-spacing:.5px}
#ui .sheet button:not(.mini):not(.phapp):not(.sat):not([data-sri]):not([data-srt]){background:var(--riso-paper);border:2px solid var(--riso-ink);box-shadow:3px 3px 0 var(--riso-teal);color:var(--riso-ink)}
#ui .sheet button.go,#ui .sheet button.primary{background:var(--riso-red);color:#fff8ee;box-shadow:3px 3px 0 var(--riso-ink)}
#ui .sheet button:not(.mini):active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--riso-teal)}
#toast,.otk-i,#ordw,#quest,#ops{border-color:var(--riso-ink)!important;box-shadow:3px 3px 0 rgba(0,120,128,.8)!important}
.ph{background:#fbf6ea!important}.phs{background:var(--riso-teal)!important;color:#fff8ee!important}.phh{border-bottom:2px solid var(--riso-ink)}.phh b{color:var(--riso-ink)!important}
.pcard,.sax,.fop,.sap,.sab,.wb,.srwhy,.srsum,.am-card,.sao{box-shadow:2px 2px 0 rgba(0,120,128,.55)}
.sat.on{background:var(--riso-red)!important}.sax-chat{border-color:var(--riso-teal)!important}
</style>`);
