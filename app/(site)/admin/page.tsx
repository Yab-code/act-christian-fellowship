import Link from "next/link";
import { reviewArticle } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { listArticlesByStatus } from "@/lib/data/articles";
import { formatDate } from "@/lib/format";
import { getLanguage, getT } from "@/lib/i18n/server";

export default async function AdminReviewPage() {
  await requireRole(["admin"], "/admin");
  const [pending, published, language, t] = await Promise.all([
    listArticlesByStatus("pending"),
    listArticlesByStatus("published", 20),
    getLanguage(),
    getT(),
  ]);

  return (
    <>
      <h2 className="section-title mt-0">{t("waiting_review")} ({pending.length})</h2>
      {pending.length === 0 ? (
        <p className="muted">{t("nothing_waiting")}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {pending.map((article) => (
            <li key={article.id} className="card">
              <Link href={`/articles/${article.slug}`} className="font-semibold hover:underline" target="_blank">
                {article.title}
              </Link>
              <p className="muted">
                {t("by_author")} {article.author?.display_name ?? "—"} ·{" "}
                {article.language === "am" ? t("amharic") : t("english")} ·{" "}
                {formatDate(article.updated_at, language, true)}
              </p>
              {article.excerpt && <p className="mt-2">{article.excerpt}</p>}

              <div className="flex flex-wrap items-start gap-4 mt-4">
                <form action={reviewArticle}>
                  <input type="hidden" name="id" value={article.id} />
                  <input type="hidden" name="decision" value="approve" />
                  <button className="btn btn-primary">{t("approve_publish")}</button>
                </form>
                <form action={reviewArticle} className="flex flex-1 min-w-64 gap-2">
                  <input type="hidden" name="id" value={article.id} />
                  <input type="hidden" name="decision" value="reject" />
                  <input className="input" name="note" placeholder={t("note_for_author")} maxLength={1000} required />
                  <button className="btn">{t("request_changes")}</button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <h2 className="section-title">{t("recently_published")}</h2>
      <ul className="flex flex-col gap-3">
        {published.map((article) => (
          <li key={article.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <Link href={`/articles/${article.slug}`} className="font-semibold hover:underline">
                {article.title}
              </Link>
              <p className="muted">
                {article.author?.display_name ?? "—"}
                {article.published_at && <> · {formatDate(article.published_at, language)}</>}
              </p>
            </div>
            <form action={reviewArticle} className="flex gap-2">
              <input type="hidden" name="id" value={article.id} />
              <input type="hidden" name="decision" value="unpublish" />
              <input className="input" name="note" placeholder={t("note_for_author")} maxLength={1000} required />
              <button className="btn btn-danger">{t("unpublish")}</button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
