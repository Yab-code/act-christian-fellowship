"use client";

import React, { useState, useEffect } from "react";
import {
  MdTune,
  MdLockPerson,
  MdCheck,
  MdRestartAlt,
  MdContentCopy,
  MdSave,
  MdDomain,
  MdPublic,
  MdAssignmentInd,
  MdGroups,
  MdApartment,
  MdCalendarMonth,
  MdCampaign,
  MdMenuBook,
  MdPhotoLibrary,
  MdMail,
  MdWeb,
  MdAdminPanelSettings,
  MdVerifiedUser,
  MdSettings,
} from "react-icons/md";
import type { IconType } from "react-icons";
import { AdminUser, Department } from "@/types/admin";
import {
  AdminPermissions,
  ModuleActionMap,
  PermissionAction,
  PermissionModule,
} from "@/types/permissions";
import {
  MODULE_DEFINITIONS,
  PRESET_ADMISSIONS_LEAD,
  PRESET_MEDIA_LEAD,
  PRESET_READ_ONLY,
  ADMIN_DEFAULT_PERMISSIONS,
  countGrantedPermissions,
} from "@/lib/permissions";
import { updateAdminPermissions } from "@/lib/admin";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { CMS_SECTION_METAS } from "@/lib/cmsDefaults";

const ICON_MAP: Record<string, IconType> = {
  MdAssignmentInd,
  MdGroups,
  MdApartment,
  MdCalendarMonth,
  MdCampaign,
  MdMenuBook,
  MdPhotoLibrary,
  MdMail,
  MdWeb,
  MdAdminPanelSettings,
  MdLockPerson,
  MdVerifiedUser,
  MdSettings,
};

interface PermissionMatrixProps {
  admins: AdminUser[];
  departments: Department[];
  selectedAdminId?: string;
  onAdminChange?: (admin: AdminUser) => void;
  onPermissionsSaved?: (updatedAdmin: AdminUser) => void;
}

