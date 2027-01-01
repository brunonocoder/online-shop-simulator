# v3.5 Promos (owner: Promos engineer) — report

Files edited: `v1/v34market.js` (rewritten; PM's bottom-of-file patch folded in), `engine1.js` (only `K.VX .055→.04`), `game.js` `showMorning` (only the Voucher Xtra checkbox and its `onchange`).
Build `/tmp/promos.html`, syntax ok. Tests: `tests/t35_promos.py` **108/108 PASS**; `tests/t35_promos_old.py` (t34_market.py on my build) **PASS** (run twice).

## What changed (numbers)
**Promos tab now:** Platform programs (Voucher Xtra, Co-funded voucher) → Shop vouchers (follower, min-spend) → Bundles/add-on → Affiliate. Freeship+ and Coins+ are gone (old saves: `on.fs/on.xu` are dropped silently; old history lines still render as "(old program)").
| Program | Effect | Cost |
|---|---|---|
| **Voucher Xtra** (engine path `D.vx`, unlock = Khải `S.flags.vx`) | engine: organic ×`K.VXB` 1.25, ads ROAS ×1.1 | `K.VX` 4% of each delivered item, cap `K.VXCAP` ₫50k/item (engine fees). Join mid-month = share of month: organic pull scaled back via `mix`, fee for the days before joining refunded in `rec.mk.vx`. Stops at month end like the others (`freshD` drops `vx`). |
| **Co-funded voucher** (new, `cf`) | 10% off max ₫25k: 40% of orders use it, conversion +6%. 15% off max ₫40k: 50% use, +10%. ×1.5 lift in sale months you join | shop pays 30% of the discount (`MKP.cf.seller`), on delivered orders |
| Follower voucher ₫10k | +5% conversion × coverage | 22% of **non-follower** orders claim it (once per new follower) |
| Min-spend | as v3.4 (`vmK`), tier auto-picked on first join so most products become a 2-item basket | |
| Buy 2 −5%, Add-on −15%, Affiliate | as PM patch (bun 25%/+6%, aff k .12 attr 2.5) | affiliate now on delivered orders |
- **Stacking:** sums go through a soft-knee curve `mkDR`: full effect up to 0.08, then `k+A(1−e^(−(x−k)/A))` (A=0.35 conversion, 0.25 units). Single programs get their card number (cf 15%: 9.94% of 10%), nothing ever drops to zero (test: with 6 programs stacked, removing any one loses orders). Voucher Xtra occupies 0.10 of the conversion curve (one platform voucher per order — assumption). A warning line appears when the next program would work at <60% (e.g. "…only about 43%…").
- **Followers:** lift is smooth `0.1·(1−e^(−fol/4000))` (same slope at start; 2,400 → 4.5%, 5,000 → 7.1%, no hard stop).
- **Morning plan:** checkbox replaced by a read-only line "🎟 Voucher Xtra: on · change it in Seller Hub → Promos". Khải's unlock line 3 now says it's on and where to turn it off (patched at runtime from v34market.js into `ST.vi/en.vxUnlock`; story_text.js untouched). Old saves with `D.vx=true` and no `D.mk` show VX as running for the whole month.
- **Card text** is generated from `MKP`/`K` (test changes MKP at runtime and checks the cards follow). Wording rewritten in Southern VI / natural EN: KOC, gắn giỏ, săn mã, giảm thẳng, lẹm lời. The min-spend card says "Shop bạn: 1/1 sản phẩm phải mua 2 món mới đủ · ⚠️ …1 món đã đủ (giảm thẳng)".
- Report block lists Voucher Xtra's fee "(already in platform fees)" and the co-funded share; "Versus not joining" now also excludes Voucher Xtra.

## Balance probe (preview net, real bot states m4/m7/m11)
Outside joined sale months at list price (26–30% margin) every program is positive; at 18–22% margin (−8% price) cf/bun/vf/vm/aff go negative; in joined sale months (10–14% margin) or when stock runs out all are negative, VX included (−₫0.15M … −₫2.9M). So each is a monthly decision. Voucher Xtra is the strongest (+₫0.2–1.9M/month outside sales).

## Gemini points (my area)
| Point | Status |
|---|---|
| A. Freeship+/Coins+ are discontinued mechanics, clash with D.vx | **FIXED** – removed; co-funded voucher (70/30) added; VX moved into Promos |
| A. VX 5.5% | **NOT REAL** – PM-verified 4%, cap ₫50k; `K.VX=.04` |
| A. Follower voucher used every month by existing followers | **FIXED** – claims only from non-follower orders (`mkNewShare`), each claim = new follower (0.9 after instant unfollows) |
| A/D. Affiliate commission on returned orders | **FIXED** (reproduced in code: `sold` → `del`) |
| B. Hard caps charge full cost for 0 lift | **FIXED** – soft-knee curve + saturation note (Gemini's 0.26/0.22 curve **not used**: slope 1.18 at 0 would over-deliver vs card text) |
| B. Coins+ always join | **FIXED** by removal |
| B. Min-spend ₫15k/₫199k trap on 11/16 products | **Real as a UI trap**, not a formula bug (it's a plain discount by design). **FIXED**: auto tier on join, per-shop fit/⚠ line |
| B. Follower cap at 2,400 | **FIXED** – smooth lift (bot reaches only 600–1,500 followers/yr, so it rarely mattered) |
| C. Card text shows pre-patch numbers | **FIXED** – generated from MKP |
| C. vf/vm/aff hide "stops at month end" | **FIXED** (reproduced: `card()` skipped `mkBtn` when a body was passed); Off tapped again no longer un-cancels |
| C. Two Xtra packages in two menus | **FIXED** – one place (Promos) |
| D. mkSetRate Off wipes rate | **FIXED** (reproduced) |
| D. mkMonthEnd video triple count | **FIXED** (reproduced: 1 video counted 3×) – `mkVids()=max(S.d.video, focus.media+prods.video)` |
| D. mkPreview cache key | **FIXED** (real: photo/SEO change `G.prods` without touching D/stock) – key now includes `G.prods`, mods, fol, affRun, `S.glb` |
| Suggested MKP numbers (fs/xu/fol per 60k/vf .14/aff attr 2.2) | **NOT USED** – fs/xu gone; probe shows vf/aff already decisions |
| Playthrough pt 2 items 2 & 3 (min-spend, affiliate/Freeship/Xu wording) | **FIXED** – rewritten (Gemini's lines used only as inspiration) |

## Bots (`tests/bot_promos.py`, build `tests/idx_promos.html`; base = same tree without my changes)
| Run | Orders | Equity | Debts |
|---|---|---|---|
| **vi phone smartopsw4** (×2, unseeded) | **2,769 / 2,824** | 72.2M / 70.9M | on time |
| vi phone smartopsw4seed | 2,972 (base 2,737) | 79.7M (73.3M) | on time |
| **en desk smartops** | **2,835** (base unseeded 3,337; seeded 2,933) | 71.5M | on time |
| seed + Voucher Xtra all year (`mkvx`) | 3,760 (base @5.5%: 3,575) | 98.1M (90.9M) | on time |
| seed + co-funded all year (`mkcf`) | 2,957, cost ₫7.2M | 70.1M (−9.6M vs default) | on time |
| seed + everything (`mkall`) | 3,905, cost ₫58.6M | 84.3M | on time |
- Default runs are in range. Seeded 2,972 is 22 over; seeded paths diverge (feed tags consume `Math.random` differently), unseeded runs are 2,769–2,824. Followers are lower than v3.4 (≈600–700 vs 845–1,000) because the video triple count is fixed.
- The default bot **never unlocks Voucher Xtra** (vxM=0 in every default run), so the 4% change doesn't move the default numbers. Forced on all year it adds ~+₫18M equity (it did at 5.5% too).

## Needs from other roles
- **PM / engine owner:** Voucher Xtra is strong because of `K.VXB=1.25` (organic +25%), which isn't mine. If you want it weaker, `K.VXB 1.18` moves break-even from ~20% to ~26% margin.
- **Global:** `offUnit` should pass `{vx:!!D.vx}` (your item); VX is now 4%.
- **PM:** `STx.vxLine` (story_text.js) is unused now. The Khải unlock text is patched from v34market.js; move it into story_text.js if you prefer.
- **QA:** the old test's "order feed shows program tags" check is random (bundle/add-on tags only, top rows). It failed once in 3 runs.
