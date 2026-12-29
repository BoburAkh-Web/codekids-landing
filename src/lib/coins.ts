import { coins, type EarnItem } from "@/config/coins";

/** Har band bir oyda necha marta bajarilgani. Belgilanadigan bandlarda 1 yoki 0. */
export type CoinCounts = Record<string, number>;

/** Bular darsga bog‘liq: kelingan darslar sonidan ko‘p bo‘lmaydi. */
const perLesson = new Set(["homework", "active"]);

/** Slider emas, belgilash katagi bo‘ladigan bandlar */
export const isToggle = (item: EarnItem) => item.id === "active" || item.timesPerMonth === 1;

export function limitOf(item: EarnItem, counts: CoinCounts): number {
  if (!perLesson.has(item.id)) return item.timesPerMonth;
  return Math.min(item.timesPerMonth, counts.attendance ?? item.timesPerMonth);
}

export function timesOf(item: EarnItem, counts: CoinCounts): number {
  const limit = limitOf(item, counts);
  const value = counts[item.id] ?? 0;
  if (isToggle(item)) return value > 0 ? limit : 0;
  return Math.max(0, Math.min(value, limit));
}

export const monthlyCoins = (counts: CoinCounts) => coins.earn.reduce((sum, item) => sum + timesOf(item, counts) * item.coins, 0);

/** "100 000" qator oxirida ikkiga bo‘linib qolmasin */
export const keepNumber = (label: string) => label.replace(/(\d) (?=\d)/g, "$1\u00a0");

export const marketCoins = (monthly: number) => monthly * coins.marketEveryMonths;

export const maxMonthlyCoins = coins.earn.reduce((sum, item) => sum + item.timesPerMonth * item.coins, 0);
