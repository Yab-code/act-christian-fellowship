import type { Metadata } from "next";
import Markdown from "@/components/Markdown";
import PagePoster from "@/components/PagePoster";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";
import { MAPS_URL } from "@/lib/monday";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c("about.title") };
}

export default async function AboutPage() {
  const [c, t] = await Promise.all([getContent(), getT()]);

  return (
    <>
      <PagePoster kicker={c("site.name")} title={c("about.title")} mark="full" />

      <div className="container-site">
        <div className="about-grid">
          <Markdown>{c("about.body")}</Markdown>

          <aside className="facts">
            <p className="facts-head kicker">{c("site.name")}</p>
            <dl>
              <div>
                <dt>{t("when")}</dt>
                <dd>
                  {t("every_monday")}
                  <span className="block font-normal">{c("meeting.time")}</span>
                </dd>
              </div>
              <div>
                <dt>{t("where")}</dt>
                <dd>
                  <span className="block whitespace-pre-line">{c("contact.location")}</span>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                    {t("directions")} ↗
                  </a>
                </dd>
              </div>
              <div>
                <dt>{t("coordination")}</dt>
                <dd>{t("under_evasue")}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="sheet pb-24">
          {[
            ["/images/prayer-window.jpg", "A student praying by the window", t("team_prayer")],
            ["/images/gathering-seated.jpg", "Students seated together in fellowship", t("every_monday")],
            ["/images/prayer-closeup.jpg", "Students praying with eyes closed", "5 Kilo"],
          ].map(([src, alt, caption], i) => (
            <figure key={src}>
              <div className="print">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} loading="lazy" />
              </div>
              <figcaption>
                <span>ACT — {String(i + 11).padStart(2, "0")}</span>
                <span>{caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
