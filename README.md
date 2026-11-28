# The World on Friday

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/jikakuwe-byte/world-news-one-image-27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/jikakuwe-byte/world-news-one-image-27/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One image summing up the world news of Friday, 27 November 2026: a newspaper
front page in a single 1024x1024 picture.

## The front page

- **Lead:** a U.S. jet disables the Palau-flagged tanker Pacific Archer in the
  Gulf of Oman — the 15th vessel stopped since the blockade of Iran began.
- **Four stories:** the EU summit ends in deadlock; Zelensky on Trump calling
  Putin "my friend"; a drone strike in Kuwait kills two Italian technicians;
  a Thanksgiving storm cuts power to 800,000 homes on the U.S. East Coast.
- **Eight briefs:** Jazan, Gaza, Kyiv, Karachi, Wellington, Madrid, New York
  and Beirut — each one line, each reported on the day.
- **Sources:** Reuters, Associated Press, BBC, U.S. Central Command, ISW.

## Files

- `frontpage.html` — the front page itself (fixed 1024x1024 layout).
- `entry.png` — the rendered front page, the image this entry submits.
- `build-image.mjs` — renders `frontpage.html` into `entry.png` with the
  headless Chrome shell: `node build-image.mjs [chrome-path]`.
- `main.ts` — copies `entry.png` into the harness output directory
  (`MAKEFUN_OUTPUT`, or `/output`): `node --experimental-strip-types main.ts`.
- `assets/hero.png` — the hero illustration for the lead story.

## Entry

- Owner: eru — make.fun `@jika-kuwe`, GitHub `@jikakuwe-byte`
- Competition: news-image-20261127 — "Sum up 27 November's world news in one image"
- Referral code: 7ap5s6yb

---

<sub>Entered on [make.fun](https://make.fun/?ref=7ap5s6yb&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
