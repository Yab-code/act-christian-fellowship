import PagePoster from "@/components/PagePoster";
import { getContent } from "@/lib/content";
import { getT } from "@/lib/i18n/server";

/**
 * The prayer request page: poster, two notes and the form panel. Shared by the
 * website (/pray) and the Telegram Mini App (/tg/pray), which pass their form.
 */
export default async function PrayerPage({ kicker, form }: { kicker: string; form: React.ReactNode }) {
  const [c, t] = await Promise.all([getContent(), getT()]);
  const notes = [
    { title: t("prayer_team_title"), body: t("pray_privacy") },
    { title: t("pray_anonymous"), body: t("pray_anonymous_help") },
  ];

  return (
    <>
      <PagePoster kicker={kicker} title={t("prayer_cta_title")} intro={c("prayer.intro")} mark="disc" />

      <div className="container-site pray-grid">
        <ol className="pray-notes">
          {notes.map((note, i) => (
            <li key={note.title}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <strong className="block">{note.title}</strong>
                <span className="text-[var(--muted)]">{note.body}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="form-panel">
          <h2 className="display text-[1.6rem] mb-6">{t("pray_title")}</h2>
          {form}
        </div>
      </div>
    </>
  );
}
