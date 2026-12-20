"use client";

import { LanguageProvider } from "@/lib/i18n/client";
import type { Language } from "@/lib/i18n/dictionary";

export default function Providers({
  language,
  children,
}: {
  language: Language;
  children: React.ReactNode;
}) {
  return <LanguageProvider language={language}>{children}</LanguageProvider>;
}
