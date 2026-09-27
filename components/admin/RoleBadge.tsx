"use client";

import React from "react";
import { MdSecurity, MdShield } from "react-icons/md";
import { UserRole } from "@/types/admin";

interface RoleBadgeProps {
  role: UserRole;
  size?: "sm" | "md";
}

export default function RoleBadge({ role, size = "md" }: RoleBadgeProps) {
  const isSuper = role === "superadmin";

  const sizeClasses =
    size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs";

  if (isSuper) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-primary-container text-secondary-fixed font-bold tracking-wide shadow-2xs border border-secondary/30 ${sizeClasses}`}
      >
        <MdSecurity className="text-[14px] text-secondary" />
        <span>Super Admin</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-surface-container-high text-on-surface font-semibold tracking-wide border border-surface-container-highest ${sizeClasses}`}
    >
      <MdShield className="text-[14px] text-secondary" />
      <span>Admin</span>
    </span>
  );
}
