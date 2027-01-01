# v3.5 code review (Code reviewer)

**What I reviewed:** the integrated `v1/index.html`, diffed against `v1/bak35/`. It matched a fresh build at 14:06. `v35flow.js` was changed again at 14:10 and index.html was rebuilt; all probes below ran on the 14:10 build.

**Probes** (all in `tests/`, run with `python3 <file> [url]`):
- `t35_review_common.py`: shared helpers.
- `t35_review_a.py`: rain at the pickup vs the post office.
- `t35_review_b.py`: Promos preview on the real bot states in `/tmp/pp/state{4,7,11}.json`, and card numbers vs `mkPlan`.
- `t35_review_c.py`: the month report after joining Voucher Xtra mid-month.
- `t35_review_d.py`: a real **v3.4** save loaded into v3.5 and played to the month report, in pace 4 and pace 1, VI and EN.
  - The save has Freeship+ and Coins+ joined, `D.vx=true`, 200 units in the warehouse, SG cross-border signed up and an open v3.4 claim.
  - It comes from the v3.4 bot state `/tmp/pp34/state7.json`, made by `t35_review_bot34.py` on `/tmp/review35_v34.html`, which is built from bak35.
- `t35_review_e.py`: the week-1 order gate when the player never lists, in pace 4 and pace 1.
- `t35_review_f.py`: toast placement over the Seller Hub at 390×844 and 360×640. Shot: `shots/review35_toast_390.png`.

**No exceptions anywhere.** No NaN, undefined or `[object` text on any screen the probes opened: Promos, Global ×4, Orders, week cards and month reports.

---
## A. Real bugs (ranked)

### 1. MEDIUM · Real brand names in player-visible help text
`v34global.js`, in `GLBT.vi` and `GLBT.en`: `bbHelp`, `xbHelp` and `trsHelp`. I found them with a static scan of index.html after stripping comments. These are the only brand names in player-visible strings.
- VI: "như ở **Shopee** hay **TikTok Shop**", "(giống **Shopee** SIP)", "giống "Top Rated" của **eBay**"
- EN: "as on **Shopee** or **TikTok Shop**", "(like **Shopee** SIP)", "like **eBay**'s Top Rated"

Fix: replace the strings as follows.
- VI `bbHelp`: `như ở Shopee hay TikTok Shop` → `như trên các sàn lớn ở Việt Nam`
- VI `xbHelp`: `(giống Shopee SIP)` → `(giống chương trình xuyên biên giới của các sàn lớn)`
- VI `trsHelp`: `giống "Top Rated" của eBay` → `giống danh hiệu "Top Rated" của các sàn Âu Mỹ`
- EN `bbHelp`: `as on Shopee or TikTok Shop` → `as on the big Vietnamese marketplaces`
- EN `xbHelp`: `(like Shopee SIP)` → `(like the big marketplaces' cross-border programs)`
- EN `trsHelp`: `like eBay\'s Top Rated` → `like the Top Rated badge on Western marketplaces`

### 2. MEDIUM · Joining Voucher Xtra mid-month: the fee refund is a hidden money effect
`v34market.js`, `mkCost` / `mkRepLines`. The engine books the full-month Voucher Xtra fee inside "Platform fees". `mkCost` then refunds the days before joining through `o.vx<0`, which is in `o.tot` and in the profit. No report line shows this refund.

Probe C (state 11, joined at share 0.92):
- `mk.vx` = −₫179,728.
- The report shows "Voucher Xtra · 220 items (already in platform fees) −₫2.1M", which is `vxF` = the joined share.
- The profit includes +₫180k that no line explains, so the visible lines don't add up.

Fix, in `mkRepLines` right after the `o.vxF` line:
```js
if(o.vx<0)out.push(`<div class="ln pos mk-ln"><span>${t.rVxR}</span><b>+${money(-o.vx)}</b></div>`);
```
Add the texts:
- `MKX.vi.rVxR:'Voucher Xtra: hoàn phí những ngày chưa tham gia'`
- `MKX.en.rVxR:'Voucher Xtra: fee back for the days before you joined'`

### 3. LOW · Flow's pickup toast goes stale after a post-office drop
The post office doesn't update flow's warehouse marker. `v33mech.js` `pmDrop` and `v35flow.js` `fbaNew35`/`pick35` (code read).
- `pick35` subtracts this pickup's warehouse orders as `glbFbaOrd(L) − L.fba35`.
- `L.fba35` is only updated at a courier pickup.
- A post-office drop sets `L.ship = max(L.ship, L.hs + glbFbaOrd(L))`, which already ships the warehouse orders up to now, but leaves `L.fba35` stale.
- Result: the next courier toast subtracts those warehouse orders a second time. The home count is understated, possibly to 0, and `rainPick35` is applied to too few parcels (`m = min(L.sw − fw, …)`).

Fix, in `pmDrop` right after `L.ship=pk;`:
```js
L.fba35=pmFba(L);
```

### 4. LOW · Old v3.4 claims charge the full price
The text says fees come back. `v34global.js` `glbLoss`: a claim open in a v3.4 save has no `e.loss`, so the loss falls back to `e.amt`.

Probe D, all four runs: "Refunded ₫235k… (you lose ₫235k after the platform returns its fees)". New claims lose about ₫179k.

Fix:
```js
const glbLoss=e=>e.loss!=null?e.loss:glbRefundLoss(e.pi,e.amt/(e.q||1),e.q||1);
```
`glbRefundLoss` is a function declaration, so it is hoisted.

