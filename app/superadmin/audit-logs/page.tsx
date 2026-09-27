"use client";

import React, { useState, useEffect } from "react";
import {
  MdVerifiedUser,
  MdDownload,
  MdSearch,
  MdFilterList,
  MdSecurity,
  MdShield,
} from "react-icons/md";
import { AuditLog } from "@/types/admin";
import { subscribeAuditLogs } from "@/lib/audit";
import { useLanguage } from "@/lib/context/LanguageContext";

export default function SuperAdminAuditLogsPage() {
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterModule, setFilterModule] = useState("all");
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    const unsub = subscribeAuditLogs(100, (data) => {
      setLogs(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleExportCSV = () => {
    if (logs.length === 0) return;
    const headers = ["Timestamp", "Actor Name", "Actor Email", "Role", "Action", "Module", "Target ID", "Details"];
    const rows = logs.map((l) => [
      `"${l.timestamp}"`,
      `"${l.actorName}"`,
      `"${l.actorEmail}"`,
      `"${l.actorRole}"`,
      `"${l.action}"`,
      `"${l.module}"`,
      `"${l.targetId || ""}"`,
      `"${l.details.replace(/"/g, '""')}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `act_fellowship_audit_log_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredLogs = logs.filter((l) => {
    const matchesSearch =
      l.actorName.toLowerCase().includes(search.toLowerCase()) ||
      l.actorEmail.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase());

    const matchesModule = filterModule === "all" || l.module === filterModule;
    const matchesRole = filterRole === "all" || l.actorRole === filterRole;

    return matchesSearch && matchesModule && matchesRole;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Governance & Access</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Audit Logs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የደህንነት እና ክትትል መዝገብ" : "Security & Governance Audit Trail"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የአስተዳዳሪዎች እንቅስቃሴዎች፣ የፈቃዶች ለውጦች እና የስርዓት ደህንነት ክስተቶች መዝገብ"
              : "Immutable records of administrative operations, policy changes, and login verifications."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface border border-surface-container-high text-xs font-bold transition-all shadow-sm self-start sm:self-auto"
        >
          <MdDownload className="text-[18px] text-secondary" />
          <span>{isAmh ? "መዝገቡን በCSV አውርድ" : "Export Audit Trail (CSV)"}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by actor, email, action or details..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <MdFilterList className="text-secondary text-[16px]" />
            <select
              value={filterModule}
              onChange={(e) => setFilterModule(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Modules</option>
              <option value="permissions">Permissions</option>
              <option value="admins">Admins</option>
              <option value="applications">Applications</option>
              <option value="departments">Departments</option>
              <option value="auth">Authentication</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Roles</option>
              <option value="superadmin">Super Admin Only</option>
              <option value="admin">Admins Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low border-b border-surface-container-high/60 text-on-surface-variant uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">Operation Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-on-surface-variant">
                    <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <span>Streaming audit trail from Firestore...</span>
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-on-surface-variant">
                    <MdSecurity className="text-[36px] text-secondary mx-auto mb-2 opacity-50" />
                    <p className="font-semibold text-xs">No audit logs recorded matching your criteria.</p>
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3 px-4 whitespace-nowrap text-on-surface-variant font-mono text-[11px]">
                      {new Date(log.timestamp).toLocaleString([], {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="font-bold text-on-surface block">{log.actorName}</span>
                      <span className="text-[10px] text-on-surface-variant">{log.actorEmail}</span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          log.actorRole === "superadmin"
                            ? "bg-primary-container text-secondary"
                            : "bg-surface-container text-on-surface-variant"
                        }`}
                      >
                        {log.actorRole === "superadmin" ? (
                          <MdSecurity className="text-[12px]" />
                        ) : (
                          <MdShield className="text-[12px]" />
                        )}
                        <span>{log.actorRole}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-mono font-bold text-secondary text-[11px]">
                      {log.action}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface text-[10px] uppercase font-bold">
                        {log.module}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-on-surface-variant text-xs">
                      {log.details}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
