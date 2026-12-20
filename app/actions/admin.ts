"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { assertRole } from "@/lib/auth";
import { CONTENT_FIELDS, CONTENT_KEYS } from "@/lib/content-keys";
import { ROLES, type Role } from "@/lib/types";

function str(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

// ---------------------------------------------------------------- articles

export async function reviewArticle(formData: FormData) {
  await assertRole(["admin"]);
  const id = str(formData, "id");
  const decision = str(formData, "decision");
  const note = str(formData, "note").slice(0, 1000) || null;

  const update =
    decision === "approve"
      ? { status: "published", review_note: null }
      : decision === "reject"
        ? { status: "rejected", review_note: note }
        : decision === "unpublish"
          ? { status: "rejected", review_note: note }
          : null;
  if (!id || !update) return;

  const supabase = await createClient();
  const { error } = await supabase.from("articles").update(update).eq("id", id);
  if (error) console.error("review failed:", error.message);
  revalidatePath("/", "layout");
}

// ----------------------------------------------------------------- members

export async function setMemberRole(formData: FormData) {
  await assertRole(["admin"]);
  const target = str(formData, "user_id");
  const role = str(formData, "role") as Role;
  if (!target || !ROLES.includes(role)) return;

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_user_role", { target, new_role: role });
  revalidatePath("/", "layout");
  if (error) {
    console.error("set role failed:", error.message);
    redirect(`/admin/members?error=${encodeURIComponent(error.message)}`);
  }
}

// ------------------------------------------------------------ site content

export async function saveContent(formData: FormData) {
  await assertRole(["admin"]);
  const supabase = await createClient();

  const upserts: { key: string; value_en: string; value_am: string }[] = [];
  const cleared: string[] = [];

  for (const key of CONTENT_KEYS) {
    if (!formData.has(`${key}__en`)) continue;
    const field = CONTENT_FIELDS[key];
    const en = str(formData, `${key}__en`).slice(0, 10000);
    const am = "shared" in field && field.shared ? "" : str(formData, `${key}__am`).slice(0, 10000);
    if (!en && !am) cleared.push(key);
    else upserts.push({ key, value_en: en, value_am: am });
  }

  if (upserts.length) {
    const { error } = await supabase.from("site_content").upsert(upserts, { onConflict: "key" });
    if (error) {
      console.error("save content failed:", error.message);
      redirect(`/admin/content?error=${encodeURIComponent(error.message)}`);
    }
  }
  if (cleared.length) {
    await supabase.from("site_content").delete().in("key", cleared);
  }

  revalidatePath("/", "layout");
  redirect("/admin/content?saved=1");
}
