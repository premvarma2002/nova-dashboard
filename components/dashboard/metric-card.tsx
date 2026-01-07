import { Wallet, FileText, Users, ShoppingBag, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { MetricData } from "@/lib/types/dashboard";

const iconMap = {
  wallet: Wallet,
  paper: FileText,
  users: Users,
  bag: ShoppingBag,
};

interface MetricCardProps {
  metric: MetricData;
}

export function MetricCard({ metric }: MetricCardProps) {
  const Icon = iconMap[metric.icon];
  const isUp = metric.trend === "up";

  return (
    <div className="flex flex-col gap-3.5 p-4 pb-4 rounded-xl bg-bg-primary dark:bg-bg-primary">
      <div className="flex items-center gap-2.5">
        {/* Icon */}
        <div className="flex items-center justify-center p-1.5 rounded-lg bg-brand-primary-50 dark:bg-[#2a2a3a]">
          <Icon className="w-6 h-6 text-brand-primary-400" />
        </div>

        {/* Title */}
        <h3 className="flex-1 text-[15px] font-semibold leading-6 tracking-[-0.15px] text-text-secondary dark:text-gray-400">
          {metric.title}
        </h3>

        {/* Trend Badge */}
        <div className={cn(
          "flex items-center gap-0.5 px-2.5 py-1 rounded-md",
          isUp ? "bg-brand-orange-50" : "bg-brand-red-50"
        )}>
          <span className={cn(
            "text-[13px] font-semibold leading-4 tracking-[-0.13px]",
            isUp ? "text-brand-orange-400" : "text-brand-red-400"
          )}>
            {metric.trendValue}
          </span>
          {isUp ? (
            <TrendingUp className={cn("w-4 h-4", "text-brand-orange-400")} strokeWidth={1.5} />
          ) : (
            <TrendingDown className={cn("w-4 h-4", "text-brand-red-400")} strokeWidth={1.5} />
          )}
        </div>
      </div>

      {/* Value */}
      <div className="text-[32px] font-semibold leading-10 tracking-[-0.96px] text-text-primary dark:text-white">
        {metric.value}
      </div>
    </div>
  );
}
