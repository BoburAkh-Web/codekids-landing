/**
 * Coin tizimi. Bo‘limdagi, savollardagi va hisoblagichdagi hamma raqam shu yerdan olinadi.
 * `enabled: false` bo‘lsa, bo‘lim va unga olib boradigan havolalar saytda ko‘rinmaydi.
 */
export const coins = {
  enabled: true as boolean,
  marketEveryMonths: 4,
  showGiftPrices: true as boolean,
  earn: [
    { id: "attendance", label: "Darsga kelish", coins: 10, timesPerMonth: 12 },
    { id: "homework", label: "Uy vazifasini bajarish", coins: 15, timesPerMonth: 12 },
    { id: "active", label: "Darsda faol qatnashish", coins: 5, timesPerMonth: 12 },
    { id: "extra", label: "Qo‘shimcha topshiriq", coins: 10, timesPerMonth: 8 },
    { id: "test", label: "Oylik test", coins: 40, timesPerMonth: 1 },
    { id: "project", label: "Oylik loyihani ko‘rsatish", coins: 40, timesPerMonth: 1 },
  ],
  gifts: [
    { id: "stickers", label: "CodeKids stikerlari", price: 200 },
    { id: "keychain", label: "Brelok", price: 400 },
    { id: "headphones", label: "Simli quloqchin", price: 800 },
    { id: "mouse", label: "Kompyuter sichqonchasi", price: 1200 },
    { id: "discount", label: "Kursga 100 000 so‘m chegirma", price: 2000 },
    { id: "wireless", label: "Simsiz quloqchin", price: 2500 },
  ],
  /** Hisoblagich ochilganda turadigan namuna. Belgilanadigan bandlarda 1 yoki 0. */
  start: { attendance: 12, homework: 8, extra: 0, active: 0, test: 1, project: 0 } as Record<string, number>,
};

export type EarnItem = (typeof coins.earn)[number];
export type Gift = (typeof coins.gifts)[number];
