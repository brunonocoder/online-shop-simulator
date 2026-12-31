// ===== Native app (Capacitor): AdMob, save backup, Android back button, status bar, haptics. Does nothing in a browser.
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform()),PLAT=NATIVE?CAP.getPlatform():'web';
const capPlug=n=>{try{return CAP.registerPlugin(n)}catch(e){return null}};
// AdMob ad unit IDs. Empty = Google's test ads. Put your real IDs here before release and set test:false.
const NADS={on:true,test:true,android:{inter:'',reward:'',banner:''},ios:{inter:'',reward:'',banner:''}};
const NTEST={android:{inter:'ca-app-pub-3940256099942544/1033173712',reward:'ca-app-pub-3940256099942544/5224354917',banner:'ca-app-pub-3940256099942544/6300978111'},
 ios:{inter:'ca-app-pub-3940256099942544/4411468910',reward:'ca-app-pub-3940256099942544/1712485313',banner:'ca-app-pub-3940256099942544/2934735716'}};
const nid=k=>(NADS[PLAT]&&NADS[PLAT][k])||NTEST[PLAT][k];
const PRIV_URL='https://online-shop-simulator.vercel.app/privacy.html';
if(NATIVE){
  document.documentElement.classList.add('native','plat-'+PLAT);
  // 1) saves: keep a copy in native storage, restore it if the WebView storage was wiped
  const Pref=capPlug('Preferences'),_set=Storage.prototype.setItem,_rm=Storage.prototype.removeItem;
  localStorage.setItem=function(k,v){_set.call(this,k,v);if(k==='oss1-save')_rm.call(this,'oss1-wiped');if(/^oss1-/.test(k)&&Pref)Pref.set({key:k,value:String(v)}).catch(()=>{})};
  localStorage.removeItem=function(k){_rm.call(this,k);if(k==='oss1-save')_set.call(this,'oss1-wiped','1');if(/^oss1-/.test(k)&&Pref)Pref.remove({key:k}).catch(()=>{})};
  (async()=>{try{const {keys}=await Pref.keys();if(!localStorage.getItem('oss1-save')&&!localStorage.getItem('oss1-wiped')&&!sessionStorage.getItem('oss1-restored')&&keys.includes('oss1-save')){sessionStorage.setItem('oss1-restored','1');for(const k of keys){const {value}=await Pref.get({key:k});if(value!=null)_set.call(localStorage,k,value)}location.reload()}}catch(e){}})();
  // 2) status bar hidden for a full-screen game
  try{const SB=capPlug('StatusBar');SB.hide().catch(()=>{})}catch(e){}
  // 3) Android back button: close what's open, else open the menu, on the title screen leave the app
  try{const App=capPlug('App');App.addListener('backButton',()=>{if($('adfake')||$('mg')||($('cut')&&$('cut').offsetParent))return;
    for(const id of ['helpov','recov']){const o=$(id);if(o&&o.offsetParent){o.remove?o.remove():o.style.display='none';return}}
    if(UI&&$('ui').innerHTML){const b=['phb','pok','mx0','rx','phx','gsok'].map($).find(Boolean)||[...document.querySelectorAll('#ui button.ch:not([disabled])')].find(x=>x.textContent.trim()===T.close);if(b)b.click();return}
    if($('start')&&$('start').style.display!=='none'){if(typeof TVIEW!=='undefined'&&TVIEW!=='title'){TVIEW='title';startScreen();return}App.exitApp();return}try{showMenu20()}catch(e){}})}catch(e){}
  // 4) light haptics on good moments
  try{const H=capPlug('Haptics');let hT=0;const _s=sfx;sfx=function(k){const r=_s.apply(this,arguments);if(['cash','great','win','good'].includes(k)&&performance.now()-hT>400){hT=performance.now();H.impact({style:'LIGHT'}).catch(()=>{})}return r}}catch(e){}
  // 5) privacy policy link in About (store listings need it too)
  try{MT.vi.aboutP.push(`<a href="${PRIV_URL}" target="_blank" rel="noopener">🔒 Chính sách quyền riêng tư</a>`);MT.en.aboutP.push(`<a href="${PRIV_URL}" target="_blank" rel="noopener">🔒 Privacy policy</a>`)}catch(e){}
}
// ---------- AdMob (native ads) ----------
const AM=NATIVE&&NADS.on?capPlug('AdMob'):null;const AMS={inter:0,reward:0,banner:0,ready:0};
if(AM){
  (async()=>{try{
    try{const c=await AM.requestConsentInfo();if(c.isConsentFormAvailable&&c.status==='REQUIRED')await AM.showConsentForm()}catch(e){}
    if(PLAT==='ios'){try{const t=await AM.trackingAuthorizationStatus();if(t.status==='notDetermined')await AM.requestTrackingAuthorization()}catch(e){}}
    await AM.initialize({initializeForTesting:NADS.test});AMS.ready=1;amLoad('inter');amLoad('reward')}catch(e){console.warn('AdMob init',e)}})();
  AM.addListener('interstitialAdFailedToLoad',()=>{AMS.inter=0;setTimeout(()=>amLoad('inter'),60000)});
  AM.addListener('onRewardedVideoAdFailedToLoad',()=>{AMS.reward=0;setTimeout(()=>amLoad('reward'),60000)});
  ADON=()=>true;
}
async function amLoad(k){if(!AM||!AMS.ready)return;try{if(k==='inter'){await AM.prepareInterstitial({adId:nid('inter'),isTesting:NADS.test});AMS.inter=1}else{await AM.prepareRewardVideoAd({adId:nid('reward'),isTesting:NADS.test});AMS.reward=1}}catch(e){AMS[k]=0}}
// listeners for one ad view, removed together when any closing event fires
function amGroup(map,close){const hs=[];let done=false;const end=()=>{done=true;hs.forEach(h=>{try{h.remove()}catch(e){}})};for(const [ev,fn] of Object.entries(map))AM.addListener(ev,(...a)=>{if(done)return;fn(...a);if(close.includes(ev))end()}).then(h=>{hs.push(h);if(done)try{h.remove()}catch(e){}});return end}
if(AM){
  // between months: same rules as the web (not before month 3, then every 3 months)
  adNext=function(name,go){let fired=false;const fin=()=>{if(fired)return;fired=true;adResume();go();amLoad('inter')};
    const ok=S&&G&&G.mode==='story'&&G.month>=ADS.firstMonth&&(!S.adM||G.month-S.adM>=ADS.gapMonths)&&AMS.inter;if(!ok)return go();
    S.adM=G.month;AMS.inter=0;adPause();const end=amGroup({interstitialAdDismissed:fin,interstitialAdFailedToShow:fin},['interstitialAdDismissed','interstitialAdFailedToShow']);setTimeout(()=>{end();fin()},30000);AM.showInterstitial().catch(()=>{end();fin()})};
  // rewarded: opt-in when the day's slots run out
  rewardOffer=function(){const t=AT();if(!S||!G||S.stage!=='day'||UI||(S.d.adRw||0)>=ADS.rewardPerDay||!AMS.reward)return;
    say(null,[t.rwQ],[{t:t.rwY,fn:()=>{let got=false;AMS.reward=0;adPause();const after=()=>{adResume();if(got){S.d.adRw=(S.d.adRw||0)+1;S.slots+=1;S.maxS=(S.maxS||6)+1;hud();save();toast(t.rwOk);sfx('good')}else toast(t.rwSkip);amLoad('reward')};
      const end=amGroup({onRewardedVideoAdReward:()=>{got=true},onRewardedVideoAdDismissed:after,onRewardedVideoAdFailedToShow:after},['onRewardedVideoAdDismissed','onRewardedVideoAdFailedToShow']);
      AM.showRewardVideoAd().catch(()=>{end();after()})}},{t:t.rwN,fn:()=>{}}])};
  // banner: title screen and ending only
  setInterval(()=>{try{if(!AMS.ready)return;const show=$('start')&&$('start').style.display!=='none'&&(TVIEW==='title'||(G&&G.over));
    if(show&&!AMS.banner){AMS.banner=1;AM.showBanner({adId:nid('banner'),adSize:'ADAPTIVE_BANNER',position:'BOTTOM_CENTER',margin:0,isTesting:NADS.test}).catch(()=>{AMS.banner=0})}
    else if(!show&&AMS.banner){AMS.banner=0;AM.removeBanner().catch(()=>{})}}catch(e){}},700);
  adBanner=function(){};
}
document.head.insertAdjacentHTML('beforeend',`<style>.native #startCard{padding-bottom:calc(18px + env(safe-area-inset-bottom) + 60px)}.native .screen{padding-bottom:calc(64px + env(safe-area-inset-bottom))}.native .tools{bottom:calc(8px + env(safe-area-inset-bottom))}</style>`);
