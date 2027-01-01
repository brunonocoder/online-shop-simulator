# Code review v3.4 (reviewer)

Build: `/tmp/review34.html`. Probes: `tests/t34_review_a.py` (A–H), `t34_review_b.py` (voucher cap), `t34_review_lang.py` (language rebuilds), `t34_review_perf*.py` (frame cost), `t34_review_bal.py` + `t34_review_patch.js` (balance sim, `new` = proposed numbers). No page errors in any probe.

## Bugs, ranked

| # | Sev | File / code | Repro | Fix (old → new) |
|---|---|---|---|---|
| 1 | **High** (money charged that isn't yours) | v33mech.js `pmPost` / `pmDrop`, with v34global `capSplit` wrapper | **Confirmed (B).** Kho Sàn orders are added to "packed", so `pmPostN()` counts them. 200 arrivals, fsh 0.5: 7 → 107 orders at the post office. Express then costs ₫1.6M, and ₫1.5M of that is for 100 orders the platform ships. | In v34global, add `function glbOwnN(n){try{const L=LOs(),f=glbFbaOrd(L),left=Math.max(0,f-(L.ship||0));return Math.max(0,n-left)}catch(e){return n}}`. In v33mech `pmPost`: `fee=PM_EXP*n` → `fee=PM_EXP*(typeof glbOwnN==='function'?glbOwnN(n):n)`. In `pmDrop`, set `const nx=typeof glbOwnN==='function'?glbOwnN(n):n` after `n=pmPostN()`, then use `PM_EXP*nx` in both the cash check and `G.cash-=…`. |
| 2 | **High** (report disagrees with money) | v34global `glbSettle` → `glbFx` | **Confirmed (A).** `play()` has already done `s.month++`, and `glbFx` reads `G.month`, so the settlement uses next month's rate. The tab showed −4.9%; +0.8% was applied. | `const glbFx=mk=>1+(hsh('fx'+mk+G.seed,G.month)-.5)*…` → `const glbFx=(mk,m)=>1+(hsh('fx'+mk+G.seed,m||G.month)-.5)*2*GLBX[mk].amp;` and in glbSettle `fx=glbFx(mk)` → `fx=glbFx(mk,m)`. Also check for other `G.month` reads inside glbSettle (there are none now besides glbFx and `glb()`). |
| 3 | **Med** (effect without cost) | v34market `mkPlan`/`mkEst` + `mkCost` voucher cap | **Confirmed (b.py).** Lift coverage comes from *last month's* sales, but the cost is capped at the code count. Month 11 after a 150-order month, with 100 codes: the +5% lift lands on all 826 orders, 100 codes are charged, and 372 would be needed. So a sale month after a quiet month gives free lift. | `mkEst`: `return Math.max(20,r?r.sold:(h?h.sold/n:60))` → `const mo=moy(s.month),pm=moy(s.month-1),cf=m=>CAMP[m]?CAMP[m][1]:1;return Math.max(20,(r?r.sold:(h?h.sold/n:60))*SEASON[mo-1]/SEASON[pm-1]*cf(mo)/cf(pm))` (tested in `t34_review_patch.js`). |
| 4 | **Med** (report ≠ total) | v34global `glbReport` | **Confirmed (C).** The global net (−₫1.43M in the probe) is inside "Lãi tháng", but its block is a collapsed `<details>` under the Cash line. The visible lines don't add up to the total. | `bt.insertAdjacentHTML('beforebegin',…)` → `(sh.querySelector('.ln.tot')||bt).insertAdjacentHTML('beforebegin',…)`, and add `open` when `rep.net<0`: `<details class="rp21 glbrep"${rep.net<0?' open':''}>`. |
| 5 | Low–Med | v34global `glbSettle` cross-border returns | Possible (code). Uplift is counted on returned units (`o.up=u*(pr-price)`), and the engine already wrote off 30% and restocked 70% of those returns. On top of that, XB takes `0.9·pr` again. A returned XB unit costs ≈0.88·p instead of ≈0.7·cost. | `o.up+=Math.round(u*(pr-row.price))` → `o.up+=Math.round((u-nr)*(pr-row.price))`; `o.loss+=Math.round(nr*pr*.9)` → `o.loss+=Math.round(nr*(s.prods.find(x=>x.key===k)||{cost:0}).cost*.7)` (the restocked part is what is lost abroad). |
| 6 | Low | v34global `glbSettle` / v34market `mkRun` | Possible. Both move cash after the engine's `if(s.cash<0)s.over='bankrupt'` and `begin(s)`. Storage fees can push cash below 0 with no bankruptcy. A rebate can also lift cash back above 0 after bankruptcy was already set. | At the end of glbSettle add `if(s.cash<0&&s.over!=='bankrupt')s.over='bankrupt';else if(s.over==='bankrupt'&&s.cash>=0&&s.month<=s.months)s.over=null;` (mkRun already has the first half). |
| 7 | Low (UI trap) | v34market `mkSetQ` / `mkSetRate` | Confirmed by code. Picking "Tắt/Off" on the quantity or rate row sets `on=0` right away, even for a program joined 3 weeks ago. The month's cost and lift disappear, and the live orders already shown never settle. The Join button instead says "stops at month end". | `else{m.on[k]=0;m.end[k]=0}` → `else if(m.on[k]>0){mkLeave(k);if(!(m.on[k]>0))m.q[k]=0}` (same in `mkSetRate` with `m.aff`). |
| 8 | Low (visual) | v33art.js `pwMoto(x,46.8,…)`, `48.15`, `58.55`, `60.35`, `71.8`, `73.15` | **Confirmed (F).** `R()` doesn't round, so `tx*TS` = 748.8 px paints anti-aliased, blurry bikes into the baked ground (92 soft pixels vs 0). | 46.8→**46.75**, 48.15→**48.125**, 58.55→**58.5**, 60.35→**60.375**, 71.8→**71.75**, 73.15→**73.125** (all whole pixels). |
| 9 | Low (perf) | v34int all `m.i34={…key:null…}` | **Confirmed (G).** `roomSync()` bakes, then the first frame bakes again because key is null. This happens on every upgrade, continue and new game, and for every interior's first visit. | `key:null` → `key:i34Key()` in the 5 `m.i34` literals. The load-time builds still rebake on entry if LANG or month differs (correct). |
| 10 | Info | v34art `sgSync` / v34int key | **Confirmed OK.** One LANG change = 1 town + 1 island build + 3 bakes ≈ 170 ms, once. There are no repeat rebuilds over 6 s, and interiors rebake once on entry. If `buildTown` ever throws, the 600 ms interval retries forever. | Optional: in sgSync, `catch(e){console.error(e);MAPS.town._sl=LANG;return false}` so an error can't loop. |
| 11 | Info | hot paths | No canvas is rebuilt per frame (SPR34, BSP34 and the interiors are cached). Per frame, the code allocates rgba strings for ≤260 particles, `A34.P.filter`, closures in drawMeSwim, and `createRadialGradient` per light (studio softboxes always, lamps at night). Measured draw cost is the same as v3.3 within headless noise. | None needed. |

**Checked and fine:**
- Kho Sàn live orders and packing: no double count. The close-time `packBonus` and the `GLBPB` guard are consistent in loTick, loFinish and the engine late check.
- Offers and claims: unanswered ones resolve at the week's due time and at month end (D). The claim refund is booked once (cash and `clAmt` 470k = 470k). A pace-1 accept moves stock, cash and `L.arr/L.fs` (E).
- Offers are excluded from the loTick target through `L.fs`.
- The `play` order is global → market → base. The counterfactual and previews run on copies (no glbSettle, no cash).
- The sellerApp chain from 3 files (base → flash → ops → mk → g): tabs, SAMSG and return values are fine.
- All `buildTown`, interior, `drawPet`, `petEnts`, `closeMonthR`, `nextMonth` and `setMap` wrappers pass arguments and return.
- Old saves: `S.glb`, `D.mk`, `G.fol`, `p.glb` and `L.fs` are all guarded. PETS are not saved, so the `k` accessor is safe.

## Balance

I ran an engine-only year (months 2–12) with the same seed: starting product at list price (₫235k, 29.5% margin), restock 2.2× last sales, no ads, campaigns joined at 10%. Each line is one program vs none (+₫76–80M profit, ~3,250 orders).

| Program | Now: orders / profit | Proposed: orders / profit |
|---|---|---|
| Freeship+ | **+1,119 / +₫22.2M** (dominant) | +677 / +₫2.3M |
| Coins+ | +349 / **−₫2.1M** (useless) | +370 / +₫3.5M |
| Follower voucher | +305 / +₫6.1M | +334 / +₫3.6M |
| Min-spend ₫25k/399k (2 items) | +276 / +₫7.2M | +300 / +₫4.7M |
| Min-spend ₫15k/199k (1 item qualifies) | +486 / +₫4.0M | +493 / −₫0.4M (a plain discount should lose) |
| Buy 2 −5% | +462 / +₫10.5M | +366 / +₫4.6M |
| Add-on deal | +332 / +₫5.0M | +352 / +₫4.9M |
| Affiliate 8% | +509 / +₫11.9M | +417 / +₫5.6M |
| Freeship+ + vouchers | +1,936 / +₫36.1M | +1,387 / +₫14.9M |
| **All** | **+4,859 orders (2.5×) / +₫63.3M** | +2,466 / **−₫6.5M** (stacking everything is a visible mistake) |

**Why:**
1. **Freeship+'s "sale month" bonus applies in 8 of 12 months.** CAMP covers 3, 6, 7, 8, 9, 10, 11 and 12, so +20% is effectively the default.
2. **Lifts multiply.** Conversion lifts multiply with each other and with the rush, and unit lifts multiply too. On top of that, the engine compounds them: more sold → reviews → visibility. That is why "vouchers only" hit ₫128M.
3. **The affiliate commission is paid on too few orders.** `attr` is 1.5× the extra orders.
4. **Coins+ costs about as much as it returns.** At 6% conversion for 2.5% (₫5k cap) it is negative at any margin.

**Proposed MKP changes** (all are in `t34_review_patch.js`):
- `fs:{rate:.03,cap:6000,conv:.12→.08,camp:.2→.15}`, and count `camp` only when the shop joined: `camp=!!CAMP[mo]&&!!d.join`.
- `xu:{rate:.025→.015,cap:5000→3500}`.
- `vf.use:.15→.22`.
- `vmK[2].use:.12→.20`.
- `bun:{lift:.08→.06,share:.2→.25}`.
- `aff:{k:.15→.12,attr:1.5→2.5}`.
- In `mkPlan`, sum the lifts and cap them: `conv=1+Math.min(.2, fs·c + xu·.06 + vf·.05·cov)` and per product `L=(1+fol)·(1+Math.min(.15, vm + bun + add + aff))`.
- Plus the mkEst fix (#3).

(The sim above used camp .12. At .15, Freeship+ is about break-even at a 20% margin in sale months and positive at 30%.)

**Global mechanics (from the formulas):**
- **Buy Now Box is a default-on tax.** You can only hold the box by matching grey/dist sellers at 0.8–0.94× ref (`pr` score `1-4·(price/min-1)`), so at list price you sit at 0.958 (−4.2% organic). That is why the bot "mostly loses". Proposal: `GLBB.base .4→.3, ls .15→.1` → range −1.8% … +5%. Also keep `grey` out of the price minimum: `minP=Math.min(...el.filter(a=>a.t!=='grey').map(a=>a.price))`.
- **Cross-border is always worth it once unlocked.** It adds +11% demand, and each XB unit nets ≈+0.12·price on top of the normal margin. The only cost is one slot. Proposal: a monthly channel fee, `GLBX.sg.fix=500000, my.fix=400000`, charged in glbSettle (`o.fee+=X.fix` once per active market). Break-even is then at about 60–80 orders/month.
- **Kho Sàn is a fair niche.** It costs ₫4–5k/unit for +5% conversion and pack relief, so it pays only when packing-limited. Keep it.
- **Top Seller** (10% commission rebate, ×1.05 search) is a pure reward for ops the player already does. It is fine.
- **Offers and claims** are small. Counter beats accept in most cases (EV +0.073 vs +0.06 at a 15% offer), and decline still has a free 22% full-price chance. That's fine.
