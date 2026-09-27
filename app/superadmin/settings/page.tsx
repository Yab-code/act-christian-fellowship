"use client";

import React, { useState } from "react";
import {
  MdSettings,
  MdSecurity,
  MdLockClock,
  MdSave,
  MdCheckCircle,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";

export default function SuperAdminSettingsPage() {
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [semesterName, setSemesterName] = useState("Fall Semester 2026/2027");
  const [mfaEnforced, setMfaEnforced] = useState(true);
  const [sessionTimeoutMinutes, setSessionTimeoutMinutes] = useState(60);
  const [autoRejectDuplicateIntake, setAutoRejectDuplicateIntake] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice("Security policy and system settings successfully updated.");
    setTimeout(() => setNotice(null), 3500);
  };

  return (
    <div className="space-y-6 pb-12 max-w-3xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Governance & Access</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Settings</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የስርዓት ቅንብሮች እና ደህንነት" : "System Governance & Security Policies"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የካምፓስ ሴሚስተር ቅንብሮች፣ የይለፍ ቃል ህጎች እና የደህንነት መስፈርቶች"
              : "Institutional parameters, semester dates, and access security configuration."}
          </p>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        {/* Academic Context */}
        <div className="p-5 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">
            Academic Term Configuration
          </h3>
          <div className="text-xs space-y-1">
            <label className="font-bold block text-on-surface">Active Academic Semester</label>
            <input
              type="text"
              value={semesterName}
              onChange={(e) => setSemesterName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
            />
          </div>
        </div>

        {/* Security Policies */}
        <div className="p-5 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">
            Access Security & Enforcement
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50">
              <div>
                <span className="font-bold text-on-surface block">
                  Enforce Multi-Factor Authentication (MFA)
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Mandatory OTP verification for all faculty administrators.
                </span>
              </div>
              <input
                type="checkbox"
                checked={mfaEnforced}
                onChange={(e) => setMfaEnforced(e.target.checked)}
                className="w-4 h-4 text-secondary rounded cursor-pointer accent-secondary"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50">
              <div>
                <span className="font-bold text-on-surface block">
                  Automatic Session Expiration (Minutes)
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Inactivity limit before requiring re-authentication.
                </span>
              </div>
              <input
                type="number"
                min={15}
                max={480}
                value={sessionTimeoutMinutes}
                onChange={(e) => setSessionTimeoutMinutes(Number(e.target.value))}
                className="w-20 px-2 py-1 rounded-lg bg-surface-container border border-surface-container-high text-xs text-on-surface font-mono"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50">
              <div>
                <span className="font-bold text-on-surface block">
                  Prevent Duplicate Student Registrations
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Flag identical national ID or university email intake submissions.
                </span>
              </div>
              <input
                type="checkbox"
                checked={autoRejectDuplicateIntake}
                onChange={(e) => setAutoRejectDuplicateIntake(e.target.checked)}
                className="w-4 h-4 text-secondary rounded cursor-pointer accent-secondary"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md flex items-center gap-2"
          >
            <MdSave className="text-[18px]" />
            <span>Save Security Policies</span>
          </button>
        </div>
      </form>
    </div>
  );
}
