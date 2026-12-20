import type { Metadata } from "next";
import { requireAccounts } from "@/lib/features";
import ArticleForm from "@/components/forms/ArticleForm";
import { requireUser } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("write_article"), robots: { index: false } };
}

export default async function WritePage() {
  requireAccounts();
  const user = await requireUser("/write");
  const t = await getT();

  return (
    <div className="page">
      <h1 className="page-title">{t("write_article")}</h1>
      <ArticleForm folder={user.id} />
    </div>
  );
}
