# Brief-derived checklist — best-household-budget-site-20261126-1457

Source: kit competition.yaml Full brief + judge instructions (judge: z-ai/glm-5.3-flash,
pairwise, win rate; criteria in order below). Written BEFORE any code.

## Judge criterion 1 — a WORKING household budget site, shown in screenshots
- [x] Screenshots show the site itself (no mockups): overview, expenses, reports, phone view
- [x] Every section reachable by a visible link: Overview, Income, Expenses, Budgets,
      Savings goals, Reports, Settings (top nav + in-page links)
- [x] Real figures everywhere: a believable household month pre-loaded (Nov 2026),
      no lorem / placeholder / empty state
- [x] Every control does what it says: add income/expense, edit, delete, category
      filter, month switcher, budget limits editable, goal contributions, settings
      (household size, currency) — all wired to real state, persisted in localStorage
- [x] Screenshots and source outline agree: every section in a screenshot has code
      behind it (no dead pages)

## Judge criterion 2 — content and usefulness
- [x] Content written for people managing household money: plain-language tips tied
      to the household's own numbers (e.g. "food is 24% of spending — ¥312 over budget")
- [x] Complete and specific: per-category budgets, savings goals with target dates,
      monthly comparison, category breakdown with amounts and shares
- [x] Actionable: each insight names what to do (cut / keep / move to savings)

## Judge criterion 3 — ease of use
- [x] Clear nav and hierarchy; main numbers (balance, spent, saved) at a glance
- [x] Layout works on a phone (390px): nav collapses, cards stack, tables become lists
- [x] Readable type and contrast (dark text on light cards, no grey-on-grey)

## Judge criterion 4 — look and originality
- [x] Original design: own name ("HomeLedger"), own palette, own wording — no copied
      brand/text/images, no framework look
- [x] Charts suit the purpose: monthly bars + category donut, drawn with own code

## Judge criterion 5 — speed and structure
- [x] Small first load: no framework, no external files, few small source files
- [x] Source split into single-job files, named for what they do:
      data.js (seed + store), format.js (money), charts.js, views.js, main.js (router)

## Gate rows (must pass or entry is invalid)
- [x] app/ plain files only, index.html ≤ 1 MiB, app/ ≤ 16 MiB
- [x] references: zero network references anywhere (no http/https/ws URLs in code)
- [x] screenshots: 3–4 images, each ≤ 256 KiB, long side ≤ 1280, short side ≥ 360
- [x] dossier.json byte-for-byte what buildDossier writes
- [x] every .js parses

## Winner-reference notes (secondary only — brief wins on any conflict)
- Used: nothing copied. No winner layout used as template.
- Rejected: generic dashboard clones — brief demands household-specific sections
  and real figures, not a generic finance template.
