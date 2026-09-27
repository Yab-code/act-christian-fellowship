"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  MdMenu,
  MdSearch,
  MdNotifications,
  MdShield,
  MdLogout,
} from "react-icons/md";
import Logo from "../Logo";
import ThemeLanguageToggle from "../ThemeLanguageToggle";
import RoleBadge from "./RoleBadge";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";

interface AdminHeaderProps {
  onToggleSidebar?: () => void;
}

export default function AdminHeader({ onToggleSidebar }: AdminHeaderProps) {
  const { adminUser, signOut } = useAuth();
  const { t, language } = useLanguage();
  const router = useRouter();
  const isAmh = language === "am";

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-surface-container-high/60 z-30 flex items-center justify-between px-4 sm:px-6 transition-colors duration-200">
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
        >
          <MdMenu className="text-[24px]" />
        </button>

        <div className="flex items-center gap-2">
          <Logo showText={false} />
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-bold tracking-tight text-on-surface">
              ACT FELLOWSHIP
            </span>
            <span className="text-[10px] tracking-wider uppercase font-bold text-secondary">
              {adminUser?.departmentName || t("nav_admin_console")}
            </span>
          </div>
        </div>

        <div className="hidden xl:flex items-center gap-2 pl-3">
          {adminUser && <RoleBadge role={adminUser.role} size="sm" />}
        </div>
      </div>

      {/* Global Quick Search Bar */}
      <div className="flex-1 max-w-md mx-3 hidden md:block">
        <div className="relative">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            placeholder={
              isAmh
                ? "ማመልከቻዎች፣ አባላት፣ መርሐግብራት ፈልግ..."
                : "Search applicants, members, events, or resources..."
            }
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary transition-all"
          />
        </div>
      </div>

      {/* Right controls: Theme & Language, Notifications, Admin Profile, Sign Out */}
      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeLanguageToggle />

        <button
          type="button"
          aria-label={t("notifications")}
          className="relative p-2 rounded-xl text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
        >
          <MdNotifications className="text-[22px]" />
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
            2
          </span>
        </button>

        {/* User Card */}
        <div className="flex items-center gap-2 pl-2 border-l border-surface-container-high/60">
          <div className="w-8 h-8 rounded-full bg-secondary/15 text-secondary flex items-center justify-center shrink-0 shadow-xs border border-secondary/30">
            <MdShield className="text-[18px]" />
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-on-surface leading-tight">
              {adminUser?.displayName || "Admin User"}
            </span>
            <span className="text-[10px] text-on-surface-variant">
              {adminUser?.title || adminUser?.departmentName || "Staff"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          title={isAmh ? "ውጣ" : "Sign out"}
          className="p-2 rounded-xl text-on-surface-variant hover:bg-error-container hover:text-error transition-colors"
        >
          <MdLogout className="text-[20px]" />
        </button>
      </div>
    </header>
  );
}
