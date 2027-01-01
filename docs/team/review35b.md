# v3.5b code review (Code reviewer)

**What I reviewed:** the integrated `v1/index.html` (20:52). It is byte-identical to a fresh `build.py` run. I diffed it against `bak35/*.prestock`, `bak35b_ads/` and the reports `stock35.md` and `ads35.md`.

**Probes.** All are in `tests/` and run with `python3 <file> [url]`:

| probe | what it checks |
|---|---|
| `t35b_review_common.py` | shared harness (from `t35_stock.py`, pointed at v1) |
| `t35b_review_a.py` | ads: chips vs the old hard cap on the bot states `/tmp/pp/state{4,7,11}.json`; ≤20% steps; estimate |
| `t35b_review_b.py` | stock: top-up then pause mid-month; restock timing; spawnEx |
| `t35b_review_c.py` | spawnEx after orders; homeStock with Platform Warehouse stock |
| `t35b_review_d.py` | ads estimate vs loProj vs settlement, pace 4 VI and pace 1 EN |
| `t35b_review_e.py` | dodging the learning reset (steps, last-day top-up) |
| `t35b_review_f.py`, `f2.py` | stalls: tap-to-go walking and riding, nearby items, lanes; push speed, step cadence |
| `t35b_review_g.py` | Auto / Search / Discovery economics on the bot states |
| `t35b_review_h.py` | flash sale vs live stock |
| `t35b_review_i.py` | cost of the homeStock cap per frame |

**Fix build:** `/tmp/r35b_fix.html` is index.html with fixes A1 and A2 applied. It is a test copy only; v1 is untouched. I ran probes a, e and g and `t35_ads.py` on it.

**Checked and OK:**
- **End stock = live number.** Top-up to 10b in week 1, then pause in week 3: live 324 + 2 returns = 326 = `play()` end stock.
- **Feed = `play()` totals.** Feed orders 76 = P.sold 76 = settlement 76 (probe b).
- **Estimate vs settlement.** The morning ad-order estimate matches the settlement: 18 = 18 at pace 4, 21 = 21 at pace 1. Total sold differs only by the ops multiplier, and the card shows differences (probe d).
- **Pro-rating.** `B = acc + new×(1−f)` and lrn are correct for a single change. No double count: next month's `lastBudget` = the final rate.
- **Old saves.** The v3.4 save in pace 4 and pace 1, VI and EN, reaches the month report with no problems and no errors (`t35_review_d.py`).
- **Test suites on the integrated index.html:** `t35_stock.py` 44/44, `t35_ads.py` 64/64.
- **Stalls.**
  - Tap-to-go reaches both stalls, walking and riding.
  - Walkers route with `townRoute`, which honours the new solid tiles.
  - The cat's home (20,15) and the bike home (5,8) are clear.
  - Traffic lanes (y 171/188) sit above the stall row (y 192).
- **Text.** No real platform names in any new player-visible text (comments only).
- **PM fixes present:** the flood branch, `moy()` in the invitation and `#toast{pointer-events:none}`.

---
## A. Real bugs (ranked)

### A1. HIGH · Diminishing returns make the normal chips worse than before
`engine1.js`: `adOrders=adSoft(raw,adCap)`. The curve already bends at the normal chip budgets in a mid-game shop. `ads35.md` only measured early states. Probe A, Auto at the safe target, same state, old = `min(x,cap)`:

| state | Small (b) | Medium (2b) | Big (4b) |
|---|---|---|---|
| m4 | 11→11 | 19→18 | 29→26 (−10%) |
| m7 | 8→8 | 15→14 | 26→23 (−12%) |
| **m11** | 17→16 (−6%) | 34→30 (−12%, −₫126k) | **68→47 (−31%, sold 290→270, profit −₫1.5M)** |

**Fix.** Keep the old linear orders up to the Big chip, and apply the curve only to spend above it.

In `engine1.js`, after the `const adMan=…` line, add:
```js
// the Off..Big chips keep the old orders; only spend above the Big chip (4× adsLv()[1], game.js:17) gets diminishing returns
const adKnee=(s,d,c)=>{const B=d.budget*c.adMult,K=4*Math.max(5e5,Math.round(s.opex*.25/5e5)*5e5);return B>K?K/B:1};
```
In the product loop, replace `adOrders=sp>0?adSoft(sp*roas/u.eff,adCap):0` with:
```js
adRaw=sp*roas/u.eff,adQ=adKnee(s,d,c),adLin=Math.min(adRaw*adQ,adCap),adOrders=sp>0?adLin+adSoft(adRaw*(1-adQ),Math.max(0,adCap-adLin)):0
```
**Result on `/tmp/r35b_fix.html`:**
- Small, Medium and Big are exactly as before in m4, m7 and m11.
- At 10b, ad orders fall 10%, 14% and 37%.
- In m11, 10b's profit (₫12.1M) is below Big's (₫14.5M), so huge spend still doesn't pay.

