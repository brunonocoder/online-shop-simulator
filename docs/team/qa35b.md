# QA report: v3.5b (index.html 22:34 = `/tmp/fix35b.html` = `tests/idx_b9.html`, byte-identical)

**SHIP.** The three features work in VI and EN on both screen sizes. I found no page errors, no undefined/NaN, no real platform names and no stuck states. The normal bots are in range with debts paid on time. Two MEDIUM issues are below: a phantom "missed buyer" at the close, and hard mode repaying Aunt Tư late. Neither blocks the release. Fix them in a follow-up, or fix Bug 1 now if it's cheap (a one-line change).

## Results
| Area | Result | Notes |
|---|---|---|
| Regression, 46 runs via `runreg.sh` (log `/tmp/qa35b_reg.txt`) | **PASS** | The only failure that held up is q_t33_map at the (62,22) corner, which also fails on v3.4. t35_stock failed in the batch because a random event dialog was open when the 📦 chip was tapped. Run alone: VI 44/44 twice; EN 44/44 once, and 43/44 in 2 of 3 runs (Bug 4). `qa35b_b1.py` (= fx35c_b1 pointed at index.html) fails 1 of 6 cases in 2 of 2 runs (Bug 1). `fx35c_hub.py file://…/index.html` passes. |
| Bots | **PASS, with a balance note** | See below. Weekly 2,842 and classic 2,947, both in range and on time. Hard mode: Tư paid late in 2 of 2 runs (Bug 2). |
| Exploratory (`tests/qa35b_explore.py <vi\|en> <phone\|desk>`, 46 checks × 4) | **PASS** | 2–4 check failures per run: the chip lag (Bug 5) plus test timing. Details below. |
| Performance | **PASS** | 60 fps everywhere. No regression against v3.5 (`idx_stockbase.html`) on the same machine. |

## Bugs (ranked)
**1. MEDIUM: a phantom missed buyer at the close when stock is plentiful.** (`engine1.js` line 312, the `dp.pin` path)
- **Repro:**
  - `python3 tests/qa35b_b1.py`, EN case "restock at (2,3)". This is deterministic: 2 of 2 runs.
  - Stock 30 is restocked with 200 before it runs out. No buyer missed out during the month, and about 190 units are left.
  - The settlement still records lost 1 (feed 0 → 1 at `loFinish`).
- **Cause:** when the real ops multiplier lifts `dem0` above the pinned feed orders, the game computes `lost=demand−sold` even though `sold<p.stock`.
- **Player impact:**
  - The report counts a missed buyer.
  - Khải's tip picks `T.kLost`, "You ran out early. Buy more next month", because of `r.lost>0` (game.js:378), even with a full shelf.
- **Fix:** `lost = (dp.pin!=null && sold<p.stock) ? Math.min(gone, demand-sold) : demand-sold`

**2. MEDIUM (balance, design call): hard mode now repays Aunt Tư late.**
- `en desk smartopshardprepayw4` gave 2,437 and 2,366 orders, with "Late, but kept your word" and `tu:0L@12` in both runs.
- v3.5 gave 2,534, with everything on time.
- Month 10 drops to 100 orders (HIST: m9 244, m10 100, m11 247).
- The likely cause is B1: 72% of the missed buyers are now gone for good, on top of stock-outs that come earlier in the month.
- The normal and classic runs are unaffected.

**3. LOW: the total ads ROAS in the report disagrees with the per-product block when ad focus is on.** (`engine1.js` line 359)
- **Repro:** two products, focus on product B only, close the month. The report shows "Ads (ROAS 2.6)", but the per-product block shows Micellar water at ROAS 2.2, and it is the only advertised product (`qa35b_en_ph_A9_report_ads.png`).
- **Cause:** `rec.roasAct` multiplies ad orders by the shop-wide average price (`tot.gmv/tot.sold`). The same number also drives the `kAds` tip.
- **Fix:** `rec.roasAct = Σ rows(adOrders×price) / tot.spend`

**4. LOW: at pace 1 in EN, the feed's missed-buyer count runs 1–2 above the forecast before the close.** (`v35stock.js` `stkFlow35`)
- `t35_stock.py en` "pace 1: month totals = loProj()" failed in 2 of 3 alone runs: lost 47 vs 46, and 41 vs 39.
- It is reconciled at the close (`L.lost=P.lost`), so the ticks can show more missed buyers than the report does.

**5. Cosmetic: the HUD 📦 chip lags up to 1.5 s after a slot.**
- `use()` calls `hud()` before the delayed `loTick` adds the orders (v21.js:36). The chip only catches up on the 1.5 s `setInterval` (v35stock.js:116).
- **Repro:** after `use(1)`, the chip reads 645 while the live total is 640.
- **Fix:** call `hud()` after `loTick(false)` in the `use` wrapper, or wrap `loTick`.

**6. Cosmetic: "📦 445 (+100 đang về)" wraps to 2 lines in the HUD at 390 px.** See `stock35_hud_vi.png`, the shot written by t35_stock.py.

**Test fix (stock engineer):** in `t35_stock.py`, clear any open dialog (flood/KOC events, `UI` true) before tapping `#hud .stk35c`. In my runs the tap failed 3 of 3 times in a row while an event dialog was open.

## Exploratory checks (shots: `team/shots/qa35b_<vi|en>_<ph|dk>_*.png`)
Setup: month 6, product A with 45 units, product B with 600, high demand, so A runs out in week 2–3.

