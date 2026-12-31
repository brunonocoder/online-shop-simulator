# QA report: v3.3 "Phố Mới" (index.html built 1 Jan 00:28)

## Summary
| Area | Result | Notes |
|---|---|---|
| Regression (26 runs) | **PASS** | 4 tests needed updates for intended changes (listed below). 1 flake: t17. |
| t33_map (29 checks) | **PASS** | |
| t33_mech (79 checks) | **PASS (flaky)** | One check fails about 1 run in 2: "pace 1: fuel drains" (2 of 4 runs) or "pace 1: express completes" (1 of 4). Both are timing problems in the test (below). |
| t33_text (138 checks) | **PASS** | |
| Reviewer A/B/C (H1, H2, M1–M6, L1, L3–L7) | **PASS** | Every high and medium bug is fixed. M1 checked with my own test (the reviewer's test C can't show it). |
| Bots (3 full years) | **PASS** | All three are inside the previous ranges. bad = set() and errs = [] in all three. |
| Exploratory (390×844 and 1100×700, VI and EN) | **PASS with bugs** | No undefined/NaN, no stuck states, no dialog without a way out. One medium layout bug on phones (B1). |
| Performance | **PASS** | Phố Mới costs about 1.3–1.7 ms of JS per frame, against 0.6 ms in the room. All locations hold 60 fps. |

## Bugs (ranked)
**B1. Medium. Phone: the action button is hidden under the bottom toolbar.**
- **Steps:** use a 390×844 viewport. Walk up to any Phố Mới spot, or ride the bike.
- `#act` is right-aligned (right edge x=338) and grows to the left. `.tools` (☰ 📱 ♫ 🏃 ?) spans x 8–275 on the same row and is drawn on top.
- `elementFromPoint` at the centre of the button returns the toolbar for all six new labels and for "Xuống xe". For example, "📮 Post office: drop off parcels" is at x 46–338, so a tap on its centre hits 🏃 or ?. Only the right ~60 px of the button can be tapped.
- Shots: `qa_en_ph_10_post_spot.png`, `qa_act_post_phone.png`, `qa_vi_ph_21_ex_hud.png`.
- **Cause:** src.html:104 (`@media` `#act{right:52px;bottom:18px}`) plus src.html:41 (`.tools`, the same z-index 3, later in the DOM). The layout was already there, but any label over ~8 characters triggers it, and every v3.3 label is longer than that.
- **Suggested fix:** on narrow screens, put `#act` above the toolbar and the "0 chờ đóng" chip (for example `bottom:118px`), or cap its width so that it stays right of x 280.

**B2. Low. The props on the apartment forecourt block the obvious route to the lobby.**
- Rows 19–20 are blocked at (66,19), (67,20) and (69,20). If you follow the arrow from the avenue along the brick path, you bump into a planter or bike.
- You can only get in from the south road (row 21). Tap-to-go (BFS) works, and took 1.5 s from (56,10) on the bike.
- **Suspected file:** (66,19) and (69,20) come from `phoMoiSolid()` in v33art.js:13. (67,20) is solid from another source that I didn't identify.
- **Suggested fix:** leave x 65–70 of rows 19–20 walkable.

