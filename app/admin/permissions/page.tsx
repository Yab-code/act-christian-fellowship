"use client";

import React from "react";
import { useAuth } from "@/lib/context/AuthContext";
import AccessDenied from "@/components/admin/AccessDenied";
import Link from "next/link";
import { MdSecurity } from "react-icons/md";

export default function AdminPermissionsGuardPage() {
  const { adminUser } = useAuth();

  // Strict RBAC: Permissions management is exclusively reserved for Super Admin
  if (adminUser?.role !== "superadmin") {
    return (
      <AccessDenied
        requiredRole="superadmin"
        message="Access Restricted: The Permissions Matrix and Role Governance module requires Super Administrator clearance. Department administrators cannot modify access control matrices."
      />
    );
  }

  return (
    <div className="p-8 max-w-xl mx-auto text-center space-y-4 bg-surface-container-lowest border border-surface-container-high rounded-3xl shadow-sm">
      <div className="w-12 h-12 rounded-2xl bg-primary-container text-secondary flex items-center justify-center mx-auto shadow-xs">
        <MdSecurity className="text-[24px]" />
      </div>
      <h2 className="text-xl font-bold text-on-surface">Super Admin Clearance Verified</h2>
      <p className="text-xs text-on-surface-variant">
        As Super Administrator, please use the dedicated Super Admin console to configure institutional permissions and department scoping.
      </p>
      <Link
        href="/superadmin/permissions"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-sm hover:bg-primary-container transition-all"
      >
        <span>Open Super Admin Permissions Matrix &rarr;</span>
      </Link>
    </div>
  );
}
