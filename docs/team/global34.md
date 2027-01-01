# v3.4 Global marketplace mechanics (Amazon/eBay-inspired) — report

File: `/home/claude/v1/v34global.js` (new, wrappers only). Build: `/tmp/global.html`. Tests: `/home/claude/tests/t34_global.py` (60 checks, all pass). Bot: `/home/claude/tests/bot_global.py` (`idx_global.html`; add `glb` to the mode string to opt in). Shots: `/home/claude/team/shots/global_*.png`.

## What's in the game
All of it is in a new Seller Hub tab, **Toàn cầu / Global**, with 4 sub-tabs. Each sub-tab has a one-line summary and a "Cách tính / How it works" help line you can open.
1. **Hộp Mua Ngay / Buy Now Box** (from month 2). Each product has 2–3 co-sellers taken from the search rivals (local, dist, resell, grey). Sellers are scored on price 40%, rating 20%, on-time 20%, stock 10% and fulfilment 10% (Kho Sàn scores 1, self-ship 0.5). The result is hold / rotate (within 0.03) / lose / out of stock, and your share of the shared page is 80 / 55 or 45 / 12 %. That becomes a per-product organic factor of **+6% … −4%**. It is recalculated once a week, after the morning. The tab has a "See why" table (you vs the holder) and a tip. The search app shows a Buy Box card, plus ⚡ and ⭐ tags on your row.
2. **Kho Sàn** (FBA-like, from month 2). You send +20/+50/+100 units for 1 slot each, at ₫3k/unit inbound. Storage is ₫1k/unit/month (₫2k in calendar Oct–Dec). Stock older than 2 months costs +₫5k/unit/month. Pulling stock back costs ₫2k/unit. Orders are served from Kho Sàn first (FIFO batches, `S.glb.fba`). Live orders: a `capSplit` wrapper adds `round(L.arr × fsh)` to the packed count, so those orders skip your pack capacity, the pickup backlog and lates. At month close, `S.d.packBonus` is raised for the duration of `closeMonthR` so the engine's `late = sold − packCap` check also skips them. It is restored in `finally` (tested). The fast badge gives up to +5% conversion. Claims on Kho Sàn orders are won automatically.
3. **Trả giá / Best Offer** is a new exception, `offer` (EXW 1, from month 2). It offers 1–5 units at 8–25% off, and the card shows the profit per unit. **Accept** sells at the offer. **Counter** sells at the midpoint with a 35–72% chance. **Decline** brings a 22% chance that the buyer pays the full price. If you don't answer, the buyer leaves. Sales reduce stock, add cash (fees via `unit()`) and add to `L.arr`/`L.fs`, so they still need packing.
4. **Bán quốc tế / Cross-border** opens in month 6 and needs a rating of 70 or more. Signing up for SG or MY costs 1 slot (translating the listings). Markets switch on or off at the next month start.
   - Singapore: +6% demand, price ×1.22, +4% fee, exchange rate ±5%, 5% returns.
   - Malaysia: +5% demand, price ×1.10, +3% fee, exchange rate ±6%, 6% returns.
   - Returns are a total loss. The exchange rate for the month is shown.
5. **Người bán uy tín / Top Seller** (90 days) is checked at each month close. It needs 3 months of history, 90-day on-time ≥ 90%, ≥ 4.6★, penalty tier 0 with under 3 points, at most 1 lost claim, and at least 150 orders. Next month you get a **10% commission rebate** and a **×1.05 search score** (`youAttr` boost). It is labelled as different from the monthly "Shop Uy Tín" badge.
   - **Đảm bảo hoàn tiền / Money-back claims** are a new exception, `claim` (EXW 0.45, from month 3):
     - Send handover proof: wins with `evHave()` hand or call evidence. Otherwise you refund and it counts as a lost claim.
     - Refund now: no strike.
     - Call the courier: 1 slot, gives call evidence, 75% chance to win.
     - If you don't answer, the platform decides by your evidence.
6. **Month report.** A "🌏 Sàn toàn cầu / Global marketplace" block lists Buy Box weeks, the Kho Sàn fees, each market's net, offers, claims and the rebate. Its net is added to `r.profit`. Month-end items also go to `G.cash`.

With no choice given (the bot's ops mode), offers are accepted if that keeps at least half the margin, otherwise countered; claims default to sending proof.

## Balance (vi/en phone `smartopsw4`, normal)
| Build | Orders | Cash | Debts |
|---|---|---|---|
| baseline (v34global empty) | 2,993 / 2,571 | 69M / 48M | all on time |
| global, default (no opt-in) | 2,981 / 2,853 / 2,502* | 65M / 56M / 45M | all on time |
| global, opt-in Kho Sàn + SG/MY (`smartopsw4glb`) | 2,467 | 48M | all on time |
| global, pace 1 `en desk smartopsshort` | 437 (4 months) | 78M | no errors |

*The first run used a stronger Buy Box (±7%). I toned it down to +6/−4% afterwards.

Run-to-run variance is about ±250 orders, and the baseline itself spans 2,571–2,993. All runs had `bad set()` and no errors. The bot keeps list price, so it mostly loses the box (factor 0.958). It earns Top Seller from about month 4 (rebate ₫1.2–1.6M/month by month 12).

In the opt-in run, cross-border added ~42 orders in month 12 (net +₫0.6M). Kho Sàn barely helped: the bot's restock lands at month end, so little home stock is free to send, and each shipment costs a slot.

## Known issues / notes for PM
- The Buy Box and Kho Sàn factor goes through a `mix()` wrapper (`p.glb.f`, stamped with the month). It lands in `loProj` copies, but `replay()` what-ifs don't have it.
- The cross-border unit count uses `row.sold` (including ad orders) × share. That's a simplification.
- Changing a status mid-week (Kho Sàn send, price) resets `PROJ`. Arrivals never go down, so a big status change late in a month can leave live orders slightly above the final sold count. The existing mods work the same way.
- The sub-tab label "Kho Sàn" stays Vietnamese in EN as a fictional program name; the help text explains it.
- The tab injects after `.satabs`, the same way the market engineer's Promos tab does; both coexist (seen in screenshots).
