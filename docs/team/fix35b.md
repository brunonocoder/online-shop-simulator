# v3.5b fixes (Fixer)

**Build:** `/tmp/fix35b.html` (= `tests/idx_fix.html`). index.html was not rebuilt.
**Edited:** engine1.js, v35ads.js, v35stock.js, v30flash.js, v34global.js, v21.js (one line). Backups are in `v1/bak35c/`.
**Probes:** repointed copies `tests/fx_t35b_review_*.py` (with `fx_t35*_review_common.py` pointed at the build). Three new probes: `fx35c_steps.py`, `fx35c_hub.py`, `fx35c_b1.py`.

## A. Bugs
| # | status | what changed · evidence |
|---|---|---|
| A1 | FIXED | Added `adKnee` (engine1.js). The Off–Big chips use the old `min(raw,cap)`; only spend above 4×`adsLv()[1]` is curved. Probe A: every chip in m4/m7/m11 gives the same orders and profit as the old engine (e.g. m11 Big 68 = 68, ₫14.48M = ₫14.48M). **Change from the review's fix:** the extra spend now saturates at +25% of Big's orders (`adSoft(excess, min(cap−lin, 0.625×lin))`), because with the review's version the 10b bot earned 126M against 80M for Small (see Bots). Now 10b in m11 gives 84 ad orders and ₫10.7M, vs Big's 68 and ₫14.5M. |
| A2 | FIXED | `ad35MidOf` now compares each change with `m.base` (the last rate the ads learned) and records `lf`. The engine keeps `lastBudget` at the old rate when learning started after mid-month. Probe E: (a) fourteen 19% steps give lrn 0.993, the same as one big change. (b) A last-day top-up gives `reset:true` next month. |
| A3 | FIXED | `fsRun` caps the sale at `stkLive35`. Probe H: with live 12 of stock 70, the flash sale sells 12 (it used to sell 40). At the close, feed 58 = settlement 58. |
| A4 | FIXED | The spawnEx wrapper reads every live number from one projection, then restores `PROJ`/`PROJK`. Probe B3/C: 1 `play()` per call instead of 3, and 0 after the restore. |
| A5 | FIXED | homeStock = `min(raw, live − (warehouse − its share of orders))`. `fbaSend` uses `homeStock(p)`. Probe C: 236 (true home ≈236; it was 240). |
| A6 | FIXED | homeStock is memoized per product, keyed on stock, warehouse, D delta/gone, L.arr/u/lost/fs, stage and the `PROJ` object, with a 500 ms TTL. Probe I: 0.011 ms per frame (it was 0.224 ms; raw is 0.0013 ms). |
| A7 | FIXED | `doneL` VI/EN now says "for the rest of the month". `xbHelp` EN is as the review suggests. VI had the same repeated wording, now "giống cách các sàn lớn đang làm". |
| A8 | FIXED | While pushing the bike, a footstep plays every ~15 px walked (walking is ~16 px a step) instead of at the riding timer. `fx35c_steps.py`: push 2.7 steps/s, push with run 3.3 (they were 6 and 15); walking 3.3. The review's `f.py` still counts 0, because its wrapper sits outside and only sees `putt`. |

## B1 (PM decision): FIXED, partial return
- About 28% of the buyers who miss out wait and come back. The rest are gone.
- New fields:
  - `L.mk` counts everyone who missed out (it never goes down).
  - `L.lk` counts those not yet served.
  - `D.prods[i].gone` = round(0.72×mk), never more than lk and never going down.
- `play()` sells `min(demand−gone, stock)`. The flow uses `min(dem−gone, sold)`, so the feed and `play()` stay equal.
- `freshD` builds new `prods`, so `gone` doesn't carry into the next month.
- **Text:**
  - Sheet status: "📭 Hết hàng · 7 khách hụt mua, khoảng 2 người chờ có hàng lại".
  - Card after a restock: "🔔 2 khách đã quay lại mua · 5 khách hụt mua đã mua chỗ khác".
  - The note explains the 3-in-10 rule.
  - Tick: "🔔 Có hàng lại rồi: 2 khách chờ quay lại mua X · 5 khách kia đã mua chỗ khác" (EN equivalents).
