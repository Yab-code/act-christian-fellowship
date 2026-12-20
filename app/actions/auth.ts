"use server";

import { ACCOUNTS_ENABLED } from "@/lib/features";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";
import type { FormState } from "@/lib/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function siteOrigin(): Promise<string> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/+$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

function str(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!ACCOUNTS_ENABLED) return { error: "error_generic" };
  const email = str(formData, "email");
  const password = String(formData.get("password") ?? "");
  if (!EMAIL_RE.test(email) || !password) return { error: "invalid_credentials" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "invalid_credentials" };

  revalidatePath("/", "layout");
  redirect(safeNext(formData.get("next")));
}

export async function signup(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!ACCOUNTS_ENABLED) return { error: "error_generic" };
  const displayName = str(formData, "display_name").slice(0, 80);
  const email = str(formData, "email");
  const password = String(formData.get("password") ?? "");

  if (!displayName) return { error: "name_required" };
  if (!EMAIL_RE.test(email)) return { error: "email_invalid" };
  if (password.length < 8) return { error: "password_too_short" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo: `${await siteOrigin()}/auth/confirm?next=/account`,
    },
  });
  if (error) {
    console.error("signup failed:", error.message);
    return { error: error.code === "weak_password" ? "password_too_short" : "error_generic" };
  }
  // Same response whether or not the email already had an account.
  return { ok: true };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function requestPasswordReset(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!ACCOUNTS_ENABLED) return { error: "error_generic" };
  const email = str(formData, "email");
  if (!EMAIL_RE.test(email)) return { error: "email_invalid" };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/confirm?next=/reset-password`,
  });
  if (error) console.error("password reset email failed:", error.message);
  // Never reveal whether the email exists.
  return { ok: true };
}

export async function updatePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!ACCOUNTS_ENABLED) return { error: "error_generic" };
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) return { error: "password_too_short" };

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "link_invalid" };

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return { error: error.code === "weak_password" ? "password_too_short" : "error_generic" };
  }
  return { ok: true };
}
