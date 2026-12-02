import type { User } from "@supabase/supabase-js";
import { prisma } from "@/lib/prisma";

export type SignupRole = "customer" | "handyman";

export function isSignupRole(value: unknown): value is SignupRole {
  return value === "customer" || value === "handyman";
}

// Creates the profile once. If it already exists, nothing is changed,
// so logging in again can never change a role.
export async function createProfile(user: User, role: SignupRole) {
  if (!user.email) throw new Error("Signed-in user has no email");

  const meta = user.user_metadata ?? {};
  const fullName = String(
    meta.full_name ?? meta.name ?? user.email.split("@")[0],
  ).slice(0, 100);
  const avatarUrl = (meta.avatar_url ?? meta.picture ?? null) as string | null;

  return prisma.profile.upsert({
    where: { id: user.id },
    update: {},
    create: {
      id: user.id,
      email: user.email,
      fullName,
      avatarUrl,
      role,
      ...(role === "handyman" ? { handymanProfile: { create: {} } } : {}),
    },
  });
}

export async function getProfile(userId: string) {
  return prisma.profile.findUnique({
    where: { id: userId },
    include: { handymanProfile: true },
  });
}
