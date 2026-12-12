export const SEGMENTS = [
  "Advisory",
  "Implementation",
  "Retainers",
  "Operations support",
] as const;

export type Segment = (typeof SEGMENTS)[number];

export const EXPENSE_CATEGORIES = [
  "People",
  "Tools",
  "Facilities",
  "Professional services",
  "Other operating",
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export type TransactionType = "revenue" | "cogs" | "opex";

export type FinanceTransaction = {
  id: string;
  date: string;
  monthKey: string;
  monthLabel: string;
  segment: Segment;
  type: TransactionType;
  category: string;
  description: string;
  amount: number;
};

export type MonthlyPerformance = {
  monthKey: string;
  monthLabel: string;
  revenue: number;
  cogs: number;
  opex: number;
  grossProfit: number;
  netOperatingProfit: number;
  grossMargin: number;
  netMargin: number;
  bySegment: Record<Segment, number>;
  expensesByCategory: Record<string, number>;
};

function mulberry32(seed: number): () => number {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function monthLabel(year: number, monthIndex: number): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(year, monthIndex, 1));
}

function monthKey(year: number, monthIndex: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
}

function roundMoney(value: number): number {
  return Math.round(value);
}

function buildTransactions(): FinanceTransaction[] {
  const random = mulberry32(20261212);
  const transactions: FinanceTransaction[] = [];
  let id = 1;

  const start = new Date(2025, 6, 1);
  const months = 18;

  for (let offset = 0; offset < months; offset += 1) {
    const cursor = new Date(start.getFullYear(), start.getMonth() + offset, 1);
    const year = cursor.getFullYear();
    const monthIndex = cursor.getMonth();
    const key = monthKey(year, monthIndex);
    const label = monthLabel(year, monthIndex);
    const lastDay = year === 2026 && monthIndex === 11 ? 12 : 28;
    const season = 1 + 0.08 * Math.sin((offset / 12) * Math.PI * 2);
    const growth = 1 + offset * 0.012;

    const segmentRevenue: Record<Segment, number> = {
      Advisory: roundMoney((42000 + random() * 8000) * season * growth),
      Implementation: roundMoney((51000 + random() * 12000) * season * growth),
      Retainers: roundMoney((36000 + random() * 5000) * growth),
      "Operations support": roundMoney(
        (18000 + random() * 6000) * season * growth,
      ),
    };

    for (const segment of SEGMENTS) {
      const amount = segmentRevenue[segment];
      transactions.push({
        id: `txn-${String(id).padStart(4, "0")}`,
        date: `${key}-08`,
        monthKey: key,
        monthLabel: label,
        segment,
        type: "revenue",
        category: "Revenue",
        description: `${segment} billed work`,
        amount,
      });
      id += 1;

      const cogsRate = 0.28 + random() * 0.08;
      transactions.push({
        id: `txn-${String(id).padStart(4, "0")}`,
        date: `${key}-${String(Math.min(12, lastDay)).padStart(2, "0")}`,
        monthKey: key,
        monthLabel: label,
        segment,
        type: "cogs",
        category: "Delivery cost",
        description: `${segment} delivery cost`,
        amount: roundMoney(amount * cogsRate),
      });
      id += 1;
    }

    const revenueTotal = SEGMENTS.reduce(
      (sum, segment) => sum + segmentRevenue[segment],
      0,
    );
    const opexMix: Record<ExpenseCategory, number> = {
      People: 0.42,
      Tools: 0.14,
      Facilities: 0.11,
      "Professional services": 0.18,
      "Other operating": 0.15,
    };
    const opexPool = roundMoney(revenueTotal * (0.33 + random() * 0.04));
    let allocated = 0;

    EXPENSE_CATEGORIES.forEach((category, index) => {
      const isLast = index === EXPENSE_CATEGORIES.length - 1;
      const amount = isLast
        ? opexPool - allocated
        : roundMoney(opexPool * opexMix[category]);
      allocated += amount;
      transactions.push({
        id: `txn-${String(id).padStart(4, "0")}`,
        date: `${key}-${String(Math.min(18, lastDay)).padStart(2, "0")}`,
        monthKey: key,
        monthLabel: label,
        segment: "Retainers",
        type: "opex",
        category,
        description: `${category} operating expense`,
        amount,
      });
      id += 1;
    });

    const extraCount = 4 + Math.floor(random() * 3);
    for (let i = 0; i < extraCount; i += 1) {
      const day = 1 + Math.floor(random() * lastDay);
      const segment = SEGMENTS[Math.floor(random() * SEGMENTS.length)];
      const amount = roundMoney(1200 + random() * 4200);
      transactions.push({
        id: `txn-${String(id).padStart(4, "0")}`,
        date: `${key}-${String(day).padStart(2, "0")}`,
        monthKey: key,
        monthLabel: label,
        segment,
        type: "revenue",
        category: "Revenue",
        description: `${segment} project adjustment`,
        amount,
      });
      id += 1;
    }
  }

  return transactions;
}

