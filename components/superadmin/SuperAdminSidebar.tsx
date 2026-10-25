"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdSpaceDashboard,
  MdAssignment,
  MdGroups,
  MdApartment,
  MdCalendarMonth,
  MdCampaign,
  MdMenuBook,
  MdPhotoLibrary,
  MdChatBubble,
  MdWeb,
  MdAdminPanelSettings,
  MdLockPerson,
  MdVerifiedUser,
  MdSettings,
  MdClose,
  MdArrowBack,
  MdSecurity,
  MdCloudDone,
} from "react-icons/md";
import type { IconType } from "react-icons";
import Logo from "../Logo";
import { useLanguage } from "@/lib/context/LanguageContext";

interface SuperAdminSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

interface SuperNavItem {
  name: string;
  nameAm: string;
  href: string;
  icon: IconType;
  badge?: string;
  badgeColor?: string;
}

interface SuperNavSection {
  titleEn: string;
  titleAm: string;
  items: SuperNavItem[];
}

export default function SuperAdminSidebar({
  mobileOpen = false,
  onClose,
}: SuperAdminSidebarProps) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const navSections: SuperNavSection[] = [
    {
      titleEn: "Overview",
      titleAm: "አጠቃላይ እይታ",
      items: [
        {
          name: "Dashboard",
          nameAm: "ዳሽቦርድ",
          href: "/superadmin",
          icon: MdSpaceDashboard,
          badge: "Root",
          badgeColor: "bg-secondary-fixed text-on-secondary-fixed font-bold text-[10px]",
        },
      ],
    },
    {
      titleEn: "Fellowship Directory",
      titleAm: "የህብረት ማውጫ",
      items: [
        {
          name: "Applications",
          nameAm: "ማመልከቻዎች",
          href: "/superadmin/applications",
          icon: MdAssignment,
          badge: "38",
          badgeColor: "bg-secondary text-on-secondary font-bold text-[10px]",
        },
        {
          name: "Members",
          nameAm: "አባላት",
          href: "/superadmin/members",
          icon: MdGroups,
        },
        {
          name: "Departments",
          nameAm: "ክፍሎች",
          href: "/superadmin/departments",
          icon: MdApartment,
          badge: "5 Depts",
          badgeColor: "bg-surface-container text-on-surface-variant text-[10px]",
        },
      ],
    },
    {
      titleEn: "Ministry Operations",
      titleAm: "የአገልግሎት ስራዎች",
      items: [
        {
          name: "Events",
          nameAm: "መርሐግብራት",
          href: "/superadmin/events",
          icon: MdCalendarMonth,
        },
        {
          name: "Announcements",
          nameAm: "ማስታወቂያዎች",
          href: "/superadmin/announcements",
          icon: MdCampaign,
        },
        {
          name: "Bible & Prayer",
          nameAm: "መጽሐፍ ቅዱስ እና ጸሎት",
          href: "/superadmin/bible-prayer",
          icon: MdMenuBook,
        },
        {
          name: "Gallery",
          nameAm: "ጋለሪ",
          href: "/superadmin/gallery",
          icon: MdPhotoLibrary,
        },
        {
          name: "Contact Messages",
          nameAm: "የመልዕክቶች ሳጥን",
          href: "/superadmin/contact-messages",
          icon: MdChatBubble,
        },
      ],
    },
    {
      titleEn: "Governance & Access",
      titleAm: "አስተዳደር እና ቁጥጥር",
      items: [
        {
          name: "Website CMS",
          nameAm: "ድረ-ገጽ CMS",
          href: "/superadmin/cms",
          icon: MdWeb,
        },
        {
          name: "Admins",
          nameAm: "አስተዳዳሪዎች",
          href: "/superadmin/admins",
          icon: MdAdminPanelSettings,
        },
        {
          name: "Permissions",
          nameAm: "ፈቃዶች",
          href: "/superadmin/permissions",
          icon: MdLockPerson,
        },
        {
          name: "Audit Logs",
          nameAm: "የክትትል መዝገብ",
          href: "/superadmin/audit-logs",
          icon: MdVerifiedUser,
        },
        {
          name: "Settings",
          nameAm: "ቅንብሮች",
          href: "/superadmin/settings",
          icon: MdSettings,
        },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-surface-container-lowest border-r border-surface-container-high/60 z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header Branding */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-surface-container-high/60 bg-surface-container-lowest">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#121a2d] p-1 flex items-center justify-center shrink-0 shadow-xs border border-white/10 overflow-hidden">
                <img src="/logo.png" alt="ACT" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-on-surface tracking-tight truncate">
                  ACT FELLOWSHIP
                </span>
                <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider truncate">
                  {isAmh ? "ሱፐር አድሚን ኮንሶል" : "Super Admin Console"}
                </span>
              </div>
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="lg:hidden text-on-surface-variant hover:text-on-surface p-1 rounded-lg"
              >
                <MdClose className="text-[20px]" />
              </button>
            )}
          </div>

          {/* Navigation Items (All 14 Modules) */}
          <nav
            aria-label="Super Admin Navigation"
            className="overflow-y-auto flex-1 px-3 pt-3 pb-10 space-y-4"
          >
            {navSections.map((section) => (
              <div key={section.titleEn} className="space-y-1">
                <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-wider text-on-surface-variant/80 font-bold">
                  {isAmh ? section.titleAm : section.titleEn}
                </div>
                {section.items.map((item) => {
                  const isActive =
                    item.href === "/superadmin"
                      ? pathname === "/superadmin"
                      : pathname.startsWith(item.href);
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm transition-all group ${
                        isActive
                          ? "bg-primary-container text-on-primary font-semibold shadow-xs"
                          : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`text-[19px] ${
                            isActive
                              ? "text-secondary-fixed"
                              : "text-on-surface-variant group-hover:text-on-surface"
                          }`}
                        />
                        <span>{isAmh ? item.nameAm : item.name}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            item.badgeColor ||
                            (isActive
                              ? "bg-surface-container-highest/20 text-on-primary"
                              : "bg-surface-container text-on-surface-variant")
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Bottom Telemetry & Quick Admin/Public Links */}
          <div className="p-3 pb-5 bg-surface-container-low border-t border-surface-container-high/50 flex flex-col gap-2">
            <div className="px-3 py-2 rounded-xl bg-surface-container-lowest shadow-2xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-on-surface">
                    Supabase & Edge Root
                  </span>
                  <span className="text-[10px] text-on-surface-variant">
                    {isAmh ? "ሙሉ ቁጥጥር ንቁ" : "Security v2.4.0 Active"}
                  </span>
                </div>
              </div>
              <MdCloudDone className="text-secondary text-[18px]" />
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px]">
              <Link
                href="/admin"
                className="text-secondary hover:underline font-semibold"
              >
                {isAmh ? "አድሚን ዕይታ" : "Switch to Admin View"}
              </Link>
              <Link
                href="/"
                className="text-on-surface-variant hover:text-on-surface flex items-center gap-1"
              >
                <MdArrowBack className="text-[14px]" />
                {isAmh ? "ዋና ድረ-ገጽ" : "Public Site"}
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
