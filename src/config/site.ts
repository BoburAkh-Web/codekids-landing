/**
 * Saytdagi barcha o‘zgaruvchan ma’lumot shu yerda.
 * Bo‘sh qiymat ("") yoki `show...: false` bo‘lgan narsa saytda ko‘rinmaydi.
 */
export const site = {
  name: "CodeKids",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  slogan: "Farzandingizni AI davriga tayyorlaymiz",
  telegram: "codekids_uz" as string,
  instagram: "" as string,
  phone: "+998945411558" as string,
  showPhone: false as boolean,
  area: "Toshkent, Novza metro yaqinida" as string,
  address: "" as string,
  priceMonthly: 650000 as number,
  showPrice: true as boolean,
  promoFirstMonth: 500000 as number,
  showPromo: false as boolean,
  showAges: true as boolean,
  openingDate: "" as string,
  founderName: "" as string,
  partnerName: "" as string,
};

export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const instagramUrl = site.instagram ? `https://instagram.com/${site.instagram}` : "";
