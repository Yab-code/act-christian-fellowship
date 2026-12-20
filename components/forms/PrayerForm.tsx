"use client";

import { useEffect, useState } from "react";
import { submitPrayerRequest } from "@/app/actions/prayer";
import { useLanguage } from "@/lib/i18n/client";
import type { FormState } from "@/lib/types";
import FormMessage from "./FormMessage";
import { useFormAction } from "./useFormAction";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

/**
 * The prayer request form. The website uses it as is; the Telegram Mini App
 * (telegram/PrayerMiniApp.tsx) passes its own action, the signed Telegram data
 * as a hidden field, the person's Telegram name and an extra button.
 */
export default function PrayerForm({
  action = submitPrayerRequest,
  hidden,
  defaultName,
  onSent,
  extraDoneAction,
}: {
  action?: Action;
  hidden?: Record<string, string>;
  defaultName?: string;
  onSent?: () => void;
  extraDoneAction?: React.ReactNode;
} = {}) {
  const { t } = useLanguage();
  const [anonymous, setAnonymous] = useState(false);
  const { state, onSubmit, pending } = useFormAction(action);

  useEffect(() => {
    if (state.ok) onSent?.();
  }, [state.ok, onSent]);

  if (state.ok) {
    return (
      <div className="notice">
        <p className="font-semibold">{t("pray_thanks_title")}</p>
        <p className="mt-1">{t("pray_thanks_body")}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            {t("pray_another")}
          </button>
          {extraDoneAction}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <FormMessage state={state} />

      <label className="field">
        <span className="label">{t("pray_request")}</span>
        <textarea className="input" name="body" rows={6} minLength={5} maxLength={2000} required />
      </label>

      <label className="flex items-center gap-2 mb-2">
        <input
          type="checkbox"
          name="anonymous"
          checked={anonymous}
          onChange={(e) => setAnonymous(e.target.checked)}
        />
        <span>{t("pray_anonymous")}</span>
      </label>
      <p className="muted mb-4">{anonymous ? t("pray_anonymous_help") : t("pray_privacy")}</p>

      {!anonymous && (
        <label className="field">
          <span className="label">
            {t("pray_name")} <span className="muted">({t("optional")})</span>
          </span>
          <input
            key={defaultName ?? ""}
            className="input"
            name="name"
            maxLength={80}
            autoComplete="name"
            defaultValue={defaultName}
          />
        </label>
      )}

      {hidden &&
        Object.entries(hidden).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="btn btn-primary" disabled={pending}>{t("pray_send")}</button>
    </form>
  );
}
