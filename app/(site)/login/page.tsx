import { redirect } from "next/navigation";
import { requireAccounts } from "@/lib/features";
import { LoginForm } from "@/components/forms/AuthForms";
import { getCurrentUser, safeNext } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  requireAccounts();
  const { next, error } = await searchParams;
  const target = safeNext(next, "/account");
  if (await getCurrentUser()) redirect(target);
  const t = await getT();

  return (
    <div className="page max-w-md">
      <h1 className="page-title">{t("login_title")}</h1>
      <LoginForm next={target} error={error === "link_invalid" ? "link_invalid" : undefined} />
    </div>
  );
}
