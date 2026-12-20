import type { Metadata } from "next";
import PrayerPage from "@/components/PrayerPage";
import PrayerForm from "@/components/forms/PrayerForm";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("pray_title") };
}

export default async function PrayPage() {
  const t = await getT();
  return <PrayerPage kicker={t("nav_pray")} form={<PrayerForm />} />;
}
