import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/profile";
import { prisma } from "@/lib/prisma";
import { CATEGORIES } from "@/content/mk/categories";
import { CITIES, SKOPJE_MUNICIPALITIES } from "@/content/mk/cities";
import { HANDYMAN_TEXT as T } from "@/content/mk/handyman";
import { saveHandymanProfile } from "./actions";

const inputClass =
  "h-12 w-full rounded-xl border border-gray-300 bg-white px-3 text-base text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200";

export default async function HandymanSetupPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const profile = await getProfile(data.user.id);
  if (!profile) redirect("/onboarding");
  if (profile.role !== "handyman" || !profile.handymanProfile) {
    redirect("/profile");
  }

  const [services, areas] = await Promise.all([
    prisma.handymanService.findMany({ where: { handymanId: profile.id } }),
    prisma.handymanArea.findMany({ where: { handymanId: profile.id } }),
  ]);

  const { error } = await searchParams;
  const errorText = error
    ? T.errors[error as keyof typeof T.errors]
    : undefined;

  const handyman = profile.handymanProfile;
  const serviceByCategory = new Map(services.map((s) => [s.categoryId, s]));
  const selectedCities = new Set(areas.map((a) => a.cityId));
  const selectedMunicipalities = new Set(
    areas.flatMap((a) => (a.municipalityId ? [a.municipalityId] : [])),
  );

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/profile"
        className="inline-flex min-h-11 items-center text-sm font-medium text-gray-600 md:hover:text-gray-900"
      >
        {T.backToProfile}
      </Link>

      <h1 className="mt-2 text-2xl font-bold text-gray-900">{T.title}</h1>
      <p className="mt-2 text-gray-600">{T.subtitle}</p>

      {errorText && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {errorText}
        </p>
      )}

      <form action={saveHandymanProfile} className="mt-6 space-y-8">
        <section className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            {T.aboutTitle}
          </h2>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              {T.bioLabel}
            </span>
            <textarea
              name="bio"
              rows={4}
              maxLength={500}
              defaultValue={handyman.bio ?? ""}
              placeholder={T.bioPlaceholder}
              className="mt-1 w-full rounded-xl border border-gray-300 bg-white p-3 text-base text-gray-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              {T.yearsLabel}
            </span>
            <input
              name="years"
              type="number"
              min={0}
              max={60}
              inputMode="numeric"
              defaultValue={handyman.yearsExperience ?? ""}
              className={`mt-1 ${inputClass}`}
            />
          </label>
        </section>

        <section className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            {T.contactTitle}
          </h2>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              {T.phoneLabel}
            </span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              defaultValue={profile.phone ?? ""}
              className={`mt-1 ${inputClass}`}
            />
            <span className="mt-1 block text-xs text-gray-500">
              {T.phoneHelp}
            </span>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              {T.contactMethodLabel}
            </span>
            <select
              name="contact"
              defaultValue={handyman.preferredContact}
              className={`mt-1 ${inputClass}`}
            >
              {Object.entries(T.contactMethods).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            {T.areasTitle}
          </h2>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">
              {T.baseCityLabel}
            </span>
            <select
              name="baseCity"
              required
              defaultValue={handyman.baseCityId ?? ""}
              className={`mt-1 ${inputClass}`}
            >
              <option value="" disabled>
                {T.baseCityPlaceholder}
              </option>
              {CITIES.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="text-sm text-gray-600">{T.areasHelp}</legend>
            <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
              {CITIES.map((city) => (
                <label
                  key={city.id}
                  className="flex min-h-11 items-center gap-2 rounded-lg border border-gray-200 px-3 text-sm text-gray-800"
                >
                  <input
                    type="checkbox"
                    name="city"
                    value={city.id}
                    defaultChecked={selectedCities.has(city.id)}
                    className="h-4 w-4 accent-orange-500"
                  />
                  {city.name}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium text-gray-700">
              {T.municipalitiesTitle}
            </legend>
            <p className="text-xs text-gray-500">{T.municipalitiesHelp}</p>
            <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
              {SKOPJE_MUNICIPALITIES.map((m) => (
                <label
                  key={m.id}
                  className="flex min-h-11 items-center gap-2 rounded-lg border border-gray-200 px-3 text-sm text-gray-800"
                >
                  <input
                    type="checkbox"
                    name="municipality"
                    value={m.id}
                    defaultChecked={selectedMunicipalities.has(m.id)}
                    className="h-4 w-4 accent-orange-500"
                  />
                  {m.name}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            {T.servicesTitle}
          </h2>
          <p className="text-sm text-gray-600">{T.servicesHelp}</p>

          <div className="space-y-3">
            {CATEGORIES.map((category) => {
              const current = serviceByCategory.get(category.id);
              return (
                <div
                  key={category.id}
                  className="rounded-xl border border-gray-200 p-3"
                >
                  <label className="flex min-h-11 items-center gap-3 text-base font-medium text-gray-900">
                    <input
                      type="checkbox"
                      name={`service_${category.id}`}
                      defaultChecked={Boolean(current)}
                      className="h-5 w-5 accent-orange-500"
                    />
                    {category.name}
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="text-xs text-gray-600">
                        {T.priceLabel}
                      </span>
                      <input
                        name={`price_${category.id}`}
                        type="number"
                        min={1}
                        inputMode="numeric"
                        defaultValue={current?.startingPrice ?? ""}
                        className={`mt-1 ${inputClass}`}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs text-gray-600">
                        {T.unitLabel}
                      </span>
                      <select
                        name={`unit_${category.id}`}
                        defaultValue={current?.priceUnit ?? "by_agreement"}
                        className={`mt-1 ${inputClass}`}
                      >
                        {Object.entries(T.units).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <label className="flex min-h-12 items-center gap-3 rounded-2xl bg-white p-5 text-base font-medium text-gray-900 shadow-sm">
          <input
            type="checkbox"
            name="available"
            defaultChecked={handyman.isAvailable}
            className="h-5 w-5 accent-orange-500"
          />
          {T.availableLabel}
        </label>

        <button
          type="submit"
          className="h-12 w-full rounded-xl bg-orange-500 px-4 text-base font-semibold text-white transition active:scale-[0.98] md:w-auto md:px-10 md:hover:bg-orange-600"
        >
          {T.save}
        </button>
      </form>
    </div>
  );
}
