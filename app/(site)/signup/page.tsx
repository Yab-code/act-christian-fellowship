import { redirect } from "next/navigation";
import { requireAccounts } from "@/lib/features";
import { SignupForm } from "@/components/forms/AuthForms";
import { getCurrentUser } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

export default async function SignupPage() {
  requireAccounts();
  if (await getCurrentUser()) redirect("/account");
  const t = await getT();

  return (
    <div className="page max-w-md">
      <h1 className="page-title">{t("signup_title")}</h1>
      <SignupForm />
    </div>
  );
}
