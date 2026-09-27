"use client";

import React from "react";
import Link from "next/link";
import { MdLock, MdArrowBack, MdAdminPanelSettings, MdSecurity } from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { PermissionModule } from "@/types/permissions";

interface AccessDeniedProps {
  module?: PermissionModule;
  action?: string;
  requiredRole?: "superadmin" | "admin";
  message?: string;
}

export default function AccessDenied({
  module,
  action,
  requiredRole,
  message,
}: AccessDeniedProps) {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const moduleName = module ? module.replace(/_/g, " ").toUpperCase() : "";

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-surface-container-lowest border border-error/20 rounded-2xl p-6 sm:p-8 shadow-lg text-center relative overflow-hidden">
        {/* Subtle top indicator */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-error via-secondary to-error"></div>

        {/* Shield / Lock Icon */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-error-container/40 border border-error/20 flex items-center justify-center text-error shadow-inner">
          <MdLock className="text-[32px]" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-error-container text-on-error-container text-xs font-bold uppercase tracking-wider mb-2">
          {isAmh ? "መዳረሻ ተከልክሏል" : "403 Forbidden • Access Denied"}
        </span>

        <h2 className="text-xl sm:text-2xl font-bold text-on-surface mb-2 tracking-tight">
          {isAmh ? "ፈቃድ የለዎትም" : "Permission Restricted"}
        </h2>

        <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
          {message ||
            (requiredRole === "superadmin"
              ? isAmh
                ? "ይህ ገጽ ለዋና የበላይ አስተዳዳሪ (Super Admin) ብቻ የተፈቀደ ነው። የእርስዎ መለያ የዚህ ፈቃድ የለውም።"
                : "This module requires Super Administrator root privileges. Your current account does not have sufficient clearance."
              : isAmh
              ? `ወደ '${moduleName}' ሞጁል ለመግባት የሚያስችል ፈቃድ አልተሰጠዎትም። እባክዎ የበላይ አስተዳዳሪውን ያነጋግሩ።`
              : `Your administrator account does not possess '${action || "access"}' permissions for the ${moduleName || "requested"} module or department.`)}
        </p>

        {/* User Context Details */}
        {adminUser && (
          <div className="mb-6 p-3 rounded-xl bg-surface-container-low text-left text-xs space-y-1.5 border border-surface-container-high/60">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span className="font-semibold">{isAmh ? "ተጠቃሚ:" : "Active Account:"}</span>
              <span className="text-on-surface font-medium">{adminUser.displayName}</span>
            </div>
            <div className="flex items-center justify-between text-on-surface-variant">
              <span className="font-semibold">{isAmh ? "ሚና:" : "Assigned Role:"}</span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface uppercase text-[10px] font-bold">
                {adminUser.role}
              </span>
            </div>
            {adminUser.departmentName && (
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-semibold">{isAmh ? "ክፍል:" : "Scope:"}</span>
                <span className="text-secondary font-medium">{adminUser.departmentName}</span>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/admin"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-all shadow-sm"
          >
            <MdArrowBack className="text-[18px]" />
            <span>{isAmh ? "ወደ አስተዳዳሪ ዳሽቦርድ ተመለስ" : "Return to Admin Dashboard"}</span>
          </Link>

          {adminUser?.role === "superadmin" && (
            <Link
              href="/superadmin"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-semibold transition-all"
            >
              <MdSecurity className="text-[18px] text-secondary" />
              <span>{isAmh ? "ወደ ሱፐር አድሚን ዳሽቦርድ" : "Go to Super Admin"}</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
