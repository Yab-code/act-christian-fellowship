import type { DictionaryKey } from "@/lib/i18n/dictionary";
import { PROGRAMME_KEYS, mondaysOfMonth, nextMonday } from "@/lib/monday";

/** Every Monday of the month that holds the next gathering, with its programme. */
export default function MonthStrip({
  now,
  t,
  dateLabel,
}: {
  now: number;
  t: (key: DictionaryKey) => string;
  /** Spoken date for screen readers, e.g. "21 December". */
  dateLabel: (day: number) => string;
}) {
  const next = nextMonday(now);
  const mondays = mondaysOfMonth(next.year, next.month);

  return (
    <ol className="month" style={{ ["--cols" as string]: mondays.length }}>
      {mondays.map((monday) => {
        const isNext = monday.day === next.day;
        const isPast = monday.endsAt <= now;
        const keys = PROGRAMME_KEYS[monday.programme];
        const state = [isNext && "is-next", isPast && "is-past", monday.programme === "open" && "is-open"]
          .filter(Boolean)
          .join(" ");
        return (
          <li key={monday.day} className={`month-col ${state}`} aria-current={isNext ? "date" : undefined}>
            <span className="kicker">{t(`monday_${monday.nth}` as DictionaryKey)}</span>
            <span className="sr-only">{dateLabel(monday.day)}</span>
            <span className="month-day" aria-hidden="true">
              {String(monday.day).padStart(2, "0")}
            </span>
            <span className="month-prog">{t(keys.title)}</span>
            <span className="month-body">{t(keys.body)}</span>
            {(isNext || isPast) && <span className="month-flag">{isNext ? t("up_next") : t("done")}</span>}
          </li>
        );
      })}
    </ol>
  );
}
