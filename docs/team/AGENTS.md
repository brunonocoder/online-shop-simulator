# Online Shop Simulator — team brief for v3.3 "Phố Mới" (a bigger map where the motorbike shines)

You are one member of a small team. The PM (main session) integrates everyone's work. **Only edit the files you own.** When you're done, write a short report to `/home/claude/team/<role>.md`: what you did, how you tested it, and known issues or anything you need from another role.

## The project
- A pixel-art life-sim + online-shop tycoon, VI/EN, set in a fictional Saigon neighbourhood. The marketplace and brands are fictional; never use real brand names.
- Source lives in `/home/claude/v1/`. `build.py` concatenates ~37 JS files (the order is in build.py) into one `<script>` inside `src.html` and writes `index.html`.
  - **Never build to index.html yourself** (others are testing). Build to your own file instead: `cd /home/claude/v1 && python3 build.py /tmp/<role>.html`.
  - Syntax check: `node -e "const h=require('fs').readFileSync('/tmp/<role>.html','utf8');const re=/<script>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(h))){new Function(m[1])}console.log('ok')"`.
- Everything is one global script. Function declarations hoist. The codebase extends behaviour by wrapping: `{const _f=fname;fname=function(){...;return _f.apply(this,arguments)}}`. Read the existing code before changing behaviour.
- Tests are Python + Playwright (`python3 file.py`, chromium is installed). See `/home/claude/tests/t31.py` for how to start a game and clear the intro. Use `localStorage.setItem('oss1-pace','4');localStorage.setItem('oss1-fastsleep','1')` in an init script.
  - Put your own tests in `/home/claude/tests/t33_<role>.py`, pointing at your `/tmp/<role>.html`.
  - Save screenshots to `/home/claude/team/shots/`.

## Key globals and helpers (read the code for details)
- `S` (story state), `G` (engine), `D` (month decisions). `LANG` is 'vi' or 'en'. `T`/`TX[lang]` hold texts.
- **Time:** `use(n)` spends time slots (returns false if there aren't enough); `dayUsed()` is 0..6. `WPM()` is weeks per month (4 by default), `WK()` the current week, `wkIdx()` a day counter.
- **Messages and UI:** `say(who|null, [lines], [{t,fn,dis}])` opens a dialog with choices. `toast(msg)` and `tick(msg,'p'|'w')` show notices. `sheet(html,'dlg')` and `closeSheet()` open and close panels. `UI` is true while a panel is open.
- **Small helpers:** `money(v)`, `hsh(seed,k)` (a 0..1 hash), `sfx(name)` ('click','tick','coin','chime','good','great','win','lose','engine','thud').
- **Map:** `MAPS.town` (currently 46×34 tiles, `TS=16` px per tile). `mkMap`, `fillT(m,x1,y1,x2,y2,code)`, `solidR(m,x1,y1,x2,y2)` are in art.js. Ground codes: 'g' grass, 'c' paved road or plaza, 'd' dirt path, 's' sand, 'w' water, 'f' flowers.
  - `m.paint` is a list of `fn(ctx)` that draw onto the baked ground canvas in world pixels; `m.front` draws in front of characters.
  - `buildTown(tier)` builds the town and is wrapped by several files. `bake(m)` renders it.
  - **Do not call bake or rebuild yourself:** `v33z.js` (PM) rebuilds the town once, after all v3.3 files have loaded.
- **Drawing:** `R(ctx,color,x,y,w,h)` fills a rect in world px. `building(ctx,{x,y,w,...})` draws a Saigon tube-house facade (v22art.js; signs added in v31.js, `SG2` map keyed 'x,y'). Palette is `SG` in v22art.js. Sign lettering: `sign7`, `sign7W`, `sIcon` in v31.js.
- **Items you can interact with:** `ITEMS.push({id,map:'town',tiles:[[tx,ty]],r:24,cx,cy,get lab(){...},fn(){...}})`. The player walks near and presses E or taps.
- **Player and bike:** `PL` is the player (`PL.x`, `PL.y` in world px; `PL.ride` is true on the motorbike; `PL.rv` is speed). Bike code is in life3.js (`mount`, `dismount`, `bikeP`, VEH traffic on road lanes). `CUR` is the current map name.
- **Live orders:** `LOs()` is this month's live orders: `arr`, `ship`, `lw` (missed at this week's pickup), `late1`, `picked`, `ex`.
  - Evidence for appeals: `evGet('hand')`.
  - Boost slots: `boost(src)`, which gives +1 slot under a shared daily cap; add a label in `LX.vi.src[src]` / `LX.en.src[src]`.

