"use client";

import React from "react";
import { AdminStatus } from "@/types/admin";

interface AdminStatusBadgeProps {
  status: AdminStatus;
  size?: "sm" | "md";
}

export default function AdminStatusBadge({
  status,
  size = "md",
}: AdminStatusBadgeProps) {
  const isActive = status === "active";
  const sizeClasses =
    size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs";

  if (isActive) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20 ${sizeClasses}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Active</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold border border-rose-500/20 ${sizeClasses}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
      <span>Suspended / Inactive</span>
    </span>
  );
}
