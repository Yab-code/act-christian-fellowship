"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdAdminPanelSettings, MdMenu, MdClose } from "react-icons/md";
import Logo from "./Logo";
import ThemeLanguageToggle from "./ThemeLanguageToggle";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useAuth } from "@/lib/context/AuthContext";
import { useCMS } from "@/lib/context/CMSContext";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language } = useLanguage();
  const isAmh = language === "am";
  const { adminUser } = useAuth();
  const { getSectionData } = useCMS();

  const navbarData = getSectionData("site_navbar");

  const navLinks =
    navbarData?.links && navbarData.links.length > 0
      ? navbarData.links.map((link) => ({
          name: isAmh ? link.labelAm : link.labelEn,
          href: link.href,
        }))
      : [
          { name: t("nav_home"), href: "/" },
          { name: t("nav_about"), href: "/about" },
          { name: t("nav_events"), href: "/events" },
          { name: t("nav_bible_prayer"), href: "/bible-prayer" },
          { name: t("nav_contact"), href: "/contact" },
        ];

  const ctaText = (isAmh ? navbarData?.ctaTextAm : navbarData?.ctaTextEn) || t("nav_join");
  const ctaLink = navbarData?.ctaLink || "/join-apply";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container-high/40 transition-colors duration-200">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <Logo />

        {/* Desktop Navigation Pills */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-surface-container-low/80 border border-surface-container-high/50">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-surface-container text-on-surface font-semibold shadow-xs"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons & Theme/Lang Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme & Language Switcher */}
          <ThemeLanguageToggle />

          <Link
            href={ctaLink}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-on-primary text-xs sm:text-sm font-semibold tracking-wide hover:bg-primary-container transition-all shadow-sm hover:shadow"
          >
            {ctaText}
          </Link>

          {/* Admin Portal Shortcut */}
          <Link
            href={
              !adminUser
                ? "/login"
                : adminUser.role === "superadmin"
                ? "/superadmin"
                : "/admin"
            }
            title={adminUser ? `${adminUser.displayName} (${adminUser.role})` : t("nav_admin_console")}
            className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-secondary flex items-center justify-center transition-colors border border-surface-container-high"
          >
            <MdAdminPanelSettings className="text-[20px]" />
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label="Toggle Navigation Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
          >
            {mobileMenuOpen ? (
              <MdClose className="text-[26px]" />
            ) : (
              <MdMenu className="text-[26px]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest/98 backdrop-blur-2xl shadow-xl border-b border-surface-container-high px-4 py-5 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-surface-container text-on-surface font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-surface-container-high flex flex-col gap-2">
              <Link
                href={ctaLink}
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center px-4 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold"
              >
                {ctaText}
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 px-4 py-2 rounded-xl bg-surface-container text-on-surface text-sm font-medium"
              >
                <MdAdminPanelSettings className="text-[18px] text-secondary" />
                {t("nav_admin_console")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
