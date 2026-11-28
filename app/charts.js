// charts.js — one job: drawing the site's charts with plain code, no library.
// A monthly bar chart (income vs spending) and a category donut, both as SVG
// so they stay crisp at any size.

import { money } from './format.js';

export function barChart(months, currency) {
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.spent]));
  const W = 640, H = 260, padL = 46, padB = 28, padT = 12;
  const innerW = W - padL - 8, innerH = H - padT - padB;
  const slot = innerW / months.length;
  const bw = Math.min(26, slot / 3);
  let bars = '';
  months.forEach((m, i) => {
    const x = padL + i * slot + slot / 2;
    const ih = (m.income / max) * innerH;
    const sh = (m.spent / max) * innerH;
    bars += `<rect x="${(x - bw - 3).toFixed(1)}" y="${(padT + innerH - ih).toFixed(1)}" width="${bw}" height="${ih.toFixed(1)}" rx="3" fill="#2f6f5e"><title>Income ${money(m.income, currency)}</title></rect>`;
    bars += `<rect x="${(x + 3).toFixed(1)}" y="${(padT + innerH - sh).toFixed(1)}" width="${bw}" height="${sh.toFixed(1)}" rx="3" fill="#c2703d"><title>Spent ${money(m.spent, currency)}</title></rect>`;
    bars += `<text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#4b5563">${m.label}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - 8}" y2="${y.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly income and spending chart" style="width:100%;height:auto;display:block">${grid}${bars}</svg>`;
}

export function donut(segments, currency) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const rings = segments.filter((s) => s.value > 0).map((s) => {
    const frac = s.value / total;
    const dash = (frac * C).toFixed(1);
    const gap = (C - frac * C).toFixed(1);
    const el = `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${s.color}" stroke-width="26" stroke-dasharray="${dash} ${gap}" stroke-dashoffset="${(-offset).toFixed(1)}"><title>${s.name} ${money(s.value, currency)}</title></circle>`;
    offset += frac * C;
    return el;
  }).join('');
  const legend = segments.filter((s) => s.value > 0).map((s) =>
    `<li><span class="dot" style="background:${s.color}"></span>${s.name} — <strong>${money(s.value, currency)}</strong> (${Math.round((s.value / total) * 100)}%)</li>`
  ).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 180 180" role="img" aria-label="Spending by category" style="width:180px;height:180px;flex:none">${rings}<text x="90" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#111827">${money(total, currency)}</text><text x="90" y="104" text-anchor="middle" font-size="11" fill="#6b7280">spent</text></svg><ul class="legend">${legend}</ul></div>`;
}
