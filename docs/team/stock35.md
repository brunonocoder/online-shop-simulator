# v3.5b Stock & fuel — report (stock engineer)

Files changed: `v35stock.js` (new), `loTick` in `v21.js` (backup `v1/bak35/v21.js.prestock`), the fuel part of `v33mech.js` (backup `v1/bak35/v33mech.js.prestock`). No other files edited.

## 1. Live stock per product
- **Ledger.** `S.lo.ak[key]` counts orders per product this month and `S.lo.lk[key]` counts lost orders. Live stock = S0 − orders for that product, where S0 is the stock `play()` sells from. S0 comes from the projection row: end stock + sold − returns put back. So it includes Bà Sáu's goods with defects removed (buy 100, get 97), and mid-month direct sales (bulk, flash sale, offers, express) as soon as they cut `p.stock`.
- **Returns** go back on the shelf at the close. During the month the list shows them as "↩ Hàng hoàn chờ nhập lại kho: +N". After the final tick, live = end stock.
- **Projection.** `loProj` is wrapped so that each row also carries `stock` and `rst` (returns put back).
- **Ops multiplier.** The projection now includes an estimate of the month-end multiplier that `loFinish` adds: perf × rank × chat conv × AM slot, the review rating change, and `D.acts.care` when Minh works for you. This makes the live orders and live stock follow the number the settlement will actually use. Before this change the live feed differed from `r.sold` by the ops multiplier. The estimate only recomputes the projection when it moves by ≥0.015 (no thrashing), and it is dropped once the real v21 mod exists.
- **Close.** After `loFinish`, a wrapper reconciles the ledger to the real settlement projection (`L.fin35=1`).
- **Where the player sees it:**
  - The HUD 📦 chip shows the live total, plus ⚠ and a red chip when a product is out. Tap it for the per-product list: in stock now, orders this month, arriving (online, "early next month"), restocked at Bà Sáu (faulty units removed), returns waiting, and a status line. The status is weeks of cover, "runs out around week N" (from the forecast), or "out of stock · N buyers missed out". The list has a "Restock at Bà Sáu" button.
  - The warehouse stock board (`stockS`) opens the same list.
  - Bà Sáu: the product list shows "· còn N", and the buy menu has "📦 Trong kho còn N · đang về M".
  - The online picker and the supplier menu show the same.
  - Seller Hub › Orders has a "Tồn kho từng món" block with a Details button.
- **Restock mid-month.**
  - Bà Sáu's goods count right away, because `D` is in the projection key.
  - Orders for that product come back. Buyers who missed out while it was empty come back as the forecast now sells to them, with a tick "🔔 Có hàng lại rồi: N khách quay lại mua …". `L.lost` is reduced by the same amount, so month totals stay equal to `loProj()`.
  - Online orders show as "arriving" and do not change the live number until next month.
- **Wholesale enquiries.** They now use the live stock: spawning needs live ≥ 90, and accepting an order larger than the live stock is refused with a toast.

## 2. Realistic stock-outs (`loTick` → `stkFlow35`)
- For each product in `P.rows`, cumulative demand is (sold+lost)×lcumM(u). Orders arrive on that curve until the product's `sold` is used up. Lost orders start only after that.
- When a tick ends with live stock > 0, no lost orders are recorded in it. A product can still run out within a tick and start losing orders in that same tick.
- Month totals equal `loProj()` exactly: Σorders = P.sold and Σlost = P.lost at the final tick.
- The lost tick names the right product. The `oos` task fires once per product per month, and only if no oos task is already open (before: once per month, for the first row with any lost).
- The pickup's cut-off count uses the per-product curve (`stkArrAt35`).
- There is a fallback to the old aggregate maths if the rows don't add up (projection error).
- Old saves mid-month rebuild the ledger from the forecast.
- Kept working: pace 1, the weekly pace, the flow engineer's week-1 gate (v35flow wraps loTick; untouched), the warehouse (`glbFbaOrd` uses `L.arr`, unchanged) and the rain miss.

## 3. Fuel
- **At 0%** you push the bike at 52 px/s (walking is 64, riding up to 330).
  - Pushing pose: the bike has no rider and you walk beside it at the handlebar.
  - The footsteps sound replaces the engine putt.
  - HUD chip "⛽ 0% · dắt bộ" (pulsing), and a toast when you get on an empty bike.
  - The low-fuel (<15%) warning is kept. The fuelLow and fuelOut texts now mention the roadside stalls.
- **Two xăng lẻ stalls** on the south kerb of the main road: Chú Bảy at (5,12), near home, and Cô Năm at (24,12), next to the bánh mì cart. Each is a low wooden table of glass bottles with a funnel, a cardboard "XĂNG"/"FUEL" sign and a plastic stool with a nón lá, drawn in code with `SG`.
  - ₫30k per bottle (+20%), with 1 or 2 bottles offered. That is dearer than the Phố Mới station's ₫20k per 25%.
  - Works while riding, or with the bike parked within 4 tiles.
  - The tiles are added through a `buildTown` wrapper.
