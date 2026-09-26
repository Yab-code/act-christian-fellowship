"use client";

import React, { useState } from "react";

interface ModulePermission {
  moduleName: string;
  category: string;
  capabilities: {
    view: boolean;
    create: boolean;
    edit: boolean;
    delete: boolean;
    publish: boolean;
    approve: boolean;
    export: boolean;
  };
}

const initialModules: ModulePermission[] = [
  {
    moduleName: "Student Admissions & Applications",
    category: "Registry",
    capabilities: { view: true, create: false, edit: true, delete: false, publish: false, approve: true, export: true },
  },
  {
    moduleName: "Member Directory & Cell Rosters",
    category: "Discipleship",
    capabilities: { view: true, create: true, edit: true, delete: false, publish: false, approve: false, export: true },
  },
  {
    moduleName: "Events & Calendar Management",
    category: "Ministry",
    capabilities: { view: true, create: true, edit: true, delete: false, publish: true, approve: false, export: false },
  },
  {
    moduleName: "Announcements & Telegram Push",
    category: "Comms",
    capabilities: { view: true, create: true, edit: true, delete: false, publish: true, approve: false, export: false },
  },
  {
    moduleName: "Bible Resources & Study Guides CMS",
    category: "Discipleship",
    capabilities: { view: true, create: true, edit: true, delete: false, publish: false, approve: false, export: false },
  },
  {
    moduleName: "Prayer Wall Moderation",
    category: "Pastoral",
    capabilities: { view: true, create: false, edit: true, delete: true, publish: true, approve: true, export: false },
  },
  {
    moduleName: "Photo Gallery & Media Storage",
    category: "Comms",
    capabilities: { view: true, create: true, edit: true, delete: false, publish: true, approve: false, export: false },
  },
  {
    moduleName: "Administrator Provisioning",
    category: "Security",
    capabilities: { view: false, create: false, edit: false, delete: false, publish: false, approve: false, export: false },
  },
  {
    moduleName: "System Security & Audit Telemetry",
    category: "Security",
    capabilities: { view: false, create: false, edit: false, delete: false, publish: false, approve: false, export: false },
  },
];

