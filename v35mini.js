// ===== v3.5 mini-game feedback and polish (owner: mini-game engineer) =====
// Gemini playthrough items: SEO result tip, livestream (no empty box, no back-to-back duplicate comments,
// a clear target highlight, a blinking/talking host), photo shoot (home lighting cap explained, focus brackets on the crosshair).
// Only wraps mgShell / mgEnd / seoGame / liveGame / photoGame and the canvas context of one game. Scoring is untouched.
const M35T={vi:{
  seoAdd:(n,w,s)=>`💡 Còn trống ${n} ký tự. Thêm ${w} thì tiêu đề được ${s}/100.`,
  seoSwap:(a,b,s)=>`💡 Tiêu đề hết chỗ rồi. Đổi ${a} sang ${b} thì được ${s}/100.`,
  seoFirst:d=>`💡 Đưa tên sản phẩm lên đầu tiêu đề: +${d} điểm.`,
  seoPen:(sp,br)=>`💡 Bị trừ điểm: ${[sp?`từ spam −${sp*20}`:'',br?'mượn tên hãng −30':''].filter(Boolean).join(', ')}.`,
  seoBest:'💡 Đây đã là tiêu đề tốt nhất cho sản phẩm này trong 60 ký tự.',
  more:n=>`${n} từ khóa nữa`,
  phHome:'💡 Ánh sáng ở nhà chỉ cho tối đa 75/100 (81 nếu chọn đúng phông). Ra Studio Ảnh trong phố được tới 95–100, hải đăng ngoài đảo tới 100.',
  phBg:(b,p)=>`Phông “${b}” hợp ngành hàng này hơn (+${p}%).`,
  phH:'Chọn phông nền, rồi bấm Chụp khi sản phẩm nằm ngay tâm ngắm và khung lấy nét quanh tâm chuyển xanh (3 tấm).'},
 en:{
  seoAdd:(n,w,s)=>`💡 ${n} characters still free. Adding ${w} would make it ${s}/100.`,
  seoSwap:(a,b,s)=>`💡 The title is full. Swapping ${a} for ${b} would make it ${s}/100.`,
  seoFirst:d=>`💡 Put the product name first: +${d} points.`,
  seoPen:(sp,br)=>`💡 Penalties: ${[sp?`spam words −${sp*20}`:'',br?'borrowed brand name −30':''].filter(Boolean).join(', ')}.`,
  seoBest:'💡 That is the best possible title for this product within 60 characters.',
  more:n=>`${n} more keywords`,
  phHome:'💡 Home lighting caps photos at 75/100 (81 with the matching backdrop). The Photo Studio in town reaches 95–100, the lighthouse on the island 100.',
  phBg:(b,p)=>`The “${b}” backdrop suits this category better (+${p}%).`,
  phH:'Pick a backdrop, then press Snap when the product is under the crosshair and the focus brackets around it turn green. 3 shots.'}};
