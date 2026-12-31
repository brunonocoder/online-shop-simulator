// ===== Ads: OFF by default. Google H5 Games Ads (Ad Placement API, via AdSense) on the web; the same code serves AdMob units inside an app WebView.
// To turn on: an approved AdSense account + H5 Games Ads beta access + your own domain. Fill ADS below, set on:true, rebuild. See docs/ADS.md.
// Preview the placements now with ?adtest=1 (grey placeholders, no real ads, no network).
const ADS={on:false,client:'',        // 'ca-pub-XXXXXXXXXXXXXXXX' (AdSense publisher ID)
  test:true,                          // data-adbreak-test="on" until Google approves the game; set false to serve real ads
  admobInter:'',admobReward:'',       // 'ca-app-pub-…/…' only if the game runs inside an Android/iOS app WebView
  banner:'',                          // AdSense display ad slot ID for the title/ending banner (optional)
  firstMonth:3,gapMonths:3,           // no interstitial before month 3, then at most once every 3 months
  rewardPerDay:1};                    // opt-in "watch an ad for +1 time slot", once per in-game day
const ADQ=new URLSearchParams(location.search),ADTEST=ADQ.get('adtest')==='1';
const ADHOST=!/claude\.ai|claudeusercontent|anthropic/.test(location.hostname)&&location.protocol.startsWith('http');
const ADLIVE=ADS.on&&ADS.client&&ADHOST;let ADON=()=>ADLIVE||ADTEST;
const ADT={vi:{lbl:'Quảng cáo',rwQ:'Hết ô thời gian rồi. Xem một quảng cáo ngắn để có thêm 1 ô hôm nay?',rwY:'📺 Xem quảng cáo (+1 ô)',rwN:'Thôi, đi ngủ',rwOk:'⏳ +1 ô thời gian. Cảm ơn bạn đã ủng hộ game!',rwSkip:'Quảng cáo chưa xem hết nên chưa có ô thêm.',ph:'Vị trí quảng cáo (xem thử)',int:'Quảng cáo giữa tháng (xem thử)'},
 en:{lbl:'Advertisement',rwQ:'You\'re out of time slots. Watch a short ad for 1 more slot today?',rwY:'📺 Watch an ad (+1 slot)',rwN:'No thanks',rwOk:'⏳ +1 time slot. Thanks for supporting the game!',rwSkip:'The ad wasn\'t finished, so no extra slot.',ph:'Ad placement (preview)',int:'Between-month ad (preview)'}};
const AT=()=>ADT[LANG]||ADT.vi;
if(ADLIVE){const s=document.createElement('script');s.async=true;s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADS.client;s.crossOrigin='anonymous';s.onload=()=>{window.ADS_READY=1};s.dataset.adClient=ADS.client;
  if(ADS.test)s.dataset.adbreakTest='on';if(ADS.admobInter)s.dataset.admobInterstitialSlot=ADS.admobInter;if(ADS.admobReward)s.dataset.admobRewardedSlot=ADS.admobReward;document.head.appendChild(s);
  window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){adsbygoogle.push(o)};adConfig({preloadAdBreaks:'on',sound:SND.on.music||SND.on.sfx?'on':'off'})}
function adPause(){try{if(SND.ctx)SND.ctx.suspend()}catch(e){}}
function adResume(){try{if(SND.ctx&&!document.hidden)SND.ctx.resume()}catch(e){}}
// preview overlay used by ?adtest=1
function adFake(text,ms,done){const d=document.createElement('div');d.id='adfake';d.innerHTML=`<div><small>${AT().lbl}</small><b>${text}</b><i>${Math.round(ms/1000)}s</i></div>`;document.body.appendChild(d);adPause();
  let t=Math.round(ms/1000);const iv=setInterval(()=>{t--;const i=d.querySelector('i');if(i)i.textContent=t+'s';if(t<=0){clearInterval(iv);d.remove();adResume();done&&done(true)}},1000)}
