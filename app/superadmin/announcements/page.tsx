"use client";

import React, { useState } from "react";
import {
  MdCampaign,
  MdAdd,
  MdCheckCircle,
  MdDelete,
  MdSend,
  MdLanguage,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useAuth } from "@/lib/context/AuthContext";
import {
  subscribeAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
  type AnnouncementItem,
} from "@/lib/announcements";
import { logAuditEvent } from "@/lib/audit";

export default function SuperAdminAnnouncementsPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [titleEn, setTitleEn] = useState("");
  const [titleAm, setTitleAm] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [bodyAm, setBodyAm] = useState("");
  const [priority, setPriority] = useState<"normal" | "high">("normal");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  React.useEffect(() => {
    const unsub = subscribeAnnouncements((items) => {
      setAnnouncements(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() && !titleAm.trim()) return;

    try {
      const newId = await createAnnouncement({
        titleEn: titleEn || titleAm,
        titleAm: titleAm || titleEn,
        bodyEn: bodyEn || bodyAm,
        bodyAm: bodyAm || bodyEn,
        priority,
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
          details: `Published announcement: ${titleEn || titleAm}.`,
        });
      }

      setIsModalOpen(false);
      setTitleEn("");
      setTitleAm("");
      setBodyEn("");
      setBodyAm("");
      setPriority("normal");
      setNotice("Announcement published successfully.");
      setTimeout(() => setNotice(null), 3500);
    } catch (err) {
      console.error("Error creating announcement:", err);
      alert("Failed to publish announcement.");
    }
  };

  const handleDelete = async (ann: AnnouncementItem) => {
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
      setNotice("Announcement removed.");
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
            {isAmh ? "የማስታወቂያዎች ማዕከል" : "Campus Announcements & Bulletins"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "አስፈላጊ የህብረት ጥሪዎችን፣ የጸሎት ማስታወሻዎችን እና ዜናዎችን ያሰራጩ"
              : "Publish notifications, prayer requests, and semester bulletins across all channels."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md self-start sm:self-auto cursor-pointer"
        >
          <MdAdd className="text-[18px] text-secondary-fixed" />
          <span>{isAmh ? "+ አዲስ ማስታወቂያ" : "+ Broadcast Announcement"}</span>
        </button>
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
            Click "+ Broadcast Announcement" above to send your first message to students and leaders.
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
                    {isAmh ? ann.titleAm : ann.titleEn}
                  </h3>
                  {ann.priority === "high" && (
                    <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 text-[10px] font-bold uppercase">
                      Urgent
                    </span>
                  )}
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {isAmh ? ann.bodyAm : ann.bodyEn}
                </p>
                <div className="text-[11px] text-on-surface-variant/70 pt-1">
                  Published {ann.date} • Campus Broadcast
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(ann)}
                className="text-on-surface-variant hover:text-error p-1 self-end sm:self-center cursor-pointer"
                title="Delete"
              >
                <MdDelete className="text-[18px]" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-lg bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10">
            <h3 className="text-base font-bold text-on-surface mb-3 pb-2 border-b border-surface-container-high">
              {isAmh ? "አዲስ ማስታወቂያ ማሰራጫ" : "Broadcast Fellowship Announcement"}
            </h3>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Title (English) *</label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="e.g. Prayer Fellowship Tonight"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Title (Amharic) - ርዕስ በአማርኛ</label>
                <input
                  type="text"
                  value={titleAm}
                  onChange={(e) => setTitleAm(e.target.value)}
                  placeholder="ምሳሌ፡ የዛሬ ምሽት የጸሎት ህብረት"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Body Message (English)</label>
                <textarea
                  rows={2}
                  value={bodyEn}
                  onChange={(e) => setBodyEn(e.target.value)}
                  placeholder="Details, venue, time..."
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Body Message (Amharic) - ዝርዝር መረጃ</label>
                <textarea
                  rows={2}
                  value={bodyAm}
                  onChange={(e) => setBodyAm(e.target.value)}
                  placeholder="ዝርዝር መልዕክት..."
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="pt-3 border-t border-surface-container-high flex justify-end gap-2">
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
                  Broadcast Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
