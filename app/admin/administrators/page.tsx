"use client";

import React, { useState, useMemo } from "react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Super Administrator" | "Campus Director" | "Department Lead" | "Ministry Coordinator";
  department: string;
  mfaActive: boolean;
  status: "Active" | "Pending Invite" | "Suspended";
  modulesCount: number;
  lastActive: string;
}

const mockAdmins: AdminUser[] = [
  {
    id: "ADM-001",
    name: "Rev. Dr. Emmanuel Vance",
    email: "emmanuel.v@actfellowship.org",
    role: "Super Administrator",
    department: "All ACT Campuses",
    mfaActive: true,
    status: "Active",
    modulesCount: 9,
    lastActive: "Active Now",
  },
  {
    id: "ADM-002",
    name: "Pastor Daniel K.",
    email: "daniel.k@actfellowship.org",
    role: "Super Administrator",
    department: "Executive Council",
    mfaActive: true,
    status: "Active",
    modulesCount: 9,
    lastActive: "2 mins ago",
  },
  {
    id: "ADM-003",
    name: "Marcus Wright",
    email: "marcus.w@actfellowship.campus.edu",
    role: "Department Lead",
    department: "Computer Science",
    mfaActive: true,
    status: "Active",
    modulesCount: 5,
    lastActive: "18 mins ago",
  },
  {
    id: "ADM-004",
    name: "Sarah Jenkins",
    email: "sarah.j@actfellowship.campus.edu",
    role: "Campus Director",
    department: "Downtown Campus",
    mfaActive: true,
    status: "Active",
    modulesCount: 7,
    lastActive: "1 hour ago",
  },
  {
    id: "ADM-005",
    name: "Chloe Chen",
    email: "chloe.c@actfellowship.campus.edu",
    role: "Ministry Coordinator",
    department: "Creative Arts & Media",
    mfaActive: true,
    status: "Active",
    modulesCount: 4,
    lastActive: "3 hours ago",
  },
  {
    id: "ADM-006",
    name: "David Kalu",
    email: "david.k@actfellowship.campus.edu",
    role: "Department Lead",
    department: "Engineering",
    mfaActive: false,
    status: "Pending Invite",
    modulesCount: 3,
    lastActive: "Awaiting MFA code",
  },
];

