import "server-only";
import { cache } from "react";
import { translate, type DictionaryKey, type Language } from "./dictionary";

/**
 * The site is English only (decided 2026-12-20). The dictionary keeps its
 * Amharic strings, so a language switch can return later if wanted.
 */
export const getLanguage = cache(async (): Promise<Language> => "en");

/** Translator for Server Components and server actions. */
export async function getT() {
  const language = await getLanguage();
  return (key: DictionaryKey) => translate(language, key);
}
