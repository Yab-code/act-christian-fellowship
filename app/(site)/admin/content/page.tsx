import { saveContent } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { getContentRows } from "@/lib/content";
import { CONTENT_FIELDS, CONTENT_KEYS } from "@/lib/content-keys";
import { getT } from "@/lib/i18n/server";

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireRole(["admin"], "/admin/content");
  const [{ saved, error }, rows, t] = await Promise.all([searchParams, getContentRows(), getT()]);

  return (
    <form action={saveContent} className="max-w-4xl">
      <h2 className="section-title mt-0">{t("admin_content")}</h2>
      <p className="muted mb-6">{t("content_help")}</p>
      {saved && <p className="notice">{t("saved")}</p>}
      {error && <p className="notice-error">{error}</p>}

      {CONTENT_KEYS.map((key) => {
        const field = CONTENT_FIELDS[key];
        const row = rows.get(key);
        const shared = "shared" in field && field.shared;
        const multiline = field.kind !== "text";
        const input = (lang: "en" | "am") => {
          const props = {
            className: "input",
            name: `${key}__${lang}`,
            defaultValue: (lang === "en" ? row?.value_en : row?.value_am) ?? "",
            placeholder: field[lang] || undefined,
            lang,
          };
          return multiline ? <textarea {...props} rows={field.kind === "markdown" ? 8 : 3} /> : <input {...props} />;
        };

        return (
          <fieldset key={key} className="card mb-4">
            <legend className="px-1 font-semibold">{field.label}</legend>
            {field.kind === "markdown" && <p className="muted mb-2">{t("body_help")}</p>}
            {shared ? (
              <div className="field">{input("en")}</div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="field"><span className="label">{t("english")}</span>{input("en")}</label>
                <label className="field"><span className="label">{t("amharic")}</span>{input("am")}</label>
              </div>
            )}
          </fieldset>
        );
      })}

      <button className="btn btn-primary">{t("save")}</button>
    </form>
  );
}
