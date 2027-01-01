# Online Shop Simulator

A cozy pixel story game (farm-sim style town, original art) about running a small online shop in a fictional Saigon neighbourhood. Walk around town, enter shops, meet people, make choices, and try to repay the ₫100M your failed café still owes to three people: your friend Duy, Aunt Tư and a loan app. Vietnamese and English.

**Play:** https://online-shop-simulator.vercel.app (mirror: https://claude.ai/artifact/FyDYMvqttQ5UXwMDuQS3uM)

> Learning game. Numbers are simplified. All people, shops, the district and the marketplace are fictional. Law & tax info is current as of 24 Dec 2026 and simplified. Not business, legal, tax or financial advice.

## The game
- **One year, about 40–50 minutes**: 4 chapters × 3 months, starting in May. Year 2 is optional free play.
- **Each month is one playable day**: a morning plan (price, ads, sales), then 6 time slots to spend around town, then the month result.
- **Real shop maths underneath**: platform fees, tax, cost of goods, returns, ads and ROAS, stock, bulk prices, payout delay, holidays.
- **People and drama**: a mentor, a rival seller with her own past, a supplier, a courier, a best friend you can hire, a livestreamer and a first loyal customer. Choices change friendships, the rival track and the ending.
- **7 endings** and many mini-games (packing, delivery, photo shoot, SEO title, livestream, stock check).
- **Live orders and competition** (v2.1): orders arrive during the day, a courier cut-off, buyer chats and problems to handle, and a search page that shows your rank against other shops.
- Stock from the wholesale market (instant) or online suppliers on your laptop (brand distributor or international wholesale: cheaper, arrives next month, minimum orders, defects).
- Works on phone (tap to walk, drag for joystick, 🏃 run ×3) and desktop (WASD/arrows, Shift to run, E to interact). ? opens a bullet-point guide.

## Tech
One self-contained `index.html` (no server, no dependencies at runtime). Browser storage is used only for the save game and settings.

