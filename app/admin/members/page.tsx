"use client";

import React, { useState, useMemo } from "react";
import {
  MdBadge,
  MdDownload,
  MdPersonAdd,
  MdTrendingUp,
  MdGroups,
  MdChurch,
  MdSupervisorAccount,
  MdPersonAddAlt,
  MdSearch,
  MdDiversity3,
  MdClose,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useAuth } from "@/lib/context/AuthContext";
import { canAccessModule, hasPermission } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import {
  subscribeMembers,
  createMember,
  type Member,
} from "@/lib/members";
import { logAuditEvent } from "@/lib/audit";

export default function MemberDirectoryPage() {
  const { adminUser } = useAuth();
  const { t, language } = useLanguage();
  const isAmh = language === "am";

  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const unsub = subscribeMembers((items) => {
      setMembers(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (!canAccessModule(adminUser, "members")) {
    return <AccessDenied module="members" />;
  }

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedCampus, setSelectedCampus] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  // New member form
  const [newMember, setNewMember] = useState({
    name: "",
    campus: "North Campus",
    department: "Computer Science",
    year: "Year 1",
    cellGroup: "Tuesdays Quad Cell A",
    phone: "",
    telegram: "",
    role: "Member" as Member["role"],
  });

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (selectedRole !== "All" && m.role !== selectedRole) return false;
      if (selectedCampus !== "All" && m.campus !== selectedCampus) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = m.name.toLowerCase().includes(q);
        const matchesDept = m.department.toLowerCase().includes(q);
        const matchesCell = (m.cellGroup || "").toLowerCase().includes(q);
        const matchesTg = (m.telegram || "").toLowerCase().includes(q);
        if (!matchesName && !matchesDept && !matchesCell && !matchesTg) return false;
      }
      return true;
    });
  }, [members, selectedRole, selectedCampus, searchQuery]);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name.trim() || !newMember.phone.trim()) return;

    try {
      const createdId = await createMember({
        name: newMember.name,
        campus: newMember.campus,
        department: newMember.department,
        year: newMember.year,
        cellGroup: newMember.cellGroup,
        phone: newMember.phone,
        telegram: newMember.telegram || `@${newMember.name.toLowerCase().replace(/\s+/g, "_")}`,
        role: newMember.role,
        status: "Active",
        attendancePct: 100,
      });

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "CREATE_MEMBER",
          module: "members",
          targetId: createdId,
          details: `Registered new member ${newMember.name} in ${newMember.department}.`,
        });
      }

      setShowAddModal(false);
      setNewMember({
        name: "",
        campus: "North Campus",
        department: "Computer Science",
        year: "Year 1",
        cellGroup: "Tuesdays Quad Cell A",
        phone: "",
        telegram: "",
        role: "Member",
      });
    } catch (err) {
      console.error("Error creating member:", err);
      alert("Failed to register member.");
    }
  };

  const activeCount = members.filter((m) => (m.status || "").toLowerCase() === "active").length;
  const regularCount = members.filter((m) => (m.attendancePct ?? 0) >= 80).length;
  const cellLeadCount = members.filter((m) => m.role === "Cell Leader").length;
  const totalCount = members.length;

  const handleExportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["ID,Name,Campus,Department,Year,CellGroup,Phone,Telegram,Role,Status,Attendance%"]
        .concat(
          members.map(
            (m) =>
              `"${m.id}","${m.name}","${m.campus}","${m.department}","${m.year}","${m.cellGroup}","${m.phone}","${m.telegram}","${m.role}","${m.status}","${m.attendancePct}%"`
          )
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `act_fellowship_roster_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Summary & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-secondary text-xs uppercase tracking-wider font-bold mb-1">
            <MdBadge className="text-[16px]" />
            <span>{isAmh ? "የአባላት ዝርዝርና የመረጃ መዝገብ" : "Roster & Discipleship Records"}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {t("admin_members")}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
            {isAmh
              ? "የኤሲቲ ዩኒቨርሲቲ ክርስቲያን ህብረት ሳምንታዊ የሴል ቡድኖችና የተማሪዎች ይፋዊ መዝገብ።"
              : "Official student roster for ACT-affiliated university campus fellowship & weekly cell groups."}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap self-start lg:self-auto">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs hover:shadow text-on-surface text-xs font-semibold transition-all"
          >
            <MdDownload className="text-[18px] text-secondary" />
            <span>{t("export_csv")}</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container shadow-xs transition-all"
          >
            <MdPersonAdd className="text-[18px]" />
            <span>{t("register_member")}</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              {isAmh ? "አጠቃላይ ንቁ አባላት" : "Total Active"}
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">{activeCount}</div>
            <span className="text-[11px] text-on-tertiary-container font-bold flex items-center gap-0.5">
              <MdTrendingUp className="text-[14px]" /> {totalCount > 0 ? Math.round((activeCount / totalCount) * 100) : 100}% {isAmh ? "ንቁ" : "active"}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
            <MdGroups className="text-[20px]" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              {isAmh ? "ቋሚ ተሳታፊዎች" : "Regular Attendees"}
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">{regularCount}</div>
            <span className="text-[11px] text-secondary font-semibold">80%+ {isAmh ? "ተሳትፎ" : "attendance"}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
            <MdChurch className="text-[20px]" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              {isAmh ? "የሴል መሪዎች" : "Cell Group Leads"}
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">{cellLeadCount}</div>
            <span className="text-[11px] text-on-tertiary-container font-semibold">{isAmh ? "ንቁ ቡድኖች" : "Staffed & active"}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-tertiary-container">
            <MdSupervisorAccount className="text-[20px]" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              {isAmh ? "ጠቅላላ የተመዘገቡ" : "Total Registered"}
            </span>
            <div className="text-2xl font-black text-secondary mt-1">{totalCount}</div>
            <span className="text-[11px] text-on-surface-variant">{isAmh ? "የህብረት አባላት" : "Fellowship roster"}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
            <MdPersonAddAlt className="text-[20px]" />
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAmh ? "በተማሪ ስም፣ ቴሌግራም ወይም ዲፓርትመንት ፈልግ..." : "Search by student name, telegram, or department..."}
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="All">{isAmh ? "ሚና፡ ሁሉም" : "All Roles"}</option>
            <option value="Member">{isAmh ? "አባላት" : "Members"}</option>
            <option value="Cell Leader">{isAmh ? "የሴል መሪዎች" : "Cell Leaders"}</option>
            <option value="Worship Team">{isAmh ? "የአምልኮ ቡድን" : "Worship Team"}</option>
          </select>

          <select
            value={selectedCampus}
            onChange={(e) => setSelectedCampus(e.target.value)}
            className="h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="All">{isAmh ? "ግቢ፡ ሁሉም" : "All Campuses"}</option>
            <option value="North Campus">North Campus</option>
            <option value="Downtown Campus">Downtown Campus</option>
            <option value="West Science Center">West Science Center</option>
          </select>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/60 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-surface-container-high bg-surface-container-low/40 text-on-surface-variant uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">{isAmh ? "የተማሪ አባል" : "Student Member"}</th>
                <th className="py-3.5 px-4">{isAmh ? "ግቢና ፋካልቲ" : "Campus & Faculty"}</th>
                <th className="py-3.5 px-4">{isAmh ? "የተመደበበት ሴል" : "Assigned Cell Group"}</th>
                <th className="py-3.5 px-4">{isAmh ? "ሚና" : "Role"}</th>
                <th className="py-3.5 px-4">{isAmh ? "ተሳትፎ" : "Attendance"}</th>
                <th className="py-3.5 px-4">{isAmh ? "ግንኙነት" : "Contact"}</th>
                <th className="py-3.5 px-4 text-right">{t("status")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-on-surface-variant animate-pulse">
                    Loading member roster from Firestore...
                  </td>
                </tr>
              ) : filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-on-surface-variant">
                    No members found matching your search.
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-surface-container font-bold text-on-surface flex items-center justify-center shrink-0">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <span className="font-bold text-on-surface block">{member.name}</span>
                        <span className="text-[10px] text-on-surface-variant font-mono">{member.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-on-surface">{member.department}</span>
                    <div className="text-[11px] text-on-surface-variant">{member.campus} • {member.year}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-on-surface flex items-center gap-1">
                      <MdDiversity3 className="text-[14px] text-secondary" />
                      {member.cellGroup}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        member.role === "Cell Leader"
                          ? "bg-secondary-fixed text-on-secondary-fixed"
                          : member.role === "Worship Team"
                          ? "bg-surface-container-high text-secondary"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {member.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-surface-container-high h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-on-tertiary-container h-full rounded-full"
                          style={{ width: `${member.attendancePct}%` }}
                        ></div>
                      </div>
                      <span className="text-[11px] font-mono font-bold text-on-surface">
                        {member.attendancePct}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-mono text-[11px]">{member.phone}</div>
                    <span className="text-[11px] text-secondary font-semibold">{member.telegram}</span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        member.status === "Active"
                          ? "bg-tertiary-fixed text-on-tertiary-fixed"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {member.status === "Active" ? t("active") : member.status}
                    </span>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Register Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 max-w-md w-full border border-surface-container-high shadow-2xl relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-on-surface-variant hover:bg-surface-container"
            >
              <MdClose className="text-[18px]" />
            </button>

            <h3 className="text-xl font-extrabold text-on-surface mb-1">
              {isAmh ? "አዲስ አባል መዝግብ" : "Register New Member"}
            </h3>
            <p className="text-xs text-on-surface-variant mb-4">
              {isAmh
                ? "ተማሪውን ወደ ይፋዊው የህብረት ማውጫና ሴል ቡድን ያክሉ።"
                : "Add student to the official fellowship directory & cell group roster."}
            </p>

            <form onSubmit={handleAddMember} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-on-surface block mb-1">
                  {isAmh ? "ሙሉ ስም" : "Full Name"}
                </label>
                <input
                  type="text"
                  required
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  placeholder="e.g. Rachel Mengistu"
                  className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">
                    {isAmh ? "ግቢ" : "Campus"}
                  </label>
                  <select
                    value={newMember.campus}
                    onChange={(e) => setNewMember({ ...newMember, campus: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  >
                    <option value="North Campus">North Campus</option>
                    <option value="Downtown Campus">Downtown Campus</option>
                    <option value="West Science Center">West Science Center</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">
                    {isAmh ? "ዲፓርትመንት" : "Department"}
                  </label>
                  <input
                    type="text"
                    required
                    value={newMember.department}
                    onChange={(e) => setNewMember({ ...newMember, department: e.target.value })}
                    placeholder="e.g. Biology"
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">
                    {isAmh ? "ስልክ ቁጥር" : "Phone"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={newMember.phone}
                    onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                    placeholder="+251 9..."
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">Telegram</label>
                  <input
                    type="text"
                    value={newMember.telegram}
                    onChange={(e) => setNewMember({ ...newMember, telegram: e.target.value })}
                    placeholder="@username"
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">
                    {isAmh ? "የሴል ቡድን" : "Cell Group"}
                  </label>
                  <input
                    type="text"
                    value={newMember.cellGroup}
                    onChange={(e) => setNewMember({ ...newMember, cellGroup: e.target.value })}
                    placeholder="e.g. Friday Dorm Cell"
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">
                    {isAmh ? "ሚና" : "Role"}
                  </label>
                  <select
                    value={newMember.role}
                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value as Member["role"] })}
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  >
                    <option value="Member">{isAmh ? "አባል" : "Member"}</option>
                    <option value="Cell Leader">{isAmh ? "የሴል መሪ" : "Cell Leader"}</option>
                    <option value="Worship Team">{isAmh ? "የአምልኮ ቡድን" : "Worship Team"}</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-secondary text-on-secondary font-bold text-xs hover:bg-secondary-container hover:text-on-secondary-container shadow-xs"
                >
                  {isAmh ? "አባል መዝግብ" : "Save Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
