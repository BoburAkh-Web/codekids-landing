const PREFIX = "998";

/** Matndan mahalliy 9 ta raqamni ajratadi (+998 siz). */
export function localDigits(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+") && digits.startsWith(PREFIX)) digits = digits.slice(3);
  // 998901234567 ko‘rinishida nusxa qo‘yilgan yoki prefiks ikki marta yozilgan bo‘lsa
  if (digits.length > 9 && digits.startsWith(PREFIX)) digits = digits.slice(3);
  if (digits.length === 10 && digits.startsWith("8")) digits = digits.slice(1);
  return digits.slice(0, 9);
}

/** +998 (90) 123-45-67. Chala raqam ham to‘g‘ri formatlanadi. */
export function formatPhone(raw: string): string {
  // Foydalanuvchi prefiksni qo‘lda yozayotgan bo‘lsa, xalaqit bermaymiz.
  if (/^\+(9(9(8)?)?)?$/.test(raw.trim())) return raw.trim();
  const d = localDigits(raw);
  if (!d) return "";
  let out = `+998 (${d.slice(0, 2)}`;
  if (d.length > 2) out += `) ${d.slice(2, 5)}`;
  if (d.length > 5) out += `-${d.slice(5, 7)}`;
  if (d.length > 7) out += `-${d.slice(7, 9)}`;
  return out;
}

export function isFullPhone(raw: string): boolean {
  return localDigits(raw).length === 9;
}

export function toE164(raw: string): string {
  return `+${PREFIX}${localDigits(raw)}`;
}
