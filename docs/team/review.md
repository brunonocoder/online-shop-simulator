# Code review: v30week/ops/people/wx/flash/phone, v31, v32, loTick (v21)

Reviewer, read-only. Build used: `/tmp/review.html`, rebuilt after v32.js changed at 00:10. Line numbers are for the files as of 1 Jan 00:10. Tests:
- `/home/claude/tests/t33_review_a.py` (A, B, C, D, E, F, G, H, I below)
- `/home/claude/tests/t33_review_b.py` (miss before pickup, ads)
- `/home/claude/tests/t33_review_c.py` (flash sale + month close)
- `/tmp/rv_slot.py` (hire slot refund, M6)

All of them run with `python3 <file>` and print JSON. "Confirmed" means a test reproduced the bug. "Possible" means I found it by reading the code and did not reproduce it.

Fix strings below were checked to be unique in their files.

---

## HIGH

### H1. The flash sale result dialog replaces the week card or month report. Sleeping again then closes the next month without playing it. (confirmed)
**File:** v30flash.js:59. `fsRun` ends with `say(null,[notes.join('<br>')]);`, and nothing checks `UI` or `S.stage` first. The 6 s countdown keeps running while the player sleeps.

**Repro (t33_review_c):**
1. In the last week, `dayUsed()>=2` starts the flash bar.
2. Sleep within about 3 s (or straight away with fast sleep).
3. The month report `#nm` shows. About 6 s later the flash dialog replaces it.
4. Press OK: `S.stage='closed'`, no sheet is open, `G.month` is already +1.
5. Walk to bed again. `closeMonthR` runs `play()` again: month 6 is settled unplayed with the old `D`, and the game jumps to month 7 (`histAdded:2`).

In weeks 1–3 the same thing replaces `#wkgo`, which leaves `S.stage='wkm'` with no sheet. That week is dead: no orders, pickups or moments (t33_review_a `I`).

**Fix 1 (v30flash.js:59):**
- Old: `say(null,[notes.join('<br>')]);hud();save()}},250)}`
- New: `const show=()=>{if(!S||UI||$('mg')||S.stage!=='day')return setTimeout(show,1000);say(null,[notes.join('<br>')])};show();hud();save()}},250)}`

**Fix 2, a guard so the month can never be closed twice (v30wx.js:26, the outermost closeMonthR wrapper):**
- Old: `{const _c=closeMonthR;closeMonthR=function(){if(WPM()>1&&WK()>=WPM()`
- New: `{const _c=closeMonthR;closeMonthR=function(){if(S.stage==='closed')return afterClose(S.closedM||G.month-1);if(WPM()>1&&WK()>=WPM()`

### H2. Bà Sáu credit and people-moment follow-ups never run at pace 1, and run one week late at a month boundary (confirmed)
**File:** v30people.js:284–285. The pmNext/pmDebt handler is only pushed to `weekHooks`. `weekHooks` run only in `startWeek` (weeks 2..n) and never in `nextMonth`.

- **Pace 1:** `startWeek` is never called. S6 "Take 150 units on 50% credit" is never repaid (free stock), and every "next week" consequence (rating −1/−2/−3, ₫32k bomb, `pp:['qual',2]`) never applies. Test `A_pace1`: after 2 months the debt (due 6) is still pending at wkIdx 7, and `pmNext` still has 1 entry.
- **Pace 2/4:** anything due in week 1 is applied at the start of week 2 (test `A2`).

**Fix (v30people.js:284–285). Replace both lines with:**
```js
function pmWeek(){const now=wkIdx(),q=S.pmNext||[];S.pmNext=q.filter(x=>x.at>now);for(const x of q.filter(x=>x.at<=now)){pmApply(x.fx,true);setTimeout(()=>tick('💬 '+x.msg,'w'),2600)}
  for(const d of (S.pmDebt||[]).filter(d=>d.due<=now)){const v=Math.min(d.amt,Math.max(0,G.cash));G.cash-=v;d.amt-=v;if(d.amt>0)d.due=now+1;else heart('sau',1);setTimeout(()=>toast(LANG==='vi'?`Trả bà Sáu tiền gối đầu: −${money(v)}`:`Paid Mrs Sáu the credit: −${money(v)}`),3200)}S.pmDebt=(S.pmDebt||[]).filter(d=>d.amt>0&&d.due>now)}
weekHooks.push(pmWeek);
```
This also stops the repayment pushing cash below 0; the rest carries over a week. Then, in v30people.js:287:
- Old: `nextMonth=function(){const r=_n.apply(this,arguments);try{if(S.flags.tungLoyal)`
- New: `nextMonth=function(){const r=_n.apply(this,arguments);try{pmWeek()}catch(e){console.error(e)}try{if(S.flags.tungLoyal)`

