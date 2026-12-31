# Online Shop Simulator — seller research for v3.0 (31 Dec 2026)

Source: Gemini research pasted by Phat on 31 Dec 2026. It cites Shopee Seller Education, TikTok Shop Seller University and Lazada Seller Center pages from 2024–2026, plus seller guides. **I have not checked these sources myself.** Treat the numbers as "reported", good enough for game design but not for real seller advice. The game keeps a fictional marketplace, so nothing below is presented as any real platform's rule.

## 1. Penalty points ("Sao Quả Tạ" style)

**Official (as reported)**
- Points count up from 0 and post every Monday. They reset each quarter; a penalty that started late in the quarter carries over.
- Triggers and points:

| Trigger | Points |
|---|---|
| Late shipment rate ≥10% | 1 (2 if ≥30 orders) |
| Non-fulfilment rate ≥10% | 1–4 |
| Asking a buyer to cancel in chat | 2 |
| Off-platform contact (a Zalo number) | 2–3 |
| Empty parcel | 3 |
| Fake orders (brushing) | 3–6, or a ban |

- Tiers:

| Points | Lasts | Consequence |
|---|---|---|
| 3 | 7 days | No campaigns |
| 6 | 14 days | Also loses shipping subsidy; hidden from category browsing |
| 9 | 28 days | Also hidden from search; ads limited |
| 12 | 28 days | Also can't add or edit listings |
| 15 | 28 days | Shop frozen |

- **Appeals:**
  - Points post on Monday but the penalty only starts the next Monday, which gives a week to appeal and cancel it.
  - After that there are 7 more days to appeal.
  - Two rejections lock the violation.
- **Accepted evidence:**
  - Courier at fault: a signed handover sheet, timestamped photos or CCTV of packed parcels, call logs.
  - Empty parcel: an unedited packing video showing the order ID and the time.
  - Weather or flood: a local government notice for the warehouse address.

**What sellers report**
- **Chat traps:** a staff member politely writes "Bạn hủy đơn giúp shop nha" or shares a Zalo number. A keyword bot catches it and the shop gets 2 points.
- **Appeal format:** appeals fail on format. The clock or order ID is cropped out, or the seller writes an emotional story instead of a short log (order ID + time + proof + request).
- **Quiet traffic drops:** traffic can fall before any points. Sellers report about −40% organic traffic, and flash sale eligibility disappears, when cancellations stay above ~2% or conversion below ~1% for two weeks.

## 2. Flash sale slots

**Official (as reported)**
- **Price rule:** register days to 2 weeks ahead. The price must beat the lowest price of the last 30 days, often by 10–15% more; TikTok shop flash sales use 14 days.
- **Rules since 1 Jul 2026:** the new E-commerce Law tightens price display rules. Fake mark-ups get penalised.
- **Eligibility:**
  - good standing (0 points gives the best odds)
  - vacation mode off
  - handling time ≤3 days
  - rating and recent sales count
- **Stock:** committed units are locked for the slot. Failing to ship them gives non-fulfilment points.

**What sellers report**
- **Price anchor poisoning:** your own clearance sale two weeks ago sets the new floor, so a "30% off" 11.11 entry gets rejected.
- **Buried even when accepted:** the flash sale tab sorts by 30-day sales speed, clicks and conversion. A new product at 50% off sits below a bestseller at 15% off.
- **Bad slots:** brands and big shops take the prime slots (0h, 12h, 20h). Small shops get 2h or 15h.
- **Losing money per unit:** stacking a flash price with a shop voucher, affiliate commission, a fixed fee per order (₫3,000) and about 6% transaction fee can lose money on every unit.

## 3. Typhoons, floods, rainy season

**Official (as reported)**
- **Regions:**
  - South: afternoon rain May–Nov.
  - North: storms Jul–Sep.
  - Central coast: floods and typhoons Sep–Dec.
- **Bulletins:** the platform publishes an operations bulletin listing provinces and dates. For those, deadlines get +1–3 days, express orders with no rider don't count, and affected orders are removed from the metrics.
- **Not on the list:** you must appeal manually within 7–14 days with a government notice.
- **Vacation mode:**
  - stops new orders
  - orders already placed are still due
  - no flash sale while it's on

**What sellers report**
- **The buffer-zone trap:** neighbouring provinces and local street flooding aren't covered. Hub backlogs last 3–5 days after the waiver ends.
- **Ghosted pickups:** riders skip small alleys in the rain and mark "shop not ready", so the late shipment counts against the seller unless they have timestamped proof.
- **Waiver doesn't stop the fallout:** parcels arrive damp, buyers refuse COD because they no longer need the item, and 1★ "slow shipping" reviews come in even when points are waived.
- **Vacation mode dilemma:** going dark for 3 days crashes ranking for 1–2 weeks, so sellers switch to pre-order instead (longer handling, lower conversion, no flash sales).

## 4. What changes in the game design

All names stay fictional ("Điểm phạt vận hành"). With 1 day = 1 week, **7 days = 1 game day**, 14 = 2, 28 = 4.

**Penalty points**
- Use five tiers: 3 / 6 / 9 / 12 / 15, lasting 1 / 2 / 4 / 4 / 4 game days. Reset each quarter.
- Points post at the start of each week. The penalty starts a week later, so there is a one-week window to appeal.
- **Appeal screen:**
  - pick evidence from what you actually collected
  - the order ID and time must be visible
  - a short log beats an emotional message
  - two rejections lock it
- **People moment:** Minh asks a buyer to cancel, or shares the shop's Zalo number. That costs 2 points, and you can train him to stop it.
- **Quiet traffic drop:** cancellations >2% or conversion <1% for 2 weeks cut organic traffic by 40% and hide flash sale eligibility, with no warning. The AM or the forum can explain it afterwards.

**Flash sale**
- The price check uses the lowest price of the last 4 weeks plus 10%. Your own earlier clearance sale can block you, and the rejection reason says so.
- The slot you get depends on your tier: prime slots go to brands. Ranking inside the tab follows sales speed, so a new product gets buried.
- A margin line before you confirm shows profit or loss per unit after the voucher, commission, the fixed fee per order and the % fee.

**Weather**
- **Regions:** storms hit the provinces your buyers live in, not only your street. HCMC only gets rain and street flooding.
- **Bulletins:** the platform bulletin lists provinces. Your street flood is often not on it, so you appeal with a ward notice.
- **After the storm:** the backlog lasts 3–5 days after the waiver ends, and late shipments count again.
- **Couriers:** riders can mark "shop not ready". A handover photo or a camera (a new upgrade) protects you.
- **Fallout:** damp boxes, COD refusals and 1★ reviews still happen.
- **Choice during a flood:** vacation mode costs 1–2 weeks of ranking, while pre-order means slower orders and no flash sales.
