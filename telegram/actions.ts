"use server";

import { savePrayerRequest } from "@/lib/prayer";
import type { FormState } from "@/lib/types";
import { verifyInitData } from "./init-data";

/**
 * The Mini App's prayer form. Same checks and same sheet as the website,
 * plus proof (the signed initData) that it was sent from inside Telegram.
 */
export async function submitTelegramPrayer(_prev: FormState, formData: FormData): Promise<FormState> {
  const token = process.env.TELEGRAM_BOT_TOKEN ?? "";
  const check = verifyInitData(String(formData.get("tg_init_data") ?? ""), token);
  if (!check.ok) return { error: "tg_open_in_telegram" };

  // Limit per Telegram account rather than per network.
  const rateKey = check.user ? `tg:${check.user.id}` : null;
  return savePrayerRequest(formData, "Telegram", rateKey);
}
