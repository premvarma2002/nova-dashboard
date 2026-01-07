"use client";

import { MetricCard } from "@/components/dashboard/metric-card";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { ChevronDown } from "lucide-react";

const ANALYTICS_METRICS = [
  {
    id: "1",
    title: "Total Revenue",
    value: "$2,456,000",
    icon: "wallet" as const,
    trend: "up" as const,
    trendValue: "24%",
  },
  {
    id: "2",
    title: "Total Orders",
    value: "12,543",
    icon: "bag" as const,
    trend: "up" as const,
    trendValue: "18%",
  },
  {
    id: "3",
    title: "Conversion Rate",
    value: "3.24%",
    icon: "paper" as const,
    trend: "down" as const,
    trendValue: "2%",
  },
  {
    id: "4",
    title: "Avg Order Value",
    value: "$195.67",
    icon: "users" as const,
    trend: "up" as const,
    trendValue: "12%",
  },
];

const CHART_DATA = [
  { day: "Sun", value: 350 },
  { day: "Mon", value: 450 },
  { day: "Tue", value: 320 },
  { day: "Wed", value: 520 },
  { day: "Thu", value: 680 },
  { day: "Fri", value: 490 },
  { day: "Sat", value: 580 },
];

const TOP_PRODUCTS = [
  { name: "FundFlex UI Kit", revenue: "$54,230", orders: 1100, image: "💳" },
  { name: "Dashboard Template", revenue: "$48,920", orders: 825, image: "📊" },
  { name: "SaaS Dashboard", revenue: "$42,150", orders: 425, image: "🎯" },
  { name: "E-Commerce Template", revenue: "$38,640", orders: 486, image: "🛍️" },
];

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.96px] text-black">
          Sales Analytics
        </h1>
        <button className="flex items-center gap-1 h-[38px] px-5 py-3.5 rounded-lg border border-brand-gray-200 bg-white hover:bg-gray-50 transition-colors">
          <span className="text-[13px] font-medium text-brand-gray-700">
            Last 7 Days
          </span>
          <ChevronDown className="w-4 h-4 text-text-placeholder" strokeWidth={1.5} />
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ANALYTICS_METRICS.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Sales Chart */}
      <SalesChart
        data={CHART_DATA}
        totalSales="$3,234,500"
        trend="32%"
      />

      {/* Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products by Revenue */}
        <div className="bg-white rounded-xl p-6">
          <h3 className="text-lg font-semibold text-black mb-4">
            Top Products by Revenue
          </h3>
          <div className="space-y-4">
            {TOP_PRODUCTS.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-bg-tertiary transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-2xl">{product.image}</span>
                  <div>
                    <p className="text-[13px] font-semibold text-text-primary">
                      {product.name}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {product.orders.toLocaleString()} orders
                    </p>
                  </div>
                </div>
                <p className="text-[13px] font-semibold text-brand-primary-400">
                  {product.revenue}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics Summary */}
        <div className="space-y-6">
          {/* Traffic Sources */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="text-lg font-semibold text-black mb-4">
              Traffic Sources
            </h3>
            <div className="space-y-3">
              {[
                { source: "Direct", percentage: 35, color: "bg-brand-primary-400" },
                { source: "Organic", percentage: 28, color: "bg-brand-orange-400" },
                { source: "Referral", percentage: 22, color: "bg-blue-500" },
                { source: "Paid Ads", percentage: 15, color: "bg-green-500" },
              ].map((item) => (
                <div key={item.source} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-text-primary">
                      {item.source}
                    </span>
                    <span className="text-[13px] font-semibold text-text-secondary">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Insights */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="text-lg font-semibold text-black mb-4">
              Customer Insights
            </h3>
            <div className="space-y-3">
              {[
                { label: "New Customers", value: "2,341", change: "+12%" },
                { label: "Repeat Customers", value: "8,567", change: "+8%" },
                { label: "Avg Customer Value", value: "$487.50", change: "+5%" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-2 rounded-lg hover:bg-bg-tertiary transition-colors">
                  <div>
                    <p className="text-[13px] font-semibold text-text-primary">
                      {item.label}
                    </p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {item.value}
                    </p>
                  </div>
                  <span className="text-[13px] font-semibold text-brand-orange-400">
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
