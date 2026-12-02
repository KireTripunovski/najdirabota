"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { getProfile } from "@/lib/profile";
import { parseHandymanForm } from "@/lib/validation/handyman";

export async function saveHandymanProfile(formData: FormData) {
  // Identity comes from the session, never from the form.
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  // Permission comes from our database, never from user metadata.
  const profile = await getProfile(data.user.id);
  if (!profile || profile.role !== "handyman" || !profile.handymanProfile) {
    redirect("/profile");
  }

  const result = parseHandymanForm(formData);
  if (!result.ok) redirect(`/profile/handyman?error=${result.error}`);

  const input = result.data;
  const id = profile.id;

  await prisma.$transaction(async (tx) => {
    await tx.profile.update({
      where: { id },
      data: { phone: input.phone, cityId: input.baseCityId },
    });

    await tx.handymanProfile.update({
      where: { profileId: id },
      data: {
        bio: input.bio,
        yearsExperience: input.yearsExperience,
        preferredContact: input.preferredContact,
        isAvailable: input.isAvailable,
        baseCityId: input.baseCityId,
      },
    });

    await tx.handymanService.deleteMany({ where: { handymanId: id } });
    await tx.handymanService.createMany({
      data: input.services.map((service) => ({
        handymanId: id,
        categoryId: service.categoryId,
        startingPrice: service.price,
        priceUnit: service.unit,
      })),
    });

    await tx.handymanArea.deleteMany({ where: { handymanId: id } });
    await tx.handymanArea.createMany({
      data: input.areas.map((area) => ({
        handymanId: id,
        cityId: area.cityId,
        municipalityId: area.municipalityId,
      })),
    });
  });

  redirect("/profile?saved=1");
}
