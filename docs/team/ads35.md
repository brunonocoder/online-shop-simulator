# Ads engineer, v3.5b: "why are the ads options so limited?"

Build: `/tmp/ads.html` (syntax check ok). Backups: `/home/claude/v1/bak35b_ads/` (engine1.js, game.js, v35ads.js).

## What changed
**engine1.js (ads lines only)**
- Added `ADK={man:4,capX:.4,k:2,learn:.15}`, `adSoft`, `adTypeK`, `adMan`, `adStartB` and `adRateOf` after `adFrac`.
- **Smooth diminishing returns.** `adOrders=adSoft(raw, adCap·type)` replaces `min(raw, adCap)`. The curve is `x/√(1+(x/0.4C)²)`. It is almost linear at today's levels and flattens toward 0.4×cap.
  - In a probe year, today's budgets sit at only 2–20% of the old cap. That means the old cap never bit, and ads were linear ("free money" at any size).
- **Ad type `d.adT`.**
  - Missing or `'auto'`: the old target-ROAS mechanic, unchanged (`adFrac(d.roi)`, ROAS ∝ `d.roi`).
  - `'search'`: spends the whole budget at base ROAS 4 × 1.12.
    - ×0.8 during the market's big-brand sale (`mktOf`='brand', when brands buy the top ad slots), a price war ('war') or the `rival` event.
    - ×0.9 in sale months.
    - ×1.1 when a keyword is trending or the top competitor is out of stock.
    - Reach is 0.8× (limited by how many people search).
  - `'disc'`: spends the whole budget.
    - ROAS is 0.78 + 0.08×photo (max 2) + 0.10×min(1, reviews/400), so about 0.78–1.04.
    - Reach is 1.4×.
- **Learning reset.**
  - The start-of-month check uses the plan budget (`adStartB`). Switching the type now also counts as a change. A new target ROAS counts only for Auto.
  - A mid-month change scales ROAS by `1−0.15×lrn`, where lrn is the share of the month's spend that falls in the learning phase.
  - `lastBudget` uses the final rate, so the next month doesn't trigger a second reset.
  - `rec.adT` is stored.

**game.js:** one hook after the Off/Small/Medium/Big chips: `${typeof ad35Html==='function'?ad35Html():''}`. The Voucher Xtra line is untouched.

**v35ads.js (new)**
1. **Custom budget.**
   - Slider plus −/+ in steps of b/2, from 0 to 10b. The chips still work, and the bots use them.
   - A live estimate shows extra orders, ad cost, ROAS and extra profit against "ads off".
   - It shows "extra profit peaks at ~₫X" (it scans 0…10b), or "ads don't pay this month".
   - Warnings for low stock and for the learning reset.
   - All numbers come from `play()` on a JSON copy of G (same as `loProj`), cached per plan. Drawing the morning sheet takes about 15–20 ms.
2. **Ad type and Auto target ROAS** sit in a collapsed "⚙ Settings" box, with one help line per type.
   - The target stepper is kept through Start day (`D.roiSet`). Before v3.5b, Start day always reset the target.
   - "Let Khải plan it" resets to Auto, all products, and the safe target.
3. **Product focus.** All, or pick products. This uses the engine's existing `D.prods[i].ads` share (0 or 2), which had no UI before.
4. **Mid-month changes.**
   - An Ads card sits at the top of the Seller Hub **Promos** tab. I added no new tab because the strip is already two rows.
   - The card shows the current rate, spend so far and ad orders so far, then −/+/Pause and a preview for the rest of the month (~P%), with the learning warning and Apply.
   - It is pro-rated with `lcumM(L.u)`, the same share Promos uses: `D.budget = acc + new×(1−f)`, stored in `D.adMid`.
   - Next month starts from the new rate.
5. **Report.** A collapsible "📣 Ads by product · <type>" block shows spend, ad orders and ROAS per product. ROAS is shown red when it is below break-even. It also lists mid-month changes and whether learning happened. The existing total ad line and ROAS stay.
- **Old saves:** a plan with no `adT`, `adFoc` or `adMid` behaves exactly as before, and the test checks the spend formula. `freshD` carries the type, focus, target and rate forward. Pace 1 and weekly pace are both tested.

## Numbers
Probe year on a copy of the game (ad orders, old → new):
- b and 2b: ±1–2 orders.
- 4b: −5 to −10%.
- 10b: −25 to −40%.

In the test game (month 5), ad orders per ₫1M fall from 9.8 at b to 6.9 at 10b. 20b loses money in the month, and the sweet spot was ₫1M.

## Bots (`bot_ads.py`, `idx_ads.html`; baseline = the same source without my changes)
| run | orders | cash | profit | ad spend / ad orders | debts |
|---|---|---|---|---|---|
| vi phone smartopsw4, baseline | 2,554 | 40M | – | – | on time |
| **vi phone smartopsw4** | **2,732** | 65M | 97M | 9M / 182 | on time |
| **en desk smartops** | **2,820** | 75M | 103M | 9M / 175 | on time |
| en desk smartops, baseline | 2,778 | 56M | – | – | on time |
| vi smartopsw4**bigads** (10b, Auto) | 4,013 | 56M | 75M | 89M / 1,019 | on time |
| vi bigads on the old engine (hard cap) | 4,828 | 102M | 129M | 82M / 1,803 | on time |
| en smartops**bigadsbigsrch** (10b Search, capX .5 build) | 4,326 | 40M | 72M | 108M / 1,084 | Aunt Tư paid late (month 12) |

- Both targets are in range: 2,400–2,950 and 2,500–3,050. The gap from the baseline is bot noise, because each run differs.
- With 10× spend, profit is now lower than a normal run (75M vs 97M). On the old engine the same spend earned more (129M). Huge spend is no longer free money.
- I first tried capX 0.5, which left 10b Auto at +35M profit. That is why I settled on 0.4.
- New bot modes: `bigads` (10b), plus `bigsrch` or `bigdisc` to force the type.

## Tests
- `tests/t35_ads.py` (64 checks, all pass). It covers the curve, the old-save spend, diminishing returns, huge spend costing money, both manual types spending the whole budget, the Search and Discovery factors, chips and slider, estimate = copy `play()`, focus, the target kept through Start day, the carry-over, the hub top-up (pro-rated, learning) plus a second small change, the report block, pace 1 pause, no NaN or undefined, and no JS errors.
- Repointed copies `ads_t20.py vi`, `ads_t21.py vi`, `ads_tweek.py`, `ads_q_t35_promos.py` and `ads_q_t35_global.py` all pass on `/tmp/ads.html`.
- One `en desk smartops` run got stuck in month 3, waiting for the bed sheet (`PEND` was true), while four other jobs shared 2 CPUs. I reran it alone and it passed (2,820 above).
- Screenshots: `team/shots/ads35_{morning,morning_focus,hub,report}_{vi,en}.png`. I checked them at 390 px.

## Known issues / notes
- After a top-up, the live feed catches up at once on the new projection: a short burst of orders. After a cut, the feed pauses until it is back on track. This is the same behaviour as any mid-month change to `D` through `loProj`.
- The Auto target stepper's floor is min(4, safe). Below 4, `adFrac` already spends the full budget, so a lower target would only lower ROAS.
- Search's market-event factor reads `mktOf()` from v21.js through a guard, so the node sims (sim1/sim2) still run without it.