---

## MEDIUM

### M1. Changing pace moves `wkIdx()` backwards: grace points never activate, an active tier lasts the rest of the quarter (confirmed)
**File:** v30ops.js:29, `const wkIdx=()=>(G.month-1)*WPM()+WK();`.

**Repro:** pace 4, month 4 week 4 (wkIdx 16). Post 2 points and put tier 3 on with tierW 20. Switch to pace 1: wkIdx becomes 5, then 6. The entry stays `grace`, so the points never count. Tier 3 (hidden from search) stays on until the quarter resets (test `C`).

The same jump breaks other week-based checks:
- evidence windows (`e.hand>=wkIdx()-2`)
- the appeal window
- `prLow` (old prices count as recent)
- flash sale target weeks
- pmDebt due dates

**Fix (a stored, monotonic day counter):**
- v30ops.js:29
  - Old: `const wkIdx=()=>(G.month-1)*WPM()+WK();`
  - New: `const wkIdx=()=>S.wkN!=null?S.wkN:(G.month-1)*WPM()+WK();`
- v30week.js:51
  - Old: `S.wk=WK()+1;startWeek(w[k])}`
  - New: `S.wkN=wkIdx()+1;S.wk=WK()+1;startWeek(w[k])}`
- v30week.js:67 (this also includes fix M4)
  - Old: `nextMonth=function(){S.wk=1;S.wA0=null;`
  - New: `nextMonth=function(){S.wkN=S.wkN!=null?S.wkN+1:(G.month-1)*WPM()+1;S.wk=1;S.wA0=null;S.noPickW=0;S.waivedW=0;`
- v30flash.js. Flash sales must store their target day, because the (m,w) formula no longer equals wkIdx after a pace change:
  - line 42: `FS().push({id:Date.now()%1e7,key:p.key,` → `FS().push({id:Date.now()%1e7,at:wkIdx()+o,key:p.key,`
  - line 44: `const target=(r.m-1)*WPM()+r.w;` → `const target=r.at??(r.m-1)*WPM()+r.w;`
  - line 51: `(r.m-1)*WPM()+r.w===now` → `(r.at??(r.m-1)*WPM()+r.w)===now`

While the pace stays the same, the new counter returns the same values as the old formula, so old saves are unaffected.

### M2. Lates are lost when the backlog stays steady (confirmed)
**File:** v21.js:26, `L.late1=(L.late1||0)+Math.max(0,B-(L.bPrev||0));`. This counts only the *growth* of the backlog. Shipping is first in, first out, so last week's backlog ships first and this week's new orders become late.

**Repro (test `B`):** 20 orders are left at every cut-off, 3 weeks in a row. `late1` stays at 20. The correct count is 60.

**Fix:**
- Old: `L.late1=(L.late1||0)+Math.max(0,B-(L.bPrev||0));`
- New: `L.late1=(L.late1||0)+Math.max(0,B-Math.max(0,(L.bPrev||0)-L.sw));`

`L.sw` is set just before this line. Pace 1 and week 1 are unchanged. This is a balance change: shops that are always over capacity get a worse on-time rate.

### M3. Flash sale orders push out organic live orders (confirmed)
**File:** v30flash.js:58 does `L.arr+=sold`. Then in v21.js:19, `add=Math.max(0,tgt-L.arr)` holds back organic arrivals until the projection catches up.

**Repro (test `F`):** a 60-unit flash sale in week 1. Organic orders in week 2 drop from 68 to 8. The feed goes quiet, and the weekly arr/late ratios and `L.late` are wrong.

**Fix (v21.js:19):**
- Old: `add=Math.max(0,tgt-L.arr)`
- New: `add=Math.max(0,tgt-(L.arr-(L.fs||0)))`

### M4. Waivers only work in storms, and the waiver/no-pickup flags carry into the next month (confirmed)
**File:** v30ops.js:38, `if(!(prev.storm&&prev.waived))ppAdd(k,n)`. Several actions set `S.waivedW` and say nothing counts as late, but they do nothing without a storm:
- T2 "Report it with timestamped photos" ("The platform logs it as a courier fault")
- flood "pre-order" ("nothing counts as late")
- flood "vacation"