### 5. LOW · VI text says "Seller Hub"
`v34global.js` `GLBT.vi.invNote` says "Xem **Seller Hub** → Toàn cầu → Quốc tế." The VI UI calls it **Kênh Bán** everywhere else (v21t, v32, v34market).
Fix: `Xem Kênh Bán → Toàn cầu → Quốc tế.`
The same slip is older, in v33mech `atmApp:'📊 Mở ví Seller Hub'` → `'📊 Mở ví Kênh Bán'`.

### 6. LOW · Leftover "Freeship+" / "Hoàn Xu+" / "Coins+" strings can still show
`v34market.js` `MKX.*.rFs/rXu`. They render in the Promos tab's "Last month" block when the previous month of a v3.4 save had those programs (once per save).
Fix: make them generic:
- VI: `rFs:n=>`Gói cũ đã ngừng · ${fmtN(n)} đơn``, same text for `rXu`
- EN: `Retired program · ${fmtN(n)} orders`

### 7. LOW · Bundle and add-on discounts are charged on returned units
`v34market.js` `mkCost`: `bun` and `add` use `sold`, while `cf` and `aff` (fixed this round) use delivered (`del`). A returned unit's discount is refunded to the buyer along with the sale, so it is not a cost.
Fix, in the two lines:
- `const n=sold*MKP.bun.share*bun` → `del*…`
- `const n=sold*l/(1+l)*(1+MKP.add.cann)` → `del*…`
The effect is a few % of those costs.

### Verified fixed during the review
Rain at the pickup left `L.hs` counting rain-stuck parcels, so the post office couldn't take them. The 14:10 `v35flow.js` now lowers `L.hs` with `L.ship`. Probe A confirms it: 1 parcel stuck in the rain, and the post office offers 1.

---
## B. Verified OK (with evidence)

**Old saves (probe D, pace 4 and pace 1, VI/EN)**
- `on.fs`/`on.xu` are dropped. `D.vx=true` shows as running all month, and the fee is `vxF` = the full month with `vx` = 0.
- The warehouse shows 200 units with home stock 400.
- In the month-7 report:
  - pick & pack: ₫700k, with ₫600k back for boxes.
  - SG cross-border: 16 orders, fee ₫150k, 1 return clawed back ₫170k, net −₫321k. The gross profit note is shown.
- No Freeship/Xu text in the report. No errors.

**Money double counting**
- Pick & pack vs the home-pack refund: `packR = used × SETUP.pack` matches the engine's per-order charge (engine1.js:302).
- Cross-border claw-back = `glbKeep`, which is the payout after fees, tax and VX. COGS is not charged twice.
- The co-funded share is charged on delivered orders only.
- Voucher Xtra pro-rating: fee `vxF` + refund = the engine fee. Bug 2 is about visibility only.

**Card numbers vs the engine (probe B)**
- cf 10% gives +6.00% conversion, and cf 15% gives +9.94% (the card says 10%).
- Bundle gives +6% units.
- The VX card text is built live from `K`: "+15%, 4%, up to ₫50k".

**Interactions**
- Skip and hire still work with the mini-game canvas hidden (`mgpre` only hides `#mgcv`, and `finish()` removes the overlay). The live comment Proxy is captured by `liveGame` at call time, so it works after Start.
- Monotonic clock vs boosts: after the rescale, `maxS = 6·slots/(6−t)` keeps `dayUsed() = t`. The energy bar is redrawn from `h.d`, and the mini-game refund path is unchanged.
- Toasts vs the Seller Hub (probe F): at 390×844 the toast sits above the sheet (toast bottom 222 < sheet top 230). It never overlaps visible sheet buttons.
- Week-1 gate vs promos and bots: `mkShareNow` stays at 1 while gated, because `L.u` doesn't move. The smart bot lists on day 1, and month totals don't change.

---
## C. Opinions / balance (not bugs)

1. **The co-funded voucher is close to always-join.** Probe B, preview net with enough stock:
   - Positive at list price: m4 +₫76k, m7 +₫247k, m11 +₫335k.
   - Still positive at −8% price, and even in joined sale months: m7 +₫677k, m11 +₫541k. That is because of `MKP.cf.camp` 1.5. In those same sale months VX, vf, vm and bun are all negative.
   - Only stock shortages make it negative, and that applies to every program.
   - Suggestion: `MKP.cf.camp: 1` (or 1.2), or conv .06/.10 → .05/.08.
   - With the PM's `K.VXB` 1.15, Voucher Xtra is now a real decision: positive at list price, negative at −8% and in sale months. No program is never-join, except add-on, which is N/A with one product.
2. **Card vs engine when stacked with VX.** VX takes 0.10 of the conversion curve, so cf 10% gives +5.2% (not 6%) and cf 15% gives +8.2% when VX is on. The estimate box is right, but the card text isn't. Suggest adding "(less if Voucher Xtra is on)" to `cfI`.
3. **VX ad multipliers are not pro-rated.** `ROAS ×1.1` and `co/ctr` (engine1.js:293, 305) apply to the whole month when you join late. Only the organic pull is scaled back (`vxC`). This is a small over-credit to ads.
4. **The week-1 gate is cosmetic** (probe E).
   - Pace 4, never listed: 4 orders appear all at once at the week's end ("came in after the pickup").
   - Pace 1, never listed: the month still sells 15 orders (the engine ignores listing), although the tick says "no orders until you list".
   - Consider softening the tick text, or skipping the catch-up on the final tick of a gated week.
5. **Toasts can cover the HUD stats at 360×640.** `toastPos35` keeps `top ≥ 8` even when it is above `hb+6`. That's acceptable, because it never covers sheet buttons. The code comment says "below the HUD", which isn't what happens.
6. **COD "let it come back" keeps the engine payout.** It only charges ₫32k, the same model as the v21 COD refusal (pre-existing). A real refused COD parcel has no revenue.
