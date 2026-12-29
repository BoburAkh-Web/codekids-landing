import { trackList, type TrackId } from "@/content/tracks";

export const AGES = Array.from({ length: 12 }, (_, i) => i + 7);

export function trackForAge(age: number): TrackId {
  const found = trackList.find((t) => age >= t.ages[0] && age <= t.ages[1]);
  return found?.id ?? "junior";
}

export function formatSum(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}
