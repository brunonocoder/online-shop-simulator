# Content writer report (v33text.js)

## What I did
- `phoMoiChat(id)` returns a random variant (1–3 lines) in the current `LANG`. It returns `[]` for an unknown id, so callers can fall back with `(phoMoiChat(id)||[]).length?…:fallback`. The data is built on the first call, using function declarations only, so load order doesn't matter.
- Ids, with 5–6 variants each in VI and EN (same count in both):
  - `clerk` (Chị Thu)
  - `atm` (the bank guard calls the player "con")
  - `phone` (Anh Tuấn)
  - `cashier` (uses "mình", gender-neutral)
  - `pump`
  - `security` (Chú Hai)
  - `express_ask`: every variant has `{p}` and `{t}`. **The mechanics engineer must replace them**, e.g. `.map(s=>s.replace('{p}',name).replace('{t}',75))`.
  - `express_ok`
  - `express_fail`
  - `street`
  - Lines are spoken text with no quote marks. All are 140 characters or fewer. The chat makes no money promises.
- **Newspaper:** `paperData` is wrapped, and each month's picks are fixed by `hsh('bcp…',G.month)`. VI and EN share the same indexes, so switching language shows the same story. The output shape is unchanged.
  - **Platform news:** 40 items. In a sale month (`CAMP`), `mk[0]` keeps the original sale notice. The original items stay in the pool.
  - **Neighbourhood:** 30 items covering the post office, mart, petrol station, apartments, avenue traffic, the bank and the phone shop. Last month's people-event story (`S.pmLog`) still takes the first slot.
  - **Q&A:** 15 pairs. **Classifieds:** 20 ads, two per issue.
  - **Lead stories:** 12 templates, each with a condition: profit, a profit streak of 3 or more, top-10 rank, rank above 10, sales up 10% or more, sales down, a loss, zero sales, a sale month, the first profit, Phố Mới buzz, and a neutral fallback. The original lead stays as one option.
  - Seasonal items only appear in their months: rain (May–Nov), back to school (Aug–Sep), mid-autumn (Sep), and Tết/gifts (Nov or Dec–Feb).
  - All items are fictional, with no real brands.
  - The wrapper is in a try/catch, so on an error the original paper is returned.

## Tests
`python3 /home/claude/tests/t33_text.py` (runs against `/tmp/text.html`) passes 138 checks with 0 failures.
- **Chat:** every variant of every id in both languages has no undefined or empty lines, has 1–3 lines and is 140 characters or fewer. `{p}` and `{t}` are present in `express_ask`.
- **Paper:**
  - Months 2–13 in both languages: the shape is right, with no undefined, NaN or null, and no duplicate items in a column.
  - Leads and neighbourhood items vary across the 12 months.
  - Layout: every `fillText` is hooked and checked for all months, in both languages, with a 16-character and a 31-character shop name. All text stays within x 10..350 and y ≤ 618. The street photo still shrinks to fit the leftover space.
- Screenshots: `shots/paper_vi.png` and `shots/paper_en.png`. The text fits, and the photo is still shown.

## Notes / for others
- **Already in the game, not from this work:** the EN render shows Vietnamese names without diacritics ("Tiem Nho Cua May", "Thang 2"). The game seems to strip diacritics when the language is EN.
- **Map/art:** the neighbourhood and Q&A items mention the pocket park benches, the south road, the "left lift" and the 10th floor of the apartments. These are flavour text only.
