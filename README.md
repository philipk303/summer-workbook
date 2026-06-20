# Spirit Academy — Summer Workbook

A free, interactive 4-month (17-week, 85-day) summer workbook themed around an anime/K-pop demon-hunter academy. Built as a static HTML/CSS/JS site — no server, no database, no API keys required.

## What's inside each day
Every "Quest" (day) has 5 auto-tracked Trials:
- **Math** — auto-graded, ramps from 3rd-grade review to pre-algebra/integers/ratios by Month 4
- **Science** — auto-graded short-answer/multiple-choice, covers physical, life, earth, and space science
- **Writing** — open-ended reflection (saved locally, self-marked complete)
- **Empathy & Communication** — open-ended scenario response (saved locally, self-marked complete)
- **Logic & Strategy** — riddles, patterns, deduction, auto-graded

Progress (XP, ranks, completed trials, and everything typed into writing/empathy boxes) is saved in the browser's `localStorage` — nothing is sent anywhere, and nothing is lost on refresh. It's tied to the specific browser/device, though, so always open it on the same device/browser to keep progress.

## Running it locally
Just double-click `index.html` — it works directly in any browser, no install needed.

## Hosting for free on GitHub Pages
1. Create a free GitHub account at github.com if you don't have one.
2. Create a new **public** repository (e.g. `spirit-academy-workbook`).
3. Upload these 4 items to the repo root: `index.html`, `style.css`, `app.js`, and the `data/` folder.
4. In the repo, go to **Settings → Pages**.
5. Under "Build and deployment", set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
6. GitHub will give you a live URL like `https://<your-username>.github.io/spirit-academy-workbook/` within a minute or two.

## Editing or extending content
All 85 days of content live in `data/days.js` as one array (`window.DAYS_DATA`). Each entry follows the same shape — copy an existing day object as a template to tweak difficulty, add a day, or swap in new problems. No build step is needed; just edit and refresh.

## Adding custom artwork later (optional)
The current theme uses only CSS gradients, animations, and emoji — by design, so it ships with zero cost and zero API dependency. If you later want custom AI-generated art (e.g. a mascot, banner, or badge icons) using a Gemini API key, generate the images with a one-time local script and save them as PNG/SVG files into `/assets`, then reference them from `style.css`. Never put an API key inside `index.html`/`app.js` — those files are public once hosted on GitHub Pages.
