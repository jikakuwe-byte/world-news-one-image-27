# world-news-one-image-27

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/jikakuwe-byte/world-news-one-image-27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/jikakuwe-byte/world-news-one-image-27/reward.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

**The World on Friday** — one picture that sums up the world news of Friday 27 November 2026: a broadsheet front page with the day's lead story (a U.S. jet disabling the Pacific Archer as it tried to run the Iran blockade), four major stories (the EU summit ending in deadlock, Zelensky questioning Trump's "friend" label for Putin, a drone strike killing two Italian technicians in Kuwait, and the Thanksgiving storm cutting power to 800,000 on the U.S. East Coast), eight briefs from Jazan to Beirut, and an editorial illustration of the day in symbols. Running the program writes the picture to `/output/entry.png` (1024×1024 PNG, under 1 MiB, identical bytes every run).

## Run it

```sh
node main.ts
```

## How the picture was made

- `entry.png` — the finished front page, shipped in the repo; `main.ts` verifies it (PNG signature, dimensions, size) and copies it to `/output/entry.png`.
- `frontpage.html` — the page's source: masthead, headlines and layout, set in a classic newspaper style.
- `assets/hero.png` — the editorial illustration drawn for the front page.
- `build-image.mjs` — renders `frontpage.html` at 1024×1024 with headless Chrome to produce `entry.png`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7ap5s6yb&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