export default function AdministratorManagementPage() {
  const [admins, setAdmins] = useState<AdminUser[]>(mockAdmins);
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [showCreateDrawer, setShowCreateDrawer] = useState(false);

  // Create admin state
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<AdminUser["role"]>("Department Lead");
  const [newAdminDept, setNewAdminDept] = useState("Computer Science");

  const filteredAdmins = useMemo(() => {
    return admins.filter((a) => {
      if (deptFilter !== "All" && a.department !== deptFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!a.name.toLowerCase().includes(q) && !a.email.toLowerCase().includes(q) && !a.role.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [admins, deptFilter, searchQuery]);

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminName.trim() || !newAdminEmail.trim()) return;

    const created: AdminUser = {
      id: `ADM-00${admins.length + 1}`,
      name: newAdminName,
      email: newAdminEmail,
      role: newAdminRole,
      department: newAdminDept,
      mfaActive: true,
      status: "Pending Invite",
      modulesCount: 4,
      lastActive: "Invitation sent",
    };

    setAdmins([...admins, created]);
    setShowCreateDrawer(false);
    setNewAdminName("");
    setNewAdminEmail("");
  };

  const handleToggleStatus = (id: string) => {
    setAdmins((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const nextStatus = a.status === "Active" ? "Suspended" : "Active";
          return { ...a, status: nextStatus };
        }
        return a;
      })
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-secondary text-xs uppercase tracking-wider font-bold mb-1">
            <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
            <span>Governance &amp; Access</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Administrator Management &amp; Provisioning
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1 leading-relaxed">
            Super Admin exclusive workspace to provision, configure, monitor, and revoke administrator access across ACT chapters.
          </p>
        </div>

        <button
          onClick={() => setShowCreateDrawer(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container shadow-xs transition-all self-start lg:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>+ Create New Administrator</span>
        </button>
      </div>

      {/* Telemetry KPI Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Total Staff
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">{admins.length}</div>
            <span className="text-[11px] text-on-tertiary-container font-semibold">+2 this quarter</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]">shield_person</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Active Modules
            </span>
            <div className="text-2xl font-black text-on-surface mt-1">9 / 9</div>
            <span className="text-[11px] text-on-surface-variant">Full fellowship scope</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-[20px]">grid_view</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Policy Compliance
            </span>
            <div className="text-2xl font-black text-on-tertiary-container mt-1">100%</div>
            <span className="text-[11px] text-on-surface-variant">MFA Active &amp; Verified</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-tertiary-container">
            <span className="material-symbols-outlined text-[20px]">verified</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              Pending Setups
            </span>
            <div className="text-2xl font-black text-secondary mt-1">1</div>
            <span className="text-[11px] text-on-surface-variant">Awaiting first login</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined text-[20px]">mark_email_unread</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high/60 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by administrator name, email, or role..."
            className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/50 focus:outline-none cursor-pointer w-full md:w-auto"
        >
          <option value="All">All Departments</option>
          <option value="All ACT Campuses">All ACT Campuses</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Downtown Campus">Downtown Campus</option>
          <option value="Creative Arts & Media">Creative Arts &amp; Media</option>
          <option value="Engineering">Engineering</option>
        </select>
      </div>

      {/* Admins Table */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/60 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-surface-container-high bg-surface-container-low/40 text-on-surface-variant uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Administrator</th>
                <th className="py-3.5 px-4">Role Title</th>
                <th className="py-3.5 px-4">Department Scope</th>
                <th className="py-3.5 px-4">Modules</th>
                <th className="py-3.5 px-4">Security / MFA</th>
                <th className="py-3.5 px-4">Last Active</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-primary text-on-primary font-bold flex items-center justify-center shrink-0">
                        {admin.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <span className="font-bold text-on-surface block">{admin.name}</span>
                        <span className="text-[11px] text-on-surface-variant font-mono">{admin.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        admin.role === "Super Administrator"
                          ? "bg-secondary-fixed text-on-secondary-fixed"
                          : "bg-surface-container text-on-surface font-semibold"
                      }`}
                    >
                      {admin.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant font-medium">
                    {admin.department}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-md bg-surface-container text-on-surface text-[11px] font-mono font-bold">
                      {admin.modulesCount} modules
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {admin.mfaActive ? (
                      <span className="inline-flex items-center gap-1 text-on-tertiary-container font-semibold text-[11px]">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        Enforced
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-secondary font-semibold text-[11px]">
                        <span className="material-symbols-outlined text-[16px]">pending</span>
                        Pending MFA
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant text-[11px]">
                    {admin.lastActive}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => handleToggleStatus(admin.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                          admin.status === "Active"
                            ? "bg-surface-container hover:bg-error-container hover:text-error text-on-surface-variant"
                            : "bg-tertiary-fixed text-on-tertiary-fixed font-bold"
                        }`}
                      >
                        {admin.status === "Active" ? "Suspend" : "Activate"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Provision Drawer */}
      {showCreateDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-container-lowest h-full max-w-md w-full p-6 sm:p-8 border-l border-surface-container-high shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">
                    person_add
                  </span>
                  <h3 className="text-xl font-bold text-on-surface">Provision Administrator</h3>
                </div>
                <button
                  onClick={() => setShowCreateDrawer(false)}
                  className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
                Add a new campus coordinator or faculty lead. They will receive an email invitation to setup their password and MFA security key.
              </p>

              <form onSubmit={handleCreateAdmin} id="createAdminForm" className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newAdminName}
                    onChange={(e) => setNewAdminName(e.target.value)}
                    placeholder="e.g. Deacon Solomon T."
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">Official University Email</label>
                  <input
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="solomon.t@actfellowship.campus.edu"
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">Administrative Role Tier</label>
                  <select
                    value={newAdminRole}
                    onChange={(e) => setNewAdminRole(e.target.value as AdminUser["role"])}
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  >
                    <option value="Department Lead">Department Lead (Tier 1)</option>
                    <option value="Ministry Coordinator">Ministry Coordinator (Tier 2)</option>
                    <option value="Campus Director">Campus Director (Tier 3)</option>
                    <option value="Super Administrator">Super Administrator (Root)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-on-surface block mb-1">Department / Campus Scope</label>
                  <select
                    value={newAdminDept}
                    onChange={(e) => setNewAdminDept(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high focus:outline-none"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Business & Econ">Business &amp; Econ</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Medicine & Health">Medicine &amp; Health</option>
                    <option value="Downtown Campus">Downtown Campus</option>
                    <option value="North Campus">North Campus</option>
                    <option value="All ACT Campuses">All ACT Campuses</option>
                  </select>
                </div>
              </form>
            </div>

            <div className="pt-6 border-t border-surface-container-high flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateDrawer(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="createAdminForm"
                className="px-5 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container shadow-xs transition-all"
              >
                Send Invite &amp; Provision
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
