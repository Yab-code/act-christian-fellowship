import type { Language } from "@/lib/i18n/dictionary";

// All dates are shown in the fellowship's local time, whatever the server's
// timezone.
export const SITE_TIMEZONE = "Africa/Addis_Ababa";

const LOCALE: Record<Language, string> = { en: "en-GB", am: "am-ET" };

export function formatDate(iso: string, language: Language, withTime = false): string {
  return new Intl.DateTimeFormat(LOCALE[language], {
    dateStyle: "long",
    ...(withTime ? { timeStyle: "short" } : {}),
    timeZone: SITE_TIMEZONE,
  }).format(new Date(iso));
}
