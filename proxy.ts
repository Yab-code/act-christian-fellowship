import { NextResponse, type NextRequest } from "next/server";
import { ACCOUNTS_ENABLED } from "@/lib/features";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  // Sessions only matter while member accounts are switched on.
  if (!ACCOUNTS_ENABLED) return NextResponse.next({ request });
  return updateSession(request);
}

export const config = {
  matcher: [
    // Everything except static files, images, the cron job and the Telegram webhook.
    "/((?!_next/static|_next/image|api/cron|api/telegram|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
