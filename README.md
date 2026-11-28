# HomeLedger — the Chen household budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Janetide/budget-site/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Janetide/budget-site/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

HomeLedger is a working household budget site for one family of three in Kunming.
It runs offline from its own files, in desktop Chrome and on a phone, with no
build step and no network request.

## What it does

- **Overview** — money in (¥9,700), money out (¥6,259) and what's left (¥3,441)
  for November 2026, a category donut, the biggest costs, and plain-language
  tips tied to the household's own numbers.
- **Income & Expenses** — real lists for November and October 2026. Add, delete,
  and filter by category; every change saves to the browser and updates every
  total on the site.
- **Budgets** — a limit per category with a progress bar. Edit a limit and it
  saves at once. Food is at 98% of its ¥1,800 limit — the site says so.
- **Savings goals** — emergency fund, new fridge, Spring Festival trip, each
  with a target, progress, and an add-money form.
- **Reports** — income vs spending for six months (Jun–Nov 2026) and a category
  breakdown, drawn with the site's own SVG chart code.
- **Settings** — household name, household size, currency display (¥ / $ / € at
  fixed rates), and a reset to the example month.

Switch months with the ‹ › buttons in the header. Everything lives in
localStorage; nothing leaves the device.

## How it is built

Plain static files under `app/`, no framework, no build step:

- `app/index.html` — shell, navigation, month switcher
- `app/data.js` — seed data (two real months) and the store
- `app/format.js` — money formatting and currency display
- `app/charts.js` — the bar chart and donut, hand-drawn SVG
- `app/views.js` — one render function per section
- `app/main.js` — hash routing and control wiring
- `app/style.css` — the site's own look

`main.ts` copies `app/` and `screenshots/` to `/output` and writes
`dossier.json` with the vendored make.fun library. Serve it locally with
`node serve.mjs` and open http://localhost:8123.

## License

MIT — see LICENSE.
