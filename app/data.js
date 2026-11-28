// Raharja household — November 2026 ledger.
// One source of truth: every total, budget bar and chart on the site is
// computed from these rows, so no two pages can disagree about a number.
export const HOUSEHOLD = {
  name: "Raharja Household",
  members: "Dani & Maya + 2 kids",
  month: "November 2026",
  monthShort: "Nov 2026",
  currency: "USD",
};

// Monthly budget limits per spending category.
export const BUDGETS = [
  { category: "Housing", limit: 1850, note: "Rent + home repairs" },
  { category: "Groceries", limit: 900, note: "Weekly shop at GreenMart" },
  { category: "Dining Out", limit: 320, note: "Takeout, cafes, date night" },
  { category: "Transport", limit: 300, note: "Fuel, passes, insurance" },
  { category: "Utilities", limit: 260, note: "Power, water, internet" },
  { category: "Kids & School", limit: 250, note: "Lunches, books, sport" },
  { category: "Health", limit: 220, note: "Dental, pharmacy, gym" },
  { category: "Fun & Other", limit: 120, note: "Streaming, movies, music" },
];

// Every money movement in November. type "in" is income, "out" is spending.
// Amounts are whole dollars; the views add them up themselves.
export const TRANSACTIONS = [
  { date: "2026-11-01", merchant: "Dani's salary — Northwind Studio", category: "Income", amount: 4600, type: "in" },
  { date: "2026-11-01", merchant: "Maple Court Apartments — rent", category: "Housing", amount: 1650, type: "out" },
  { date: "2026-11-02", merchant: "GreenMart — weekly shop", category: "Groceries", amount: 186, type: "out" },
  { date: "2026-11-03", merchant: "City Power & Light", category: "Utilities", amount: 132, type: "out" },
  { date: "2026-11-04", merchant: "Shell — fuel", category: "Transport", amount: 48, type: "out" },
  { date: "2026-11-05", merchant: "BrightSmile Dental — kids checkup", category: "Health", amount: 120, type: "out" },
  { date: "2026-11-06", merchant: "Nonna's Pizzeria — pizza Friday", category: "Dining Out", amount: 46, type: "out" },
  { date: "2026-11-07", merchant: "GreenMart — weekly shop", category: "Groceries", amount: 172, type: "out" },
  { date: "2026-11-08", merchant: "StreamFlix — monthly", category: "Fun & Other", amount: 16, type: "out" },
  { date: "2026-11-09", merchant: "School lunch top-up — kids", category: "Kids & School", amount: 85, type: "out" },
  { date: "2026-11-09", merchant: "MusicStream — monthly", category: "Fun & Other", amount: 11, type: "out" },
  { date: "2026-11-10", merchant: "AquaPure — water bill", category: "Utilities", amount: 38, type: "out" },
  { date: "2026-11-11", merchant: "SafeDrive — car insurance", category: "Transport", amount: 118, type: "out" },
  { date: "2026-11-12", merchant: "Maya's freelance — logo project", category: "Income", amount: 850, type: "in" },
  { date: "2026-11-12", merchant: "Bangkok Corner — Thai takeout", category: "Dining Out", amount: 58, type: "out" },
  { date: "2026-11-13", merchant: "GreenMart — weekly shop", category: "Groceries", amount: 194, type: "out" },
  { date: "2026-11-14", merchant: "City Pharmacy", category: "Health", amount: 42, type: "out" },
  { date: "2026-11-15", merchant: "FiberNet — internet", category: "Utilities", amount: 65, type: "out" },
  { date: "2026-11-16", merchant: "Metro transit passes", category: "Transport", amount: 60, type: "out" },
  { date: "2026-11-17", merchant: "BookWorld — school books", category: "Kids & School", amount: 74, type: "out" },
  { date: "2026-11-18", merchant: "The Olive Table — date night", category: "Dining Out", amount: 92, type: "out" },
  { date: "2026-11-19", merchant: "GreenMart — weekly shop", category: "Groceries", amount: 158, type: "out" },
  { date: "2026-11-20", merchant: "Sunny Cafe — coffee & brunch", category: "Dining Out", amount: 38, type: "out" },
  { date: "2026-11-20", merchant: "Bank interest + cashback", category: "Income", amount: 400, type: "in" },
  { date: "2026-11-21", merchant: "SportZone — kids football boots", category: "Kids & School", amount: 64, type: "out" },
  { date: "2026-11-22", merchant: "Cinema City — movie night", category: "Fun & Other", amount: 54, type: "out" },
  { date: "2026-11-23", merchant: "FixIt Plumbing — tap repair", category: "Housing", amount: 96, type: "out" },
  { date: "2026-11-24", merchant: "GreenMart — weekly shop", category: "Groceries", amount: 141, type: "out" },
  { date: "2026-11-25", merchant: "Sakura Sushi — delivery", category: "Dining Out", amount: 64, type: "out" },
  { date: "2026-11-26", merchant: "PeakFit Gym — monthly", category: "Health", amount: 35, type: "out" },
  { date: "2026-11-27", merchant: "Shell — fuel", category: "Transport", amount: 44, type: "out" },
  { date: "2026-11-28", merchant: "Corner Bakery — snacks", category: "Dining Out", amount: 52, type: "out" },
];

// Fixed monthly bills: the scheduled view of the same money.
export const BILLS = [
  { name: "Rent — Maple Court", amount: 1650, due: "Nov 1", paid: true },
  { name: "City Power & Light", amount: 132, due: "Nov 3", paid: true },
  { name: "FiberNet internet", amount: 65, due: "Nov 5", paid: true },
  { name: "StreamFlix", amount: 16, due: "Nov 8", paid: true },
  { name: "SafeDrive car insurance", amount: 118, due: "Nov 11", paid: true },
  { name: "AquaPure water", amount: 38, due: "Nov 15", paid: true },
  { name: "PeakFit Gym", amount: 35, due: "Nov 26", paid: true },
  { name: "TalkMobile — family plan", amount: 45, due: "Nov 29", paid: false },
  { name: "Credit card — minimum", amount: 120, due: "Nov 30", paid: false },
];

// Long-term savings goals.
export const GOALS = [
  { name: "Emergency fund", saved: 4200, target: 6000, monthly: 600, note: "6 months of essentials" },
  { name: "Family holiday — Bali", saved: 1150, target: 2400, monthly: 250, note: "Flights + stay, April 2027" },
  { name: "New laptop for Maya", saved: 320, target: 900, monthly: 120, note: "Freelance work machine" },
];

// Six-month trend for the Reports page (income and spending per month).
export const TREND = [
  { month: "Jun", income: 5650, spent: 4210 },
  { month: "Jul", income: 5850, spent: 4480 },
  { month: "Aug", income: 5750, spent: 3980 },
  { month: "Sep", income: 5900, spent: 4120 },
  { month: "Oct", income: 5800, spent: 4050 },
  { month: "Nov", income: 5850, spent: 0 }, // November fills itself in from TRANSACTIONS
];
