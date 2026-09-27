"use client";

import React, { useState, useEffect } from "react";
import {
  MdApartment,
  MdAdd,
  MdGroups,
  MdPerson,
  MdSearch,
  MdClose,
  MdCheckCircle,
} from "react-icons/md";
import { Department } from "@/types/admin";
import { fetchDepartments, createDepartment } from "@/lib/admin";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";

export default function SuperAdminDepartmentsPage() {
  const { adminUser: currentActor } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [departments, setDepartments] = useState<Department[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchDepartments();
      setDepartments(data);
    }
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentActor) return;
    if (!name.trim() || !code.trim()) return;

    setSubmitting(true);
    try {
      const newDept = await createDepartment(
        {
          name,
          code,
          description,
          leadName,
          leadEmail,
        },
        {
          uid: currentActor.uid,
          email: currentActor.email,
          name: currentActor.displayName,
          role: currentActor.role,
        }
      );

      setDepartments((prev) => [...prev, newDept]);
      setIsModalOpen(false);
      setName("");
      setCode("");
      setDescription("");
      setLeadName("");
      setLeadEmail("");
      setNotice(`Department '${newDept.name}' created successfully.`);
      setTimeout(() => setNotice(null), 3500);
    } catch (err: unknown) {
      alert((err as Error).message || "Failed to create department.");
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase()) ||
      (d.leadName || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Governance & Access</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Departments</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የካምፓስ ክፍሎች እና ፋኩልቲዎች" : "Collegiate Departments & Chapters"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የተማሪዎች ህብረት ክፍሎች፣ ፋኩልቲዎች እና የተመደቡ መሪዎች ማስተዳደሪያ"
              : "Manage faculty chapters, member quotas, and departmental leadership assignments."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md cursor-pointer self-start sm:self-auto"
        >
          <MdAdd className="text-[18px] text-secondary-fixed" />
          <span>{isAmh ? "+ አዲስ ክፍል ጨምር" : "+ Add Department"}</span>
        </button>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Search Input */}
      <div className="max-w-md relative">
        <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by faculty name or code (e.g. CS, Business)..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-container-lowest border border-surface-container-high text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-secondary shadow-xs"
        />
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((dept) => (
          <div
            key={dept.id}
            className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center font-bold text-secondary text-sm">
                  {dept.code}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                  Active
                </span>
              </div>
              <h3 className="text-base font-bold text-on-surface">{dept.name}</h3>
              <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                {dept.description || "Faculty fellowship division."}
              </p>
            </div>

            <div className="pt-3 border-t border-surface-container-high/50 flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <MdPerson className="text-secondary text-[16px]" />
                  <span>Fellowship Lead:</span>
                </span>
                <span className="font-semibold text-on-surface">
                  {dept.leadName || "TBD"}
                </span>
              </div>

              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="flex items-center gap-1">
                  <MdGroups className="text-secondary text-[16px]" />
                  <span>Enrolled Members:</span>
                </span>
                <span className="font-bold text-secondary">
                  {dept.memberCount} students
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Department Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container-high">
              <h3 className="text-base font-bold text-on-surface">
                {isAmh ? "አዲስ ክፍል መመዝገቢያ" : "Add Collegiate Department"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:text-on-surface"
              >
                <MdClose className="text-[20px]" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">
                  Department Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Faculty of Architecture"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1">
                    Code / Abbr *
                  </label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="e.g. ARCH"
                    className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface mb-1">
                    Lead Name
                  </label>
                  <input
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="e.g. Yohannes T."
                    className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">
                  Lead Email
                </label>
                <input
                  type="email"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="lead@actfellowship.campus.edu"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Focus and fellowship background..."
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-surface-container-high">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold shadow-sm"
                >
                  {submitting ? "Saving..." : "Create Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
