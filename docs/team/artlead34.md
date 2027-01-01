# Art lead, v3.4: signs follow the language, plus the visual audit

Files changed: `v34art.js` (new) and `v33art.js` (edited). The original `v33art.js` is saved at `v1/bak34/v33art.js.artlead_orig`. I did not edit any other source file.
Build: `/tmp/artlead.html`. Test: `tests/t34_artlead.py`: 13/13 pass, with no page errors.

## 1. Painted signs follow LANG
- **Dictionary (`v34art.js`):** `sgDict()` lists the English variants for each sign, longest first. `sgFit(text, maxPx, widthFn)` picks the longest variant that fits the board. This is the fallback so a sign never overflows. Everything is a function declaration, so a bake from earlier files is safe.
- **Shop boards (SG2 and SGSIGN):** a `building` wrapper swaps in the English text while the facade is painted, then restores it.
  - SHOP ONLINE
  - BA SAU WHOLESALE
  - KHAI'S CAFÉ
  - WAREHOUSE
  - PHOTO STUDIO
  - COCONUT CO-OP (island)
  - POST OFFICE
  - BANK
  - PHONE SHOP
  - 24H MART
- **Phố Mới signs (`v33art.js`, through `pwL()`):**
  - PARKING, NOODLES, SUGARCANE, ICED TEA, DRINKS
  - FUEL on the price board (FUEL PRICES does not fit a 34 px board)
  - NEW TOWN FUEL on the canopy, OIL on the kiosk
  - NEW TOWN APARTMENTS
  - GUARD (SECURITY does not fit the booth)
  - NEW TOWN → on the signpost
  - BÁNH MÌ and ATM stay the same in both languages.
- **New glyphs:**
  - 5×7 font: J, Z, 0–9, `'`, `.`, `-`.
  - Small font: J, Z, `-`, and a clearer W. The old W read like "H" in "TOWN".
- **Rebuild on language change:**
  - The `buildTown` and `buildIsland` wrappers stamp each map with `m._sl=LANG`.
  - `sgSync()` rebuilds and bakes the town and the island whenever the stamp differs from LANG. It runs from a `setMap` wrapper and from a 600 ms check.
  - LANG is only assigned on the title-screen buttons (game.js:427, v20.js:321). Starting a game with the other language used to keep the old signs, because `rebuildTown(0)` returns early when the tier is the same. That bug also hit the "DỪA TƯƠI" coconut stall (v19).
  - A rebuild costs about 100 ms.
- The runtime place labels (`T.places`) already followed the language.

## 2. Visual fixes (before, then after)
- **GIỮ XE lot:**
  - Before: three 18 px motorbikes were drawn 16 px apart, so they read as a "train". The sign was 22 px wide for a 27 px text, so it showed "GIỮ" with a stray "XE".
  - After: a concrete pad with 4 white bays and bikes seen from behind (`sgBikeRear`). A yellow board with a blue P on a post is sized to its text and sits clear of the tree crowns. The 5th bay was dropped because the crown of the tree at (60,19) covered it.
- **Apartment forecourt bikes (75–77, row 20):** the same train problem; now 4 neat bays.
- **Sidewalk bike pairs at 47/48, 59/60 and 72/73:** they overlapped; now they are spaced apart.
- **Bike at the water line:**
  - The `dismount` wrapper checks for water within 2 tiles below, or a basket boat close by. If so, it moves the bike up to dry sand and shows a toast (VI/EN).
  - A `bikeP` wrapper fixes old saves the same way.
  - A normal dismount is unchanged (tested).
- **Wires over sign letters:** the front-layer wires drew 2×1 dark dabs across "SHOP ONLINE" (the O), "CÀ PHÊ KHẢI", ICED TEA and the sugarcane board.
  - The `building` wrapper records each board's rectangle. `pwZone()` does the same for the cart and stall boards.
  - The town's front-layer functions draw through a Proxy that skips wire-coloured 2×1 dabs inside those rectangles. The wires now pass behind the boards.
  - The stray wire from the avenue pole was moved to the bank's side wall.
- **Manhole on the DRINKS kiosk board:** moved from (50,22) to (46,21).
- **Cart boards:** they no longer widen the cart. The board grows and stays centred (SUGARCANE).
- **ICED TEA board:** centred on the corner wall.

## Audit notes (checked, nothing needed or not mine)
- I checked both languages on desktop 1100×700 (2×) and phone 390×844 (1×). I also checked whole-map composites at 2–4×.
- The cobble-to-asphalt seam at x=46 is intended (v3.3).
- The GIÁ XĂNG pylon hangs over the road by design.
- The palm at the old-coast coconut stall overlaps its umbrella a little. That layout comes from v19 and v33map (`m.palms`); I left it.
- Four pedestrian kids standing in a row at the fountain look odd. They belong to the animator and life code.

## Screenshots (`team/shots/`)
- Before/after pairs (top is before, bottom is after):
  - `artlead_ba_lot_vi.png`
  - `artlead_ba_phomoi_en.png`
  - `artlead_ba_oldtown_en.png`
  - `artlead_ba_apts_en.png`
  - `artlead_ba_island_en.png`
- Full sets: `artlead_{before,after}_{vi,en}_{map_town,map_island,d_*,p_*}.png`.
- Phone test shot: `artlead_test_phone_lot_en.png`.
- Shot script: `tests/artlead_shots.py <html> <tag> <lang>`.

## Notes for the PM
- v34z.js must keep its final town rebuild; it is what applies the new lot and bays. `v34art.js` rebuilds the island itself.
- If a later file wraps `buildTown`, it keeps working. Front-layer functions that file pushes after my wrapper are just not wire-filtered.
- If another role adds an in-game language toggle, nothing else is needed: the 600 ms check rebuilds the signs.