## Layout contract for Phố Mới (all roles build to this; tile coordinates)
The town grows from **46 to 80 tiles wide** (height stays 34). The new district covers x = 46..79.

| Area | Tiles | Notes |
|---|---|---|
| Top tree line | rows 0..1, solid | continues to x 79 |
| Main road | rows 10..11, 'c', x 0..79 | the existing road continues east; traffic lanes must use the full width |
| Sidewalk / front paths | rows 8..9 | 'd' or 'c' in front of each door |
| **Bưu cục (post office)** | x 47..53, rows 2..7 solid | door/interaction at (50,8). Sign "BƯU CỤC" |
| **Ngân hàng (bank + ATM)** | x 55..60, rows 2..7 solid | interaction (57,8). Sign "NGÂN HÀNG" |
| **Điện thoại (phone shop)** | x 64..69, rows 2..7 solid | interaction (66,8). Sign "ĐIỆN THOẠI" |
| **Tiện lợi 24h (mart)** | x 71..78, rows 2..7 solid | interaction (74,8). Sign "TIỆN LỢI 24H" |
| **Cây xăng (petrol station)** | x 47..55, rows 12..17 | forecourt 'c'; pumps solid at (49,15) and (53,15); kiosk solid x 54..55 rows 13..14; interaction at (51,16) |
| **Đại lộ (avenue, north–south)** | x 62..63, rows 12..24, 'c' | |
| **Chung cư Phố Mới (apartments)** | x 65..78, rows 13..18 solid | entrance interaction at (71,19). Path 'd' rows 19..20 x 65..78 |
| **South road** | rows 21..22, 'c', x 42..79 | joins the existing dirt path at x 38–41 |
| Pocket park | x 46..61, rows 19..20 and 23..24 | grass, trees, benches |
| Coast | rows 25..28 sand, 29..33 water | continues to x 79 |
| Signpost "PHỐ MỚI →" | (45,9) | |

## Roles and files
| Role | File you own | Job |
|---|---|---|
| Map engineer | `v33map.js` | Widen the town in a `buildTown` wrapper: tiles, solids, lamps, coast, top trees. Make sure everything sized to 46 (traffic lanes, camera, pets/dogs, walkers, minimap or any hard-coded width) works at 80. Add 3–5 ambient pedestrians in the new district. Call art hooks from `m.paint`/`m.front`: `if(typeof drawPhoMoi==='function')drawPhoMoi(x,m)` and `if(typeof drawPhoMoiFront==='function')drawPhoMoiFront(x,m)`. |
| Mechanics engineer | `v33mech.js` | Gameplay at the contract spots (details below). |
| Environment artist | `v33art.js` | `function drawPhoMoi(x,m)` and `function drawPhoMoiFront(x,m)`. Use **function declarations only, no top-level const/let** (bake may run before your file finishes loading). Style: Saigon signboard pixel art matching v22art.js / v31.js. |
| Content writer | `v33text.js` | `function phoMoiChat(id)` returning `[lines]` in the current language. A bigger newspaper: wrap `paperData` (v30phone.js) to mix in more headlines, ads, Q&A and neighbourhood items. |
| Code reviewer | read-only | Review v30*.js, v31.js, v32.js and loTick in v21.js. Report real bugs with exact fixes in `/home/claude/team/review.md`. |
| QA tester | tests only | Runs after the builders. Full regression, bots, screenshots, report. |

