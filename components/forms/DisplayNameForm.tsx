"use client";

import { updateDisplayName } from "@/app/actions/account";
import { useLanguage } from "@/lib/i18n/client";
import FormMessage from "./FormMessage";
import { useFormAction } from "./useFormAction";

export default function DisplayNameForm({ name }: { name: string }) {
  const { t } = useLanguage();
  const { state, onSubmit, pending } = useFormAction(updateDisplayName);

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
      <label className="field mb-0 flex-1 min-w-56">
        <span className="label">{t("display_name")}</span>
        <input className="input" name="display_name" defaultValue={name} maxLength={80} required />
      </label>
      <button className="btn" disabled={pending}>{t("save")}</button>
      {state.ok && <span className="muted">{t("saved")}</span>}
      <div className="w-full"><FormMessage state={state} /></div>
    </form>
  );
}
