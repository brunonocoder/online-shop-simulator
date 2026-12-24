# Online Shop Simulator v1.8 — design doc (24 Dec 2026)

Method: Dark Matter `game-design` framework (5-Component Filter: Clarity, Motivation, Response, Satisfaction, Fit; Numbers Policy A = source-backed, B = starting value with a test, C = measured on this game; assumption labels; playtest scenarios). Decisions from Phat: failed-café debt with 3 lenders; all three kinds of auto play; scope = intro + story, law & tax, feedback tools, art polish.

## 1. New premise and debt (replaces "Aunt Tư lends ₫100M")
**Player goal:** rebuild after a failed café and pay back three people with different terms.
**Rules**
- Backstory: your café closed after 11 months. Selling the lease and equipment left ₫100M cash. You still owe ₫100M.
- Lenders (Sổ nợ, phone → Bank):
  | Lender | Amount | Interest | Due | Pressure |
  |---|---|---|---|---|
  | Cô Tư (family) | ₫40M | 0% | Tết (month 10) | emotional; can delay to end of April once |
  | Duy (friend, ex-café partner) | ₫30M | 0% | month 8 (December, his wedding) | fixed date; delay hurts the friendship |
  | Vay Nhanh (fictional loan app) | ₫30M | 2%/month on the balance, charged at month end | month 12 | late = 5% fee |
- Pay any amount any time from the phone. Teaching point: paying the interest-bearing loan first saves money, but cash in stock can earn more than 2%/month. A real trade-off, no single right answer.
- Due day (morning beat): pay in full, pay part and ask for time, or ask for time.
- Endings: paid every lender by their date = on time (`paid=1`); everything cleared by year end with any delay = late (`paid=2`); otherwise restart.

**5-Component:** Clarity: debt book shows amount, interest, due month; due date flagged 1 month ahead by a phone message. Motivation: endings and friendships depend on it. Response: pay any amount at any time. Satisfaction: stamp + coins + lender reaction when a debt is cleared. Fit: grounded, Vietnamese family/friend lending.

**Numbers**
- 2%/month loan-app rate — B (starting value). Test: a player who never prepays should pay ≈ ₫7M interest a year, enough to notice in the report but not decide the run. If players ignore it, raise to 3%.
- Duy due month 8 — B. Test: the smart bot must be able to pay ₫30M by month 8 in ≥ 50% of runs; if not, move to month 9.
- Split ₫40/30/30M keeps the old total (₫100M) so existing balance still holds — C (bots v1.7.2, 2 runs, 24 Dec: cash at Tết < ₫100M, paid late at year end).

ASSUMPTION: players understand interest from one line of text. IMPACT: the lesson fails. IF WRONG: they never prepay. VALIDATE: watch 3 playtesters; ask "which debt would you pay first?"

## 2. Intro cutscene + story rewrite
- Opening (≈40 s, auto-advance, tap to skip): rainy night, café shutter and "SANG QUÁN" sign; the debt book filling in; Khải's message ("quán anh sống được nhờ bán hạt online"); morning, the small room, laptop opens.
- Rewrite of the premise lines, Khải's first talk, Cô Tư, chapter cards, due-day scenes and endings, with specific details instead of generic lines.
- New scenes from real seller stories (anonymized, all names fictional):
  1. **Discount hangover** (after 11.11): orders drop at full price because buyers waited for vouchers. Khải: depending on deep discounts trains buyers to wait. Mechanic: deep promo (≥15%) two months in a row → next month organic demand −15% at full price (B; test: visible in the report as a dip; if players miss it, show it in the month-end tip).
  2. **₫3,000 per order**: a neighbour seller shows how a small fixed fee per order eats a cheap product's margin; teaches per-order profit.
  3. **Bad review from not reading instructions** + **swapped return parcel**: choose to call the buyer, add an instruction card, or ignore; dispute a swapped return: you win only if you recorded a packing video (new pack-station habit).

