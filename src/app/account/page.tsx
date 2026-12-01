import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AUTH_TEXT } from "@/content/mk/auth";
export const instant = false;
export default async function AccountPage() {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const name = data.user.user_metadata?.full_name ?? data.user.email;

  return (
    <main className="mx-auto min-h-dvh w-full max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">
        {AUTH_TEXT.accountTitle}
      </h1>
      <p className="mt-4 text-lg text-gray-800">{name}</p>
      <p className="text-gray-500">{data.user.email}</p>

      <form action="/auth/signout" method="post" className="mt-6">
        <button
          type="submit"
          className="h-12 w-full rounded-xl bg-gray-900 px-4 text-base font-medium text-white active:scale-[0.98] md:w-auto"
        >
          {AUTH_TEXT.signOut}
        </button>
      </form>
    </main>
  );
}
