import { Sidebar } from "@/components/dashboard/sidebar";
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { TopNavigation } from "@/components/dashboard/top-navigation";
import { DashboardUser } from "@/components/dashboard/dashboard-user";
import { Suspense } from "react";

async function DashboardContent({
  children,
}: {
  children: React.ReactNode;
}) {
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
      <main className="lg:ml-[312px] pt-[94px] min-h-screen">{children}</main>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<DashboardLayoutFallback />}>
      <DashboardContent>{children}</DashboardContent>
    </Suspense>
  );
}

function DashboardLayoutFallback() {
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
