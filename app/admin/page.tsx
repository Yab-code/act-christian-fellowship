"use client";

import React, { useState } from "react";
import Link from "next/link";

interface RecentApplicant {
  id: string;
  name: string;
  department: string;
  year: string;
  campus: string;
  appliedDate: string;
  status: "Pending" | "Approved" | "Rejected";
}

export default function AdminDashboardPage() {
  const [broadcastSent, setBroadcastSent] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);

  const [applicants, setApplicants] = useState<RecentApplicant[]>([
    {
      id: "APP-1029",
      name: "Maya Tesfaye",
      department: "Computer Science",
      year: "Year 1",
      campus: "North Campus",
      appliedDate: "10 mins ago",
      status: "Pending",
    },
    {
      id: "APP-1028",
      name: "Yared Bekele",
      department: "Business & Econ",
      year: "Year 2",
      campus: "Downtown Campus",
      appliedDate: "1 hour ago",
      status: "Pending",
    },
    {
      id: "APP-1027",
      name: "Selamawit Girma",
      department: "Medicine & Health",
      year: "Year 1",
      campus: "West Science Center",
      appliedDate: "3 hours ago",
      status: "Pending",
    },
    {
      id: "APP-1026",
      name: "Dawit Alemu",
      department: "Civil Engineering",
      year: "Year 3",
      campus: "North Campus",
      appliedDate: "5 hours ago",
      status: "Approved",
    },
  ]);

  const handleStatusChange = (id: string, newStatus: "Approved" | "Rejected") => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    setBroadcastSent(true);
    setTimeout(() => {
      setBroadcastSent(false);
      setShowBroadcastModal(false);
      setBroadcastMessage("");
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Executive Header Section */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              Welcome back, Pastor Daniel
            </h1>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              Super Admin
            </span>
          </div>

          <div className="flex items-center gap-2 text-on-surface-variant text-xs flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-tertiary-container font-semibold">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
              Firebase Live Sync Active
            </span>
            <span>•</span>
            <span>Latency: 14ms</span>
            <span>•</span>
            <span className="text-secondary font-semibold">Academic Year 2025–2026</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowBroadcastModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-all shadow-xs"
          >
            <span className="material-symbols-outlined text-[18px]">campaign</span>
            <span>Publish Broadcast</span>
          </button>
          <Link
            href="/admin/applications"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">assignment_ind</span>
            <span>Review Applications (14)</span>
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>New Event</span>
          </Link>
        </div>
      </div>

      {/* 6 Key Stat Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Total Apps */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Total Apps
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">badge</span>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">348</div>
            <div className="flex items-center gap-1 text-[11px] text-on-tertiary-container font-semibold mt-0.5">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>+18% term</span>
            </div>
          </div>
        </div>

        {/* Pending Apps */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-secondary/40 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
              Pending Apps
            </span>
            <div className="w-7 h-7 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[16px]">hourglass_top</span>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-secondary">14</div>
            <div className="text-[11px] text-secondary font-semibold mt-0.5">
              Action required
            </div>
          </div>
        </div>

        {/* Active Members */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Active Members
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">group</span>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">284</div>
            <div className="flex items-center gap-1 text-[11px] text-on-tertiary-container font-semibold mt-0.5">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>+12% retention</span>
            </div>
          </div>
        </div>

        {/* Events Next */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Events Next
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">event</span>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">3</div>
            <div className="text-[11px] text-on-surface-variant font-medium mt-0.5">
              This coming week
            </div>
          </div>
        </div>

        {/* Prayer Wall */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Prayer Wall
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">volunteer_activism</span>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">24</div>
            <div className="text-[11px] text-secondary font-semibold mt-0.5">
              Active petitions
            </div>
          </div>
        </div>

        {/* Campus Chapters */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Chapters
            </span>
            <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px]">school</span>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">8</div>
            <div className="text-[11px] text-on-surface-variant font-medium mt-0.5">
              Campus units
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Application Queue + Operational Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Recent Applications Queue */}
        <div className="lg:col-span-8 bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  assignment_ind
                </span>
                <h3 className="text-lg font-bold text-on-surface">
                  Pending Applicant Review Queue
                </h3>
              </div>
              <Link
                href="/admin/applications"
                className="text-xs font-bold text-secondary hover:underline"
              >
                View All (14) →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-surface-container-high text-on-surface-variant uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Student Name</th>
                    <th className="pb-3 font-semibold">Faculty / Year</th>
                    <th className="pb-3 font-semibold">Campus</th>
                    <th className="pb-3 font-semibold">Applied</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high/40">
                  {applicants.map((app) => (
                    <tr key={app.id} className="hover:bg-surface-container-low/40">
                      <td className="py-3">
                        <div className="font-bold text-on-surface">{app.name}</div>
                        <span className="text-[10px] text-on-surface-variant font-mono">{app.id}</span>
                      </td>
                      <td className="py-3">
                        <span className="font-medium text-on-surface">{app.department}</span>
                        <div className="text-[11px] text-on-surface-variant">{app.year}</div>
                      </td>
                      <td className="py-3 text-on-surface-variant">{app.campus}</td>
                      <td className="py-3 text-on-surface-variant">{app.appliedDate}</td>
                      <td className="py-3 text-right">
                        {app.status === "Pending" ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              onClick={() => handleStatusChange(app.id, "Approved")}
                              title="Approve & Send Welcome"
                              className="px-2.5 py-1 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed font-bold text-[11px] hover:opacity-90 transition-opacity"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleStatusChange(app.id, "Rejected")}
                              title="Decline"
                              className="px-2 py-1 rounded-lg bg-surface-container hover:bg-error-container hover:text-on-error-container text-on-surface-variant text-[11px] transition-colors"
                            >
                              Decline
                            </button>
                          </div>
                        ) : (
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              app.status === "Approved"
                                ? "bg-on-tertiary-container/10 text-on-tertiary-container"
                                : "bg-error-container/40 text-error"
                            }`}
                          >
                            {app.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-surface-container-high/60 mt-4 flex items-center justify-between text-xs text-on-surface-variant">
            <span>Automatic Telegram onboarding triggers upon approval</span>
            <Link href="/admin/applications" className="font-semibold text-secondary hover:underline">
              Manage Batches →
            </Link>
          </div>
        </div>

        {/* Right Column: Ministry Quick Hub */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Quick Actions Card */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs">
            <h3 className="text-base font-bold text-on-surface mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-secondary">tune</span>
              Management Shortcuts
            </h3>
            <div className="flex flex-col gap-2 text-xs">
              <Link
                href="/admin/members"
                className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary">groups</span>
                  <span className="font-semibold text-on-surface">Member Directory</span>
                </div>
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                  chevron_right
                </span>
              </Link>

              <Link
                href="/admin/administrators"
                className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    admin_panel_settings
                  </span>
                  <span className="font-semibold text-on-surface">Administrator Provisioning</span>
                </div>
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                  chevron_right
                </span>
              </Link>

              <Link
                href="/admin/permissions"
                className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary">lock_person</span>
                  <span className="font-semibold text-on-surface">Permission Matrix</span>
                </div>
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                  chevron_right
                </span>
              </Link>

              <Link
                href="/admin/super-admin"
                className="p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-secondary">security</span>
                  <span className="font-semibold text-on-surface">Super Admin Command Center</span>
                </div>
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                  chevron_right
                </span>
              </Link>
            </div>
          </div>

          {/* Scripture Affirmation Banner */}
          <div className="p-5 rounded-3xl bg-surface-container-low border border-surface-container-high/60 shadow-xs flex flex-col gap-2">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">menu_book</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">Leadership Devotional</span>
            </div>
            <p className="font-editorial-quote text-xs italic text-on-surface leading-relaxed">
              &ldquo;Shepherd the flock of God that is among you, exercising oversight, not under compulsion,
              but willingly, as God would have you.&rdquo;
            </p>
            <span className="text-[10px] text-on-surface-variant font-bold">— 1 Peter 5:2</span>
          </div>
        </div>
      </div>

      {/* Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-surface-container-lowest rounded-3xl p-6 max-w-md w-full border border-surface-container-high shadow-2xl relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-secondary">campaign</span>
                Publish Fellowship Broadcast
              </h3>
              <button
                onClick={() => setShowBroadcastModal(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {broadcastSent ? (
              <div className="py-6 text-center text-xs text-on-tertiary-container font-semibold flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
                <span>Broadcast dispatched to Telegram &amp; Mobile push channels!</span>
              </div>
            ) : (
              <form onSubmit={handleSendBroadcast} className="space-y-3">
                <p className="text-xs text-on-surface-variant">
                  Dispatches an urgent announcement to all 640+ students on the official @ACT_FELLOW channel.
                </p>
                <div>
                  <textarea
                    rows={4}
                    required
                    value={broadcastMessage}
                    onChange={(e) => setBroadcastMessage(e.target.value)}
                    placeholder="e.g. Friendly reminder: Midweek prayer quad gathering starts in 30 mins at Central Chapel!"
                    className="w-full p-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBroadcastModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-secondary text-on-secondary font-bold text-xs hover:bg-secondary-container hover:text-on-secondary-container shadow-xs"
                  >
                    Send to Telegram
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
