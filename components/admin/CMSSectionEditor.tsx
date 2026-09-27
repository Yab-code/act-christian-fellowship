"use client";

import React, { useState, useEffect } from "react";
import {
  MdSave,
  MdCheckCircle,
  MdRefresh,
  MdVisibility,
  MdEdit,
  MdLock,
  MdAdd,
  MdDelete,
  MdLanguage,
  MdHistory,
} from "react-icons/md";
import {
  CMSSectionId,
  CMSSectionRecord,
  CMSSectionDataMap,
  GatheringItem,
  NavLinkItem,
  PillarItem,
  LeaderItem,
  CampusChapterItem,
} from "@/types/cms";
import { DEFAULT_CMS_RECORDS, CMS_SECTION_METAS } from "@/lib/cmsDefaults";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAdminManageCMSSection } from "@/lib/cms";
import ImageUploader from "@/components/ImageUploader";

interface CMSSectionEditorProps {
  sectionId: CMSSectionId;
  initialRecord: CMSSectionRecord;
  onSave: (data: unknown) => Promise<void>;
  onResetDefaults?: () => void;
}

export default function CMSSectionEditor({
  sectionId,
  initialRecord,
  onSave,
  onResetDefaults,
}: CMSSectionEditorProps) {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const isPermitted = canAdminManageCMSSection(adminUser, sectionId);
  const meta = CMS_SECTION_METAS.find((m) => m.id === sectionId);

  const [formData, setFormData] = useState<any>(initialRecord.data);
  const [activeLangTab, setActiveLangTab] = useState<"both" | "en" | "am">("both");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    setFormData(initialRecord.data);
  }, [initialRecord]);

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPermitted) return;
    setSaving(true);
    try {
      await onSave(formData);
      setNotice(
        isAmh
          ? "ይዘቱ በተሳካ ሁኔታ ታትሟል እንዲሁም በህዝብ ድረ-ገጽ ላይ በቀጥታ ተዘምኗል!"
          : "CMS content published live to the public website successfully!"
      );
      setTimeout(() => setNotice(null), 4000);
    } catch (err: unknown) {
      console.error(err);
      alert((err as Error).message || "Failed to save CMS section.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    const defaultData = DEFAULT_CMS_RECORDS[sectionId]?.data;
    if (!defaultData) return;
    if (
      confirm(
        isAmh
          ? "እርግጠኛ ነዎት ይህን ክፍል ወደ መጀመሪያው ይዘት መመለስ ይፈልጋሉ?"
          : "Are you sure you want to reset this section back to standard defaults?"
      )
    ) {
      setFormData(defaultData);
      if (onResetDefaults) onResetDefaults();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-surface-container-high/60 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
              {meta?.pageGroup} page
            </span>
            <span className="text-xs text-on-surface-variant flex items-center gap-1">
              <MdHistory className="text-[14px]" />
              {isAmh ? "የመጨረሻ ማሻሻያ:" : "Last updated:"}{" "}
              {new Date(initialRecord.updatedAt).toLocaleDateString()} by{" "}
              {initialRecord.updatedBy?.name || "Admin"}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-on-surface">
            {isAmh ? meta?.titleAm : meta?.titleEn}
          </h2>
          <p className="text-xs text-on-surface-variant mt-0.5">
            {isAmh ? meta?.descriptionAm : meta?.descriptionEn}
          </p>
        </div>

        {/* Action Buttons & Tabs */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Language filter pill */}
          <div className="flex items-center bg-surface-container-low p-1 rounded-xl border border-surface-container-high text-xs">
            <button
              type="button"
              onClick={() => setActiveLangTab("both")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                activeLangTab === "both"
                  ? "bg-surface-container-lowest text-on-surface shadow-2xs font-bold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              EN &amp; AM
            </button>
            <button
              type="button"
              onClick={() => setActiveLangTab("en")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                activeLangTab === "en"
                  ? "bg-surface-container-lowest text-on-surface shadow-2xs font-bold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setActiveLangTab("am")}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                activeLangTab === "am"
                  ? "bg-surface-container-lowest text-on-surface shadow-2xs font-bold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              አማርኛ
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              showPreview
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface-container-lowest hover:bg-surface-container text-on-surface border-surface-container-high"
            }`}
          >
            {showPreview ? <MdEdit className="text-[16px]" /> : <MdVisibility className="text-[16px]" />}
            <span>{showPreview ? "Editor Mode" : "Live Preview"}</span>
          </button>
        </div>
      </div>

      {!isPermitted && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 text-xs font-semibold flex items-center gap-2">
          <MdLock className="text-[20px] shrink-0" />
          <span>
            {isAmh
              ? "ይህንን ክፍል ለማሻሻል ፈቃድ የለዎትም። ለማረም የሱፐር አድሚን ፈቃድ ያስፈልጋል።"
              : "Read-Only View: You have not been granted permission to publish changes to this CMS section. Contact a Super Administrator to request editing access."}
          </span>
        </div>
      )}

      {notice && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {showPreview ? (
        <div className="p-6 rounded-3xl bg-surface-container-low border border-surface-container-high/60 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-surface-container-high/40">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">
              Live Preview (Published Schema)
            </span>
            <span className="text-[11px] text-on-surface-variant font-mono">
              section: {sectionId}
            </span>
          </div>
          <pre className="p-4 rounded-2xl bg-surface-container-lowest text-xs text-on-surface overflow-x-auto font-mono max-h-96">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dynamic Form Controls depending on sectionId */}
          <div className="p-6 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-5">
            {renderSectionFields(sectionId, formData, updateField, activeLangTab, isPermitted, isAmh)}
          </div>

          {/* Form Actions */}
          {isPermitted && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-on-surface-variant hover:text-error flex items-center gap-1.5 transition-colors font-medium"
              >
                <MdRefresh className="text-[16px]" />
                <span>{isAmh ? "ወደ ነባሪ መልስ" : "Restore Standard Defaults"}</span>
              </button>

              <button
                type="submit"
                disabled={saving}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
              >
                {saving ? (
                  <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <MdSave className="text-[18px]" />
                )}
                <span>
                  {saving
                    ? isAmh
                      ? "በማተም ላይ..."
                      : "Publishing Live..."
                    : isAmh
                    ? "ይዘቱን አትም እና አሳይ"
                    : "Save & Publish to Public Site"}
                </span>
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  );
}

// Sub-renderers for specific sections
function renderSectionFields(
  sectionId: CMSSectionId,
  data: any,
  onChange: (field: string, value: any) => void,
  langTab: "both" | "en" | "am",
  editable: boolean,
  isAmh: boolean
) {
  const showEn = langTab === "both" || langTab === "en";
  const showAm = langTab === "both" || langTab === "am";

  // Reusable text input
  const TextInput = ({ label, field, placeholder }: { label: string; field: string; placeholder?: string }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-on-surface">{label}</label>
      <input
        type="text"
        disabled={!editable}
        value={data[field] || ""}
        onChange={(e) => onChange(field, e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary disabled:opacity-60"
      />
    </div>
  );

  // Reusable textarea
  const TextArea = ({ label, field, rows = 3 }: { label: string; field: string; rows?: number }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-on-surface">{label}</label>
      <textarea
        rows={rows}
        disabled={!editable}
        value={data[field] || ""}
        onChange={(e) => onChange(field, e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary disabled:opacity-60"
      />
    </div>
  );

  // Reusable image uploader
  const ImageInput = ({
    label,
    field,
    folder = "cms",
  }: {
    label: string;
    field: string;
    folder?: string;
  }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold text-on-surface">{label}</label>
      <ImageUploader
        value={data[field] || ""}
        onChange={(url) => onChange(field, url)}
        folder={folder}
      />
    </div>
  );

  switch (sectionId) {
    case "site_navbar":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Brand Name (English)" field="brandNameEn" />}
            {showAm && <TextInput label="Brand Name (Amharic) - የህብረቱ ስም" field="brandNameAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Brand Tagline (English)" field="brandTaglineEn" />}
            {showAm && <TextInput label="Brand Tagline (Amharic) - መሪ ቃል" field="brandTaglineAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Primary Join CTA Text (English)" field="ctaTextEn" />}
            {showAm && <TextInput label="Primary Join CTA Text (Amharic)" field="ctaTextAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput label="Primary CTA Destination Link" field="ctaLink" placeholder="/join-apply" />
          </div>

          <div className="pt-3 border-t border-surface-container-high/40 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">
                Header Navigation Links ({data.links?.length || 0})
              </h4>
              {editable && (
                <button
                  type="button"
                  onClick={() => {
                    const newLink: NavLinkItem = {
                      id: `nav_${Date.now()}`,
                      labelEn: "New Link",
                      labelAm: "አዲስ ገጽ",
                      href: "/new-page",
                    };
                    onChange("links", [...(data.links || []), newLink]);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-primary text-on-primary text-xs font-semibold flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <MdAdd className="text-[16px]" /> Add Nav Link
                </button>
              )}
            </div>

            <div className="space-y-3">
              {data.links?.map((linkItem: NavLinkItem, idx: number) => (
                <div
                  key={linkItem.id || idx}
                  className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-3"
                >
                  <div className="flex items-center justify-between pb-1.5 border-b border-surface-container-high/40">
                    <span className="text-xs font-bold text-on-surface">Menu Item #{idx + 1}</span>
                    {editable && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = data.links.filter((_: any, i: number) => i !== idx);
                          onChange("links", updated);
                        }}
                        className="text-error hover:text-error/80 text-xs p-1 flex items-center gap-1 cursor-pointer"
                      >
                        <MdDelete className="text-[16px]" /> Remove Link
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    {showEn && (
                      <div>
                        <label className="font-semibold block mb-1">Label (English)</label>
                        <input
                          type="text"
                          value={linkItem.labelEn || ""}
                          disabled={!editable}
                          onChange={(e) => {
                            const copy = [...data.links];
                            copy[idx].labelEn = e.target.value;
                            onChange("links", copy);
                          }}
                          className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                        />
                      </div>
                    )}
                    {showAm && (
                      <div>
                        <label className="font-semibold block mb-1">Label (Amharic)</label>
                        <input
                          type="text"
                          value={linkItem.labelAm || ""}
                          disabled={!editable}
                          onChange={(e) => {
                            const copy = [...data.links];
                            copy[idx].labelAm = e.target.value;
                            onChange("links", copy);
                          }}
                          className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                        />
                      </div>
                    )}
                    <div>
                      <label className="font-semibold block mb-1">URL Path / Destination</label>
                      <input
                        type="text"
                        value={linkItem.href || ""}
                        disabled={!editable}
                        placeholder="/"
                        onChange={(e) => {
                          const copy = [...data.links];
                          copy[idx].href = e.target.value;
                          onChange("links", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "home_hero":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Top Pill Badge (English)" field="badgeEn" />}
            {showAm && <TextInput label="Top Pill Badge (Amharic) - አርዕስተ-ንዑስ" field="badgeAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Hero Headline (English)" field="headlineEn" />}
            {showAm && <TextInput label="Hero Headline (Amharic) - ዋና ርዕስ" field="headlineAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Hero Subtitle (English)" field="subtitleEn" rows={3} />}
            {showAm && <TextArea label="Hero Subtitle (Amharic) - ንዑስ መግለጫ" field="subtitleAm" rows={3} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Primary CTA Label (English)" field="primaryCtaTextEn" />}
            {showAm && <TextInput label="Primary CTA Label (Amharic)" field="primaryCtaTextAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput label="Primary CTA Destination Link" field="primaryCtaLink" />
            <ImageInput label="Hero Graphic Photo (Upload from device)" field="heroImage" folder="cms/hero" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-surface-container-high/40">
            <div>
              <TextInput label="Metric 1 Number" field="stat1Num" />
              {showEn && <TextInput label="Metric 1 (English)" field="stat1LabelEn" />}
              {showAm && <TextInput label="Metric 1 (Amharic)" field="stat1LabelAm" />}
            </div>
            <div>
              <TextInput label="Metric 2 Number" field="stat2Num" />
              {showEn && <TextInput label="Metric 2 (English)" field="stat2LabelEn" />}
              {showAm && <TextInput label="Metric 2 (Amharic)" field="stat2LabelAm" />}
            </div>
            <div>
              <TextInput label="Metric 3 Number" field="stat3Num" />
              {showEn && <TextInput label="Metric 3 (English)" field="stat3LabelEn" />}
              {showAm && <TextInput label="Metric 3 (Amharic)" field="stat3LabelAm" />}
            </div>
          </div>
        </div>
      );

    case "home_about":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Category Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Category Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Section Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Section Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Paragraph 1 (English)" field="paragraph1En" rows={4} />}
            {showAm && <TextArea label="Paragraph 1 (Amharic)" field="paragraph1Am" rows={4} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Paragraph 2 (English)" field="paragraph2En" rows={3} />}
            {showAm && <TextArea label="Paragraph 2 (Amharic)" field="paragraph2Am" rows={3} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Testimonial Quote (English)" field="quoteEn" />}
            {showAm && <TextInput label="Testimonial Quote (Amharic)" field="quoteAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Quote Author & Major (English)" field="quoteAuthorEn" />}
            {showAm && <TextInput label="Quote Author & Major (Amharic)" field="quoteAuthorAm" />}
          </div>
          <ImageInput label="Community Fellowship Photo (Upload from device)" field="image" folder="cms/about" />
        </div>
      );

    case "home_gatherings":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Subtitle (English)" field="subtitleEn" />}
            {showAm && <TextInput label="Subtitle (Amharic)" field="subtitleAm" />}
          </div>

          <div className="pt-3 border-t border-surface-container-high/40 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">
                Gatherings Schedule List ({data.gatherings?.length || 0})
              </h4>
              {editable && (
                <button
                  type="button"
                  onClick={() => {
                    const newItem: GatheringItem = {
                      id: `g_${Date.now()}`,
                      titleEn: "New Weekly Gathering",
                      titleAm: "አዲስ ሳምንታዊ ስብሰባ",
                      dayTimeEn: "Tuesdays • 7:00 PM",
                      dayTimeAm: "ማክሰኞ • 1:00 ምሽት",
                      locationEn: "Campus Chapel",
                      locationAm: "የካምፓስ ጸሎት ቤት",
                      descEn: "Join us for worship and study.",
                      descAm: "ለአምልኮ እና ለጥናት አብረውን ይሁኑ።",
                      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
                    };
                    onChange("gatherings", [...(data.gatherings || []), newItem]);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-primary text-on-primary text-xs font-semibold flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <MdAdd className="text-[16px]" /> Add Gathering
                </button>
              )}
            </div>

            <div className="space-y-4">
              {data.gatherings?.map((item: GatheringItem, idx: number) => (
                <div
                  key={item.id || idx}
                  className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-surface-container-high/40">
                    <span className="text-xs font-bold text-on-surface">Gathering #{idx + 1}</span>
                    {editable && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = data.gatherings.filter((_: any, i: number) => i !== idx);
                          onChange("gatherings", updated);
                        }}
                        className="text-error hover:text-error/80 text-xs p-1 flex items-center gap-1 cursor-pointer"
                      >
                        <MdDelete className="text-[16px]" /> Remove Gathering
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {showEn && (
                      <div>
                        <label className="font-semibold block mb-1">Title (EN)</label>
                        <input
                          type="text"
                          value={item.titleEn || ""}
                          disabled={!editable}
                          onChange={(e) => {
                            const copy = [...data.gatherings];
                            copy[idx].titleEn = e.target.value;
                            onChange("gatherings", copy);
                          }}
                          className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                        />
                      </div>
                    )}
                    {showAm && (
                      <div>
                        <label className="font-semibold block mb-1">Title (AM)</label>
                        <input
                          type="text"
                          value={item.titleAm || ""}
                          disabled={!editable}
                          onChange={(e) => {
                            const copy = [...data.gatherings];
                            copy[idx].titleAm = e.target.value;
                            onChange("gatherings", copy);
                          }}
                          className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                        />
                      </div>
                    )}
                    <div>
                      <label className="font-semibold block mb-1">Day &amp; Time (EN)</label>
                      <input
                        type="text"
                        value={item.dayTimeEn || ""}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.gatherings];
                          copy[idx].dayTimeEn = e.target.value;
                          onChange("gatherings", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Day &amp; Time (AM)</label>
                      <input
                        type="text"
                        value={item.dayTimeAm || ""}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.gatherings];
                          copy[idx].dayTimeAm = e.target.value;
                          onChange("gatherings", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Location (EN)</label>
                      <input
                        type="text"
                        value={item.locationEn || ""}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.gatherings];
                          copy[idx].locationEn = e.target.value;
                          onChange("gatherings", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Location (AM)</label>
                      <input
                        type="text"
                        value={item.locationAm || ""}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.gatherings];
                          copy[idx].locationAm = e.target.value;
                          onChange("gatherings", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="font-semibold block mb-1">Description (EN)</label>
                      <input
                        type="text"
                        value={item.descEn || ""}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.gatherings];
                          copy[idx].descEn = e.target.value;
                          onChange("gatherings", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="font-semibold block mb-1">Description (AM)</label>
                      <input
                        type="text"
                        value={item.descAm || ""}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.gatherings];
                          copy[idx].descAm = e.target.value;
                          onChange("gatherings", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2 pt-2 border-t border-surface-container-high/40">
                      <label className="font-semibold block mb-1.5">Gathering Image / Banner (Upload from device)</label>
                      <ImageUploader
                        value={item.image || ""}
                        disabled={!editable}
                        folder="cms/gatherings"
                        onChange={(url) => {
                          const copy = [...data.gatherings];
                          copy[idx].image = url;
                          onChange("gatherings", copy);
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "home_verse":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Scripture Reference (English)" field="referenceEn" />}
            {showAm && <TextInput label="Scripture Reference (Amharic)" field="referenceAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Scripture Passage (English)" field="verseEn" rows={3} />}
            {showAm && <TextArea label="Scripture Passage (Amharic)" field="verseAm" rows={3} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Spiritual Theme (English)" field="themeEn" />}
            {showAm && <TextInput label="Spiritual Theme (Amharic)" field="themeAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Reflection Title (English)" field="reflectionTitleEn" />}
            {showAm && <TextInput label="Reflection Title (Amharic)" field="reflectionTitleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Devotional Reflection (English)" field="reflectionEn" rows={4} />}
            {showAm && <TextArea label="Devotional Reflection (Amharic)" field="reflectionAm" rows={4} />}
          </div>
        </div>
      );

    case "home_cta":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Banner Headline (English)" field="headlineEn" />}
            {showAm && <TextInput label="Banner Headline (Amharic)" field="headlineAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Banner Description (English)" field="descriptionEn" rows={3} />}
            {showAm && <TextArea label="Banner Description (Amharic)" field="descriptionAm" rows={3} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Apply Button Text (English)" field="applyButtonTextEn" />}
            {showAm && <TextInput label="Apply Button Text (Amharic)" field="applyButtonTextAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Telegram Button Text (English)" field="telegramButtonTextEn" />}
            {showAm && <TextInput label="Telegram Button Text (Amharic)" field="telegramButtonTextAm" />}
          </div>
          <TextInput label="Telegram Direct Invite Link" field="telegramUrl" />
        </div>
      );

    case "about_hero":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Headline (English)" field="headlineEn" />}
            {showAm && <TextInput label="Headline (Amharic)" field="headlineAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Subtitle (English)" field="subtitleEn" rows={3} />}
            {showAm && <TextArea label="Subtitle (Amharic)" field="subtitleAm" rows={3} />}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-surface-container-high/40">
            <div>
              <TextInput label="Stat 1 Value" field="stat1Num" />
              {showEn && <TextInput label="Stat 1 Label (EN)" field="stat1LabelEn" />}
              {showAm && <TextInput label="Stat 1 Label (AM)" field="stat1LabelAm" />}
            </div>
            <div>
              <TextInput label="Stat 2 Value" field="stat2Num" />
              {showEn && <TextInput label="Stat 2 Label (EN)" field="stat2LabelEn" />}
              {showAm && <TextInput label="Stat 2 Label (AM)" field="stat2LabelAm" />}
            </div>
            <div>
              <TextInput label="Stat 3 Value" field="stat3Num" />
              {showEn && <TextInput label="Stat 3 Label (EN)" field="stat3LabelEn" />}
              {showAm && <TextInput label="Stat 3 Label (AM)" field="stat3LabelAm" />}
            </div>
            <div>
              <TextInput label="Stat 4 Value" field="stat4Num" />
              {showEn && <TextInput label="Stat 4 Label (EN)" field="stat4LabelEn" />}
              {showAm && <TextInput label="Stat 4 Label (AM)" field="stat4LabelAm" />}
            </div>
          </div>
        </div>
      );

    case "about_story":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Story Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Story Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Story Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Story Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Story Paragraph 1 (English)" field="paragraph1En" rows={4} />}
            {showAm && <TextArea label="Story Paragraph 1 (Amharic)" field="paragraph1Am" rows={4} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Story Paragraph 2 (English)" field="paragraph2En" rows={4} />}
            {showAm && <TextArea label="Story Paragraph 2 (Amharic)" field="paragraph2Am" rows={4} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Callout Box Title (English)" field="calloutTitleEn" />}
            {showAm && <TextInput label="Callout Box Title (Amharic)" field="calloutTitleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Callout Box Text (English)" field="calloutTextEn" rows={3} />}
            {showAm && <TextArea label="Callout Box Text (Amharic)" field="calloutTextAm" rows={3} />}
          </div>
        </div>
      );

    case "about_pillars":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Pillars Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Pillars Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Pillars Section Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Pillars Section Title (Amharic)" field="titleAm" />}
          </div>

          <div className="pt-3 border-t border-surface-container-high/40 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Core Ministry Pillars ({data.pillars?.length || 0})
            </h4>
            <div className="space-y-3">
              {data.pillars?.map((pillar: PillarItem, idx: number) => (
                <div key={pillar.id || idx} className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {showEn && (
                      <div>
                        <label className="font-semibold block mb-1">Pillar #{pillar.num} Title (EN)</label>
                        <input
                          type="text"
                          value={pillar.titleEn}
                          disabled={!editable}
                          onChange={(e) => {
                            const copy = [...data.pillars];
                            copy[idx].titleEn = e.target.value;
                            onChange("pillars", copy);
                          }}
                          className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                        />
                      </div>
                    )}
                    {showAm && (
                      <div>
                        <label className="font-semibold block mb-1">Pillar #{pillar.num} Title (AM)</label>
                        <input
                          type="text"
                          value={pillar.titleAm}
                          disabled={!editable}
                          onChange={(e) => {
                            const copy = [...data.pillars];
                            copy[idx].titleAm = e.target.value;
                            onChange("pillars", copy);
                          }}
                          className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                        />
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <label className="font-semibold block mb-1">Description (EN)</label>
                      <textarea
                        rows={2}
                        value={pillar.descEn}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.pillars];
                          copy[idx].descEn = e.target.value;
                          onChange("pillars", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "about_leadership":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Subtitle (English)" field="subtitleEn" />}
            {showAm && <TextInput label="Subtitle (Amharic)" field="subtitleAm" />}
          </div>

          <div className="pt-3 border-t border-surface-container-high/40 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Council Leaders List ({data.leaders?.length || 0})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.leaders?.map((leader: LeaderItem, idx: number) => (
                <div key={leader.id || idx} className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 text-xs">
                  <div>
                    <label className="font-semibold block mb-1">Leader Full Name</label>
                    <input
                      type="text"
                      value={leader.name}
                      disabled={!editable}
                      onChange={(e) => {
                        const copy = [...data.leaders];
                        copy[idx].name = e.target.value;
                        onChange("leaders", copy);
                      }}
                      className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Role Title (EN)</label>
                    <input
                      type="text"
                      value={leader.roleEn}
                      disabled={!editable}
                      onChange={(e) => {
                        const copy = [...data.leaders];
                        copy[idx].roleEn = e.target.value;
                        onChange("leaders", copy);
                      }}
                      className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Leader Photo (Upload from device)</label>
                    <ImageUploader
                      value={leader.avatar || ""}
                      disabled={!editable}
                      folder="cms/leaders"
                      onChange={(url) => {
                        const copy = [...data.leaders];
                        copy[idx].avatar = url;
                        onChange("leaders", copy);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "events_content":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Events Page Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Events Page Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Events Page Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Events Page Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Events Page Subtitle (English)" field="subtitleEn" rows={2} />}
            {showAm && <TextArea label="Events Page Subtitle (Amharic)" field="subtitleAm" rows={2} />}
          </div>

          <div className="pt-3 border-t border-surface-container-high/40 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-secondary">
              Featured Flagship Retreat Spotlight
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {showEn && <TextInput label="Retreat Name (English)" field="featuredRetreatNameEn" />}
              {showAm && <TextInput label="Retreat Name (Amharic)" field="featuredRetreatNameAm" />}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {showEn && <TextInput label="Retreat Dates (English)" field="featuredDatesEn" />}
              {showAm && <TextInput label="Retreat Dates (Amharic)" field="featuredDatesAm" />}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {showEn && <TextInput label="Location (English)" field="featuredLocationEn" />}
              {showAm && <TextInput label="Location (Amharic)" field="featuredLocationAm" />}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput label="Guest Speaker Name" field="featuredSpeakerEn" />
              <TextInput label="Registration Early-Bird Cost" field="featuredPrice" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {showEn && <TextArea label="Retreat Overview Description (English)" field="featuredDescEn" rows={3} />}
              {showAm && <TextArea label="Retreat Overview Description (Amharic)" field="featuredDescAm" rows={3} />}
            </div>
          </div>
        </div>
      );

    case "bible_prayer_content":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Page Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Page Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Page Subtitle (English)" field="subtitleEn" rows={2} />}
            {showAm && <TextArea label="Page Subtitle (Amharic)" field="subtitleAm" rows={2} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Daily Scripture Reference (English)" field="dailyReferenceEn" />}
            {showAm && <TextInput label="Daily Scripture Reference (Amharic)" field="dailyReferenceAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Daily Scripture Verse (English)" field="dailyVerseEn" rows={3} />}
            {showAm && <TextArea label="Daily Scripture Verse (Amharic)" field="dailyVerseAm" rows={3} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Current Prayer Focus (English)" field="prayerFocusEn" />}
            {showAm && <TextInput label="Current Prayer Focus (Amharic)" field="prayerFocusAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Scheduled Prayer Times (English)" field="prayerTimesEn" />}
            {showAm && <TextInput label="Scheduled Prayer Times (Amharic)" field="prayerTimesAm" />}
          </div>
        </div>
      );

    case "join_apply_content":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Badge Text (English)" field="badgeEn" />}
            {showAm && <TextInput label="Badge Text (Amharic)" field="badgeAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Page Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Page Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Page Subtitle (English)" field="subtitleEn" rows={2} />}
            {showAm && <TextArea label="Page Subtitle (Amharic)" field="subtitleAm" rows={2} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-surface-container-high/40">
            <div>
              {showEn && <TextInput label="Trust Ribbon 1 (EN)" field="trustPill1En" />}
              {showAm && <TextInput label="Trust Ribbon 1 (AM)" field="trustPill1Am" />}
            </div>
            <div>
              {showEn && <TextInput label="Trust Ribbon 2 (EN)" field="trustPill2En" />}
              {showAm && <TextInput label="Trust Ribbon 2 (AM)" field="trustPill2Am" />}
            </div>
            <div>
              {showEn && <TextInput label="Trust Ribbon 3 (EN)" field="trustPill3En" />}
              {showAm && <TextInput label="Trust Ribbon 3 (AM)" field="trustPill3Am" />}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            {showEn && <TextInput label="Submission Success Title (English)" field="successTitleEn" />}
            {showAm && <TextInput label="Submission Success Title (Amharic)" field="successTitleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Submission Success Message (English)" field="successMessageEn" rows={2} />}
            {showAm && <TextArea label="Submission Success Message (Amharic)" field="successMessageAm" rows={2} />}
          </div>
        </div>
      );

    case "contact_content":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Tag (English)" field="tagEn" />}
            {showAm && <TextInput label="Tag (Amharic)" field="tagAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Page Title (English)" field="titleEn" />}
            {showAm && <TextInput label="Page Title (Amharic)" field="titleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextInput label="Official Contact Email" field="email" />
            <TextInput label="Official Helpline Phone" field="phone" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Primary Chapel / Room (English)" field="locationEn" />}
            {showAm && <TextInput label="Primary Chapel / Room (Amharic)" field="locationAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            <TextInput label="Telegram Channel @Tag" field="telegramTag" />
            <TextInput label="Telegram Direct URL" field="telegramUrl" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Telegram Banner Title (English)" field="telegramBannerTitleEn" />}
            {showAm && <TextInput label="Telegram Banner Title (Amharic)" field="telegramBannerTitleAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Telegram Banner Text (English)" field="telegramBannerDescEn" rows={2} />}
            {showAm && <TextArea label="Telegram Banner Text (Amharic)" field="telegramBannerDescAm" rows={2} />}
          </div>

          <div className="pt-3 border-t border-surface-container-high/40 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Campus Chapters Directory ({data.chapters?.length || 0})
            </h4>
            <div className="space-y-3">
              {data.chapters?.map((chap: CampusChapterItem, idx: number) => (
                <div key={chap.id || idx} className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-0.5">Chapter Name</label>
                      <input
                        type="text"
                        value={chap.nameEn}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.chapters];
                          copy[idx].nameEn = e.target.value;
                          onChange("chapters", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-0.5">Meeting Times</label>
                      <input
                        type="text"
                        value={chap.meetsEn}
                        disabled={!editable}
                        onChange={(e) => {
                          const copy = [...data.chapters];
                          copy[idx].meetsEn = e.target.value;
                          onChange("chapters", copy);
                        }}
                        className="w-full p-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "site_global":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Site / Organization Name (English)" field="siteNameEn" />}
            {showAm && <TextInput label="Site / Organization Name (Amharic)" field="siteNameAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextArea label="Footer Tagline Mission (English)" field="taglineEn" rows={2} />}
            {showAm && <TextArea label="Footer Tagline Mission (Amharic)" field="taglineAm" rows={2} />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            <TextInput label="Fellowship Contact Email" field="email" />
            <TextInput label="Fellowship Contact Phone" field="phone" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Official Address / Chapel (English)" field="locationEn" />}
            {showAm && <TextInput label="Official Address / Chapel (Amharic)" field="locationAm" />}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-surface-container-high/40">
            <TextInput label="Official Telegram URL" field="telegramUrl" />
            <TextInput label="Official Telegram @Handle" field="telegramChannelTag" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {showEn && <TextInput label="Copyright Line (English)" field="copyrightEn" />}
            {showAm && <TextInput label="Copyright Line (Amharic)" field="copyrightAm" />}
          </div>
        </div>
      );

    default:
      return <div>Section fields configured.</div>;
  }
}
