import "server-only";
import { allowSubmission } from "@/lib/rate-limit";
import { appendPrayer } from "@/lib/sheets";
import type { FormState } from "@/lib/types";

/**
 * Checks a prayer form and adds it to the prayer sheet. Shared by the website
 * (/pray) and the Telegram Mini App, so both behave exactly the same.
 * `rateKey` identifies the sender for the hourly limit (network or Telegram user).
 */
export async function savePrayerRequest(
  formData: FormData,
  source: "Website" | "Telegram",
  rateKey: string | null
): Promise<FormState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const body = String(formData.get("body") ?? "").trim();
  const anonymous = formData.get("anonymous") === "on";
  const name = anonymous ? "" : String(formData.get("name") ?? "").trim().slice(0, 80);

  if (body.length < 5) return { error: "pray_too_short" };
  if (body.length > 2000) return { error: "error_generic" };
  if (!(await allowSubmission(rateKey))) return { error: "pray_rate_limited" };

  const saved = await appendPrayer({ source, name, request: body });
  return saved ? { ok: true } : { error: "pray_err_unsaved" };
}
