import { ForgotPasswordForm } from "@/components/forms/AuthForms";
import { requireAccounts } from "@/lib/features";
import { getT } from "@/lib/i18n/server";

export default async function ForgotPasswordPage() {
  requireAccounts();
  const t = await getT();
  return (
    <div className="page max-w-md">
      <h1 className="page-title">{t("reset_title")}</h1>
      <ForgotPasswordForm />
    </div>
  );
}
