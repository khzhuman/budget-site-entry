// Small formatting helpers: money, dates and percents, one place so every
// page spells the same number the same way.
export function money(amount) {
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(Math.round(amount));
  return sign + "$" + abs.toLocaleString("en-US");
}

export function moneySigned(amount) {
  return (amount < 0 ? "-" : "+") + money(Math.abs(amount)).slice(0);
}

export function shortDate(iso) {
  const parts = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return months[Number(parts[1]) - 1] + " " + Number(parts[2]);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

// Status word for a budget bar, from how much of the limit is spent.
export function budgetStatus(spent, limit) {
  if (spent > limit) return { label: "Over budget", tone: "over" };
  if (spent / limit >= 0.9) return { label: "Watch it", tone: "watch" };
  return { label: "On track", tone: "ok" };
}

// Escape text that came from a form field before it is rendered as HTML.
export function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
