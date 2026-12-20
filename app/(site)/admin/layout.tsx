import type { Metadata } from "next";
import { requireAccounts } from "@/lib/features";
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = { robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  requireAccounts();
  await requireRole(["admin"], "/admin");
  const t = await getT();

  return (
    <div className="page-wide">
      <h1 className="page-title">{t("admin_title")}</h1>
      <nav className="flex flex-wrap gap-2 mb-8 border-b border-surface-container-high pb-4">
        <Link className="btn" href="/admin">{t("admin_review")}</Link>
        <Link className="btn" href="/admin/members">{t("admin_members")}</Link>
        <Link className="btn" href="/admin/content">{t("admin_content")}</Link>
        <Link className="btn" href="/prayer-team">{t("nav_prayer_team")}</Link>
      </nav>
      {children}
    </div>
  );
}
