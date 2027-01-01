# v3.4 marketplace programs (Shopee / TikTok Shop style): report

File: `/home/claude/v1/v34market.js`. I edited no other source file; everything is wrapped.

## What's in it
A new Seller Hub tab, **Khuyến mãi / Promos** (key `mk`). It is inserted before "Ví / Wallet" and works alongside the global engineer's `g` tab. Every card has a short help line and a live estimate for this month: extra orders, fee or cost, and extra profit. The estimate comes from running `play()` on copies of the state, once with the program and once without. If the extra demand would sell out, the card shows a low-stock warning.

| Program | Effect | Cost (charged at settlement) |
|---|---|---|
| Gói Freeship+ / Freeship+ | conversion +12% (+20% in CAMP months) | 3% per delivered order, capped at ₫6k |
| Hoàn Xu+ / Coins+ | conversion +6%, faster follower growth | 2.5% per order, capped at ₫5k |
| Follower voucher ₫10k | conversion +5%, about 15% of orders use it, +followers | ₫10k per use, capped by quantity (0/100/300/1000) |
| Min-spend voucher (₫15k off ₫199k, or ₫25k off ₫399k) | if one item already meets the threshold: conversion +5%, 45% use it (just a discount). If 2 items are needed: units +10%, 12% use it | amount per use, capped by quantity |
| Mua 2 giảm 5% / Buy 2, save 5% | units +8% | 5% off the ~20% of units sold in bundles |
| Mua kèm deal sốc / Add-on deal | units +6% (needs 2 or more products on sale) | 15% off add-on units (incl. 30% cannibalised) |
| Affiliate (open plan), 5–20% | extra orders: 15%·(1−e^(−r/8%)), scaled by rating, 60% in the first month; +2% if Linh (KOL) was hired and her heart is at least 1, at 10% or more | commission on 1.5× the extra orders (it is also paid on link orders that would have happened anyway) |
| Followers (`G.fol`) | repeat orders +fol/40,000, capped at 6% | — |

- **Followers:** they grow each month by 0.15 per delivered unit, 0.9 per follower voucher used, 4% of units when Coins+ is on, 12 per video and 40 per livestream, minus 2% churn.
  - Old saves start at the old shop-page figure: 80 + 0.3 × lifetime orders.
  - Followers are shown on the shop page (replacing the old formula), on the product page and at the top of the Promos tab.
- **Programs are monthly:** they renew each month (in `freshD`) until cancelled.
  - Joining mid-month counts only the share of orders still to come (`1−lcumM(L.u)`). In pace 1, joining always counts the whole month.
  - Cancelling in the same week removes the program completely. Otherwise it stops at the end of the month.
- **How the settlement works:** `play` is wrapped.
  - Conversion lifts go through `s.rushC`, so ads convert better too. Per-product unit lifts go through a `mix` wrapper. Costs are computed from the real rows, then taken out of `cash`, `profit` and `cashIn`, and stored in `rec.mk`.
  - At the real settlement, a counterfactual run without programs is saved, and the report says: "Versus not joining: +N orders, profit ±X".
  - `replay(...,'noProg')` ignores `D.mk`.
- **Month report:** a block "🏷️ Platform programs and promos" sits above the month profit. It lists each cost, the versus-not-joining line and the followers change. The profit total already includes these costs.
- **Live order feed:** orders carry small tags: 🚚 Freeship+, 🎟, 🎁 Buy 2 (qty 2), ➕ Add-on, 🤝 @creator (including @linh.live).
- **Shop and product pages:** both show the program chips.

## Tests
`/home/claude/tests/t34_market.py` (VI at 390 px on phone, EN on desktop, plus an EN pace-1 phone run). **0 failures.** It checks:
- Each program raises orders and charges its cost.
- The profit equals the engine formula minus `mk.tot`, and cash moves by the cost.
- The Freeship+ fee exactly matches the 3% / ₫6k cap rule.
- The add-on deal needs 2 products.
- The tab opens, join, cancel and quantity/rate buttons work, and the tab keeps its scroll position.
- Programs renew and cancelled ones stop.
- The real month close shows the report block and stores `hist.mk`.
- Followers grow with videos and lives, and old saves initialise followers.
- The feed tags and shop/product chips appear.
- No undefined/NaN/Infinity, no page errors, no horizontal overflow at 390 px.
- Rendering the tab takes about 24 ms, including the 14 preview simulations.

Screenshots: `shots/market_tab_{vi,en}.png`, `market_tab2_{vi,en}.png`, `market_shop_{vi,en}.png`, `market_report_{vi,en}.png`, `market_report_pace1_en.png`, `market_feed_en.png`, `market_tab_en2.png`.

## Balance (`/home/claude/tests/bot_market.py` → `idx_market.html`)
- The bot joins nothing by default.
- New flags, added to the flag word (for example `smartopsw4seedmkjoin`):
  - `mkjoin`: Freeship+ plus both vouchers
  - `mkfs`: Freeship+ only
  - `mkvch`: both vouchers only
  - `mkall`: every program
  - `seed`: a seeded `Math.random`
- `MKURL` can point the bot at another build.

| Run | Orders | Equity | Debts / ending |
|---|---|---|---|
| no v34market (same tree), vi phone smartopsw4seed | 2,803 | 80.3M | on time |
| **default, vi phone smartopsw4seed** | **2,799** | 83.3M | on time, Going on alone |
| **default, en desk smartops** | **2,879** | 73.2M | on time |
| join Freeship+ and vouchers | 4,000 | 90.9M | on time, kind-brand ending |
| Freeship+ only | 3,735 | 112M | on time |
| vouchers only | 3,831 | 128M | on time |
| everything | 3,760 | 66.4M | on time |

- **Default runs:** they stay in range. The classic EN run is 2,879, a little under QA's earlier 2,900–3,035 window; that run isn't seeded, and my only default-on effect is the small repeat-order lift from followers.
- **Joining programs:** orders clearly rise, because more sales bring more reviews and better visibility.
- **Equity between runs is noisy** (±25M, because timers change the random path), so the reliable signal is the counterfactual saved each month:
  - Freeship+ and vouchers earn about +0.5 to +3M in normal months.
  - They lose 2–4M in the 7.7 / 8.8 / 11.11 months when the bot sells out: the fee is paid on orders it would have had anyway, and the extra demand is lost.
  - Joining everything stacks about 20k per order in fees and discounts, at a roughly 17% margin, and loses money.
- So the programs are worth it when stock and margin allow, not mandatory, and stacking them all is a visible mistake.

## Notes for the PM / QA
- I lowered the brief's example numbers: Freeship+ went from 4%/₫8k to 3%/₫6k and Coins+ from 3% to 2.5%. At the in-game bot's real margin of about 17–20%, the brief's numbers lost money in every month.
- `rec.mk.b` stores the counterfactual's cost breakdown: 11 numbers per month, for debugging.
- Compatible with v34global: both wrap `sellerApp`, `play` and `mix`, and were tested together in the same build.
