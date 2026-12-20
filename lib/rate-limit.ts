import "server-only";
import { createHmac } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

// Fixed-window limit per client network, stored in public.submission_log.
// Only a keyed hash of the address is stored, never the address itself.
// Generous on purpose: a whole campus can share one public IP.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 20;

function hashKey(ip: string): string {
  const secret = process.env.RATE_LIMIT_SECRET ?? process.env.SUPABASE_SECRET_KEY ?? "dev";
  return createHmac("sha256", secret).update(ip).digest("hex");
}

const memory = new Map<string, number[]>();

function allowInMemory(ip: string): boolean {
  const now = Date.now();
  const recent = (memory.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return false;
  recent.push(now);
  memory.set(ip, recent);
  if (memory.size > 5000) memory.clear(); // never grow without bound
  return true;
}

/** Records an attempt and returns false when the limit is exceeded. */
export async function allowSubmission(ip: string | null): Promise<boolean> {
  if (!ip) return true;
  // Without the database (e.g. before Supabase is set up) fall back to a
  // count kept in this server's memory: weaker, since it resets on restart and
  // each server instance keeps its own, but better than no limit at all.
  if (!process.env.SUPABASE_SECRET_KEY && !process.env.SUPABASE_SERVICE_ROLE_KEY) return allowInMemory(ip);
  const supabase = createAdminClient();
  const keyHash = hashKey(ip);
  const since = new Date(Date.now() - WINDOW_MS).toISOString();

  const { count, error } = await supabase
    .from("submission_log")
    .select("id", { count: "exact", head: true })
    .eq("key_hash", keyHash)
    .gte("created_at", since);
  if (error) {
    // Do not block real people because the limiter is down.
    console.error("rate limit check failed:", error.message);
    return true;
  }
  if ((count ?? 0) >= MAX_PER_WINDOW) return false;

  await supabase.from("submission_log").insert({ key_hash: keyHash });
  return true;
}
