import type { Metadata } from "next";
import MondayTicket from "@/components/MondayTicket";
import PagePoster from "@/components/PagePoster";
import SocialLinks from "@/components/SocialLinks";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";
import { requestTime } from "@/lib/request-time";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("nav_contact") };
}

export default async function ContactPage() {
  const [c, t, now] = await Promise.all([getContent(), getT(), requestTime()]);

  return (
    <>
      <PagePoster kicker={c("site.name")} title={t("nav_contact")} intro={c("contact.intro")} mark="arch" />

      <div className="container-site">
        <div className="pt-14">
          <SocialLinks
            telegram={c("contact.telegram_url")}
            instagram={c("contact.instagram_url")}
            tiktok={c("contact.tiktok_url")}
            email={c("contact.email")}
            phone={c("contact.phone")}
            labels={{ email: t("email"), phone: t("phone") }}
          />
        </div>

        <section className="contact-visit" aria-labelledby="visit-title">
          <figure>
            <div className="print">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/gathering-room.jpg" alt="Students gathered for the Monday fellowship" loading="lazy" />
            </div>
            <figcaption className="caption">
              <span id="visit-title">{t("where_we_meet")}</span>
              <span>{c("contact.location")}</span>
            </figcaption>
          </figure>
          <MondayTicket
            serverNow={now}
            time={c("meeting.time")}
            location={c("contact.location")}
            notch="var(--bg)"
          />
        </section>
      </div>
    </>
  );
}
