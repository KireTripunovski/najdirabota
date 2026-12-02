import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/profile";
import { MainNav } from "@/components/main-nav";
import { connection } from "next/server";
export const instant = false;

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const profile = await getProfile(data.user.id);
  if (!profile) redirect("/onboarding");

  return (
    <div className="flex min-h-dvh flex-col bg-gray-50">
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 md:pb-8">
        {children}
      </main>
      <div className="md:order-first">
        <MainNav />
      </div>
    </div>
  );
}
