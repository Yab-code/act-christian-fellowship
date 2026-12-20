import Link from "next/link";
import { PiArrowRightBold, PiHandsPrayingBold, PiTelegramLogo } from "react-icons/pi";
import MondayTicket from "@/components/MondayTicket";
import MonthStrip from "@/components/MonthStrip";
import PosterMark from "@/components/PosterMark";
import SocialLinks from "@/components/SocialLinks";
import { getContent } from "@/lib/content";
import { getLanguage, getT } from "@/lib/i18n/server";
import { MONTH_NAMES, nextMonday } from "@/lib/monday";
import { requestTime } from "@/lib/request-time";

/** "One fellowship. Christ at the centre." -> one poster row per sentence. */
function sentences(text: string): string[] {
  return text.split(/(?<=[.!?።])\s+/).filter(Boolean);
}

export default async function HomePage() {
  const [c, t, language, now] = await Promise.all([getContent(), getT(), getLanguage(), requestTime()]);
  const next = nextMonday(now);
  const telegram = c("contact.telegram_url");
  const teams = (["team_worship", "team_word", "team_music", "team_prayer"] as const).map((key) => ({
    key,
    name: t(key),
    note: t(`${key}_note`),
  }));

  const photos = [
    { src: "/images/prayer-bowed.jpg", alt: "Students with heads bowed in prayer", caption: t("team_prayer") },
    { src: "/images/gathering-seated.jpg", alt: "Students seated together in fellowship", caption: t("every_monday") },
    { src: "/images/prayer-row.jpg", alt: "A row of students praying", caption: "5 Kilo" },
  ];

  return (
    <div className="flex flex-col">
      {/* 1 — Poster */}
      <section className="poster on-poster">
        <PosterMark shape="full" />
        <div className="container-site">
          <div className="poster-meta kicker">
            <span>{c("site.name")}</span>
            <span>{t("every_monday")}</span>
            <span>5 Kilo · Addis Ababa</span>
          </div>
          <div className="poster-grid">
            <div>
              <h1 className="display">
                {sentences(c("home.title")).map((row, i) => (
                  <span key={i} className={`row ${i % 2 ? "row-indent" : ""}`}>
                    {/[.!?።]$/.test(row) ? (
                      <>
                        {row.slice(0, -1)}
                        <span className="text-[var(--paper-fixed)]">{row.slice(-1)}</span>
                      </>
                    ) : (
                      row
                    )}
                  </span>
                ))}
              </h1>
              <p className="poster-intro">{c("home.intro")}</p>
              <div className="poster-actions">
                <Link href="/pray" className="btn btn-primary">
                  <PiHandsPrayingBold className="text-lg" aria-hidden="true" />
                  {t("home_cta_pray")}
                </Link>
                {telegram && (
                  <a href={telegram} target="_blank" rel="noopener noreferrer" className="btn">
                    <PiTelegramLogo className="text-lg" aria-hidden="true" />
                    {t("home_cta_telegram")}
                  </a>
                )}
              </div>
            </div>
            <MondayTicket serverNow={now} time={c("meeting.time")} location={c("contact.location")} />
          </div>
        </div>
      </section>

      {/* 2 — This month's Mondays */}
      <section className="section">
        <div className="container-site">
          <div className="section-head">
            <h2 className="display">
              {MONTH_NAMES[language][next.month]}
              <span className="block text-[0.42em] mt-2 text-[var(--muted)]">{next.year}</span>
            </h2>
            <p>{t("month_intro")}</p>
          </div>
          <MonthStrip
            now={now}
            t={t}
            dateLabel={(day) => `${day} ${MONTH_NAMES[language][next.month]}`}
          />
        </div>
      </section>

      {/* 3 — The room */}
      <figure className="border-y-2 border-[var(--line)]">
        <div className="print aspect-[16/10] md:aspect-[21/8]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gathering-room.jpg" alt="Students gathered for the Monday fellowship" loading="lazy" />
        </div>
        <figcaption className="container-site caption py-3">
          <span>ACT — 01</span>
          <span>{c("contact.location")}</span>
        </figcaption>
      </figure>

      {/* 4 — Teams */}
      <section className="section on-ink">
        <div className="container-site">
          <div className="section-head">
            <h2 className="display">{t("teams_title")}</h2>
          </div>
          <ol className="teams-list">
            {teams.map((team, i) => (
              <li key={team.key}>
                <span className="teams-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="teams-name display">{team.name}</span>
                <span className="teams-alt">{team.note}</span>
              </li>
            ))}
          </ol>
          <div className="teams-foot">
            <p>{t("under_evasue")}</p>
            <Link href="/about" className="text-link">
              {t("learn_more")} <PiArrowRightBold aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4b — Welcome, whatever your year */}
      <section className="section join-band">
        <div className="container-site join-band-grid">
          <div>
            <p className="kicker text-[var(--accent-text)]">{t("home_join_kicker")}</p>
            <h2 className="display">{t("home_join_title")}</h2>
            <p className="join-band-body">{t("home_join_body")}</p>
            <Link href="/join" className="btn btn-primary mt-8">
              {t("home_join_cta")} <PiArrowRightBold aria-hidden="true" />
            </Link>
          </div>
          <ol className="join-years">
            {(["join_year_1", "join_year_2", "join_year_3", "home_join_final"] as const).map((key, i) => (
              <li key={key}>
                <span className="display">{key === "home_join_final" ? t(key) : `${t(key)} ${t("join_year_word")}`}</span>
                <span className="serif">{i === 3 ? t("home_join_still") : t("home_join_welcome")}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 — Media team and socials */}
      <section className="section">
        <div className="container-site">
          <div className="section-head">
            <h2 className="display">{t("media_title")}</h2>
            <p>{t("media_body")}</p>
          </div>
          <SocialLinks telegram={telegram} instagram={c("contact.instagram_url")} tiktok={c("contact.tiktok_url")} />
        </div>
      </section>

      {/* 6 — Contact sheet */}
      <section className="section section-tight-top">
        <div className="container-site">
          <div className="sheet">
            {photos.map((photo, i) => (
              <figure key={photo.src}>
                <div className="print">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </div>
                <figcaption>
                  <span>ACT — {String(i + 2).padStart(2, "0")}</span>
                  <span>{photo.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — Coming soon */}
      <section className="section border-t-2 border-[var(--line)]">
        <div className="container-site">
          <div className="section-head">
            <h2 className="display">{t("soon_title")}</h2>
          </div>
          <ul className="soon">
            {[
              { title: t("soon_bible_title"), body: t("soon_bible_body"), Icon: PiTelegramLogo },
              { title: t("soon_prayer_title"), body: t("soon_prayer_body"), Icon: PiHandsPrayingBold },
            ].map(({ title, body, Icon }) => (
              <li key={title}>
                <div className="soon-tape kicker" aria-hidden="true">
                  {[0, 1, 2, 3].map((n) => (
                    <span key={n}>{t("soon_title")}</span>
                  ))}
                </div>
                <div className="soon-body">
                  <Icon aria-hidden="true" />
                  <h3 className="display">{title}</h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8 — Verse */}
      <section className="section border-t-2 border-[var(--line)]">
        <figure className="container-site verse">
          <span className="verse-mark serif" aria-hidden="true">
            “
          </span>
          <blockquote className="serif">{c("home.verse_text").replace(/^[“"]|[”"]$/g, "")}</blockquote>
          <cite className="kicker hl">{c("home.verse_ref")}</cite>
        </figure>
      </section>

      {/* 10 — Prayer */}
      <section className="pray-cta on-poster">
        <PosterMark shape="disc" />
        <div className="container-site pray-cta-grid">
          <h2 className="display">{t("prayer_cta_title")}</h2>
          <div>
            <p>{t("prayer_cta_body")}</p>
            <Link href="/pray" className="btn btn-primary mt-6">
              <PiHandsPrayingBold className="text-lg" aria-hidden="true" />
              {t("home_cta_pray")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
