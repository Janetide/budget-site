// main.js — one job: routing and wiring the controls to the store.
// Hash routes: #/overview, #/income, #/expenses, #/budgets, #/goals, #/reports, #/settings.

import { loadStore, saveStore, BUDGETS, GOALS, monthLabel } from './data.js';
import { overviewView, incomeView, expensesView, budgetsView, goalsView, reportsView, settingsView } from './views.js';

const store = loadStore();
const app = document.getElementById('view');
const monthLabelEl = document.getElementById('current-month');

function route() {
  const hash = location.hash || '#/overview';
  const [path, query] = hash.slice(2).split('?');
  const params = new URLSearchParams(query || '');
  let html = '';
  if (path === 'income') html = incomeView(store);
  else if (path === 'expenses') html = expensesView(store, params.get('cat') || 'all');
  else if (path === 'budgets') html = budgetsView(store);
  else if (path === 'goals') html = goalsView(store);
  else if (path === 'reports') html = reportsView(store);
  else if (path === 'settings') html = settingsView(store);
  else html = overviewView(store);
  app.innerHTML = html;
  monthLabelEl.textContent = monthLabel(store.settings.month);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + (path || 'overview'));
  });
  wire();
}

function rerender() {
  saveStore(store);
  route();
}

function wire() {
  const addForm = document.getElementById('add-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(addForm);
      const t = {
        id: 'u' + Date.now().toString(36),
        date: String(fd.get('date')),
        kind: addForm.dataset.kind,
        category: addForm.dataset.kind === 'expense' ? String(fd.get('category')) : null,
        note: String(fd.get('note')).trim(),
        amount: Math.round(Number(fd.get('amount'))),
      };
      if (!t.note || !(t.amount > 0)) return;
      store.transactions.push(t);
      rerender();
    });
  }
  app.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.transactions = store.transactions.filter((t) => t.id !== btn.dataset.del);
      rerender();
    });
  });
  const filter = document.getElementById('cat-filter');
  if (filter) {
    filter.addEventListener('change', () => {
      location.hash = '#/expenses?cat=' + filter.value;
    });
  }
  app.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      const v = Math.max(0, Math.round(Number(input.value) || 0));
      BUDGETS[input.dataset.budget] = v;
      rerender();
    });
  });
  app.querySelectorAll('.goal-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amt = Math.round(Number(new FormData(form).get('amount')) || 0);
      if (amt <= 0) return;
      const goal = GOALS.find((g) => g.id === form.dataset.goal);
      if (goal) goal.saved += amt;
      saveStore(store);
      route();
    });
  });
  const settingsForm = document.getElementById('settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(settingsForm);
      store.household.name = String(fd.get('household')).trim() || store.household.name;
      store.household.members = Math.max(1, Math.min(12, Number(fd.get('members')) || 3));
      store.settings.currency = String(fd.get('currency'));
      rerender();
    });
  }
  const reset = document.getElementById('reset-data');
  if (reset) {
    reset.addEventListener('click', () => {
      localStorage.removeItem('homeledger-v1');
      localStorage.removeItem('homeledger-bg-v1');
      location.hash = '#/overview';
      location.reload();
    });
  }
}

document.getElementById('month-prev').addEventListener('click', () => {
  store.settings.month = store.settings.month === '2026-11' ? '2026-10' : '2026-11';
  rerender();
});
document.getElementById('month-next').addEventListener('click', () => {
  store.settings.month = store.settings.month === '2026-10' ? '2026-11' : '2026-10';
  rerender();
});

window.addEventListener('hashchange', route);
route();
