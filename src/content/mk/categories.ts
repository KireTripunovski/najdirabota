export const CATEGORIES = [
  {
    id: "plumber",
    name: "Водоинсталатер",
    icon: "droplets",
    aliases: ["водоводџија", "vodoinstalater", "vodovodzija"],
  },
  {
    id: "electrician",
    name: "Електричар",
    icon: "zap",
    aliases: ["elektricar", "electrician"],
  },
  {
    id: "painter",
    name: "Молер",
    icon: "paint-roller",
    aliases: ["moler", "бојадисување"],
  },
  {
    id: "tiler",
    name: "Керамичар",
    icon: "grid-2x2",
    aliases: ["keramicar", "плочки"],
  },
  {
    id: "carpenter",
    name: "Столар",
    icon: "hammer",
    aliases: ["stolar", "дрводелец"],
  },
  {
    id: "air-conditioning",
    name: "Климатизација",
    icon: "snowflake",
    aliases: ["klimatizacija", "клима"],
  },
  {
    id: "drywall",
    name: "Гипсар",
    icon: "layers",
    aliases: ["gipsar", "гипс"],
  },
  {
    id: "metalwork",
    name: "Браварија",
    icon: "wrench",
    aliases: ["bavarija", "bravar", "бравар"],
  },
  {
    id: "roofer",
    name: "Покривач",
    icon: "house",
    aliases: ["pokrivac", "покрив"],
  },
  {
    id: "gardener",
    name: "Градинар",
    icon: "trees",
    aliases: ["gradinar", "градина"],
  },
  {
    id: "moving",
    name: "Селидби",
    icon: "truck",
    aliases: ["selidbi", "превоз"],
  },
  {
    id: "cleaning",
    name: "Чистење",
    icon: "sparkles",
    aliases: ["chistenje", "чистачка"],
  },
  {
    id: "general-repairs",
    name: "Разни поправки",
    icon: "tool-case",
    aliases: ["razni popravki", "мајстор"],
  },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const getCategory = (id: string) =>
  CATEGORIES.find((category) => category.id === id);

export const getCategoryName = (id: string) => getCategory(id)?.name ?? id;