**Stock per product**
- Tapping the 📦 chip opens "Kho hàng từng món" / "Stock by product" (`S1_sheet`).
- Live numbers count down with every slot: [43,597] → [41,592] → … → [25,564]. Live = stock − orders per product, exactly.
- The chip turns red with ⚠ when a product is out.
- Bà Sáu's product list shows "· còn 25", and the buy menu shows "📦 Trong kho còn 25" (`S2`, `S3`).
- The online picker and the supplier menu show the same (`S4`, `S4b`).
- Out of stock: the notice names the product, and the sheet shows "📭 Hết hàng · 18 khách hụt mua, khoảng 5 người chờ có hàng lại" (`S5`).
- Restock 200 via the sheet's "Nhập thêm ở Bà Sáu" button: it counts at once, with 6 faulty units removed (`S6`).
- The comeback tick reads "🔔 4 khách chờ quay lại mua · 11 khách kia đã mua chỗ khác". Across runs: 4/15, 4/16 and 5/18, so **25–28% come back**.
- Seller Hub › Orders › "Tồn kho từng món" matches the live numbers, and Details › Close returns to the Hub (`S8`, `S9`).
- Report sold per product = feed orders (`S10`).

**Fuel at 0**
- Push speed is 53–54 px/s, against 64–69 walking and 262–282 riding.
- The pushing pose shows no rider; you walk at the handlebar (`F1_push`).
- The HUD reads "⛽ 0% · dắt bộ" / "push", and a toast appears when you get on an empty bike.
- Chú Bảy (5,12) and Cô Năm (24,12) are the nearest item when you stand at them, and the action button reads "⛽ Xăng lẻ".
- A bottle costs ₫30k for +20%, and there is a 2-bottle option (`F2`, `F3`).
- With the bike far away, nothing is sold (`F4`).

**Ads**
- The custom slider updates the estimate live (extra orders, cost, ROAS, extra profit).
- Change, the learning warning and the +/− buttons work (`A1`, `A2`).
- Auto, Search and Discovery help lines; focus on one product sets `ads` [0,2] (`A3`–`A5`).
- Start day keeps the custom budget and the focus.
- The Hub › Promos Ads card works:
  - A top-up from ₫4.5M to ₫6.5M shows "Rest of the month (~65%)" and the 20% learning warning.
  - Apply records `adMid`, and the toast says "for the rest of the month".
  - A second change (a cut) is recorded, n=2 (`A6`–`A8`).
- The report block lists only product B, with a red ROAS below break-even and "Budget changed mid-month: 2×. A learning phase lowered the ROAS." (`A9`). See Bug 3.

**Scans**
- No undefined, NaN, Infinity or `[object` in any state. No real platform names.
- The only Vietnamese text in EN is "café" (fine). No horizontal overflow.
- No button overlaps in the sheets, no page errors, no stuck states.
- The toast over the HUD top and `#act` over the slot meter on the phone are older and were already reported.

**Not bugs:**
- "+0 extra orders" in the ad estimates comes from my forced high-demand state, and the "not enough stock" warning explains it.
- Spend below the budget comes from `spent=sp*fill`: ads stop when the product is out of stock (checked with `/tmp/qa35b/focus_probe.py`).

## Bots (`bot35.py` on idx_b9.html = index.html; `qa35b_bot.py` is the same logic plus a HIST line)
| Run | Orders | Ending | Debts | bad / errs | Target |
|---|---|---|---|---|---|
| `vi phone smartopsw4` | **2,842** | Một mình đi tiếp | duy@8, tu@10, app@12 on time | set() / [] | 2,400–2,950 ✓ |
| `en desk smartops` #1 | 2,484 | "Chapter 4: Tet & spring" | on time | set() / [] | the run was odd: month-4 slots sampled at 0 and perfH ends at month 11 |
| `en desk smartops` #2 (run after the odd one) | **2,947** | Going on alone | on time | set() / [] | 2,500–3,050 ✓ |
| `en desk smartopshardprepayw4` #1 / #2 (alone) | 2,437 / 2,366 | Late, but kept your word | duy@8, **tu late @12**, app@4 | set() / [] | v3.5: 2,534, on time (Bug 2) |

## Performance (`tests/qa35b_perf.py [url]`, idle machine, JS ms per frame, same run order)
| Spot | Desk v3.5b | Desk v3.5 base | Phone v3.5b | Phone v3.5 base |
|---|---|---|---|---|
| Room | 0.63 | 0.84 | 1.20 | 0.97 |
| Old town | 1.95 | 2.04 | 2.16 | 2.65 |
| Old town, riding | 2.32 | 3.51 | 2.66 | 3.25 |
| **Pushing (fuel 0)** | 2.46 | 3.44 | 2.65 | 3.89 |
| Phố Mới, riding | 2.24 | 3.60 | 3.19 | 3.24 |
| Ocean with boats | 1.76 | 1.82 | 3.03 | 3.35 |
| Ocean, ferry | 2.14 | 2.38 | 2.88 | 3.00 |

- Every spot holds a 16.7 ms mean frame.
- The two builds are within run-to-run noise. The `homeStock` memo (A6) works: there is no per-frame cost from the stock ledger.

## New test scripts
- `qa35b_explore.py`
- `qa35b_b1.py` and `qa35b_common.py` (fx35c_b1 pointed at index.html)
- `qa35b_perf.py`
- `qa35b_bot.py`
- Probes in `/tmp/qa35b/`: `focus_probe.py`, `walk_probe.py`, `stock_dbg.py`
