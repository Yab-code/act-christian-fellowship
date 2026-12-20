import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";

// Landing point for links in Supabase emails (signup confirmation and
// password reset). Handles both link styles:
//   ?token_hash=...&type=...  (works across devices; needs the email
//                              templates changed, see README)
//   ?code=...                 (default PKCE link; same browser only)
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const next = safeNext(searchParams.get("next"), "/account");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");

  const supabase = await createClient();
  let ok = false;

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    ok = !error;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
  }

  const destination = ok
    ? type === "recovery"
      ? "/reset-password"
      : next
    : "/login?error=link_invalid";

  return NextResponse.redirect(new URL(destination, origin));
}
