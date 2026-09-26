"use client";

import React, { useState } from "react";
import Link from "next/link";

interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  module: string;
  ip: string;
  status: "Success" | "Flagged" | "Notice";
}

const initialLogs: AuditLog[] = [
  {
    id: "LOG-9921",
    timestamp: "2 mins ago",
    actor: "Rev. Dr. Emmanuel Vance",
    action: "Updated Firestore Role Security Rules",
    module: "Governance",
    ip: "197.156.104.22",
    status: "Success",
  },
  {
    id: "LOG-9920",
    timestamp: "14 mins ago",
    actor: "Pastor Daniel K.",
    action: "Approved 4 Student Admissions (North Campus)",
    module: "Admissions",
    ip: "197.156.104.18",
    status: "Success",
  },
  {
    id: "LOG-9919",
    timestamp: "42 mins ago",
    actor: "Marcus Wright",
    action: "Exported CS Cell Roster (CSV)",
    module: "Directory",
    ip: "10.240.12.8",
    status: "Notice",
  },
  {
    id: "LOG-9918",
    timestamp: "1 hr ago",
    actor: "System Sentinel",
    action: "Automated Daily Database Snapshot Verified",
    module: "Database",
    ip: "Internal Vercel Worker",
    status: "Success",
  },
  {
    id: "LOG-9917",
    timestamp: "3 hrs ago",
    actor: "Unknown Guest",
    action: "Failed login attempt (3x threshold)",
    module: "Auth",
    ip: "185.220.101.5",
    status: "Flagged",
  },
];

