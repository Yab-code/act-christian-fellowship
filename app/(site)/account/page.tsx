import type { Metadata } from "next";
import { requireAccounts } from "@/lib/features";
import Link from "next/link";
import DisplayNameForm from "@/components/forms/DisplayNameForm";
import { requireUser } from "@/lib/auth";
import { listArticlesByAuthor } from "@/lib/data/articles";
import { formatDate } from "@/lib/format";
import { getLanguage, getT } from "@/lib/i18n/server";
import type { DictionaryKey } from "@/lib/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("account_title"), robots: { index: false } };
}

const STATUS_LABEL: Record<string, DictionaryKey> = {
  draft: "status_draft",
  pending: "status_pending",
  published: "status_published",
  rejected: "status_rejected",
};

export default async function AccountPage() {
  requireAccounts();
  const user = await requireUser("/account");
  const [articles, language, t] = await Promise.all([
    listArticlesByAuthor(user.id),
    getLanguage(),
    getT(),
  ]);

  return (
    <div className="page">
      <h1 className="page-title">{t("account_title")}</h1>
      <p className="muted mb-6">
        {user.email} · {t("your_role")}: {t(`role_${user.profile.role}` as DictionaryKey)}
      </p>
      <DisplayNameForm name={user.profile.display_name} />

      <div className="flex items-center justify-between mt-12 mb-4">
        <h2 className="section-title m-0">{t("my_articles")}</h2>
        <Link href="/write" className="btn btn-primary">{t("write_article")}</Link>
      </div>

      {articles.length === 0 ? (
        <p className="muted">{t("no_articles")}</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {articles.map((article) => (
            <li key={article.id} className="card flex flex-wrap items-center justify-between gap-3">
              <div>
                <Link href={`/articles/${article.slug}`} className="font-semibold hover:underline">
                  {article.title}
                </Link>
                <p className="muted">{formatDate(article.updated_at, language)}</p>
                {article.status === "rejected" && article.review_note && (
                  <p className="text-sm mt-1">
                    <strong>{t("review_note")}:</strong> {article.review_note}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="badge">{t(STATUS_LABEL[article.status])}</span>
                <Link href={`/write/${article.id}`} className="btn">{t("edit")}</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
