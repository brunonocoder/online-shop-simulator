# Online Shop Simulator v1.9: review report

Date: 24 Dec 2026. Built on v1.8. New code is in `v19.js`, with small hooks in `game.js`, `world.js`, `art.js`, `v18.js`, `text_base.js`.

## 1. What changed
| Area | Change | Where |
|---|---|---|
| Coastal village | Town grows from 32×24 to 32×34 tiles. The pond is now a vegetable garden. South of the hedge: a beach (sand tiles), the sea (swimmable), palm trees, basket boats, nets, umbrellas, a coconut stall (+1 slot boost, ₫15k), shore foam and drifting boats | `buildTown`, `paintGround` case `'s'`, `coastSetup`, `drawSea19` |
| Town detail | Power poles with tangled wires, laundry line, road centre dashes, zebra crossing, cracks and oil spots, pebbles and flowers on grass, bigger parked scooters | `coastSetup`, `moto` |
| Townsfolk | Soft top-left light on every sprite, nón lá hats on two walkers | `frames19`, `lightPass`, `nonla` |
| Pets | 2 cats and 3 dogs with their own sprites (walk, sit, sleep), home areas, dogs follow you a bit, petting with a heart and a line | `PETS`, `petsUpdate`, `drawPet`, `petItem` |
| Traffic | Vehicles redrawn at 38×34 so riders match people. Riders steer around a person, pet or cat in the lane (0.35 s, 14 px swerve) instead of stopping. Your bike: top speed 330 (was 210), faster acceleration | `vehSprite`, `trafficUpdate`, `world.js update` |
| Phone shop | Shopper-view shop page (banner, stats, vouchers, tabs, product grid with pixel product art) and a product page (price, sold, stars, stock, shipping, description, rating bars, reviews). Reviews come from the shop rating and from story events (Ms Hằng, the 2★ instruction review, fake 1★ storm) | `shopView`, `productPage`, `reviewsOf`, `prodIcon` |
| Store name | Asked on day 1 with 3 ideas, can be renamed in the Shop app, used everywhere the shop name appears | `shopNameAsk`, `storyBeat19` |
| News | Pixel header image for each news item | `newsArt` |
| Weather | Temperature now, high/low, feels like, humidity, rain chance, wind, UV, 6 time slots, 5-day forecast, tips for your category. HCMC climate averages, simplified | `wxApp`, `WXC` |
| English | Vietnamese tone marks removed in English mode (DOM text and canvas text) | `deTone`, MutationObserver, `fillText` patch |
| Character | Skin, hair style, hair colour, top, top colour, trousers or skirt; live sprite and portrait preview | `lookPanel`, `customLook`, `applyMe` |
| Difficulty | Easy / Normal / Hard: start cash, loan app interest, late fee, buyer demand, Khải's plans, Duy's due month (see table) | `DIFFS`, `diffApply` |
| End early | ☰ → 🏁 End the game now: cash pays what is still owed, then the ending (marked "Ended early") | `endNow` |
| Finance consistency | Monthly profit now includes loan interest, tax refund/fine, supplier rebates, Linh's 10% cut and fake-order losses, and the same number goes into the yearly totals | `closeMonthR` |
| Text size | Cutscene captions and the controls hint are larger | CSS |

## 2. Difficulty (starting values, measured with bots)
| | Easy | Normal | Hard |
|---|---|---|---|
| Start cash | ₫130M | ₫100M | ₫95M |
| Loan app interest | 1%/month | 2% | 3% |
| Late fee | 3% | 5% | 10% |
| Buyer demand | +15% | — | −7% |
| Khải's plans | 8 | 4 | 2 |
| Duy due | January | December | December |

Bot results (full year, 24 Dec 2026):
| Bot | Difficulty | Orders | Ending |
|---|---|---|---|
| Basic (restock only, no actions) | Easy | 1,050 | Going on alone (all paid on time) |
| Basic | Normal | 803 | Start again |
| Smart | Normal | 2,832 | Going on alone |
| Smart, never prepays the loan app | Hard | 2,423 | Start again (₫0.4M short, ₫12.2M interest) |
| Smart, prepays the loan app from month 4 | Hard | about 2,400 | Late, but kept your word (₫2.8M interest, Tư paid late) |

Hard is winnable, and the debt order decides the outcome.

## 3. Questions for the reviewer
1. `trafficUpdate`: can two vehicles swerve into each other, or swerve off the road?
2. `deTone`: any text that should keep its tone marks in English (for example the language button)?
3. Pets cross the road: is the swerve enough, or should pets avoid the lanes?
4. Product page: do the review stars and the rating bars look believable at low and high ratings?
5. Is the town map change (34 rows) safe for old saves (player position, bike position)?
