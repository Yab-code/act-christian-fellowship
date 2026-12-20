import { notFound } from "next/navigation";

/**
 * Member accounts are switched off for now: log in, sign up, password reset,
 * My account, writing articles, the admin area and the prayer-team inbox.
 * The code is kept. Set this to true to bring them all back.
 *
 * While it is off, read prayer requests and registrations in the Supabase
 * dashboard (Table Editor), which can also export them as CSV.
 */
export const ACCOUNTS_ENABLED = false;

/** Call at the top of an account page: shows 404 while accounts are off. */
export function requireAccounts(): void {
  if (!ACCOUNTS_ENABLED) notFound();
}
