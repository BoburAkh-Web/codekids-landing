import "server-only";
import { tracks } from "@/content/tracks";
import { ui } from "@/content/ui";
import type { LeadValues } from "./lead";
import { formatPhone, toE164 } from "./phone";

export function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function leadMessage(lead: LeadValues): string {
  const track = lead.track === "maslahat" ? ui.form.advice : tracks[lead.track].name;
  const lines = [
    "<b>Yangi ariza: bepul sinov darsi</b>",
    "",
    `<b>Ota-ona:</b> ${escapeHtml(lead.name)}`,
    `<b>Telefon:</b> ${toE164(lead.phone)} (${formatPhone(lead.phone)})`,
    `<b>O‘quvchining yoshi:</b> ${escapeHtml(lead.age)}`,
    `<b>Yo‘nalish:</b> ${escapeHtml(track)}`,
  ];
  if (lead.note) lines.push(`<b>Izoh:</b> ${escapeHtml(lead.note)}`);
  return lines.join("\n");
}

/** Telegram xabarni qabul qilgani tasdiqlansagina true qaytaradi. */
export async function sendToTelegram(token: string, chatId: string, text: string): Promise<boolean> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        link_preview_options: { is_disabled: true },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const data: unknown = await res.json().catch(() => null);
    const ok = res.ok && typeof data === "object" && data !== null && "ok" in data && data.ok === true;
    // Token log’ga tushmasin: faqat status yoziladi.
    if (!ok) console.error(`Telegram xabarni qabul qilmadi, status: ${res.status}`);
    return ok;
  } catch (error) {
    console.error("Telegram bilan bog‘lanib bo‘lmadi:", error instanceof Error ? error.name : "noma’lum xato");
    return false;
  }
}
