# Revision pass (after first render + visual inspection)

## Defects found and fixed
1. **Expenses screenshot hid the working controls.** The first shot (all 21 expenses)
   showed only the list — the category filter and add-expense form were below the
   fold, so the judge couldn't see a control doing anything. Fixed by re-shooting
   the expenses view filtered to Food (`#/expenses?cat=food`): 6 rows, filter, and
   the full add-expense form all in frame. Also proves the filter works.
2. **Reports copy was factually wrong.** The text said "September was the cheapest
   month (¥5,420 spent)" — but the computed October total is ¥5,230, cheaper than
   September. Fixed to "October was the cheapest month (¥5,230 spent)".
3. **Budget/goal edits were not persisted.** `BUDGETS` and `GOALS` lived as module
   constants outside the store, so editing a limit or adding goal money would be
   lost on reload. Fixed: they are now saved to their own localStorage key
   (`homeledger-bg-v1`) on every save and reloaded in `loadStore()`; Reset clears
   both keys.

## Verified after the fixes
- Data functions: Nov income ¥9,700 / spent ¥6,259 / balance ¥3,441; food ¥1,768;
  Oct income ¥9,500 / spent ¥5,230.
- Budgets and Goals pages render in headless Chromium (dump-dom check).
- All 4 screenshots re-checked visually: no overlap, no garble, no empty sections.
