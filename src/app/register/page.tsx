import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RegisterCard } from "./register-card";
import { connection } from "next/server";

export const instant = false;

export default async function RegisterPage() {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) redirect("/account");

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gray-50 px-4 py-8">
      <RegisterCard />
    </main>
  );
}