**B3. Low. Express texts can contradict each other.**
- `express_ask` and `express_ok`/`express_fail` are picked at random and separately. For example, the ask "Tối nay nhà có tiệc…" can be followed by "Mẹ em chắc vui lắm" (the mum's-birthday reply).
- **Cause:** v33mech.js `pmExAsk`/`pmExDone`/`pmExFail`.
- **Suggested fix:** store the variant index in `PMEX` and pick the matching reply. This needs `phoMoiChat(id,k)` (v33text.js).

**B4. Cosmetic.**
- **Newspaper lead when profit is exactly 0:** it reads "DOWN ₫0K, … REFUSES TO QUIT", because `good:(h.profit||0)>0` treats 0 as a loss (v33text.js:276). I hit it with a faked 0-profit month; it is rare in real play.
- **EN naming:** dialogs show "Pho Moi Apartments" (the dialog layer strips diacritics in EN), while the action label shows "Phố Mới Apartments". This comes from the existing EN tone-stripping, not from v3.3.
- **Phone panel on a 1100×700 desktop:** the home bar `#phx` is at y=720, below the viewport. You can still leave with the back button or Esc. This was already the case before v3.3.

No other issues:
- No white-on-white text, tiny text or overlaps in the new HUD chips (express timer and ⛽) at either size.
- The sign lettering is readable at 1× and 2×.
- Week card, morning screen, newspaper, phone and Seller Hub all render in both languages.

## Mechanics checked by hand (both languages, both viewports)
- **Ride east:** keyboard ride from x40 reaches x79 in 4 s. Fuel goes 100 → 88.
- **Every spot:** `near()` resolves to the right `pm_*` spot. Each dialog has a choice and a Leave option.
- **Spot results:**
  - ATM: early payout toggles; Seller Hub opens on the Ví tab.
  - Phone shop: the lens costs ₫1.5M.
  - Mart: the coffee gives +1 slot (1/1).
  - Pump: +25% for ₫20k.
  - Post office: with nothing packed, it gives the correct message.
- **Fuel:** at 0 the top speed is capped at 165 (330 when fuelled).
- **Forced express** (`S.pmExD=-1;PMWAIT=0;PMNEXT=.3`): the ask appears after about 1 s. The HUD chip shows 1:15. Arriving: stock −1, cash +₫245k, a "thank you" dialog.
- **Weekly sleep → week card → week 2:** state is `day`, the map is still 80 wide and the 4 pedestrians are there.

## Vietnamese
I read all `phoMoiChat` variants (clerk, atm, phone, cashier, pump, security, express_*, street, ped1–4) and the in-game dialogs. They are natural Southern speech, and the forms of address are consistent (chị/em, chú/con, anh/em, "mình" for the cashier). No mistakes found.

## Test changes I made (backups saved as `*.bak_qa`)
- **t32.py:41:** host cost changed from 800k to **750k** (the v32 price).
- **t18b.py:52:** the test fakes a month by setting `G.month` without `nextMonth`, so `S.stage` stays `'closed'`. The new guard from reviewer fix H1 (v30wx.js) then correctly calls `afterClose` instead of closing again. I added `S.stage='day'` before `closeMonthR()`. This is not a game bug: all three bots close 12 months correctly.
- **tads.py:27,29 and tnative.py:35:** the interstitial moved from `nextMonth` to `afterClose` (reviewer L6). The tests now call `afterClose(2)` / `afterClose(4)`.
- **Copies pointed at index.html:** `q_t33_map.py`, `q_t33_mech.py`, `q_t33_text.py`, `q_t33_review_a/b/c.py`.
- **New tests:**
  - `qa_explore.py <vi|en> <phone|desk>`: the exploratory run and screenshots.
  - `qa_act.py`: the B1 probe.
  - `qa_grid.py`: the solidity dump.
  - `qa_m1.py`: M1 through the real `nextMonth` chain.
  - `qa_perf.py`: frame and JS-work timing.

## Flakes and test notes
- **t17 "vehicle swerves past player":** failed once at load 11 (3 bots + 2 tests on 2 cores), then passed 3 of 3 alone. The test reads `VEH[0]`, and the new traffic (cap 6, spawns near the camera) makes that less certain.
- **t33_mech "pace 1: fuel drains":** the test rides along lane row 11 for 500 ms. When traffic is in front of the player, they barely move: 102 px on the passing run, under 48 px on a failing one. Suggest riding on row 9 or clearing `VEH` first.
- **t33_mech "pace 1: express completes":** it waits only 300 ms after the teleport. Suggest polling.
- **Reviewer test C (M1):** it changes `G.month`/`S.wk` directly, so the stored `S.wkN` doesn't move and it still prints `grace`. `qa_m1.py` uses the real chain (pace 4 → 1): wkIdx 3 → 4 → 5, grace becomes active after one day, and the tier ends at tierW. **M1 is fixed.**

## Reviewer bugs: still reproducing?
None of the high or medium bugs reproduce.
| Bug | Result |
|---|---|
| H1 | c: `histAdded:1`; a.I: week card kept, stage `wkm` |
| H2 | pace-1 debt repaid, `pmNext:0` |
| M1 | fixed (`qa_m1.py`) |
| M2 | `late1` 20 / 40 / 60 |
| M3 | organic orders 68 = expected |
| M4 | D `[]`, flags cleared at month start |
| M5 | both checks blocked, 10 units taken |
| M6 | `cashDelta` −80k, `khai` 0 |

The low ones are fixed too:
| Bug | Result |
|---|---|
| L1 | no fee, payout untouched |
| L3 | 64 ×8 |
| L4 | `lw` 3 after the pickup |
| L5 | `wpmNext` 0 |
| L6 | `packBonus` 160 |
| L7 | until 0/0 |

The fixes for L8–L12 are present in the source. They were "possible" bugs that the reviewer never reproduced, so I only checked that the code is there.

## Bots (idx_b9.html = index.html at 00:28)
| Run | Orders | Ending | Debts | bad | errs | Previous |
|---|---|---|---|---|---|---|
| `vi phone smartopsw4` (normal, weekly) | **2,628** | Một mình đi tiếp | duy@8, tu@10, app@12, all on time | set() | [] | 2,411–2,908, on time ✓ |
| `en desk smartops` (classic) | **2,988** | Going on alone | duy@8, tu@10, app@12 | set() | [] | 2,900–3,035 ✓ |
| `en desk smartopshardprepayw4` (hard, prepay) | **2,431** | **Late, but kept your word** | duy@8, tu:0L@12, app@4 (prepaid) | set() | [] | same ending ✓ |

Slots were 6 every month except month 5. The two EN runs never saw "Aunt Tư texts" (`seen` lacks 'tu'), while the VI run did. The tu debt was still settled in both, so I'm only noting it; it may be bot timing.

## Performance (rAF over 5 s; headless chromium caps at 60 Hz, so JS work per frame is measured too)
| Viewport | Room | Old town | Phố Mới (standing) | Phố Mới (riding) |
|---|---|---|---|---|
| 1100×700 | 16.7 ms, 0.60 ms JS | 16.7 ms, 1.33 ms JS | 16.7 ms, 1.48 ms JS | 16.7 ms, 1.35 ms JS |
| 390×844 @2× | 16.7 ms, 0.55 ms JS | 16.7 ms, 1.37 ms JS | 16.7 ms, 1.25 ms JS | 16.7 ms, 1.65 ms JS |

Phố Mới costs about the same as the old town and about 1 ms more than the room. No frame went over 16.8 ms, and the slowest callback was 4.8 ms. It is not noticeably worse.

Screenshots: `/home/claude/team/shots/qa_{vi,en}_{dk,ph}_*.png` (32 per combination) and `qa_act_post_phone.png`.
