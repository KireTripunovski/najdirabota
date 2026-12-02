import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/profile";
import { AUTH_TEXT } from "@/content/mk/auth";
import { connection } from "next/server";
import Link from "next/link";
import { HANDYMAN_TEXT } from "@/content/mk/handyman";
const ROLE_TEXT = {
  customer: AUTH_TEXT.roleCustomer,
  handyman: AUTH_TEXT.roleHandyman,
  admin: AUTH_TEXT.roleAdmin,
} as const;
export const instant = false;
export default async function ProfilePage() {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const profile = await getProfile(data.user.id);
  if (!profile) redirect("/onboarding");

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold text-gray-900">
        {AUTH_TEXT.accountTitle}
      </h1>
      <p className="mt-4 text-lg text-gray-800">{profile.fullName}</p>
      <p className="text-gray-500">{profile.email}</p>
      <p className="mt-2 text-sm text-gray-600">
        {AUTH_TEXT.roleLabel}: {ROLE_TEXT[profile.role]}
      </p>
      {profile.role === "handyman" && (
        <Link
          href="/profile/handyman"
          className="mt-4 inline-flex h-12 items-center rounded-xl bg-orange-500 px-5 text-base font-semibold text-white md:hover:bg-orange-600"
        >
          {HANDYMAN_TEXT.editLink}
        </Link>
      )}
      <form action="/auth/signout" method="post" className="mt-6">
        <button
          type="submit"
          className="h-12 w-full rounded-xl bg-gray-900 px-4 text-base font-medium text-white active:scale-[0.98] md:w-auto"
        >
          {AUTH_TEXT.signOut}
        </button>
      </form>
    </div>
  );
}
