import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

// Checks the "initData" Telegram gives a Mini App when it opens. Telegram signs
// it with the bot's token, so a valid signature proves the request came from
// someone who opened the app inside Telegram.
// https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app

export type TelegramUser = { id: number; first_name?: string; last_name?: string; username?: string };

/** How long an opened Mini App may keep sending requests. */
const MAX_AGE_SECONDS = 24 * 60 * 60;

export function verifyInitData(
  initData: string,
  botToken: string,
  now: number = Date.now()
): { ok: true; user: TelegramUser | null } | { ok: false } {
  if (!initData || !botToken) return { ok: false };
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash || !/^[0-9a-f]{64}$/.test(hash)) return { ok: false };

  // Every field except hash, sorted by name, as "key=value" lines.
  const check = [...params.entries()]
    .filter(([key]) => key !== "hash")
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");
  const secret = createHmac("sha256", "WebAppData").update(botToken).digest();
  const expected = createHmac("sha256", secret).update(check).digest();
  if (!timingSafeEqual(expected, Buffer.from(hash, "hex"))) return { ok: false };

  const authDate = Number(params.get("auth_date"));
  if (!Number.isFinite(authDate) || now / 1000 - authDate > MAX_AGE_SECONDS) return { ok: false };

  let user: TelegramUser | null = null;
  try {
    const raw = params.get("user");
    if (raw) user = JSON.parse(raw) as TelegramUser;
  } catch {
    user = null;
  }
  return { ok: true, user };
}