**Follow-up.** `t35_ads.py` "fewer per ₫1M" now fails by design ([10.1, 10.1, 10.1, 8.9]). Change that check to "flat up to Big, falling past it", then rerun the `bigads` bots.

### A2. MEDIUM-HIGH · The learning reset can be dodged two ways
Probe E ran on state 7 with last month at b.

**(a) Compounding steps.** 14 top-ups of +19% on day 1 take b to 10b with `lrn=0`, because each step is compared with the *current* rate.
- ROAS 2.17 vs 2.06 for one big change.
- Next month the plan at 10b has no reset either (`lastBudget` = 10b): ROAS 2.18 and 39 ad orders, vs 1.98 and 33 on the normal path.

**(b) Last-day top-up.** A top-up to 10b at f=0.96 costs lrn 0.30 (−4.5% ROAS) on about 0.4b of spend. It then skips next month's full reset: 39 vs 33 ad orders.

**Fix.**

In `v35ads.js` `ad35MidOf`, replace:
`const rate=m.to,big=rate>0?Math.abs(to-rate)>rate*.2:to>0;` … `if(big&&to>0)m.lOn=1;if(to<=0)m.lOn=0;`

with:
```js
const rate=m.to,ref=m.base!=null?m.base:m.from,big=ref>0?Math.abs(to-ref)>ref*.2:to>0;
… if(big&&to>0){m.lOn=1;m.base=to;m.lf=f}if(to<=0){m.lOn=0;m.base=0}
```
In `engine1.js`, learning that started in the second half isn't finished, so next month still compares with the old rate:
```js
s.lastBudget=(d.adMid&&d.adMid.lOn&&(d.adMid.lf||0)>.5?adStartB(d):adRateOf(d))*c.adMult;
```
**Result on the fix build:**
- (a) gives lrn 0.993, the same as one big change.
- (b) gives `reset:true` next month.

### A3. MEDIUM · A flash sale oversells the live stock, and feed orders vanish at the close
`v30flash.js` `fsRun`: `sold=min(r.q, p.stock, traffic)` checks `p.stock`, not the live number. The PM's `homeStock` cap covers offers, bulk and express, but not flash sales.

Probe H (stock 70, live 10 when the sale runs):
- The flash sale sells **40**.
- `p.stock` becomes 30 while the feed already has 60 orders.
- At the close, the feed shows 60 orders, the settlement sells **30** and records 35 lost. 30 orders that were shown to the player silently disappear, and lateness is computed on the inflated `L.arr`.

Sales now come early in the month for products that sell out, so a flash sale scheduled a week ahead hits this more often than before.

**Fix** (`v30flash.js` line 54):
```js
sold=Math.max(0,Math.min(r.q,(typeof stkLive35==='function'&&LIVEON())?stkLive35(G.prods.indexOf(p)):p.stock,traffic))
```

### A4. LOW · The spawnEx wrapper re-projects on altered stock, twice per tick
`v35stock.js` `spawnEx` wrapper: it lowers `p.stock` product by product while calling `stkLive35` for the next one. Every later call re-keys `loProj`.
- Probe C, 3 products: 2 extra `play()` calls per tick, on stocks `290/300/300` and `290/282/300`.
- One more recompute follows after the restore.
- Later products' live numbers come from a projection where earlier products were cut.

**Fix:**
```js
{const _sp=spawnEx;spawnEx=function(){const keep=[];let P0=PROJ,K0=PROJK;try{if(LIVEON()){const lv=G.prods.map((p,i)=>stkLive35(i));P0=PROJ;K0=PROJK;G.prods.forEach((p,i)=>{keep.push([p,p.stock]);p.stock=Math.min(p.stock,lv[i])})}}catch(e){}
  try{return _sp.apply(this,arguments)}finally{for(const[p,s]of keep)p.stock=s;if(keep.length){PROJ=P0;PROJK=K0}}}}
```

### A5. LOW · The homeStock cap ignores Platform Warehouse stock
`v35stock.js` last line: `min(p.stock−fbaN, live)`. The live number includes warehouse units.
- Probe C (300 units, 60 in the warehouse, 11 orders): capped = raw = 240. The cap does not bite.
- Late in a month it cuts too far instead. With 200 orders it caps home at the live total of 100, while about 160 are really at home.
- `fbaSend` still uses the uncapped `p.stock−fbaN`, so its button state and the amount it sends disagree.

**Fix.** In the wrapper, return:
```js
const w=S.glb?fbaN(p.key):0,fo=Math.round((o.sold||0)*((S.glb&&S.glb.fsh)||0));return Math.max(0,Math.min(a,o.now-Math.max(0,w-fo)))
```
In `v34global.js` `fbaSend`, use `const home=homeStock(p);`.

