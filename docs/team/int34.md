# Interior designer report, v3.4 (`v34int.js`)

## What I did
- `v34int.js` wraps buildRoom, buildMarket, buildCafe, buildStore and buildStudio. Each wrapper removes the old art.js paint (it finds it by a marker string), adds a detailed one and sets the solids again. Paints from other files are kept, for example the wardrobe mirror from v21ui. All five interiors are rebuilt and baked at the end of the file.
- **Every interaction tile, NPC spot and door is unchanged.** One small UX change: Bà Sáu's `r` goes from 34 to 38, so you talk to her across the counter. Before, the only way to reach her was to walk behind the counter. That area is now filled with stock and is solid.
- **Room:** gạch bông tiled floor, wall calendar showing the current month, cork board with order slips, a window with rooftops outside and a cactus on the sill, pothos, a power strip with cables and a socket, a mini fridge with a kettle and a noodle cup, a hook stand with a helmet and rain poncho, a shoe rack, and a packing corner (bubble wrap, tape, mailer bags, cartons). Upgrades (table, printer, ring light, shelf) still appear through roomSync. Animated: cream ceiling fan, clock hands that follow the time of day, blinking LEDs, a lamp and laptop glow at night.
- **Market:** two fluorescent tubes (one flickers), an oscillating wall fan, goods racks with price tags, a price board (GIÁ SỈ / PRICES), an ông Địa altar with incense, and goods hanging from a wire in the front layer. The counter has a glass display, a dial scale, baskets, a calculator, a notebook and tea. On the floor: stacked sacks, crates and cartons, a floor drain, wet spots and spilled rice. Steam rises from the tea and the incense.
- **Café:** coffee bar with phin filters that drip, bean jars and a cash register; a shelf with glasses and milk tins; a menu board (THỰC ĐƠN / MENU); a wall TV showing football; string lights. Also low steel tables with steaming glasses, red, blue and green plastic stools, a drinks cooler, a styrofoam ice box, and a stack of stools with an orange cat asleep on top (swishing tail, "z"). There is only one cat, and it is drawn only inside the café.
- **Store:** the look depends on the shop tier. It is rebuilt when you enter if the tier has changed (`setMap` wrapper).
  - Tier 1: stock board (TỒN KHO / STOCK), barred window, labelled bin shelving, roller-conveyor packing line (scale, tape gun, label printer, bubble wrap), carton stacks, pallet jack, returns bin, tubes.
  - Tier 2 adds an epoxy floor with safety lines, shrink-wrapped pallets, an order monitor with live bars, and boxes moving along the conveyor.
- **Studio:** a seamless paper backdrop on stands with a product plinth, two softboxes (a soft glow, and a strobe flash about every 5 s), a tripod with a camera, a tethering monitor cart, a clothes rail, leaning backdrop rolls, a prop shelf, a sofa, taped cables, set marks and an "on air" lamp.
- **Time of day:** the light patch under each window changes with `dayUsed()`: long and pale in the morning, short at noon, long and orange in the afternoon, faint blue at night. It has dust motes and is clipped to the floor. Window glass turns orange in the evening and becomes a night sky with lit windows after dark. The old static baked beam is off (`m.wins=[]`).
- **Language and month:** boards are baked. A map rebakes itself when `LANG`, the calendar month or the tier changes (the key is checked in drawUnder).
- Animations draw through `drawUnder` (under people) and `drawFX18` (over people), using the existing wrapper pattern.
- There are no island interiors (the island map is outdoors), so nothing was changed there.

## Tests
- `/home/claude/tests/t34_int.py [/tmp/int.html]` uses the helper `/home/claude/tests/int_common.py`. It runs at 1100×700 and 390×844 and checks:
  - every live item in each interior is reached with `goTo` and interacted with, in four cases: tier 0, all room upgrades, tier 1 and tier 2;
  - each exit door is reachable, NPC tiles are free, and there are no unreachable floor pockets;
  - the mirror is kept, the upgrades are solid, the store is rebuilt for tiers 1 and 2, and the café rebakes when the language changes;
  - there are no page errors.
- Result: **0 failures**. `t31.py` pointed at `/tmp/int.html` (including the sleep animation in bed) also passes.
- Screenshots are in `/home/claude/team/shots/`, named `int_{d|m}_{vi|en|night}_{room|market|cafe|store|studio}.png`, plus `int_d_vi_room0.png` (the room without upgrades) and `int_*_vi_store2.png` (tier 2).

## Known issues / notes for others
- Baked props drawn over a tile's upper neighbour (hook stand, plants) can show the player in front of them when the player stands just above. This is the same limitation the old art had.
- Some screenshots show a story dialog (the Minh or Sáu events) on top of the map. That comes from the test's game state, not from the art.
- If another file wraps the interior builds after mine, it must rebake too. v34z.js does not rebuild interiors.
