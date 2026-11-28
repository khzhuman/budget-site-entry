// Router and wiring: hash routes for the six pages, plus the three controls
// that do real work — quick-add, transaction search/filter, bill toggles.
// State lives in memory only: the hosted site cannot set cookies, and the
// ledger in data.js is the household's record, not the browser's.
import { BILLS, HOUSEHOLD, TRANSACTIONS } from "./data.js";
import { viewBills, viewBudgets, viewDashboard, viewGoals, viewReports, viewTransactions } from "./views.js";

const PAGES = {
  "/": { title: "Dashboard", render: viewDashboard },
  "/transactions": { title: "Transactions", render: viewTransactions },
  "/budgets": { title: "Budgets", render: viewBudgets },
  "/bills": { title: "Bills", render: viewBills },
  "/goals": { title: "Goals", render: viewGoals },
  "/reports": { title: "Reports", render: viewReports },
};

const state = {
  rows: [...TRANSACTIONS],
  bills: BILLS.map((b) => ({ ...b })),
  filter: "All",
  query: "",
};

const mount = document.getElementById("view");
const nav = document.getElementById("main-nav");

function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  const page = PAGES[path] || PAGES["/"];
  document.title = page.title + " — " + HOUSEHOLD.name + " Budget";
  for (const link of nav.querySelectorAll("a")) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + (path === "/" ? "/" : path));
  }
  mount.innerHTML = page.render(state);
  wirePage(path);
  window.scrollTo(0, 0);
}

function wirePage(path) {
  if (path === "/") {
    const form = document.getElementById("quick-add");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get("amount"));
      if (!data.get("merchant") || !amount || amount <= 0) return;
      state.rows.push({
        date: "2026-11-28",
        merchant: String(data.get("merchant")),
        category: String(data.get("category")),
        amount,
        type: "out",
      });
      form.reset();
      route();
      const note = document.getElementById("quick-add-note");
      if (note) note.textContent = "Added. Every total on this page already includes it.";
    });
  }
  if (path === "/transactions") {
    for (const chip of mount.querySelectorAll("[data-filter]")) {
      chip.addEventListener("click", () => {
        state.filter = chip.getAttribute("data-filter");
        route();
      });
    }
    const search = document.getElementById("tx-search");
    search.addEventListener("input", () => {
      state.query = search.value;
      const keepFocus = search.selectionStart;
      route();
      const again = document.getElementById("tx-search");
      again.focus();
      again.setSelectionRange(keepFocus, keepFocus);
    });
  }
  if (path === "/bills") {
    for (const button of mount.querySelectorAll("[data-bill]")) {
      button.addEventListener("click", () => {
        const bill = state.bills[Number(button.getAttribute("data-bill"))];
        bill.paid = !bill.paid;
        route();
      });
    }
  }
}

window.addEventListener("hashchange", route);
route();
