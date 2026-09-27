"use client";

import React, { useState, useEffect } from "react";
import { MdApartment, MdPerson, MdGroups } from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import { Department } from "@/types/admin";
import { fetchDepartments } from "@/lib/admin";

export default function AdminDepartmentsPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  if (!canAccessModule(adminUser, "departments")) {
    return <AccessDenied module="departments" />;
  }

  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    async function load() {
      const data = await fetchDepartments();
      setDepartments(data);
    }
    load();
  }, []);

  return (
    <div className="space-y-6 pb-12">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
          <span>Collegiate Directory</span>
          <span>&rarr;</span>
          <span className="text-secondary font-bold">Departments</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
          {isAmh ? "የካምፓስ ክፍሎች" : "Faculty Chapters & Departments"}
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
          Collegiate chapters and academic divisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map((d) => (
          <div
            key={d.id}
            className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between gap-3"
          >
            <div>
              <span className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center font-bold text-secondary text-xs mb-2">
                {d.code}
              </span>
              <h3 className="font-bold text-on-surface text-sm">{d.name}</h3>
              <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                {d.description}
              </p>
            </div>
            <div className="pt-2 border-t border-surface-container-high/40 text-xs flex justify-between text-on-surface-variant">
              <span>Lead: {d.leadName || "TBD"}</span>
              <span className="font-bold text-secondary">{d.memberCount} members</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
