# Shop Sim: Android & iOS app (Capacitor)

The app is the same game (`../index.html`) bundled inside a native shell, so it plays fully offline. Extra native parts: AdMob ads, a native backup of saves, Android back button, hidden status bar, light haptics.

## Build
```bash
cd app
npm ci              # needs Node 24+
npm run sync        # copies ../index.html into www/ and updates android/ and ios/
npm run android     # opens Android Studio  → Run, or Build > Generate Signed Bundle
npm run ios         # opens Xcode (Mac only) → Product > Archive
npm run icons       # regenerates icons/splash from resources/
```
No Mac or Android Studio? GitHub Actions (`.github/workflows/app.yml`) builds an **Android test APK** (download it from the run's Artifacts and install on your phone) and checks that **iOS compiles** on a cloud Mac.

## Before release
1. **App ID** `vn.tienphat.shopsim` in `capacitor.config.json`. It can't change after the first store upload.
2. **AdMob**: create the app in AdMob (one for Android, one for iOS), then replace Google's test IDs:
   - App IDs: `android/app/src/main/res/values/strings.xml` (`admob_app_id`) and `ios/App/App/Info.plist` (`GADApplicationIdentifier`).
   - Ad unit IDs (interstitial, rewarded, banner): `NADS` in `../v21app.js`, then set `test:false`, rebuild `../index.html`, `npm run sync`.
   - Add Google's full SKAdNetwork list to `Info.plist` (AdMob iOS quick start).
   - `app-ads.txt` must sit at the root of the developer website you list in the stores (needs your own domain).
3. **Privacy policy URL**: `https://online-shop-simulator.vercel.app/privacy.html`.

## Google Play
- Play Console account (one-time fee). New personal accounts must run a **closed test with at least 12 testers for 14 days in a row** before production.
- Signed release: create an upload keystore once (keep it safe), then `./gradlew bundleRelease` → upload the `.aab`.
- Forms: Data safety (AdMob collects device IDs and usage data), "Contains ads: yes", content rating, target audience (not children).

## Apple App Store
- Apple Developer Program (yearly fee). Archiving and uploading needs Xcode on a Mac (or a cloud Mac service).
- Risk: Apple often rejects apps that are "just a website" (guideline 4.2). This app is bundled and offline, with native ads, saves and haptics; Game Center achievements would strengthen the case further.
- App Privacy labels (identifiers, usage data for ads), the tracking prompt (already wired), age rating, screenshots for 6.9" and 6.5" iPhones.
