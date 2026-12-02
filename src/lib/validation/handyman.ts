import { CATEGORIES } from "@/content/mk/categories";
import { CITIES, SKOPJE_MUNICIPALITIES } from "@/content/mk/cities";

export const CONTACT_METHODS = ["call", "viber", "whatsapp"] as const;
export const PRICE_UNITS = [
  "per_hour",
  "per_job",
  "per_sqm",
  "by_agreement",
] as const;

type ContactMethod = (typeof CONTACT_METHODS)[number];
type PriceUnit = (typeof PRICE_UNITS)[number];

export type HandymanInput = {
  bio: string | null;
  yearsExperience: number | null;
  preferredContact: ContactMethod;
  phone: string;
  baseCityId: string;
  isAvailable: boolean;
  services: { categoryId: string; price: number | null; unit: PriceUnit }[];
  areas: { cityId: string; municipalityId: string | null }[];
};

export type ParseResult =
  | { ok: true; data: HandymanInput }
  | { ok: false; error: string };

// Accepts 070123456, 070 123 456, +38970123456 and 0038970123456.
export function normalizePhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  let digits: string;
  if (cleaned.startsWith("+389")) digits = cleaned.slice(4);
  else if (cleaned.startsWith("00389")) digits = cleaned.slice(5);
  else if (cleaned.startsWith("389")) digits = cleaned.slice(3);
  else if (cleaned.startsWith("0")) digits = cleaned.slice(1);
  else return null;
  return /^\d{8}$/.test(digits) ? `+389${digits}` : null;
}

const text = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value.trim() : "";

export function parseHandymanForm(formData: FormData): ParseResult {
  const bioRaw = text(formData.get("bio"));
  if (bioRaw.length > 500) return { ok: false, error: "bio" };

  const yearsRaw = text(formData.get("years"));
  let yearsExperience: number | null = null;
  if (yearsRaw !== "") {
    const years = Number(yearsRaw);
    if (!Number.isInteger(years) || years < 0 || years > 60) {
      return { ok: false, error: "years" };
    }
    yearsExperience = years;
  }

  const contact = text(formData.get("contact"));
  if (!(CONTACT_METHODS as readonly string[]).includes(contact)) {
    return { ok: false, error: "contact" };
  }

  const phone = normalizePhone(text(formData.get("phone")));
  if (!phone) return { ok: false, error: "phone" };

  const baseCityId = text(formData.get("baseCity"));
  if (!CITIES.some((city) => city.id === baseCityId)) {
    return { ok: false, error: "city" };
  }

  // Areas: unknown values are ignored, never trusted.
  const cityIds = new Set(
    formData
      .getAll("city")
      .map(String)
      .filter((id) => CITIES.some((city) => city.id === id)),
  );
  const municipalityIds = formData
    .getAll("municipality")
    .map(String)
    .filter((id) => SKOPJE_MUNICIPALITIES.some((m) => m.id === id));

  if (municipalityIds.length > 0) cityIds.add("skopje");
  if (cityIds.size === 0) return { ok: false, error: "areas" };

  const areas: HandymanInput["areas"] = [];
  for (const cityId of cityIds) {
    if (cityId === "skopje" && municipalityIds.length > 0) {
      for (const municipalityId of municipalityIds) {
        areas.push({ cityId, municipalityId });
      }
    } else {
      areas.push({ cityId, municipalityId: null });
    }
  }

  const services: HandymanInput["services"] = [];
  for (const category of CATEGORIES) {
    if (formData.get(`service_${category.id}`) !== "on") continue;

    const unitRaw = text(formData.get(`unit_${category.id}`));
    const unit = (PRICE_UNITS as readonly string[]).includes(unitRaw)
      ? (unitRaw as PriceUnit)
      : "by_agreement";

    let price: number | null = null;
    if (unit !== "by_agreement") {
      const parsed = Number(text(formData.get(`price_${category.id}`)));
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 1_000_000) {
        return { ok: false, error: "price" };
      }
      price = parsed;
    }

    services.push({ categoryId: category.id, price, unit });
  }
  if (services.length === 0) return { ok: false, error: "services" };

  return {
    ok: true,
    data: {
      bio: bioRaw === "" ? null : bioRaw,
      yearsExperience,
      preferredContact: contact as ContactMethod,
      phone,
      baseCityId,
      isAvailable: formData.get("available") === "on",
      services,
      areas,
    },
  };
}
