"use client";

import React, { useState } from "react";
import {
  MdWeb,
  MdLockPerson,
  MdVerifiedUser,
  MdSearch,
  MdShield,
} from "react-icons/md";
import { CMSSectionId } from "@/types/cms";
import { useAuth } from "@/lib/context/AuthContext";
import { useCMS } from "@/lib/context/CMSContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule } from "@/lib/permissions";
import { getAllowedCMSSectionsForAdmin, canAdminManageCMSSection } from "@/lib/cms";
import AccessDenied from "@/components/admin/AccessDenied";
import CMSSectionEditor from "@/components/admin/CMSSectionEditor";

export default function AdminCMSPage() {
  const { adminUser } = useAuth();
  const { sections, updateSectionData, refresh } = useCMS();
  const { language } = useLanguage();
  const isAmh = language === "am";

  // Check top-level CMS module access
  if (!canAccessModule(adminUser, "cms")) {
    return (
      <AccessDenied
        module="cms"
        message="Access Restricted: Website CMS editing requires content publishing authorization. Standard administrator accounts cannot alter public website structure without explicit assignment."
      />
    );
  }

  // Get allowed sections for this admin
  const permittedMetas = getAllowedCMSSectionsForAdmin(adminUser);

  if (permittedMetas.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
          <MdLockPerson className="text-3xl" />
        </div>
        <h2 className="text-2xl font-bold text-on-surface">
          {isAmh ? "የተመደቡ የድረ-ገጽ ክፍሎች የሉም" : "No Website Sections Assigned"}
        </h2>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          {isAmh
            ? "የድረ-ገጽ ይዘት አስተዳዳሪ ፈቃድ አለዎት፣ ነገር ግን ሱፐር አድሚኑ እስካሁን ለእርስዎ የተወሰኑ የድረ-ገጽ ክፍሎችን አልመደበልዎትም። እባክዎ ዋና አስተዳዳሪውን ያነጋግሩ።"
            : "Your account is authorized for the CMS module, but no specific website sections have been assigned to you by the Super Administrator yet. Please request section clearance from a Root Administrator."}
        </p>
      </div>
    );
  }

  const [activeSectionId, setActiveSectionId] = useState<CMSSectionId>(
    permittedMetas[0]?.id || "home_hero"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMetas = permittedMetas.filter((meta) => {
    return (
      meta.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meta.titleAm.includes(searchQuery) ||
      meta.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const activeRecord = sections[activeSectionId];

  return (
    <div className="space-y-6 pb-16">
      {/* Title & Scoped Permissions Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Ministry Operations</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Assigned CMS Sections</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የድረ-ገጽ ይዘት ማሻሻያ" : "Website Content Management"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "በሱፐር አድሚን የተፈቀዱልዎትን የድረ-ገጽ ክፍሎች ብቻ ማረም እና ማተም ይችላሉ።"
              : "Manage public website sections assigned to your clearance level. Updates publish live to the public site in real-time."}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold shrink-0">
          <MdShield className="text-[16px] text-secondary" />
          <span>
            {isAmh
              ? `${permittedMetas.length} የተፈቀዱ ክፍሎች`
              : `Assigned: ${permittedMetas.length} of 14 Sections`}
          </span>
        </div>
      </div>

      {/* 2-Column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Permitted Sections */}
        <div className="lg:col-span-4 space-y-3">
          <div className="p-3 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs">
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAmh ? "የተፈቀዱትን ፈልግ..." : "Filter assigned sections..."}
                className="w-full h-8 pl-9 pr-3 rounded-xl bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredMetas.map((meta) => {
              const isActive = meta.id === activeSectionId;
              const rec = sections[meta.id];

              return (
                <div
                  key={meta.id}
                  onClick={() => setActiveSectionId(meta.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                    isActive
                      ? "bg-primary-container text-on-primary border-primary shadow-sm"
                      : "bg-surface-container-lowest border-surface-container-high/60 hover:bg-surface-container-low hover:border-surface-container-high text-on-surface"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-secondary text-on-secondary"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {meta.pageGroup}
                    </span>
                    <span
                      className={`text-[10px] ${
                        isActive ? "text-primary-fixed-dim" : "text-on-surface-variant"
                      }`}
                    >
                      {rec?.updatedAt
                        ? new Date(rec.updatedAt).toLocaleDateString()
                        : "Default"}
                    </span>
                  </div>
                  <h3
                    className={`text-xs font-bold leading-tight ${
                      isActive ? "text-on-primary" : "text-on-surface"
                    }`}
                  >
                    {isAmh ? meta.titleAm : meta.titleEn}
                  </h3>
                  <p
                    className={`text-[11px] leading-relaxed line-clamp-2 ${
                      isActive ? "text-white/80" : "text-on-surface-variant"
                    }`}
                  >
                    {isAmh ? meta.descriptionAm : meta.descriptionEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Editor */}
        <div className="lg:col-span-8">
          {activeRecord ? (
            <div className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm">
              <CMSSectionEditor
                key={activeSectionId}
                sectionId={activeSectionId}
                initialRecord={activeRecord}
                onSave={async (data) => {
                  await updateSectionData(activeSectionId, data as any);
                }}
                onResetDefaults={async () => {
                  await refresh();
                }}
              />
            </div>
          ) : (
            <div className="p-12 text-center text-sm text-on-surface-variant bg-surface-container-lowest rounded-3xl border border-surface-container-high/60">
              Loading section content...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
