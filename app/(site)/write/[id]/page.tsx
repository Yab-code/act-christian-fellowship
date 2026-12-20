import type { Metadata } from "next";
import { requireAccounts } from "@/lib/features";
import { notFound } from "next/navigation";
import ArticleForm from "@/components/forms/ArticleForm";
import { deleteArticle } from "@/app/actions/articles";
import ConfirmButton from "@/components/forms/ConfirmButton";
import { requireUser } from "@/lib/auth";
import { getArticleById } from "@/lib/data/articles";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("edit_article"), robots: { index: false } };
}

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  requireAccounts();
  const { id } = await params;
  const user = await requireUser(`/write/${id}`);
  const article = await getArticleById(id);
  if (!article) notFound();

  const isAuthor = article.author_id === user.id;
  if (!isAuthor && user.profile.role !== "admin") notFound();

  const t = await getT();

  return (
    <div className="page">
      <h1 className="page-title">{t("edit_article")}</h1>
      {/* Covers live in the author's folder, so admins editing keep using it. */}
      <ArticleForm article={article} folder={isAuthor ? user.id : article.author_id} />

      <form action={deleteArticle} className="mt-12 border-t border-surface-container-high pt-6">
        <input type="hidden" name="id" value={article.id} />
        <ConfirmButton>{t("delete")}</ConfirmButton>
      </form>
    </div>
  );
}