Test `D`: waived, no storm, and still +2 `lateC`.

Separately, `S.noPickW` and `S.waivedW` are reset in `endWeek` but not at month end. Last week's flags are logged again for week 1 of the next month (test `A2_wk2.log1`: `noPick:true,waived:true`).

**Fix (v30ops.js:38):**
- Old: `if(!(prev.storm&&prev.waived))ppAdd(k,n)`
- New: `if(!prev.waived)ppAdd(k,n)`

The flag reset at month start is already in the M1 v30week.js:67 line. Apply M4 together with that reset, otherwise the waiver would also cover the next month's week 1.

### M5. People moments can push cash below 0 without warning (bankrupt at month end) and pay for stock you don't have (confirmed)
**File:** v30people.js:253, `pmCan`. It only counts `fx.cash` and `fx.buy`. These costs are not checked:
- `cashPerOrder` (T5, M8)
- `costUp` without a buy (S1 "keep buying week to week", S2)
- `payDebt` (F2, F4, F5)

Test `G`: cash ₫10k, choice enabled, cash afterwards −₫110k.

Also, `stock` is checked against `stockNow()` (all products) but taken from `P0()` only. With `sellAt` (F6) you are paid for 60 units when P0 has 10: +₫6.6M instead of ₫1.1M.

**Fix (v30people.js:253), replace the start of pmCan:**
- Old: `function pmCan(c){const f=c.fx||{};if(f.slot&&S.slots<f.slot)return false;const need=-(f.cash||0)+(f.buy?f.buy*(P0().cost||50000)*(1-(f.credit||0)):0);if(need>0&&G.cash-estBuy()<need)return false;if(f.stock&&f.stock<0&&stockNow()<-f.stock)return false;return true}`
- New: `function pmCan(c){const f=c.fx||{},n=WPM(),pc=P0().cost||50000;if(f.slot&&S.slots<f.slot)return false;const need=-(f.cash||0)+(f.buy?f.buy*pc*(1+(f.costUp||0))*(1-(f.credit||0)):0)-(f.cashPerOrder||0)*Math.max(10,lastSold()/n)+(!f.buy&&f.costUp>0?f.costUp*Math.max(60,lastSold())*pc/n*(f.costUp>=.1?Math.min(n,4):1):0)+(f.payDebt&&!f.early?Math.min(f.payDebt[1],owed(f.payDebt[0])):0);if(need>0&&G.cash-estBuy()<need)return false;if(f.stock&&f.stock<0&&P0().stock<-f.stock)return false;return true}`

**And v30people.js:263:**
- Old: `if(f.stock){const p=P0();p.stock=Math.max(0,p.stock+f.stock);if(f.sellAt&&f.stock<0)G.cash+=Math.round(-f.stock*p.cost*f.sellAt)}`
- New: `if(f.stock){const p=P0(),q=f.stock<0?Math.min(p.stock,-f.stock):0;p.stock=f.stock<0?p.stock-q:p.stock+f.stock;if(f.sellAt&&q)G.cash+=Math.round(q*p.cost*f.sellAt)}`

If every choice ends up disabled, `say()` already adds a Close button. The credit repayment is fixed in H2.

### M6. Hiring help for free games makes money and gives free time slots (confirmed on the current v32.js, 00:10 version)
**File:** v32.js, `finish` and `MGDONE`. Hiring always refunds a slot (`S.slots=Math.min(maxS,S.slots+(m.slot||1))`), but several callers never spent one:
- the arcade (`arcadeMenu`, game.js:233)
- the phone Games app flap/stack (life3.js:109)

On top of that, `MGDONE.flap` passes `round(.66*22)=15` coins. The arcade pays 15×₫25k = ₫375k, plus the Khải heart (`sc>=.6`) and `ach('flap')` (`c>=15`).

**Repro:** slots 4, `arcadeMenu()` → Play → Hire. Cash +₫295k (−₫80k hire), khai +1, slots 4 → 6 (+1 refund, +1 boost). The phone Games app gives the same refund once a week for each of flap and stack.

**Fix:**
- Only refund a slot that was really spent just before the game started. Add after the `let CURG=null;` line:
  `let LASTUSE=0;{const _u=use;use=function(n){const ok=_u.apply(this,arguments);if(ok)LASTUSE=performance.now();return ok}}`
