"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  filterTransactions,
  financeTransactions,
  monthlyPerformance,
  periodOptions,
  SEGMENTS,
  summarizeTransactions,
  totalsFromMonths,
  type Segment,
} from "@/data/synthetic/finance";
import { formatCurrency, formatPercent } from "@/lib/format";

const pieColors = ["#101C2C", "#25364D", "#B9A47E", "#6f7f93"];

export function PerformanceDashboard() {
  const [period, setPeriod] = useState<(typeof periodOptions)[number]["id"]>("12m");
  const [segment, setSegment] = useState<Segment | "all">("all");
  const [query, setQuery] = useState("");

  const monthsInRange = useMemo(() => {
    const option = periodOptions.find((item) => item.id === period) ?? periodOptions[2];
    return monthlyPerformance.slice(-option.months);
  }, [period]);

  const rows = useMemo(() => {
    const monthKeys = new Set(monthsInRange.map((month) => month.monthKey));
    return filterTransactions(financeTransactions, monthKeys, segment);
  }, [monthsInRange, segment]);

  const months = useMemo(() => summarizeTransactions(rows), [rows]);
  const totals = useMemo(() => totalsFromMonths(months), [months]);

  const searched = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...rows].slice(-24).reverse();
    return rows.filter((row) =>
      `${row.description} ${row.category} ${row.segment} ${row.id}`
        .toLowerCase()
        .includes(q),
    );
  }, [query, rows]);

  const stackedMonths = months.map((month) => ({
    ...month,
    Advisory: month.bySegment.Advisory,
    Implementation: month.bySegment.Implementation,
    Retainers: month.bySegment.Retainers,
    "Operations support": month.bySegment["Operations support"],
  }));

  const segmentData = SEGMENTS.map((name) => ({
    name,
    value: totals.bySegment[name],
  }));
  const expenseData = Object.entries(totals.expensesByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  const reconcilable =
    totals.grossProfit === totals.revenue - totals.cogs &&
    totals.netOperatingProfit === totals.grossProfit - totals.opex;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-navy/45">
            Synthetic operating view
          </p>
          <h2 className="mt-2 font-serif text-3xl">Performance workspace</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="text-sm">
            Period
            <select
              className="ml-2 min-h-11 border border-navy/15 bg-white px-3"
              value={period}
              onChange={(event) =>
                setPeriod(event.target.value as (typeof periodOptions)[number]["id"])
              }
            >
              {periodOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            Segment
            <select
              className="ml-2 min-h-11 border border-navy/15 bg-white px-3"
              value={segment}
              onChange={(event) => setSegment(event.target.value as Segment | "all")}
            >
              <option value="all">All segments</option>
              {SEGMENTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="mb-6 text-xs text-navy/50">
        Totals {reconcilable ? "reconcile" : "do not reconcile"} with the filtered
        transaction set: gross profit = revenue − COGS; net operating profit =
        gross profit − operating expenses.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Total revenue" value={formatCurrency(totals.revenue)} />
        <Kpi label="Operating expenses" value={formatCurrency(totals.opex)} />
        <Kpi label="Gross profit" value={formatCurrency(totals.grossProfit)} hint={formatPercent(totals.grossMargin)} />
        <Kpi
          label="Net operating profit"
          value={formatCurrency(totals.netOperatingProfit)}
          hint={`${formatPercent(totals.netMargin)} margin`}
        />
        <Kpi label="Profit margin (gross)" value={formatPercent(totals.grossMargin)} />
        <Kpi label="Revenue growth (latest vs prior month)" value={formatPercent(totals.revenueGrowth)} />
        <Kpi label="COGS" value={formatCurrency(totals.cogs)} />
        <Kpi label="Months in view" value={String(months.length)} />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <ChartCard title="Monthly performance trends">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={months}>
              <CartesianGrid stroke="#e6e8ec" />
              <XAxis dataKey="monthLabel" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#B9A47E" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="opex" name="OpEx" stroke="#6f7f93" dot={false} />
              <Line type="monotone" dataKey="netOperatingProfit" name="Net operating profit" stroke="#101C2C" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Business segment performance">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={stackedMonths}>
              <CartesianGrid stroke="#e6e8ec" />
              <XAxis dataKey="monthLabel" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
              {SEGMENTS.map((name, index) => (
                <Bar
                  key={name}
                  dataKey={name}
                  name={name}
                  stackId="a"
                  fill={pieColors[index]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Revenue breakdown">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={segmentData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90}>
                {segmentData.map((entry, index) => (
                  <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Expense breakdown">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={expenseData} layout="vertical" margin={{ left: 80 }}>
              <CartesianGrid stroke="#e6e8ec" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={90} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Bar dataKey="value" fill="#25364D" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-8 border border-navy/10 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-serif text-2xl">Transaction summaries</h3>
          <label className="text-sm">
            Search
            <input
              className="ml-2 min-h-11 border border-navy/15 px-3"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Description, segment, or ID"
            />
          </label>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-navy/10 text-xs uppercase tracking-[0.12em] text-navy/50">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Segment</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Description</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {searched.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-sm text-navy/60">
                    No transactions match that search.
                  </td>
                </tr>
              ) : (
                searched.map((row) => (
                  <tr key={row.id} className="border-b border-navy/5">
                    <td className="py-2 pr-4 font-mono text-xs">{row.id}</td>
                    <td className="py-2 pr-4">{row.date}</td>
                    <td className="py-2 pr-4">{row.segment}</td>
                    <td className="py-2 pr-4 capitalize">{row.type}</td>
                    <td className="py-2 pr-4">{row.description}</td>
                    <td className="py-2 text-right">{formatCurrency(row.amount)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="border border-navy/10 bg-white p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-navy/45">{label}</p>
      <p className="mt-2 font-serif text-2xl">{value}</p>
      {hint ? <p className="mt-1 text-xs text-navy/50">{hint}</p> : null}
    </div>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-navy/10 bg-white p-4">
      <h3 className="mb-4 text-sm uppercase tracking-[0.14em] text-navy/50">{title}</h3>
      <div className="h-[280px] w-full">{children}</div>
    </div>
  );
}
