"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MdLockPerson, MdInfo } from "react-icons/md";
import { AdminUser, Department } from "@/types/admin";
import { fetchAdmins, fetchDepartments } from "@/lib/admin";
import { useLanguage } from "@/lib/context/LanguageContext";
import PermissionMatrix from "@/components/superadmin/PermissionMatrix";

function PermissionsContent() {
  const searchParams = useSearchParams();
  const queryAdminId = searchParams.get("adminId");

  const { language } = useLanguage();
  const isAmh = language === "am";

  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [aData, dData] = await Promise.all([
        fetchAdmins(),
        fetchDepartments(),
      ]);
      setAdmins(aData);
      setDepartments(dData);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center">
        <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-xs text-on-surface-variant font-semibold">
          Loading Permission Matrix...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
          <span>Governance & Access</span>
          <span>&rarr;</span>
          <span className="text-secondary font-bold">Permissions Matrix</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
          {isAmh ? "የፈቃዶች እና የስራ ክልል ሰንጠረዥ" : "Modular Access Control & Department Scoping"}
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl mt-1">
          {isAmh
            ? "ለእያንዳንዱ አስተዳዳሪ ዝርዝር የስራ ፈቃዶችን (መመልከት፣ መፍጠር፣ ማረም፣ ማጽደቅ፣ ማሳተም) ይመድቡ።"
            : "Configure granular, module-level capabilities assigned per administrator and scoped to specific collegiate departments."}
        </p>
      </div>

      <PermissionMatrix
        admins={admins}
        departments={departments}
        selectedAdminId={queryAdminId || undefined}
        onPermissionsSaved={(updatedAdmin) => {
          setAdmins((prev) =>
            prev.map((a) => (a.uid === updatedAdmin.uid ? updatedAdmin : a))
          );
        }}
      />
    </div>
  );
}

export default function SuperAdminPermissionsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 flex flex-col items-center justify-center">
          <div className="w-6 h-6 border-2 border-secondary border-t-transparent rounded-full animate-spin mb-3"></div>
          <p className="text-xs text-on-surface-variant font-semibold">
            Loading Permission Matrix...
          </p>
        </div>
      }
    >
      <PermissionsContent />
    </Suspense>
  );
}
