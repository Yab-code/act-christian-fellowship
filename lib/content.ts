import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { SUPABASE_CONFIGURED } from "@/lib/env";
import { ACCOUNTS_ENABLED } from "@/lib/features";
import { getLanguage } from "@/lib/i18n/server";
import { CONTENT_FIELDS, type ContentKey } from "@/lib/content-keys";

export type ContentRow = { key: string; value_en: string; value_am: string };

/** All saved site_content rows, keyed by key. Cached per request. */
export const getContentRows = cache(async (): Promise<Map<string, ContentRow>> => {
  // Saved text is edited by admins; while accounts are off, use the defaults.
  if (!SUPABASE_CONFIGURED || !ACCOUNTS_ENABLED) return new Map();

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_content")
    .select("key, value_en, value_am");
  if (error) {
    console.error("site_content read failed:", error.message);
    return new Map();
  }
  return new Map((data ?? []).map((row) => [row.key, row as ContentRow]));
});

/**
 * Returns a getter for page text in the visitor's language.
 * Order: saved value in this language, default in this language,
 * saved English value, English default.
 */
export async function getContent() {
  const [rows, language] = await Promise.all([getContentRows(), getLanguage()]);

  return (key: ContentKey): string => {
    const field = CONTENT_FIELDS[key];
    const row = rows.get(key);
    if ("shared" in field && field.shared) {
      return row?.value_en || field.en;
    }
    const saved = language === "am" ? row?.value_am : row?.value_en;
    return saved || field[language] || row?.value_en || field.en;
  };
}
