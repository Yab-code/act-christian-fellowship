"use client";

import Link from "next/link";
import { login, requestPasswordReset, signup, updatePassword } from "@/app/actions/auth";
import { useLanguage } from "@/lib/i18n/client";
import FormMessage from "./FormMessage";
import { useFormAction } from "./useFormAction";


export function LoginForm({ next, error }: { next: string; error?: string }) {
  const { t, tMaybe } = useLanguage();
  const { state, onSubmit, pending } = useFormAction(login);

  return (
    <form onSubmit={onSubmit}>
      {error && !state.error && <p role="alert" className="notice-error">{tMaybe(error)}</p>}
      <FormMessage state={state} />
      <input type="hidden" name="next" value={next} />
      <label className="field">
        <span className="label">{t("email")}</span>
        <input className="input" type="email" name="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span className="label">{t("password")}</span>
        <input className="input" type="password" name="password" autoComplete="current-password" required />
      </label>
      <button className="btn btn-primary" disabled={pending}>{t("login_title")}</button>
      <p className="muted mt-6">
        <Link href="/forgot-password" className="underline">{t("forgot_password")}</Link>
      </p>
      <p className="muted mt-2">
        {t("no_account")} <Link href="/signup" className="underline">{t("nav_signup")}</Link>
      </p>
    </form>
  );
}

export function SignupForm() {
  const { t } = useLanguage();
  const { state, onSubmit, pending } = useFormAction(signup);

  if (state.ok) return <p className="notice">{t("check_email_signup")}</p>;

  return (
    <form onSubmit={onSubmit}>
      <FormMessage state={state} />
      <label className="field">
        <span className="label">{t("display_name")}</span>
        <input className="input" name="display_name" autoComplete="name" maxLength={80} required />
      </label>
      <label className="field">
        <span className="label">{t("email")}</span>
        <input className="input" type="email" name="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span className="label">{t("password")}</span>
        <input className="input" type="password" name="password" autoComplete="new-password" minLength={8} required />
      </label>
      <button className="btn btn-primary" disabled={pending}>{t("nav_signup")}</button>
      <p className="muted mt-6">
        {t("have_account")} <Link href="/login" className="underline">{t("nav_login")}</Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const { t } = useLanguage();
  const { state, onSubmit, pending } = useFormAction(requestPasswordReset);

  if (state.ok) return <p className="notice">{t("check_email_reset")}</p>;

  return (
    <form onSubmit={onSubmit}>
      <FormMessage state={state} />
      <label className="field">
        <span className="label">{t("email")}</span>
        <input className="input" type="email" name="email" autoComplete="email" required />
      </label>
      <button className="btn btn-primary" disabled={pending}>{t("send_reset_link")}</button>
    </form>
  );
}

export function ResetPasswordForm() {
  const { t } = useLanguage();
  const { state, onSubmit, pending } = useFormAction(updatePassword);

  if (state.ok) {
    return (
      <p className="notice">
        {t("password_updated")} <Link href="/account" className="underline">{t("nav_account")}</Link>
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <FormMessage state={state} />
      <label className="field">
        <span className="label">{t("new_password")}</span>
        <input className="input" type="password" name="password" autoComplete="new-password" minLength={8} required />
      </label>
      <button className="btn btn-primary" disabled={pending}>{t("set_password")}</button>
    </form>
  );
}