const m35t=()=>M35T[LANG]||M35T.vi;
// the focus indicator now sits on the crosshair, so the hint names it
try{V20T.vi.phH=M35T.vi.phH;V20T.en.phH=M35T.en.phH}catch(e){}
document.head.insertAdjacentHTML('beforeend',`<style>#mg.mgpre #mgcv{display:none!important}
.mgres p.mgtip{font-size:13px;line-height:1.4;text-align:left;margin:6px 0;padding:5px 8px;background:rgba(246,206,74,.25);border-left:3px solid #c99a1e;border-radius:2px}</style>`);
function m35Last(){const a=document.querySelectorAll('#mg');return a.length?a[a.length-1]:null}
function m35Tip(lines){return lines.filter(Boolean).map(l=>`<p class="mgtip">${l}</p>`).join('')}
// ---------- 1. no big empty box before Start (every canvas mini-game shares mgShell) ----------
{const _ms=mgShell;mgShell=function(){const o=_ms.apply(this,arguments);try{o.classList.add('mgpre');const go=o.querySelector('#mgGo');if(go)go.addEventListener('click',()=>o.classList.remove('mgpre'))}catch(e){}return o}}
// ---------- 2. result tips: mgEnd asks the overlay for extra lines ----------
{const _me=mgEnd;mgEnd=function(o,html,done){try{const m=o&&o.__m35;if(m&&m.tip){const t=m.tip(html);if(t)html+=t}}catch(e){console.error(e)}return _me.call(this,o,html,done)}}
// ---------- 3. SEO title: explain what held the score back ----------
// Same formula as seoGame (v20.js): best = top-4 keyword value (vol×rel) + 3 for the name; got = 3×(name first 1 / elsewhere .7 / missing .3) + Σ vol×rel;
// score = min(1,got/best) − .2×spam − .3×brand. The tip is only shown when this model reproduces the game's own number.
function m35SeoModel(i){const v=V(),p=G.prods[i],c=catOf(),main=pn(p.key).replace(/ \(.*\)$/,''),
  kw=v.kw[c].map(w=>({w,val:(1+Math.floor(hsh(p.key+w,1)*4))*(.55+hsh(p.key+w,2)*.45)})),
  best=kw.map(k=>k.val).sort((a,b)=>b-a).slice(0,4).reduce((a,b)=>a+b,0)+3;
  const score=(words,first,spam,brand)=>{const inc=words.includes(main),got=3*(first===main?1:inc?.7:.3)+kw.filter(k=>words.includes(k.w)).reduce((a,k)=>a+k.val,0);
    return Math.max(0,Math.min(1,Math.min(1,got/best)-.2*spam-(brand?.3:0)))};
  const len=ws=>ws.join(' ').length;
  // best subset of the given candidate keywords that fits next to `base` (≤60 chars)
  const bestAdd=(base,cands,first,spam,brand)=>{let top={sc:score(base,first,spam,brand),add:[]};const n=cands.length;
    for(let m=1;m<(1<<n);m++){const add=cands.filter((k,j)=>m>>j&1).map(k=>k.w),ws=[...base,...add];if(len(ws)>60)continue;const s=score(ws,first,spam,brand);if(s>top.sc+1e-9||(Math.abs(s-top.sc)<1e-9&&add.length<top.add.length&&add.length))top={sc:s,add}}return top};
  return{v,main,kw,best,score,len,bestAdd}}
function m35SeoTip(i,st,html){const M=m35SeoModel(i),T=m35t(),q=w=>`“${w}”`,{main,kw}=M;
  let words=st.words.length?st.words:[main],first=st.first||(words.includes(main)?null:words[0]);if(!st.words.length)first=main;
  const spam=M.v.spam.filter(w=>words.includes(w)).length,brand=words.includes(M.v.brand),sc=M.score(words,first,spam,brand),R=s=>Math.round(s*100);
  const shown=(html.match(/(\d+)\/100/)||[])[1];if(shown===undefined||+shown!==R(sc)){console.warn('m35 seo model mismatch',shown,R(sc));return ''}
  const out=[];if(spam||brand)out.push(T.seoPen(spam,brand));
  const clean=words.filter(w=>w===main||kw.some(k=>k.w===w)),unused=kw.filter(k=>!words.includes(k.w));
  if(words.includes(main)&&first!==main){const d=R(M.score(words,main,spam,brand))-R(sc);if(d>=2)out.push(T.seoFirst(d))}
  else if(!words.includes(main)){const d=R(M.score([main,...words],main,spam,brand))-R(sc);if(d>=2&&M.len([main,...words])<=60)out.push(T.seoFirst(d))}
  if(out.length<2){const free=60-M.len(words),a=M.bestAdd(words,unused,first,spam,brand);
    if(a.add.length&&R(a.sc)-R(sc)>=3){const w=a.add.length<=3?a.add.map(q).join(' + '):T.more(a.add.length);out.push(T.seoAdd(free,w,R(a.sc)))}
    else{// full title: compare with the best clean title (name first)
      const opt=M.bestAdd([main],kw,main,0,false),cur=R(M.score(clean,first,0,false));
      if(R(opt.sc)-cur>=3){const miss=opt.add.filter(w=>!clean.includes(w)),extra=clean.filter(w=>w!==main&&!opt.add.includes(w));
        if(miss.length&&extra.length&&!spam&&!brand)out.push(T.seoSwap(extra.slice(0,2).map(q).join(' + '),miss.slice(0,2).map(q).join(' + '),R(opt.sc)))}
      else if(!spam&&!brand&&first===main&&R(sc)<100&&R(sc)>=R(opt.sc))out.push(T.seoBest)}}
  return m35Tip(out.slice(0,2))}
{const _sg=seoGame;seoGame=function(i){const r=_sg.apply(this,arguments);try{const o=m35Last();if(o){o.__m35={g:'seo',tip:html=>o.__m35.st?m35SeoTip(i,o.__m35.st,html):''};
   o.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#seook'))return;const title=(o.querySelector('.seo-t')||{}).textContent||'',
     words=[...o.querySelectorAll('#mgctl [data-j].on')].map(b=>(b.firstChild&&b.firstChild.textContent||'').trim()).filter(Boolean),
     first=words.filter(w=>title===w||title.startsWith(w+' ')).sort((a,b)=>b.length-a.length)[0]||null;o.__m35.st={words,first}},true)}}catch(e){console.error(e)}return r}}