export default function SuperAdminCommandCenterPage() {
  const [lockdownMode, setLockdownMode] = useState(false);
  const [logs] = useState<AuditLog[]>(initialLogs);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const triggerAction = (label: string) => {
    setActionNotice(label);
    setTimeout(() => {
      setActionNotice(null);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header & Root Access Badge */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-black uppercase tracking-wider">
              Root Level Control
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="text-xs font-semibold text-secondary">
              Session Secure • 256-bit TLS Enforced
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Super Admin Command Center
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl mt-1 leading-relaxed">
            Full system governance, automated database snapshots, telemetry monitoring, and security audit logs across all ACT chapters.
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 flex-wrap self-start lg:self-auto">
          <button
            onClick={() => setLockdownMode(!lockdownMode)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
              lockdownMode
                ? "bg-error text-white animate-pulse"
                : "bg-surface-container hover:bg-error-container hover:text-error text-on-surface"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {lockdownMode ? "lock_open" : "lock_clock"}
            </span>
            <span>{lockdownMode ? "Release Lockdown" : "Emergency Lockdown"}</span>
          </button>

          <button
            onClick={() => triggerAction("Full telemetry and security audit log exported to CSV.")}
            className="px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Export Audit Log</span>
          </button>

          <Link
            href="/admin/administrators"
            className="px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            <span>Provision Staff</span>
          </Link>
        </div>
      </div>

      {actionNotice && (
        <div className="p-4 rounded-2xl bg-tertiary-fixed/30 border border-tertiary-container/30 text-on-tertiary-container text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span>{actionNotice}</span>
        </div>
      )}

      {lockdownMode && (
        <div className="p-4 rounded-2xl bg-error text-white text-xs font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[24px]">gpp_maybe</span>
            <span>EMERGENCY LOCKDOWN ACTIVE: Public intake and admissions portals are temporarily paused.</span>
          </div>
          <button
            onClick={() => setLockdownMode(false)}
            className="px-3 py-1 rounded-lg bg-white text-error font-bold text-xs"
          >
            Deactivate
          </button>
        </div>
      )}

      {/* Recessed Devotional Affirmation Banner */}
      <div className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/60 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-surface-container flex items-center justify-center text-secondary shrink-0">
            <span className="material-symbols-outlined text-[20px]">verified</span>
          </div>
          <div>
            <p className="font-editorial-quote text-xs italic text-on-surface">
              &ldquo;Let all things be done decently and in order.&rdquo;
            </p>
            <span className="text-[10px] text-on-surface-variant font-bold">
              1 Corinthians 14:40 • Fall Semester Academic Operations
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto text-xs font-semibold text-on-tertiary-container">
          <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-ping"></span>
          <span>Edge Clusters Healthy</span>
        </div>
      </div>

      {/* 8-Metric Bento KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
            <span>Total Members</span>
            <span className="material-symbols-outlined text-[18px]">groups</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">842</div>
            <span className="text-[11px] text-on-tertiary-container font-semibold">+14% this month</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-secondary/40 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-secondary text-[11px] font-bold uppercase tracking-wider">
            <span>Pending Review</span>
            <span className="material-symbols-outlined text-[18px]">hourglass_top</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-secondary">38</div>
            <span className="text-[11px] text-secondary font-semibold">Priority verification</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
            <span>Approved Apps</span>
            <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-surface">792</div>
            <span className="text-[11px] text-on-tertiary-container font-semibold">94.8% Acceptance</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
            <span>DB Latency</span>
            <span className="material-symbols-outlined text-[18px]">speed</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-on-tertiary-container">18ms</div>
            <span className="text-[11px] text-on-surface-variant">p99 response time</span>
          </div>
        </div>
      </div>

      {/* Main Command Center: Security Telemetry & Maintenance Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Security Audit Log Stream */}
        <div className="lg:col-span-8 bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  security
                </span>
                <h3 className="text-base font-bold text-on-surface">
                  Real-Time Security &amp; Audit Logs
                </h3>
              </div>
              <span className="text-xs text-on-surface-variant">Encrypted append-only log</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-surface-container-high text-on-surface-variant uppercase tracking-wider font-semibold">
                    <th className="pb-3">Actor / Principal</th>
                    <th className="pb-3">Action Description</th>
                    <th className="pb-3">Module</th>
                    <th className="pb-3">Origin IP</th>
                    <th className="pb-3 text-right">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high/40">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-surface-container-low/40">
                      <td className="py-3 font-semibold text-on-surface">
                        {log.actor}
                        <div className="text-[10px] text-on-surface-variant font-normal">
                          {log.timestamp}
                        </div>
                      </td>
                      <td className="py-3 text-on-surface-variant">{log.action}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface text-[10px] font-bold">
                          {log.module}
                        </span>
                      </td>
                      <td className="py-3 font-mono text-[11px] text-on-surface-variant">{log.ip}</td>
                      <td className="py-3 text-right">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            log.status === "Success"
                              ? "bg-tertiary-fixed text-on-tertiary-fixed"
                              : log.status === "Flagged"
                              ? "bg-error-container text-error"
                              : "bg-surface-container text-on-surface-variant"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-surface-container-high/60 mt-4 flex items-center justify-between text-xs text-on-surface-variant">
            <span>Audit logs retained for 365 days per security policy</span>
            <button
              onClick={() => triggerAction("Live log stream updated.")}
              className="font-semibold text-secondary hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">refresh</span>
              Refresh Live Feed
            </button>
          </div>
        </div>

        {/* Operational System Actions */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container-high/60 shadow-xs">
            <h3 className="text-base font-bold text-on-surface mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-secondary">
                settings_suggest
              </span>
              System Maintenance Tools
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-on-surface block">Flush Edge Cache</span>
                  <span className="text-[11px] text-on-surface-variant">Purge stale CDN assets</span>
                </div>
                <button
                  onClick={() => triggerAction("Edge CDN cache successfully purged.")}
                  className="px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface"
                >
                  Purge
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-on-surface block">Trigger DB Snapshot</span>
                  <span className="text-[11px] text-on-surface-variant">Manual backup snapshot</span>
                </div>
                <button
                  onClick={() => triggerAction("Manual database backup snapshot initiated.")}
                  className="px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface"
                >
                  Snapshot
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-on-surface block">Re-index Search</span>
                  <span className="text-[11px] text-on-surface-variant">Update member fulltext index</span>
                </div>
                <button
                  onClick={() => triggerAction("Member and applicant search indices updated.")}
                  className="px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface"
                >
                  Re-index
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface-container-low border border-surface-container-high/50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-on-surface block">Rotate Session Secret</span>
                  <span className="text-[11px] text-on-surface-variant">Invalidate old auth tokens</span>
                </div>
                <button
                  onClick={() => triggerAction("Security tokens and session secrets rotated.")}
                  className="px-3 py-1.5 rounded-xl bg-surface-container hover:bg-error-container hover:text-error text-xs font-semibold text-on-surface"
                >
                  Rotate
                </button>
              </div>
            </div>
          </div>

          {/* Quick Health Summary */}
          <div className="p-5 rounded-3xl bg-surface-container-low border border-surface-container-high/60 shadow-xs flex flex-col gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
              Deployment Architecture
            </span>
            <div className="text-xs space-y-1.5 text-on-surface">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Framework:</span>
                <span className="font-mono font-semibold">Next.js 16 (Turbopack)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Design System:</span>
                <span className="font-semibold text-secondary">Lumina Fellowship</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Environment:</span>
                <span className="font-semibold text-on-tertiary-container">Production Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
