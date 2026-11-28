// data.js — one job: the household's seed data and the store that keeps it.
// All figures are a believable household month (Nov 2026) plus October, so the
// month switcher and the reports chart have real numbers behind them.

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#2f6f5e' },
  { id: 'food', name: 'Food', color: '#c2703d' },
  { id: 'transport', name: 'Transport', color: '#3d6ea5' },
  { id: 'utilities', name: 'Utilities', color: '#7a5ea3' },
  { id: 'kids', name: 'Kids', color: '#b04a6e' },
  { id: 'health', name: 'Health', color: '#4a9e8f' },
  { id: 'fun', name: 'Fun', color: '#a89a2e' },
  { id: 'clothing', name: 'Clothing', color: '#8a6d4b' },
  { id: 'other', name: 'Other', color: '#6b7280' },
];

export const BUDGETS = {
  housing: 2400, food: 1800, transport: 500, utilities: 350, kids: 1100,
  health: 300, fun: 200, clothing: 300, other: 200,
};

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 20000, saved: 12400, note: '6 months of essentials, for peace of mind' },
  { id: 'fridge', name: 'New fridge', target: 3500, saved: 2100, note: 'The old one hums louder every winter' },
  { id: 'trip', name: 'Spring Festival trip', target: 6000, saved: 1800, note: 'A week by the sea with grandma' },
];

// Monthly summaries for the months before we kept full lists (reports chart).
export const PAST_MONTHS = [
  { month: '2026-06', income: 9400, spent: 5610 },
  { month: '2026-07', income: 9600, spent: 5980 },
  { month: '2026-08', income: 9500, spent: 5740 },
  { month: '2026-09', income: 9700, spent: 5420 },
];

function tx(id, date, kind, category, note, amount) {
  return { id, date, kind, category, note, amount };
}

const SEED = {
  household: { name: 'The Chen household', members: 3, note: 'Two adults and one five-year-old in Kunming' },
  settings: { currency: 'CNY', month: '2026-11' },
  transactions: [
    tx('n01', '2026-11-01', 'expense', 'housing', 'Monthly rent', 2200),
    tx('n02', '2026-11-02', 'expense', 'food', 'Weekly groceries', 486),
    tx('n03', '2026-11-03', 'expense', 'transport', 'Metro card top-up', 120),
    tx('n04', '2026-11-05', 'income', null, 'Salary — Li Wei', 8500),
    tx('n05', '2026-11-05', 'expense', 'utilities', 'Electricity bill', 96),
    tx('n06', '2026-11-06', 'expense', 'food', 'Family dinner out', 168),
    tx('n07', '2026-11-07', 'expense', 'kids', 'Kindergarten fee', 800),
    tx('n08', '2026-11-08', 'expense', 'utilities', 'Home internet', 99),
    tx('n09', '2026-11-09', 'expense', 'food', 'Weekly groceries', 392),
    tx('n10', '2026-11-10', 'expense', 'health', 'Pharmacy — cold medicine', 86),
    tx('n11', '2026-11-12', 'income', null, 'Weekend design work', 1200),
    tx('n12', '2026-11-12', 'expense', 'transport', 'Fuel', 240),
    tx('n13', '2026-11-14', 'expense', 'fun', 'Cinema — family film', 88),
    tx('n14', '2026-11-15', 'expense', 'food', 'Weekly groceries', 302),
    tx('n15', '2026-11-16', 'expense', 'clothing', 'Winter jacket', 210),
    tx('n16', '2026-11-18', 'expense', 'utilities', 'Water bill', 38),
    tx('n17', '2026-11-19', 'expense', 'kids', 'Picture books', 150),
    tx('n18', '2026-11-20', 'expense', 'health', 'Dental check-up', 120),
    tx('n19', '2026-11-21', 'expense', 'food', 'Dinner with friends', 152),
    tx('n20', '2026-11-22', 'expense', 'utilities', 'Phone bill', 59),
    tx('n21', '2026-11-24', 'expense', 'fun', 'Streaming subscription', 25),
    tx('n22', '2026-11-25', 'expense', 'other', 'Tap repair', 160),
    tx('n23', '2026-11-27', 'expense', 'food', 'Weekly groceries', 268),
    tx('o01', '2026-10-01', 'expense', 'housing', 'Monthly rent', 2200),
    tx('o02', '2026-10-03', 'expense', 'food', 'Weekly groceries', 420),
    tx('o03', '2026-10-05', 'income', null, 'Salary — Li Wei', 8500),
    tx('o04', '2026-10-06', 'expense', 'transport', 'Metro card top-up', 120),
    tx('o05', '2026-10-07', 'expense', 'food', 'Weekly groceries', 380),
    tx('o06', '2026-10-09', 'expense', 'utilities', 'Electricity bill', 88),
    tx('o07', '2026-10-10', 'expense', 'kids', 'Kindergarten fee', 800),
    tx('o08', '2026-10-12', 'income', null, 'Weekend design work', 1000),
    tx('o09', '2026-10-14', 'expense', 'food', 'Dinner out', 140),
    tx('o10', '2026-10-16', 'expense', 'transport', 'Fuel', 220),
    tx('o11', '2026-10-18', 'expense', 'utilities', 'Home internet', 99),
    tx('o12', '2026-10-20', 'expense', 'health', 'Pharmacy', 64),
    tx('o13', '2026-10-22', 'expense', 'fun', 'Cinema', 96),
    tx('o14', '2026-10-24', 'expense', 'clothing', 'School shoes', 180),
    tx('o15', '2026-10-26', 'expense', 'food', 'Weekly groceries', 290),
    tx('o16', '2026-10-28', 'expense', 'other', 'Appliance repair', 133),
  ],
};

const KEY = 'homeledger-v1';
const BG_KEY = 'homeledger-bg-v1';

export function loadStore() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) {
        try {
          const bg = JSON.parse(localStorage.getItem(BG_KEY) || 'null');
          if (bg && bg.budgets) Object.assign(BUDGETS, bg.budgets);
          if (bg && Array.isArray(bg.goals)) { GOALS.length = 0; GOALS.push(...bg.goals); }
        } catch (e) { /* keep defaults */ }
        return parsed;
      }
    }
  } catch (e) { /* fresh start on bad data */ }
  return structuredClone(SEED);
}

export function saveStore(store) {
  localStorage.setItem(KEY, JSON.stringify(store));
  localStorage.setItem(BG_KEY, JSON.stringify({ budgets: BUDGETS, goals: GOALS }));
}

export function monthTx(store, month) {
  return store.transactions.filter((t) => t.date.startsWith(month));
}

export function monthTotals(store, month) {
  const list = monthTx(store, month);
  let income = 0, spent = 0;
  for (const t of list) {
    if (t.kind === 'income') income += t.amount; else spent += t.amount;
  }
  return { income, spent, balance: income - spent };
}

export function categoryTotals(store, month) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of monthTx(store, month)) {
    if (t.kind === 'expense' && t.category) out[t.category] += t.amount;
  }
  return out;
}

export function monthLabel(month) {
  const [y, m] = month.split('-');
  const names = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  return names[Number(m) - 1] + ' ' + y;
}
