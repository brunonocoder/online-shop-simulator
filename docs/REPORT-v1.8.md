# Online Shop Simulator v1.8: review report

Date: 24 Dec 2026. Built on v1.7.2 (commit 531db75). New code is in `v18.js`, with small hooks in `game.js`, `life3.js`, `world.js`, `engine1.js` and text changes in `text_base.js`, `story_text.js`, `extra.js`.
Design doc: `oss-v1.8-design.md` (5-Component Filter, numbers marked A = source-backed, B = starting value to tune, C = measured). Playtest guide: `docs/PLAYTEST.md`.

## 1. What changed
| Area | Change | Where |
|---|---|---|
| Premise | Your café closed after 11 months. You start with ₫100M from selling the lease and owe ₫100M to 3 lenders | cutscene, `T.intro` |
| Debt | Duy (friend) ₫30M due December; Cô Tư ₫40M due Tết; Vay Nhanh app ₫30M at 2%/month due April. Debt book in the phone (Bank app) with pay ₫5M / ₫10M / all. Due-day scenes: pay all, pay part + ask for time, or ask for time | `v18.js` debt section, `dueScene`, `debtBeat`, `debtBook` |
| Endings | On-time endings need every lender paid by their date. A delay or the year-end auto-payment counts as late | `endKey` → `debtSettle` |
| Intro | ≈40 s pixel cutscene: café shutter in the rain, ledger, Khải's message, sunrise. Auto-advance, tap for next line, skip | `cutscene` |
| Real-story beats | ID check (law), ₫3,000/order fee (Anh Hai), 2★ review from a buyer who didn't read the instructions + packing-video tip (Tùng), product-origin check, Vy's discount hangover, swapped return parcel | `storyBeat18` |
| Law & tax | VAT back to 10% from January: fees ×1.10/1.08. Calendar-year revenue; file the revenue notice at the laptop to get the 1.5% back if ≤ ₫1B; ₫1M late fine if not filed in January. News app with 5 dated real items + "current as of 24/12/2026, not legal or tax advice" | `v18MonthEnd`, `v18Lap`, `newsApp`, engine `unit()` |
| Auto play | ⏩ auto-advance in every dialogue (saved); ⏭ autopilot day from month 2 (walks, restocks, lists, films, packs, sleeps; ⏹ to stop); title screen shows the live town | `autoHook`, `autoDay`, `demoStart` |
| Feedback | Anonymous survey (☰ and ending card), copy fallback + GitHub issue link, optional Tally `FEEDBACK_URL`; `?playtest=1` logs behaviour and shows a stats table | `survey`, `ptLog`, `ptPanel` |
| Polish | Blinking characters, pond sparkles, leaves (Nov–Dec) and yellow petals (Jan–Feb), lamp flicker | `blink18`, `drawFX18`, `lampF` |

## 2. Sources for real-world facts (posture A)
- Resolution 204/2025/QH15: VAT 8% until 31 Dec 2026; back to 10% from 1 Jan 2027 unless extended (VOV, 21 Dec 2026; einvoice.vn, 17 Dec 2026).
- Decree 117/2025/ND-CP: platforms withhold 1% VAT + 0.5% PIT for household sellers (from 1 Jul 2025).
- Decree 68/2026 amended by 141/2026: households with revenue ≤ ₫1B/year pay no VAT/PIT; revenue notice by 1 Feb 2027.
- Law 122/2025/QH15 on E-commerce: passed 10 Dec 2025, in force 1 Jul 2026; platforms must identify sellers.
- ₫3,000 per-order infrastructure fee and its effect on cheap products: Đại biểu Nhân dân (Jun 2025), VnExpress (Mar 2025). Stories anonymized; all names fictional.

## 3. Starting values to tune (posture B)
| Value | Now | Test | If wrong |
|---|---|---|---|
| Loan app interest | 2%/month on balance | does anyone prepay it? | raise to 3% or show it every month |
| Duy due | month 8 (Dec) | smart bot pays on time in ≥ 50% of runs | move to month 9 |
| Late fee (app) | 5% of balance | — | — |
| Discount hangover | −15% organic for 1 month after 2+ months of ≥ 15% discount | visible in the report | show in Khải's tip |
| ID not verified | −20% organic until verified | — | — |
| Instruction card | +₫300/order, returns ×0.9 | — | — |
| Tax late fine | ₫1M (simplified, labelled in game) | — | — |
| Autopilot | plain actions, no mini-games | careful play should beat it | cut autopilot to 1 video |

## 4. Tests run
- New: `t18a` (debt: 3 lenders, pay, interest, Duy delay, Tết, app late fee, ending, old-save migration), `t18b` (ID check, ₫3k fee, review + card, origin, hangover, tax year, VAT, filing, refund, swap, news), `t18c` (title demo, cutscene auto + skip, auto dialogue, autopilot full day, survey, playtest stats). VI + EN, desktop + phone: 0 failed, 0 page errors.
- Old suites updated to skip the cutscene: t172, t17 (vi phone, en desk), t17b, t16, tb1, tb2 (vi life, en fashion), ttier, t113: 0 failed.
- Full-year bots: see section 6.

## 5. Questions for the reviewer
1. Code: any path where `S.debts` is missing (old saves, Year 2) and `owed()` is called unsafely?
2. Can a player get stuck in a due-day scene with no enabled choice?
3. Is the calendar tax year right: May–Dec counted, closed at December's month close, refund at the close of the filing month?
4. Autopilot: any case where `apWalk` never calls back (it has a 15 s fallback)?
5. Vietnamese wording of the new lines (Duy's voice "tui", Cô Tư, Vy "chị–em", app messages, news app).
6. Is the law & tax layer accurate enough for a game, and clear that it is simplified?
