"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  MdMenu,
  MdSearch,
  MdNotifications,
  MdSecurity,
  MdLogout,
  MdLockClock,
} from "react-icons/md";
import ThemeLanguageToggle from "../ThemeLanguageToggle";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";

interface SuperAdminHeaderProps {
  onToggleSidebar?: () => void;
}

export default function SuperAdminHeader({
  onToggleSidebar,
}: SuperAdminHeaderProps) {
  const { adminUser, signOut } = useAuth();
  const { language } = useLanguage();
  const router = useRouter();
  const isAmh = language === "am";

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-surface-container-high/60 z-30 flex items-center justify-between px-4 sm:px-6 transition-colors duration-200">
      <div className="flex items-center gap-3">
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
        >
          <MdMenu className="text-[24px]" />
        </button>

        {/* Root security clearance pill */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-secondary text-xs font-bold border border-secondary/20 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span>{isAmh ? "ዋና የበላይ ቁጥጥር (Root)" : "Root Authority • Super Admin"}</span>
          </span>
          <span className="hidden xl:inline-flex items-center gap-1 text-[11px] text-on-surface-variant">
            <MdLockClock className="text-secondary text-[14px]" />
            TLS 256-bit
          </span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="flex-1 max-w-md mx-3 hidden md:block">
        <div className="relative">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            placeholder={
              isAmh
                ? "አስተዳዳሪዎችን፣ ክፍሎችን፣ የክትትል መዝገቦችን ፈልግ..."
                : "Search admins, departments, audit logs, members..."
            }
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary transition-all"
          />
        </div>
      </div>

      {/* Right Controls: Theme & Language, Notifications, Admin Profile, Sign out */}
      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeLanguageToggle />

        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-xl text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
        >
          <MdNotifications className="text-[22px]" />
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
            5
          </span>
        </button>

        <div className="flex items-center gap-2.5 pl-2 border-l border-surface-container-high/60">
          <div className="w-8 h-8 rounded-full bg-primary-container text-secondary flex items-center justify-center shrink-0 shadow-xs border border-secondary/30">
            <MdSecurity className="text-[18px]" />
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-bold text-on-surface leading-tight">
              {adminUser?.displayName || "Rev. Dr. Emmanuel Vance"}
            </span>
            <span className="text-[10px] text-secondary font-semibold">
              {isAmh ? "ዋና የበላይ አስተዳዳሪ" : "Super Administrator"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          title={isAmh ? "ውጣ" : "Sign Out"}
          className="p-2 rounded-xl text-on-surface-variant hover:bg-error-container hover:text-error transition-colors"
        >
          <MdLogout className="text-[20px]" />
        </button>
      </div>
    </header>
  );
}
