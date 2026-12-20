import type { Metadata } from "next";

// Pages that open inside Telegram as a Mini App: no site header, footer or
// loading splash (Telegram draws its own top bar).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function TelegramLayout({ children }: { children: React.ReactNode }) {
  return <main className="flex-1 flex flex-col tg-app">{children}</main>;
}
