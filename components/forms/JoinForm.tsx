"use client";

import { useState } from "react";
import { PiArrowRightBold, PiCalendarPlusBold, PiTelegramLogo } from "react-icons/pi";
import { submitRegistration } from "@/app/actions/join";
import LogoMark from "@/components/LogoMark";
import { useLanguage } from "@/lib/i18n/client";
import type { DictionaryKey } from "@/lib/i18n/dictionary";
import { TEAMS, YEARS, type Team, type Year } from "@/lib/join";
import FormMessage from "./FormMessage";
import { useFormAction } from "./useFormAction";

const HELLO: Record<Year | "none", DictionaryKey> = {
  none: "join_hello_none",
  "1": "join_hello_1",
  "2": "join_hello_2",
  "3": "join_hello_3",
  "4": "join_hello_4",
  "5": "join_hello_4",
};

/** Bigger type for short names, smaller for long ones, so any name fits the card. */
function nameSize(name: string): string {
  const n = name.length;
  if (n <= 10) return "clamp(2.2rem, 7vw, 3.2rem)";
  if (n <= 18) return "clamp(1.8rem, 5.4vw, 2.5rem)";
  if (n <= 28) return "clamp(1.4rem, 4vw, 1.9rem)";
  return "1.25rem";
}

/**
 * The registration form beside a "fellowship card" that fills in as the person
 * types. On success the card is stamped and the form makes way for next steps.
 */
