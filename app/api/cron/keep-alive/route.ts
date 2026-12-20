import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Called once a day by Vercel Cron (see vercel.json).
// 1. Touches the database so the free Supabase project is never paused for
//    inactivity (it pauses after 7 idle days).
// 2. Deletes rate-limit records older than a day.
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("site_content").select("key").limit(1);

  const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { error: purgeError } = await supabase
    .from("submission_log")
    .delete()
    .lt("created_at", dayAgo);

  if (error || purgeError) {
    console.error("keep-alive failed:", error?.message ?? purgeError?.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
