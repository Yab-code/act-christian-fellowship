"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: string;
  badge?: string;
  badgeColor?: string;
  external?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: "Core Operations",
    items: [
      {
        name: "Dashboard",
        href: "/admin",
        icon: "dashboard",
        badge: "Overview",
      },
      {
        name: "Applications",
        href: "/admin/applications",
        icon: "assignment_ind",
        badge: "14 Pending",
        badgeColor: "bg-secondary text-on-secondary",
      },
      {
        name: "Members",
        href: "/admin/members",
        icon: "groups",
        badge: "Directory",
      },
    ],
  },
  {
    title: "Governance & Access",
    items: [
      {
        name: "Administrators",
        href: "/admin/administrators",
        icon: "admin_panel_settings",
      },
      {
        name: "Permissions & Roles",
        href: "/admin/permissions",
        icon: "lock_person",
        badge: "Super Only",
        badgeColor: "bg-primary-container text-on-primary-container text-[10px]",
      },
      {
        name: "Super Admin Hub",
        href: "/admin/super-admin",
        icon: "security",
        badge: "Root",
        badgeColor: "bg-secondary-fixed text-on-secondary-fixed font-bold",
      },
    ],
  },
  {
    title: "Ministry & Public Content",
    items: [
      {
        name: "Events Calendar",
        href: "/events",
        icon: "calendar_month",
        external: true,
      },
      {
        name: "Bible & Prayer",
        href: "/bible-prayer",
        icon: "menu_book",
        external: true,
      },
      {
        name: "Student Intake Form",
        href: "/join-apply",
        icon: "edit_document",
        external: true,
      },
      {
        name: "Inquiries & Contact",
        href: "/contact",
        icon: "mail",
        external: true,
      },
    ],
  },
];

export default function AdminSidebar({ mobileOpen = false, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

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
          <div className="h-16 px-5 flex items-center justify-between border-b border-surface-container-high/50 bg-surface-container-lowest">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary text-[22px]">
                shield_person
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant">
                  Admin Workspace
                </span>
                <span className="text-sm text-on-surface font-bold flex items-center gap-1.5">
                  ACT Console
                  <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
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
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            )}
          </div>

          {/* Navigation Items */}
          <div className="overflow-y-auto flex-1 px-3 py-3 space-y-4">
            {navSections.map((section) => (
              <div key={section.title} className="space-y-1">
                <div className="px-3 pt-2 pb-1 text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                  {section.title}
                </div>
                {section.items.map((item) => {
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : !item.external && pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all group ${
                        isActive
                          ? "bg-primary-container text-on-primary font-semibold shadow-xs"
                          : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`material-symbols-outlined text-[20px] ${
                            isActive
                              ? "text-secondary-fixed"
                              : "text-on-surface-variant group-hover:text-on-surface"
                          }`}
                        >
                          {item.icon}
                        </span>
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                            item.badgeColor ||
                            (isActive
                              ? "bg-surface-container-highest/20 text-on-primary"
                              : "bg-surface-container text-on-surface-variant")
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.external && (
                        <span className="material-symbols-outlined text-[14px] text-on-surface-variant/60">
                          open_in_new
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Bottom Telemetry & Public Link */}
          <div className="p-3 bg-surface-container-low border-t border-surface-container-high/40 flex flex-col gap-2">
            <div className="px-3 py-2 rounded-xl bg-surface-container-lowest shadow-2xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container animate-pulse"></span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-on-surface">
                    Firestore Online
                  </span>
                  <span className="text-[10px] text-on-surface-variant">
                    Latency 14ms • Secure
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                cloud_done
              </span>
            </div>

            <Link
              href="/"
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">
                arrow_back
              </span>
              Back to Public Website
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