| File | What it is |
|---|---|
| `src.html` | Page shell and UI styles |
| `art.js` | Procedural pixel art: characters, portraits, tiles, town and interiors |
| `world.js` | Camera, rendering, doors between maps, movement, input |
| `text_base.js` | Base UI text in Vietnamese and English |
| `engine1.js` | Shop economics engine (demand, fees, stock, ads, events) |
| `game.js` | Game logic: day actions, story beats, month results, endings |
| `story_text.js` | Story text in Vietnamese and English |
| `mini.js` | Mini-games |
| `audio1.js` | Generative music and sound effects (Web Audio) |
| `port2.js` | 64×64 portraits with expressions |
| `life3.js` | Swimming, traffic, motorbike, food cart, rent lot, energy boosts, phone |
| `juice.js` | Game feel: coin bursts, cash ticker, shake, emote bubbles, dust, month-end tally |
| `rush.js` | Rush Hour mini-game (live buyers, price reactions, chat, haggling, COD checks) |
| `extra.js` | Mailbox letters and shop upgrades |
| `v21t.js`, `v21.js`, `v21ui.js`, `v21w.js` | v2.1: texts, live orders + competition engine, Seller Hub / search / forum / wallet UI, world life |
| `v22art.js` | v2.2 art: Saigon facades + sign lettering, risograph UI theme, character animation |
| `v22life.js` | v2.3 town life: townspeople at work with props; hand-drawn 10×10 pixel icons that replace emoji in menus and the phone |
| `v30week.js` | v3.0 weekly days: 1 in-game day = 1 week (or half a month / a month, set in Settings); weekly pickups, week cards, weather per week |
| `v30ops.js` | v3.0 operations penalty points: weekly posting, grace week, 5 tiers, appeals with evidence, quarterly reset, quiet traffic drops |
| `v30people.js` | v3.0 people moments: 40 weekly scenes with Tùng, Bà Sáu, Minh, family and creators, each with a cost and some with a follow-up |
| `v30wx.js` | v3.0 weather and logistics: rainy-season pickups, storms in buyers' provinces with or without a platform bulletin, street floods with vacation / pre-order choices |
| `v30flash.js` | v3.0 flash sale slots: registration, honest review (price vs lowest of last 4 weeks, tier, stock, quota), quiet slots, live countdown |
| `v30phone.js` | v3.0 phone: buyer avatars, short-video feed, photo gallery, and the monthly newspaper Báo Chợ Phiên rendered as a shareable image |
| `v31.js` | v3.1: the player lies down in bed to sleep (with a fade to night), a jump-rope scene with turning rope and a playable jump-rope mini-game, taller 5×7 hand-painted shop signs with icons |
| `v32.js` | v3.2: readable text boxes, phone badge + ring + toast for new email, forum replies and Seller Hub tasks, mini-game "quick finish" (after 3 plays) and "hire someone" options; mini-games render at 4× for crisp text |
| `v33text.js` | v3.3 Phố Mới voices (post office, ATM, phone shop, mart, petrol, apartments, express buyers, street) and a much bigger newspaper pool |
| `v33map.js` | v3.3 the town grows from 46 to 80 tiles: main road east, avenue, south road, coast, 4 new locals, traffic across the full width |
| `v33mech.js` | v3.3 shop gameplay in Phố Mới: post-office self drop-off, ATM payout, phone lens for product photos, mart coffee, bike fuel and petrol, express deliveries to the apartments |
| `v33art.js` | v3.3 Phố Mới artwork: shops with signboards, petrol station, 6-floor apartments, crosswalks, traffic lights, power poles, park, coast |
| `v33z.js` | v3.3 integration: rebuild the town once, pixel icons for new symbols, phone layout fixes |
| `v34anim.js` | v3.4 butterfly-stroke swimming, detailed boats at a realistic size (fishing boats, a sail junk, ferries, basket boats) with chibi crews, pet sprite fix |
| `v34int.js` | v3.4 detailed interiors for the room, market, café, warehouse and studio, with small animations |
| `v34art.js` | v3.4 storefronts and signs follow the language (GIỮ XE → PARKING…), new sign glyphs, parking lot and bike fixes |
| `v34market.js` | v3.4 Promos tab in the Seller Hub (Shopee/TikTok-style): Freeship+, coin cashback, follower and min-spend vouchers, bundle and add-on deals, followers, affiliate creators |
| `v34global.js` | v3.4 Global tab (Amazon/eBay-style): Buy Now Box, Platform Warehouse (fulfilled by the platform), best offers, money-back claims, selling abroad, Top Seller |
| `v34z.js` | v3.4 integration: rebuild the town once after all v3.4 files load |
| `v35flow.js` | v3.5 first-week flow: no plan before the shop exists, no orders before listing, week wording and quest fixes, toasts that don't cover buttons, pickup numbers that add up, stock bought vs other cash, a clock that never turns back |
| `v35mini.js` | v3.5 mini-game feedback: true SEO tips, a highlighted livestream target and no repeated comments, a blinking host, photo focus brackets and the home lighting cap explained |
| `v35stock.js` | v3.5 live stock per product (HUD 📦 list, Bà Sáu, Seller Hub), stock-outs only when a product really runs out, ~28% of missed buyers wait for a restock, pushing an empty bike, roadside bottle-fuel stalls |
| `v35ads.js` | v3.5 ads centre: custom budget up to 10× with a live estimate, Search / Discovery / Auto (target ROAS), product focus, mid-month top-up or cut with a learning phase, ads by product in the month report |
| `v21ads.js` | Ad placements (H5 Games Ads / AdMob), off by default |
| `fonts.css` | Embedded fonts (VT323, Baloo 2) |
| `build.py` | Joins everything into `index.html` |
| `sim1.js` | Headless balance simulator (`node sim1.js`) |

## Build
```bash
python3 build.py        # writes index.html
```

## Deploy (Vercel, free)
1. Push this folder to a public GitHub repo.
2. In Vercel: **Add New → Project →** import the repo.
3. Framework preset: **Other**. No build command, output directory `.` (root).
4. Deploy. `index.html` is served as the home page.

## Credits
- Fonts: VT323 (Peter Hull) and Baloo 2 (Ek Type), SIL Open Font License.
- Built by Phat Nguyen with Claude.

## Install and stats
- **Install as an app:** open the live link on a phone and choose "Add to Home Screen". It runs full screen and works offline (`manifest.webmanifest`, `sw.js`, icons).
- **Play stats:** Vercel Web Analytics (cookieless). The game also sends anonymous events: start, month reached, mini-games, ending.

