# Ads setup (off by default)

The game has three ad placements ready in `v21ads.js`. Nothing loads and no network call is made until you fill in the config and set `on:true`.

Preview the placements without any account: open the game with `?adtest=1` (grey placeholders, fake 3–4 s ads).

## Which Google product
- **AdMob** is for native Android/iOS apps. A web page can't use AdMob directly.
- For this web game, use **AdSense H5 Games Ads** (the Ad Placement API: `adBreak()` / `adConfig()`). It is a by-application beta and needs an approved AdSense account.
- The same code also serves **AdMob** units if you later wrap the game in an Android/iOS app (WebView): fill `admobInter` / `admobReward`.

## Placements
| Placement | Format | When | Rules in code |
|---|---|---|---|
| Between months | Interstitial (`type:'next'`) | After the month report, before the next morning | Not before month 3, then at most every 3 months; sound paused during the ad; game continues even if no ad loads (12 s fallback) |
| Extra time slot | Rewarded (`type:'reward'`), opt-in | When the day's time slots run out | Once per in-game day, +1 slot only after the ad is watched |
| Title / ending banner | AdSense display unit 320×50 | Title screen and ending card only | Labelled "Quảng cáo / Advertisement", kept away from buttons, never during play |

## Steps to switch on
1. **Own a domain.** AdSense requires a site you own or control, and `*.vercel.app` sites are generally rejected. A `.com` costs roughly USD 10–15 a year (not free). Add it in Vercel → Project → Domains.
2. Apply for **AdSense** with that domain, then apply for the **H5 Games Ads beta** (AdSense Help → H5 Games Ads).
3. Add `ads.txt` at the domain root (copy `ads.txt.example`, put your publisher ID in it).
4. Publish `privacy.html` (already in the repo) and link it from the About screen; AdSense requires a privacy policy.
5. In AdSense, turn on Google's consent message (Privacy & messaging) for EEA/UK/Swiss visitors.
6. In `v21ads.js`: set `client:'ca-pub-…'`, optional `banner` slot ID, `on:true`. Keep `test:true` until Google approves the game, then set it to `false`. Rebuild and push.
7. Ads never run inside the claude.ai Artifact (the code checks the host), only on your own domain.

## Notes
- Interstitials only at natural breaks and rewarded ads only when the player opts in follow the H5 Games Ads placement policy.
- Watching an ad gives a small gameplay boost (+1 slot a day). If that feels pay-to-win, set `rewardPerDay:0`.
