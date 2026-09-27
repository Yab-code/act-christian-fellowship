"use client";

import React, { useState } from "react";
import {
  MdMenuBook,
  MdVolunteerActivism,
  MdAdd,
  MdCheckCircle,
  MdDelete,
} from "react-icons/md";
import { useLanguage } from "@/lib/context/LanguageContext";
import { useAuth } from "@/lib/context/AuthContext";
import {
  subscribeScriptures,
  createScripture,
  deleteScripture,
  type ScriptureItem,
} from "@/lib/biblePrayer";
import { logAuditEvent } from "@/lib/audit";

export default function SuperAdminBiblePrayerPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [scriptures, setScriptures] = useState<ScriptureItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refInput, setRefInput] = useState("");
  const [verseEnInput, setVerseEnInput] = useState("");
  const [verseAmInput, setVerseAmInput] = useState("");
  const [themeInput, setThemeInput] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  React.useEffect(() => {
    const unsub = subscribeScriptures((items) => {
      setScriptures(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refInput.trim() || !verseEnInput.trim()) return;

    try {
      const newId = await createScripture({
        reference: refInput.trim(),
        verseEn: verseEnInput.trim(),
        verseAm: verseAmInput.trim() || verseEnInput.trim(),
        theme: themeInput.trim() || "General Devotional",
      });

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "CREATE_SCRIPTURE",
          module: "bible_prayer",
          targetId: newId,
          details: `Published daily devotional scripture: ${refInput.trim()}.`,
        });
      }

      setIsModalOpen(false);
      setRefInput("");
      setVerseEnInput("");
      setVerseAmInput("");
      setThemeInput("");
      setNotice("Daily devotional scripture curated.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error adding scripture:", err);
      alert("Failed to publish scripture.");
    }
  };

  const handleDelete = async (sc: ScriptureItem) => {
    if (!confirm(`Delete scripture "${sc.reference}"?`)) return;
    try {
      await deleteScripture(sc.id);
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "DELETE_SCRIPTURE",
          module: "bible_prayer",
          targetId: sc.id,
          details: `Deleted scripture: ${sc.reference}.`,
        });
      }
      setNotice("Scripture removed.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Error deleting scripture:", err);
      alert("Failed to delete scripture.");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Ministry Operations</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Bible & Prayer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የመጽሐፍ ቅዱስ እና የጸሎት አገልግሎት" : "Scriptures & Prayer Ministry"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የዕለቱ ጥቅሶች፣ የመጽሐፍ ቅዱስ ጥናቶች እና የጸሎት ጥያቄዎች አስተዳደር"
              : "Curate daily scripture portions, manage prayer requests, and publish devotionals."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md self-start sm:self-auto cursor-pointer"
        >
          <MdAdd className="text-[18px] text-secondary-fixed" />
          <span>{isAmh ? "+ አዲስ ጥቅስ ጨምር" : "+ Add Scripture"}</span>
        </button>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {/* Scriptures Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs text-on-surface-variant animate-pulse">
          Loading curated scriptures from Firestore...
        </div>
      ) : scriptures.length === 0 ? (
        <div className="py-16 text-center bg-surface-container-lowest rounded-3xl border border-dashed border-surface-container-high/60 p-8 flex flex-col items-center">
          <MdMenuBook className="text-4xl text-on-surface-variant/40 mb-3" />
          <h4 className="text-base font-bold text-on-surface">No daily devotional scriptures curated yet</h4>
          <p className="text-xs text-on-surface-variant mt-1 max-w-sm">
            Click "+ Add Scripture" above to feature Bible verses on the public prayer and scripture feed.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scriptures.map((sc) => (
            <div
              key={sc.id}
              className="p-5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-[11px] font-bold">
                    {sc.theme}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(sc)}
                    className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                  >
                    <MdDelete className="text-[16px]" />
                  </button>
                </div>

                <h3 className="text-sm font-bold text-secondary font-serif">
                  {sc.reference}
                </h3>

                <p className="mt-2 text-xs font-serif italic text-on-surface leading-relaxed">
                  "{isAmh ? sc.verseAm : sc.verseEn}"
                </p>
              </div>

              <div className="text-[11px] text-on-surface-variant pt-2 border-t border-surface-container-high/40">
                Featured on Campus Devotional Feed
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10 space-y-3.5">
            <h3 className="text-base font-bold text-on-surface pb-2 border-b border-surface-container-high">
              Curate Daily Scripture
            </h3>

            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Bible Reference *</label>
                <input
                  type="text"
                  required
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                  placeholder="e.g. John 15:5"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Verse Text (English) *</label>
                <textarea
                  rows={2}
                  required
                  value={verseEnInput}
                  onChange={(e) => setVerseEnInput(e.target.value)}
                  placeholder="I am the vine; you are the branches..."
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Verse Text (Amharic) - ጥቅሱ በአማርኛ</label>
                <textarea
                  rows={2}
                  value={verseAmInput}
                  onChange={(e) => setVerseAmInput(e.target.value)}
                  placeholder="እኔ የወይን ግንድ ነኝ እናንተም ቅርንጫፎች ናችሁ..."
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Devotional Theme</label>
                <input
                  type="text"
                  value={themeInput}
                  onChange={(e) => setThemeInput(e.target.value)}
                  placeholder="e.g. Abiding in Christ"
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
                  Publish Scripture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
