export const services = [
  {
    code: "01",
    name: "Bookkeeping & Reconciliation",
    detail:
      "Monthly categorization, bank and credit card reconciliation, and clean books you can actually read.",
    price: "from $450/mo",
  },
  {
    code: "02",
    name: "QuickBooks Setup & Cleanup",
    detail:
      "Certified ProAdvisor setup, chart-of-accounts design, and cleanup for books that have fallen behind.",
    price: "from $900",
  },
  {
    code: "03",
    name: "Payroll Management",
    detail:
      "Full-cycle payroll, contractor payments, and year-end W-2/1099 filing across all 50 states.",
    price: "from $150/mo",
  },
  {
    code: "04",
    name: "Tax Preparation & Planning",
    detail:
      "Business and owner tax returns, quarterly estimates, and a plan that reduces next year's bill.",
    price: "from $600",
  },
  {
    code: "05",
    name: "Financial Reporting & Analysis",
    detail:
      "P&L, balance sheet, and cash-flow reporting with a monthly walkthrough that flags what matters.",
    price: "from $350/mo",
  },
  {
    code: "06",
    name: "Fractional CFO Advisory",
    detail:
      "Budgeting, runway modeling, and board-ready reporting for founders raising or scaling.",
    price: "from $1,200/mo",
  },
] as const;

export const process = [
  {
    step: "Discovery",
    detail:
      "A 30-minute call to understand your entity, current tools, and where the books stand today.",
  },
  {
    step: "Diagnostic",
    detail:
      "Mike audits your existing QuickBooks file and returns a written scope — no surprises later.",
  },
  {
    step: "Cleanup & Setup",
    detail:
      "Historical transactions get categorized and reconciled until every account ties out to the penny.",
  },
  {
    step: "Ongoing Close",
    detail:
      "Books close by the 10th of each month, with a short call to walk through the numbers.",
  },
] as const;

export const clients = [
  "Harlow & Finch",
  "Northbound Coffee Co.",
  "Ridgeline Studio",
  "Compass Peak Realty",
  "Verdant Landscaping",
  "Ninth Street Dental",
  "Wayfarer Logistics",
  "Aster Home Goods",
] as const;

export const portfolio = [
  {
    client: "Northbound Coffee Co.",
    industry: "Food & Beverage · 3 locations",
    challenge:
      "Eighteen months of uncategorized transactions across two bank accounts and a POS system that never synced to QuickBooks.",
    result:
      "Full 18-month cleanup completed in five weeks. Monthly close now takes three days, down from three weeks.",
    metric: "412",
    metricLabel: "hours saved / year",
  },
  {
    client: "Ridgeline Studio",
    industry: "Architecture · 12 employees",
    challenge:
      "Payroll run manually through three spreadsheets, with recurring errors in contractor 1099s.",
    result:
      "Migrated to QuickBooks Payroll with automated contractor tracking. Zero filing errors across two tax seasons.",
    metric: "0",
    metricLabel: "filing errors since",
  },
  {
    client: "Compass Peak Realty",
    industry: "Real Estate · Owner-operator",
    challenge:
      "No visibility into which listings were actually profitable after commission splits and marketing spend.",
    result:
      "Built a per-listing P&L inside QuickBooks Classes. Owner now prices marketing spend against real margin.",
    metric: "22%",
    metricLabel: "margin improvement",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Mike found nine months of double-booked expenses in our first cleanup call. Our books have been spotless ever since — and closing is now a non-event.",
    name: "Priya Kessler",
    role: "Founder, Northbound Coffee Co.",
  },
  {
    quote:
      "He explains the numbers instead of just handing over a report. I finally understand my own P&L, and that changed how I price jobs.",
    name: "Daniel Voss",
    role: "Principal, Ridgeline Studio",
  },
  {
    quote:
      "Payroll used to eat my Friday afternoons. It's been fully off my plate for two years without a single missed run.",
    name: "Elena Marsh",
    role: "Owner, Ninth Street Dental",
  },
  {
    quote:
      "The fractional CFO work paid for itself before our seed round even closed. Investors trusted the numbers on sight.",
    name: "Tomas Reyes",
    role: "CEO, Wayfarer Logistics",
  },
] as const;

export const stats = [
  { value: "5+", label: "years in practice" },
  { value: "80+", label: "businesses served" },
  { value: "$40M+", label: "in books managed" },
  { value: "99.6%", label: "reconciliation accuracy" },
] as const;

export const credentials = [
  "Certified Public Accountant (CPA), licensed",
  "QuickBooks Online Certified ProAdvisor",
  "QuickBooks Payroll Certified",
  "B.S. Accounting, Penn State University",
] as const;