### Mechanics details (mechanics engineer)
1. **Post office (50,8):** "Tự mang hàng ra bưu cục". Costs 1 slot.
   - Ships everything packed but not yet shipped (`packedAt(L,L.u)` minus `L.ship`).
   - If the pickup hasn't happened this week, it counts as this week's pickup (set `L.picked`, `L.sw`, `L.lw` sensibly, with no late penalty for what you ship).
   - Clears `S.noPickW`, and gives `evGet('hand')`.
   - Option to pay ₫15k/order for express.
2. **Bank ATM (57,8):** quick access to the wallet's early payout (look at `D.early` in v21*.js) and a balance readout.
3. **Phone shop (66,8):** a one-time upgrade, "ống kính điện thoại" (₫1.5M), that makes photo shoots better. Wrap `photoGame`'s done callback to add about +0.08 to `p.photo`, max 2.
4. **Mart (74,8):** an iced coffee for ₫25k gives `boost('mart')`. A snack for Minh costs ₫40k and gives `heart('minh',1)` once a week.
5. **Petrol station (51,16):** bike fuel `S.fuel` 0..100.
   - It drains with distance ridden (about 1 per 3 tiles).
   - Below 15 you get a warning; at 0 the bike's top speed halves until you refuel. Refuelling costs ₫20k per 25%.
   - Find where the riding speed is computed in life3.js and wrap it.
6. **Express deliveries by bike ("giao gấp"):** at most once per game day, when the player is in town, has stock and is not busy:
   - A buyer in Chung cư Phố Mới asks for a delivery within ~75 real seconds.
   - Show a HUD timer and an arrow pointing to (71,19). Arriving (on the bike or on foot) completes it: stock −1, cash + price + a tip, rating +1.
   - Failing costs nothing but gives a sad message.
   - Must not trigger during dialogs, mini-games, the island or the first month.
7. All texts VI and EN. Use `phoMoiChat(id)` lines when it exists, with your own fallback.
8. Must not break pace 1 (one day = one month) or old saves (missing fields).

## Rules
- Fictional names only. Vietnamese must sound natural (Southern).
- No new external assets or network. Everything is drawn in code.
- Don't change balance outside your feature. Keep money effects small and visible to the player.
- Keep it working on a 390 px-wide phone.

---
# v3.4 round: "a huge update" (brief from the PM, 1 Jan 2027)
The user's requests for this round:
1. Storefronts and signs must follow the language. In English, "GIỮ XE" becomes "PARKING", and so on.
2. Recheck every design and fix every visual glitch.
3. Add a butterfly-stroke swimming animation.
4. Boats need much more detail and a realistic size. Today a swimming character is bigger than the boat.
5. Recheck the animals. Colours glitch, or it looks like 3 cats in one spot.
6. Much more detailed interiors.
7. More mechanics inspired by Shopee, TikTok Shop, Amazon and eBay. Use fictional names; the game is an **online shop simulator**, so mechanics must centre on selling.

**Build changes.** New files are already in build.py (they run after v33z.js), in this order: v34anim.js, v34int.js, v34art.js, v34market.js, v34global.js, v34z.js. v34z.js (PM) now does the one-time town rebuild, and v33z.js no longer does. If your change affects the town or interior maps through their build functions, those maps must be rebuilt after your file loads.
- Interiors are built by buildRoom, buildMarket, buildCafe, buildStore (art.js) and buildStudio (v20.js). Rebuild them at the end of your own file with `try{MAPS.room=buildRoom();bake(MAPS.room)}catch(e){}` (and so on), because interiors are not rebuilt by v34z.
- Check how roomSync and applyMe change the room first.

