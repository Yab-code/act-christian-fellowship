"use client";

import React from "react";
import { useAuth } from "@/lib/context/AuthContext";
import { canAccessModule } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";

export default function AdminSettingsPage() {
  const { adminUser } = useAuth();

  if (!canAccessModule(adminUser, "settings")) {
    return (
      <AccessDenied
        module="settings"
        message="Access Restricted: Global Institutional and Security Policy Settings are reserved exclusively for Super Administrators."
      />
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <h1 className="text-2xl font-bold text-on-surface">System Settings</h1>
      <p className="text-xs text-on-surface-variant">System and fellowship settings.</p>
    </div>
  );
}