export const financeTransactions = buildTransactions();

function emptySegmentMap(): Record<Segment, number> {
  return {
    Advisory: 0,
    Implementation: 0,
    Retainers: 0,
    "Operations support": 0,
  };
}

export function filterTransactions(
  rows: FinanceTransaction[],
  monthKeys: Set<string>,
  segment: Segment | "all",
): FinanceTransaction[] {
  const inPeriod = rows.filter((row) => monthKeys.has(row.monthKey));
  if (segment === "all") return inPeriod;

  const revenueByMonth: Record<string, { total: number; segment: number }> = {};
  for (const row of inPeriod) {
    if (row.type !== "revenue") continue;
    const bucket = revenueByMonth[row.monthKey] ?? { total: 0, segment: 0 };
    bucket.total += row.amount;
    if (row.segment === segment) bucket.segment += row.amount;
    revenueByMonth[row.monthKey] = bucket;
  }

  return inPeriod.flatMap((row) => {
    if (row.type === "opex") {
      const bucket = revenueByMonth[row.monthKey];
      const share =
        !bucket || bucket.total === 0 ? 0 : bucket.segment / bucket.total;
      return [{ ...row, amount: Math.round(row.amount * share) }];
    }
    return row.segment === segment ? [row] : [];
  });
}

export function summarizeTransactions(
  rows: FinanceTransaction[],
): MonthlyPerformance[] {
  const byMonth = new Map<string, MonthlyPerformance>();

  for (const row of rows) {
    const current = byMonth.get(row.monthKey) ?? {
      monthKey: row.monthKey,
      monthLabel: row.monthLabel,
      revenue: 0,
      cogs: 0,
      opex: 0,
      grossProfit: 0,
      netOperatingProfit: 0,
      grossMargin: 0,
      netMargin: 0,
      bySegment: emptySegmentMap(),
      expensesByCategory: {},
    };

    if (row.type === "revenue") {
      current.revenue += row.amount;
      current.bySegment[row.segment] += row.amount;
    }
    if (row.type === "cogs") {
      current.cogs += row.amount;
      current.expensesByCategory[row.category] =
        (current.expensesByCategory[row.category] ?? 0) + row.amount;
    }
    if (row.type === "opex") {
      current.opex += row.amount;
      current.expensesByCategory[row.category] =
        (current.expensesByCategory[row.category] ?? 0) + row.amount;
    }

    byMonth.set(row.monthKey, current);
  }

  return [...byMonth.values()]
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
    .map((month) => {
      const grossProfit = month.revenue - month.cogs;
      const netOperatingProfit = grossProfit - month.opex;
      return {
        ...month,
        grossProfit,
        netOperatingProfit,
        grossMargin: month.revenue === 0 ? 0 : (grossProfit / month.revenue) * 100,
        netMargin:
          month.revenue === 0 ? 0 : (netOperatingProfit / month.revenue) * 100,
      };
    });
}

export const monthlyPerformance = summarizeTransactions(financeTransactions);

export function totalsFromMonths(months: MonthlyPerformance[]) {
  const revenue = months.reduce((sum, month) => sum + month.revenue, 0);
  const cogs = months.reduce((sum, month) => sum + month.cogs, 0);
  const opex = months.reduce((sum, month) => sum + month.opex, 0);
  const grossProfit = revenue - cogs;
  const netOperatingProfit = grossProfit - opex;
  const prior = months.slice(0, Math.max(0, months.length - 1));
  const last = months.at(-1);
  const previous = prior.at(-1);
  const revenueGrowth =
    last && previous && previous.revenue !== 0
      ? ((last.revenue - previous.revenue) / previous.revenue) * 100
      : 0;

  const bySegment = emptySegmentMap();
  const expensesByCategory: Record<string, number> = {};
  for (const month of months) {
    for (const segment of SEGMENTS) {
      bySegment[segment] += month.bySegment[segment];
    }
    for (const [category, amount] of Object.entries(month.expensesByCategory)) {
      expensesByCategory[category] = (expensesByCategory[category] ?? 0) + amount;
    }
  }

  return {
    revenue,
    cogs,
    opex,
    operatingExpenses: opex,
    grossProfit,
    netOperatingProfit,
    grossMargin: revenue === 0 ? 0 : (grossProfit / revenue) * 100,
    netMargin: revenue === 0 ? 0 : (netOperatingProfit / revenue) * 100,
    revenueGrowth,
    bySegment,
    expensesByCategory,
  };
}

export const periodOptions = [
  { id: "3m", label: "Last 3 months", months: 3 },
  { id: "6m", label: "Last 6 months", months: 6 },
  { id: "12m", label: "Last 12 months", months: 12 },
  { id: "all", label: "Full series (18 months)", months: 18 },
] as const;