**Rules for this round:**
- You own only your file(s). Build to `/tmp/<role>.html`.
- Tests go in `/home/claude/tests/t34_<role>.py`, screenshots in `/home/claude/team/shots/` as `<role>_*.png`, and your report in `/home/claude/team/<role>34.md`.
- Keep the look consistent with v22art.js, v31.js and v33art.js: Saigon signboard pixel art, palette `SG`, light sign boards with ink frames.
- Fictional brands only. Vietnamese must sound natural (Southern) and English natural.
- Mechanics must not break the economy. Keep each effect small and visible to the player, and explain it in-game (a short help line).
  - The full-year bot must stay in range: normal weekly ~2,400–2,950 orders with debts on time.
  - Run `cp /home/claude/v1/index.html idx_b9.html` only if you build index.html yourself, which you should NOT do. Instead, copy your `/tmp/<role>.html` to `/home/claude/tests/idx_<role>.html` and run a bot against it by copying bot.py and changing its file name.

---
# v3.5 round: "Gemini review fixes" (brief from the PM, 1 Jan 2027)
Gemini reviewed v3.4. Its two reports are at `/home/claude/team/gemini35/review.txt` (realism, balance, code bugs, visuals) and `/home/claude/team/gemini35/playthrough.txt` (a first-time player watching a recording of Week 1 → Week 2).
**Gemini is not always right. For each point in your area: reproduce it first (read the code, or run a Playwright probe).**
- Fix it only if it's real.
- In your report, list every point as FIXED, NOT REAL (with why), or DEFERRED (with why).

**Build:** two new files, already in build.py after v34global.js: `v35flow.js` and `v35mini.js`, then v34z.js.
**Tests and reports:**
- Tests: `/home/claude/tests/t35_<role>.py`
- Screenshots: `/home/claude/team/shots/<role>35_*.png`
- Report: `/home/claude/team/<role>35.md`
- Build only to `/tmp/<role>.html`.

**Economy:** changes here move the economy. Run a full-year bot on your own build:
1. Copy `/home/claude/tests/bot.py` to `bot_<role>.py`.
2. Point it at `/home/claude/tests/idx_<role>.html`.
3. Run `python3 bot_<role>.py vi phone smartopsw4`.

Targets: normal weekly ~2,400–2,950 orders, debts on time; classic `en desk smartops` ~2,500–3,050. If you can't stay in range, say so in your report with numbers.

