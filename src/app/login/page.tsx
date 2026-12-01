import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AUTH_TEXT } from "@/content/mk/auth";
import { GoogleButton } from "@/components/google-button";
import { connection } from "next/server";

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) redirect("/account");

  const { error } = await searchParams;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          {AUTH_TEXT.loginTitle}
        </h1>
        <p className="mt-3 text-base text-gray-600">
          {AUTH_TEXT.loginSubtitle}
        </p>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {AUTH_TEXT.loginError}
          </p>
        )}

        <div className="mt-6">
          <GoogleButton />
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          {AUTH_TEXT.noAccount}{" "}
          <Link href="/register" className="font-medium text-orange-600">
            {AUTH_TEXT.registerLink}
          </Link>
        </p>
      </div>
    </main>
  );
}
