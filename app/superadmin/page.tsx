"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MdSecurity,
  MdLockClock,
  MdDownload,
  MdPersonAdd,
  MdVerified,
  MdGroups,
  MdHourglassTop,
  MdHowToReg,
  MdPersonOff,
  MdShield,
  MdApartment,
  MdCalendarMonth,
  MdCampaign,
  MdMenuBook,
  MdVerifiedUser,
  MdChevronRight,
  MdLockPerson,
  MdWeb,
  MdArrowUpward,
} from "react-icons/md";
import { AdminUser, Department, AuditLog } from "@/types/admin";
import { subscribeAdmins, subscribeDepartments } from "@/lib/admin";
import { subscribeAuditLogs } from "@/lib/audit";
import { subscribeMembers } from "@/lib/members";
import { subscribeApplications } from "@/lib/applications";
import { subscribeEvents } from "@/lib/events";
import { subscribeAnnouncements } from "@/lib/announcements";
import { subscribePrayerRequests, subscribeBibleResources } from "@/lib/biblePrayer";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import AdminFormModal from "@/components/superadmin/AdminFormModal";

export default function SuperAdminDashboardPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [recentLogs, setRecentLogs] = useState<AuditLog[]>([]);
  const [totalMembers, setTotalMembers] = useState<number>(0);
  const [pendingApps, setPendingApps] = useState<number>(0);
  const [approvedApps, setApprovedApps] = useState<number>(0);
  const [rejectedApps, setRejectedApps] = useState<number>(0);
  const [eventsCount, setEventsCount] = useState<number>(0);
  const [announcementsCount, setAnnouncementsCount] = useState<number>(0);
  const [prayerItemsCount, setPrayerItemsCount] = useState<number>(0);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lockdownActive, setLockdownActive] = useState(false);

  useEffect(() => {
    // 1. Admins
    const unsubAdmins = subscribeAdmins((data) => setAdmins(data));

    // 2. Departments
    const unsubDepts = subscribeDepartments((data) => setDepartments(data));

    // 3. Audit Logs
    const unsubLogs = subscribeAuditLogs(6, (data) => setRecentLogs(data));

    // 4. Members
    const unsubMembers = subscribeMembers((members) => setTotalMembers(members.length));

    // 5. Applications
    const unsubApps = subscribeApplications((apps) => {
      setPendingApps(apps.filter((a) => a.status === "pending").length);
      setApprovedApps(apps.filter((a) => a.status === "approved").length);
      setRejectedApps(apps.filter((a) => a.status === "rejected").length);
    });

    // 6. Events
    const unsubEvents = subscribeEvents((evts) => setEventsCount(evts.length));

    // 7. Announcements
    const unsubAnnounce = subscribeAnnouncements((anns) => setAnnouncementsCount(anns.length));

    // 8. Prayers & Resources
    let pCount = 0;
    let rCount = 0;
    const unsubPrayers = subscribePrayerRequests((prayers) => {
      pCount = prayers.length;
      setPrayerItemsCount(pCount + rCount);
    });
    const unsubResources = subscribeBibleResources((resources) => {
      rCount = resources.length;
      setPrayerItemsCount(pCount + rCount);
    });

    return () => {
      unsubAdmins();
      unsubDepts();
      unsubLogs();
      unsubMembers();
      unsubApps();
      unsubEvents();
      unsubAnnounce();
      unsubPrayers();
      unsubResources();
    };
  }, []);

  const handleAdminCreated = (newAdmin: AdminUser) => {
    setAdmins((prev) => [newAdmin, ...prev]);
  };

  const totalApps = pendingApps + approvedApps + rejectedApps;
  const acceptanceRate = totalApps > 0 ? Math.round((approvedApps / totalApps) * 100) : 100;

  return (
    <div className="space-y-6 pb-12">
      {/* Governance & Root Access Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-secondary text-[10px] font-bold uppercase tracking-wider border border-secondary/20">
              Root Clearance
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="text-xs text-secondary font-medium">
              TLS 256-bit Secure • ACT Fellowship Network
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የሱፐር አድሚን ዋና መቆጣጠሪያ ማዕከል" : "Super Admin Command Center"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የካምፓስ ህብረቶች አጠቃላይ አስተዳደር፣ የፈቃዶች ቁጥጥር እና የቀጥታ ዳታ ክትትል"
              : "Full institutional governance, permission control, and live Firestore fellowship metrics."}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLockdownActive(!lockdownActive)}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
              lockdownActive
                ? "bg-rose-500 text-white border-rose-600 shadow-md"
                : "bg-surface-container-low hover:bg-error-container text-on-surface hover:text-error border-surface-container-high"
            }`}
          >
            <MdLockClock className="text-[16px]" />
            <span>{lockdownActive ? "Lockdown Enabled" : "System Lockdown"}</span>
          </button>

          <Link
            href="/superadmin/audit-logs"
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-semibold border border-surface-container-high transition-all"
          >
            <MdDownload className="text-[16px] text-secondary" />
            <span>{isAmh ? "የክትትል መዝገብ" : "Audit Export"}</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <MdPersonAdd className="text-[18px] text-secondary-fixed" />
            <span>{isAmh ? "+ አዲስ አስተዳዳሪ መድብ" : "+ Create New Admin"}</span>
          </button>
        </div>
      </div>

      {/* Recessed Scripture & Operational Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
            <MdVerified className="text-[22px]" />
          </div>
          <div>
            <p className="italic text-xs sm:text-sm font-serif text-on-surface">
              {isAmh
                ? "«ነገር ግን ሁሉ በአግባብና በሥርዓት ይሁን።»"
                : '"Let all things be done decently and in order."'}
            </p>
            <span className="text-[11px] text-on-surface-variant font-medium">
              1 Corinthians 14:40 • ACT Fellowship Academic Operations
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Live Firestore Subscriptions Active
          </span>
        </div>
      </div>

      {/* 10-Metric Comprehensive KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        {/* 1. Total Members */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "ጠቅላላ አባላት" : "Total Members"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <MdGroups className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{totalMembers}</div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
              <MdArrowUpward className="text-[13px]" />
              <span>Live directory count</span>
            </div>
          </div>
          <Link
            href="/superadmin/members"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            Manage Roster &rarr;
          </Link>
        </div>

        {/* 2. Pending Apps */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "ተጠባባቂ" : "Pending Apps"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary">
              <MdHourglassTop className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-secondary">{pendingApps}</div>
            {pendingApps > 0 ? (
              <span className="inline-block px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-[10px] font-bold">
                Review Required
              </span>
            ) : (
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                Up to date
              </span>
            )}
          </div>
          <Link
            href="/superadmin/applications"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            Review Intake &rarr;
          </Link>
        </div>

        {/* 3. Approved Apps */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "የጸደቁ" : "Approved Apps"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <MdHowToReg className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{approvedApps}</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
              {acceptanceRate}% Acceptance
            </div>
          </div>
          <div className="text-[10px] text-on-surface-variant">Inducted students</div>
        </div>

        {/* 4. Rejected Apps */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "ውድቅ የተደረጉ" : "Rejected Apps"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-error-container flex items-center justify-center text-error">
              <MdPersonOff className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{rejectedApps}</div>
            <div className="text-[11px] text-on-surface-variant font-medium mt-0.5">
              Declined submissions
            </div>
          </div>
          <div className="text-[10px] text-on-surface-variant">Archive logs</div>
        </div>

        {/* 5. Total Admins */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "አስተዳዳሪዎች" : "Total Admins"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <MdShield className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">
              {admins.length}
            </div>
            <div className="text-[11px] text-secondary font-semibold mt-0.5">
              Across {departments.length} faculties
            </div>
          </div>
          <Link
            href="/superadmin/admins"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            Manage Admins &rarr;
          </Link>
        </div>

        {/* 6. Departments */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "ክፍሎች" : "Departments"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface">
              <MdApartment className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">
              {departments.length}
            </div>
            <div className="text-[11px] text-on-surface-variant mt-0.5 truncate">
              Campus Fellowships
            </div>
          </div>
          <Link
            href="/superadmin/departments"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            View Faculties &rarr;
          </Link>
        </div>

        {/* 7. Events */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "መርሐግብራት" : "Events Published"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <MdCalendarMonth className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{eventsCount}</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
              Live in calendar
            </div>
          </div>
          <Link
            href="/superadmin/events"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            Event Calendar &rarr;
          </Link>
        </div>

        {/* 8. Announcements */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "ማስታወቂያዎች" : "Announcements"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface">
              <MdCampaign className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{announcementsCount}</div>
            <div className="text-[11px] text-on-surface-variant mt-0.5">
              Campus Bulletins
            </div>
          </div>
          <Link
            href="/superadmin/announcements"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            Bulletins Hub &rarr;
          </Link>
        </div>

        {/* 9. Bible & Prayer */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "ጸሎት እና ጥናት" : "Prayer & Scripture"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
              <MdMenuBook className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{prayerItemsCount}</div>
            <div className="text-[11px] text-on-surface-variant mt-0.5">
              Active resources
            </div>
          </div>
          <Link
            href="/superadmin/bible-prayer"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            Curate Texts &rarr;
          </Link>
        </div>

        {/* 10. Audit Events */}
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {isAmh ? "የክትትል መዝገብ" : "Audit Events"}
            </span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <MdVerifiedUser className="text-[16px]" />
            </div>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-on-surface">{recentLogs.length}</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
              Stream Active
            </div>
          </div>
          <Link
            href="/superadmin/audit-logs"
            className="text-[10px] text-secondary hover:underline font-semibold"
          >
            View Full Trail &rarr;
          </Link>
        </div>
      </div>

      {/* Main Grid: Management Shortcuts & Live Audit Log Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Quick Governance Shortcuts (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">
              {isAmh ? "የቁጥጥር ስራዎች" : "Core Governance Modules"}
            </h3>
            <span className="text-xs text-secondary font-semibold">
              Super Admin Unhindered Access
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/superadmin/admins"
              className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 hover:border-secondary/40 shadow-sm hover:shadow-md transition-all group flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-container text-secondary flex items-center justify-center shrink-0">
                <MdShield className="text-[20px]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors">
                    Admins & Roles
                  </h4>
                  <MdChevronRight className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Provision new admins, toggle active status, and audit permissions.
                </p>
              </div>
            </Link>

            <Link
              href="/superadmin/permissions"
              className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 hover:border-secondary/40 shadow-sm hover:shadow-md transition-all group flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                <MdLockPerson className="text-[20px]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors">
                    Permission Matrix
                  </h4>
                  <MdChevronRight className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Configure granular action capabilities and departmental scoping.
                </p>
              </div>
            </Link>

            <Link
              href="/superadmin/departments"
              className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 hover:border-secondary/40 shadow-sm hover:shadow-md transition-all group flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-surface shrink-0">
                <MdApartment className="text-[20px]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors">
                    Departments
                  </h4>
                  <MdChevronRight className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Manage CS, Business, Engineering, and Health chapters.
                </p>
              </div>
            </Link>

            <Link
              href="/superadmin/cms"
              className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 hover:border-secondary/40 shadow-sm hover:shadow-md transition-all group flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-surface shrink-0">
                <MdWeb className="text-[20px]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-secondary transition-colors">
                    Website CMS
                  </h4>
                  <MdChevronRight className="text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Update homepage hero, about statements, and media texts.
                </p>
              </div>
            </Link>
          </div>

          {/* Department Breakdown Bar */}
          <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Faculty Chapter Distribution
            </h4>
            <div className="space-y-2">
              {departments.length === 0 ? (
                <p className="text-xs text-on-surface-variant">No departments found in Firestore.</p>
              ) : (
                departments.slice(0, 4).map((d) => (
                  <div key={d.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-on-surface">{d.name}</span>
                      <span className="text-secondary font-bold">{d.memberCount || 0} members</span>
                    </div>
                    <div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-secondary h-full rounded-full"
                        style={{ width: `${Math.min(100, ((d.memberCount || 1) / (totalMembers || 1)) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Live Audit Log Stream (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-on-surface uppercase tracking-wider">
              {isAmh ? "የቀጥታ የክትትል መዝገብ" : "Security & Audit Stream"}
            </h3>
            <Link
              href="/superadmin/audit-logs"
              className="text-xs text-secondary hover:underline font-semibold"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 p-4 shadow-sm space-y-3">
            {recentLogs.length === 0 ? (
              <div className="py-8 text-center text-on-surface-variant">
                <MdVerifiedUser className="text-[32px] text-secondary mx-auto mb-2 opacity-40" />
                <p className="text-xs">No recent audit logs found in Firestore.</p>
              </div>
            ) : (
              recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high/50 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-on-surface truncate">
                      {log.actorName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container text-secondary text-[10px] font-bold uppercase">
                      {log.action}
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-[11px] leading-tight">
                    {log.details}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-on-surface-variant/70 pt-1">
                    <span className="font-mono">{log.module}</span>
                    <span>{new Date(log.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Admin Provisioning Modal */}
      <AdminFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        departments={departments}
        onAdminCreated={handleAdminCreated}
      />
    </div>
  );
}
