"use server";

import { headers } from "next/headers";
import { allowSubmission } from "@/lib/rate-limit";
import { EMAIL_RE, TEAMS, YEARS, normalisePhone, normaliseTelegram } from "@/lib/join";
import { appendJoiner } from "@/lib/sheets";
import { translate } from "@/lib/i18n/dictionary";
import type { FormState } from "@/lib/types";

async function clientIp(): Promise<string | null> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
}

const YEAR_LABELS: Record<string, string> = {
  "1": "1st year",
  "2": "2nd year",
  "3": "3rd year",
  "4": "4th year",
  "5": "5th year or later",
};

/**
 * Public registration form (/join). Each registration becomes a row in the
 * fellowship's Google Sheet (see lib/sheets.ts); nothing goes to the database.
 */
export async function submitRegistration(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("website") ?? "") !== "") return { ok: true };

  const text = (name: string) => String(formData.get(name) ?? "").trim();
  const fullName = text("full_name").replace(/\s+/g, " ");
  const year = text("year");
  const department = text("department").slice(0, 100) || null;
  const allowed = new Set<string>(TEAMS.map((team) => team.value));
  const teams = [...new Set(formData.getAll("teams").map(String))].filter((v) => allowed.has(v));
  const phone = normalisePhone(text("phone"));
  const telegramRaw = text("telegram");
  const telegram = telegramRaw ? normaliseTelegram(telegramRaw) : null;
  const email = text("email").toLowerCase() || null;

  if (fullName.length < 2 || fullName.length > 100) return { error: "join_err_name" };
  if (!(YEARS as readonly string[]).includes(year)) return { error: "join_err_year" };
  if (!phone) return { error: "join_err_phone" };
  if (telegramRaw && !telegram) return { error: "join_err_telegram" };
  if (email && (email.length > 200 || !EMAIL_RE.test(email))) return { error: "join_err_email" };

  const ip = await clientIp();
  if (!(await allowSubmission(ip))) return { error: "join_rate_limited" };

  const saved = await appendJoiner({
    fullName,
    year: YEAR_LABELS[year],
    studies: department ?? "",
    teams: TEAMS.filter((team) => teams.includes(team.value)).map((team) => translate("en", team.name)).join(", "),
    phone,
    telegram: telegram ? `@${telegram}` : "",
    email: email ?? "",
  });
  return saved ? { ok: true } : { error: "join_err_unsaved" };
}
