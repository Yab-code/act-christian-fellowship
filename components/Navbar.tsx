"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Bible & Prayer", href: "/bible-prayer" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container-high/40">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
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

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/join-apply"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary text-on-primary text-sm font-semibold tracking-wide hover:bg-primary-container transition-all shadow-sm hover:shadow"
          >
            Join Fellowship
          </Link>

          {/* Admin Portal Shortcut */}
          <Link
            href="/admin"
            title="Admin Workspace Console"
            className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors border border-surface-container-high"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary">
              admin_panel_settings
            </span>
          </Link>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label="Toggle Navigation Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[26px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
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
                href="/join-apply"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center px-4 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold"
              >
                Join Fellowship
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 px-4 py-2 rounded-xl bg-surface-container text-on-surface text-sm font-medium"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  shield_person
                </span>
                Admin Workspace
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