- Game wrapper: `CURG={k,args:a.slice(0,di),done};` → `CURG={k,args:a.slice(0,di),done,spent:performance.now()-LASTUSE<1500};`
- In `finish`: `S.slots=Math.min((S.maxS||6),S.slots+(m.slot||1))` → `if(g.spent)S.slots=Math.min((S.maxS||6),S.slots+(m.slot||1))`
- Hired flap earns no coins:
  - `flap:(sc,done)=>done(sc,Math.round(sc*22))` → `flap:(sc,done,paid)=>done(sc,paid?0:Math.round(sc*22))`
  - `if(MGDONE[g.k])MGDONE[g.k](sc,d);` → `if(MGDONE[g.k])MGDONE[g.k](sc,d,paid);`
- No heart for a hired run: in `MGK`, `flap:{fn:'flapGame',hire:80000,hs:.66,` → `hs:.55,`

---

## LOW

### L1. F5 "Use early payout (2% fee)" never touches the payout and charges the fee on money it never pays (confirmed)
**File:** v30people.js:270. The fee is 2% of the full ₫10M, charged before `payDebt` clamps the payment to your cash. Test `G.early`: cash ₫3M, then fee ₫200k, then only ₫2.8M paid. `G.pending` is untouched. The option is strictly worse than option 1.

**Fix:**
- Old: `try{const v=Math.min(a,owed(k));if(f.early)G.cash-=Math.round(v*.02);payDebt(k,v)}catch(e){}`
- New: `try{const v=Math.min(a,owed(k));if(f.early&&G.cash<v&&G.pending>0){const x=Math.min(G.pending,Math.ceil((v-G.cash)/.98));G.pending-=x;G.cash+=Math.round(x*.98)}payDebt(k,v)}catch(e){}`

### L3. Repeated "Quick finish" lowers its own score each time (confirmed on the current v32.js, 00:10 version)
**File:** v32.js, in `finish`: `if(!paid)mgHist(g.k).push(...)` pushes the skip result (80% of the last 3, max .75) back into the history. Test `H`, eight skips in a row starting from [.8,.8,.8]: 64, 60, 54, 47, 43, 38, 34, 31.

**Fix:** delete `if(!paid)mgHist(g.k).push(Math.round(sc*100)/100);`

### L4. A people-moment "miss" before this week's pickup is overwritten at the pickup (confirmed)
**File:** v30people.js:267 adds to `L.lw`. Then v21.js:26 sets `L.lw=B` at the pickup. `late1` keeps the miss, but the weekly penalty check never sees it (T1 "Leave it for tomorrow", T2, T7). Test `J`: lw 3, then 0 after the pickup.

**Fix:**
- v30people.js:267: `L.late1=(L.late1||0)+add;L.lw=(L.lw||0)+add}}` → `L.late1=(L.late1||0)+add;if(L.picked)L.lw=(L.lw||0)+add;else L.lwX=(L.lwX||0)+add}}`
- v21.js:26: `L.lw=B;` → `L.lw=B+(L.lwX||0);L.lwX=0;`

### L5. `paceSet`: picking the current pace again doesn't cancel a pending change (confirmed)
**File:** v30week.js:71. Pace 4, choose 2, then choose 4 again: `wpmNext` stays 2 and the settings screen still highlights 2 (test `E`).

**Fix:** `else if(S)S.wpm=v}` → `else if(S){S.wpm=v;S.wpmNext=0}}`

### L6. With ads on (`?adtest=1` or `ADS.on`), the month-start wrappers run before the real `nextMonth` (confirmed)
**File:** v21ads.js:29. `adNext` defers the original `nextMonth`. Every later wrapper (v30week/ops/people/wx/flash) does its post-work first, and then the original's `S.d=dayReset()` wipes it. Test `K`: the tungLoyal +160 packBonus becomes 0 after the ad. Ads are off by default.

**Fix (show the ad before the whole chain):**
- Old: `{const _n=nextMonth;nextMonth=function(){const a=arguments,self=this;if(!ADON())return _n.apply(self,a);adNext('month-'+(G?G.month:0),()=>_n.apply(self,a))}}`
- New: `{const _a=afterClose;afterClose=function(){const a=arguments,self=this;if(!ADON())return _a.apply(self,a);adNext('month-'+(G?G.month:0),()=>_a.apply(self,a))}}`

### L7. At pace 1, multi-week people effects last that many months (confirmed by calculation)
**File:** v30people.js:257, `until:m+(wk>n?Math.ceil(wk/n)-1:0)`. At n=1, S8 "Sáu Market Direct" −12% (`wks:4`) lasts 4 months. At pace 4 it lasts 1 month.

