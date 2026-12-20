"use client";

import { useCallback, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import PrayerForm from "@/components/forms/PrayerForm";
import { useLanguage } from "@/lib/i18n/client";
import { submitTelegramPrayer } from "./actions";

// The small part of Telegram's Mini App API this page uses.
// https://core.telegram.org/bots/webapps#initializing-mini-apps
type WebApp = {
  initData: string;
  initDataUnsafe: { user?: { first_name?: string; last_name?: string } };
  ready: () => void;
  expand: () => void;
  close: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  HapticFeedback?: { notificationOccurred: (type: "success" | "error" | "warning") => void };
};
declare global {
  interface Window {
    Telegram?: { WebApp?: WebApp };
  }
}

/** The prayer form inside Telegram: same form as the website, signed by Telegram. */
export default function PrayerMiniApp() {
  const { t } = useLanguage();
  const [app, setApp] = useState<WebApp | null>(null);
  const [checked, setChecked] = useState(false);

  const init = useCallback(() => {
    const tg = window.Telegram?.WebApp;
    if (tg && tg.initData) {
      tg.ready();
      tg.expand();
      // Telegram's own bar takes the poster's orange, the page its paper colour.
      tg.setHeaderColor?.("#f06a2a");
      tg.setBackgroundColor?.("#fff8f1");
      setApp(tg);
    }
    setChecked(true);
  }, []);

  const onSent = useCallback(() => app?.HapticFeedback?.notificationOccurred("success"), [app]);

  const user = app?.initDataUnsafe.user;
  const name = [user?.first_name, user?.last_name].filter(Boolean).join(" ");

  return (
    <>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="afterInteractive" onReady={init} />
      {!checked ? (
        <p className="muted">…</p>
      ) : app ? (
        <PrayerForm
          action={submitTelegramPrayer}
          hidden={{ tg_init_data: app.initData }}
          defaultName={name}
          onSent={onSent}
          extraDoneAction={
            <button type="button" className="btn btn-primary" onClick={() => app.close()}>
              {t("tg_close")}
            </button>
          }
        />
      ) : (
        <div className="notice">
          <p className="font-semibold">{t("tg_open_in_telegram")}</p>
          <Link href="/pray" className="text-link mt-3">
            {t("tg_use_website")}
          </Link>
        </div>
      )}
    </>
  );
}
