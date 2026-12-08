# Hanzi Quiz — 汉字问答

Free HSK 1–4 learning games and vocabulary lists for people learning Chinese.

**Live site: [hanziquiz.com](https://hanziquiz.com)**

No accounts, no paywall, no backend. Every page keeps working offline once it has loaded.

---

## What is in here

### 8 games that actually run

| Game | What it trains |
|---|---|
| [Match](https://hanziquiz.com/games/match) | character ↔ English meaning, flipped-card pairs |
| [Pinyin](https://hanziquiz.com/games/pinyin) | character → pinyin, including tone marks |
| [Listen](https://hanziquiz.com/games/listen) | audio → character, using the browser's Chinese voice |
| [Tone](https://hanziquiz.com/games/tone) | identifying the tone of a single syllable |
| [Sentence](https://hanziquiz.com/games/sentence) | ordering words into grammatical sentences |
| [Radical](https://hanziquiz.com/games/radical) | component → character families |
| [Assemble](https://hanziquiz.com/games/assemble) | building a character from its parts |
| [Quick](https://hanziquiz.com/games/quick) | timed mixed recall |

Every game accepts `?level=1|2|3|4|12|all`, so one page filters down to a single HSK band or the whole pool.

### A vocabulary pool of 1,069 words

HSK 1: 177 · HSK 2: 140 · HSK 3: 269 · HSK 4: 483

Each entry is `{ h: character, p: pinyin, e: English, lv: level }`. The same pool feeds the games, the level pages and the topic lists, so the three views never drift apart.

### Two ways to browse the same words

- **By level** — [HSK 1](https://hanziquiz.com/hsk/hsk-1) · [2](https://hanziquiz.com/hsk/hsk-2) · [3](https://hanziquiz.com/hsk/hsk-3) · [4](https://hanziquiz.com/hsk/hsk-4): the full word table grouped A–Z, a search box that matches character, pinyin or English, and level-filtered entry points into every game.
- **By situation** — [12 topic lists](https://hanziquiz.com/topics/): food and drink, family and people, time and dates, travel and transport, work and money, body and health, home and living, shopping and clothes, weather and seasons, feelings and character, school and study, technology and media. 477 word slots, all drawn from the same 1,069.

### 47 written guides

Under [hanziquiz.com/learn](https://hanziquiz.com/learn/), grouped into pronunciation, grammar, characters, vocabulary and 12 **situation dialogues** — a clinic visit, renting a flat, the first week in an office, paying by QR code, ordering street food and so on. Each dialogue runs 12 lines with pinyin on every sentence and a play-aloud button.

---

## How it is built

Plain HTML, one CSS file, one JS file. No framework, no build step, no `npm install` to publish.

```
index.html          home page and game shell
games/*.html        8 game pages
hsk/*.html          level index + 4 level pages
topics/*.html       12 topic lists + index
learn/*.html        47 guides + index
assets/app.css      shared styles
assets/site.css     article styles
assets/site.js      word pool, game logic, level filtering
assets/ads.js       ad loader, collapses silently when unconfigured
_headers            security headers + long cache for /assets
```

Deployed on Cloudflare Pages by uploading the directory; `main` maps to production.

A local preview needs nothing more than a static file server:

```bash
npx serve .
```

Listening uses the browser's built-in `speechSynthesis` with a `zh-CN` voice — no remote audio files, so the listening game costs nothing to host and works on a slow connection.

URLs are extensionless (`/hsk/hsk-1`, not `/hsk/hsk-1.html`). Cloudflare Pages serves both, but internal links, canonicals and `sitemap.xml` all use the extensionless form, so crawling never eats a 308 redirect per page.

Build and data scripts live outside this repository, in `_tools/` on the authoring machine. They regenerate the level pages, game pages and topic lists from the word pool; the generated output is committed, which is why this repo deploys as-is.

---

## Licence

Site code and game logic: MIT.
Vocabulary data and written guides: original content, © Hanzi Quiz. Please link to the articles rather than republishing them.

Corrections are welcome — pinyin errors and mistranslations get fixed fast. Open an issue.

---

Deployment notes, the ad setup checklist and the URL-migration commands are in [docs/RUNBOOK.md](docs/RUNBOOK.md).
