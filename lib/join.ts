// Shared by the /join form (client) and its server action. Kept out of the
// "use client" file so the server can import the values too.
import type { DictionaryKey } from "@/lib/i18n/dictionary";

export const YEARS = ["1", "2", "3", "4", "5"] as const;
export type Year = (typeof YEARS)[number];

export const TEAMS = [
  { value: "worship", name: "team_worship", note: "team_worship_note" },
  { value: "word", name: "team_word", note: "team_word_note" },
  { value: "music", name: "team_music", note: "team_music_note" },
  { value: "prayer", name: "team_prayer", note: "team_prayer_note" },
  { value: "media", name: "team_media", note: "team_media_note" },
  { value: "unsure", name: "team_unsure", note: "team_unsure_note" },
] as const satisfies readonly { value: string; name: DictionaryKey; note: DictionaryKey }[];
export type Team = (typeof TEAMS)[number]["value"];

/** Ethiopian or international: 9 to 15 digits, with an optional leading +. */
export function normalisePhone(raw: string): string | null {
  const compact = raw.replace(/[\s\-().]/g, "");
  return /^\+?\d{9,15}$/.test(compact) ? compact : null;
}

export function normaliseTelegram(raw: string): string | null {
  const name = raw.trim().replace(/^@/, "").replace(/^https?:\/\/t\.me\//i, "");
  return /^[A-Za-z0-9_]{5,32}$/.test(name) ? name : null;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
