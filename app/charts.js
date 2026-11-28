// Pure-CSS charts: no library, no images, no network. A bar is a div whose
// width is a percent; a donut is a conic-gradient with a hole punched out.
import { money } from "./format.js";

export const PALETTE = [
  "#0f4c4c", "#e8a317", "#2e7d6b", "#c96f2e",
  "#5b7fa6", "#8a5fa0", "#b03a48", "#7a8b6f",
];

// One horizontal bar: label on the left, value on the right, fill = share.
export function barRow(label, value, max, color) {
  const share = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
  return (
    '<div class="bar-row"><span class="bar-label">' + label + '</span>' +
    '<span class="bar-track"><span class="bar-fill" style="width:' + share + '%;background:' + color + '"></span></span>' +
    '<span class="bar-value">' + money(value) + '</span></div>'
  );
}

// Donut of spending by category, with a legend that carries the numbers.
export function donut(categories) {
  const total = categories.reduce((sum, c) => sum + c.spent, 0);
  let at = 0;
  const stops = categories.map((c, i) => {
    const from = total ? (at / total) * 360 : 0;
    at += c.spent;
    const to = total ? (at / total) * 360 : 0;
    return PALETTE[i % PALETTE.length] + " " + from.toFixed(1) + "deg " + to.toFixed(1) + "deg";
  });
  const legend = categories.map((c, i) => {
    const share = total ? Math.round((c.spent / total) * 100) : 0;
    return (
      '<li><span class="dot" style="background:' + PALETTE[i % PALETTE.length] + '"></span>' +
      c.category + ' <b>' + money(c.spent) + '</b> <span class="muted">' + share + '%</span></li>'
    );
  }).join("");
  return (
    '<div class="donut-wrap"><div class="donut" style="background:conic-gradient(' + stops.join(",") + ')">' +
    '<div class="donut-hole"><span class="muted">Spent in Nov</span><strong>' + money(total) + '</strong></div></div>' +
    '<ul class="legend">' + legend + "</ul></div>"
  );
}

// Grouped month bars for the Reports page: income bar beside spent bar.
export function monthBars(months) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1);
  return months.map((m) => {
    const incomeH = Math.round((m.income / max) * 110);
    const spentH = Math.round((m.spent / max) * 110);
    return (
      '<div class="month-col"><div class="month-bars">' +
      '<span class="month-bar income" style="height:' + incomeH + 'px" title="Income ' + money(m.income) + '"></span>' +
      '<span class="month-bar spent" style="height:' + spentH + 'px" title="Spent ' + money(m.spent) + '"></span></div>' +
      '<span class="month-name">' + m.month + '</span>' +
      '<span class="month-nums">' + money(m.income) + ' / ' + money(m.spent) + '</span></div>'
    );
  }).join("");
}