## Verified real-world facts (PM checked on the web; use these, not Gemini's numbers)
- **Shopee VN:**
  - It stopped Freeship Xtra for regular sellers on 1 Apr 2025; free shipping moved into the mandatory fixed fee and platform-wide freeship vouchers. Freeship Xtra Plus for Mall ended Sep 2025.
  - Voucher Xtra replaced Hoàn Xu Xtra in 2023. **Voucher Xtra now costs 4% of item value, capped at ₫50,000 per item** (Gemini's 5.5% is wrong). The game has `K.VX=.055` in engine1.js; change it to 0.04.
  - Co-funded vouchers split the cost 70% Shopee / 30% seller (from 29 Dec 2026).
  - Infrastructure fee ₫3,000/order.
- **Shopee SIP (cross-border):** invitation-based, no monthly subscription fee. The seller lists in VND, ships to a domestic hub and is paid in VND. The platform adds a service/logistics markup to the overseas price. Treat ~10–15% as an assumption.
- **Vietnam-style marketplaces have separate listing pages per shop.** A shared "Buy Box" is Amazon-style. In the game it should only apply to generic catalog goods that several shops also sell, never to the player's exclusive items (island co-op `ISLP_KEYS`) or own-brand items.

## Roles and files
| Role | Files you own | Job |
|---|---|---|
| Promos engineer | `v34market.js`; the `K.VX` constant in engine1.js; the Voucher Xtra checkbox in game.js `showMorning` | Section A (Freeship/Xu/Voucher Xtra realism), B (market balance), C (Promos text in MKX matching MKP numbers; the "stops at month end" state for vf/vm/aff), D (market bugs: mkSetRate Off, affiliate on delivered orders only, follower voucher only for new followers, video triple count, the mkPreview cache key). Plus playthrough part 2 items 2 and 3 (Promos wording). |
| Global engineer | `v34global.js`, `v33mech.js`. For stock checks in v21.js bulk exceptions, add a wrapper in v34global.js instead of editing v21.js. | Sections A/B/C/D for Global: Buy Box scope and price slope, SIP-style cross-border (no fixed fee, per-order fee, VND payout, a visible net-profit row), warehouse pick-and-pack, the home-pack refund, batch sizes by tier, aged stock from 3 months, fbaPull cash check, warehouse stock not sellable by offers/bulk/rush (`homeStock`), post office counts, cross-border return payout claw-back, offUnit vx, claims only on prepaid orders, Buy Box header vs "See why" sync, Top Seller naming. Playthrough part 2 items 1 and 4. |
| Art & animation | `v34anim.js`, `v34int.js`, `v34art.js` | Section E: boat crew scale vs cabins and the ferry roof, the 3rd arm, the squash on turn (PM added chibi crews at the end of v34anim.js; rework it), studio flash with reduced motion, Bà Sáu radius, BÁNH MÌ in EN. Playthrough: market board (show cosmetics wholesale items, not rice/sugar; don't sit behind Bà Sáu), the SHOP ONLINE sign before the shop is named, the helmsman on the junk, swimmer vs basket boat. |
| Flow engineer | `v35flow.js` (new; wrap older functions instead of editing old files; inject CSS from JS as v32.js does) | Playthrough items: sgSync on language click; sticky step bar; Week 1 plan before the shop exists; toast placement over sheets and clearing ambient toasts indoors; Mom's letter stamp and gift toast; "close the month" wording when WPM()>1 and the S.q stuck after startWeek; pack checklist pre-checked; Bà Sáu 2♥ on Day 1 for free; orders before the product is listed; in-transit defects shown too early and the arrival hint; missed pickup math, rain in dry May, the "all on time" toast; Week summary cash line split into stock bought vs the rest; night swim clock rewind. |
| Mini-game engineer | `v35mini.js` (new; wrap mini.js / v32.js functions) | Playthrough: SEO result tip, live stream (empty box before Start, duplicate comments, a highlight on the targeted comment, portrait blink), photo (home lighting cap shown on the result, focus bar placement). |
| Code reviewer (after the builders) | read-only | Review every v3.5 change; write `/home/claude/team/review35.md` |
| QA (after the reviewer) | tests only | Full regression + bots + exploratory; `/home/claude/team/qa35.md` |

---
# v3.5b: requests from the user after playing (PM, 1 Jan 2027 evening)
Two new files are in build.py after v35mini.js: `v35stock.js`, then `v35ads.js`.
The QA pass on v3.5 is done (`/home/claude/team/qa35.md`). The PM fixed the flood penalty, the invitation month label and the toast `pointer-events`.

The user's words:
- "How can I check stock individually by product? Sometimes during the month I'm told it's out of stock, but at the wholesaler the stock isn't moving, and I have to wait until the end of the month."
- "No gas but I can still move around."
- "Why are the ads options so limited? What if I want to run more ads?"

What the PM found in the code:
- The live order feed (v21.js `loTick`) works from a month forecast, `loProj()`, which calls `play()` on a copy. `p.stock` only drops at month settlement.
- Lost orders are spread evenly over the month (`P.lost*lcumM(u)`), so out-of-stock notices can fire in week 1 while stock remains.
- Fuel at 0 only halves the top speed (v33mech.js line ~134).
- Ads: `adsLv()` in game.js gives [0, b, 2b, 4b] with b ≈ opex×0.25. In engine1.js, `spend=d.budget*c.adMult*adFrac(d.roi)` is split per product, and `adOrders=min(sp*roas/price, adCap)` with adCap ≈ 1.5× base demand, so spend above the cap is wasted. A budget change of more than 20% cuts ROAS ×0.85 (a learning reset).
