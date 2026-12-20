"use client";

import { saveArticle } from "@/app/actions/articles";
import { useLanguage } from "@/lib/i18n/client";
import type { Article } from "@/lib/types";
import CoverUpload from "./CoverUpload";
import FormMessage from "./FormMessage";
import { useFormAction } from "./useFormAction";

export default function ArticleForm({
  article,
  folder,
}: {
  article?: Article | null;
  /** Storage folder for the cover: the current user's id. */
  folder: string;
}) {
  const { t, language } = useLanguage();
  const { state, onSubmit, pending } = useFormAction(saveArticle);

  return (
    <form onSubmit={onSubmit}>
      <FormMessage state={state} />
      {article?.status === "published" && <p className="notice">{t("edit_published_warning")}</p>}
      {article?.review_note && article.status === "rejected" && (
        <div className="notice">
          <strong>{t("review_note")}:</strong> {article.review_note}
        </div>
      )}

      {article && <input type="hidden" name="id" value={article.id} />}

      <label className="field">
        <span className="label">{t("field_title")}</span>
        <input className="input" name="title" defaultValue={article?.title} maxLength={200} required />
      </label>

      <label className="field">
        <span className="label">{t("field_language")}</span>
        <select className="input" name="language" defaultValue={article?.language ?? language}>
          <option value="en">{t("english")}</option>
          <option value="am">{t("amharic")}</option>
        </select>
      </label>

      <CoverUpload folder={folder} initialPath={article?.cover_image_path} />

      <label className="field">
        <span className="label">
          {t("field_excerpt")} <span className="muted">({t("optional")})</span>
        </span>
        <textarea className="input" name="excerpt" rows={2} maxLength={300} defaultValue={article?.excerpt ?? ""} />
      </label>

      <label className="field">
        <span className="label">{t("field_body")}</span>
        <textarea className="input font-mono text-sm" name="body" rows={20} maxLength={50000} defaultValue={article?.body} required />
        <span className="muted">{t("body_help")}</span>
      </label>

      <div className="flex flex-wrap gap-3">
        <button className="btn" name="intent" value="draft" disabled={pending}>
          {t("save_draft")}
        </button>
        <button className="btn btn-primary" name="intent" value="pending" disabled={pending}>
          {t("submit_for_review")}
        </button>
      </div>
    </form>
  );
}