// interstitial: only at a natural break (between months), never in the first months, spaced out
function adNext(name,go){let fired=false;const fin=()=>{if(fired)return;fired=true;adResume();go()};
  const ok=S&&G&&G.mode==='story'&&G.month>=ADS.firstMonth&&(!S.adM||G.month-S.adM>=ADS.gapMonths);if(!ok)return go();
  if(ADTEST){S.adM=G.month;return adFake(AT().int,3000,fin)}if(!ADLIVE)return go();
  if(!window.ADS_READY)return go();S.adM=G.month;try{adConfig({sound:SND.on.music||SND.on.sfx?'on':'off'});adBreak({type:'next',name,beforeAd:adPause,afterAd:adResume,adBreakDone:fin});setTimeout(fin,12000)}catch(e){fin()}}
{const _a=afterClose;afterClose=function(){const a=arguments,self=this;if(!ADON())return _a.apply(self,a);adNext('month-'+(G?G.month:0),()=>_a.apply(self,a))}}
// rewarded: opt-in only, offered when the day's slots run out, once per day
function rewardOffer(){const t=AT();if(!S||!G||S.stage!=='day'||UI||(S.d.adRw||0)>=ADS.rewardPerDay)return;
  const grant=()=>{S.d.adRw=(S.d.adRw||0)+1;S.slots+=1;S.maxS=(S.maxS||6)+1;hud();save();toast(t.rwOk);sfx('good')};
  if(ADTEST)return say(null,[t.rwQ],[{t:t.rwY,fn:()=>adFake(t.ph,4000,grant)},{t:t.rwN,fn:()=>{}}]);
  if(!ADLIVE||!window.ADS_READY)return;try{adBreak({type:'reward',name:'extra-slot',beforeAd:adPause,afterAd:adResume,
    beforeReward:show=>say(null,[t.rwQ],[{t:t.rwY,fn:()=>show()},{t:t.rwN,fn:()=>{}}]),adDismissed:()=>toast(t.rwSkip),adViewed:grant,adBreakDone:()=>{}})}catch(e){}}
{const _u=use;use=function(n){const ok=_u(n);if(!ok&&ADON())setTimeout(rewardOffer,400);return ok}}
// banner: title screen and ending only, away from buttons, clearly labelled
function adBanner(host,where){if(!host||(!ADLIVE&&!ADTEST)||host.querySelector('.adslot'))return;const t=AT();
  if(ADTEST){host.insertAdjacentHTML('beforeend',`<div class="adslot ph" data-where="${where}"><small>${t.lbl}</small><div>${t.ph} · 320×50</div></div>`);return}
  return;host.insertAdjacentHTML('beforeend',`<div class="adslot" data-where="${where}"><small>${t.lbl}</small><ins class="adsbygoogle" style="display:inline-block;width:320px;height:50px" data-ad-client="${ADS.client}" data-ad-slot="${ADS.banner}"></ins></div>`);try{(adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}}
setInterval(()=>{try{const c=$('startCard');if(c&&$('start').style.display!=='none'&&c.offsetHeight&&(TVIEW==='title'||(G&&G.over)))adBanner(c,G&&G.over?'ending':'title')}catch(e){}},800);
document.head.insertAdjacentHTML('beforeend',`<style>
.adslot{margin:26px auto 0;max-width:340px;text-align:center}.adslot small{display:block;font:11px system-ui;opacity:.6;margin-bottom:2px}
.adslot.ph div{height:50px;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#ddd,#ddd 8px,#eee 8px,#eee 16px);border:2px dashed #999;border-radius:6px;font:12px system-ui;color:#555}
#adfake{position:fixed;inset:0;z-index:99;background:#000c;display:flex;align-items:center;justify-content:center}#adfake div{background:repeating-linear-gradient(45deg,#ddd,#ddd 10px,#eee 10px,#eee 20px);border:3px dashed #888;border-radius:12px;width:min(86vw,420px);height:min(60vh,520px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:16px system-ui;color:#333}
#adfake small{opacity:.6}#adfake i{font-style:normal;font-size:22px}
</style>`);
if(ADHOST){MT.vi.aboutP.push('<a href="privacy.html" target="_blank" rel="noopener">🔒 Chính sách quyền riêng tư</a>');MT.en.aboutP.push('<a href="privacy.html" target="_blank" rel="noopener">🔒 Privacy policy</a>')}
