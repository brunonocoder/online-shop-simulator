# Environment art — Phố Mới (v33art.js)

## What I drew
`drawPhoMoi(x,m)` (ground) and `drawPhoMoiFront(f,m)` (front). Both return early if `m.W<80`. Every part runs in its own try/catch. The file has only function declarations: no top-level const/let/var. Font and icon additions (BF7 '2'/'4'; SICON env/bank/phone/clk) and the SG2/SGCOL entries for the four shops are added inside the draw call, so load order doesn't matter.

- **Shops (rows 2–7):** each is a `building()` tube house with a v31-style light sign board.
  - BƯU CỤC: parcels, a red post box at (52,8), a delivery bike with boxes.
  - NGÂN HÀNG: glass front, a lit ATM booth at tile 57, glass door at 59.
  - ĐIỆN THOẠI: phone display cases.
  - TIỆN LỢI 24H: glass front, shelves, fridge.
  - Alleys at x 46/54/70/79.
  - Corner x 61–63: a "TRÀ ĐÁ" stall with stools under a tree, set against a painted wall.
- **Streets:**
  - New asphalt from x 46 (with a seam where the old cobbles end).
  - Main road: centre dashes, edge lines, a zebra at x 64.
  - Avenue x 62–63: yellow centre dashes, zebras at the mouth (row 12) and before the south road (row 19). It ends in steps down to the beach.
  - South road from x 42, blending into the dirt; zebra at x 64.
  - Traffic lights (green + countdown) at (61,12) and (64,12).
  - Cement sidewalks on rows 8–9 and 12.
- **Petrol station:** concrete forecourt, two pump islands with pumps, kiosk "NHỚT".
  - Front layer: canopy with a red/yellow fascia reading "XĂNG DẦU PHỐ MỚI".
  - Price board "GIÁ XĂNG" (made-up prices) on a pole at (46,13).
- **Chung cư Phố Mới:** 6 floors (ground + 5).
  - Six flats per floor with balconies, laundry, plants, AC units and some grille cages; a breeze-block stair core.
  - Rooftop tanks, an antenna and a "CHUNG CƯ PHỐ MỚI" sign.
  - Ground floor: bike park, lobby at 71 with a red canopy, "BẢO VỆ" guard booth with a barrier, a pharmacy.
  - Brick forecourt (rows 19–20) with planters and bikes.
- **Park and lot:**
  - Trees and benches.
  - "HỦ TIẾU" cart with stools at (53–55,19), a "GIẢI KHÁT" kiosk at (49–50,24), outdoor gym, flower planter.
  - "GIỮ XE" parking bays at row 18.
- **Coast:** palms, umbrellas with deck chairs, basket boats, a lifeguard chair (59,26), a seafood grill (64,25), a tetrapod breakwater.
- **Sidewalk props:** "NƯỚC MÍA" cart (61,8), "BÁNH MÌ" cart (71,8), parked bikes, potted plants, manholes.
- **Front layer:** power poles at (46,9), (63,9) and (78,9) with tangled wires. Signpost "PHỐ MỚI →" at (45,9).

All text was checked at 3× zoom. The tone marks render: Ư, Ụ, Â, À, Ệ, Ạ, Ợ, Ố, Ớ, Ă, Ầ, Ủ, Ế, Ả, Ữ, Á.

## Notes for the map engineer
- v33map's `m.pmArt` mode is the right setup: art owns every prop. Use these helpers:
  - `phoMoiSolid()`: 131 tiles, every prop I draw (trees, palms, benches, bikes, carts, poles, traffic lights, island ends, booth, kiosk, corner wall rows 2–5 + table row 6, alleys 46/54/70/79 rows 2–7). It never includes the six interaction tiles, road rows 10/11/21/22 or the avenue (checked by script).
  - `phoMoiLamps()`: 10 lamp tiles. Push them into `m.lamps` for the night glow. I only draw lamps myself when MAP33 has no lamps (it doesn't in pmArt mode).
  - Trees are drawn by me, not via `m.trees` (I skip mine if `m.trees` already has x≥46).
- **Solid visually but not in my list (covered by the contract):** building blocks; pumps (49,15)/(53,15); kiosk 54–55 × 13–14; apartments 65–78 × 13–18.
- Your ground-layer signpost is only drawn when pmArt is off. My front-layer board also covers it if both ever run.
- If pmArt is off (MAP33.lamps exists), I drop my bikes, benches, palms, umbrellas, boats and lamps and keep the rest, so the fallback won't draw anything twice.

## Screenshots (`/home/claude/team/shots/`)
- Views: `art_overview.png` (x 40–79 at 1×), `art_posts`, `art_bank`, `art_shops`, `art_petrol`, `art_avenue`, `art_apts`, `art_park`, `art_south`, `art_coast`, `art_sign`.
- 3× sign zooms: `zoom_signs1`, `zoom_signs2`, `zoom_petrolz`, `zoom_aptz`, `zoom_postz`.
- Preview script: `python3 /home/claude/tests/t33_art.py [spot…]`, run against `/tmp/art.html`.
  - With the current v33map it just bakes; otherwise it grows the map itself.

## Known/minor
- The ATM label sits partly on the bank awning.
- Wires pass over the nước mía board a little (on purpose, Saigon style).
- No console errors in the preview (the only error is the usual missing-file 404).