## Growing the shop (v1.3)
Three seller tiers from the earlier planning game, now inside the story:
- **Small seller** (start): pack yourself, fixed costs ₫3M/month, up to 3 products
- **Small business**: rent the storeroom lot, Út packs ~1,500 orders/month, fixed ₫20M/month, ×2.2 reach, up to 6 products
- **Brand**: start a company (₫80M), ops team packs ~5,000/month, fixed ₫50M/month; apply for the **Mall** on the laptop (rating ≥ 75, ≤ 2 penalty points, 4 products, no goods of unclear origin in 6 months): ×1.5 visibility, +2% fees, 50% return shipping, lose the badge after two months of many late orders
- Khải shows a before/after card with the break-even orders. Before Tết the cash bar includes the ₫100M loan
- `sim2.js` compares staying small vs upgrading at different months

## v1.4 (playtest round 1)
- Pick your category at the start: Beauty, Fashion, Pet or Home living
- Skills you level up by practice or online courses; price quick-picks and per-product promotions; open new products from the laptop
- Pause menu, walk/×2/×3 running, door prompts, clearer packing, limited Khải plans, friend cards, joint bulk buying with Vy
- More detailed home, shops and town; new mini-games: Box Stack and Coin Flap (café arcade)

## v1.5
- Business report on the laptop (revenue & profit, where money went, ads vs break-even, table) and a customer view of your shop
- Year recap with 3 lessons from your own numbers and a shareable image card
- Living town: townsfolk with real shopper habits, a cat, birds, rain, Mid-Autumn, Christmas and Tết decorations
- 18 achievements (☰ menu), footstep sounds; fixed spots where the character could get stuck

## v1.6 "Feel & Life"
- **Rush Hour** (laptop): a live evening where buyers react to your price (😍 🙂 😐 😠), ask questions, haggle, or place suspicious cash-on-delivery orders. Ends with a price-reaction summary that teaches price sensitivity
- **Animated month-end tally** with count-up, profit stamp, coins or shake, and "new record" badges
- **Game feel**: coins fly to the wallet, cash ticker, emote bubbles (♥ when friendship grows), running dust, pop-in panels, drifting title screen
- **Mailbox** outside your home: letters from Mom, friends, Aunt Tư and the marketplace, some with small gifts
- **Shop upgrades**: ring light, packing table, stock shelf and label printer appear in your room and give small effects
- 3 new achievements (21 in total)
- Design references and gap analysis: see the project doc `oss-reference-games.md`

## v1.7 "Town Life"
- Swim in the pond (half speed, ripples), smoother townsfolk walking
- Street traffic (motorbikes, delivery bikes, vans; right-hand lanes) and your own rideable motorbike
- The "For rent" lot is now a listing that shows what renting a storeroom means and what you still need
- New 64×64 portraits with 4 expressions, more hairstyles and outfits; matching sprite details
- Energy boosts: coffee, bánh mì cart, nap, swimming, games (max +1 time slot a day)
- 📱 Phone: calls, email, games, shop, report, bank, market prices, weather, music
- Review report: `docs/REPORT-v1.7.md`

## v1.8 "Real Debts"
- New premise: a failed café, three lenders with different terms (friend, family, a loan app with 2%/month interest) and a Debt book in the phone
- 40-second intro cutscene (auto-advance, skip)
- Story beats from real seller stories (anonymized): the ₫3,000 per-order fee, a review from a buyer who didn't read the instructions, a swapped return parcel, the discount hangover after a big sale
- Law & tax: ID verification, product-origin check, VAT back to 10% from January, the yearly revenue notice to reclaim the 1.5% withheld, and a dated news app with sources
- Auto play: auto-advance dialogue, "let the day play itself", live town behind the title screen
- Anonymous in-game feedback and a `?playtest=1` mode for observed playtests (`docs/PLAYTEST.md`)
- Blinking characters, pond sparkles, seasonal leaves and petals, lamp flicker
- Design: `docs/DESIGN-v1.8.md` · Review report: `docs/REPORT-v1.8.md`

