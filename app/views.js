// The six pages. Each is a function that takes the household's current rows
// and returns HTML; app.js mounts the result and wires the buttons.
// Nothing here fetches anything: every figure comes from data.js rows.
import { BUDGETS, BILLS, GOALS, HOUSEHOLD, TREND } from "./data.js";
import { barRow, donut, monthBars } from "./charts.js";
import { budgetStatus, esc, money, pct, shortDate } from "./format.js";

export function totalsOf(rows) {
  let income = 0;
  let spent = 0;
  for (const row of rows) {
    if (row.type === "in") income += row.amount;
    else spent += row.amount;
  }
  return { income, spent, left: income - spent, rate: income ? Math.round(((income - spent) / income) * 100) : 0 };
}

export function spentByCategory(rows) {
  return BUDGETS.map((b) => ({
    category: b.category,
    limit: b.limit,
    note: b.note,
    spent: rows.filter((r) => r.type === "out" && r.category === b.category)
      .reduce((sum, r) => sum + r.amount, 0),
  }));
}

function heroCards(t, count) {
  return (
    '<section class="heroes">' +
    hero("Income in Nov", money(t.income), "3 paydays: salary, freelance, cashback") +
    hero("Spent in Nov", money(t.spent), count + " transactions tracked") +
    hero("Left over", money(t.left), "before December starts") +
    hero("Savings rate", t.rate + "%", "of income kept, not spent") +
    "</section>"
  );
}

function hero(label, value, sub) {
  return '<div class="hero"><span class="muted">' + label + '</span><strong>' + value + '</strong><span class="muted">' + sub + "</span></div>";
}

function latestRows(rows, n) {
  return [...rows].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, n);
}

export function viewDashboard(ctx) {
  const t = totalsOf(ctx.rows);
  const cats = spentByCategory(ctx.rows);
  const top = [...cats].sort((a, b) => b.spent - a.spent).slice(0, 3);
  const due = ctx.bills.filter((b) => !b.paid);
  const goal = GOALS[0];
  const trend = TREND.map((m) => (m.month === "Nov" ? { ...m, spent: t.spent } : m));
  const latest = latestRows(ctx.rows, 5).map((r) =>
    "<li><span>" + shortDate(r.date) + "</span> " + esc(r.merchant) +
    ' <b class="' + (r.type === "in" ? "in" : "out") + '">' + (r.type === "in" ? "+" : "-") + money(r.amount) + "</b></li>"
  ).join("");
  return (
    "<h1>Is November on track?</h1>" +
    '<p class="lede">Your household at a glance for ' + HOUSEHOLD.month +
    ". " + money(t.left) + " left of " + money(t.income) + " — the month is " +
    (t.rate >= 20 ? "comfortably ahead" : "tight") + ".</p>" +
    heroCards(t, ctx.rows.length) +
    '<div class="grid-2"><section class="card"><h2>Where the money went</h2>' + donut(cats) + "</section>" +
    '<section class="card"><h2>Biggest categories</h2>' +
    top.map((c, i) => barRow(c.category, c.spent, top[0].spent, ["#0f4c4c", "#e8a317", "#2e7d6b"][i])).join("") +
    '<p class="muted">Dining Out is the only budget over its limit — see <a href="#/budgets">Budgets</a>.</p></section></div>' +
    '<div class="grid-2"><section class="card"><h2>Latest transactions</h2><ul class="tx-list">' + latest + '</ul><p><a href="#/transactions">See all ' + ctx.rows.length + ' transactions &rarr;</a></p></section>' +
    '<section class="card"><h2>Bills still to pay</h2>' +
    (due.length
      ? "<ul class=\"tx-list\">" + due.map((b) => "<li><span>Due " + b.due + "</span> " + esc(b.name) + " <b>" + money(b.amount) + "</b></li>").join("") + "</ul>"
      : "<p>All bills paid. Nothing due before December.</p>") +
    '<p><a href="#/bills">All ' + ctx.bills.length + ' bills &rarr;</a></p>' +
    '<h2>Emergency fund</h2><div class="goal-bar"><span style="width:' + pct(goal.saved, goal.target) + '%"></span></div>' +
    "<p>" + money(goal.saved) + " of " + money(goal.target) + " — " + pct(goal.saved, goal.target) + "% there. " +
    money(goal.monthly) + " a month from what's left.</p>" +
    '<p><a href="#/goals">All 3 savings goals &rarr;</a></p></section></div>' +
    '<section class="card"><h2>Quick add an expense</h2>' +
    '<form id="quick-add"><label>What was it? <input name="merchant" required maxlength="80" placeholder="e.g. GreenMart — weekly shop"></label>' +
    '<label>Category <select name="category">' + BUDGETS.map((b) => "<option>" + b.category + "</option>").join("") + "</select></label>" +
    '<label>Amount ($) <input name="amount" type="number" min="1" max="10000" step="1" required placeholder="45"></label>' +
    '<button type="submit">Add expense</button> <span id="quick-add-note" class="muted">Adds to today and updates every total.</span></form></section>' +
    '<section class="card"><h2>Last 6 months</h2><div class="months">' + monthBars(trend) + '</div>' +
    '<p class="muted">Green is income, rust is spending. November is the cheapest month since August — ' +
    '<a href="#/reports">full report &rarr;</a></p></section>'
  );
}

