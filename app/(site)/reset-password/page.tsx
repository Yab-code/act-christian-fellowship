import { ResetPasswordForm } from "@/components/forms/AuthForms";
import { requireAccounts } from "@/lib/features";
import { requireUser } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

// Reached from the password-reset email via /auth/confirm, which signs the
// user in with a recovery session first.
export default async function ResetPasswordPage() {
  requireAccounts();
  await requireUser("/reset-password");
  const t = await getT();
  return (
    <div className="page max-w-md">
      <h1 className="page-title">{t("reset_title")}</h1>
      <ResetPasswordForm />
    </div>
  );
}
