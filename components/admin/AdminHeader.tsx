"use client";

import React from "react";
import Link from "next/link";
import { MdMenu, MdSearch, MdNotifications, MdPerson, MdLogout } from "react-icons/md";
import Logo from "../Logo";

interface AdminHeaderProps {
  onToggleSidebar?: () => void;
}

export default function AdminHeader({ onToggleSidebar }: AdminHeaderProps) {
  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface-container-lowest/90 backdrop-blur-xl border-b border-surface-container-high/60 z-30 flex items-center justify-between px-4 sm:px-6">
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
            <span className="text-sm font-bold tracking-tight text-on-surface">
              ACT FELLOWSHIP
            </span>
            <span className="text-[10px] tracking-wider uppercase font-bold text-secondary">
              Admin Console
            </span>
          </div>
        </div>

        <div className="hidden xl:flex items-center gap-2 pl-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-xs text-on-surface-variant font-medium">
            <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
            Production • Live Sync
          </span>
        </div>
      </div>

      {/* Global Quick Search Bar */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            placeholder="Search applicants, members, events, or resources..."
            className="w-full h-9.5 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-outline transition-all"
          />
        </div>
      </div>

      {/* User Status, Notification & Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-xl text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors"
        >
          <MdNotifications className="text-[22px]" />
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-on-secondary">
            3
          </span>
        </button>

        <div className="flex items-center gap-2 pl-1 border-l border-surface-container-high/60">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-xs">
            <MdPerson className="text-on-primary text-[18px]" />
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-on-surface leading-tight">
              Pastor Daniel K.
            </span>
            <span className="text-[10px] text-secondary font-semibold">
              Super Admin
            </span>
          </div>
        </div>

        <Link
          href="/"
          title="Sign out & return to site"
          className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-error transition-colors"
        >
          <MdLogout className="text-[20px]" />
        </Link>
      </div>
    </header>
  );
}