### A6. LOW · The homeStock cap runs every frame
`pmExOK()` runs every frame in town (v33mech update hook). `pmHome` → `homeStock` now goes through `stkInfo35` → `loProj` → `stkEst35`, which does `JSON.stringify(D)`, `capSplit` and `perfOf`.

Probe I: 0.224 ms vs 0.007 ms per frame on desktop (32×). It will be several ms on a phone, and more with several products.

**Fix.** Memoize in the wrapper:
```js
let HS35={k:'',t:0,v:0};… const L=S.lo,k=i+'|'+p.stock+'|'+(L?L.arr+'|'+L.u:'')+'|'+PROJK;if(HS35.k===k&&performance.now()-HS35.t<500)return HS35.v;… HS35={k,t:performance.now(),v:res}
```

### A7. LOW · Text bugs
`v35ads.js` `doneL` says the learning lasts "a few days" ("mấy ngày tới"). The engine and `hubLearn` apply it to the rest of the month. Replace:
- VI `doneL`: `'✓ Đã đổi ngân sách. Quảng cáo đang học lại nên ROAS thấp hơn cho tới cuối tháng.'`
- EN `doneL`: `'✓ Budget updated. The ads are learning again, so ROAS is lower for the rest of the month.'`

`v34global.js` EN `xbHelp`, from last round's fix, reads "through the platform's cross-border program (like the big marketplaces' cross-border programs)". Replace with:
- `through the platform's cross-border program, like the ones on the big marketplaces`

### A8. LOW · Pushing plays footsteps at the riding cadence
`world.js` keeps `PL.st=.13` while riding. Pushing gives 6 steps/s, or 15/s with run on, vs 4/s walking (probe F2).

**Fix** (`v35stock.js` sfx wrapper):
```js
{const _sf=sfx;let t35=0;sfx=function(k){if(k==='putt'&&xl35Push()){const n=performance.now();if(n-t35<280)return;t35=n;k='step'}return _sf.apply(this,[k].concat([].slice.call(arguments,1)))}}
```

---
## B. Exploit (design call needed)

### B1. MEDIUM · Restock on the last slot and every missed buyer comes back
Probe B2, stock 30, out of stock in week 1:

| restock | sold | lost | notes |
|---|---|---|---|
| week 1 | 42 | 0 | |
| week 4, slot 5 | 39 | **0** | 3 weeks empty, 8 missed buyers, then "🔔 8 khách quay lại mua" |
| never | 30 | 5 | |

So three weeks out of stock costs almost nothing if you restock before the close, and the new out-of-stock notices have no teeth. The cause is that `play()` has no memory of when demand happened, and `stkFlow35` hands lost buyers back.

**Fix: make missed buyers final.**
1. In `stkFlow35`, drop the `else if(tl<l0&&a>0){…back…}` branch.
2. After the loop in `stkFlow35`, add:
   ```js
   for(const r of P.rows){const i=G.prods.findIndex(p=>p.key===r.key),dp=D.prods[i];if(dp&&(L.lk[r.key]||0)>(dp.gone||0)){dp.gone=L.lk[r.key];PROJ=null}}
   ```
3. In `engine1.js`, change the sold line to:
   ```js
   const demand=…,gone=Math.min((d.prods[i]||{}).gone||0,demand),sold=Math.min(demand-gone,p.stock),lost=demand-sold
   ```
4. Check that `freshD` doesn't carry `gone` into the next month.

The "back in stock" tick then shows only new buyers. If the team prefers to keep the buyers coming back, that is a design choice, but then the out-of-stock warnings mislead.

---
## C. Opinions (not bugs)
- **Search is dominated by Auto.** At the safe target, Auto beats Search at every chip in all three bot states (probe G, m11 Small: Auto 19 ad orders for ₫858k vs Search 16 for ₫1M; extra profit +560k vs +178k). It only wins in trending months. The help text promises Search buyers are "ready to buy". Suggest Search base ×1.25, or letting its reach cap (0.8) be the only downside.
- **Fuel still barely matters.**
  - Pushing is 52 px/s, but getting off and running is 147–192 px/s, so an empty tank means "get off and run".
  - That is realistic, and it still answers "no gas but I can still move around" by making the bike useless rather than slower.
  - If the fuel should bite, make running on foot tire you, or require the bike for express or parcel runs.
- **The stock sheet doesn't return to the Hub.** Opened from Seller Hub › Details, it closes to the map, not back to the Hub.
- **"Ad orders so far" is overstated.** The Hub shows `projected ad orders × f`, which is too high right after a top-up.
- **Bots need a rerun.** Run the bots again after A1 (chips now equal the pre-v3.5b engine) and after A3 and B1, which change the numbers for stock-out months.