export default function PermissionMatrixPage() {
  const [selectedAdmin, setSelectedAdmin] = useState("marcus");
  const [scopeMode, setScopeMode] = useState<"dept" | "campus" | "global">("dept");
  const [matrix, setMatrix] = useState<ModulePermission[]>(initialModules);
  const [saveAlert, setSaveAlert] = useState(false);

  const toggleCap = (moduleIdx: number, cap: keyof ModulePermission["capabilities"]) => {
    setMatrix((prev) => {
      const copy = [...prev];
      copy[moduleIdx] = {
        ...copy[moduleIdx],
        capabilities: {
          ...copy[moduleIdx].capabilities,
          [cap]: !copy[moduleIdx].capabilities[cap],
        },
      };
      return copy;
    });
  };

  const activeCount = matrix.reduce((acc, m) => {
    const activeInModule = Object.values(m.capabilities).filter(Boolean).length;
    return acc + activeInModule;
  }, 0);

  const totalPossible = matrix.length * 7;

  const handleSave = () => {
    setSaveAlert(true);
    setTimeout(() => {
      setSaveAlert(false);
    }, 3000);
  };

  const handleReset = () => {
    setMatrix(initialModules);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Breadcrumb */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-secondary text-xs uppercase tracking-wider font-bold mb-1">
            <span className="material-symbols-outlined text-[16px]">lock_person</span>
            <span>Governance &amp; Access</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Modular Access Control &amp; Department Scoping
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl mt-1 leading-relaxed">
            Configure granular, module-level capabilities (View, Create, Edit, Delete, Publish, Approve, Export)
            assigned per administrator and scoped to specific collegiate departments.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap self-start lg:self-auto">
          <button
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors"
          >
            Reset Defaults
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container shadow-xs transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span>Save Permission Profile</span>
          </button>
        </div>
      </div>

      {saveAlert && (
        <div className="p-4 rounded-2xl bg-tertiary-fixed/30 border border-tertiary-container/30 text-on-tertiary-container text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span>Access control policies successfully deployed to Firestore security rules.</span>
        </div>
      )}

      {/* Target Admin & Scoping Bento Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Admin Target Profile */}
        <div className="lg:col-span-7 bg-surface-container-lowest p-5 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary font-bold text-base flex items-center justify-center shrink-0">
              MW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-on-surface text-base">Marcus Wright</span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">
                  Tier 2 Lead
                </span>
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Computer Science Dept Fellowship Lead • marcus.w@actfellowship.campus.edu
              </p>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-on-surface-variant font-medium">
                <span className="text-on-tertiary-container font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">key</span>
                  {activeCount} of {totalPossible} privileges active
                </span>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-auto shrink-0">
            <label className="text-[10px] uppercase font-bold text-on-surface-variant block mb-1">
              Select Admin Target
            </label>
            <select
              value={selectedAdmin}
              onChange={(e) => setSelectedAdmin(e.target.value)}
              className="w-full sm:w-48 h-9 px-3 rounded-xl bg-surface-container-low text-xs border border-surface-container-high/60 focus:outline-none cursor-pointer"
            >
              <option value="marcus">Marcus Wright (Comp Sci)</option>
              <option value="sarah">Sarah Jenkins (Downtown)</option>
              <option value="david">David Kalu (Engineering)</option>
              <option value="chloe">Chloe Chen (Arts &amp; Media)</option>
              <option value="emmanuel">Rev. Dr. Emmanuel Vance</option>
            </select>
          </div>
        </div>

        {/* Scoping Selector */}
        <div className="lg:col-span-5 bg-surface-container-lowest p-5 rounded-3xl border border-surface-container-high/60 shadow-xs flex flex-col justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant">
              Operational Scope Mode
            </span>
            <h4 className="text-sm font-bold text-on-surface mt-0.5">
              {scopeMode === "dept"
                ? "Department Scoped (Computer Science)"
                : scopeMode === "campus"
                ? "Campus Wide (North Campus)"
                : "Full Global Fellowship"}
            </h4>
            <p className="text-[11px] text-on-surface-variant mt-0.5">
              Prevents unauthorized cross-department record exposure.
            </p>
          </div>

          <div className="flex items-center p-1 bg-surface-container-low rounded-xl gap-1">
            <button
              onClick={() => setScopeMode("dept")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                scopeMode === "dept" ? "bg-white text-on-surface shadow-xs" : "text-on-surface-variant"
              }`}
            >
              Department
            </button>
            <button
              onClick={() => setScopeMode("campus")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                scopeMode === "campus" ? "bg-white text-on-surface shadow-xs" : "text-on-surface-variant"
              }`}
            >
              Campus
            </button>
            <button
              onClick={() => setScopeMode("global")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                scopeMode === "global" ? "bg-white text-on-surface shadow-xs" : "text-on-surface-variant"
              }`}
            >
              Global
            </button>
          </div>
        </div>
      </div>

      {/* Permission Matrix Table */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container-high/60 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-surface-container-high flex items-center justify-between">
          <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-secondary">tune</span>
            Module Capability Matrix
          </h3>
          <span className="text-xs text-on-surface-variant">Click to toggle permissions</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-surface-container-high bg-surface-container-low/40 text-on-surface-variant uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">System Module</th>
                <th className="py-3 px-4 text-center">View</th>
                <th className="py-3 px-4 text-center">Create</th>
                <th className="py-3 px-4 text-center">Edit</th>
                <th className="py-3 px-4 text-center">Delete</th>
                <th className="py-3 px-4 text-center">Publish</th>
                <th className="py-3 px-4 text-center">Approve</th>
                <th className="py-3 px-4 text-center">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {matrix.map((mod, modIdx) => (
                <tr key={mod.moduleName} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-bold text-on-surface block">{mod.moduleName}</span>
                    <span className="text-[10px] text-on-surface-variant uppercase font-semibold">
                      {mod.category}
                    </span>
                  </td>

                  {(["view", "create", "edit", "delete", "publish", "approve", "export"] as const).map(
                    (cap) => {
                      const isChecked = mod.capabilities[cap];
                      return (
                        <td key={cap} className="py-3 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => toggleCap(modIdx, cap)}
                            className={`w-6 h-6 rounded-lg border transition-all inline-flex items-center justify-center ${
                              isChecked
                                ? "bg-primary border-primary text-on-primary shadow-xs"
                                : "bg-surface-container-low border-surface-container-high/60 text-transparent hover:border-primary"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[16px]">check</span>
                          </button>
                        </td>
                      );
                    }
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
