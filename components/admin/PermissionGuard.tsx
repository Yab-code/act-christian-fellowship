"use client";

import React from "react";
import { useAuth } from "@/lib/context/AuthContext";
import { hasPermission } from "@/lib/permissions";
import { PermissionAction, PermissionModule } from "@/types/permissions";

interface PermissionGuardProps {
  module: PermissionModule;
  action: PermissionAction;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function PermissionGuard({
  module,
  action,
  children,
  fallback = null,
}: PermissionGuardProps) {
  const { adminUser } = useAuth();

  const allowed = hasPermission(adminUser, module, action);

  if (!allowed) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