// ---------- 4. canvas helper: intercept one game's draw calls (the game keeps its own loop and scoring) ----------
function m35Hook(cvm,h){const x=cvm.getContext('2d'),fr=x.fillRect.bind(x),di=x.drawImage.bind(x),ft=x.fillText.bind(x);
  x.fillRect=function(a,b,w,hh){if(h.fillRect&&h.fillRect(x,fr,a,b,w,hh)===false)return;fr(a,b,w,hh);h.afterRect&&h.afterRect(x,fr,a,b,w,hh)};
  x.drawImage=function(){if(h.drawImage){const r=h.drawImage(x,di,arguments);if(r===false)return}return di.apply(null,arguments)};
  x.fillText=function(s,a,b){ft.apply(null,arguments);h.afterText&&h.afterText(x,fr,s,a,b)};return x}
// ---------- 5. livestream ----------
// 5a. no repeat of any of the last 3 comments (the pool has 13 lines for 14 comments, so a repeat later in the stream is fine)
function m35Pool(arr){const hist=[];return new Proxy(arr,{get(t,k){if(typeof k==='string'&&/^\d+$/.test(k)){let c=t[+k];if(hist.includes(c)){const ok=t.filter(e=>!hist.includes(e));if(ok.length)c=ok[Math.floor(Math.random()*ok.length)]}hist.push(c);if(hist.length>3)hist.shift();return c}return t[k]}})}
// 5b. host frames: blink and open mouth, drawn from the player's own portrait
const M35PF=new WeakMap();
function m35Frames(base){if(M35PF.has(base))return M35PF.get(base);let f=null;try{const mk=(blink,talk)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(base,0,0);
    const sk=x.getImageData(28,36,1,1).data,skin=`rgb(${sk[0]},${sk[1]},${sk[2]})`;
    if(blink)for(const cx of[26,38]){x.fillStyle=skin;x.fillRect(cx-2,27,5,3);x.fillStyle='#2a1a12';x.fillRect(cx-2,30,5,1)}
    if(talk){x.fillStyle='#6a2a22';x.fillRect(30,38,5,1);x.fillRect(31,39,3,1);x.fillStyle='#d4766a';x.fillRect(32,39,1,1)}return c};
   f={n:base,b:mk(1,0),t:mk(0,1),bt:mk(1,1)}}catch(e){f=null}M35PF.set(base,f);return f}
{const _lg=liveGame;liveGame=function(){let v=null,orig=null;try{v=V();orig=v.lvC;v.lvC=m35Pool(orig)}catch(e){}
  let r;try{r=_lg.apply(this,arguments)}finally{try{if(v&&orig)v.lvC=orig}catch(e){}}
  try{const o=m35Last(),cvm=o&&o.querySelector('#mgcv');if(cvm){let talkTo=0,hy=-99,t0=performance.now();
    o.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-a]'))talkTo=performance.now()+1100},true);
    const gold=()=>RM?'#ffd35c':(Math.floor(performance.now()/260)%2?'#ffd35c':'#fff1a8');
    m35Hook(cvm,{
     fillRect(x,fr,a,b,w,h){if(a===0&&b===0&&w===160&&h===200)hy=-99;
       if(a===3&&w===154&&h===18&&String(x.fillStyle).toLowerCase()==='#ffd35c'){hy=b+1;x.fillStyle=gold();return}// thicker, pulsing ring for the target
       if(a===4&&w===152&&h===16&&b===hy){x.fillStyle='#62508c'}},// and a lighter card
     afterRect(x,fr,a,b,w,h){if(a===3&&w===154&&h===18&&b+1===hy)fr(2,b,1,h)},
     afterText(x,fr,s,a,b){if(a===7&&b===hy+12){const c=x.fillStyle;x.fillStyle=gold();fr(0,hy+3,1,10);fr(1,hy+4,1,8);fr(2,hy+5,1,6);x.fillStyle=c}},// ▶ at the left edge
     drawImage(x,di,args){const im=args[0];if(args.length===5&&args[1]===48&&args[2]===24&&args[3]===64&&im&&PORT&&(im===PORT.me||(PORTX.me&&im===PORTX.me.n))){const f=m35Frames(im);if(!f)return;
       const now=performance.now(),el=now-t0,blink=(el%3300)<140||(el%9900>3560&&el%9900<3700),talk=(now<talkTo||(el%4200)<1200)&&Math.floor(now/150)%2===0;
       di(blink&&talk?f.bt:blink?f.b:talk?f.t:f.n,48,24,64,64);return false}}})}}catch(e){console.error(e)}return r}}
