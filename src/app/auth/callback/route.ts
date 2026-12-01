import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const role = searchParams.get("role");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const { data } = await supabase.auth.getUser();
      const hasRole = Boolean(data.user?.user_metadata?.role);

      // Only set the role the first time, so logging in later cannot change it.
      if (!hasRole && (role === "customer" || role === "handyman")) {
        await supabase.auth.updateUser({ data: { role } });
      }

      return NextResponse.redirect(`${origin}/account`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
