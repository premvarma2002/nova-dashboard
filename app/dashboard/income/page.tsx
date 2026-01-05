"use client";

import { ChevronDown, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";

const INCOME_METRICS = [
  {
    id: "1",
    title: "Total Income",
    value: "$156,750",
    icon: "wallet" as const,
    trend: "up" as const,
    trendValue: "28%",
  },
  {
    id: "2",
    title: "Net Income",
    value: "$92,450",
    icon: "paper" as const,
    trend: "up" as const,
    trendValue: "15%",
  },
  {
    id: "3",
    title: "Expenses",
    value: "$64,300",
    icon: "bag" as const,
    trend: "down" as const,
    trendValue: "8%",
  },
  {
    id: "4",
    title: "Profit Margin",
    value: "58.95%",
    icon: "users" as const,
    trend: "up" as const,
    trendValue: "12%",
  },
];

const INCOME_BREAKDOWN = [
  { source: "Product Sales", amount: 95000, percentage: 60.6, color: "bg-brand-primary-400" },
  { source: "Services", amount: 42000, percentage: 26.8, color: "bg-brand-orange-400" },
  { source: "Subscriptions", amount: 19750, percentage: 12.6, color: "bg-blue-500" },
];

const EXPENSE_BREAKDOWN = [
  { category: "Operations", amount: 25000, percentage: 38.8, color: "bg-red-500" },
  { category: "Marketing", amount: 18750, percentage: 29.1, color: "bg-yellow-500" },
  { category: "Staff", amount: 15000, percentage: 23.3, color: "bg-green-500" },
  { category: "Infrastructure", amount: 5550, percentage: 8.6, color: "bg-purple-500" },
];

const MONTHLY_INCOME = [
  { month: "January", income: 125000, expenses: 52000, net: 73000 },
  { month: "February", income: 132000, expenses: 54000, net: 78000 },
  { month: "March", income: 145000, expenses: 58000, net: 87000 },
  { month: "April", income: 138000, expenses: 56000, net: 82000 },
  { month: "May", income: 151000, expenses: 61000, net: 90000 },
  { month: "June", income: 156750, expenses: 64300, net: 92450 },
];

export default function IncomePage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.96px] text-black">
          Income & Expenses
        </h1>
        <button className="flex items-center gap-1 h-[38px] px-5 py-3.5 rounded-lg border border-brand-gray-200 bg-white hover:bg-gray-50 transition-colors">
          <span className="text-[13px] font-medium text-brand-gray-700">
            This Year
          </span>
          <ChevronDown className="w-4 h-4 text-text-placeholder" strokeWidth={1.5} />
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {INCOME_METRICS.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Income & Expense Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income Breakdown */}
        <div className="bg-white rounded-xl p-6">
          <h3 className="text-lg font-semibold text-black mb-6">
            Income Breakdown
          </h3>
          <div className="space-y-4">
            {INCOME_BREAKDOWN.map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-[13px] font-semibold text-text-primary">
                      {item.source}
                    </p>
                    <p className="text-xs text-text-secondary">
                      ${item.amount.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-[13px] font-semibold text-text-secondary">
                    {item.percentage}%
                  </span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Breakdown */}
        <div className="bg-white rounded-xl p-6">
          <h3 className="text-lg font-semibold text-black mb-6">
            Expense Breakdown
          </h3>
          <div className="space-y-4">
            {EXPENSE_BREAKDOWN.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-[13px] font-semibold text-text-primary">
                      {item.category}
                    </p>
                    <p className="text-xs text-text-secondary">
                      ${item.amount.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-[13px] font-semibold text-text-secondary">
                    {item.percentage}%
                  </span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Income Table */}
      <div className="bg-white rounded-xl overflow-hidden">
        <div className="p-6 border-b border-brand-gray-200">
          <h3 className="text-lg font-semibold text-black">
            Monthly Income Trend
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-gray-200 bg-bg-tertiary">
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-text-secondary">
                  Month
                </th>
                <th className="px-6 py-4 text-right text-[13px] font-semibold text-text-secondary">
                  Income
                </th>
                <th className="px-6 py-4 text-right text-[13px] font-semibold text-text-secondary">
                  Expenses
                </th>
                <th className="px-6 py-4 text-right text-[13px] font-semibold text-text-secondary">
                  Net Income
                </th>
                <th className="px-6 py-4 text-right text-[13px] font-semibold text-text-secondary">
                  Change
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-200">
              {MONTHLY_INCOME.map((item, index) => {
                const prevNet = index > 0 ? MONTHLY_INCOME[index - 1].net : item.net;
                const change = ((item.net - prevNet) / prevNet) * 100;
                return (
                  <tr key={item.month} className="hover:bg-bg-tertiary transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-[13px] font-semibold text-text-primary">
                        {item.month}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[13px] font-semibold text-green-600">
                        ${item.income.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[13px] font-semibold text-red-600">
                        ${item.expenses.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[13px] font-semibold text-text-primary">
                        ${item.net.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {change > 0 ? (
                          <ArrowUpRight className="w-4 h-4 text-green-600" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-600" />
                        )}
                        <span className={cn(
                          "text-[13px] font-semibold",
                          change > 0 ? "text-green-600" : "text-red-600"
                        )}>
                          {Math.abs(change).toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}