## v1.9 "Coastal Village"
- The town now reaches a beach: sand, a swimmable sea, palm trees, basket boats, a coconut stall. The bike is faster and worth riding
- More detail outside: power poles and wires, laundry, road markings, garden beds, bigger parked scooters, light shading on every townsperson, nón lá hats
- Two cats and three dogs that wander, sleep, follow you and can be petted
- Riders steer around people standing in the lane instead of jamming
- New phone shop page and product page (sold count, stars, reviews that follow your game), a store name you choose on day 1, pixel news headers, a detailed weather app
- Character look options (skin, hair, colours, top, trousers or skirt) and Easy / Normal / Hard
- End the game early from the menu; monthly profit now includes interest and tax lines, matching the yearly totals
- English mode shows Vietnamese names without tone marks
- Review report: `docs/REPORT-v1.9.md`

## v2.0 "Coconut Isle"
- Bigger town: an east district with a photo studio, a night market for trend surveys, a park, and a ferry pier
- Coconut Isle: a craft co-op with an exclusive product for your category, a lighthouse photo spot, hidden shells, crabs
- Shop work you play: photo shoot, SEO title builder, interactive livestream, stock check on a conveyor
- A "Today" board that walks you to the next task, a grouped laptop menu, a wardrobe mirror
- Calmer, smoother traffic; prettier buildings
- New title screen, setup page, settings (music, sound, auto dialogue, text size, walking speed)
- Review report: `docs/REPORT-v2.0.md`

## v2.1 "Real Operations"
- Live orders during the day: a ticker, a "to pack" counter, a courier pickup in the late afternoon, and 10 kinds of things to handle (buyer chats, risky COD, express orders, returns, fake orders, wholesale enquiries…)
- Seller metrics (chat response, late shipments, cancellations, rank) change how many buyers you get; a Trusted Shop badge
- Marketplace search: your rank against fictional local shops, overseas sellers, brand Mall stores and distributors, with sponsored slots, "why am I #N?" and monthly market events
- Shop wallet: on the way → held by the platform → bank, safe-to-spend, early payout, last month's cash flow
- Seller Forum (ask questions, help newbies, spot scams) and an account manager once your shop grows
- More life in town: boats, gulls, kites, a bánh mì cart, park life, weddings, fireflies, fireworks, dolphins
- Fixes from the Gemini v2.0 review: see `docs/REPORT-v2.1.md`
- v2.2 art pass: Saigon tube-house shopfronts with hand-painted signboards, patterned pavement tiles, risograph-style UI, step bounce / breathing / squash animation, bouncing traffic; fixes from the Gemini v2.1 review
- v2.3 town life: five townspeople with jobs and props (sweeping, loading a delivery bike, cooking at a stall, reading the paper, watering plants) that follow the time of day; 60+ pixel icons replace emoji across the UI (the emoji stays in the text, so copy and search still work)
- v3.5 "Gemini review fixes": Promos follows Vietnam 2026 (co-funded voucher 70/30, Voucher Xtra 4% up to ₫50k; Freeship+ and Hoàn Xu+ removed), SIP-style cross-border (no monthly fee, VND payout), a Buy Now Box only for catalog goods, warehouse pick-and-pack, first-week flow and mini-game feedback fixes, chibi boat crews with two arms, live stock per product, fuel you can run out of, and a real ads centre. Reports in `docs/team/*35.md`
- v3.4 "A huge update": a team of agents (art lead, animator, interior designer, two mechanics engineers, code reviewer, QA). English storefronts, butterfly swimming, realistic boats, fixed pets, detailed interiors, a Promos tab (Shopee/TikTok-style programs) and a Global tab (Amazon/eBay-style programs). Reports in `docs/team/*34.md`
- v3.3 "Phố Mới": built by a team of agents (map, mechanics, art, content, code review, QA; reports in `docs/team/`). Plus the reviewer's 19 bug fixes and Gemini's skip/hire rebalance (hiring now buys back time)
- v3.0 "A real seller's year": 1 day = 1 week by default (pace setting in Settings), penalty points with appeals, 40 people moments, rainy season / storms / street floods, flash sale slots, the monthly newspaper, short-video and photo apps. Seller research notes in `docs/oss-seller-research.md`, Play listing and closed-test checklist in `docs/STORE.md`
- New pixel-art app icon and favicon; ad placements ready but off (see `docs/ADS.md`, preview with `?adtest=1`)