// ---------- 6. photo shoot ----------
// Score (v20.js): q × {home .75, studio .95, island 1} × 1.08 on the category's best backdrop × 1.06 for Nature at the island, capped at 1.
const M35BG={beauty:1,fashion:2,pet:2,life:0};
const m35BgF=(bg,loc)=>(bg===M35BG[catOf()]?1.08:1)*(loc==='island'&&bg===2?1.06:1);
function m35PhotoTip(loc,bg){const T=m35t(),v=V(),out=[];if(loc==='home')out.push(T.phHome);
  if(bg>=0){let bb=bg;for(const k of[0,1,2])if(m35BgF(k,loc)>m35BgF(bb,loc)+1e-9)bb=k;if(bb!==bg){const pct=Math.round((m35BgF(bb,loc)/m35BgF(bg,loc)-1)*100);if(pct>0){const l=T.phBg(v.phBg[bb],pct);if(out.length)out[0]+=' '+l;else out.push('💡 '+l)}}}
  return m35Tip(out)}
{const _pg=photoGame;photoGame=function(i,loc){const r=_pg.apply(this,arguments);try{const o=m35Last(),cvm=o&&o.querySelector('#mgcv');if(o&&cvm){const st={bg:-1};
   o.__m35={g:'photo',tip:()=>m35PhotoTip(loc,st.bg)};
   o.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bg]');if(b)st.bg=+b.dataset.bg},true);
   // focus brackets on the crosshair replace the far-right focus bar (same focus value, same green/yellow/red zones)
   m35Hook(cvm,{fillRect(x,fr,a,b,w,h){if(a===146&&w===8&&b===32)return false;
     if(a===144&&w===12&&h===4){if(st.bg<0)return false;const fz=Math.max(0,Math.min(1,(152-b)/120)),col=fz>.72?'#7fe08a':fz>.5?'#ffd35c':'#e8443a',s=12+Math.round((1-fz)*14),L=6,cx=80,cy=92;
       for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const X=sx<0?cx-s:cx+s-2,Y=sy<0?cy-s:cy+s-2,hx=sx<0?X:X-L+2,vy=sy<0?Y:Y-L+2;
         x.fillStyle='#1a1422';fr(hx-1,Y-1,L+2,4);fr(X-1,vy-1,4,L+2);x.fillStyle=col;fr(hx,Y,L,2);fr(X,vy,2,L)}
       return false}}})}}catch(e){console.error(e)}return r}}
