"use server";

import { ACCOUNTS_ENABLED } from "@/lib/features";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";
import { makeSlug } from "@/lib/slug";
import type { FormState } from "@/lib/types";

function str(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function removeCover(path: string | null | undefined) {
  if (!path) return;
  const supabase = await createClient();
  const { error } = await supabase.storage.from("covers").remove([path]);
  if (error) console.error("cover cleanup failed:", error.message);
}

export async function saveArticle(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!ACCOUNTS_ENABLED) return { error: "error_generic" };
  const user = await getCurrentUser();
  if (!user) return { error: "error_generic" };

  const id = str(formData, "id");
  const title = str(formData, "title").slice(0, 200);
  const excerpt = str(formData, "excerpt").slice(0, 300) || null;
  const body = str(formData, "body").slice(0, 50000);
  const language = str(formData, "language") === "am" ? "am" : "en";
  const intent = str(formData, "intent") === "pending" ? "pending" : "draft";
  let coverPath: string | null = str(formData, "cover_image_path") || null;

  if (!title) return { error: "title_required" };
  if (!body) return { error: "body_required" };

  const supabase = await createClient();

  if (id) {
    const { data: existing } = await supabase
      .from("articles")
      .select("author_id, cover_image_path")
      .eq("id", id)
      .maybeSingle();
    if (!existing) return { error: "error_generic" };

    // Only allow keeping the current cover or using one from the author's folder.
    if (
      coverPath &&
      coverPath !== existing.cover_image_path &&
      !coverPath.startsWith(`${existing.author_id}/`)
    ) {
      coverPath = existing.cover_image_path;
    }

    const { error } = await supabase
      .from("articles")
      .update({ title, excerpt, body, language, cover_image_path: coverPath, status: intent })
      .eq("id", id);
    if (error) {
      console.error("article update failed:", error.message);
      return { error: "error_generic" };
    }
    if (existing.cover_image_path && existing.cover_image_path !== coverPath) {
      await removeCover(existing.cover_image_path);
    }
  } else {
    if (coverPath && !coverPath.startsWith(`${user.id}/`)) coverPath = null;
    const { error } = await supabase.from("articles").insert({
      author_id: user.id,
      title,
      slug: makeSlug(title),
      excerpt,
      body,
      language,
      cover_image_path: coverPath,
      status: intent,
    });
    if (error) {
      console.error("article insert failed:", error.message);
      return { error: "error_generic" };
    }
  }

  revalidatePath("/", "layout");
  redirect("/account");
}

export async function deleteArticle(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const id = str(formData, "id");
  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("articles")
    .select("cover_image_path")
    .eq("id", id)
    .maybeSingle();

  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (!error) await removeCover(existing?.cover_image_path);

  revalidatePath("/", "layout");
  redirect(str(formData, "redirect_to") === "/admin" ? "/admin" : "/account");
}
