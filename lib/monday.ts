// Date logic for the Monday general fellowship. Pure functions, so the server
// and the browser compute the same result from the same timestamp.
//
// The gathering runs 10:30–12:00 Ethiopian clock time, which is 16:30–18:00
// East Africa Time (UTC+3, no daylight saving).
// The programme follows the Nth Monday of the calendar month:
// 1st sermon, 2nd discussion & reflection, 3rd sermon, 4th prayer & worship
// night. A 5th Monday has no fixed programme.

import type { DictionaryKey, Language } from "@/lib/i18n/dictionary";

const EAT_OFFSET_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
export const MEETING_START_MIN = 16 * 60 + 30;
export const MEETING_END_MIN = 18 * 60;

export type Programme = "sermon" | "discussion" | "prayer" | "open";

export function programmeFor(nth: number): Programme {
  if (nth === 1 || nth === 3) return "sermon";
  if (nth === 2) return "discussion";
  if (nth === 4) return "prayer";
  return "open";
}

export type Monday = {
  /** Calendar date in Addis Ababa. */
  year: number;
  month: number; // 0–11
  day: number;
  /** 1–5: which Monday of the month this is. */
  nth: number;
  programme: Programme;
  startsAt: number; // epoch ms
  endsAt: number; // epoch ms
};

function mondayFromLocalMidnight(localMidnightUtc: number): Monday {
  const d = new Date(localMidnightUtc);
  const day = d.getUTCDate();
  const nth = Math.ceil(day / 7);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth(),
    day,
    nth,
    programme: programmeFor(nth),
    startsAt: localMidnightUtc - EAT_OFFSET_MS + MEETING_START_MIN * 60_000,
    endsAt: localMidnightUtc - EAT_OFFSET_MS + MEETING_END_MIN * 60_000,
  };
}

/** The next gathering that has not ended yet (today's, while it is running). */
export function nextMonday(now: number): Monday {
  const local = new Date(now + EAT_OFFSET_MS);
  const midnight = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const minutes = local.getUTCHours() * 60 + local.getUTCMinutes();
  let add = (1 - local.getUTCDay() + 7) % 7;
  if (add === 0 && minutes >= MEETING_END_MIN) add = 7;
  return mondayFromLocalMidnight(midnight + add * DAY_MS);
}

/** Every Monday in a calendar month. */
export function mondaysOfMonth(year: number, month: number): Monday[] {
  const first = Date.UTC(year, month, 1);
  const offset = (1 - new Date(first).getUTCDay() + 7) % 7;
  const result: Monday[] = [];
  for (let t = first + offset * DAY_MS; new Date(t).getUTCMonth() === month; t += 7 * DAY_MS) {
    result.push(mondayFromLocalMidnight(t));
  }
  return result;
}

export type Countdown =
  | { kind: "live" }
  | { kind: "today"; hours: number; minutes: number }
  | { kind: "days"; days: number; hours: number };

export function countdown(target: Monday, now: number): Countdown {
  if (now >= target.startsAt) return { kind: "live" };
  const ms = target.startsAt - now;
  const totalMinutes = Math.ceil(ms / 60_000);
  if (ms < DAY_MS) {
    return { kind: "today", hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 };
  }
  const totalHours = Math.floor(ms / 3_600_000);
  return { kind: "days", days: Math.floor(totalHours / 24), hours: totalHours % 24 };
}

/** Google Calendar link for the weekly gathering, starting on the given Monday. */
export function googleCalendarUrl(first: Monday, title: string, location: string, details: string): string {
  const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${stamp(first.startsAt)}/${stamp(first.endsAt)}`,
    ctz: "Africa/Addis_Ababa",
    recur: "RRULE:FREQ=WEEKLY;BYDAY=MO",
    location,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Mekane Yesus Church, 5 Kilo, Addis Ababa"
)}`;

/** Dictionary keys for each programme's name and one-line description. */
export const PROGRAMME_KEYS: Record<Programme, { title: DictionaryKey; body: DictionaryKey }> = {
  sermon: { title: "rhythm_sermon", body: "rhythm_sermon_body" },
  discussion: { title: "rhythm_discussion", body: "rhythm_discussion_body" },
  prayer: { title: "rhythm_prayer", body: "rhythm_prayer_body" },
  open: { title: "rhythm_open", body: "rhythm_open_body" },
};

/** Gregorian month names (the site shows Gregorian dates in both languages). */
export const MONTH_NAMES: Record<Language, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  am: ["ጃንዩወሪ", "ፌብሩወሪ", "ማርች", "ኤፕሪል", "ሜይ", "ጁን", "ጁላይ", "ኦገስት", "ሴፕቴምበር", "ኦክቶበር", "ኖቬምበር", "ዲሴምበር"],
};
