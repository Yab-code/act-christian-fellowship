import "server-only";
import { createClient } from "@/lib/supabase/server";
import { SUPABASE_CONFIGURED } from "@/lib/env";
import type { Article, ArticleLanguage, ArticleWithAuthor } from "@/lib/types";

const WITH_AUTHOR = "*, author:profiles(display_name)";
export const ARTICLES_PAGE_SIZE = 10;

export async function listPublishedArticles(opts: {
  language?: ArticleLanguage;
  page?: number;
  pageSize?: number;
}): Promise<{ articles: ArticleWithAuthor[]; total: number }> {
  if (!SUPABASE_CONFIGURED) return { articles: [], total: 0 };

  const pageSize = opts.pageSize ?? ARTICLES_PAGE_SIZE;
  const page = Math.max(1, opts.page ?? 1);
  const from = (page - 1) * pageSize;

  const supabase = await createClient();
  let query = supabase
    .from("articles")
    .select(WITH_AUTHOR, { count: "exact" })
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);
  if (opts.language) query = query.eq("language", opts.language);

  const { data, count, error } = await query;
  if (error) {
    console.error("listPublishedArticles:", error.message);
    return { articles: [], total: 0 };
  }
  return { articles: (data ?? []) as ArticleWithAuthor[], total: count ?? 0 };
}

/** Published article, or (via RLS) the author's / an admin's unpublished one. */
export async function getArticleBySlug(slug: string): Promise<ArticleWithAuthor | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select(WITH_AUTHOR)
    .eq("slug", slug)
    .maybeSingle();
  return (data as ArticleWithAuthor | null) ?? null;
}

export async function getArticleById(id: string): Promise<Article | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("articles").select("*").eq("id", id).maybeSingle();
  return (data as Article | null) ?? null;
}

export async function listArticlesByAuthor(authorId: string): Promise<Article[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("author_id", authorId)
    .order("updated_at", { ascending: false });
  return (data ?? []) as Article[];
}

export async function listArticlesByStatus(
  status: Article["status"],
  limit = 50
): Promise<ArticleWithAuthor[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("articles")
    .select(WITH_AUTHOR)
    .eq("status", status)
    .order(status === "published" ? "published_at" : "updated_at", {
      ascending: status !== "published",
    })
    .limit(limit);
  return (data ?? []) as ArticleWithAuthor[];
}
