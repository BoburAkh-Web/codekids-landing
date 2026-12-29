const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 6;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Xotiradagi oddiy cheklov: bitta IP’dan 10 daqiqada 6 ta urinish.
 * Vercel’da har server nusxasi o‘zicha sanaydi, oddiy spam uchun shu yetadi.
 */
export function isLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    const oldest = hits.keys().next().value;
    if (oldest !== undefined) hits.delete(oldest);
  }
  return false;
}
