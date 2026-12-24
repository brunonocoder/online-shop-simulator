# Online Shop Simulator v2.0: review report

Date: 24 Dec 2026. Built on v1.9. New code is in `v20.js`. Hooks: `art.js` (town 46×34, pier tiles, `eastSetup`), `engine1.js` (returns modifier `md.rr`), tests updated for the new title screen.

## 1. What changed
| Area | Change | Where |
|---|---|---|
| Bigger town | Map 32→46 columns. East district: photo studio (with interior), night market (trend survey), park with fountain and playground, palms, a ferry pier on the beach | `eastSetup`, `buildStudio` |
| Island | Coconut Isle (32×24): Hai Bien's craft co-op, lighthouse photo spot, 5 hidden shells, crabs, fishing village details. Ferry ₫20k and 1 slot; return free | `buildIsland`, `ferryGo`, `ferryBack`, `talkBien`, `coopMenu`, `pickShell` |
| Exclusive product | One co-op product per category (coconut oil, straw hat, dried fish treats, coconut bowl): about 60% margin, launches next month, 150 units a month | `PROD` additions, `ISLP` |
| Prettier buildings | Curtains, shutters, flower boxes, door frames, steps, doormats, lamps, stone foundations, roof highlights, chimney detail | `building()` override |
| Photo shoot | Pick a backdrop, then snap 3 times while the subject drifts and the focus bar moves. Home ×0.75, studio ×0.95 (₫200k), lighthouse ×1.0. Sets `p.photo` (conversion +12% per level, max 2) | `photoGame`, `photoStart` |
| SEO title | Tap keyword chips into a 60-character title. Score = relevance × search volume; spam words −0.2 each; a borrowed brand name −0.3 and +1 penalty point; product name should come first. Sets `p.seo` (impressions +20% per level) | `seoGame` |
| Livestream | 14 comments in about 28 s; answer, pin, voucher or block. Organic demand +18% × score this month | `liveGame` |
| Stock check | 16 items on a conveyor, about 30% faulty; tap the faulty ones. Return rate × (1 − 0.35 × score) this month | `qcGame`, engine `md.rr` |
| Trend survey | Night market, 1 slot: next month's demand change for your products, from season and sale calendar | `trendBoard` |
| Ops board | "Today" list: buy, SEO, media, check, pack, ship, sleep, ticks itself; tap to walk there | `opsTasks`, `opsRender` |
| Laptop menu | Grouped: sell now (online order, Rush Hour, urgent tax/ID items) / Marketing & content / Reports & management | `groupLap` |
| Wardrobe | Mirror in the room: change your look any time | `wardrobe` |
| Traffic | At most 4 vehicles, 5–10 s between spawns. A swerve side is chosen once and kept until the obstacle is passed, at a sideways speed of 22 px/s (this was the "jumping"). No swerve into oncoming vehicles. Old bug: vehicles without a `wait` field never swerved (NaN) | `trafficUpdate` |
| Menus | Title: continue card (portrait, name, shop, month, cash), new game, settings, achievements, about. New-game page in 3 sections. Settings: language, music, sound, auto dialogue, text size, default walking speed. In-game menu in a grid with settings | `startScreen20`, `showMenu20`, `gameSettings` |
| Less crowded | Two parked scooters removed, 6 new walker points spread townsfolk to the east | `art.js`, `WALK_WP` |

## 2. Bugs found and fixed in this pass
- Title animation crashed on the first frame when the animation timestamp was earlier than the start time (negative frame index).
- Vehicles pushed without `wait` never steered (NaN comparisons).
- The About button showed the about text as its label (duplicate key).
- Older wrappers duplicated the look panel and the end-game button after the new title and menu; fixed by assigning the new functions after the wrappers.

## 3. Bot results (full year, 24 Dec 2026)
| Bot | Difficulty | Orders | Ending |
|---|---|---|---|
| Smart (no mini-games, no island) | Normal | 2,812 | Going on alone (all paid on time) |
| Smart, prepays the loan app | Hard | 2,354 | Late, but kept your word |

The bots don't use the new mini-games or the island, so these numbers are the floor. The new mechanics only add upside.

## 4. Questions for the reviewer
1. Is the exclusive product too strong (60% margin)? Should co-op supply be lower?
2. Photo and SEO effects stack with the old quick actions. Is the combined effect too large?
3. Livestream: 14 comments at 1.7 s; is that readable on a phone?
4. Island: anything a player can get stuck on (no slots left, save while on the island)?
5. Ops board on small phones: does it cover the map?
