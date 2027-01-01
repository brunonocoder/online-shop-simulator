# Animator v3.4 report (v34anim.js)

Owner file: `/home/claude/v1/v34anim.js` (wraps/overrides only). Build: `/tmp/anim.html`. Tests: `/home/claude/tests/t34_anim.py` (25 checks, all pass, no page errors VI/EN, 390 px phone).

## 1. Butterfly swimming
- `drawMeSwim` replaced. Stroke cycle ~0.87 s: both arms sweep together over the head (recovery), hands enter with a splash and ring, underwater pull (faint arms), head and shoulders rise to breathe and dip after entry, two dolphin kicks per stroke (feet break the surface), back hump in side view.
- Separate poses for right/left (side), down (front) and up (back). Idle = treading water (head bob, sculling hands, slow rings, bubbles).
- Particles (world space, per map): V-shaped wake, rings, bubbles, water drops. Drawn under entities via a `drawRipples` wrapper; drops/smoke via `drawFX18`.

## 2. Boats (realistic size, one system for town + island)
- Removed the toy boats: v19 `drawSea19` boats (shore foam kept), `WL.boats` (v21w), v20 `ferryDraw`.
- New boats are depth-sorted entities (added through `petEnts`, drawn from the `drawPet` wrapper), so a swimmer in front/behind is ordered correctly.
  - Wooden fishing boats, 64–80 px (4–5 tiles): wheelhouse with helmsman, mast, flag, squid-lamp strings, nets and floats, bow eye, fenders, number plate, smoke, bow wave and wake. A fisherman in a nón lá casts a net while stopped.
  - Junk-sail boat (ghe buồm), 72 px, steersman at the tiller.
  - Ferries, 112 px (7 tiles), moored beside the town pier and the island pier: passengers in windows and on the upper deck (one waves), wheelhouse, funnel smoke, lifebuoys, gangway plank.
  - Basket boats (thúng chai), 26 px, woven and tarred, with a fisher sculling an oar. 2 in town and 2 on the island; the old flat island discs are erased. The beached baskets on the sand are repainted with detail.
- Motion: boats sail in from the map edge, fish, turn (smooth squash-turn, no pop), then sail out and wait offscreen. e2 patrols between the ferry and the tetrapod breakwater. Lanes keep every hull off the sand, pier, rocks and ferry. Boats slow to a stop for a swimmer ahead, and a swimmer is slid out of any hull. The ferry footprint (x 43–50, rows 29–32) is solid, so you can't hide behind it.
- Test: a 20-minute simulation of all boats showed no land/pier/rock/boat overlap and no position jumps.

## 3. Animals (root cause found)
- **Bug:** `tap()` in world.js runs `Object.assign(p,{k:'pet'})` on every pet on every tap in town, and `petSprite` caches by `p.k`. After the first tap, all cats and dogs shared one cached sprite. That caused the colour glitches, identical "3 cats", and dogs drawn with cat frames. Tapping a pet also threw in `lifeItem` (`STx.walkerL['pet']`).
- **Fix:** `k` is now a read-only accessor per pet (stable id), and `lifeItem` routes pets to `petItem`. New renderer `pet34Spr`, cached per animal id: 4-frame distance-based walk, stand with blink, sit, sleep with breathing, animated tail (dogs wag fast when happy/following). The street cat (world.js CAT) now uses the same renderer as an orange tabby. Tabby stripes for Bông, calico patches for Tam, tuxedo socks for Mun.
- Idle animals closer than 13 px drift apart smoothly (dogs following you no longer stack).
- Verified: exactly 1 street-cat entity, each pet drawn once, ids unchanged after taps, a pile of 7 animals spreads out.

## Screenshots (team/shots)
`anim_swim_sheet.png` (stroke frames, 4 directions + idle), `anim_swimmer_vs_boat.png` / `anim_swimmer_vs_boat2.png` (zoomed size comparison), `anim_cats.png` (line-up: stand / sit / sleep / walk), `anim_coast_{ferry,west,east}.png`, `anim_island.png`, `anim_island_ne.png`, `anim_town_pets.png`, `anim_phone_en.png`.

## Notes for PM / others
- My file rebuilds the island at its end (wrapped `buildIsland`). The town boat paint and the ferry solids come from a `buildTown` wrapper, so they rely on the v34z.js rebuild (already in place).
- If anyone else wraps `drawPet`, `petEnts`, `drawMeSwim` or `drawCat` after me, please keep calling through: boats ride on the pet entity path (`p.boat34`).
- No economy effects.