- **Tiles check (tested):** both were free grass ('g', not solid), with no door or item nearby. BFS from the road loses only the 2 stall tiles, and every door and item stays reachable.
- **Rebuild.** It costs ~0.27 s. v34z.js loads after my file and rebuilds the town through my wrapper, so a second rebuild would only add startup time. My file therefore schedules a `setTimeout(0)` rebuild that runs only if the map still lacks the stalls (`_xl35`). Today it never fires.

## Verification
- `tests/t35_stock.py [vi|en] [file]`: **44/44 pass in VI and EN.** It covers:
  - two products at pace 4, where A runs out and B doesn't
  - no lost orders while a product has live stock
  - ticks and the oos task naming the right product
  - the Bà Sáu restock (97 shown at once, orders resume, buyers come back)
  - **end-of-month stock = the live number, per product**, checked against `play()`'s result, plus totals = `loProj()` at the final tick
  - online goods shown as arriving, the HUD chip total and tap, Bà Sáu, online picker and Seller Hub lines
  - the bulk refusal and the old-save rebuild
  - pace 1 (same checks)
  - fuel: tiles and reachability, push speed ≤ walk, HUD hint, low-fuel warning, ₫30k/+20%, no refuel without the bike
- Probe (same build), close with 200 units and no stock-out:
  - live 123 before the close + 2 returns → 125 = `play()` end stock
  - the estimated ops multiplier (0.837) = the real one
- Regression on `/tmp/stock.html`, all pass:
  - `t21_stock.py vi`: 29
  - `t20_stock.py vi`: 25
  - `tweek_stock.py`: 22
  - `t35_flow.py vi /tmp/stock.html`: 41
  - `q_t33_mech_stock.py`: 78; the half-speed check was changed to "≤ walking". One run failed "pace 1: express completes" under heavy load; it passed on rerun, and it also passes on the base build.
  - `t35_global_stock.py`: 94
- Screenshots (390×844, VI and EN): `team/shots/stock35_{hud,sheet,sau,hub,stall,stall2,push}_{vi,en}.png`.

## Bot numbers (full year, `bot_stock*.py` = bot35 plus a per-month HIST35 line)
The ads engineer is changing engine1.js and game.js at the same time, so I also ran an isolated build: pre-ads engine1/game, v35ads stubbed, with and without my files.

| build | vi phone smartopsw4 (2,400–2,950) | en desk smartops (2,500–3,050) |
|---|---|---|
| isolated, **with my files** | 2,494 · 2,846 · 2,580 · 2,689 | 2,770 |
| isolated, base (my files reverted) | 2,841 · 2,992 · 2,952 | 2,632 |
| current shared tree, base (ads WIP, before my change) | 3,483 | 2,961 |
| current shared tree, **with my files** (`bot_stock.py`, `idx_stock.html`) | **2,819** | **3,128** (78 over) |

All runs had debts on time (duy@8, tu@10, app@12) and no errors.

**What moved.** With my files the weekly bot runs about 9% lower (isolated mean 2,652 vs 2,928) and stays in range. Base was slightly over in 2 of 3 runs. The cause is the realism requested: a product that sells out now sells its units in the first weeks instead of spread over the month. Those weeks overflow packing capacity, so lateness rises in stock-out months (lsr 8–17% in months 7–8 vs 2–3% in base) and the ops multiplier falls. Month 2 also showed a lower chat-response rate in all 3 runs (c50–88 vs c100); I could not tie that to a code path, so it may be bot timing.

The classic desk run on the shared tree came out at 3,128, 78 over. On the same tree before my change it was 2,961. On the isolated build, where the ads engine changes are absent, mine gave 2,770 against 2,632 for base. I don't know which of the two is causing the overshoot. Each build got a single pace-1 run, and the weekly bot's runs on the same build differ by up to 350 orders, so one run can't tell. This needs a recheck once the ads work lands.

## Known issues / notes for others
- Express deliveries (`pmHome`, v33mech mechanics part), flash sales (`fsRun`) and offers (`glbSell`) still check `p.stock`, not the live number. They can sell a unit the month's orders already took; play() then sells less. This is pre-existing and rare. A `stkLive35(i)` check there would close it (owners: mechanics, flash, global).
- Lost orders recorded before a mid-month restock are handed back as "buyers came back" (because `play()` has no memory of them). The back tick is skipped if the restock lands in a week-end tick, the same as other ticks.
- Cover is shown in calendar weeks (4 per month) at every pace.
