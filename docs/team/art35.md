# Art & animation v3.5 report (v34anim.js, v34int.js, v34art.js)

Build: `/tmp/art.html` (syntax check ok). Originals saved in `v1/bak35/*.orig`; a "before" build with them is `/tmp/art_orig.html`.
Tests:
- `tests/t35_art.py`: 38 checks, 0 fail.
- `t34_anim`, `t34_int` and `t34_artlead` pass on my build. I ran them as copies `tests/art35_t34_{anim,int,artlead}.py`, which write their shots to /tmp so the v3.4 shots are not overwritten.
- No page errors in VI or EN.

## Section E / playthrough points
| Point | Status | Notes |
|---|---|---|
| Ferry passengers' heads poke through the awning | **FIXED** | Confirmed: chibi tops were at y=-50, the awning at -40. The old chibi override is removed. New crews are small chibi figures drawn at boat scale (11 px from waist to crown, +3 px for a nón lá). I raised the ferry awning to -45 and the wheelhouse to match. Passengers now stand on the upper deck with legs, behind the rail, under the awning (tops at -42). The test checks this. |
| Fishermen tower over the 13 px wheelhouse | **FIXED** | Confirmed: the nón lá reached -36 against a roof at -26. Now the hat tip is at -27, about the cabin's height. The skipper is now a small face in the wheelhouse window instead of a 2×2 dot. |
| 3 arms per crew member | **FIXED** | Confirmed: the sprite's own arms plus the line arm. The new body sprites have no arms (torso 5 px). Each person draws exactly 2 live arms: the far arm behind the body, the near arm in front. Arms are short sleeve plus bare forearm with a 1 px shadow, so they read on any shirt. Poses: stand, wave, helm, cast (4-phase net throw), paddle. The test counts the arm lines. |
| b.sc→0.02 squashes crews flat on turns | **FIXED** | Confirmed (paper-thin sliver). The hull still narrows, but crews are drawn in their own transform (x scale = ±SC). Only their position is scaled, and they turn to face the camera when the boat is end-on (\|sc\|<.45). The test reads the transform. |
| Helmsman on the sail junk oversized | **FIXED** | Same small figure, now holding a tiller bar. |
| Swimmer overlaps the basket boat's oar | **FIXED** | Confirmed: push-out half-width was 13 px, but the basket is 38 px wide plus the oar. Now 25 px, with a band of 12 px above / 18 px below the water line. The rower stands in the basket (the front rim hides the legs) and sculls one oar over the rim into the water. |
| Market board shows RICE/SUGAR behind Bà Sáu's head and the altar | **FIXED** | Confirmed. She sells the player's own line (`sauBuy` → `G.prods`, cosmetics for beauty). The board now reads **GIÁ SỈ / BULK** with two goods of the shop's category as pixel icons (sunscreen + lipstick; tee + hoodie; kibble + litter; tumbler + candle). It shows the game's real carton tiers from `tierMult`: **300+ −12%**, **1000+ −20%**. New wall order: rack, board (x 44–92), Bà Sáu with a small tear-off calendar above her head, fan, altar, rack. The hanging goods moved clear of the board. `i34Key` now includes the category, so the board rebakes. |
| Studio full-screen flash ignores reduced motion | **FIXED** | The game's RM is `juice.js` `matchMedia('(prefers-reduced-motion: reduce)')`, read once at load. The new `i34RM()` checks RM or a live matchMedia. With reduced motion: no screen flash and no softbox pulse. The test emulates `reduced_motion`: 4 flashes in 6 s normally, 0 with reduce. |
| Bà Sáu talk radius | **FIXED** | Measured with r=38: pressed against the counter (PL.y≈69.5) the prompt shows for x 80–128. Standing one step back (PL.y 78) it only shows within ±12 px of centre, so Gemini is right. r is now 50: you can talk to her from anywhere in front of the counter, x 72–136. She is still not reachable from the back of the shop (tested). |
| BÁNH MÌ keeps its accents in EN | **FIXED** | EN now reads **BANH MI**. It is an English loanword, it is what English-language signs use, and it matches the de-toned EN UI label "Banh mi cart". "BAKERY" would be wrong for a street cart. |
| SHOP ONLINE sign before the shop is named | **FIXED** | Confirmed. `S.shopName` is set by `shopNameAsk` (v19, Day 1 via storyBeat19). Until then the home board reads **PHÒNG TRỌ / ROOMS**: white and blue, with house icons. The shop counts as open when it is named, in Year 2, or after Month 1 (old saves). The town is stamped `m._sn`; `sgSync` (setMap wrapper + 600 ms check) rebuilds and bakes the town when the state changes. The test covers VI and EN: the stamp flips and the board pixels change after naming. |

Performance, boat drawing only (sum of each on-screen boat's best-of-5 per frame):
- This build: 0.15–0.38 ms. The original build: 0.05–0.30 ms.
- The ferry's six window faces are cached per bob pattern, and the front rail is redrawn only where people stand.
- Full `draw()` in headless on this machine: 6–10 ms, with or without my change. The machine load average was 15–30 from parallel tests, so absolute numbers are noisy.

## Screenshots (`team/shots/`)
- `art35_before_crew.png` / `art35_after_crew.png`: zoomed crews. Row 1: fisherman cast cycle. Row 2: turn at sc .7/.35/.08/−.5. Row 3: junk steersman, ferry (2 overlapping crops), basket. Row 4: basket frames.
- `art35_before_boats.png` / `art35_after_boats.png`: every boat kind with the swimmer beside it.
- `art35_before_market_{vi,en}.png` / `art35_after_market_{vi,en}.png`
- `art35_before_signs.png` / `art35_after_signs.png`: home facade before and after naming (VI top, EN middle) and the BANH MI cart.
- `art35_after_phone_ferry_en.png`: 390 px phone.
- Shot scripts: `tests/art35_{boats,crew,int,sign,perf}.py <html> <tag>`; shared helper `tests/art35_common.py`.

## Notes for PM / others
- The PM's chibi-crew override at the end of v34anim.js is gone. `b34Man(P,x,y,o,t)` is now the single crew renderer: y is the waist cut line; `o.view` is 'f' or 's'; `o.legs` and `o.bot` are optional.
- Sign state now includes `sgShopOpen()`. If the flow engineer delays shop naming, the sign follows automatically.
- No economy effects, so no bot run was needed.
