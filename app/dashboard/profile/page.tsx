import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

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
            <p className="text-text-primary">{user?.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              User ID
            </label>
            <p className="text-text-primary font-mono text-xs">{user?.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
