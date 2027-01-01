# Flow engineer — v3.5 report

**File:** `v35flow.js`. It only wraps older functions, overrides text entries and adds CSS. No other file is edited.
**Build:** `/tmp/flow.html`, rebuilt from the current sources after the PM's note. Syntax check OK.
**Test:** `tests/t35_flow.py [vi|en] [file]`. Every item is reproduced first: run against a build without v35flow.js (`/tmp/flow_base.html`), 22 checks fail; with the fix, 0 fail in both VI and EN.
**Shots:** `team/shots/flow35_*.png` (steps, sau, toast_sheet, letter, mailbox_en/vi, hub_selle/phone, night, week2, rainweek).

| # | Item | Status | What was wrong / what changed |
|---|---|---|---|
| 1 | Title: language click vs town signs | FIXED | Real, but minor. `sgSync` only ran on the 600 ms interval. The `startScreen` wrapper now calls `sgSync()` right away. |
| 2 | Sticky step bar bleed | FIXED | Real. The bar sticks 16 px down, inside `#start`'s padding, so content showed above it. While the bar is stuck, a box-shadow in the bar colour covers that gap. |
| 3 | "Plan for May" before the shop exists; fee hike on Day 1 | FIXED | On the very first morning (month 1, before Aunt Tư's intro) the plan is skipped: defaults are market price, no ads, no promo. Tutorial order is unchanged: Tư → name shop → Khải. Khải adds one line: this first month runs at market price, and the plan opens from next month. The month-2 plan opens as before, in all paces. `ev.fee` text no longer says "goes up from this month" (commission is unchanged). |
| 4 | Toasts over sheets; ambient toasts indoors; Mom's letter | FIXED | While a sheet is open, the toast moves just above it, below the HUD, so it never covers sheet buttons. Seller Hub and phone sheets are covered too (checked at 390 px). Ambient world toasts (`wlSay`) don't fire while a sheet is open or indoors, and they are cleared on entering a building or opening a sheet. The gift toast is muted in the letter (the letter already shows "🎁 … · received"). **`.lstamp` itself was NOT REAL** (it renders fine, 24 px). The real red bar was the mailbox list's **NEW tag** stretched by the column flexbox (`.mrow .mtx`). Fixed: name, NEW and 🎁 now sit on one line. |
| 5 | "Close the month" wording; S.q stuck after startWeek | FIXED | When WPM()>1 and it isn't the last week, these now say "end the week / sang tuần mới": `T.q.sleep`, `T.bedT`, `V20T.ops.sleep`, `Z18.apBed`, Khải's tutorial (`khai1`), `helpBody` and the island out-of-time toast. Pace 1 keeps "close the month". A `weekHooks` entry resets `S.q==='sleep'` to 'free'. |
| 6 | "Pack before pickup" pre-checked | FIXED | Real: `packedAt(...) >= a4` with a4=0. It stays unchecked until the first order arrives, and "pack" stays unchecked at 0 stock. |
| 7 | Bà Sáu 2♥ on Day 1 for free | FIXED (too fast) | Real: the first visit gives +1 and the free chat gives +1, so the 5% rebate and the sau2 mail gift come on Day 1. A chat in the same game-day as the first visit no longer gives a heart. The monthly chat flag is released, so a chat next week gives the 2nd ♥ and the player gets a short hint. Bots don't chat, so no effect there. |
| 8 | Orders before the product is listed | FIXED | Real. In month 1, week 1, `loTick` waits until `S.d.list>=1` or `D.focus.list`, with a one-time tick hint. Arrivals then catch up on the same month curve, so month totals are unchanged. If the 4 PM pickup passes while waiting, it passes with 0 parcels. |
| 9 | +190 in transit; arrival in weeks | FIXED | Entries get `q0`/`ch` tags from `onlineQty` and from the month-close `play()`. The HUD shows the full quantity (+200), and on arrival a toast reads "200 ordered, 10 faulty … +190 to sell". Stock and cost maths are unchanged (`o.q` stays the good units). Weekly pace: "arrives at the start of June, after week 4 (this is week 1)". |
| 10 | Pickup/summary maths; rain in "sunny" May | FIXED | Real cause: `wxWeekEnd` added the rain miss to `L.lw` at week end, after the "all on time!" toast, and without removing those parcels from `L.ship`, so they were counted twice. Also, orders that came in after the 4 PM pickup were never shown. **"Sunny May" is NOT REAL**: week 1 of May is rainy in every game (`hsh` is seed-free, 45% rain in May) and the HUD shows 🌧️; the player never sees a weather note for week 1 because the plan screen is its morning. Fix: rain now hits at the pickup itself (packed home parcels wait, `L.ship`/`L.sw` go down, `lw`/`late1` go up, the toast says so), and the week-end rain branch is skipped for that week. The week card adds "Left over from last week" and "Came in after the pickup (go next week)", so carry + new = handed + missed + after (tested). The pickup toast no longer claims "all on time" in a flooded week when the player chose to stay open. |
| 11 | Week card cash in red | FIXED | The old line was G.cash only: −16M while the HUD dropped 36M, because Bà Sáu stock is in `estBuy()`. Now: "Cash change" (matches the HUD), "· Stock bought" (online + Bà Sáu this week), "· Everything else", and a one-line note. Red only if "everything else" is negative. |
| 12 | Night swim rewinds the clock | FIXED | Real for every boost (`dayUsed=(maxS−slots)·6/maxS`). A `hud()` wrapper sees the `maxS` increase and rescales `maxS`, so the time of day stays put. At night the bonus slot sits at 5.6, which still shows Night; using it ends the day. The energy bar is redrawn at its real size (7 cells). A mini-game refund (no `maxS` change) still undoes its time as before. |
| PM-1 | Pickup toast counts Platform Warehouse orders | FIXED | The `pickDone`/`pickCourier` wrappers subtract this pickup's share of `glbFbaOrd(L)`: the current value minus the value at the last pickup (`L.fba35`). `glbFbaOrd` is cumulative for the month, so subtracting it whole would over-count from week 2. Rain applies to home parcels only. Checked with fsh=.5. The current sources have no `L.hs`, so I used `glbFbaOrd`. |
| PM-2 | Toasts over Seller Hub at 390 px | FIXED | Same rule as item 4. `phonesh` sheets included (shot `flow35_hub_selle.png`). |

## Regression (against /tmp/flow.html)
- `t31`, `tweek`, `t20 vi`, `t32`: 0 failed. `t35_flow` vi/en: 0 failed.
- `t21 vi`: 2 fails, **expected from item 8**: line 20 gives stock but never lists. **PM: change line 20 to `...;G.prods[0].stock=60;S.d.list=1")`**. With that change, vi and en: 0 failed.
- Bots:
  - Weekly `vi phone smartopsw4`: **2,843** orders, debts duy@8 / tu@10 / app@12 on time, no errors.
  - Classic `en desk smartops`: **2,750** orders, debts on time.
  - Rerun of the weekly bot on the final build: **2,836** orders, debts on time, no errors.
  - All in range.

## Notes for the PM / others
- Mom's letter says "I heard you opened an online shop" on Day 1, before the shop is named. That's content (extra.js MAILS); not changed.
- The Boxes sheet says "Expected this month" in weekly pace. Not in my list; left.
