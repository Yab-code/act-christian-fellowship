"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdDashboard,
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
  MdShield,
  MdCloudDone,
  MdDomain,
} from "react-icons/md";
import type { IconType } from "react-icons";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule } from "@/lib/permissions";
import { PermissionModule } from "@/types/permissions";

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

interface AdminNavItemConfig {
  name: string;
  nameAm: string;
  href: string;
  module: PermissionModule | "dashboard";
  icon: IconType;
  badge?: string;
  badgeColor?: string;
  category: "overview" | "directory" | "ministry" | "governance";
}

export default function AdminSidebar({
  mobileOpen = false,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const allNavItems: AdminNavItemConfig[] = [
    {
      name: "Dashboard",
      nameAm: "ዳሽቦርድ",
      href: "/admin",
      module: "dashboard",
      icon: MdDashboard,
      category: "overview",
      badge: "Console",
      badgeColor: "bg-surface-container text-on-surface-variant text-[10px]",
    },
    {
      name: "Applications",
      nameAm: "ማመልከቻዎች",
      href: "/admin/applications",
      module: "applications",
      icon: MdAssignment,
      category: "directory",
    },
    {
      name: "Members",
      nameAm: "አባላት",
      href: "/admin/members",
      module: "members",
      icon: MdGroups,
      category: "directory",
    },
    {
      name: "Departments",
      nameAm: "ክፍሎች",
      href: "/admin/departments",
      module: "departments",
      icon: MdApartment,
      category: "directory",
    },
    {
      name: "Events",
      nameAm: "መርሐግብራት",
      href: "/admin/events",
      module: "events",
      icon: MdCalendarMonth,
      category: "ministry",
    },
    {
      name: "Announcements",
      nameAm: "ማስታወቂያዎች",
      href: "/admin/announcements",
      module: "announcements",
      icon: MdCampaign,
      category: "ministry",
    },
    {
      name: "Bible & Prayer",
      nameAm: "መጽሐፍ ቅዱስ እና ጸሎት",
      href: "/admin/bible-prayer",
      module: "bible_prayer",
      icon: MdMenuBook,
      category: "ministry",
    },
    {
      name: "Gallery",
      nameAm: "ጋለሪ",
      href: "/admin/gallery",
      module: "gallery",
      icon: MdPhotoLibrary,
      category: "ministry",
    },
    {
      name: "Contact Messages",
      nameAm: "የመልዕክቶች ሳጥን",
      href: "/admin/contact-messages",
      module: "contact_messages",
      icon: MdChatBubble,
      category: "ministry",
    },
    {
      name: "Website CMS",
      nameAm: "ድረ-ገጽ CMS",
      href: "/admin/cms",
      module: "cms",
      icon: MdWeb,
      category: "governance",
    },
    {
      name: "Admins",
      nameAm: "አስተዳዳሪዎች",
      href: "/admin/administrators",
      module: "admins",
      icon: MdAdminPanelSettings,
      category: "governance",
    },
    {
      name: "Permissions",
      nameAm: "ፈቃዶች",
      href: "/admin/permissions",
      module: "permissions",
      icon: MdLockPerson,
      category: "governance",
    },
    {
      name: "Audit Logs",
      nameAm: "የክትትል መዝገብ",
      href: "/admin/audit-logs",
      module: "audit_logs",
      icon: MdVerifiedUser,
      category: "governance",
    },
    {
      name: "Settings",
      nameAm: "ቅንብሮች",
      href: "/admin/settings",
      module: "settings",
      icon: MdSettings,
      category: "governance",
    },
  ];

  // DYNAMIC FILTERING: Only include items where admin has permission!
  const permittedItems = allNavItems.filter((item) => {
    if (item.module === "dashboard") return true;
    return canAccessModule(adminUser, item.module);
  });

  const categories = [
    { key: "overview", labelEn: "Overview", labelAm: "አጠቃላይ እይታ" },
    { key: "directory", labelEn: "Fellowship Directory", labelAm: "የህብረት ማውጫ" },
    { key: "ministry", labelEn: "Ministry Operations", labelAm: "የአገልግሎት ስራዎች" },
    { key: "governance", labelEn: "Governance & Tools", labelAm: "አስተዳደር እና ቁጥጥር" },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-surface-container-lowest border-r border-surface-container-high/60 z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-surface-container-high/50 bg-surface-container-lowest">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#121a2d] p-0.5 flex items-center justify-center shrink-0 shadow-xs border border-white/10 overflow-hidden">
                <img src="/logo.png" alt="ACT" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-on-surface tracking-tight truncate">
                  ACT FELLOWSHIP
                </span>
                <span className="text-[10px] text-secondary font-semibold uppercase tracking-wider truncate">
                  {isAmh ? "የአስተዳዳሪ ማዕከል" : "Administrator Hub"}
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

          {/* Department Scope Banner */}
          {adminUser?.departmentName && (
            <div className="mx-3 mt-3 px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high/60 flex items-center gap-2">
              <MdDomain className="text-secondary text-[18px] shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                  {isAmh ? "የተመደበበት ክፍል" : "Department Scope"}
                </span>
                <span className="text-xs font-semibold text-on-surface truncate">
                  {adminUser.departmentName}
                </span>
              </div>
            </div>
          )}

          {/* Dynamically Filtered Navigation */}
          <nav
            aria-label="Administrator Navigation"
            className="overflow-y-auto flex-1 px-3 pt-3 pb-10 space-y-4"
          >
            {categories.map((cat) => {
              const catItems = permittedItems.filter(
                (item) => item.category === cat.key
              );
              if (catItems.length === 0) return null;

              return (
                <div key={cat.key} className="space-y-1">
                  <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-wider text-on-surface-variant/80 font-bold">
                    {isAmh ? cat.labelAm : cat.labelEn}
                  </div>
                  {catItems.map((item) => {
                    const isActive =
                      item.href === "/admin"
                        ? pathname === "/admin"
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
              );
            })}
          </nav>

          {/* Bottom Telemetry & Navigation */}
          <div className="p-3 pb-5 bg-surface-container-low border-t border-surface-container-high/40 flex flex-col gap-2">
            <div className="px-3 py-2 rounded-xl bg-surface-container-lowest shadow-2xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold text-on-surface">
                    RBAC Session Active
                  </span>
                  <span className="text-[10px] text-on-surface-variant">
                    {adminUser?.role === "superadmin" ? "Super Admin" : "Tier-2 Clearance"}
                  </span>
                </div>
              </div>
              <MdCloudDone className="text-secondary text-[18px]" />
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px]">
              {adminUser?.role === "superadmin" && (
                <Link
                  href="/superadmin"
                  className="text-secondary hover:underline font-semibold"
                >
                  {isAmh ? "ወደ ሱፐር አድሚን" : "Go to Super Admin"}
                </Link>
              )}
              <Link
                href="/"
                className="text-on-surface-variant hover:text-on-surface flex items-center gap-1 ml-auto"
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
