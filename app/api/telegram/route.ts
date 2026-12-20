import { timingSafeEqual } from "node:crypto";
import { handleUpdate } from "@/telegram/bot";

// Telegram's webhook for the prayer bot (see telegram/README.md).
// Telegram sends the secret chosen in setup-bot.mjs in this header; anything
// without it is ignored.
export async function POST(request: Request) {
  const expected = process.env.TELEGRAM_WEBHOOK_SECRET ?? "";
  const given = request.headers.get("x-telegram-bot-api-secret-token") ?? "";
  const valid =
    expected.length > 0 &&
    given.length === expected.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!valid) return new Response("forbidden", { status: 403 });

  try {
    await handleUpdate(await request.json());
  } catch (err) {
    console.error("telegram update failed:", err);
  }
  // Always 200 once authenticated, or Telegram keeps re-sending the update.
  return new Response("ok");
}
