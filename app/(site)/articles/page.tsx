import type { Metadata } from "next";
import Link from "next/link";
import { PiArrowRightBold, PiTelegramLogo } from "react-icons/pi";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";

// Articles are switched off for now (they need member accounts). The page is a
// "coming soon" poster; the old list is in git history and lib/data/articles.ts.

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("articles_title") };
}

export default async function ArticlesPage() {
  const [c, t] = await Promise.all([getContent(), getT()]);
  const coming = [t("articles_soon_1"), t("articles_soon_2"), t("articles_soon_3")];

  return (
    <section className="tba on-poster">
      <p className="tba-word display" aria-hidden="true">
        TBA
      </p>
      <div className="container-site tba-inner">
        <p className="kicker">{t("articles_title")}</p>
        <h1 className="display">{t("articles_soon_title")}</h1>
        <p className="tba-body">{t("articles_soon_body")}</p>
        <ol className="tba-list">
          {coming.map((item, i) => (
            <li key={item}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item}
            </li>
          ))}
        </ol>
        <div className="poster-actions">
          <a className="btn btn-primary" href={c("contact.telegram_url")} target="_blank" rel="noopener noreferrer">
            <PiTelegramLogo className="text-lg" aria-hidden="true" /> {t("articles_soon_telegram")}
          </a>
          <Link className="btn" href="/">
            {t("nav_home")} <PiArrowRightBold aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
