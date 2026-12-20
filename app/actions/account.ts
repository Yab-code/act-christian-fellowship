"use server";

import { ACCOUNTS_ENABLED } from "@/lib/features";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";
import type { FormState } from "@/lib/types";

export async function updateDisplayName(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!ACCOUNTS_ENABLED) return { error: "error_generic" };
  const user = await getCurrentUser();
  if (!user) return { error: "error_generic" };

  const name = String(formData.get("display_name") ?? "").trim().slice(0, 80);
  if (!name) return { error: "name_required" };

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ display_name: name }).eq("id", user.id);
  if (error) {
    console.error("display name update failed:", error.message);
    return { error: "error_generic" };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}
