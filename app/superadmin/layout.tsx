"use client";

import React, { useState } from "react";
import AuthGuard from "@/components/auth/AuthGuard";
import SuperAdminSidebar from "@/components/superadmin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/superadmin/SuperAdminHeader";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthGuard requiredRole="superadmin">
      <div className="min-h-screen bg-surface">
        <SuperAdminSidebar
          mobileOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="lg:pl-72 flex flex-col min-h-screen">
          <SuperAdminHeader onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
