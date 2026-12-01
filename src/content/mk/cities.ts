export const CITIES = [
  { id: "skopje", name: "Скопје" },
  { id: "bitola", name: "Битола" },
  { id: "kumanovo", name: "Куманово" },
  { id: "prilep", name: "Прилеп" },
  { id: "tetovo", name: "Тетово" },
  { id: "veles", name: "Велес" },
  { id: "ohrid", name: "Охрид" },
  { id: "shtip", name: "Штип" },
  { id: "strumica", name: "Струмица" },
  { id: "gostivar", name: "Гостивар" },
  { id: "kavadarci", name: "Кавадарци" },
  { id: "kichevo", name: "Кичево" },
  { id: "struga", name: "Струга" },
  { id: "gevgelija", name: "Гевгелија" },
  { id: "radovish", name: "Радовиш" },
] as const;

export type CityId = (typeof CITIES)[number]["id"];

// Skopje is split into municipalities because people search by neighborhood.
export const SKOPJE_MUNICIPALITIES = [
  { id: "aerodrom", name: "Аеродром" },
  { id: "butel", name: "Бутел" },
  { id: "gazi-baba", name: "Гази Баба" },
  { id: "gjorche-petrov", name: "Ѓорче Петров" },
  { id: "karposh", name: "Карпош" },
  { id: "kisela-voda", name: "Кисела Вода" },
  { id: "saraj", name: "Сарај" },
  { id: "centar", name: "Центар" },
  { id: "chair", name: "Чаир" },
  { id: "shuto-orizari", name: "Шуто Оризари" },
] as const;

export type MunicipalityId = (typeof SKOPJE_MUNICIPALITIES)[number]["id"];

export const getCityName = (id: string) =>
  CITIES.find((city) => city.id === id)?.name ?? id;
