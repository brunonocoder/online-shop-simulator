# v3.5 Global engineer report (Gemini fixes)

Files: `v34global.js`, `v33mech.js` only. Build: `/tmp/global.html` (syntax ok).
Tests:
- `tests/t35_global.py`: VI + EN at 390×844, all pass (0 fails).
- `tests/t34_global_on35.py`: the v3.4 suite on this build, all pass. Only the asserts for behaviour I changed on purpose were edited, each marked "v3.5": inbound ₫1k, +30 batch, claim loss = payout, invitation flag, "Top Rated".
Probes:
- `q_t35_global_repro.py [build]` reproduces each Gemini point (run it on `/tmp/global_before.html` = v3.4 vs `/tmp/global.html`).
- `q_t35_fba_tier.py` checks whether the warehouse is worth it, by tier.
Shots: `shots/global35_{vi,en}_{bb,fba,xb,trs,claims,report}.png`.

## What changed (numbers)
**Buy Now Box**
- It now applies only to generic catalog goods: engine `PKEYS` that are not in `ISLP_KEYS`, and only below Brand tier. At Brand tier the copy says "register your products", so those are own-brand.
- Exclusive and own-brand items get state `own`, factor 1. They show a blue card ("your own page, no comparison card") and no card in search.
- The price anchor now ignores `dist` and `grey` sellers. The slope is 3 instead of 4.
- Probe: 12 seeds × months 2–12 at list price.
  - Average factor: 0.9973 → **1.0015**. List price is now neutral on average.
  - Lose rate: 68% → 58%.
  - A −5% promo gives ~1.025, and −10% gives ~1.04. The range is still −1.8% … +5%.
- Sync: the tab and the search app call `glbRefresh(true)` and render from the same live result (`GLBBX`). So the header, "See why" and the demand factor always match.
- A 1-second price/stock signature check also refreshes the box when you change a price, without opening the tab.
- Wording: the card leads with "Ảnh hưởng tới đơn tự nhiên của món này: −2%" / "Effect on this item's organic orders". Share is now "Trong nhóm khách so giá, khoảng 12% chọn shop bạn".
- Help: it's a comparison card for same-barcode items, every shop keeps its own page (as on Shopee and TikTok Shop), holding +5% / losing only −2%.

**Cross-border (SIP-style)**
- Removed: the monthly fee (₫500k/₫400k), the ×1.22/×1.10 seller price uplift and the FX swing.
- The seller is paid their VND price, which the engine already books.
- Per-order service fee: SG 4%, MY 3% (assumption). The buyer sees price + ~12% (SG) / ~10% (MY) platform markup, shown in S$/RM for information only.
- Invitation: month ≥ 6, score ≥ 70 and ≥ 5 months of history. It comes as a tick/toast at month start (or when you open the tab). Old saves that already signed up count as invited.
- Each market card shows **"Estimate per month: +N orders · extra profit ₫X"** before the 1-slot sign-up. Example: SG +6 orders, +₫280k.
- Claw-back: **Gemini was right.**
  - `play()` counts the extra cross-border units in `row.sold` and pays `(sold − returns) × eff` net of fees. The cross-border return draw is on top of that, so those payouts were kept.
  - Now each returned overseas unit deducts `glbKeep` = eff × (1 − (commission + payment [+ campaign]) × VAT − tax) − Voucher Xtra (≈₫179k at ₫235k).
  - I dropped the v3.4 `0.7 × cost` loss: the engine had already booked COGS for those units, and they are not restocked.
  - The report line is fee + returns. A note gives the gross profit already inside sales and the net.

**Platform Warehouse**
- Fees: inbound ₫3k → **₫1k**/unit. **Pick & pack ₫3.5k/order** at settlement.
- The engine charges `SETUP.pack` (₫3k; ₫3.5k at Brand) on every sold order (engine1.js line 302). Warehouse orders now **get that back**, so the net is +₫0.5k/order (₫0 at Brand).
- Batch buttons by tier: 30/75/150, 100/250/500, 250/500/1000.
- Aged fee ₫4k/unit/month from **3 months** (was ₫5k from 2).
- `fbaPull` now checks spare cash.
- The report shows "Pick and pack, N orders (₫3.5k/order, minus ₫3k box)".
- Worth it (probe, one product, same month played 3 ways, profit vs no warehouse):

| Tier | 50% of a month in the warehouse | 100% |
|---|---|---|
| Home | +3 orders, +₫125k | +6, +₫155k |
| Small Business | +6, +₫204k | +12, +₫216k |
| Brand | +13, +₫601k | +26, +₫1.1M |

At Small Business tier it now takes 1 slot a month (batch 250/500) and is mildly positive. At Brand tier, v3.4 was −₫22k/+₫57k.

**homeStock**
- `homeStock(p) = stock − warehouse`.
- It is used by best offers (`glbSell` and the resolve checks) and by Phố Mới rush deliveries (`pmExOK`/`pmExAsk`/`pmExDone`).
- v21 bulk:
  - A `spawnEx` wrapper hides warehouse stock during spawning.
  - An `exResolve` wrapper declines with "not enough stock at home" if only warehouse stock would cover it.
- Repro before: 20 units all in the warehouse, and an offer sold 5. After: nothing sold.

**Post office (v33mech)**
- `pmPostN` counts home parcels only: min(arrivals − warehouse, packed − warehouse) − `L.hs`.
- `L.hs` counts home parcels shipped this month. It is set by a post-office drop, or after the courier's pickup through a `loTick` wrapper. Old saves derive it from `L.ship`.
- Express = ₫15k × home parcels. `L.ship` = `L.hs` + warehouse orders.
- Repro A: all warehouse stock, 50 orders → 50 to drop. Now 0.
- Repro B: on a second visit, the fee was charged for 7 orders that the warehouse ships. Now 0.

