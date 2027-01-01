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
