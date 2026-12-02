import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createProfile, getProfile, isSignupRole } from "@/lib/profile";
import { AUTH_TEXT } from "@/content/mk/auth";
export const instant = false;
async function chooseRole(formData: FormData) {
  "use server";

  const role = formData.get("role");
  if (!isSignupRole(role)) redirect("/onboarding");

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  await createProfile(data.user, role);
  redirect("/");
}

export default async function OnboardingPage() {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const existing = await getProfile(data.user.id);
  if (existing) redirect("/account");

  return (
    <main className="flex min-h-dvh items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <h1 className="text-center text-2xl font-bold text-gray-900">
          {AUTH_TEXT.onboardingTitle}
        </h1>
        <p className="mt-3 text-center text-base text-gray-600">
          {AUTH_TEXT.onboardingSubtitle}
        </p>

        <form action={chooseRole} className="mt-6 flex flex-col gap-3">
          <button
            type="submit"
            name="role"
            value="customer"
            className="h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-base font-medium text-gray-900 transition active:scale-[0.98] md:hover:bg-gray-50"
          >
            {AUTH_TEXT.chooseCustomer}
          </button>
          <button
            type="submit"
            name="role"
            value="handyman"
            className="h-12 w-full rounded-xl bg-orange-500 px-4 text-base font-medium text-white transition active:scale-[0.98] md:hover:bg-orange-600"
          >
            {AUTH_TEXT.chooseHandyman}
          </button>
        </form>
      </div>
    </main>
  );
}
