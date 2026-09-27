"use client";

import React from "react";
import Link from "next/link";
import { MdSecurity, MdArrowForward } from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import AccessDenied from "@/components/admin/AccessDenied";

export default function AdminSuperAdminRedirectPage() {
  const { adminUser } = useAuth();

  if (adminUser?.role !== "superadmin") {
    return (
      <AccessDenied
        requiredRole="superadmin"
        message="Root Privilege Required: The Super Admin Command Center is reserved exclusively for the Fellowship General Overseer and Root Administrators."
      />
    );
  }

  return (
    <div className="p-8 max-w-xl mx-auto text-center space-y-4 bg-surface-container-lowest border border-surface-container-high rounded-3xl shadow-sm">
      <div className="w-12 h-12 rounded-2xl bg-primary-container text-secondary flex items-center justify-center mx-auto shadow-xs">
        <MdSecurity className="text-[24px]" />
      </div>
      <h2 className="text-xl font-bold text-on-surface">Super Admin Console</h2>
      <p className="text-xs text-on-surface-variant">
        Root clearance detected. The full Super Admin workspace is hosted on the dedicated /superadmin route.
      </p>
      <Link
        href="/superadmin"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-sm hover:bg-primary-container transition-all"
      >
        <span>Enter Super Admin Command Center</span>
        <MdArrowForward className="text-[16px]" />
      </Link>
    </div>
  );
}
