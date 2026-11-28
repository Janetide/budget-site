// format.js — one job: turning amounts into readable money strings.

const RATES = { CNY: { symbol: '¥', rate: 1 }, USD: { symbol: '$', rate: 7.1 }, EUR: { symbol: '€', rate: 7.7 } };

export function money(amount, currency) {
  const c = RATES[currency] || RATES.CNY;
  const value = amount / c.rate;
  return c.symbol + value.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export function moneyExact(amount, currency) {
  const c = RATES[currency] || RATES.CNY;
  const value = amount / c.rate;
  return c.symbol + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
