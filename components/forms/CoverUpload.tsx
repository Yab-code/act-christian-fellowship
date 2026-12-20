"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { compressImage } from "@/lib/image";
import { coverUrl } from "@/lib/env";
import { useLanguage } from "@/lib/i18n/client";

// Uploads a compressed cover image straight from the browser to the public
// 'covers' bucket and puts the stored path in a hidden form field.
// Storage policies only allow writing into `folder` if it is the user's own
// id (or anywhere for admins).
export default function CoverUpload({
  folder,
  name = "cover_image_path",
  initialPath,
}: {
  folder: string;
  name?: string;
  initialPath?: string | null;
}) {
  const { t } = useLanguage();
  const [path, setPath] = useState(initialPath ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError(false);
    try {
      const blob = await compressImage(file);
      const newPath = `${folder}/${crypto.randomUUID()}.webp`;
      const { error: uploadError } = await createClient()
        .storage.from("covers")
        .upload(newPath, blob, { contentType: "image/webp", upsert: false });
      if (uploadError) throw uploadError;
      setPath(newPath);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  const preview = coverUrl(path);

  return (
    <div className="field">
      <span className="label">
        {t("field_cover")} <span className="muted">({t("optional")})</span>
      </span>
      <input type="hidden" name={name} value={path} />
      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="" className="w-full max-w-md aspect-video object-cover rounded-lg" />
      )}
      <div className="flex items-center gap-3">
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onChange} disabled={busy} />
        {path && (
          <button type="button" className="btn" onClick={() => setPath("")} disabled={busy}>
            {t("remove_cover")}
          </button>
        )}
      </div>
      <span className="muted">{busy ? t("uploading") : t("cover_help")}</span>
      {error && <span role="alert" className="text-sm text-error">{t("upload_failed")}</span>}
    </div>
  );
}