**Other**
- `offUnit` now passes `{vx, ri}`. With Voucher Xtra on, it gives 60,337 instead of 69,408, which equals the engine's `unit()`.
- Claims are now prepaid-only.
  - Prepaid (45%, wallet or card): the card names the payment type. Losing costs the **payout** (`glbKeep` × q, ~₫180k on a ₫235k item), not the gross price. The text says the platform gives its fees back.
  - COD (55%, the same split as `mkOrder`): a "COD parcel not delivered" card. Options: call for redelivery (1 slot, 70% OK), or let it come back for ₫32k two-way shipping (the game's existing COD-refusal cost). It doesn't count as a claim. It is the default and also happens if unanswered.
  - Warehouse claims are always prepaid, and the platform handles them.
- Naming: VI "Người bán uy tín" → **"Nhà bán Xuất Sắc (90 ngày)"**, tab "Xuất sắc". EN **"Top Rated Seller (90 days)"**, tab "Top Rated".
  - The help now says it's the game platform's program, like eBay Top Rated, and that SEA marketplaces usually give a Preferred/Yêu Thích badge with no fee rebate. The reward is unchanged (10% rebate, +5% search).

## Gemini points in my area
| Point | Status |
|---|---|
| A: Buy Box on exclusive co-op / own-brand items | FIXED (reproduced: island item "rot" f 1.015, brand "lose" 0.982) |
| A: Cross-border fixed fee + FX is not SIP | FIXED (numbers per AGENTS.md, not Gemini's ₫200k/₫150k) |
| A: Warehouse upfront inbound, aged after 2 months, home pack double-charged | FIXED (pack double charge confirmed in engine1.js:302) |
| A: Warehouse stock sellable instantly (no receiving lead time) | DEFERRED. It is your own stock either way (`p.stock` includes it); only the fast badge starts at once. A lead time needs a new in-transit state for little gain. |
| A: Claims only on prepaid; refund should reverse commission | FIXED |
| A: Top Seller is eBay-style, not SEA | FIXED as framing and naming (the reward kept; changing it would move the economy) |
| B: Warehouse 1 slot per ≤100 units | FIXED (batches by tier) |
| B: Cross-border negative EV at month 6 due to fixed fee | FIXED (no fixed fee; the estimate row shows the net) |
| B: Dist sellers anchor the minimum, −1.8% at list price | FIXED (dist/grey excluded, slope 3; list price now neutral on average) |
| C: No net-profit preview for cross-border | FIXED (estimate row). Warehouse: a per-order fee line, no monthly estimate |
| C: Two trust badges confuse | FIXED (renamed, with a help line) |
| D: Cross-border returns keep the domestic payout | FIXED (real, verified against play()). Gemini's exact fix also adds `cost×(1−WO)`, which would double-count COGS, so that part is NOT REAL. |
| D: Post office counts warehouse orders / repeat-visit glbOwnN | FIXED (both repros confirmed) |
| D: Offer/bulk/rush take warehouse stock | FIXED (all three confirmed) |
| D: fbaPull without a cash check | FIXED (confirmed: spare went −₫150k) |
| D: Box header cached vs "See why" live | FIXED (confirmed: header "lose", live "hold") |
| D: offUnit omits vx | FIXED |
| Playthrough 2.1: "~12% of orders" reads as losing 88% | FIXED (net effect first; share reworded as comparison shoppers). I didn't copy Gemini's "cổng mua sắm chuẩn quốc tế" wording. |
| Playthrough 2.4: hidden ₫500k/₫400k fee row | FIXED by removing the fee (SIP has none); the card shows "You receive: your VND price" and the estimate |

## Bot (full year, `bot_global.py`, `idx_global.html`)
| Mode | Orders | Cash | Debts |
|---|---|---|---|
| vi phone smartopsw4 | 2,442 / 2,677 (2 runs) | ₫46M / ₫56M | all on time |
| en desk smartops | 2,900 | ₫58M | all on time |
| vi phone smartopsw4glb (opt in: warehouse + SG/MY) | 2,660 | ₫39M | all on time |
| vi phone smartopsw4growglb | 2,827 | ₫54M | on time (the bot didn't tier up) |

- All runs: `bad set()`, no errors. Everything is in range.
- In the opt-in run for month 12: SG 19 orders (fee −₫179k, gross +₫1.4M), MY 16 orders (1 return −₫179k).
- The first en desk run got stuck walking to bed in month 6 (PEND route, the known pathing flake). The rerun was clean.
- The bot's glb mode now waits for the invitation.

## Needs from other roles
- **Flow:** the courier pickup toast ("picked up N orders") still counts warehouse orders in N (v21 `loTick` `p4w`). Subtracting `glbFbaOrd` there, or showing "+M shipped by the warehouse", would match the post office.
- **Flow/UI:** toasts cover Seller Hub cards on a 390 px phone (seen in the XB and claims shots). Your toast-placement item covers this.
- **Promos:** `offUnit` and `glbKeep` read `K.VX` live, so your 0.04 change flows through. The claim and cross-border loss will shrink slightly.
- **PM:** the engine's freelancer routine days still count warehouse orders (`routineDays(s, tot.sold)`). This is small at Home tier (orders/100 days) and irrelevant at tier 1+. I left it.
