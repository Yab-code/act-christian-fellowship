"use client";

import React, { useState } from "react";
import {
  MdCampaign,
  MdAdd,
  MdCheckCircle,
  MdDelete,
} from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule, hasPermission } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import PermissionGuard from "@/components/admin/PermissionGuard";
import {
  subscribeAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
  type AnnouncementItem,
} from "@/lib/announcements";
import { logAuditEvent } from "@/lib/audit";

export default function AdminAnnouncementsPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  React.useEffect(() => {
    const unsub = subscribeAnnouncements((items) => {
      setAnnouncements(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (!canAccessModule(adminUser, "announcements")) {
    return <AccessDenied module="announcements" />;
  }

  const canPublish = hasPermission(adminUser, "announcements", "publish");
  const canDelete = hasPermission(adminUser, "announcements", "delete");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const newId = await createAnnouncement({
        titleEn: title,
        titleAm: title,
        bodyEn: body,
        bodyAm: body,
        priority: "normal",
        date: "Just now",
      });

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "CREATE_ANNOUNCEMENT",
          module: "announcements",
          targetId: newId,
          details: `Published announcement: ${title}.`,
        });
      }

      setIsModalOpen(false);
      setTitle("");
      setBody("");
      setNotice("Announcement published.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error creating announcement:", err);
      alert("Failed to publish announcement.");
    }
  };

  const handleDelete = async (ann: AnnouncementItem) => {
    if (!canDelete) return;
    if (!confirm(`Delete announcement "${ann.titleEn || ann.titleAm}"?`)) return;
    try {
      await deleteAnnouncement(ann.id);
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "DELETE_ANNOUNCEMENT",
          module: "announcements",
          targetId: ann.id,
          details: `Deleted announcement: ${ann.titleEn || ann.titleAm}.`,
        });
      }
      setNotice("Announcement deleted.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error deleting announcement:", err);
      alert("Failed to delete announcement.");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Ministry Operations</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Announcements</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "ማስታወቂያዎች እና መልዕክቶች" : "Department Announcements"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            Publish bulletins for students in your faculty fellowship.
          </p>
        </div>

        <PermissionGuard module="announcements" action="create">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md self-start sm:self-auto cursor-pointer"
          >
            <MdAdd className="text-[18px] text-secondary-fixed" />
            <span>{isAmh ? "+ አዲስ ማስታወቂያ" : "+ Broadcast"}</span>
          </button>
        </PermissionGuard>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Announcements List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-on-surface-variant animate-pulse">
          Loading announcements from Firestore...
        </div>
      ) : announcements.length === 0 ? (
        <div className="py-16 text-center bg-surface-container-lowest rounded-3xl border border-dashed border-surface-container-high/60 p-8 flex flex-col items-center">
          <MdCampaign className="text-4xl text-on-surface-variant/40 mb-3" />
          <h4 className="text-base font-bold text-on-surface">No announcements broadcasted yet</h4>
          <p className="text-xs text-on-surface-variant mt-1 max-w-sm">
            Use the broadcast button above to send announcements to your fellowship branch.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <MdCampaign className="text-[18px]" />
                  </span>
                  <h3 className="text-base font-bold text-on-surface">
                    {isAmh && ann.titleAm ? ann.titleAm : (ann.titleEn || ann.titleAm)}
                  </h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isAmh && ann.bodyAm ? ann.bodyAm : (ann.bodyEn || ann.bodyAm)}
                </p>
                <div className="text-[11px] text-on-surface-variant/70 pt-1">
                  Published {ann.date}
                </div>
              </div>

              {canDelete && (
                <button
                  type="button"
                  onClick={() => handleDelete(ann)}
                  className="text-on-surface-variant hover:text-error p-1 self-end sm:self-center cursor-pointer"
                  title="Delete"
                >
                  <MdDelete className="text-[18px]" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10 space-y-3 text-xs">
            <h3 className="text-base font-bold text-on-surface pb-2 border-b border-surface-container-high">
              Broadcast Department Announcement
            </h3>

            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="font-bold block mb-1">Headline *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Prayer Fellowship Tomorrow"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Message Body</label>
                <textarea
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Time, location, instructions..."
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="pt-2 border-t border-surface-container-high flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold shadow-sm"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
