// Row shapes matching supabase/01_schema.sql.

export type Role = "member" | "prayer_team" | "admin";
export const ROLES: Role[] = ["member", "prayer_team", "admin"];

export type ArticleStatus = "draft" | "pending" | "published" | "rejected";
export type ArticleLanguage = "en" | "am";

export type Profile = {
  id: string;
  display_name: string;
  role: Role;
  created_at: string;
};

export type Article = {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  body: string;
  language: ArticleLanguage;
  cover_image_path: string | null;
  status: ArticleStatus;
  review_note: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

/** Article with its author's display name joined in. */
export type ArticleWithAuthor = Article & {
  author: { display_name: string } | null;
};

export type PrayerStatus = "open" | "prayed" | "archived";
export const PRAYER_STATUSES: PrayerStatus[] = ["open", "prayed", "archived"];

export type PrayerRequest = {
  id: string;
  name: string | null;
  body: string;
  status: PrayerStatus;
  created_at: string;
};

export type MemberRow = {
  id: string;
  display_name: string;
  role: Role;
  email: string;
  created_at: string;
};

/** Return value of form server actions used with useActionState. */
export type FormState = {
  ok?: boolean;
  /** A dictionary key, or a raw message for admin-only errors. */
  error?: string;
};
