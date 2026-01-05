import { ChevronDown } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { PopularProducts } from "@/components/dashboard/popular-products";
import { PromoCard } from "@/components/dashboard/promo-card";
import { Sidebar } from "@/components/dashboard/sidebar";
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { TopNavigation } from "@/components/dashboard/top-navigation";
import { DashboardUser } from "@/components/dashboard/dashboard-user";
import { getDashboardData } from "@/lib/actions/dashboard";
import { Suspense } from "react";

async function HomeContent() {
  const dashboardData = await getDashboardData();
  const user = await DashboardUser();

  return (
    <div className="min-h-screen bg-bg-tertiary">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar */}
      <MobileSidebar />

      {/* Top Navigation */}
      <TopNavigation user={user} />

      {/* Main Content */}
      <main className="lg:ml-[312px] pt-[94px] min-h-screen">
        <div className="p-6 pb-10">
          {/* Title & Filter */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.96px] text-black">
              Dashboard
            </h1>
            <button className="flex items-center gap-1 h-[38px] px-5 py-3.5 rounded-lg border border-brand-gray-200 bg-white hover:bg-gray-50 transition-colors">
              <span className="text-[13px] font-medium leading-4 tracking-[-0.13px] text-brand-gray-700">
                Filter by Date
              </span>
              <ChevronDown className="w-4 h-4 text-text-placeholder" strokeWidth={1.5} />
            </button>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Metrics Cards - First Column */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {dashboardData.metrics.slice(0, 2).map((metric) => (
                  <MetricCard key={metric.id} metric={metric} />
                ))}
              </div>
            </div>

            {/* Metrics Cards - Second Column */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {dashboardData.metrics.slice(2, 4).map((metric) => (
                  <MetricCard key={metric.id} metric={metric} />
                ))}
              </div>
            </div>

            {/* Progress Chart & Popular Products - Third Column */}
            <div className="space-y-6">
              <ProgressChart percentage={dashboardData.targetSales} />
              <PopularProducts products={dashboardData.popularProducts} />
              <PromoCard />
            </div>
          </div>

          {/* Sales Chart - Full Width */}
          <div className="mt-6">
            <SalesChart
              data={dashboardData.chartData}
              totalSales="$1,124,000"
              trend="16%"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function HomeFallback() {
  return (
    <div className="min-h-screen bg-bg-tertiary">
      <Sidebar />
      <MobileSidebar />
      <div className="lg:ml-[312px] pt-[94px] min-h-screen">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="space-y-4">
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomeContent />
    </Suspense>
  );
}
