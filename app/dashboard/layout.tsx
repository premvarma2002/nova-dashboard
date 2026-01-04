import { Sidebar } from "@/components/dashboard/sidebar";
import { TopNavigation } from "@/components/dashboard/top-navigation";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const userData = {
    id: user.id,
    name: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
    email: user.email || "",
    avatar: user.user_metadata?.avatar_url,
  };

  return (
    <div className="min-h-screen bg-bg-tertiary">
      <Sidebar />
      <TopNavigation user={userData} />
      
      <main className="lg:ml-[312px] pt-[94px] min-h-screen">
        {children}
      </main>
    </div>
  );
}
