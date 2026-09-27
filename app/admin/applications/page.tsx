"use client";

import React, { useState, useMemo } from "react";
import {
  MdVerifiedUser,
  MdFileDownload,
  MdSend,
  MdSearch,
  MdRestartAlt,
  MdCheck,
  MdClose,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useAuth } from "@/lib/context/AuthContext";
import { canAccessModule, hasPermission } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import {
  subscribeApplications,
  updateApplicationStatus,
  type Application,
} from "@/lib/applications";
import { createMember } from "@/lib/members";
import { logAuditEvent } from "@/lib/audit";

export default function ApplicationsPage() {
  const { adminUser } = useAuth();
  const { t, language } = useLanguage();
  const isAmh = language === "am";

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const unsub = subscribeApplications((apps) => {
      setApplications(apps);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (!canAccessModule(adminUser, "applications")) {
    return <AccessDenied module="applications" />;
  }

  const canApprove = hasPermission(adminUser, "applications", "approve");
  const canReject = hasPermission(adminUser, "applications", "reject");
  const canExport = hasPermission(adminUser, "applications", "export");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      if (statusFilter !== "all" && app.status !== statusFilter) return false;
      if (deptFilter && !app.department.toLowerCase().includes(deptFilter.toLowerCase())) return false;
      if (yearFilter && app.year !== yearFilter) return false;
      if (genderFilter && app.gender !== genderFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = app.name.toLowerCase().includes(q);
        const matchesPhone = app.phone.includes(q);
        const matchesTelegram = (app.telegram || "").toLowerCase().includes(q);
        const matchesDept = app.department.toLowerCase().includes(q);
        if (!matchesName && !matchesPhone && !matchesTelegram && !matchesDept) return false;
      }
      return true;
    });
  }, [applications, statusFilter, deptFilter, yearFilter, genderFilter, searchQuery]);

  const counts = useMemo(() => {
    return {
      all: applications.length,
      pending: applications.filter((a) => a.status === "pending").length,
      approved: applications.filter((a) => a.status === "approved").length,
      rejected: applications.filter((a) => a.status === "rejected").length,
    };
  }, [applications]);

  const updateStatus = async (id: string, status: "approved" | "rejected") => {
    if (!adminUser) return;
    const target = applications.find((a) => a.id === id);
    if (!target) return;

    try {
      await updateApplicationStatus(id, status, adminUser.email);
      if (status === "approved") {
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
      if (selectedApp?.id === id) {
        setSelectedApp((prev) => (prev ? { ...prev, status } : null));
      }
      await logAuditEvent({
        actorUid: adminUser.uid,
        actorEmail: adminUser.email,
        actorName: adminUser.displayName,
        actorRole: adminUser.role,
        action: status === "approved" ? "APPROVE_APPLICATION" : "REJECT_APPLICATION",
        module: "applications",
        targetId: id,
        details: `${status === "approved" ? "Approved" : "Rejected"} fellowship application for ${target.name} (${target.department}).`,
      });
    } catch (err) {
      console.error("Error updating application:", err);
      alert("Failed to update application status.");
    }
  };

  const handleExportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["ID,Name,Campus,Department,Year,Phone,Telegram,Status,AppliedDate"]
        .concat(
          applications.map(
            (a) =>
              `"${a.id}","${a.name}","${a.campus}","${a.department}","${a.year}","${a.phone}","${a.telegram}","${a.status}","${a.appliedDate}"`
          )
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `act_fellowship_applicants_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Summary & Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-secondary text-xs uppercase tracking-wider font-bold mb-1">
            <MdVerifiedUser className="text-[16px]" />
            <span>{isAmh ? "የመግቢያና የምዝገባ ፖርታል" : "Admissions & Registry Portal"}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {t("admin_applications")}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
            {isAmh
              ? "የዩኒቨርሲቲ ተማሪዎችን አባልነት ማመልከቻ ይገምግሙ፣ የህብረት ብቃትን ያረጋግጡ እና አቀባበል ያድርጉ።"
              : "Review student membership applications from ACT-affiliated universities, verify fellowship eligibility, and manage onboarding dispatches."}
          </p>
        </div>

        {/* Bulk Action Buttons */}
        <div className="flex items-center gap-2.5 self-start lg:self-auto">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs hover:shadow text-on-surface text-xs font-semibold transition-all"
          >
            <MdFileDownload className="text-[18px] text-secondary" />
            <span>{t("export_csv")}</span>
          </button>
          <button
            onClick={() => alert(isAmh ? "ለጸደቁ ተማሪዎች የቴሌግራም አቀባበል ተልኳል።" : "Batch welcome broadcast scheduled for all approved applicants.")}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container shadow-xs transition-all"
          >
            <MdSend className="text-[18px]" />
            <span>{t("batch_welcome")}</span>
          </button>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-surface-container-lowest p-2 rounded-2xl border border-surface-container-high/60 shadow-xs">
        <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: "all", label: isAmh ? "ሁሉም ማመልከቻዎች" : "All Applications", count: counts.all, color: "bg-surface-container text-on-surface-variant" },
            { id: "pending", label: isAmh ? "ተጠባባቂ" : "Pending Review", count: counts.pending, color: "bg-secondary-fixed text-on-secondary-fixed font-bold" },
            { id: "approved", label: isAmh ? "የጸደቀ" : "Approved", count: counts.approved, color: "bg-tertiary-fixed text-on-tertiary-fixed font-bold" },
            { id: "rejected", label: isAmh ? "ውድቅ የተደረገ" : "Rejected", count: counts.rejected, color: "bg-error-container text-error font-bold" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as "all" | "pending" | "approved" | "rejected")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                statusFilter === tab.id
                  ? "bg-secondary text-on-secondary shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${statusFilter === tab.id ? "bg-white/20 text-white" : tab.color}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container-low text-on-surface-variant text-xs">
          <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
          <span>{isAmh ? "የማመልከቻዎች የቀጥታ ዝውውር" : "Live Admissions Queue Sync"}</span>
        </div>
      </div>

      {/* Search & Granular Filters Grid */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col xl:flex-row gap-3 items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full xl:max-w-md">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAmh ? "በተማሪ ስም፣ ስልክ፣ ቴሌግራም ወይም ዲፓርትመንት ፈልግ..." : "Search by student name, phone, telegram, or department..."}
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs text-on-surface placeholder:text-on-surface-variant/70 border border-surface-container-high/50 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full xl:w-auto">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="flex-1 sm:w-44 h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="">{isAmh ? "ዲፓርትመንት፡ ሁሉም" : "Department: All"}</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Business">Business</option>
            <option value="Engineering">Engineering</option>
            <option value="Medicine">Medicine &amp; Health</option>
          </select>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="flex-1 sm:w-36 h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="">{isAmh ? "ዓመት፡ ሁሉም" : "Year: All"}</option>
            <option value="Year 1">Year 1</option>
            <option value="Year 2">Year 2</option>
            <option value="Year 3">Year 3</option>
            <option value="Year 4">Year 4</option>
          </select>

          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="flex-1 sm:w-32 h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="">{isAmh ? "ጾታ፡ ሁሉም" : "Gender: All"}</option>
            <option value="Female">{isAmh ? "ሴት" : "Female"}</option>
            <option value="Male">{isAmh ? "ወንድ" : "Male"}</option>
          </select>

          <button
            onClick={() => {
              setSearchQuery("");
              setDeptFilter("");
              setYearFilter("");
              setGenderFilter("");
              setStatusFilter("all");
            }}
            title={isAmh ? "ማጣሪያዎችን አጽዳ" : "Reset Filters"}
            className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <MdRestartAlt className="text-[18px]" />
          </button>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/60 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-surface-container-high bg-surface-container-low/40 text-on-surface-variant uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">{isAmh ? "መለያ ቁጥርና ስም" : "Applicant ID & Name"}</th>
                <th className="py-3.5 px-4">{isAmh ? "የግቢ ክፍል" : "Campus Chapter"}</th>
                <th className="py-3.5 px-4">{isAmh ? "ፋካልቲና ዓመት" : "Department & Year"}</th>
                <th className="py-3.5 px-4">{isAmh ? "ግንኙነት" : "Contact (Phone/Telegram)"}</th>
                <th className="py-3.5 px-4">{isAmh ? "የቀረበበት ቀን" : "Date Applied"}</th>
                <th className="py-3.5 px-4">{t("status")}</th>
                <th className="py-3.5 px-4 text-right">{t("actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-on-surface-variant animate-pulse">
                    Loading student intake applications from Firestore...
                  </td>
                </tr>
              ) : filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-on-surface-variant">
                    No applications found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => setSelectedApp(app)}
                      className="font-bold text-on-surface hover:text-secondary text-left"
                    >
                      {app.name}
                    </button>
                    <div className="text-[10px] text-on-surface-variant font-mono">{app.id}</div>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{app.campus}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-on-surface">{app.department}</span>
                    <span className="block text-[11px] text-on-surface-variant">{app.year}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-mono text-[11px]">{app.phone}</div>
                    <span className="text-[11px] text-secondary font-semibold">{app.telegram}</span>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{app.appliedDate}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        app.status === "pending"
                          ? "bg-secondary-fixed text-on-secondary-fixed"
                          : app.status === "approved"
                          ? "bg-tertiary-fixed text-on-tertiary-fixed"
                          : "bg-error-container text-error"
                      }`}
                    >
                      {app.status === "pending"
                        ? t("pending")
                        : app.status === "approved"
                        ? t("approved")
                        : t("rejected")}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedApp(app)}
                        className="px-2.5 py-1 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-[11px] font-semibold transition-colors"
                      >
                        {t("review")}
                      </button>
                      {app.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(app.id, "approved")}
                            title={t("approve")}
                            className="p-1 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed hover:opacity-90"
                          >
                            <MdCheck className="text-[16px]" />
                          </button>
                          <button
                            onClick={() => updateStatus(app.id, "rejected")}
                            title={t("decline")}
                            className="p-1 rounded-lg bg-surface-container hover:bg-error-container text-on-surface-variant hover:text-error"
                          >
                            <MdClose className="text-[16px]" />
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

      {/* Applicant Detailed Review Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-surface-container-high shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedApp(null)}
              aria-label="Close review"
              className="absolute top-4 right-4 p-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant"
            >
              <MdClose className="text-[20px]" />
            </button>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-container text-on-surface-variant">
                  {selectedApp.id}
                </span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    selectedApp.status === "pending"
                      ? "bg-secondary-fixed text-on-secondary-fixed"
                      : selectedApp.status === "approved"
                      ? "bg-tertiary-fixed text-on-tertiary-fixed"
                      : "bg-error-container text-error"
                  }`}
                >
                  {selectedApp.status}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-on-surface">{selectedApp.name}</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {selectedApp.department} • {selectedApp.year} • {selectedApp.campus}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-surface-container-low text-xs">
                <div>
                  <span className="text-on-surface-variant block text-[11px]">{isAmh ? "ስልክ:" : "Phone:"}</span>
                  <span className="font-semibold text-on-surface">{selectedApp.phone}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Telegram:</span>
                  <span className="font-semibold text-secondary">{selectedApp.telegram}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">{isAmh ? "ጾታ:" : "Gender:"}</span>
                  <span className="font-semibold text-on-surface">{selectedApp.gender}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">{isAmh ? "የቀረበበት ቀን:" : "Submission Date:"}</span>
                  <span className="font-semibold text-on-surface">{selectedApp.appliedDate}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-1">
                  {isAmh ? "መንፈሳዊ ጉዞ እና ምስክርነት" : "Spiritual Journey & Testimony"}
                </h4>
                <p className="text-xs sm:text-sm text-on-surface-variant bg-surface-container-low p-3.5 rounded-xl leading-relaxed">
                  &ldquo;{selectedApp.faithJourney || selectedApp.testimony || "No testimony submitted."}&rdquo;
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-1">
                  {isAmh ? "የአገልግሎት ፍላጎት መስኮች" : "Areas of Interest"}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedApp.interests && selectedApp.interests.length > 0) ? (
                    selectedApp.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1 rounded-full bg-surface-container text-on-surface text-xs font-medium"
                      >
                        {interest}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-on-surface-variant italic">General Fellowship</span>
                  )}
                </div>
              </div>

              {selectedApp.notes && (
                <div>
                  <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-1">
                    {isAmh ? "የተማሪው ተጨማሪ ማስታወሻዎች" : "Student Notes & Requests"}
                  </h4>
                  <p className="text-xs text-on-surface-variant italic">
                    {selectedApp.notes}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-surface-container-high flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="px-4 py-2 rounded-xl bg-surface-container text-xs font-semibold text-on-surface hover:bg-surface-container-high"
                >
                  {t("close")}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      updateStatus(selectedApp.id, "rejected");
                      setSelectedApp(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-surface-container hover:bg-error-container hover:text-error text-xs font-semibold transition-colors"
                  >
                    {isAmh ? "ማመልከቻውን ውድቅ አድርግ" : "Decline Application"}
                  </button>
                  <button
                    onClick={() => {
                      updateStatus(selectedApp.id, "approved");
                      setSelectedApp(null);
                    }}
                    className="px-5 py-2 rounded-xl bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container text-xs font-bold shadow-xs transition-all"
                  >
                    {isAmh ? "አጽድቅና የቴሌግራም ግብዣ ላክ" : "Approve & Send Telegram Invite"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
