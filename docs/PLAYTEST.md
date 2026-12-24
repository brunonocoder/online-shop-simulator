# Online Shop Simulator: playtest guide (v1.8, 24 Dec 2026)

People who like you will say "hay mà" even when they got lost. So **watch what they do, and use what they say only as a second source.**

## 1. Who to test with
- 3–5 people who have **never sold online**, plus 1–2 small sellers. Strangers or friends-of-friends are better than close friends.
- 5 people is enough to find most big problems. Test, fix, then test 5 new people.

## 2. Setup (10 minutes)
- Use the link with `?playtest=1` at the end (for example `.../?playtest=1`). The phone records behaviour on that device only: time per month, idle moments, help and phone opens, cutscene skips, first action time, autopilot use.
- Use the tester's own phone if you can. Ask before you record the screen.
- Clear old stats first: ☰ → 📋 Playtest stats → Clear.

## 3. What to say (and not say)
Say once, then stay quiet:
> "Mình đang thử game, không phải thử bạn. Khi chơi bạn cứ nói to điều bạn đang nghĩ: đang tìm gì, thấy gì lạ. Mình sẽ không giúp, vì mình cần biết chỗ nào game chưa rõ."

- Don't explain rules, don't point at the screen, don't say "đúng rồi".
- If they ask "giờ làm gì?", answer: "Bạn nghĩ nên làm gì?"
- If they stay stuck for 2 minutes, note it, then help with one hint.

## 4. What to write down
| Time | What they did | What they said | Your note (stuck? surprised? bored?) |
|---|---|---|---|
| | | | |

Also watch their face and hands: leaning in, sighing, tapping the same spot again and again, skipping text quickly.

## 5. Questions after the game (5 minutes)
These check understanding without leading:
1. "Kể lại game này cho một người bạn chưa chơi." (Can they explain the goal?)
2. "Bạn trả khoản nợ nào trước? Vì sao?" (Did the interest lesson land?)
3. "Vì sao tháng 1 phí sàn tăng?" (Did the VAT news make sense?)
4. "Lúc nào bạn thấy chán nhất?"
5. "Có muốn chơi tiếp tháng sau không?" (Watch the answer and the face.)

Then ask them to fill in the in-game survey (☰ → 💬 Góp ý). It is anonymous.

## 6. Numbers to read from 📋 Playtest stats
| Stat | Warning sign | Likely fix |
|---|---|---|
| minPerMonth | > 6 min | too many dialogues or walking; shorten |
| idle45s | ≥ 2 per run | the next goal is unclear: check the quest marker and text |
| help | ≥ 2 opens in month 1 | first-day tutorial is not enough |
| cutsceneSkipped | most skip at scene 1 | cut the intro to 2 scenes |
| firstActionSec | > 90 s | first goal is not visible |
| autoDay | used every month | days feel like chores: add variety or cut steps |

## 7. Decision rules
- The same problem for **2 of 5** testers → fix it before the next round.
- One person's opinion ("màu xấu") → note it, don't act yet.
- If nobody pays the loan app early, the interest is not visible enough: show it each month or raise it to 3%/month.
- If testers finish month 1 in under 3 minutes and don't come back, the problem is motivation, not clarity.

## 8. Feedback form (optional, free)
The survey works without a form: it copies the answers so testers can paste them in a message. To collect answers in one place:
1. Create a free form on tally.so with the questions you want, and add **hidden fields** named `fun, learn, hard, rec, note, m, end, ord, lang, dev, v`.
2. For each question, turn on "Default answer" from its hidden field so the answers arrive pre-filled.
3. Paste the form link into `FEEDBACK_URL` at the top of the feedback section in `v18.js`, rebuild and push.

Vercel Web Analytics on the free Hobby plan counts page views only. Custom events (the `track()` calls) need a Pro plan, so on Hobby they are dropped. The survey does not depend on them.
