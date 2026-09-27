"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MdShield,
  MdDomain,
  MdHourglassTop,
  MdGroups,
  MdCalendarMonth,
  MdCampaign,
  MdHowToReg,
  MdPersonOff,
  MdArrowForward,
  MdCheckCircle,
  MdClose,
  MdLockPerson,
  MdSecurity,
  MdInfo,
} from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule, hasPermission } from "@/lib/permissions";
import RoleBadge from "@/components/admin/RoleBadge";
import PermissionGuard from "@/components/admin/PermissionGuard";
import {
  Application,
  subscribeApplications,
  updateApplicationStatus,
} from "@/lib/applications";
import { subscribeMembers, createMember } from "@/lib/members";
import { subscribeEvents } from "@/lib/events";
import { subscribeAnnouncements } from "@/lib/announcements";
import { logAuditEvent } from "@/lib/audit";

export default function AdminDashboardPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [applications, setApplications] = useState<Application[]>([]);
  const [membersCount, setMembersCount] = useState<number>(0);
  const [eventsCount, setEventsCount] = useState<number>(0);
  const [announcementsCount, setAnnouncementsCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const hasApps = canAccessModule(adminUser, "applications");
  const hasMembers = canAccessModule(adminUser, "members");
  const hasEvents = canAccessModule(adminUser, "events");
  const hasAnnouncements = canAccessModule(adminUser, "announcements");

  useEffect(() => {
    // 1. Applications
    const unsubApps = subscribeApplications((data) => {
      // Scope to admin department if scoped
      if (adminUser?.isDepartmentScoped && adminUser?.departmentName) {
        setApplications(
          data.filter(
            (a) =>
              a.department?.toLowerCase() === adminUser.departmentName?.toLowerCase()
          )
        );
      } else {
        setApplications(data);
      }
      setLoading(false);
    });

    // 2. Members
    const unsubMembers = subscribeMembers((data) => {
      if (adminUser?.isDepartmentScoped && adminUser?.departmentName) {
        const filtered = data.filter(
          (m) =>
            m.department?.toLowerCase() === adminUser.departmentName?.toLowerCase()
        );
        setMembersCount(filtered.length);
      } else {
        setMembersCount(data.length);
      }
    });

    // 3. Events
    const unsubEvents = subscribeEvents((data) => {
      setEventsCount(data.length);
    });

    // 4. Announcements
    const unsubAnnounce = subscribeAnnouncements((data) => {
      setAnnouncementsCount(data.length);
    });

    return () => {
      unsubApps();
      unsubMembers();
      unsubEvents();
      unsubAnnounce();
    };
  }, [adminUser]);

  const handleDecision = async (
    app: Application,
    newStatus: "approved" | "rejected"
  ) => {
    try {
      await updateApplicationStatus(
        app.id,
        newStatus,
        adminUser?.email || "admin@actfellowship.campus.edu"
      );

      // If approved, automatically induct applicant into Members directory
      if (newStatus === "approved") {
        await createMember({
          name: app.fullName || app.name,
          email: app.email,
          phone: app.phone,
          campus: app.campus || "Main Campus",
          department: app.department,
          year: app.year || app.yearOfStudy || "Year 1",
          ministryTeam: "General Member",
          cellGroup: "Alpha Fellowship Group",
          telegram: app.telegram || "",
          role: "Member",
          attendancePct: 100,
          status: "Active",
          joinedDate: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        });
      }

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: newStatus === "approved" ? "APPROVE_APPLICATION" : "REJECT_APPLICATION",
          module: "applications",
          targetId: app.id,
          details: `${adminUser.displayName} marked ${app.fullName || app.name}'s application as ${newStatus}${
            newStatus === "approved" ? " and inducted into members directory" : ""
          }.`,
        });
      }

      setNotice(`Application for ${app.fullName || app.name} has been ${newStatus}.`);
      setTimeout(() => setNotice(null), 3500);
    } catch (err) {
      console.error("Failed to update application decision:", err);
      alert("Failed to update application in Firestore.");
    }
  };

  const pendingApps = applications.filter((a) => a.status === "pending");
  const recentApplicants = applications.slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      {/* Super Admin Switch Banner (if Super Admin is viewing this page) */}
      {adminUser?.role === "superadmin" && (
        <div className="p-3.5 rounded-2xl bg-primary-container text-on-primary border border-secondary/30 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5 text-xs">
            <MdSecurity className="text-secondary text-[20px]" />
            <span>
              <strong>Super Administrator Notice:</strong> You are currently viewing the Standard Admin interface. You have root clearance to all modules.
            </span>
          </div>
          <Link
            href="/superadmin"
            className="px-3 py-1.5 rounded-xl bg-secondary-fixed text-on-secondary-fixed font-bold text-xs hover:bg-secondary transition-colors whitespace-nowrap"
          >
            Open Super Admin Console &rarr;
          </Link>
        </div>
      )}

      {/* Header and Scope Cluster */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <RoleBadge role={adminUser?.role || "admin"} size="sm" />
            <span className="text-xs text-on-surface-variant font-medium">
              Live Firestore Session • Clearance Tier-2
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የአስተዳዳሪ ማዕከል" : "Administrator Management Console"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? `እንኳን ደህና መጡ ${adminUser?.displayName || "አስተዳዳሪ"}። የተመደቡበት የሥራ ዘርፍ የቀጥታ ዳታ።`
              : `Welcome back, ${adminUser?.displayName || "Administrator"}. Real-time statistics from Firestore.`}
          </p>
        </div>

        {/* Scope Pill */}
        {adminUser?.departmentName && (
          <div className="px-4 py-2.5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/80 shadow-xs flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
              <MdDomain className="text-[18px]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                Assigned Purview
              </span>
              <span className="text-xs font-bold text-on-surface">
                {adminUser.departmentName}
              </span>
            </div>
          </div>
        )}
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Permission-Aware KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Applications (if permitted) */}
        {hasApps && (
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Pending Intake Apps
              </span>
              <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                <MdHourglassTop className="text-[18px]" />
              </div>
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-secondary">{pendingApps.length}</div>
              <span className="text-xs text-on-surface-variant">
                In {adminUser?.departmentName || "Fellowship"}
              </span>
            </div>
            <Link
              href="/admin/applications"
              className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1"
            >
              <span>Review Applicants</span>
              <MdArrowForward className="text-[14px]" />
            </Link>
          </div>
        )}

        {/* KPI 2: Members (if permitted) */}
        {hasMembers && (
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Enrolled Members
              </span>
              <div className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                <MdGroups className="text-[18px]" />
              </div>
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-on-surface">{membersCount}</div>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                Active students
              </span>
            </div>
            <Link
              href="/admin/members"
              className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1"
            >
              <span>Directory</span>
              <MdArrowForward className="text-[14px]" />
            </Link>
          </div>
        )}

        {/* KPI 3: Events (if permitted) */}
        {hasEvents && (
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Upcoming Events
              </span>
              <div className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center text-on-surface">
                <MdCalendarMonth className="text-[18px]" />
              </div>
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-on-surface">{eventsCount}</div>
              <span className="text-xs text-on-surface-variant">
                Published & Scheduled
              </span>
            </div>
            <Link
              href="/admin/events"
              className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1"
            >
              <span>Manage Events</span>
              <MdArrowForward className="text-[14px]" />
            </Link>
          </div>
        )}

        {/* KPI 4: Announcements (if permitted) */}
        {hasAnnouncements && (
          <div className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Active Bulletins
              </span>
              <div className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                <MdCampaign className="text-[18px]" />
              </div>
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-on-surface">{announcementsCount}</div>
              <span className="text-xs text-on-surface-variant">
                Broadcasted
              </span>
            </div>
            <Link
              href="/admin/announcements"
              className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1"
            >
              <span>Bulletins</span>
              <MdArrowForward className="text-[14px]" />
            </Link>
          </div>
        )}
      </div>

      {/* Main Section: Quick Actions & Recent Applicants Review */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Applicant Review (if permitted) */}
        <div className="lg:col-span-8 space-y-4">
          {hasApps ? (
            <div className="p-5 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-on-surface">
                    {isAmh ? "የቅርብ ጊዜ ማመልከቻዎች" : "Recent Intake Applications"}
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Live student registrations streaming from Firestore.
                  </p>
                </div>
                <Link
                  href="/admin/applications"
                  className="text-xs font-bold text-secondary hover:underline"
                >
                  View All &rarr;
                </Link>
              </div>

              {loading ? (
                <div className="py-8 text-center text-on-surface-variant">
                  <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                  <span className="text-xs">Loading applicants...</span>
                </div>
              ) : recentApplicants.length === 0 ? (
                <div className="py-8 text-center text-on-surface-variant">
                  <MdHourglassTop className="text-[32px] text-secondary mx-auto mb-2 opacity-50" />
                  <p className="text-xs font-semibold">No applications received yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-surface-container-high/40">
                  {recentApplicants.map((app) => (
                    <div
                      key={app.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-on-surface">{app.fullName || app.name}</div>
                        <div className="text-on-surface-variant text-[11px]">
                          {app.department} ({app.year || app.yearOfStudy}) • {new Date(app.createdAt).toLocaleDateString([], { month: "short", day: "numeric" })}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            app.status === "approved"
                              ? "bg-emerald-500/10 text-emerald-600"
                              : app.status === "rejected"
                              ? "bg-rose-500/10 text-rose-600"
                              : "bg-secondary/15 text-secondary"
                          }`}
                        >
                          {app.status}
                        </span>

                        {app.status === "pending" && (
                          <div className="flex items-center gap-1.5 ml-2">
                            <PermissionGuard module="applications" action="approve">
                              <button
                                type="button"
                                onClick={() => handleDecision(app, "approved")}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold text-[11px] hover:bg-emerald-700 transition-colors cursor-pointer"
                              >
                                Approve
                              </button>
                            </PermissionGuard>
                            <PermissionGuard module="applications" action="reject">
                              <button
                                type="button"
                                onClick={() => handleDecision(app, "rejected")}
                                className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 font-semibold text-[11px] hover:bg-rose-500/20 transition-colors cursor-pointer"
                              >
                                Reject
                              </button>
                            </PermissionGuard>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm text-center">
              <MdInfo className="text-[32px] text-secondary mx-auto mb-2" />
              <h3 className="font-bold text-on-surface text-sm">
                No Applications Clearance
              </h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-1">
                Your administrator account is not assigned to student admissions intake. Please contact the Super Administrator if you need this capability.
              </p>
            </div>
          )}
        </div>

        {/* Right: Active Role & Capabilities Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Your Clearance Profile
            </h4>

            <div className="p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/50 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Account:</span>
                <span className="font-bold text-on-surface">{adminUser?.displayName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Faculty Scope:</span>
                <span className="font-semibold text-secondary">
                  {adminUser?.departmentName || "All"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Role Type:</span>
                <span className="uppercase text-[10px] font-bold">
                  {adminUser?.role}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              Your navigation menu only displays modules granted in your permission profile. Unauthorized URL paths are strictly guarded.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
