import { createClient } from "@/lib/supabase/server";
import { User } from "@/lib/types/dashboard";

export async function DashboardUser(): Promise<User> {
  const supabase = await createClient();

  if (!supabase) {
    // No Supabase, return demo user
    return {
      id: "demo-user",
      name: "Demo User",
      email: "demo@example.com",
      avatar: undefined,
    };
  }

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        id: "anonymous",
        name: "Guest",
        email: "guest@example.com",
        avatar: undefined,
      };
    }

    return {
      id: user.id,
      name: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
      email: user.email || "",
      avatar: user.user_metadata?.avatar_url,
    };
  } catch (error) {
    // Auth error, return demo user
    return {
      id: "demo-user",
      name: "Demo User",
      email: "demo@example.com",
      avatar: undefined,
    };
  }
}
