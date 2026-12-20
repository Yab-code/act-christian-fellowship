import type { Metadata } from "next";
import Link from "next/link";
import { PiArrowRightBold } from "react-icons/pi";
import PagePoster from "@/components/PagePoster";
import JoinForm from "@/components/forms/JoinForm";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";
import { MONTH_NAMES, googleCalendarUrl, nextMonday } from "@/lib/monday";
import { requestTime } from "@/lib/request-time";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("join_kicker") };
}

const EAT_OFFSET_MS = 3 * 60 * 60 * 1000;

export default async function JoinPage() {
  const [c, t] = await Promise.all([getContent(), getT()]);
  const now = await requestTime();
  const next = nextMonday(now);
  const today = new Date(now + EAT_OFFSET_MS);
  const two = (n: number) => String(n).padStart(2, "0");
  const stampDate = `${two(today.getUTCDate())}.${two(today.getUTCMonth() + 1)}.${String(today.getUTCFullYear()).slice(2)}`;

  return (
    <>
      <PagePoster kicker={t("join_kicker")} title={t("join_title")} intro={t("join_intro")} mark="full" />

      <div className="container-site join-wrap">
        <JoinForm
          stampDate={stampDate}
          cardFoot={`${t("every_monday")} · 4:30 PM · 5 Kilo`}
          telegramUrl={c("contact.telegram_url")}
          nextMonday={`Monday ${next.day} ${MONTH_NAMES.en[next.month]}, 4:30 PM (10:30 Ethiopian time) · ${c("contact.location")}`}
          calendarUrl={googleCalendarUrl(
            next,
            "ACT Christian Fellowship",
            "Mekane Yesus Church, 5 Kilo, Addis Ababa",
            "General fellowship, every Monday. 10:30–12:00 Ethiopian time."
          )}
        />
        <p className="join-just-come">
          {t("join_or_just_come")}{" "}
          <Link href="/contact" className="text-link">
            {t("directions")} <PiArrowRightBold aria-hidden="true" />
          </Link>
        </p>
      </div>
    </>
  );
}