export default function JoinForm({
  stampDate,
  cardFoot,
  telegramUrl,
  nextMonday,
  calendarUrl,
}: {
  /** e.g. "20.12.26", from the server's clock so the HTML matches. */
  stampDate: string;
  /** e.g. "Every Monday · 5 Kilo Mekane Eyesus". */
  cardFoot: string;
  telegramUrl: string;
  /** e.g. "Monday 21 December, 4:30 PM". */
  nextMonday: string;
  calendarUrl: string;
}) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [year, setYear] = useState<Year | null>(null);
  const [studies, setStudies] = useState("");
  const [teams, setTeams] = useState<Team[]>([]);
  const { state, onSubmit, pending } = useFormAction(submitRegistration);
  const done = state.ok === true;

  const toggleTeam = (team: Team, on: boolean) =>
    setTeams((list) => (on ? [...list, team] : list.filter((v) => v !== team)));
  const yearLabel = year ? `${t(`join_year_${year}`)} ${t("join_year_word")}` : t("join_card_blank");
  const teamNames = TEAMS.filter((team) => teams.includes(team.value)).map((team) => t(team.name));
  const shownName = name.trim();

  return (
    <div className="join-grid">
      {/* The card repeats what the form says, so screen readers skip it. */}
      <div className="join-card-col" aria-hidden="true">
        <div className={`fellow-card ${done ? "is-stamped" : ""}`}>
          <svg className="fc-disc" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="50" fill="var(--orange)" />
            <rect x="44.3" y="0" width="10.3" height="100" fill="var(--navy)" />
            <rect x="22.4" y="21.4" width="54" height="10.3" fill="var(--navy)" />
          </svg>
          <div className="fc-top">
            <LogoMark id="fc-logo" className="fc-logo" />
            <span className="kicker">{t("join_card")}</span>
          </div>
          <p className={`fc-name display ${shownName ? "" : "is-empty"}`} style={{ fontSize: nameSize(shownName) }}>
            {shownName || t("join_card_name")}
          </p>
          <dl className="fc-rows">
            <div>
              <dt>{t("join_card_year")}</dt>
              <dd>{yearLabel}</dd>
            </div>
            <div>
              <dt>{t("join_card_studies")}</dt>
              <dd>{studies.trim() || t("join_card_blank")}</dd>
            </div>
            <div>
              <dt>{t("join_card_teams")}</dt>
              <dd>{teamNames.length ? teamNames.join(" / ") : t("join_card_blank")}</dd>
            </div>
          </dl>
          <p className="fc-foot kicker">{cardFoot}</p>

          {done && (
            <svg className="fc-stamp" viewBox="0 0 200 200">
              <defs>
                <path id="fc-ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1 -148 0" />
              </defs>
              <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="5" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
              <text fontSize="14" fontWeight="800" fill="currentColor">
                <textPath href="#fc-ring" textLength="452" lengthAdjust="spacing">ACT CHRISTIAN FELLOWSHIP • 5 KILO •</textPath>
              </text>
              <text x="100" y="102" textAnchor="middle" fontSize="19" fontWeight="900" fill="currentColor">
                WELCOME
              </text>
              <text x="100" y="123" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2" fill="currentColor">
                {stampDate}
              </text>
            </svg>
          )}
        </div>
        <p className="join-hello serif" aria-live="polite">
          {t(HELLO[year ?? "none"])}
        </p>
      </div>

      {done ? (
        <div className="form-panel join-done">
          <h2 className="display">{t("join_done_title")}</h2>
          <p className="mt-3 text-lg">{t("join_done_body")}</p>
          <ol className="join-steps">
            <li>
              <span>01</span>
              <div>
                <p className="font-extrabold">{t("join_done_telegram")}</p>
                <p className="muted">{t("join_done_telegram_body")}</p>
                <a className="btn btn-primary mt-4" href={telegramUrl} target="_blank" rel="noopener noreferrer">
                  <PiTelegramLogo className="text-lg" aria-hidden="true" /> Telegram
                </a>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <p className="font-extrabold">{t("join_done_monday")}</p>
                <p className="muted">{nextMonday}</p>
                <a className="btn mt-4" href={calendarUrl} target="_blank" rel="noopener noreferrer">
                  <PiCalendarPlusBold className="text-lg" aria-hidden="true" /> {t("add_to_calendar")}
                </a>
              </div>
            </li>
          </ol>
        </div>
      ) : (
        <form className="form-panel join-form" onSubmit={onSubmit}>
          <FormMessage state={state} />

          <label className="field">
            <span className="label">{t("join_name")}</span>
            <input
              className="input"
              name="full_name"
              required
              minLength={2}
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <fieldset className="field">
            <legend className="label mb-2">{t("join_year")}</legend>
            <div className="year-picks">
              {YEARS.map((y) => (
                <label key={y}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="year"
                    value={y}
                    required
                    checked={year === y}
                    onChange={() => setYear(y)}
                  />
                  <span className="year-num">{t(`join_year_${y}`)}</span>
                  <span className="year-word">{t("join_year_word")}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span className="label">
              {t("join_department")} <span className="muted">({t("optional")})</span>
            </span>
            <input
              className="input"
              name="department"
              maxLength={100}
              value={studies}
              onChange={(e) => setStudies(e.target.value)}
            />
          </label>

          <fieldset className="field">
            <legend className="label">{t("join_teams")}</legend>
            <p className="muted mb-2">{t("join_teams_help")}</p>
            <div className="team-picks">
              {TEAMS.map((team) => (
                <label key={team.value}>
                  <input
                    className="tick"
                    type="checkbox"
                    name="teams"
                    value={team.value}
                    checked={teams.includes(team.value)}
                    onChange={(e) => toggleTeam(team.value, e.target.checked)}
                  />
                  <span>
                    <span className="team-pick-name">{t(team.name)}</span>
                    <span className="team-pick-note">{t(team.note)}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span className="label">{t("join_phone")}</span>
            <input
              className="input"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              maxLength={24}
              autoComplete="tel"
              placeholder="09…"
            />
          </label>

          <div className="grid gap-x-4 sm:grid-cols-2">
            <label className="field">
              <span className="label">
                {t("join_telegram")} <span className="muted">({t("optional")})</span>
              </span>
              <input className="input" name="telegram" maxLength={40} autoCapitalize="none" placeholder="@" />
            </label>
            <label className="field">
              <span className="label">
                {t("join_email")} <span className="muted">({t("optional")})</span>
              </span>
              <input className="input" name="email" type="email" maxLength={200} autoComplete="email" />
            </label>
          </div>

          {/* Honeypot: hidden from people, tempting for bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <p className="muted mb-5">{t("join_privacy")}</p>
          <button className="btn btn-primary w-full sm:w-auto" disabled={pending}>
            {t("join_submit")} <PiArrowRightBold aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
