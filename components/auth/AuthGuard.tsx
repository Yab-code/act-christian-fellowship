"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/context/AuthContext";
import { UserRole } from "@/types/admin";
import { PermissionModule } from "@/types/permissions";
import { canAccessModule } from "@/lib/permissions";
import AccessDenied from "../admin/AccessDenied";
import { MdAdminPanelSettings, MdLock } from "react-icons/md";

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  requiredModule?: PermissionModule;
}

export default function AuthGuard({
  children,
  requiredRole,
  requiredModule,
}: AuthGuardProps) {
  const { adminUser, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !adminUser) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [loading, adminUser, router, pathname]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-secondary mb-4 animate-bounce">
          <MdAdminPanelSettings className="text-[28px]" />
        </div>
        <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-xs uppercase font-bold tracking-wider text-on-surface-variant">
          Verifying Administrator Clearance...
        </p>
      </div>
    );
  }

  // Not authenticated
  if (!adminUser) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-on-surface-variant mb-4">
          <MdLock className="text-[28px]" />
        </div>
        <p className="text-sm font-semibold text-on-surface mb-2">
          Authentication Required
        </p>
        <p className="text-xs text-on-surface-variant">
          Redirecting to administrator login portal...
        </p>
      </div>
    );
  }

  // Suspended account
  if (adminUser.status === "inactive") {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <AccessDenied
          message="Your administrator account has been deactivated. Access to the ACT Fellowship portal is suspended. Please contact the Super Administrator."
        />
      </div>
    );
  }

  // Role check: Only superadmin allowed
  if (requiredRole === "superadmin" && adminUser.role !== "superadmin") {
    return <AccessDenied requiredRole="superadmin" />;
  }

  // Module capability check
  if (requiredModule && !canAccessModule(adminUser, requiredModule)) {
    return <AccessDenied module={requiredModule} />;
  }

  return <>{children}</>;
}
