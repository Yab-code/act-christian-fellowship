"use client";

import React, { useState } from "react";
import {
  MdAssignment,
  MdCheckCircle,
  MdCancel,
  MdHourglassTop,
  MdSearch,
  MdDownload,
  MdFilterList,
  MdVisibility,
} from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { logAuditEvent } from "@/lib/audit";
import {
  subscribeApplications,
  updateApplicationStatus,
  type Application,
} from "@/lib/applications";
import { createMember } from "@/lib/members";

export default function SuperAdminApplicationsPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDept, setFilterDept] = useState("all");
  const [selectedApplicant, setSelectedApplicant] = useState<Application | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  React.useEffect(() => {
    const unsub = subscribeApplications((apps) => {
      setApplications(apps);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: "approved" | "rejected") => {
    if (!adminUser) return;
    const target = applications.find((a) => a.id === id);
    if (!target) return;

    try {
      await updateApplicationStatus(id, newStatus, adminUser.email);

      if (newStatus === "approved") {
        await createMember({
          name: target.fullName || target.name,
          email: target.email,
          phone: target.phone,
          department: target.department,
          year: target.year,
          ministryTeam: "General",
          joinedDate: new Date().toLocaleDateString(),
          status: "active",
        });
      }

      if (selectedApplicant && selectedApplicant.id === id) {
        setSelectedApplicant({ ...selectedApplicant, status: newStatus });
      }

      await logAuditEvent({
        actorUid: adminUser.uid,
        actorEmail: adminUser.email,
        actorName: adminUser.displayName,
        actorRole: adminUser.role,
        action: newStatus === "approved" ? "APPROVE_APPLICATION" : "REJECT_APPLICATION",
        module: "applications",
        targetId: id,
        details: `${newStatus === "approved" ? "Approved" : "Rejected"} fellowship application for ${target.name} (${target.department}).`,
      });

      setNotice(`Application ${target.name} marked as ${newStatus.toUpperCase()}.`);
      setTimeout(() => setNotice(null), 3500);
    } catch (err) {
      console.error("Error updating application:", err);
      alert("Failed to update application status.");
    }
  };

  const filtered = applications.filter((app) => {
    const nameMatch = (app.fullName || app.name || "").toLowerCase().includes(search.toLowerCase());
    const emailMatch = (app.email || "").toLowerCase().includes(search.toLowerCase());
    const deptMatch = (app.department || "").toLowerCase().includes(search.toLowerCase());
    const matchesSearch = nameMatch || emailMatch || deptMatch;

    const matchesStatus = filterStatus === "all" || app.status === filterStatus;
    const matchesDept = filterDept === "all" || app.department === filterDept;

    return matchesSearch && matchesStatus && matchesDept;
  });

  const pendingCount = applications.filter((a) => a.status === "pending").length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Fellowship Directory</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Applications</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የተማሪዎች አባልነት ማመልከቻዎች" : "Student Intake Applications"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የአዳዲስ ተማሪዎች ማመልከቻዎችን ይገምግሙ፣ ያጽድቁ ወይም ውድቅ ያድርጉ።"
              : "Review admissions, evaluate testimonies, and induct new collegiate fellowship members."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-secondary/15 text-secondary text-xs font-bold">
            {pendingCount} Pending Review
          </span>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Filters */}
      <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applicants by name, email, or dept..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <MdFilterList className="text-secondary text-[16px]" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Business & Economics">Business & Economics</option>
              <option value="Engineering">Engineering</option>
              <option value="Health Sciences">Health Sciences</option>
              <option value="Arts & Media">Arts & Media</option>
            </select>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low border-b border-surface-container-high/60 text-on-surface-variant uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Department & Year</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Decisions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-on-surface-variant animate-pulse">
                    Loading student intake applications from Firestore...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-on-surface-variant">
                    No applications found matching your criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((app) => (
                <tr key={app.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-on-surface">{app.name}</div>
                    <div className="text-[11px] text-on-surface-variant">{app.email}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-on-surface">{app.department}</div>
                    <div className="text-[10px] text-on-surface-variant">{app.year}</div>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    {app.appliedDate}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        app.status === "approved"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : app.status === "rejected"
                          ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                          : "bg-secondary/15 text-secondary"
                      }`}
                    >
                      {app.status === "pending" && <MdHourglassTop className="text-[12px]" />}
                      {app.status === "approved" && <MdCheckCircle className="text-[12px]" />}
                      {app.status === "rejected" && <MdCancel className="text-[12px]" />}
                      <span>{app.status}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedApplicant(app)}
                        className="px-2.5 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-semibold text-[11px] border border-surface-container-high transition-colors"
                      >
                        Review
                      </button>

                      {app.status === "pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleUpdateStatus(app.id, "approved")}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 font-semibold text-[11px] transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdateStatus(app.id, "rejected")}
                            className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 font-semibold text-[11px] transition-colors"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedApplicant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedApplicant(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-lg bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
              <h3 className="text-base font-bold text-on-surface">
                Applicant Intake Review ({selectedApplicant.id})
              </h3>
              <button
                type="button"
                onClick={() => setSelectedApplicant(null)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                <div>
                  <div className="font-bold text-sm text-on-surface">
                    {selectedApplicant.name}
                  </div>
                  <div className="text-on-surface-variant">
                    {selectedApplicant.email} • {selectedApplicant.phone}
                  </div>
                </div>
                <div className="text-right font-semibold text-secondary">
                  {selectedApplicant.department} ({selectedApplicant.year})
                </div>
              </div>

              <div>
                <span className="font-bold text-on-surface block mb-1">
                  Faith Journey & Testimony:
                </span>
                <p className="p-3 rounded-xl bg-surface-container-low text-on-surface-variant leading-relaxed">
                  "{selectedApplicant.testimony}"
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-surface-container-high flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleUpdateStatus(selectedApplicant.id, "rejected")}
                className="px-4 py-2 rounded-xl text-rose-600 hover:bg-rose-500/10 font-bold text-xs"
              >
                Reject Intake
              </button>
              <button
                type="button"
                onClick={() => handleUpdateStatus(selectedApplicant.id, "approved")}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-xs shadow-sm"
              >
                Approve & Register Member
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
