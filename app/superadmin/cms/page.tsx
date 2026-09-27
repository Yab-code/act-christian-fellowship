"use client";

import React, { useState } from "react";
import {
  MdWeb,
  MdAutoAwesome,
  MdHistory,
  MdSearch,
  MdFilterList,
  MdCheckCircle,
  MdSecurity,
  MdLockPerson,
} from "react-icons/md";
import { CMSSectionId, CMSPageGroup } from "@/types/cms";
import { CMS_SECTION_METAS } from "@/lib/cmsDefaults";
import { useCMS } from "@/lib/context/CMSContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import CMSSectionEditor from "@/components/admin/CMSSectionEditor";

const PAGE_FILTERS: { key: CMSPageGroup | "all"; labelEn: string; labelAm: string }[] = [
  { key: "all", labelEn: "All Sections (14)", labelAm: "ሁሉም ክፍሎች (14)" },
  { key: "home", labelEn: "Home", labelAm: "መነሻ" },
  { key: "about", labelEn: "About Us", labelAm: "ስለ እኛ" },
  { key: "events", labelEn: "Events", labelAm: "መርሐግብራት" },
  { key: "bible_prayer", labelEn: "Bible & Prayer", labelAm: "መጽሐፍ ቅዱስ እና ጸሎት" },
  { key: "join_apply", labelEn: "Join / Apply", labelAm: "ምዝገባ" },
  { key: "contact", labelEn: "Contact", labelAm: "አድራሻ" },
  { key: "global", labelEn: "Global & Footer", labelAm: "አጠቃላይ እና ግርጌ" },
];

export default function SuperAdminCMSPage() {
  const { sections, loading, updateSectionData, refresh } = useCMS();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [activeSectionId, setActiveSectionId] = useState<CMSSectionId>("home_hero");
  const [selectedPageFilter, setSelectedPageFilter] = useState<CMSPageGroup | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMetas = CMS_SECTION_METAS.filter((meta) => {
    const matchesPage = selectedPageFilter === "all" || meta.pageGroup === selectedPageFilter;
    const matchesSearch =
      meta.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meta.titleAm.includes(searchQuery) ||
      meta.descriptionEn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPage && matchesSearch;
  });

  const activeRecord = sections[activeSectionId];

  return (
    <div className="space-y-6 pb-16">
      {/* Title & Root Authority Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Governance &amp; Master Control</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Dynamic Website CMS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የህዝብ ድረ-ገጽ ሙሉ ይዘት አስተዳደር (CMS)" : "Master Public Website CMS"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl mt-1">
            {isAmh
              ? "የሱፐር አድሚን ዋና መቆጣጠሪያ - በእውነተኛ ሰዓት ሁሉንም የድረ-ገጽ ጽሑፎች፣ መሪ ቃላት፣ ምስሎች እና አድራሻዎች በእንግሊዝኛ እና በአማርኛ ማሻሻያ"
              : "Root authority control over every public website section. Nothing on the site is hard-coded — edit and publish updates live across both English and Amharic."}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold shrink-0">
          <MdSecurity className="text-[18px]" />
          <span>{isAmh ? "ሙሉ ስልጣን (Super Admin)" : "Full CMS Clearance"}</span>
        </div>
      </div>

      {/* Main 2-column layout: Section Explorer & Section Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Section Selector */}
        <div className="lg:col-span-4 space-y-3">
          {/* Search & Filter */}
          <div className="p-3 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs space-y-2">
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAmh ? "ክፍሎችን ፈልግ..." : "Filter sections..."}
                className="w-full h-8 pl-9 pr-3 rounded-xl bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>

            {/* Page tags pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]">
              {PAGE_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setSelectedPageFilter(f.key)}
                  className={`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all ${
                    selectedPageFilter === f.key
                      ? "bg-primary text-on-primary font-bold shadow-2xs"
                      : "bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {isAmh ? f.labelAm : f.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Section Items List */}
          <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1">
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

            {filteredMetas.length === 0 && (
              <div className="p-6 text-center text-xs text-on-surface-variant bg-surface-container-lowest rounded-2xl border border-dashed border-surface-container-high">
                No matching CMS sections found.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Active Section Editor */}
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
