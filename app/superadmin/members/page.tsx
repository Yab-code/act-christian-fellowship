"use client";

import React, { useState } from "react";
import {
  MdGroups,
  MdSearch,
  MdDownload,
  MdFilterList,
  MdSchool,
  MdCheckCircle,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { subscribeMembers, type Member } from "@/lib/members";

export default function SuperAdminMembersPage() {
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("all");

  React.useEffect(() => {
    const unsub = subscribeMembers((items) => {
      setMembers(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const filtered = members.filter((m) => {
    const matchSearch =
      (m.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (m.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (m.department || "").toLowerCase().includes(search.toLowerCase());

    const matchDept = filterDept === "all" || m.department === filterDept;
    return matchSearch && matchDept;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Fellowship Directory</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Members</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የአባላት ማውጫ" : "Collegiate Members Registry"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የህብረቱ አባላት መረጃ፣ ፋኩልቲዎች እና የአገልግሎት ዘርፎች"
              : "Search, inspect, and organize campus fellowship members across all faculties."}
          </p>
        </div>

        <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-surface-container text-on-surface">
          {members.length} Total Registered Members
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-4 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <MdSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, email, department..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-xl border border-surface-container-high">
            <MdFilterList className="text-secondary text-[16px]" />
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="bg-transparent text-xs font-medium text-on-surface focus:outline-none cursor-pointer"
            >
              <option value="all">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Business & Economics">Business & Economics</option>
              <option value="Engineering">Engineering</option>
              <option value="Health Sciences">Health Sciences</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-container-low border-b border-surface-container-high/60 text-on-surface-variant uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Department & Year</th>
                <th className="py-3 px-4">Ministry Team</th>
                <th className="py-3 px-4">Joined</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high/40">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-on-surface-variant animate-pulse">
                    Loading registered members from Firestore...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-on-surface-variant">
                    No members found.
                  </td>
                </tr>
              ) : (
                filtered.map((m) => (
                <tr key={m.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-on-surface">{m.name}</div>
                    <div className="text-[11px] text-on-surface-variant">{m.email}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-on-surface">{m.department}</div>
                    <div className="text-[10px] text-on-surface-variant">{m.year}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-md bg-surface-container text-secondary text-[11px] font-semibold">
                      {m.ministryTeam}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{m.joinedDate}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        m.status === "active"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>{m.status}</span>
                    </span>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