## 3. Law & tax layer (data dated 24 Dec 2026; not legal or tax advice)
| Mechanic | Rule in the game | Source / posture |
|---|---|---|
| VAT cut ends | From in-game January (month 9) platform fees rise by 10/8 of their VAT part (fees are quoted VAT-inclusive): factor 1.10/1.08 on the fee rate | A: Resolution 204/2025/QH15 (8% until 31 Dec 2026); Shopee fee tables quoted incl. VAT (BigSeller) |
| Withholding | Platform keeps 1.5% (1% VAT + 0.5% PIT) | A: Decree 117/2025 (already in game) |
| Year-end revenue notice | In January, if May–Dec revenue ≤ ₫1B: file the notice at the laptop (1 slot) → refund of the 1.5% withheld arrives next month. Not filed by end of February → reminder; filing late costs a ₫1M fine (B) | A: Decree 68/2026 amended by 141/2026 (≤ ₫1B exempt), notice deadline 1 Feb (fastca, 21 Nov 2026). Fine size B |
| Identity check | Month 2: verify ID at the laptop (0 slots) within the month, else visibility −20% until done | B; inspired by CCCD re-verification for cross-border sellers (BigSeller, Dec 2026) |
| Origin documents | Month 4: platform asks for proof of origin for your category. Pass if you ever bought from the distributor (invoice); else one product is limited for a month and you learn why invoices matter | B |
| Marketplace news app | Dated real-world items with source names, shown as "Ngoài đời thật" next to fictional in-game events | A per item |

## 4. Auto play
- **Auto-advance dialogue:** toggle ⏩ in the dialogue box; reading time = 1.2 s + 45 ms per character (B; test: playtesters don't press Next early more than half the time).
- **Autopilot day:** in the morning plan (from month 2), "⏭ Để ngày tự chạy": the character walks and does: restock at Bà Sáu if stock < expected orders (last month × 1.15), list once, one video, pack until capacity ≥ expected, spend leftover slots on videos, then sleep. It uses the plain actions only (no mini-games, no Rush Hour), so it earns fewer bonuses than careful play. A ⏹ button stops it. Price and ads stay as you planned.
- **Title demo:** the live town (walkers, traffic, cat) runs behind the title screen.

## 5. Feedback tools
- Anonymous survey (☰ menu any time + after the year recap): fun 1–5, learned something new, most confusing part, would you recommend, optional text. Sent to a Tally form with hidden fields (month reached, ending, orders, language, device). Until the form URL is set, answers can be copied.
- Playtest guide doc (observation over opinions).

## 6. Polish
Blinking characters, pond sparkles, chimney smoke, falling leaves (Aug–Nov) and petals (Jan–Feb), lamp flicker.

## Playtest scenarios (v1.8)
1. New player: can they tell which debt costs interest without being told? 2. Stress: pay ₫0, pay more than cash, pay on the due morning with 0 slots. 3. Skill: does prepaying the loan app beat holding cash? 4. Abuse: autopilot every day — does it beat a careful player? (It shouldn't: 50% mini-game effect, no Rush Hour.) 5. Readability: can an observer explain why fees rose in January?

## Implementation notes (shipped 24 Dec 2026)
- Debt: `S.debts` {duy, tu, app}; `owed(k)`, `payDebt`, `dueScene`, `debtBeat`, `debtSettle` in v18.js. Interest is added to the app balance at each month close (not to cash) and shown in the month report. Old saves migrate to one ₫100M debt to Cô Tư.
- Delays: Duy → Tết (−1♥), Tư → end of April, app → 5% late fee. A delayed lender counts as late; the year-end auto-payment also counts as late. On-time endings need every lender paid by their date.
- Law & tax: `G.vatF` (fees ×1.10/1.08 from month 9), `G.ordFee` (₫3,000 from month 4, +₫300 with instruction cards), calendar-year revenue in `S.taxY`; filing at the laptop (1 slot) in Jan–Apr; refund at that month's close; ₫1M late fine if not filed in January (B). Engine no longer auto-refunds in story mode.
- E-commerce Law check: Law 122/2025/QH15 was passed on 10 Dec **2025** and took effect on 1 Jul 2026 (the brief's "Dec 10, 2026" was a year off).
- Real-story beats: ID check (m2), ₫3k fee story (m4, Anh Hai), instruction-review + packing-video tip (m6), origin check (m7), Vy's discount hangover (m8, −15% if 2+ months of ≥15% discounts), swapped return (m11).
- Feedback: survey (☰ menu and ending card), copy fallback + GitHub issue link, `FEEDBACK_URL` for a Tally form; `?playtest=1` logs behaviour to localStorage and shows a stats table in ☰. Guide: claude/oss-playtest-guide.md.
