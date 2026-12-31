# Mechanics engineer: v33mech.js

## What I built (all in /home/claude/v1/v33mech.js)
The six spots are `ITEMS` with ids `pm_post`, `pm_atm`, `pm_phone`, `pm_mart`, `pm_pump` and `pm_apt`, at the contract tiles. They only work when `MAPS.town.W>=80` (`when:pmOn`). Each visit opens a single dialog page: the `phoMoiChat(id)` exchange, then the action line, so a repeat visit takes one tap. My own VI/EN fallback lines are used when `phoMoiChat` returns `[]`. The `{p}` and `{t}` placeholders are filled in.

1. **Post office (50,8)** costs 1 slot. It ships `packedAt(L,L.u)-L.ship`.
   - **If the courier hasn't come yet:** the drop-off counts as this week's pickup (`L.picked=1`, `L.sw=n`). Before the cut-off (`L.u<cutU()`), `L.lw=0` and nothing counts as late. Past the cut-off it uses the courier's own backlog rule.
   - **If the courier already came:** the orders you carry yourself come off `L.lw` and `L.late1`.
   - It always clears `S.noPickW` and gives `evGet('hand')`. If the street is flooded and `S.floodC==='open'`, that becomes `'carry'`.
   - **Express option:** ₫15k per order, `fx.rt+0.5`, `fx.conv+0.001`, and it settles any open 'express' exception.
2. **ATM (57,8)** shows the available balance and `G.pending`. It can toggle `D.early` (using the wallet's own texts) and open `sellerApp('w')`.
3. **Phone shop (66,8)** sells the lens (₫1.5M) once and sets `S.lens=1`.
   - `photoGame` is wrapped at its done callback, so it covers playing, quick finish and hire.
   - The shoot result becomes `min(2, sc*2+0.08)` and is kept only if it beats the old `p.photo`. I read "+0.08" as "the shoot comes out 0.08 better", so bad shoots can't stack it up.
4. **Mart (74,8)**
   - Coffee costs ₫25k and calls `boost('mart')`. I added the `LX.*.src.mart` labels. It is disabled when the daily boost is used up, so you are never charged for nothing.
   - The snack for Minh costs ₫40k and gives `heart('minh',1)` once per `wkIdx()`. It needs Minh hired or at least one heart with Minh.
5. **Fuel**
   - `S.fuel` drains 1 per 48 px ridden in town. Jumps over 40 px in a frame (teleports) are ignored.
   - Under 15 you get a toast. At 0 the speed is held to 165 (half of 330) by clamping `PL.rv` before `update()`. The speed formula is inline in `update()` in world.js, not in life3.js, so I wrapped `update`.
   - **Pump (51,16):** +25% for ₫20k, or fill the tank. Your bike must be there (riding, or parked within 5 tiles).
   - A ⛽ % chip shows while riding.
6. **Express "giao gấp"**
   - **When it triggers:** 30–60 s of free time in town, at most once per `wkIdx()`.
   - **It won't trigger:** in month 1 or with no history, during dialogs, mini-games or the island, while sleeping, with no stock, or when you're within 12 tiles of the apartments.
   - **When you accept:** a 75 s timer starts. It pauses while a dialog or mini-game is open and keeps running if you go indoors.
   - **HUD:** a chip under the quest, ops and HUD boxes, which turns orange under 15 s. On the canvas, an arrow next to the player and a bouncing marker over (71,19).
   - **Arriving** within 22 px, on the bike or on foot, completes it: stock −1, cash + price + a ₫10–20k tip, `G.rating+1`. This is also added to `L.off`/`L.offP`, so it shows as offline sales in the month report.
   - **Failing or declining** costs nothing; failing shows a sad message.
7. **Pace 1 and old saves:** every new field is optional (`S.fuel` defaults to 100; `S.lens`, `S.pmExD` and `S.pmSnack` work when undefined). The express timer is runtime-only and is not saved.

## Tests
`/home/claude/tests/t33_mech.py`: 79 checks, 0 failures, 3 consecutive clean runs. It covers:
- desktop, phone (390 px) and pace 1
- state changes for every mechanic, its gating, VI and EN texts and placeholders
- the old-save fallback and a month close in pace 1
- no page errors

If v33map isn't loaded, the test widens the map itself; it was loaded on the last runs.

Screenshots in `/home/claude/team/shots/`:
- `mech_express_desk.png`
- `mech_express_hot.png` (under 15 s)
- `mech_express_ask_phone.png`
- `mech_express_phone.png`

## Notes for other roles
- **Art:** the HUD uses ⛽ 📮 🏧 🍪 🚀, which have no pixel icon in `EMAP` (v22life.js); 🛵, 🧾 and 📦 do. Adding `fuel` and `post` icons would make it consistent. The arrow and marker are drawn in `drawFX18` (world space), after the front layer.
- **Map:** the tiles at (50,8), (57,8), (66,8), (74,8), (51,16) and (71,19) must stay walkable. They are walkable now.
- **QA:** `PMEX`, `PMWAIT`, `PMNEXT` and `pmExAsk()` are globals, so you can force an express order. In tests, `S.mgHireW={}` lets you hire the photographer again on the same day (v32 now allows one hire a day).
- **Known:** the post-office drop-off before the cut-off ends that week's pickup, so orders packed later that week wait for next week's pickup and are not counted late. This is a mild leniency, as the brief intended.
