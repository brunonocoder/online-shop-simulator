# Map engineer report (v33map.js)

## What I did
All in `/home/claude/v1/v33map.js`, as wrappers. Nothing bakes or rebuilds; v33z.js does that.
- **buildTown wrapper (`m33Tiles`)** widens every row from 46 to 80 tiles (`m.W=80`, `m.W0=46`) and lays out the contract:
  - Top tree line solid to x79. Main road rows 10–11 'c' x0–79. Sidewalks rows 8–9 and row 12 are 'c' for x46–79.
  - Shops are solid in the contract rectangles. The alleys x54 and x70 (rows 2–7) are solid too.
  - Petrol: forecourt 'c' x47–55 rows 12–17; pumps (49,15),(53,15) and the kiosk x54–55 rows 13–14 are solid.
  - Avenue x62–63 rows 12–24 'c'. Apartments x65–78 rows 13–18 solid, with a 'd' path on rows 19–20.
  - South road rows 21–22 x42–79 'c'. It joins the old dirt path through (39..41,22) and (41,21), all 'd'.
  - Coast: sand rows 25–28 and water rows 29–33 to x79. Signpost (45,9) is solid.
  - I removed two invisible blockers at the old map edge: (45,22), which was on the new south road, and (44,23).
- **Who owns the props.** When the artist's `phoMoiSolid()` exists (it does now), their layout is used. Their solids are added to the contract solids and their `phoMoiLamps()` go into `m.lamps`, which drives the night glow.
  - In that case I don't add trees, palms or furniture. The artist draws them all.
  - Some tiles are never made solid, whatever the list says: rows 10–11, the avenue, the south road, and the interaction tiles (50,8),(57,8),(66,8),(74,8),(51,16),(71,19).
  - When v33art.js is missing, my own fallback layout is used instead: trees, benches, bushes, 7 parked motorbikes, 8 lamps with festoon lights, palms, umbrellas, boats, a signpost, and placeholder buildings, petrol canopy and apartments. See `map_placeholder*.png`.
- **Art hooks:** `m.paint` calls `drawPhoMoi(x,m)` and `m.front` calls `drawPhoMoiFront(f,m)`. The placeholders are drawn only when the hooks are missing.
- **Things that assumed the width of 46:**
  - **Old power-pole wire.** In v19 it ran from the pole at x26 to the map edge, which would now be x80. My wrapper runs that front function with `m.W=46`, so the wire stops at x46. The artist's wires continue from there.
  - **Traffic (`trafficUpdate` wrapper).** A vehicle that enters at a map edge far from the camera now starts just outside the view instead, so traffic shows up anywhere along the road.
    - A few extra vehicles spawn when the view is empty. The total cap is 6, up from 4.
    - Lanes are unchanged (rows 10–11), and they now run the full width.
  - **Flood (`drawFlood` wrapper).** v30wx sizes the water by `innerWidth/SC`, which covers only half the view on a 2× screen (phones). I fill the rest of rows 10–11 out to the view edge and add sandbags at the new shop doors.
  - **Already fine at 80 wide** (checked, nothing to change):
    - camera and clamping
    - `bfs` / `townRoute` (Int16 arrays are large enough)
    - pets and dogs, the bike, `wetAt`
    - sea foam, boats and gulls, the bánh mì cart, the title demo, the night lamp glow
- **Pedestrians (`PEDS33`).** Four locals, each with their own route:
  - Chị Thảo on the shop sidewalk
  - Chú Năm in the park
  - Anh Khoa jogging the avenue and south road
  - Cô Lan around the apartments
  - They path with their own BFS, which never enters rows 10–11, so they don't collide with traffic. You can talk to them with E or by tapping (wrappers on `near` and `tap`). They are drawn through `lifeEnts`.
  - Lines come from `phoMoiChat('ped1'..'ped4')`, falling back to my own VI/EN text.
- A new cat, **Bông**, lives by the apartments (home (72,23); added to `PETS`).

## Tests
- `/home/claude/tests/t33_map.py` (against `file:///tmp/map.html`): **all pass**. It checks:
  - the 80×34 size and every contract tile
  - BFS reachability on foot and on the bike
  - real keyboard runs, walking and riding, from (4,8) → x78 → avenue → south road → x38
  - traffic: vehicles start mid-map, stay in their lanes, and appear both near home and in Phố Mới
  - pedestrians appear, move, stay off the road and can be talked to
  - the flood overlay, a tier rebuild staying 80 wide, and camera clamping on a 390 px phone
  - no page errors
- `t21.py` and `t20.py`, run as copies in /tmp with the URL pointed at /tmp/map.html: **0 failures**.
  - t20 checks "at most 4 vehicles" after 15 s near home. That still holds: I measured a maximum of 4 over 4 runs. My total cap is 6, though, so if it ever flakes, scale that check to ≤6.
- Screenshots: `/home/claude/team/shots/map_*.png`. They cover shops (west/east), petrol, avenue, park, coast, signpost, evening, flood, the placeholders and a phone view of the east edge.

## Notes for other roles
- **Mechanics:**
  - Interaction tiles are walkable 'c' (row 8 doors, (51,16)) or 'd' ((71,19)). Nothing near them is a door to an interior.
  - The south road row 22 continues at x39–41 'd' to the old x38 path.
  - The riding speed is computed inline in `update()` in world.js: `PL.rv=Math.min(330,...)`.
- **Art:**
  - Your pumps are at 48/50/52/54 on row 15; the contract has (49,15),(53,15). All of those tiles are solid now.
  - Don't add props on the protected tiles listed above; they are dropped from `phoMoiSolid` anyway.
  - `m.pmArt` is true when your layout is in use.
- **Writer:** ids `ped1`–`ped4` = Chị Thảo, Chú Năm, Anh Khoa, Cô Lan. `phoMoiChat` currently returns [] for them, so my fallback lines show.
- **PM:** none of my globals clash with others: `MAP33`, `PEDS33`, `MLOOK33`, `MNAME33`, `MTXT33`, `mVT33`, `m33*`. (`PM`, `PMN` and `pm*` were already taken by v30people and the mechanic.)

## Known issues
- The old 4 walkers still use the old waypoints, so they stay in the old town. The new district has its own walkers.
- Pedestrians may wander onto the beach. They stay off the main road.
