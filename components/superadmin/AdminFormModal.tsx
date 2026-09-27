"use client";

import React, { useState } from "react";
import {
  MdClose,
  MdPersonAdd,
  MdShield,
  MdInfo,
  MdDomain,
  MdEmail,
  MdPhone,
  MdBadge,
} from "react-icons/md";
import { AdminUser, Department } from "@/types/admin";
import {
  ADMIN_DEFAULT_PERMISSIONS,
  PRESET_ADMISSIONS_LEAD,
  PRESET_MEDIA_LEAD,
  PRESET_READ_ONLY,
} from "@/lib/permissions";
import { createAdmin } from "@/lib/admin";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";

interface AdminFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  departments: Department[];
  onAdminCreated: (newAdmin: AdminUser) => void;
}

export default function AdminFormModal({
  isOpen,
  onClose,
  departments,
  onAdminCreated,
}: AdminFormModalProps) {
  const { adminUser: currentActor } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [phone, setPhone] = useState("");
  const [departmentId, setDepartmentId] = useState(departments[0]?.id || "comp-sci");
  const [isDeptScoped, setIsDeptScoped] = useState(true);
  const [presetTemplate, setPresetTemplate] = useState<string>("default");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentActor) return;

    if (!displayName.trim() || !email.trim()) {
      setErrorMessage("Please enter both administrator name and valid email.");
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    const chosenDept = departments.find((d) => d.id === departmentId);

    // Pick permissions based on template
    let perms = ADMIN_DEFAULT_PERMISSIONS;
    if (presetTemplate === "admissions") perms = PRESET_ADMISSIONS_LEAD;
    if (presetTemplate === "media") perms = PRESET_MEDIA_LEAD;
    if (presetTemplate === "readonly") perms = PRESET_READ_ONLY;

    try {
      const newAdmin = await createAdmin(
        {
          displayName,
          email,
          title: title || "Fellowship Admin",
          phone,
          departmentId: chosenDept?.id || "comp-sci",
          departmentName: chosenDept?.name || "Computer Science",
          isDepartmentScoped: isDeptScoped,
          permissions: perms,
        },
        {
          uid: currentActor.uid,
          email: currentActor.email,
          name: currentActor.displayName,
          role: currentActor.role,
        }
      );

      onAdminCreated(newAdmin);
      onClose();
    } catch (err: unknown) {
      console.error(err);
      setErrorMessage((err as Error).message || "Failed to create administrator account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-lg bg-surface-container-lowest border border-surface-container-high/80 rounded-3xl p-6 sm:p-7 shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-container-high/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary-container text-secondary flex items-center justify-center shadow-xs">
              <MdPersonAdd className="text-[22px]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-on-surface">
                {isAmh ? "አዲስ አስተዳዳሪ መመዝገቢያ" : "Provision New Administrator"}
              </h3>
              <p className="text-xs text-on-surface-variant">
                {isAmh ? "የካምፓስ ህብረት ክፍል አስተዳዳሪ ይመድቡ" : "Grant faculty fellowship access credentials"}
              </p>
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

        {/* Super Admin Lock Banner */}
        <div className="mt-4 p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/60 flex items-start gap-2.5">
          <MdInfo className="text-secondary text-[20px] shrink-0 mt-0.5" />
          <div className="text-xs text-on-surface-variant">
            <span className="font-bold text-on-surface">Security Policy: </span>
            {isAmh
              ? "ይህ ፎርም መደበኛ አስተዳዳሪዎችን (Admin) ብቻ ይፈጥራል። ተጨማሪ የሱፐር አድሚን መለያዎች ከዚህ ፎርም አይፈቀዱም።"
              : "Standard admin role is enforced. Super Administrator privileges are restricted and cannot be created via standard provisioning."}
          </div>
        </div>

        {errorMessage && (
          <div className="mt-4 p-3 rounded-xl bg-error-container text-on-error-container text-xs font-semibold">
            {errorMessage}
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1.5">
              {isAmh ? "ሙሉ ስም *" : "Full Name *"}
            </label>
            <div className="relative">
              <MdBadge className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Dr. Samuel Kebede"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface mb-1.5">
              {isAmh ? "ኦፊሴላዊ የኢሜይል አድራሻ *" : "Official Campus Email *"}
            </label>
            <div className="relative">
              <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="samuel.k@actfellowship.campus.edu"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-on-surface mb-1.5">
                {isAmh ? "የአገልግሎት ኃላፊነት / ማዕረግ" : "Title / Designation"}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. CS Fellowship Lead"
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface mb-1.5">
                {isAmh ? "ስልክ ቁጥር (አማራጭ)" : "Phone Number (Optional)"}
              </label>
              <div className="relative">
                <MdPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+251 91 123 4567"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>
            </div>
          </div>

          {/* Department Selection */}
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1.5">
              {isAmh ? "የሚመደቡበት ክፍል (Faculty Fellowship)" : "Assigned Collegiate Department"}
            </label>
            <div className="relative">
              <MdDomain className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Scoping checkbox */}
          <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/60 flex items-center justify-between">
            <div>
              <span className="block text-xs font-bold text-on-surface">
                {isAmh ? "የክፍል ገደብ (Department Scoped)" : "Enforce Department Scoping"}
              </span>
              <span className="text-[11px] text-on-surface-variant">
                Limit visibility to applicants & members within this faculty.
              </span>
            </div>
            <input
              type="checkbox"
              checked={isDeptScoped}
              onChange={(e) => setIsDeptScoped(e.target.checked)}
              className="w-4 h-4 text-secondary rounded cursor-pointer accent-secondary"
            />
          </div>

          {/* Initial Permissions Template */}
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1.5">
              {isAmh ? "የመጀመሪያ ፈቃዶች አብነት" : "Initial Permissions Template"}
            </label>
            <select
              value={presetTemplate}
              onChange={(e) => setPresetTemplate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
            >
              <option value="default">Standard Department Lead (Intake + Ministry)</option>
              <option value="admissions">Admissions Team Lead (Applications & Members Only)</option>
              <option value="media">Media & Content Coordinator (Events, Announcements, CMS)</option>
              <option value="readonly">Read-Only Staff</option>
            </select>
          </div>

          {/* Modal Actions */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-surface-container-high/60">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container transition-colors"
            >
              {isAmh ? "ሰርዝ" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold shadow-sm transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {submitting ? (
                <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <MdShield className="text-[16px] text-secondary-fixed" />
              )}
              <span>{isAmh ? "አስተዳዳሪውን ፍጠር" : "Provision Administrator"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
