"use client";

import React from "react";
import {
  MdClose,
  MdAdminPanelSettings,
  MdDomain,
  MdEmail,
  MdPhone,
  MdCalendarToday,
  MdLockPerson,
  MdShield,
} from "react-icons/md";
import { AdminUser } from "@/types/admin";
import AdminStatusBadge from "../admin/AdminStatusBadge";
import RoleBadge from "../admin/RoleBadge";
import { countGrantedPermissions, MODULE_DEFINITIONS } from "@/lib/permissions";
import { useLanguage } from "@/lib/context/LanguageContext";

interface AdminDetailsModalProps {
  admin: AdminUser | null;
  isOpen: boolean;
  onClose: () => void;
  onEditPermissions?: (admin: AdminUser) => void;
  onToggleStatus?: (admin: AdminUser) => void;
}

export default function AdminDetailsModal({
  admin,
  isOpen,
  onClose,
  onEditPermissions,
  onToggleStatus,
}: AdminDetailsModalProps) {
  const { language } = useLanguage();
  const isAmh = language === "am";

  if (!isOpen || !admin) return null;

  const stats = countGrantedPermissions(admin.permissions);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-lg bg-surface-container-lowest border border-surface-container-high/80 rounded-3xl p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-container-high/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-surface-container-high text-secondary flex items-center justify-center text-lg font-bold shadow-xs">
              {admin.displayName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-on-surface">
                  {admin.displayName}
                </h3>
                <AdminStatusBadge status={admin.status} size="sm" />
              </div>
              <p className="text-xs text-on-surface-variant">{admin.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
          >
            <MdClose className="text-[20px]" />
          </button>
        </div>

        {/* Info Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Role Authority
            </span>
            <div>
              <RoleBadge role={admin.role} size="sm" />
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Faculty Chapter
            </span>
            <div className="flex items-center gap-1.5 font-bold text-on-surface truncate">
              <MdDomain className="text-secondary text-[16px] shrink-0" />
              <span className="truncate">{admin.departmentName || "Campus-Wide"}</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Scope Constraint
            </span>
            <span className="font-semibold text-on-surface">
              {admin.isDepartmentScoped ? "Department Scoped" : "Global Campus Access"}
            </span>
          </div>

          <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              Active Capabilities
            </span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              {stats.granted} / {stats.total} Granted
            </span>
          </div>
        </div>

        {/* Modules Breakdown */}
        <div className="mt-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
            Module Clearances
          </h4>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {MODULE_DEFINITIONS.map((mod) => {
              const modulePerms = admin.permissions?.[mod.id] || {};
              const grantedActions = Object.entries(modulePerms)
                .filter(([, v]) => v === true)
                .map(([k]) => k);

              if (grantedActions.length === 0) return null;

              return (
                <div
                  key={mod.id}
                  className="p-2.5 rounded-xl bg-surface-container-low border border-surface-container-high/50 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-on-surface">
                    {isAmh ? mod.labelAm : mod.labelEn}
                  </span>
                  <div className="flex items-center gap-1 flex-wrap justify-end">
                    {grantedActions.map((act) => (
                      <span
                        key={act}
                        className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface text-[10px] uppercase font-bold"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 pt-4 border-t border-surface-container-high/60 flex items-center justify-between gap-3">
          {onToggleStatus && admin.uid !== "superadmin-root-001" && (
            <button
              type="button"
              onClick={() => onToggleStatus(admin)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                admin.status === "active"
                  ? "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20"
                  : "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
              }`}
            >
              {admin.status === "active" ? "Deactivate Account" : "Activate Account"}
            </button>
          )}

          <div className="flex items-center gap-2 ml-auto">
            {onEditPermissions && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditPermissions(admin);
                }}
                className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <MdLockPerson className="text-[16px]" />
                <span>Configure Permissions</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
