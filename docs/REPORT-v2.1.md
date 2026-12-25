# v2.1 "Real Operations" — change report

Date: 25 Dec 2026. Goal: make the day feel like running an online shop, not a life-sim with a shop menu.

## 1. Live orders (new files `v21.js`, `v21ui.js`)
- **Orders arrive during the day.** Each month is still one day, so orders come in batches tied to time slots (curve: slow morning, lunch bump, evening peak). The batch size comes from a dry run of the real month engine on a copy of the save, so buying stock, changing price or running ads changes the flow you see.
- **Ticker + order widget.** Sample orders slide in (buyer, city, items, COD/VíPay/card, Fast/Economy/Express). Bottom-left widget shows how many are waiting to pack and how many tasks need handling.
- **Pickup cut-off.** The courier collects in the late afternoon (after 4 slots). Orders not packed by then ship a day late and count toward the late shipment rate. Unpacked at bedtime = late (same rule as before).
- **10 kinds of things to handle** (Seller Hub → To handle), each with a deadline of about 2 slots:
  pre-sale chat (pick the best of 3 replies: honest, generic, or an overpromise that causes returns), risky COD orders (call / ask to prepay / ship), 2-hour express orders (costs 1 slot), out of stock, 2★ review, return request (dispute wins only with a packing video/QC/photo), fake order bursts, address change, gift wrap, wholesale enquiry (off-platform sale), cancellation request.
- **Seller metrics.** Chat response rate, late shipment rate, seller cancellation rate, rating and search rank. Together they change the month's buyers by about −10% to +6%. Meeting all four thresholds gives the **Trusted Shop** badge for the next month.

## 2. Competition and search (Marketplace search app)
- A search results page for each product's keyword with 11–14 fictional shops: small sellers from Hanoi, Da Nang, Can Tho…, overseas sellers (cheap, 6–12 days), official brand Mall stores, a distributor, a bargain shop, Vy, and at Brand tier resellers and hand-carried copies of your own products.
- **Sponsored slots** (positions 1 and 5) are separate from the organic rank, so players see the difference between buying visibility and earning it.
- **"Why am I #N?"** compares 7 factors with the #1 shop (keywords, photos/video, price, rating, units sold, delivery speed, operations) and names the weakest one with a fix.
- **Market events** most months: overseas sellers cut 20%, brand mega sale, a copycat using your photos (report it, 1 slot), local price war, a top rival out of stock, distributor clearance, a trending keyword.
- Organic rank feeds demand (±7%), relative to an expected rank that improves through the year.
- "Study the competition" (1 slot): +6% ranking score that month.

## 3. Money
- **Shop wallet** shows where money is: on the way to buyers → held by the platform (40%, paid next month end) → bank. "Safe to spend" subtracts stock on order, fixed costs and debts due within 2 months.
- **Early payout** toggle (2% fee) for this month's held 40%.
- Last month's **cash flow**: payout, stock, ads, fixed costs, debt repaid, change in cash. Debt payments are now tracked.
- Month report shows money still held by the platform, off-platform wholesale and AM ad vouchers. The bank app shows held money too.
- **Year-end fix:** the platform pays out the held money at closing before debts are settled.

## 4. Help for new sellers
- **Seller Forum** (fictional): pinned starter guide, contextual posts (fee rise, VAT, sale prep, storms, COD refusals, overseas sellers, a scam ad), ask a question and get 3 replies built from your own numbers (one is bad advice or a scam), help a newbie (3 correct answers = +1 skill point).
- Fake-review scam from the forum is a real trap: a few stars now, caught a month later (penalty points, −8 rating, no "honest" achievement).
- **Account manager (Ngân)** unlocks at Small business tier or ~250 orders/month: monthly order target with an ad voucher, a prime-time slot in sale months (+8%), feedback call that reads your weakest metric, seller training (+1 skill point per quarter).
- Day 1 is quieter: the Today board appears after meeting Khải, stock check from month 2, Tùng's task only after you know him.

