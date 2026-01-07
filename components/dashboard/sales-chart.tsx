"use client";

import { TrendingUp, ChevronDown } from "lucide-react";
import { ChartDataPoint } from "@/lib/types/dashboard";

interface SalesChartProps {
  data: ChartDataPoint[];
  totalSales: string;
  trend: string;
}

export function SalesChart({ data, totalSales, trend }: SalesChartProps) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const yAxisLabels = ["$500", "$400", "$300", "$200", "$100", "$0"];

  // Simple path generation for demo purposes
  const generatePath = () => {
    const width = 637;
    const height = 395;
    const points = data.map((point, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - (point.value / 500) * height;
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")}`;
  };

  return (
    <div className="flex flex-col gap-4.5 p-4 pb-[18px] rounded-xl bg-bg-primary dark:bg-bg-primary">
      {/* Header */}
      <div className="flex items-center justify-between h-[58px]">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[15px] font-semibold leading-6 tracking-[-0.15px] text-brand-gray-700 dark:text-gray-400">
            Total Sales
          </h3>
          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-semibold leading-8 tracking-[-0.48px] text-text-primary dark:text-white">
              {totalSales}
            </span>
            <div className="flex items-center gap-0.5 px-2.5 py-1 rounded-md bg-brand-orange-50">
              <span className="text-[13px] font-semibold leading-4 tracking-[-0.13px] text-brand-orange-400">
                {trend}
              </span>
              <TrendingUp className="w-4 h-4 text-brand-orange-400" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Filter Button */}
        <button className="flex items-center gap-1 px-5 py-3.5 rounded-lg border border-brand-gray-200 dark:border-brand-gray-200 bg-bg-primary dark:bg-bg-primary hover:bg-gray-50 dark:hover:bg-[#2a2a2a] transition-colors">
          <span className="text-[13px] font-medium leading-4 tracking-[-0.13px] text-brand-gray-700 dark:text-gray-400">
            Weekly
          </span>
          <ChevronDown className="w-4 h-4 text-text-placeholder dark:text-gray-500" strokeWidth={1.5} />
        </button>
      </div>

      {/* Chart */}
      <div className="flex items-center gap-3.5 flex-1">
        {/* Y-Axis Labels */}
        <div className="flex flex-col justify-between h-full w-[31px]">
          {yAxisLabels.map((label) => (
            <span key={label} className="text-xs font-medium leading-3 tracking-[-0.12px] text-text-placeholder dark:text-gray-500">
              {label}
            </span>
          ))}
        </div>

        {/* Chart Area */}
        <div className="flex-1 relative h-[395px]">
          <svg
            viewBox="0 0 637 395"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            {/* Grid Lines */}
            <line x1="0" y1="0" x2="0" y2="392" stroke="currentColor" className="text-gray-200 dark:text-gray-700" />
            <line x1="0" y1="392" x2="635.5" y2="392" stroke="currentColor" className="text-gray-200 dark:text-gray-700" />

            {/* Gradient Fill */}
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#A280FF" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#A280FF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A280FF" stopOpacity="0" />
                <stop offset="4.5%" stopColor="#A280FF" />
                <stop offset="95%" stopColor="#A280FF" />
                <stop offset="100%" stopColor="#A280FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Area Chart */}
            <path
              d="M1.5 273C1.5 273 64.8449 153.819 131.331 153.819C198.52 153.819 204.077 251.679 268.74 251.679C350.482 251.679 316.829 74 398.571 74C458.182 74 454.205 158.087 508.195 170.766C533.451 176.698 548.912 165.967 574.373 170.766C599.332 175.471 635.5 194.275 635.5 194.275L635.5 394L1.5 394L1.5 273Z"
              fill="url(#areaGradient)"
            />

            {/* Line Chart */}
            <path
              d="M1.5 273C1.5 273 64.8449 153.819 131.331 153.819C198.52 153.819 204.077 251.679 268.74 251.679C350.482 251.679 316.829 74 398.571 74C458.182 74 454.205 158.087 508.195 170.766C533.451 176.698 548.912 165.967 574.373 170.766C599.332 175.471 635.5 194.275 635.5 194.275"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Tooltip Point */}
            <circle cx="248.5" cy="247" r="6" fill="#A280FF" stroke="white" strokeWidth="1" filter="drop-shadow(0 1px 2px rgba(16, 24, 40, 0.06)) drop-shadow(0 1px 3px rgba(16, 24, 40, 0.1))" />

            {/* Tooltip */}
            <g>
              <rect x="223" y="213.5" width="51" height="23" rx="5.5" fill="#212529" className="dark:fill-[#3a3a3a]" />
              <text x="248.5" y="229.364" fill="white" fontSize="12" fontWeight="500" textAnchor="middle" letterSpacing="-0.01em">
                $176
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* X-Axis Labels */}
      <div className="flex justify-between pl-[58px]">
        {days.map((day) => (
          <span key={day} className="text-xs font-medium leading-3 tracking-[-0.12px] text-text-placeholder dark:text-gray-500">
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}
