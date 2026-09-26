"use client";

import React, { useState, useMemo } from "react";

interface Member {
  id: string;
  name: string;
  campus: string;
  department: string;
  year: string;
  cellGroup: string;
  phone: string;
  telegram: string;
  role: "Member" | "Cell Leader" | "Worship Team" | "Admin";
  status: "Active" | "Inactive" | "Alumni";
  attendancePct: number;
}

const mockMembers: Member[] = [
  {
    id: "MEM-201",
    name: "Marcus Wright",
    campus: "North Campus",
    department: "Computer Science",
    year: "Year 4",
    cellGroup: "Tuesdays Quad Cell A",
    phone: "+251 91 100 2001",
    telegram: "@marcus_w",
    role: "Cell Leader",
    status: "Active",
    attendancePct: 98,
  },
  {
    id: "MEM-202",
    name: "Maya Tesfaye",
    campus: "North Campus",
    department: "Computer Science",
    year: "Year 1",
    cellGroup: "Tuesdays Quad Cell A",
    phone: "+251 91 123 4567",
    telegram: "@maya_t",
    role: "Worship Team",
    status: "Active",
    attendancePct: 92,
  },
  {
    id: "MEM-203",
    name: "Sarah Jenkins",
    campus: "Downtown Campus",
    department: "Nursing & Health",
    year: "Year 3",
    cellGroup: "Thursdays Chapel Cell",
    phone: "+251 92 300 4002",
    telegram: "@sarah_j",
    role: "Cell Leader",
    status: "Active",
    attendancePct: 94,
  },
  {
    id: "MEM-204",
    name: "Dawit Alemu",
    campus: "North Campus",
    department: "Civil Engineering",
    year: "Year 3",
    cellGroup: "Wednesdays West Lounge",
    phone: "+251 94 456 7890",
    telegram: "@dawit_eng",
    role: "Member",
    status: "Active",
    attendancePct: 88,
  },
  {
    id: "MEM-205",
    name: "Chloe Chen",
    campus: "Downtown Campus",
    department: "Fine Arts & Media",
    year: "Year 2",
    cellGroup: "Friday Arts Prayer Circle",
    phone: "+251 93 500 6003",
    telegram: "@chloe_c",
    role: "Worship Team",
    status: "Active",
    attendancePct: 90,
  },
  {
    id: "MEM-206",
    name: "David Kalu",
    campus: "West Science Center",
    department: "Electrical Eng",
    year: "Year 4",
    cellGroup: "Wednesdays Tech Prayer",
    phone: "+251 96 700 8004",
    telegram: "@david_k",
    role: "Cell Leader",
    status: "Active",
    attendancePct: 96,
  },
  {
    id: "MEM-207",
    name: "Abel Getachew",
    campus: "North Campus",
    department: "Economics",
    year: "Alumni '24",
    cellGroup: "Graduate Mentors",
    phone: "+251 95 800 9005",
    telegram: "@abel_g",
    role: "Member",
    status: "Alumni",
    attendancePct: 75,
  },
];

export default function MemberDirectoryPage() {
  const [members, setMembers] = useState<Member[]>(mockMembers);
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
        const matchesCell = m.cellGroup.toLowerCase().includes(q);
        const matchesTg = m.telegram.toLowerCase().includes(q);
        if (!matchesName && !matchesDept && !matchesCell && !matchesTg) return false;
      }
      return true;
    });
  }, [members, selectedRole, selectedCampus, searchQuery]);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name.trim() || !newMember.phone.trim()) return;

    const created: Member = {
      id: `MEM-${Math.floor(208 + Math.random() * 800)}`,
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
    };

    setMembers([created, ...members]);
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
  };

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
            <span className="material-symbols-outlined text-[16px]">badge</span>
            <span>Roster &amp; Discipleship Records</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Member Management &amp; Directory
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
            Official student roster for ACT-affiliated university campus fellowship &amp; weekly cell groups.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap self-start lg:self-auto">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high/60 shadow-xs hover:shadow text-on-surface text-xs font-semibold transition-all"
          >
            <span className="material-symbols-outlined text-[18px] text-secondary">download</span>
            <span>Export Roster (CSV)</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary text-on-secondary text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container shadow-xs transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            <span>Register Member</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Total Active
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">284</div>
            <span className="text-[11px] text-on-tertiary-container font-bold flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[14px]">trending_up</span> 96.2% retention
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]">groups</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Regular Attendees
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">240</div>
            <span className="text-[11px] text-secondary font-semibold">84.5% weekly attendance</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-[20px]">church</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Cell Group Leads
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">16</div>
            <span className="text-[11px] text-on-tertiary-container font-semibold">Staffed &amp; active</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-tertiary-container">
            <span className="material-symbols-outlined text-[20px]">supervisor_account</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              New This Month
            </span>
            <div className="text-2xl font-black text-secondary mt-1">+32</div>
            <span className="text-[11px] text-on-surface-variant">Freshman welcome intake</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-[20px]">person_add_alt</span>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, telegram, or department..."
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="All">All Roles</option>
            <option value="Member">Members</option>
            <option value="Cell Leader">Cell Leaders</option>
            <option value="Worship Team">Worship Team</option>
          </select>

          <select
            value={selectedCampus}
            onChange={(e) => setSelectedCampus(e.target.value)}
            className="h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer"
          >
            <option value="All">All Campuses</option>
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
                <th className="py-3.5 px-4">Student Member</th>
                <th className="py-3.5 px-4">Campus &amp; Faculty</th>
                <th className="py-3.5 px-4">Assigned Cell Group</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Attendance</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {filteredMembers.map((member) => (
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
                      <span className="material-symbols-outlined text-[14px] text-secondary">home_group</span>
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
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}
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
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>

            <h3 className="text-xl font-extrabold text-on-surface mb-1">Register New Member</h3>
            <p className="text-xs text-on-surface-variant mb-4">
              Add student to the official fellowship directory &amp; cell group roster.
            </p>

            <form onSubmit={handleAddMember} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-on-surface block mb-1">Full Name</label>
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
                  <label className="text-xs font-semibold text-on-surface block mb-1">Campus</label>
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
                  <label className="text-xs font-semibold text-on-surface block mb-1">Department</label>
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
                  <label className="text-xs font-semibold text-on-surface block mb-1">Phone</label>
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
                  <label className="text-xs font-semibold text-on-surface block mb-1">Cell Group</label>
                  <input
                    type="text"
                    value={newMember.cellGroup}
                    onChange={(e) => setNewMember({ ...newMember, cellGroup: e.target.value })}
                    placeholder="e.g. Friday Dorm Cell"
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">Role</label>
                  <select
                    value={newMember.role}
                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value as Member["role"] })}
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  >
                    <option value="Member">Member</option>
                    <option value="Cell Leader">Cell Leader</option>
                    <option value="Worship Team">Worship Team</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-secondary text-on-secondary font-bold text-xs hover:bg-secondary-container hover:text-on-secondary-container shadow-xs"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