## 5. World life (no new mechanics, just more to see)
Fishing boats, gulls, kids flying kites on good afternoons, a bánh mì cart with a bell, morning exercise and jump rope in the park, weddings some months, fireflies at night, New Year fireworks, dolphins off Coconut Isle, dogs that trot along after you greet them.

## 6. Gemini v2.0 review — verified against the code
| Item | Verdict | Change |
|---|---|---|
| Island goods buyable at Bà Sáu / online / autopilot | Confirmed | Filtered out |
| Year-end settlement could go negative (late fee) | Confirmed | Fee included; held money released first |
| End-early exploit for endings and achievements | Confirmed | No endings/achievements on an early end; debt achievement awarded at the ending |
| Year 2 silent ₫1M tax fine; refund lost after a same-day Brand upgrade | Confirmed | No fine in year 2; refund keyed to the setup at year end |
| Reload on the island → bedroom | Confirmed | Returns you to the island |
| No "!" back to the pier; bike teleports home | Confirmed | Fixed; bike parks at the pier |
| Saved bike on a new pole | Not a bug | `bikeP()` already checks solid tiles |
| Studio door label; mirror over the window | Confirmed | Fixed |
| Autopilot stalls 15 s if you tap | Confirmed | Tapping or the joystick stops autopilot |
| SEO empty canvas, "name first" warning unreachable; photo leftover button | Confirmed | Fixed; home photo limited to 2/day |
| Pets not tappable; heart bubble follows into rooms; pets nap on the road | Confirmed | Fixed |
| Phone home bar dead in sub-apps; shop/mail/report close to the map | Confirmed | Fixed |
| Traffic swerves 1 px then drives through you; head-on after a swerve | Confirmed | Swerve to the side with room; abort when oncoming |
| "Café" loses its accent in English | Partly | Kept for English-only text; "Tết → Tet" kept (normal English spelling) |
| Livestream double-dip (×1.475) | Confirmed | Now ×1.125–1.35 total |
| Photo game also triggered the video bonus | Confirmed | Removed |
| SEO cap 1.5 too strong | Agreed | Cap 1.2 |
| Stock check weak | Agreed | Stronger return cut, +1 rating at ≥75% |
| Co-op needs 3 slots for 150 units | Agreed | 150 option |
| Held money invisible; year-end | Confirmed | See section 3 |
| Tax threshold wording; loan app rate | Agreed | Notes added in News and the debt book |
| Wording table (20 lines) | Applied | All 20 |
| Today board overlaps the quest box; too many tasks on day 1 | Confirmed | Board sits under the quest box; trimmed |
| Two similar SEO buttons; Marketing count never 0 | Confirmed | Clear labels; count fixed |
| Setup page sticky bar; look panel closed | Confirmed | Fixed; open by default |
| 70 rating = 3.5★ looks bad | Agreed | New scale: 70 → 4.5★, 80 → 4.7★, 95 → 4.95★; story reviews count in the bars |
| Livestream hard to read | Agreed | Current comment highlighted, 2.05 s pace |

## 7. Balance (bots, full year, Normal unless noted)
| Bot | v2.0 orders | v2.1 orders | Ending |
|---|---|---|---|
| Smart, ignores the inbox (VI phone / EN phone) | 2,812 | 2,544 / 2,622 | on time |
| Smart, handles the inbox (desk / phone) | — | 2,965 / 2,802 | on time |
| Hard, smart + inbox, prepays the app | 2,354 | 2,434 | late but kept your word |
| Easy, basic (no listing, no inbox) | 1,050 | 1,212 | on time |

Handling the inbox is worth roughly +7–15% orders versus ignoring it. No page errors in any run; all regression suites pass (t16–t21, tb1, tb2, ttier, t113, tui19).

## 8. Known limits
- Orders are batches, not individual orders end to end (one day = one month).
- Rank effect is relative to an expected curve, not a full market simulation.
- Bots don't play the mini-games, so mini-game balance is still estimated.
