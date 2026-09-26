"use client";

import React, { useState, useMemo } from "react";

interface Application {
  id: string;
  name: string;
  campus: string;
  department: string;
  year: string;
  phone: string;
  telegram: string;
  gender: string;
  appliedDate: string;
  status: "pending" | "approved" | "rejected";
  spiritualJourney: string;
  interests: string[];
  notes: string;
}

const mockApplications: Application[] = [
  {
    id: "APP-1029",
    name: "Maya Tesfaye",
    campus: "North Campus",
    department: "Computer Science",
    year: "Year 1",
    phone: "+251 91 123 4567",
    telegram: "@maya_t",
    gender: "Female",
    appliedDate: "Today, 10:14 AM",
    status: "pending",
    spiritualJourney: "Committed believer eager to find a supportive Christian community in tech.",
    interests: ["Weekly Bible Study", "Campus Praise Nights", "Upperclassmen Mentorship"],
    notes: "Would love to lead acoustic guitar for dorm worship nights.",
  },
  {
    id: "APP-1028",
    name: "Yared Bekele",
    campus: "Downtown Campus",
    department: "Business & Econ",
    year: "Year 2",
    phone: "+251 92 234 5678",
    telegram: "@yared_b",
    gender: "Male",
    appliedDate: "Today, 08:30 AM",
    status: "pending",
    spiritualJourney: "Looking for ethical business mentorship and campus prayer circles.",
    interests: ["Weekly Bible Study", "Community Outreach & Volunteering"],
    notes: "Can help coordinate finance for campus outreach food drives.",
  },
  {
    id: "APP-1027",
    name: "Selamawit Girma",
    campus: "West Science Center",
    department: "Medicine & Health",
    year: "Year 1",
    phone: "+251 93 345 6789",
    telegram: "@selam_g",
    gender: "Female",
    appliedDate: "Yesterday, 04:15 PM",
    status: "pending",
    spiritualJourney: "Seeking balance between rigorous pre-med courses and quiet devotional prayer.",
    interests: ["Prayer Walks & Intercession", "Weekly Bible Study"],
    notes: "Prefer study circles on Friday evenings.",
  },
  {
    id: "APP-1026",
    name: "Dawit Alemu",
    campus: "North Campus",
    department: "Civil Engineering",
    year: "Year 3",
    phone: "+251 94 456 7890",
    telegram: "@dawit_eng",
    gender: "Male",
    appliedDate: "Oct 12, 2025",
    status: "approved",
    spiritualJourney: "Active in high school youth fellowship, now stepping into college cell group leading.",
    interests: ["Campus Praise Nights", "Upperclassmen Mentorship"],
    notes: "Has 2 years previous small group facilitation experience.",
  },
  {
    id: "APP-1025",
    name: "Bethlehem Tadesse",
    campus: "Downtown Campus",
    department: "Computer Science",
    year: "Year 2",
    phone: "+251 95 567 8901",
    telegram: "@beth_tad",
    gender: "Female",
    appliedDate: "Oct 11, 2025",
    status: "approved",
    spiritualJourney: "Loves serving in audio/tech and graphic design for collegiate broadcasts.",
    interests: ["Creative Arts & Tech Media", "Weekly Bible Study"],
    notes: "Available for live stream management during Friday nights.",
  },
  {
    id: "APP-1024",
    name: "Daniel Kassa",
    campus: "West Science Center",
    department: "Engineering",
    year: "Year 4",
    phone: "+251 96 678 9012",
    telegram: "@daniel_k",
    gender: "Male",
    appliedDate: "Oct 10, 2025",
    status: "rejected",
    spiritualJourney: "Graduate applicant seeking non-collegiate program affiliation.",
    interests: ["Community Outreach"],
    notes: "Advised to connect with post-grad city fellowship instead.",
  },
];

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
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
        const matchesTelegram = app.telegram.toLowerCase().includes(q);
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

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
    if (selectedApp?.id === id) {
      setSelectedApp((prev) => (prev ? { ...prev, status } : null));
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
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            <span>Admissions &amp; Registry Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Application Management
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
            Review student membership applications from ACT-affiliated universities, verify fellowship eligibility,
            and manage onboarding dispatches.
          </p>
        </div>

        {/* Bulk Action Buttons */}
        <div className="flex items-center gap-2.5 self-start lg:self-auto">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs hover:shadow text-on-surface text-xs font-semibold transition-all"
          >
            <span className="material-symbols-outlined text-[18px] text-secondary">file_download</span>
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => alert("Batch welcome broadcast scheduled for all approved applicants.")}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            <span>Batch Welcome</span>
          </button>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-surface-container-lowest p-2 rounded-2xl border border-surface-container-high/60 shadow-xs">
        <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: "all", label: "All Applications", count: counts.all, color: "bg-surface-container text-on-surface-variant" },
            { id: "pending", label: "Pending Review", count: counts.pending, color: "bg-secondary-fixed text-on-secondary-fixed font-bold" },
            { id: "approved", label: "Approved", count: counts.approved, color: "bg-tertiary-fixed text-on-tertiary-fixed font-bold" },
            { id: "rejected", label: "Rejected", count: counts.rejected, color: "bg-error-container text-error font-bold" },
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
          <span>Live Admissions Queue Sync</span>
        </div>
      </div>

      {/* Search & Granular Filters Grid */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col xl:flex-row gap-3 items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full xl:max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, phone, telegram, or department..."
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
            <option value="">Department: All</option>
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
            <option value="">Year: All</option>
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
            <option value="">Gender: All</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>

          <button
            onClick={() => {
              setSearchQuery("");
              setDeptFilter("");
              setYearFilter("");
              setGenderFilter("");
              setStatusFilter("all");
            }}
            title="Reset Filters"
            className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">restart_alt</span>
          </button>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/60 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-surface-container-high bg-surface-container-low/40 text-on-surface-variant uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Applicant ID &amp; Name</th>
                <th className="py-3.5 px-4">Campus Chapter</th>
                <th className="py-3.5 px-4">Department &amp; Year</th>
                <th className="py-3.5 px-4">Contact (Phone/Telegram)</th>
                <th className="py-3.5 px-4">Date Applied</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {filteredApps.map((app) => (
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
                      {app.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedApp(app)}
                        className="px-2.5 py-1 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-[11px] font-semibold transition-colors"
                      >
                        Review
                      </button>
                      {app.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(app.id, "approved")}
                            title="Approve"
                            className="p-1 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed hover:opacity-90"
                          >
                            <span className="material-symbols-outlined text-[16px]">check</span>
                          </button>
                          <button
                            onClick={() => updateStatus(app.id, "rejected")}
                            title="Decline"
                            className="p-1 rounded-lg bg-surface-container hover:bg-error-container text-on-surface-variant hover:text-error"
                          >
                            <span className="material-symbols-outlined text-[16px]">close</span>
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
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
              <span className="material-symbols-outlined text-[20px]">close</span>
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
                  <span className="text-on-surface-variant block text-[11px]">Phone:</span>
                  <span className="font-semibold text-on-surface">{selectedApp.phone}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Telegram:</span>
                  <span className="font-semibold text-secondary">{selectedApp.telegram}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Gender:</span>
                  <span className="font-semibold text-on-surface">{selectedApp.gender}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Submission Date:</span>
                  <span className="font-semibold text-on-surface">{selectedApp.appliedDate}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-1">
                  Spiritual Journey &amp; Testimony
                </h4>
                <p className="text-xs sm:text-sm text-on-surface-variant bg-surface-container-low p-3.5 rounded-xl leading-relaxed">
                  &ldquo;{selectedApp.spiritualJourney}&rdquo;
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-1">
                  Areas of Interest
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedApp.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 rounded-full bg-surface-container text-on-surface text-xs font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {selectedApp.notes && (
                <div>
                  <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-1">
                    Student Notes &amp; Requests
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
                  Close
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      updateStatus(selectedApp.id, "rejected");
                      setSelectedApp(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-surface-container hover:bg-error-container hover:text-error text-xs font-semibold transition-colors"
                  >
                    Decline Application
                  </button>
                  <button
                    onClick={() => {
                      updateStatus(selectedApp.id, "approved");
                      setSelectedApp(null);
                    }}
                    className="px-5 py-2 rounded-xl bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container text-xs font-bold shadow-xs transition-all"
                  >
                    Approve &amp; Send Telegram Invite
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
