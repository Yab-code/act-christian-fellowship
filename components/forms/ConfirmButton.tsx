"use client";

import { useLanguage } from "@/lib/i18n/client";

/** Submit button that asks "Delete this permanently?" first. */
export default function ConfirmButton({
  children,
  className = "btn btn-danger",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <button
      type="submit"
      className={className}
      onClick={(event) => {
        if (!window.confirm(t("confirm_delete"))) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
