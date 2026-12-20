"use client";

import { createContext, useContext } from "react";
import { dictionary, translate, type DictionaryKey, type Language } from "./dictionary";

const LanguageContext = createContext<Language>("en");

/** Receives the language the server read from the `lang` cookie. */
export function LanguageProvider({
  language,
  children,
}: {
  language: Language;
  children: React.ReactNode;
}) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  return {
    language,
    t: (key: DictionaryKey) => translate(language, key),
    /** Translates a dictionary key, or returns the text unchanged if it is not one. */
    tMaybe: (keyOrText: string) =>
      keyOrText in dictionary ? translate(language, keyOrText as DictionaryKey) : keyOrText,
  };
}
