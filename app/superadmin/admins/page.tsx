"use client";

import React, { useState, useEffect } from "react";
import {
  MdAdminPanelSettings,
  MdPersonAdd,
  MdSearch,
  MdApartment,
  MdToggleOn,
  MdDownload,
  MdLockPerson,
  MdInfo,
  MdCheckCircle,
} from "react-icons/md";
import { AdminUser, Department } from "@/types/admin";
import { fetchAdmins, fetchDepartments, toggleAdminStatus } from "@/lib/admin";
import { countGrantedPermissions } from "@/lib/permissions";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import RoleBadge from "@/components/admin/RoleBadge";
import AdminStatusBadge from "@/components/admin/AdminStatusBadge";
import AdminFormModal from "@/components/superadmin/AdminFormModal";
import AdminDetailsModal from "@/components/superadmin/AdminDetailsModal";
import Link from "next/link";

export default function SuperAdminAdminsPage() {
  const { adminUser: currentActor } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDept, setFilterDept] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [inspectAdmin, setInspectAdmin] = useState<AdminUser | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const [aData, dData] = await Promise.all([
        fetchAdmins(),
        fetchDepartments(),
      ]);
      setAdmins(aData);
      setDepartments(dData);
    }
    load();
  }, []);

  const handleToggleStatus = async (target: AdminUser) => {
    if (!currentActor) return;
    try {
      const newStatus = await toggleAdminStatus(target.uid, {
        uid: currentActor.uid,
        email: currentActor.email,
        name: currentActor.displayName,
        role: currentActor.role,
      });

      setAdmins((prev) =>
        prev.map((a) => (a.uid === target.uid ? { ...a, status: newStatus } : a))
      );

      if (inspectAdmin && inspectAdmin.uid === target.uid) {
        setInspectAdmin({ ...inspectAdmin, status: newStatus });
      }

      setActionNotice(
        `${target.displayName} status toggled to '${newStatus.toUpperCase()}'.`
      );
      setTimeout(() => setActionNotice(null), 3500);
    } catch (err: unknown) {
      alert((err as Error).message || "Action failed.");
    }
  };

  const filteredAdmins = admins.filter((admin) => {
    const matchesSearch =
      admin.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (admin.departmentName || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept =
      filterDept === "all" || admin.departmentId === filterDept;

    const matchesStatus =
      filterStatus === "all" || admin.status === filterStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Cluster */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Governance & Access</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Administrators</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የአስተዳዳሪዎች ማስተዳደሪያ ማዕከል" : "Administrator Management & Provisioning"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የካምፓስ አስተዳዳሪዎችን ይመዝገቡ፣ ፈቃዳቸውን ይወስኑ እና እንቅስቃሴያቸውን ይቆጣጠሩ።"
              : "Provision, configure, and govern administrator accounts across all faculty chapters."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <MdPersonAdd className="text-[18px] text-secondary-fixed" />
            <span>{isAmh ? "+ አዲስ አስተዳዳሪ ጨምር" : "+ Create New Administrator"}</span>
          </button>
        </div>
      </div>

      {actionNotice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200">
          <MdCheckCircle className="text-[18px]" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isAmh
                ? "በስም፣ በኢሜይል ወይም በክፍል ፈልግ..."
                : "Filter by name, email, or faculty tag..."
            }
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <MdApartment className="text-secondary text-[16px]" />
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <MdToggleOn className="text-secondary text-[18px]" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive / Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Administrators Table */}
      <div className="rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low border-b border-surface-container-high/60 text-on-surface-variant uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Administrator</th>
                <th className="py-3 px-4">Authority & Role</th>
                <th className="py-3 px-4">Department Scope</th>
                <th className="py-3 px-4">Capabilities</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {filteredAdmins.map((admin) => {
                const stats = countGrantedPermissions(admin.permissions);
                const isRoot = admin.uid === "superadmin-root-001";

                return (
                  <tr
                    key={admin.uid}
                    className="hover:bg-surface-container-low/50 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-surface-container-high text-secondary flex items-center justify-center font-bold shrink-0">
                          {admin.displayName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)
                            .toUpperCase()}
                        </div>
                        <div>
                          <span className="font-bold text-on-surface block">
                            {admin.displayName}
                          </span>
                          <span className="text-[11px] text-on-surface-variant">
                            {admin.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <RoleBadge role={admin.role} size="sm" />
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-on-surface">
                          {admin.departmentName || "All Departments"}
                        </span>
                        <span className="text-[10px] text-on-surface-variant">
                          {admin.isDepartmentScoped ? "Restricted Scope" : "Global"}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {stats.granted} granted
                      </span>
                      <span className="text-on-surface-variant text-[10px] block">
                        of {stats.total} total
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <AdminStatusBadge status={admin.status} size="sm" />
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setInspectAdmin(admin);
                            setIsDetailsOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-semibold text-[11px] border border-surface-container-high transition-colors"
                        >
                          Inspect
                        </button>

                        <Link
                          href={`/superadmin/permissions?adminId=${admin.uid}`}
                          className="p-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-secondary border border-surface-container-high transition-colors"
                          title="Configure Permissions"
                        >
                          <MdLockPerson className="text-[16px]" />
                        </Link>

                        {!isRoot && (
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(admin)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                              admin.status === "active"
                                ? "text-rose-600 hover:bg-rose-500/10"
                                : "text-emerald-600 hover:bg-emerald-500/10"
                            }`}
                          >
                            {admin.status === "active" ? "Deactivate" : "Activate"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Creation Modal */}
      <AdminFormModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        departments={departments}
        onAdminCreated={(newAdmin) => {
          setAdmins((prev) => [newAdmin, ...prev]);
          setActionNotice(`New administrator ${newAdmin.displayName} provisioned!`);
          setTimeout(() => setActionNotice(null), 3500);
        }}
      />

      {/* Admin Details Modal */}
      <AdminDetailsModal
        admin={inspectAdmin}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}
