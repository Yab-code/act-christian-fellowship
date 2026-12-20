"use client";

import { useLanguage } from "@/lib/i18n/client";
import type { FormState } from "@/lib/types";

/** Shows a translated error from a server action's FormState. */
export default function FormMessage({ state }: { state: FormState }) {
  const { tMaybe } = useLanguage();
  if (!state.error) return null;
  return (
    <p role="alert" className="notice-error">
      {tMaybe(state.error)}
    </p>
  );
}