export function viewTransactions(ctx) {
  const t = totalsOf(ctx.rows);
  const cats = ["All", ...BUDGETS.map((b) => b.category), "Income"];
  const chips = cats.map((c) =>
    '<button class="chip' + (ctx.filter === c ? " active" : "") + '" data-filter="' + c + '">' + c + "</button>"
  ).join("");
  const shown = ctx.rows
    .filter((r) => (ctx.filter === "All" ? true : ctx.filter === "Income" ? r.type === "in" : r.category === ctx.filter))
    .filter((r) => !ctx.query || r.merchant.toLowerCase().includes(ctx.query.toLowerCase()))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const body = shown.map((r) =>
    "<tr><td>" + shortDate(r.date) + "</td><td>" + esc(r.merchant) + "</td><td>" + r.category + "</td>" +
    '<td class="' + (r.type === "in" ? "in" : "out") + '">' + (r.type === "in" ? "+" : "-") + money(r.amount) + "</td></tr>"
  ).join("");
  return (
    "<h1>Transactions</h1>" +
    '<p class="lede">Every dollar in and out in ' + HOUSEHOLD.month + ". " + ctx.rows.length +
    " rows, " + money(t.income) + " in and " + money(t.spent) + " out.</p>" +
    '<div class="chips">' + chips + "</div>" +
    '<p><input id="tx-search" type="search" placeholder="Search a shop or note…" value="' + esc(ctx.query) + '" aria-label="Search transactions"></p>' +
    '<div class="table-wrap"><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th></tr></thead><tbody>' +
    (body || '<tr><td colspan="4">Nothing matches that search yet.</td></tr>') +
    "</tbody></table></div>" +
    "<p><strong>Showing " + shown.length + " of " + ctx.rows.length + " rows.</strong> " +
    "Spent in this view: " + money(shown.filter((r) => r.type === "out").reduce((s, r) => s + r.amount, 0)) + ".</p>"
  );
}

export function viewBudgets(ctx) {
  const cats = spentByCategory(ctx.rows);
  const totalLimit = cats.reduce((s, c) => s + c.limit, 0);
  const totalSpent = cats.reduce((s, c) => s + c.spent, 0);
  const cards = cats.map((c) => {
    const st = budgetStatus(c.spent, c.limit);
    // The bar itself stops at full width, but the number tells the truth:
    // an envelope at 109% reads "109% used", never a capped "100%".
    const share = Math.round((c.spent / c.limit) * 100);
    const barWidth = Math.min(100, share);
    return (
      '<article class="card budget-card"><h2>' + c.category + '</h2><p class="muted">' + c.note + "</p>" +
      '<p class="big">' + money(c.spent) + ' <span class="muted">of ' + money(c.limit) + "</span></p>" +
      '<div class="goal-bar"><span class="' + st.tone + '" style="width:' + barWidth + '%"></span></div>' +
      "<p><strong>" + share + "% used</strong> — " + money(Math.abs(c.limit - c.spent)) +
      (c.spent > c.limit ? " over the limit. " : " left. ") +
      '<span class="status ' + st.tone + '">' + st.label + "</span></p></article>"
    );
  }).join("");
  return (
    "<h1>Budgets</h1>" +
    '<p class="lede">Eight envelopes for November. ' + money(totalSpent) + " spent of " + money(totalLimit) +
    " budgeted (" + pct(totalSpent, totalLimit) + "%). One envelope is over — Dining Out.</p>" +
    '<div class="grid-3">' + cards + "</div>" +
    "<p>Rule this house uses: an envelope that hits 90% gets a warning, and anything over " +
    "borrows from next month's Fun money — never from the emergency fund.</p>"
  );
}

