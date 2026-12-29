import { leadSchema, type LeadResponse } from "@/lib/lead";
import { isLimited } from "@/lib/rate-limit";
import { leadMessage, sendToTelegram } from "@/lib/telegram";

const MAX_BODY = 8_000;

function reply(body: LeadResponse, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clientIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local"
  );
}

export async function POST(request: Request) {
  if (isLimited(clientIp(request))) return reply({ ok: false, reason: "limit" }, 429);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply({ ok: false, reason: "invalid" }, 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply({ ok: false, reason: "invalid" }, 400);
  }

  const parsed = leadSchema.safeParse(json);
  // Honeypot to‘lgan bo‘lsa ham "yuborildi" demaymiz: brauzer uni xato to‘ldirgan bo‘lishi mumkin.
  if (!parsed.success || parsed.data.extra) return reply({ ok: false, reason: "invalid" }, 400);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Telegram sozlanmagan. Test ariza qabul qilindi:\n" + leadMessage(parsed.data));
      return reply({ ok: true });
    }
    console.error("Telegram sozlanmagan: TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID yo‘q.");
    return reply({ ok: false, reason: "unavailable" }, 503);
  }

  const sent = await sendToTelegram(token, chatId, leadMessage(parsed.data));
  return sent ? reply({ ok: true }) : reply({ ok: false, reason: "unavailable" }, 502);
}