export default function PermissionMatrix({
  admins,
  departments,
  selectedAdminId,
  onAdminChange,
  onPermissionsSaved,
}: PermissionMatrixProps) {
  const { adminUser: currentActor, refreshAdminProfile } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [activeAdminId, setActiveAdminId] = useState<string>(
    selectedAdminId || admins.find((a) => a.role === "admin")?.uid || admins[0]?.uid || ""
  );

  const activeAdmin = admins.find((a) => a.uid === activeAdminId) || admins[0];

  const [permissions, setPermissions] = useState<AdminPermissions>(
    activeAdmin?.permissions || ADMIN_DEFAULT_PERMISSIONS
  );
  const [isDeptScoped, setIsDeptScoped] = useState<boolean>(
    Boolean(activeAdmin?.isDepartmentScoped)
  );
  const [selectedDeptId, setSelectedDeptId] = useState<string>(
    activeAdmin?.departmentId || departments[0]?.id || "comp-sci"
  );
  const [allowedCmsSections, setAllowedCmsSections] = useState<string[]>(
    activeAdmin?.allowedCmsSections || []
  );
  const [saving, setSaving] = useState(false);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Sync state when active admin changes
  useEffect(() => {
    if (activeAdmin) {
      setPermissions(activeAdmin.permissions || ADMIN_DEFAULT_PERMISSIONS);
      setIsDeptScoped(Boolean(activeAdmin.isDepartmentScoped));
      setSelectedDeptId(activeAdmin.departmentId || departments[0]?.id || "comp-sci");
      setAllowedCmsSections(activeAdmin.allowedCmsSections || []);
    }
  }, [activeAdminId, activeAdmin, departments]);

  const handleAdminSelect = (uid: string) => {
    setActiveAdminId(uid);
    const target = admins.find((a) => a.uid === uid);
    if (target && onAdminChange) {
      onAdminChange(target);
    }
  };

  const toggleAction = (module: PermissionModule, action: PermissionAction) => {
    setPermissions((prev) => {
      const currentModulePerms: ModuleActionMap = { ...(prev[module] || {}) };
      const currentVal = Boolean(currentModulePerms[action]);
      return {
        ...prev,
        [module]: {
          ...currentModulePerms,
          [action]: !currentVal,
        },
      };
    });
  };

  const toggleAllInModule = (module: PermissionModule) => {
    const def = MODULE_DEFINITIONS.find((m) => m.id === module);
    if (!def) return;

    setPermissions((prev) => {
      const currentModule = prev[module] || {};
      const allEnabled = def.availableActions.every((act) => currentModule[act]);

      const updatedModule: ModuleActionMap = {};
      def.availableActions.forEach((act) => {
        updatedModule[act] = !allEnabled;
      });

      return {
        ...prev,
        [module]: updatedModule,
      };
    });
  };

  const applyPreset = (preset: AdminPermissions, name: string) => {
    setPermissions(preset);
    setSuccessNotice(`Applied '${name}' permission template.`);
    setTimeout(() => setSuccessNotice(null), 3500);
  };

  const handleSave = async () => {
    if (!activeAdmin || !currentActor) return;
    setSaving(true);
    setSuccessNotice(null);

    const targetDept = departments.find((d) => d.id === selectedDeptId);

    try {
      await updateAdminPermissions(
        activeAdmin.uid,
        permissions,
        {
          uid: currentActor.uid,
          email: currentActor.email,
          name: currentActor.displayName,
          role: currentActor.role,
        },
        {
          departmentId: selectedDeptId,
          departmentName: targetDept?.name || "Campus-Wide",
          isDepartmentScoped: isDeptScoped,
          allowedCmsSections: activeAdmin.role === "superadmin" ? ["*"] : allowedCmsSections,
        }
      );

      const updatedAdminUser: AdminUser = {
        ...activeAdmin,
        permissions,
        departmentId: selectedDeptId,
        departmentName: targetDept?.name || "Campus-Wide",
        isDepartmentScoped: isDeptScoped,
        allowedCmsSections: activeAdmin.role === "superadmin" ? ["*"] : allowedCmsSections,
      };

      if (onPermissionsSaved) {
        onPermissionsSaved(updatedAdminUser);
      }

      await refreshAdminProfile();
      setSuccessNotice(`Permissions successfully saved for ${activeAdmin.displayName}!`);
    } catch (err: unknown) {
      console.error(err);
      alert((err as Error).message || "Failed to update permissions.");
    } finally {
      setSaving(false);
      setTimeout(() => setSuccessNotice(null), 4000);
    }
  };

  const stats = countGrantedPermissions(permissions);

  return (
    <div className="space-y-6">
      {/* Top Banner / Switcher */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Active Admin Card */}
        <div className="xl:col-span-7 rounded-2xl bg-surface-container-lowest p-5 sm:p-6 shadow-sm border border-surface-container-high/60 relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-surface-container-high text-secondary flex items-center justify-center text-xl font-bold shrink-0 shadow-xs border border-surface-container-highest">
              {activeAdmin?.displayName
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .substring(0, 2)
                .toUpperCase() || "AD"}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-on-surface truncate">
                  {activeAdmin?.displayName}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold uppercase">
                  {activeAdmin?.role === "superadmin" ? "Super Admin" : "Staff Admin"}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant truncate mt-0.5">
                {activeAdmin?.email} • {activeAdmin?.title || activeAdmin?.departmentName}
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>
                  {stats.granted} granted / {stats.total} available capabilities
                </span>
              </div>
            </div>
          </div>

          {/* Quick Target Switcher Dropdown */}
          <div className="w-full sm:w-auto shrink-0 flex flex-col gap-1 min-w-[220px]">
            <label className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              {isAmh ? "አስተዳዳሪ ምረጥ" : "Select Admin Profile"}
            </label>
            <select
              value={activeAdminId}
              onChange={(e) => handleAdminSelect(e.target.value)}
              className="w-full bg-surface-container-low px-3 py-2 rounded-xl text-xs font-medium text-on-surface border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-secondary"
            >
              {admins.map((adm) => (
                <option key={adm.uid} value={adm.uid}>
                  {adm.displayName} ({adm.departmentName || adm.role})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Operational Scoping Card */}
        <div className="xl:col-span-5 rounded-2xl bg-surface-container-lowest p-5 sm:p-6 shadow-sm border border-surface-container-high/60 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                {isAmh ? "የስራ ክልል (Scope)" : "Operational Scope Mode"}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-secondary text-[11px] font-bold flex items-center gap-1">
                {isDeptScoped ? <MdDomain className="text-[14px]" /> : <MdPublic className="text-[14px]" />}
                {isDeptScoped ? "Department Scoped" : "Campus-Wide"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <select
                disabled={!isDeptScoped}
                value={selectedDeptId}
                onChange={(e) => setSelectedDeptId(e.target.value)}
                className={`text-sm font-semibold rounded-lg bg-surface-container-low px-3 py-1.5 border border-surface-container-high focus:outline-none ${
                  !isDeptScoped ? "opacity-40 cursor-not-allowed" : "text-on-surface cursor-pointer"
                }`}
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.code})
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-on-surface-variant mt-1.5">
              {isDeptScoped
                ? "Restricts administrative actions to students and records registered in this faculty."
                : "Grants administrative actions across all collegiate departments."}
            </p>
          </div>

          {/* Scoping Toggle */}
          <div className="flex items-center p-1 bg-surface-container-low rounded-xl gap-1 border border-surface-container-high/50">
            <button
              type="button"
              onClick={() => setIsDeptScoped(true)}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                isDeptScoped
                  ? "bg-surface-container-lowest text-on-surface shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <MdDomain className="text-[16px] text-secondary" />
              <span>Dept Scoped</span>
            </button>
            <button
              type="button"
              onClick={() => setIsDeptScoped(false)}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                !isDeptScoped
                  ? "bg-surface-container-lowest text-on-surface shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <MdPublic className="text-[16px]" />
              <span>Global Scope</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preset Toolbar & Action Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-sm">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mr-1">
            {isAmh ? "ፈጣን አብነቶች:" : "Presets:"}
          </span>
          <button
            type="button"
            onClick={() => applyPreset(ADMIN_DEFAULT_PERMISSIONS, "Standard Department Lead")}
            className="px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface border border-surface-container-high transition-colors"
          >
            Dept Lead
          </button>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_ADMISSIONS_LEAD, "Admissions Team Lead")}
            className="px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface border border-surface-container-high transition-colors"
          >
            Admissions Only
          </button>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_MEDIA_LEAD, "Media & Content Lead")}
            className="px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface border border-surface-container-high transition-colors"
          >
            Ministry & Media
          </button>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_READ_ONLY, "Read-Only Staff")}
            className="px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface border border-surface-container-high transition-colors"
          >
            Read-Only
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPermissions(ADMIN_DEFAULT_PERMISSIONS)}
            className="px-3 py-2 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-error text-xs font-semibold transition-colors flex items-center gap-1.5 border border-surface-container-high"
          >
            <MdRestartAlt className="text-[16px]" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-sm flex items-center gap-2 disabled:opacity-50"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <MdSave className="text-[16px]" />
            )}
            <span>{isAmh ? "ፈቃዶችን አጽድቅና አስቀምጥ" : "Save Permission Matrix"}</span>
          </button>
        </div>
      </div>

      {/* Success Notification Alert */}
      {successNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200">
          <MdCheck className="text-[18px]" />
          <span>{successNotice}</span>
        </div>
      )}

      {/* Modules Matrix Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <MdTune className="text-secondary text-[20px]" />
            <h4 className="text-sm font-bold text-on-surface uppercase tracking-wider">
              {isAmh ? "የሞጁሎች ዝርዝር ፈቃዶች" : "Fellowship Modules & Capabilities"}
            </h4>
          </div>
          <span className="text-xs text-on-surface-variant">
            {MODULE_DEFINITIONS.length} Modules Available
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {MODULE_DEFINITIONS.map((modDef, idx) => {
            const Icon = ICON_MAP[modDef.iconName] || MdTune;
            const currentModulePerms = permissions[modDef.id] || {};
            const enabledCount = modDef.availableActions.filter(
              (act) => currentModulePerms[act]
            ).length;
            const isSuperOnly = Boolean(modDef.superAdminOnly);
            const isTargetSuper = activeAdmin?.role === "superadmin";

            return (
              <div
                key={modDef.id}
                className={`rounded-2xl bg-surface-container-lowest p-4 sm:p-5 border transition-all ${
                  isSuperOnly && !isTargetSuper
                    ? "opacity-60 border-surface-container-high/40 bg-surface-container-low/40"
                    : "border-surface-container-high/70 hover:shadow-xs"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 gap-2 border-b border-surface-container-high/40">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary shrink-0 border border-surface-container-high">
                      <Icon className="text-[20px]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-secondary font-mono">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h5 className="text-sm font-bold text-on-surface">
                          {isAmh ? modDef.labelAm : modDef.labelEn}
                        </h5>
                        {isSuperOnly && (
                          <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[10px] font-bold">
                            Super Admin Exclusive
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant">
                        {isAmh ? modDef.descriptionAm : modDef.descriptionEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <span className="text-xs font-semibold text-on-surface-variant">
                      {enabledCount} of {modDef.availableActions.length} Enabled
                    </span>
                    {!isSuperOnly || isTargetSuper ? (
                      <button
                        type="button"
                        onClick={() => toggleAllInModule(modDef.id)}
                        className="text-xs font-bold text-secondary hover:underline"
                      >
                        Toggle All
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Available Action Toggle Pills */}
                <div className="pt-3 flex flex-wrap gap-2">
                  {modDef.availableActions.map((action) => {
                    const isGranted = Boolean(currentModulePerms[action]);
                    const isDisabled = isSuperOnly && !isTargetSuper;

                    return (
                      <button
                        key={action}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => toggleAction(modDef.id, action)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 border ${
                          isDisabled
                            ? "bg-surface-container-low text-on-surface-variant/40 border-transparent cursor-not-allowed"
                            : isGranted
                            ? "bg-primary-container text-on-primary border-primary shadow-2xs font-semibold"
                            : "bg-surface-container-low text-on-surface-variant border-surface-container-high hover:border-surface-container-highest hover:text-on-surface"
                        }`}
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[10px] ${
                            isGranted
                              ? "bg-secondary text-on-secondary"
                              : "border border-on-surface-variant/50"
                          }`}
                        >
                          {isGranted && <MdCheck />}
                        </span>
                        <span className="capitalize">{action}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Website CMS Section Access Clearance Matrix */}
      <div className="rounded-2xl bg-surface-container-lowest p-5 sm:p-6 shadow-sm border border-surface-container-high/60 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-surface-container-high/50 gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-container text-primary flex items-center justify-center shadow-xs">
              <MdWeb className="text-[20px]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-on-surface">
                {isAmh ? "የድረ-ገጽ ይዘት አስተዳደር (CMS) ፈቃድ" : "Website CMS Section Clearance"}
              </h3>
              <p className="text-xs text-on-surface-variant">
                {isAmh
                  ? "ይህ አስተዳዳሪ የትኞቹን የህዝብ ድረ-ገጽ ክፍሎች እንዲያስተዳድር ፈቃድ እንደሚሰጠው ይምረጡ።"
                  : "Super Admin can specify exactly which public website sections this administrator is permitted to manage."}
              </p>
            </div>
          </div>

          {activeAdmin?.role === "admin" && (
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setAllowedCmsSections(CMS_SECTION_METAS.map((m) => m.id))}
                className="px-2.5 py-1 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[11px] font-semibold transition-colors"
              >
                {isAmh ? "ሁሉንም ፍቀድ" : "Grant All"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setAllowedCmsSections([
                    "home_gatherings",
                    "home_verse",
                    "events_content",
                    "bible_prayer_content",
                  ])
                }
                className="px-2.5 py-1 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[11px] font-semibold transition-colors"
              >
                {isAmh ? "የአገልግሎት ክፍሎች ብቻ" : "Ministry Preset"}
              </button>
              <button
                type="button"
                onClick={() => setAllowedCmsSections([])}
                className="px-2.5 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant text-[11px] font-semibold transition-colors"
              >
                {isAmh ? "ሁሉንም አፅዳ" : "Clear All"}
              </button>
            </div>
          )}
        </div>

        {activeAdmin?.role === "superadmin" ? (
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-xs font-semibold text-primary flex items-center gap-2">
            <MdCheck className="text-[18px]" />
            <span>
              {isAmh
                ? "ዋና የበላይ አስተዳዳሪ (Super Admin) ሁሉንም 14 የድረ-ገጽ ክፍሎች ያለገደብ የማስተዳደር ሙሉ ስልጣን አለው።"
                : "Root Super Administrator inherently possesses unrestricted authority over every website content section."}
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {CMS_SECTION_METAS.map((meta) => {
              const isAllowed =
                allowedCmsSections.includes("*") || allowedCmsSections.includes(meta.id);

              const toggleSection = () => {
                setAllowedCmsSections((prev) => {
                  if (prev.includes(meta.id)) {
                    return prev.filter((id) => id !== meta.id && id !== "*");
                  } else {
                    return [...prev.filter((id) => id !== "*"), meta.id];
                  }
                });
              };

              return (
                <div
                  key={meta.id}
                  onClick={toggleSection}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isAllowed
                      ? "bg-primary-container/10 border-primary text-on-surface shadow-2xs"
                      : "bg-surface-container-low border-surface-container-high text-on-surface-variant opacity-75 hover:opacity-100 hover:border-surface-container-highest"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant inline-block mb-1">
                        {meta.pageGroup}
                      </span>
                      <h4 className="text-xs font-bold text-on-surface">
                        {isAmh ? meta.titleAm : meta.titleEn}
                      </h4>
                    </div>
                    <div
                      className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                        isAllowed
                          ? "bg-primary text-on-primary"
                          : "border border-outline-variant"
                      }`}
                    >
                      {isAllowed && <MdCheck className="text-[12px]" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed line-clamp-2">
                    {isAmh ? meta.descriptionAm : meta.descriptionEn}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
