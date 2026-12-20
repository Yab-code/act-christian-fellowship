import "server-only";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SUPABASE_CONFIGURED } from "@/lib/env";
import type { Profile, Role } from "@/lib/types";

export type CurrentUser = {
  id: string;
  email: string;
  profile: Profile;
};

/** The logged-in user with their profile, or null. Cached per request. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  if (!SUPABASE_CONFIGURED) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, display_name, role, created_at")
    .eq("id", user.id)
    .single<Profile>();
  if (!profile) return null;

  return { id: user.id, email: user.email ?? "", profile };
});

/** Redirects to the login page (then back to `next`) when logged out. */
export async function requireUser(next: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}

/**
 * For pages: requires one of the roles. Logged-out visitors go to login;
 * logged-in users without the role get a 404 so the page is not advertised.
 */
export async function requireRole(roles: Role[], next: string): Promise<CurrentUser> {
  const user = await requireUser(next);
  if (!roles.includes(user.profile.role)) notFound();
  return user;
}

/** For server actions: same check, but throws instead of redirecting. */
export async function assertRole(roles: Role[]): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user || !roles.includes(user.profile.role)) {
    throw new Error("Not allowed");
  }
  return user;
}

/** Only allow same-site relative paths as post-login redirect targets. */
export function safeNext(value: unknown, fallback = "/"): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }
  return value;
}
