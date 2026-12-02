import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createProfile, getProfile, isSignupRole } from "@/lib/profile";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const role = searchParams.get("role");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (user) {
        try {
          const existing = await getProfile(user.id);

          if (!existing) {
            // Only "customer" and "handyman" are accepted. Admin can never come from a URL.
            if (isSignupRole(role)) {
              await createProfile(user, role);
            } else {
              return NextResponse.redirect(`${origin}/onboarding`);
            }
          }

          return NextResponse.redirect(`${origin}/`);
        } catch (e) {
          console.error(e);
        }
      }
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
