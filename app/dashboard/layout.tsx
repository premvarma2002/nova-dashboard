import { Sidebar } from "@/components/dashboard/sidebar";
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { TopNavigation } from "@/components/dashboard/top-navigation";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let userData = null;

  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/auth/login");
    }

    userData = {
      id: user.id,
      name:
        user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
      email: user.email || "",
      avatar: user.user_metadata?.avatar_url,
    };
  } catch (error) {
    // If Supabase is not configured, use demo data
    console.warn("Supabase not configured, using demo data");
    userData = {
      id: "demo-user",
      name: "Demo User",
      email: "demo@example.com",
      avatar: undefined,
    };
  }

  return (
    <div className="min-h-screen bg-bg-tertiary">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar */}
      <MobileSidebar />

      {/* Top Navigation */}
      <TopNavigation user={userData} />

      {/* Main Content */}
      <main className="lg:ml-[312px] pt-[94px] min-h-screen">{children}</main>
    </div>
  );
}
