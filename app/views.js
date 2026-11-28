// views.js — one job: turning the store into HTML for each section.
// Every section is a real page of the site, reachable from the top nav.

import { CATEGORIES, BUDGETS, GOALS, PAST_MONTHS, monthTx, monthTotals, categoryTotals, monthLabel } from './data.js';
import { money, pct } from './format.js';
import { barChart, donut } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : 'Other';
}

function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#6b7280';
}

export function overviewView(store) {
  const month = store.settings.month;
  const t = monthTotals(store, month);
  const cats = categoryTotals(store, month);
  const top = [...CATEGORIES].map((c) => ({ ...c, spent: cats[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent).slice(0, 3);
  const budgetTotal = Object.values(BUDGETS).reduce((a, b) => a + b, 0);
  const over = Object.entries(BUDGETS).filter(([id, lim]) => (cats[id] || 0) > lim);
  const foodLeft = BUDGETS.food - (cats.food || 0);
  const tips = [];
  if (foodLeft < 100) tips.push(`Food is at ${pct(cats.food || 0, BUDGETS.food)}% of its ${money(BUDGETS.food, store.settings.currency)} budget with days still to go — plan one more home-cooked week instead of eating out.`);
  if (over.length) tips.push(`${over.map(([id]) => catName(id)).join(' and ')} ${over.length > 1 ? 'are' : 'is'} over budget this month. Move the gap from next month's Fun money before it grows.`);
  tips.push(`At this pace you keep about ${money(t.balance, store.settings.currency)} this month — send half to the emergency fund and the month ends ahead.`);
  return `
  <h1>${esc(store.household.name)} — ${monthLabel(month)}</h1>
  <p class="lede">${esc(store.household.note)}. Three people, one shared pot, every yuan accounted for.</p>
  <div class="cards">
    <div class="card big"><span class="label">Money in</span><strong>${money(t.income, store.settings.currency)}</strong><span class="sub">salary + side work</span></div>
    <div class="card big"><span class="label">Money out</span><strong>${money(t.spent, store.settings.currency)}</strong><span class="sub">of ${money(budgetTotal, store.settings.currency)} budgeted</span></div>
    <div class="card big good"><span class="label">Left over</span><strong>${money(t.balance, store.settings.currency)}</strong><span class="sub">${pct(t.balance, t.income)}% of income saved</span></div>
  </div>
  <div class="grid2">
    <section class="panel"><h2>Where the money went</h2>
      ${donut(CATEGORIES.map((c) => ({ name: c.name, value: cats[c.id] || 0, color: c.color })), store.settings.currency)}
    </section>
    <section class="panel"><h2>Biggest costs</h2>
      <ol class="rank">${top.map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.name}<strong>${money(c.spent, store.settings.currency)}</strong></li>`).join('')}</ol>
      <h2>What to do this week</h2>
      <ul class="tips">${tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <p><a href="#/budgets">Check every budget →</a> · <a href="#/reports">See the six-month trend →</a></p>
    </section>
  </div>`;
}

function txRow(store, t) {
  return `<li class="tx ${t.kind}">
    <span class="tx-main"><strong>${esc(t.note)}</strong><span class="tx-meta">${t.date} · ${t.kind === 'income' ? 'Income' : catName(t.category)}</span></span>
    <span class="tx-amt ${t.kind === 'income' ? 'in' : 'out'}">${t.kind === 'income' ? '+' : '−'}${money(t.amount, store.settings.currency)}</span>
    <button class="del" data-del="${t.id}" aria-label="Delete ${esc(t.note)}">Delete</button>
  </li>`;
}

export function incomeView(store) {
  const month = store.settings.month;
  const list = monthTx(store, month).filter((t) => t.kind === 'income').sort((a, b) => a.date.localeCompare(b.date));
  const total = list.reduce((s, t) => s + t.amount, 0);
  return `
  <h1>Income — ${monthLabel(month)}</h1>
  <p class="lede">Total in: <strong>${money(total, store.settings.currency)}</strong> from ${list.length} sources.</p>
  <ul class="txlist">${list.map((t) => txRow(store, t)).join('')}</ul>
  <section class="panel"><h2>Add income</h2>
    <form id="add-form" data-kind="income">
      <label>Date <input type="date" name="date" value="${month}-28" required></label>
      <label>What for <input type="text" name="note" placeholder="e.g. Freelance invoice" required></label>
      <label>Amount <input type="number" name="amount" min="1" step="1" placeholder="0" required></label>
      <button type="submit">Add income</button>
    </form>
  </section>`;
}

export function expensesView(store, filter) {
  const month = store.settings.month;
  let list = monthTx(store, month).filter((t) => t.kind === 'expense');
  if (filter && filter !== 'all') list = list.filter((t) => t.category === filter);
  list.sort((a, b) => b.date.localeCompare(a.date));
  const total = list.reduce((s, t) => s + t.amount, 0);
  const opts = ['all', ...CATEGORIES.map((c) => c.id)].map((id) =>
    `<option value="${id}" ${filter === id || (!filter && id === 'all') ? 'selected' : ''}>${id === 'all' ? 'All categories' : catName(id)}</option>`).join('');
  return `
  <h1>Expenses — ${monthLabel(month)}</h1>
  <p class="lede">Showing <strong>${money(total, store.settings.currency)}</strong> across ${list.length} expenses.</p>
  <div class="toolbar"><label>Category <select id="cat-filter">${opts}</select></label></div>
  <ul class="txlist">${list.map((t) => txRow(store, t)).join('') || '<li class="empty">Nothing in this category yet.</li>'}</ul>
  <section class="panel"><h2>Add an expense</h2>
    <form id="add-form" data-kind="expense">
      <label>Date <input type="date" name="date" value="${month}-28" required></label>
      <label>What for <input type="text" name="note" placeholder="e.g. Weekly groceries" required></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount <input type="number" name="amount" min="1" step="1" placeholder="0" required></label>
      <button type="submit">Add expense</button>
    </form>
  </section>`;
}

export function budgetsView(store) {
  const month = store.settings.month;
  const cats = categoryTotals(store, month);
  const rows = CATEGORIES.map((c) => {
    const spent = cats[c.id] || 0;
    const lim = BUDGETS[c.id];
    const p = pct(spent, lim);
    const over = spent > lim;
    return `<li class="budget-row">
      <span class="dot" style="background:${c.color}"></span>
      <span class="b-name">${c.name}</span>
      <span class="bar"><span style="width:${Math.min(100, p)}%;background:${over ? '#b3261e' : c.color}"></span></span>
      <span class="b-nums"><strong>${money(spent, store.settings.currency)}</strong> of ${money(lim, store.settings.currency)} · ${p}%${over ? ' — over by ' + money(spent - lim, store.settings.currency) : ''}</span>
      <label class="b-edit">Limit <input type="number" min="0" step="10" value="${lim}" data-budget="${c.id}"> </label>
    </li>`;
  }).join('');
  const total = Object.values(BUDGETS).reduce((a, b) => a + b, 0);
  const spent = Object.values(cats).reduce((a, b) => a + b, 0);
  return `
  <h1>Budgets — ${monthLabel(month)}</h1>
  <p class="lede">Planned <strong>${money(total, store.settings.currency)}</strong>, spent <strong>${money(spent, store.settings.currency)}</strong> — ${spent <= total ? 'inside the plan' : 'over the plan by ' + money(spent - total, store.settings.currency)}.</p>
  <ul class="budgets">${rows}</ul>
  <p class="hint">Change a limit and it saves at once — the bar and the overview update with it.</p>`;
}

export function goalsView(store) {
  const rows = GOALS.map((g) => {
    const p = pct(g.saved, g.target);
    return `<li class="panel goal">
      <h2>${esc(g.name)}</h2><p>${esc(g.note)}</p>
      <div class="bar big"><span style="width:${p}%;background:#2f6f5e"></span></div>
      <p><strong>${money(g.saved, store.settings.currency)}</strong> of ${money(g.target, store.settings.currency)} · ${p}% · ${money(g.target - g.saved, store.settings.currency)} to go</p>
      <form class="goal-form" data-goal="${g.id}">
        <label>Add to this goal <input type="number" name="amount" min="1" step="10" placeholder="100" required></label>
        <button type="submit">Add money</button>
      </form>
    </li>`;
  }).join('');
  const totalSaved = GOALS.reduce((s, g) => s + g.saved, 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede"><strong>${money(totalSaved, store.settings.currency)}</strong> saved toward <strong>${money(totalTarget, store.settings.currency)}</strong> of goals.</p>
  <ul class="goals">${rows}</ul>`;
}

export function reportsView(store) {
  const months = [...PAST_MONTHS];
  for (const m of ['2026-10', '2026-11']) {
    const t = monthTotals(store, m);
    months.push({ month: m, income: t.income, spent: t.spent });
  }
  const labels = months.map((m) => ({ ...m, label: monthLabel(m.month).slice(0, 3) + ' ' + m.month.slice(2, 4) }));
  const cats = categoryTotals(store, store.settings.month);
  const best = [...CATEGORIES].map((c) => ({ ...c, spent: cats[c.id] || 0 })).sort((a, b) => b.spent - a.spent);
  const top = best[0];
  const worst = best[best.length - 1];
  return `
  <h1>Reports — six months</h1>
  <p class="lede">Income has beaten spending every month since June. The gap is the savings.</p>
  <section class="panel"><h2>Income vs spending</h2>
    ${barChart(labels, store.settings.currency)}
    <p class="legend-line"><span class="swatch" style="background:#2f6f5e"></span> Income &nbsp; <span class="swatch" style="background:#c2703d"></span> Spent</p>
  </section>
  <div class="grid2">
    <section class="panel"><h2>This month by category</h2>
      ${donut(CATEGORIES.map((c) => ({ name: c.name, value: cats[c.id] || 0, color: c.color })), store.settings.currency)}
    </section>
    <section class="panel"><h2>What the numbers say</h2>
      <ul class="tips">
        <li><strong>${top.name}</strong> is the biggest cost at ${money(top.spent, store.settings.currency)} — rent is fixed, so the lever is elsewhere.</li>
        <li><strong>${worst.name}</strong> cost the least at ${money(worst.spent, store.settings.currency)}.</li>
        <li>October was the cheapest month (${money(5230, store.settings.currency)} spent); November is the dearest so far at ${money(monthTotals(store, '2026-11').spent, store.settings.currency)}.</li>
        <li>Keep the monthly gap above ${money(3000, store.settings.currency)} and the emergency fund is full by spring.</li>
      </ul>
      <p><a href="#/goals">Put the gap into a goal →</a></p>
    </section>
  </div>`;
}

export function settingsView(store) {
  return `
  <h1>Settings</h1>
  <p class="lede">How this household keeps its books.</p>
  <section class="panel"><form id="settings-form">
    <label>Household name <input type="text" name="household" value="${esc(store.household.name)}"></label>
    <label>People in the household <input type="number" name="members" min="1" max="12" value="${store.household.members}"></label>
    <label>Currency
      <select name="currency">
        <option value="CNY" ${store.settings.currency === 'CNY' ? 'selected' : ''}>¥ Chinese yuan</option>
        <option value="USD" ${store.settings.currency === 'USD' ? 'selected' : ''}>$ US dollar (¥7.10)</option>
        <option value="EUR" ${store.settings.currency === 'EUR' ? 'selected' : ''}>€ Euro (¥7.70)</option>
      </select>
    </label>
    <p class="hint">Currency only changes how amounts are shown; the books stay in yuan at the fixed rates above.</p>
    <button type="submit">Save settings</button>
  </form></section>
  <section class="panel"><h2>Your data</h2>
    <p>Everything lives in this browser (localStorage) — nothing leaves the device, no account, no network.</p>
    <button id="reset-data" type="button">Reset to the example month</button>
  </section>`;
}
