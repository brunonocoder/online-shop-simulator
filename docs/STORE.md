# Google Play listing and closed test checklist

Status: the app ID is **on hold** (`vn.tienphat.shopsim` is only a placeholder; it can't be changed after the first upload). AdMob uses Google's test IDs until real IDs are set.

## 1. Before the first upload
- [ ] Decide the final app ID (`app/capacitor.config.json` → `appId`, then `npx cap sync`).
- [ ] Create the Google Play developer account (personal, one-time US$25). Personal accounts created after Nov 2023 must run a **closed test with at least 12 testers opted in for 14 days in a row** before applying for production.
- [ ] Create AdMob app + ad units (interstitial, rewarded, banner). Put the IDs in `v21app.js` (`NADS`), `app/android/app/src/main/res/values/strings.xml` and set `test:false`.
- [ ] Host `app-ads.txt` on your own domain (AdMob and AdSense need a domain you control; `*.vercel.app` is generally not accepted). Put that domain in the Play listing's website field.
- [ ] Build a signed **release AAB** (Android Studio → Build → Generate Signed Bundle, or Gradle `bundleRelease` with your upload key). Keep the keystore and passwords safe and backed up.

## 2. Store listing (copy)
**App name (≤30):** Online Shop Simulator

**Short description (≤80)**
- VI: Mở shop online nhỏ ở Sài Gòn: nhập hàng, đóng gói, chạy sale, trả nợ đúng hẹn.
- EN: Run a tiny online shop in Saigon: stock, pack, run sales, pay your debts on time.

**Full description (VI)**
> Bạn vừa đóng quán cà phê, còn nợ người thân và một app vay. Một năm để làm lại từ đầu với một shop online nhỏ trong hẻm.
>
> • Mỗi ngày trong game là một tuần: đơn về liên tục, shipper ghé lấy hàng chiều tối, khách nhắn tin, bom hàng, đòi đổi trả.
> • Mùa mưa, bão, hẻm ngập: chọn mở shop, chuyển hàng đặt trước hay tạm nghỉ.
> • Điểm phạt vận hành và khiếu nại bằng bằng chứng: ảnh bàn giao, video đóng gói.
> • Đăng ký flash sale: giá phải thấp hơn giá thấp nhất 4 tuần qua, khung giờ vàng không dành cho shop nhỏ.
> • Làm việc với con người: anh shipper Tùng, bà Sáu chợ sỉ, bạn nhân viên Minh, KOL Linh, cô Tư, Duy.
> • Báo Chợ Phiên mỗi tháng, mạng xã hội video ngắn, hội seller để hỏi kinh nghiệm.
>
> Sàn, thương hiệu và nhân vật trong game đều là hư cấu. Game miễn phí, không cần tài khoản, lưu trên máy.

**Full description (EN)**
> You just closed your café and owe money to family and a loan app. One year to start over with a tiny online shop in a Saigon alley.
>
> • Every in-game day is one week: orders keep coming, the courier picks up in the late afternoon, buyers chat, refuse COD parcels and ask for returns.
> • Rainy season, storms and flooded streets: stay open, switch to pre-order, or go on vacation.
> • Operations penalty points and appeals that need evidence: handover photos and packing videos.
> • Flash sale slots: your price must beat the lowest price of the last 4 weeks, and the prime slots don't go to small shops.
> • Selling means working with people: Tùng the courier, Mrs Sáu at the wholesale stall, Minh your packer, Linh the KOL, Aunt Tư and Duy.
> • A monthly newspaper, a short-video feed and a seller forum.
>
> The marketplace, brands and characters are fictional. Free, no account needed, saved on your device.

**Category:** Simulation · **Tags:** Tycoon, Life sim, Pixel art
**Contact email:** (your email) · **Privacy policy:** https://online-shop-simulator.vercel.app/privacy.html

## 3. Graphics
- Icon 512×512: `icon-512.png` (repo root).
- Feature graphic 1024×500: still needed (a street scene with the title, made from an in-game screenshot).
- Phone screenshots (2–8, 16:9 or 9:16, min 320 px): title screen, street with townspeople, Seller Hub orders, penalty points, flash sale countdown, flooded street, newspaper, phone apps. Take them on a real phone or with `tests/shot*.py` at 1080×1920.

## 4. App content forms
- **Ads:** Yes (AdMob).
- **Target audience:** 13+ (has a loan/debt storyline and ads; not designed for children). Not in Designed for Families.
- **Content rating (IARC):** no violence, no sexual content, no gambling, no user-generated content shared with others, no real-money purchases. Mentions of debt and money only.
- **Data safety:** the game itself collects nothing; the save stays on the device. AdMob may collect device or other IDs, approximate location and app interactions for ads and analytics, shared with Google. Data is encrypted in transit. Users can't request deletion through the app (nothing is stored on a server).
- **Government apps / financial features / health:** No.

## 5. Closed test (14 days)
1. Play Console → Testing → Closed testing → create a track, upload the AAB.
2. Add testers by email list or a Google Group. You need **12+ people opted in** the whole 14 days. Ask more than 12 (aim for 15–20), because people drop out.
3. Share the opt-in link. Each tester must accept and install from Play.
4. Keep a short feedback form (the in-game feedback button works too).
5. After 14 days: apply for production access, answering Google's questions about the test (what you changed from tester feedback).

## 6. iPhone (free route)
No free App Store route (Apple Developer Program is US$99/year). Until then iPhone players use Safari → Share → **Add to Home Screen** on the Vercel URL; the game works offline after the first load.