**Fix:** `until:m+(wk>n?Math.ceil(wk/n)-1:0)` → `until:m+(wk>4?Math.ceil(wk/4)-1:0)`

### L8. One failing week hook skips all the hooks after it (possible)
**File:** v30week.js:53. All the hooks run inside one `try`. If the v30people hook throws, the weather start and flash review are skipped for that week.

**Fix:** `try{if(typeof weekHooks!=='undefined')for(const f of weekHooks)f()}catch(e){console.error(e)}` → `for(const f of weekHooks){try{f()}catch(e){console.error(e)}}`

### L9. A people-moment "after" message can replace a dialog that opened in the 250 ms gap (possible)
**File:** v30people.js:279. If the flood question opens in that gap, the "after" text replaces it. `S.floodAsk` is already set, so the flood isn't asked again that week and its penalty is skipped. `say()` has already closed its sheet when the choice handler runs, so showing the message directly is safe.

**Fix:** `if(msg)setTimeout(()=>say(null,[msg]),250);save()` → `save();if(msg)say(null,[msg])`

### L10. Flash sale states that never resolve (possible)
**File:** v30flash.js:51.
- After a reload, a sale saved as `live` never finishes (no cash, no result).
- An `ok` sale whose day ends before 2 slots are used stays "Accepted" for good.

**Fix (the reload case):** `(r.st==='ok'||r.st==='moved')` → `(r.st==='ok'||r.st==='moved'||r.st==='live')`

### L11. Appeal luck repeats every quarter (possible)
**File:** v30ops.js:49–50. `P.id` restarts at 0 each quarter, so `hsh('ap'+e.id,…)` and `hsh('ap2'+e.id,…)` give the same result for entry #1 every quarter. The 12% random rejection also shows the "story" reason even for a short factual appeal.

**Fix:** use `hsh('ap'+P.q+'.'+e.id,e.ap)` and `hsh('ap2'+P.q+'.'+e.id,e.ap)`.

### L12. Pre-v3 saves switch to weekly days in the middle of a month (possible)
**File:** v30week.js:6. If `S.wpm` is missing, `WPM()` uses the localStorage default (4) at once. A save loaded during a day continues as week 1 of 4 with the old `dayUsed`, and there are no live orders until `moU` catches up with `L.u`.

**Fix:**
- Old: `if(![1,2,4].includes(S.wpm))S.wpm=paceDefault();`
- New: `if(![1,2,4].includes(S.wpm)){const old=G&&G.hist&&G.hist.length&&S.wk==null;S.wpm=old?1:paceDefault();if(old&&S.wpm!==paceDefault())S.wpmNext=paceDefault()}`

---

## Checked and OK (no change needed)
- **closeMonthR order (outer to inner):** v30wx (last-week weather, once per month via `S.wxEndM`) → v30ops (last-week log) → v30week (weeks 1..n−1 go to `endWeek`) → v21 (`loFinish`, report) → game. The 2–3 `loTick(true)` calls in the last week are harmless: `add`=0 after the first, and exceptions are expired once. Return values pass through.
- **nextMonth (original runs first):**
  - v30week sets `S.wk`/`wpmNext` before.
  - After the original: ppWeek once, perks, `wxWeekStart` once, prLog/fsReview once.
  - `weekHooks` never run in `nextMonth`, so nothing runs twice. The only gap was the v30people hook (H2).
- **Penalty points:**
  - grace → active after one day
  - tier thresholds 3/6/9/12/15, durations [1,2,4,4,4] weeks (scaled at pace 1 and 2)
  - expiry, quarterly reset
  - won and locked entries can't be appealed again; a lost one can, once
- **Weekly pickup:** `L.picked`, `L.sw` and `L.lw` reset in `startWeek`; the end-of-week pickup uses arrivals at the cut-off. Weather misses are added after the pickup, so they aren't counted twice.
- **Other wrappers:** sellerApp (v30ops/v30flash), showMorning (v30ops/v30phone), mgShell and the v32 game wrappers all pass arguments and return values through.
- **Weekly boosts:** reset once per week (`boostOf` wrapper plus `startWeek`).

## Notes for other roles
- v33mech (post office) should set `L.sw` when it ships, so the M2 formula stays right, and should use `L.lwX` if it adds misses before the pickup (L4).
- If the post office or the express delivery shows a result dialog from a timer, wait for `!UI && S.stage==='day'` first, the same way as H1.
