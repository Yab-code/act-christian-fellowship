import type { Metadata } from "next";
import PrayerPage from "@/components/PrayerPage";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";
import PrayerMiniApp from "@/telegram/PrayerMiniApp";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("pray_title") };
}

/** The prayer request Mini App, opened from the Telegram bot. */
export default async function TelegramPrayPage() {
  const c = await getContent();
  return <PrayerPage kicker={c("site.name")} form={<PrayerMiniApp />} />;
}
