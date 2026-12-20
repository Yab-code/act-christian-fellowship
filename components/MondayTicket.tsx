"use client";

import { useEffect, useState } from "react";
import { PiArrowUpRightBold, PiCalendarPlusBold } from "react-icons/pi";
import { useLanguage } from "@/lib/i18n/client";
import type { DictionaryKey, Language } from "@/lib/i18n/dictionary";
import { MAPS_URL, PROGRAMME_KEYS, countdown, googleCalendarUrl, nextMonday, type Countdown } from "@/lib/monday";

const MONTHS: Record<Language, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  am: ["ጃንዩ", "ፌብሩ", "ማርች", "ኤፕሪ", "ሜይ", "ጁን", "ጁላይ", "ኦገስ", "ሴፕቴ", "ኦክቶ", "ኖቬም", "ዲሴም"],
};

function countdownText(c: Countdown, language: Language, liveLabel: string): string {
  if (c.kind === "live") return liveLabel;
  if (language === "am") {
    if (c.kind === "today") return c.hours > 0 ? `በ${c.hours} ሰዓት ከ${c.minutes} ደቂቃ ውስጥ` : `በ${c.minutes} ደቂቃ ውስጥ`;
    return c.hours > 0 ? `በ${c.days} ቀን ከ${c.hours} ሰዓት ውስጥ` : `በ${c.days} ቀን ውስጥ`;
  }
  if (c.kind === "today") return c.hours > 0 ? `In ${c.hours} h ${c.minutes} min` : `In ${c.minutes} min`;
  const days = `${c.days} ${c.days === 1 ? "day" : "days"}`;
  return c.hours > 0 ? `In ${days}, ${c.hours} h` : `In ${days}`;
}

/**
 * The next Monday gathering as a ticket stub. Rendered first from the server's
 * clock (so the HTML matches), then kept current in the browser once a minute.
 */
export default function MondayTicket({
  serverNow,
  time,
  location,
  notch = "var(--poster)",
}: {
  serverNow: number;
  time: string;
  location: string;
  /** Colour of the background behind the ticket, for the perforation notches. */
  notch?: string;
}) {
  const { language, t } = useLanguage();
  const [now, setNow] = useState(serverNow);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 30_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  const monday = nextMonday(now);
  const c = countdown(monday, now);
  const programme = PROGRAMME_KEYS[monday.programme];
  const calendarUrl = googleCalendarUrl(
    monday,
    "ACT Christian Fellowship",
    "Mekane Yesus Church, 5 Kilo, Addis Ababa",
    "General fellowship, every Monday. 10:30–12:00 Ethiopian time."
  );

  return (
    <article className="ticket" style={{ ["--notch" as string]: notch }}>
      <header className="ticket-head kicker">
        <span>{t("next_gathering")}</span>
        <span aria-hidden="true">ACT · CF</span>
      </header>
      <div className="ticket-main">
        <p className="ticket-date">
          <span className="ticket-day">{String(monday.day).padStart(2, "0")}</span>
          <span className="ticket-dm">
            <b>{language === "am" ? "ሰኞ" : "Mon"}</b>
            <span>
              {MONTHS[language][monday.month]} {monday.year}
            </span>
          </span>
        </p>
        <p className="ticket-nth kicker">{t(`monday_${monday.nth}` as DictionaryKey)}</p>
        <h2 className="ticket-prog">{t(programme.title)}</h2>
        <p className={`ticket-count ${c.kind === "live" ? "ticket-live" : ""}`} aria-live="polite">
          <span className="dot" aria-hidden="true" />
          {countdownText(c, language, t("live_now"))}
        </p>
      </div>
      <div className="ticket-perf" aria-hidden="true" />
      <dl className="ticket-rows">
        <div>
          <dt>{t("when")}</dt>
          <dd>{time}</dd>
        </div>
        <div>
          <dt>{t("where")}</dt>
          <dd className="whitespace-pre-line">{location}</dd>
        </div>
      </dl>
      <div className="ticket-actions">
        <a href={calendarUrl} target="_blank" rel="noopener noreferrer">
          <PiCalendarPlusBold aria-hidden="true" className="text-base" />
          {t("add_to_calendar")}
        </a>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          {t("directions")}
          <PiArrowUpRightBold aria-hidden="true" className="text-base" />
        </a>
      </div>
    </article>
  );
}