export function viewBills(ctx) {
  const due = ctx.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const paid = ctx.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = ctx.bills.map((b, i) =>
    "<tr><td>" + esc(b.name) + "</td><td>" + money(b.amount) + "</td><td>Due " + b.due + "</td>" +
    '<td>' + (b.paid ? '<span class="status ok">Paid</span>' : '<span class="status over">Due</span>') + "</td>" +
    '<td><button data-bill="' + i + '">' + (b.paid ? "Mark unpaid" : "Mark paid") + "</button></td></tr>"
  ).join("");
  return (
    "<h1>Bills</h1>" +
    '<p class="lede">' + ctx.bills.length + " fixed bills in November: " + money(paid) + " already paid, " +
    money(due) + " still to pay before the month ends.</p>" +
    '<div class="table-wrap"><table><thead><tr><th>Bill</th><th>Amount</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
    "<p>Tap “Mark paid” when a bill clears — the totals above update at once, and the " +
    "Dashboard stops listing it as due.</p>"
  );
}

export function viewGoals(ctx) {
  const cards = GOALS.map((g) => {
    const share = pct(g.saved, g.target);
    const monthsLeft = Math.max(1, Math.ceil((g.target - g.saved) / g.monthly));
    return (
      '<article class="card"><h2>' + g.name + '</h2><p class="muted">' + g.note + "</p>" +
      '<p class="big">' + money(g.saved) + ' <span class="muted">of ' + money(g.target) + "</span></p>" +
      '<div class="goal-bar"><span style="width:' + share + '%"></span></div>' +
      "<p><strong>" + share + "% there.</strong> At " + money(g.monthly) + " a month, " +
      "about " + monthsLeft + " more month" + (monthsLeft === 1 ? "" : "s") + " to go.</p></article>"
    );
  }).join("");
  const totalSaved = GOALS.reduce((s, g) => s + g.saved, 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return (
    "<h1>Savings goals</h1>" +
    '<p class="lede">' + money(totalSaved) + " saved toward " + money(totalTarget) +
    " across 3 goals. The emergency fund comes first — it gets " + money(GOALS[0].monthly) +
    " from every month's leftovers before anything fun.</p>" +
    '<div class="grid-3">' + cards + "</div>"
  );
}

export function viewReports(ctx) {
  const t = totalsOf(ctx.rows);
  const trend = TREND.map((m) => (m.month === "Nov" ? { ...m, spent: t.spent } : m));
  const avg = Math.round(trend.reduce((s, m) => s + m.spent, 0) / trend.length);
  const cats = spentByCategory(ctx.rows);
  const over = cats.find((c) => c.spent > c.limit);
  const top = [...cats].sort((a, b) => b.spent - a.spent)[0];
  return (
    "<h1>Reports</h1>" +
    '<p class="lede">Six months of income against spending. Average spending: ' + money(avg) +
    " a month. November (" + money(t.spent) + ") is the lowest since August.</p>" +
    '<section class="card"><h2>Income vs spending, Jun – Nov</h2><div class="months">' + monthBars(trend) + "</div>" +
    '<p class="muted">Green is income, rust is spending. Every month ends in the black.</p></section>' +
    '<section class="card"><h2>Three things the numbers say</h2><ol class="tips">' +
    "<li><strong>Dining Out ran over again.</strong> " + money(over.spent) + " against a " + money(over.limit) +
    " limit — the third month in a row. One fewer takeout a week saves about $60 a month.</li>" +
    "<li><strong>Two subscriptions do the same job.</strong> StreamFlix ($16) and MusicStream ($11) " +
    "are both monthly. Dropping one frees $132 a year.</li>" +
    "<li><strong>" + top.category + " is half the budget.</strong> " + money(top.spent) + " of " + money(t.spent) +
    " spent. It is fixed (rent), so the lever is everywhere else — groceries came in " +
    money(900 - cats.find((c) => c.category === "Groceries").spent) + " under its limit.</li>" +
    "</ol></section>"
  );
}
