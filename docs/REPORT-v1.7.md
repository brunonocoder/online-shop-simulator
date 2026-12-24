# Online Shop Simulator: v1.6 and v1.7 change report (for review)

- Live: https://online-shop-simulator.vercel.app
- Repo: https://github.com/brunonocoder/online-shop-simulator (`index.html` is built from the source files by `python3 build.py`)
- Date: 24 Dec 2026
- What I want from the reviewer: check the items in **"What to check"** at the end, try the game on a phone, and report bugs, confusing steps and balance problems. Everything below is in the code; numbers marked *assumption* are design choices, not research.

## 1. What changed in v1.7 (requests from Phat)
| # | Request | What was built | Main code |
|---|---|---|---|
| 1 | Swim in the pond | The pond is now walkable. Stepping into water switches to swimming: half speed, body shown from the chest up, ripples and splash sounds. Swimming for 6 seconds in a day gives +1 time slot (see 6). NPCs and the cat still avoid water | `life3.js` `swimUpdate`, `drawMeSwim`, `wetAt`; `art.js` pond no longer solid |
| 2 | NPC walking not smooth | Root causes: (a) an idle "breathing" bob used the walker's x position, so it flickered while walking; (b) tile-by-tile paths made zig-zag 90° turns; (c) facing flipped back and forth on near-diagonal moves. Fixes: bob only when standing; paths are "string-pulled" into straight lines when there is a clear line of sight; speed eases in and out; facing changes only when one axis clearly dominates; walk animation follows speed; walkers pause for the player and re-route after 1.5 s | `world.js` `losOK`, `smoothPath`, `stepTo`, `lifeUpdate`, draw loop |
| 3 | Motorbike / traffic | Street traffic: motorbikes, delivery bikes with cargo boxes and small vans (about one every 2–5.5 s). Lower lane drives east and upper lane drives west, matching Vietnam's right-hand traffic. Vehicles brake for the player, walkers and each other, honk if you block them, and turn headlights on in the evening. Your own motorbike is parked by your home: tap 🛵 Ride (helmet on), ride at up to ~210 px/s, tap 🛵 Get off to park. Riding into doors parks the bike outside; the bike cannot enter water; routes avoid the pond while riding | `life3.js` `trafficUpdate`, `vehSprite`, `mount`, `dismount`, `bikeItem`; `world.js` speed, free(), door parking |
| 4 | "For rent" sign: what does it do? | It was only a label on the empty lot (where the storeroom appears when you grow to Small business). Now it is interactive: a rental listing explains what renting means (storeroom, hired packer, more products, more traffic, fixed cost ≈ ₫20M/month) and opens the same requirement sheet as Khải's growth offer. The sign disappears after you rent | `life3.js` `rentLot`; `game.js` item `rent` (only at tier 0) |
| 5 | Better character design (Stardew-like) | New 64×64 portraits (were 36×36), all original: shaped faces and jaws, ears, eyes with whites, iris, highlight and lashes, brows, nose shading, cheeks, age lines for older characters, 9 hairstyles (swept, side part, spiky, long, wavy, bob, ponytail, bun, cap), outfits (tee, shirt, blouse, áo bà ba with small flowers, hoodie, apron, courier vest) and accessories (glasses, earrings, hair clip, headband). Colored outlines instead of flat black. 4 expressions per character (neutral, happy, worried, surprised); dialogue picks one from keywords in the line. Walking sprites got matching details (ponytail, spiky hair, bob, headband, apron, vest stripe) and the same soft outline. A "Mom" character was added for calls | `port2.js` `drawPortrait`, `exprOf`, `outlineC`; `art.js` `LOOKS`, `drawChar` |
| 6 | More action time from eating, sleeping, fun | Energy boosts give +1 time slot each, **max +2 per day** (the day's bar grows from 6 to up to 8 cells; time of day scales). Sources, each once a day: ☕ coffee at Khải's café (₫25k), 🥖 bánh mì cart in town (₫20k), 😴 nap at your bed (only after using 3+ slots), 🏊 swimming for 6 s, 🎮 games (phone games or the café arcade) | `life3.js` `boost`, `dayUsed`, `nap`, `foodCart`; `game.js` hud, bed, talkKhai, arcadeMenu |
| 7 | Phone interface | 📱 button in the bottom bar opens a phone with 9 apps: Calls (Mom, Khải, Mrs Sáu, Tùng, Vy, Aunt Tư; one call each per month, a short line with a tip, 50% chance of +1 heart while hearts are below 3), Email (same letters as the mailbox), Games (Coin Flap, Box Stack for fun), My shop (customer view), Report (business dashboard), Bank (cash, debt, fixed costs, stock on the way), Market prices (your price vs market price per product), Weather (season effect on deliveries/buying), Music (toggle) | `life3.js` `phone()` |
| 8 | Other mechanics | Built: food cart, market-price app, traffic. Ideas not built are listed in section 4 | |

## 2. What changed in v1.6 (built the same day)
- **Rush Hour** (laptop, 1 time slot, once a month, ~45 s): 24 buyer cards. Browsers react to your price (willingness to pay = market price × rating factor × random spread; 😍 < 0.85 ratio, 🙂 < 1, 😐 < 1.15, else 😠). Answer chats within ~4 s, decide on discount requests (agree / small gift / hold price: 45% still buy), and check suspicious cash-on-delivery orders (25% are real). It is labelled a simulated evening: real sales still come from the month engine. Effects: conversion +1–5% this month (by reply rate), shop score +0–2, accepted fake COD orders cost max(₫30k, 2 × return shipping) each at month end. *Assumption: effect sizes*
- **Animated month-end tally**, coin bursts, cash ticker, emote bubbles, running dust, record badges
- **Mailbox** with 16 letters (some with small gifts), **shop upgrades** (ring light, packing table, stock shelf, label printer: small effects, *assumption*), 3 new achievements (21 total)
- Design references and gap analysis: project doc `oss-reference-games.md` (Stardew, Moonlighter, Recettear, Potionomics, Dave the Diver, Two Point, Kairosoft, Unpacking, web-game best practices)

## 3. Files
| File | Role | Status |
|---|---|---|
| `port2.js` | 64×64 portraits, expressions, colored outline | new in v1.7 |
| `life3.js` | swimming, traffic, motorbike, food cart, rent lot, energy boosts, phone | new in v1.7 |
| `juice.js`, `rush.js`, `extra.js` | game feel, Rush Hour, mailbox + upgrades | new in v1.6 |
| `art.js` | looks table, sprites, maps, props | changed |
| `world.js` | movement, walkers, drawing | changed |
| `game.js` | items, HUD, dialogue, day flow | changed |
| `engine1.js` | economics engine (conversion and returns hooks for v1.6 features) | small changes |
| `audio1.js` | new sounds: honk, engine, putt, splash, swim, ring, ting, mail | changed |
| `src.html` | page shell + CSS (phone, rush, letters, upgrades) | changed |

## 4. Ideas considered but not built (reviewer: which would add the most?)
- Gift giving to NPCs (loved/liked items) like Stardew
- Weekly NPC schedules (people move between home, market and café by time of day)
- A real competitor that reacts to your price (today the market price is a fixed reference)
- Delivery mini-route on the motorbike for nearby customers (same-day delivery)
- Fishing in the pond (fun, but no business lesson)
- Festival days you can attend (Mid-Autumn lantern night, Tết market) with a small stall mini-game

## 5. Tests run
- Feature tests in a real browser (Playwright), Vietnamese and English, desktop and phone sizes: earlier suites (`tb1`, `tb2`, `ttier`, `t113`), v1.6 (`t16`), v1.7 (`t17`: coffee, food, cap at +2, rent sign → requirements, swim + boost, leaving the pond, traffic spawn, vehicle brakes for the player, bike prompt, bike speed, dismount, bike blocked by water, parking at a door, nap, all phone apps, call dialog, phone game boost, walker turn rate). All pass, no page errors
- Reachability: every door, item, NPC and walker waypoint can be reached on every map at all three tiers
- Two full-year bot playthroughs (VI phone, EN desktop): no errors. Bots do not use Rush Hour, boosts or the bike, so balance with those features is **not** measured

## 6. Known limitations and risks
- **Balance:** +2 slots a day is +33% actions. Boosts are cheap (₫20–25k) or free (swim, nap, games). This may make the game easier; needs real players
- Expressions are picked from keywords, so some lines may get the wrong face
- Vehicles are visual only: no accidents, no time cost for being blocked
- The bike shows a side view only (when moving up/down it keeps the last left/right look)
- Traffic, ripples and walkers add canvas work; not profiled on low-end Android phones
- Calls give a 50% chance of +1 heart a month per friend while hearts < 3: may inflate friendship
- Phone overlay on very short screens (< 600 px tall) scrolls inside the phone

## 7. What to check (reviewer checklist)
1. On a phone: can you swim, leave the pond on every side, and never get stuck at the edge?
2. Do walkers now look smooth? Any sliding, moon-walking or getting stuck behind each other?
3. Traffic: does any vehicle drive through the player, the cat or another vehicle? Do they ever stop forever?
4. Bike: ride everywhere in town, into each door, near the pond, then leave and come back. Is the bike always where you parked it?
5. "For rent" sign: is the listing clear? Does it make sense before month 5 (requirements not met)?
6. Portraits: do any faces look broken, too similar, or culturally off? Do the expressions match the lines?
7. Energy: is +2 slots a day too generous? Is the time-of-day display still right with 7–8 slots?
8. Phone: are all apps understandable? Any app that should be removed or merged?
9. Vietnamese wording in new text (`life3.js` `LX.vi`, `rush.js` `RX.vi`, `extra.js` `MX.vi`): natural or awkward?
10. Anything that breaks saves from older versions (new fields: `S.maxS`, `S.d.boost`, `S.bikeP`, `S.mail`, `S.rlog`, `G.up`, `G.rushC`)
