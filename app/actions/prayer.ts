"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { assertRole } from "@/lib/auth";
import { savePrayerRequest } from "@/lib/prayer";
import { PRAYER_STATUSES, type FormState, type PrayerStatus } from "@/lib/types";

async function clientIp(): Promise<string | null> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || null;
}

/** Public form on the website. Saved to the prayer sheet (lib/prayer.ts). */
export async function submitPrayerRequest(_prev: FormState, formData: FormData): Promise<FormState> {
  return savePrayerRequest(formData, "Website", await clientIp());
}

/** Prayer team: move a request between open / prayed / archived. */
export async function setPrayerStatus(formData: FormData) {
  await assertRole(["prayer_team", "admin"]);
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as PrayerStatus;
  if (!id || !PRAYER_STATUSES.includes(status)) return;

  const supabase = await createClient();
  const { error } = await supabase.from("prayer_requests").update({ status }).eq("id", id);
  if (error) console.error("prayer status update failed:", error.message);
  revalidatePath("/prayer-team");
}

/** Admin: permanently delete a request. */
export async function deletePrayerRequest(formData: FormData) {
  await assertRole(["admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  const { error } = await supabase.from("prayer_requests").delete().eq("id", id);
  if (error) console.error("prayer delete failed:", error.message);
  revalidatePath("/prayer-team");
}
