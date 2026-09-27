"use client";

import React, { useState } from "react";
import {
  MdAdminPanelSettings,
  MdShield,
  MdGridView,
  MdVerified,
  MdSearch,
  MdPersonAdd,
} from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { canAccessModule } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import { useLanguage } from "@/lib/context/LanguageContext";

export default function AdminAdministratorsPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  // Check RBAC Clearance
  if (!canAccessModule(adminUser, "admins")) {
    return (
      <AccessDenied
        module="admins"
        message="Access Restricted: Administrator Account Provisioning and Clearance Management requires specialized authority. Your role does not permit modifying administrator records."
      />
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Governance & Access</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Administrators</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የአስተዳዳሪዎች ማውጫ" : "Administrator Roster"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            Faculty leads and operational coordinators in the ACT Fellowship.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-surface-container-high text-secondary flex items-center justify-center mx-auto">
          <MdAdminPanelSettings className="text-[24px]" />
        </div>
        <h3 className="font-bold text-on-surface text-base">
          Administrator Delegation Roster
        </h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          To manage, create, or reassign department administrators, please use the Super Admin Console.
        </p>
      </div>
    </div>
  );
}