- The "runs out around week N" warning now ignores the gone buyers. Before, it fired after a big restock.
- **Also fixed: feed = settlement exactly.** In the base v3.5b, the real ops multiplier at the close moved sold by ±1–2 from what the feed had shown (I reproduced it on index.html: feed 42 / P 41 / settle 40). loFinish now pins each product's settlement sold to the feed (`dp.pin`), and `L.lost` = `P.lost`.
- `fx35c_b1.py` (VI + EN: restock late, restock before running out, never): 6/6 PASS, run 5 times.
  - Feed orders = settlement sold and final lost = settlement lost in every case.
  - 25–33% come back (only ±1 allowed when fewer than 5 missed out).
- Probe B2: late restock sells 36 and loses 7, vs 44/0 early and 30/12 never. It used to be 39 sold and 0 lost.

## Opinions fixed
- **Stock sheet from the Hub:** `stkSheet35(back)`. Seller Hub › Details › Close reopens the Hub on the same tab. The HUD chip still closes to the map. `fx35c_hub.py` PASS.
- **"Ad orders so far":** after a mid-month change, it comes from `play()` at the average rate so far × f. State 7, f 0.55, b→10b: it shows 5 before and 5 after (the old formula gave 17).

## Test suites (on `/tmp/fix35b.html`)
| suite | result |
|---|---|
| t35_stock vi / en | 44/44 each. This suite is flaky in both builds: twice in 6 runs a random flood dialog ("Đường trước nhà ngập") was open when the 📦 chip was tapped. It passes on rerun. |
| t35_ads | 64/64. The check now reads "per ₫1M flat up to Big, falling past it": [10.6, 10.6, 10.6, 5.3]. |
| fx_q_t35_promos / fx_q_t35_global | 108 / 94 pass, 0 fail |
| t35_flow vi, t35_art, t35_mini | 41 / 33 / 33, 0 fail |
| fx_tflood, q_t33_mech, fx_t21 vi, fx_t20 vi, fx_tweek | 5 / 79 / 29 / 25 / 22, 0 fail |

## Bots (`bot35_fix.py` = bot35 on idx_fix.html plus a profit line; `bot_ads(_fix).py` with IDX=idx_fix.html)
| run | orders | profit | cash | ad spend / ad orders | debts |
|---|---|---|---|---|---|
| vi phone smartopsw4 | **2,711** / 2,686 | 80M / 77M | 57M / 50M | 9M / 187 | on time |
| en desk smartops | **2,839** (it was 2,958–3,166) | 103M | 76M | 9M / 190 | on time |
| vi smartopsw4 **bigchip** (Big every month) | 3,434 | 95M | 77M | 35M / 759 | on time |
| vi smartopsw4 **bigads** (10b), review's A1 curve | 4,464 | **126M** ✗ | 90M | 84M / 1,365 | on time |
| vi bigads, final (+25% saturation) | 4,068 / 3,900 | **81M / 73M** | 55M / 51M | 88M / ~965 | on time / Tư paid late (month 12) |
| en smartops **bigads**, final | 3,650 | **67M** | 48M | 82M / 940 | on time |
| en bigads + Search (review curve, 1.0 saturation) | 4,067 | 67M | 37M | 97M / 1,324 | on time |

- Both normal targets are in range, with debts on time.
- **Huge spend vs a normal budget:**
  - 10b earns less than Big (95M) in VI.
  - It is clearly below Small in EN (67M vs 103M).
  - In VI it is level with Small: 73–81M vs 77–80M.
- The VI tie with Small comes from the knee. The chips are the old engine again, so the Big chip is genuinely profitable over a year (95M), and 10b = Big + waste.
- One `bigchip` run got stuck on the flood dialog (a bot harness issue) and was rerun.

## Not done / notes
- Search is still weaker than Auto (review C, not in scope).
- Fuel balance is unchanged apart from A8.
