import type { Metadata } from "next";
import { requireAccounts } from "@/lib/features";
import Link from "next/link";
import ConfirmButton from "@/components/forms/ConfirmButton";
import { deletePrayerRequest, setPrayerStatus } from "@/app/actions/prayer";
import { requireRole } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { getLanguage, getT } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import { PRAYER_STATUSES, type PrayerRequest, type PrayerStatus } from "@/lib/types";
import type { DictionaryKey } from "@/lib/i18n/dictionary";

export const metadata: Metadata = { robots: { index: false } };

const STATUS_LABEL: Record<PrayerStatus, DictionaryKey> = {
  open: "prayer_open",
  prayed: "prayer_prayed",
  archived: "prayer_archived",
};

export default async function PrayerTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  requireAccounts();
  const user = await requireRole(["prayer_team", "admin"], "/prayer-team");
  const requested = (await searchParams).status as PrayerStatus;
  const status: PrayerStatus = PRAYER_STATUSES.includes(requested) ? requested : "open";

  const supabase = await createClient();
  const [{ data }, language, t] = await Promise.all([
    supabase
      .from("prayer_requests")
      .select("*")
      .eq("status", status)
      .order("created_at", { ascending: status === "open" })
      .limit(200),
    getLanguage(),
    getT(),
  ]);
  const requests = (data ?? []) as PrayerRequest[];
  const isAdmin = user.profile.role === "admin";

  return (
    <div className="page">
      <h1 className="page-title">{t("prayer_team_title")}</h1>

      <nav className="flex gap-2 mb-8">
        {PRAYER_STATUSES.map((s) => (
          <Link key={s} href={`/prayer-team?status=${s}`} className={`btn ${s === status ? "btn-primary" : ""}`}>
            {t(STATUS_LABEL[s])}
          </Link>
        ))}
      </nav>

      {requests.length === 0 ? (
        <p className="muted">{t("no_requests")}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {requests.map((request) => (
            <li key={request.id} className="card">
              <p className="muted mb-2">
                {request.name ?? t("anonymous")} · {formatDate(request.created_at, language, true)}
              </p>
              <p className="whitespace-pre-line">{request.body}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {PRAYER_STATUSES.filter((s) => s !== status).map((next) => (
                  <form key={next} action={setPrayerStatus}>
                    <input type="hidden" name="id" value={request.id} />
                    <input type="hidden" name="status" value={next} />
                    <button className="btn">
                      {next === "prayed" ? t("mark_prayed") : next === "archived" ? t("archive") : t("reopen")}
                    </button>
                  </form>
                ))}
                {isAdmin && (
                  <form action={deletePrayerRequest}>
                    <input type="hidden" name="id" value={request.id} />
                    <ConfirmButton>{t("delete")}</ConfirmButton>
                  </form>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
