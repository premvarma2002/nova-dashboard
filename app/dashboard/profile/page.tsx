import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
  const supabase = await createClient();
  let user = null;

  if (supabase) {
    try {
      const result = await supabase.auth.getUser();
      user = result.data?.user;
    } catch (error) {
      console.warn("Failed to get user:", error);
    }
  }

  const userEmail = user?.email || "demo@example.com";
  const userId = user?.id || "demo-user-id";

  return (
    <div className="p-6">
      <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.96px] text-black mb-6">
        Profile
      </h1>
      <div className="bg-white rounded-xl p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Email
            </label>
            <p className="text-text-primary">{userEmail}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              User ID
            </label>
            <p className="text-text-primary font-mono text-xs">{userId}</p>
          </div>
          {!supabase && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                💡 <strong>Demo Mode:</strong> Supabase is not configured. Connect your Supabase project to see real user data.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
